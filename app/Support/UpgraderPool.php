<?php

namespace App\Support;

use App\Models\FlovatarComponent;
use App\Models\FlovatarTemplate;
use App\Services\Flow\FlowRestClient;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * What the Flobit Upgrader v2 pool (FlovatarComponentUpgrader on the Flovatar contract account) holds right now, for the
 * /upgrader page and GET /api/v2/upgrader/pool.
 *
 * Source: ONE read-only Cadence script = the contract's own views (getQueueInfo, getPoolSummary, getAvailable) + the
 * pool's NFT ids per series|rarity bucket (Collection.getCandidateIDs through the contract account's storage). The
 * contract keeps the NFTs in a private dictionary, so a script can't read their template; the template of an id never
 * changes after mint, so the ids are mapped to templates with the indexer DB (flovatar_components.flow_id). Ids the DB
 * doesn't know yet are reported as `unknown` (they still count in the on-chain totals). verify() proves the DB mapping
 * against the contract's own per-category counts.
 *
 * Cached 60 s (+ 5 min stale while a deferred refresh runs); `minHeight` (sent by the page after a reveal) rebuilds
 * once when the cached read is older than that block. On a chain error the last good snapshot is served (`stale`).
 */
class UpgraderPool
{
    /** Flobit layers the contract accepts (isUpgradableCategory). */
    public const CATEGORIES = ['accessory', 'background', 'eyeglasses', 'hat'];

    /** output rarity => input rarity (getOutputRarity), legendary first: the page's section order. */
    public const OUTPUTS = ['legendary' => 'epic', 'epic' => 'rare', 'rare' => 'common'];

    public const PRICE = 20.0;

    public const MAX_PENDING = 3;

    private const KEY = 'upgrader:pool:v1';

    private const LAST_GOOD = 'upgrader:pool:v1:last';

    private const SCRIPT = <<<'CDC'
import FlovatarComponentUpgrader from 0xFLOVATAR

// Flobit Upgrader v2 pool for the /upgrader page: queue + per series|rarity bucket the available count (pool minus
// pending reservations), the per-category counts and the NFT ids.
access(all) fun main(): {String: AnyStruct} {
    let q = FlovatarComponentUpgrader.getQueueInfo()
    let summary = FlovatarComponentUpgrader.getPoolSummary()
    let c = getAuthAccount<auth(BorrowValue) &Account>(0xFLOVATAR).storage
        .borrow<&FlovatarComponentUpgrader.Collection>(from: FlovatarComponentUpgrader.CollectionStoragePath)
    let buckets: [{String: AnyStruct}] = []
    for s in summary.keys {
        for r in summary[s]!.keys {
            buckets.append({
                "series": s,
                "rarity": r,
                "available": FlovatarComponentUpgrader.getAvailable(series: s, rarity: r),
                "categories": summary[s]![r]!,
                "ids": c?.getCandidateIDs(series: s, rarity: r, category: nil) ?? []
            })
        }
    }
    return {
        "enabled": q.enabled,
        "price": q.price,
        "maxPending": q.maxPendingPerAddress,
        "pending": q.pending,
        "height": getCurrentBlock().height,
        "buckets": buckets
    }
}
CDC;

    /** Cached snapshot (see class doc). */
    public static function snapshot(?int $minHeight = null): array
    {
        $snap = Cache::flexible(self::KEY, [60, 360], fn () => self::build());
        if ($minHeight !== null && ($snap['height'] ?? 0) < $minHeight && ! ($snap['stale'] ?? false)) {
            // after a reveal: one rebuild per 5 s at most, whoever asks
            if (Cache::add(self::KEY.':rebuild', 1, 5)) {
                $snap = self::build();
                Cache::put(self::KEY, $snap, 60);
            }
        }

        return $snap;
    }

    /** Read the chain + map ids to templates. Never throws: chain errors return the last good copy flagged `stale`. */
    public static function build(): array
    {
        try {
            $chain = self::readChain();
        } catch (Throwable $e) {
            Log::warning('[upgrader] pool read failed: '.substr($e->getMessage(), 0, 300));
            $last = Cache::get(self::LAST_GOOD);

            return $last ? ['stale' => true] + $last : self::empty(true);
        }
        $snap = self::fromChain($chain);
        Cache::forever(self::LAST_GOOD, $snap);

        return $snap;
    }

    public static function readChain(): array
    {
        $addr = self::contract();
        $out = (new FlowRestClient)->script(str_replace('0xFLOVATAR', $addr, self::SCRIPT));
        if (! is_array($out) || ! isset($out['buckets'])) {
            throw new \RuntimeException('unexpected script result');
        }

        return $out;
    }

    public static function contract(): string
    {
        $addr = (string) config('flovatar.contractAddress');
        if (! preg_match('/^0x[0-9a-f]{16}$/', $addr)) {
            throw new \RuntimeException('MIX_CONTRACT_FLOW is not set');
        }

        return $addr;
    }

    /** Pure part: chain result (decoded JSON-Cadence) -> page data. */
    public static function fromChain(array $chain): array
    {
        $buckets = [];
        $allIds = [];
        foreach ((array) ($chain['buckets'] ?? []) as $b) {
            $rarity = (string) ($b['rarity'] ?? '');
            if (! isset(self::OUTPUTS[$rarity])) {
                continue;
            }
            $ids = array_map('intval', (array) ($b['ids'] ?? []));
            $buckets[] = ['series' => (int) $b['series'], 'rarity' => $rarity, 'available' => max(0, (int) ($b['available'] ?? 0)),
                'categories' => array_map('intval', (array) ($b['categories'] ?? [])), 'ids' => $ids];
            array_push($allIds, ...$ids);
        }
        $templateOf = self::templatesOf($allIds);
        $tplIds = array_values(array_unique(array_values($templateOf)));
        $templates = $tplIds ? FlovatarTemplate::query()->whereIn('id', $tplIds)
            ->get(['id', 'flow_id', 'name', 'category', 'rarity', 'series'])->keyBy('id') : collect();

        $rarities = [];
        foreach (self::OUTPUTS as $rarity => $input) {
            $rarities[$rarity] = ['rarity' => $rarity, 'input' => $input, 'available' => 0, 'inPool' => 0, 'unknown' => 0,
                'series' => [], 'categories' => array_fill_keys(self::CATEGORIES, 0), 'designs' => []];
        }
        foreach ($buckets as $b) {
            $r = &$rarities[$b['rarity']];
            $inPool = (int) ($b['categories']['all'] ?? count($b['ids']));
            $r['available'] += $b['available'];
            $r['inPool'] += $inPool;
            $r['series'][(string) $b['series']] = ['available' => $b['available'], 'inPool' => $inPool,
                'categories' => array_intersect_key($b['categories'], array_flip(self::CATEGORIES))];
            foreach (self::CATEGORIES as $cat) {
                $r['categories'][$cat] += (int) ($b['categories'][$cat] ?? 0);
            }
            foreach ($b['ids'] as $id) {
                $t = isset($templateOf[$id]) ? $templates->get($templateOf[$id]) : null;
                if (! $t || $t->flow_id === null) {
                    $r['unknown']++;

                    continue;
                }
                $k = (string) $t->flow_id;
                if (! isset($r['designs'][$k])) {
                    $r['designs'][$k] = ['templateId' => (int) $t->flow_id, 'name' => (string) $t->name, 'category' => (string) $t->category,
                        'series' => (int) $b['series'], 'count' => 0];
                }
                $r['designs'][$k]['count']++;
            }
            unset($r);
        }
        foreach ($rarities as &$r) {
            $designs = array_values($r['designs']);
            usort($designs, fn ($a, $b) => [$b['count'], $a['name'], $a['templateId']] <=> [$a['count'], $b['name'], $b['templateId']]);
            $r['designs'] = $designs;
        }
        unset($r);

        return [
            'network' => (string) config('services.flow.network'),
            'enabled' => (bool) ($chain['enabled'] ?? false),
            'price' => (float) ($chain['price'] ?? self::PRICE),
            'maxPending' => (int) ($chain['maxPending'] ?? self::MAX_PENDING),
            'pendingTotal' => (int) ($chain['pending'] ?? 0),
            'height' => (int) ($chain['height'] ?? 0),
            'updatedAt' => now()->toIso8601String(),
            'stale' => false,
            'rarities' => array_values($rarities),
            'inputTemplates' => self::inputTemplates(),
        ];
    }

    /** Snapshot shape when nothing could be read: everything 0 and upgrades off (fail closed). */
    public static function empty(bool $stale = false): array
    {
        $rarities = [];
        foreach (self::OUTPUTS as $rarity => $input) {
            $rarities[] = ['rarity' => $rarity, 'input' => $input, 'available' => 0, 'inPool' => 0, 'unknown' => 0,
                'series' => [], 'categories' => array_fill_keys(self::CATEGORIES, 0), 'designs' => []];
        }

        return ['network' => (string) config('services.flow.network'), 'enabled' => false, 'price' => self::PRICE,
            'maxPending' => self::MAX_PENDING, 'pendingTotal' => 0, 'height' => 0, 'updatedAt' => null, 'stale' => $stale,
            'rarities' => $rarities, 'inputTemplates' => []];
    }

    /** flow_id => flovatar_templates.id for the given component ids (indexer DB). */
    public static function templatesOf(array $ids): array
    {
        $map = [];
        foreach (array_chunk(array_values(array_unique($ids)), 2000) as $chunk) {
            foreach (FlovatarComponent::query()->whereIn('flow_id', $chunk)->get(['flow_id', 'flovatar_template_id']) as $row) {
                if ($row->flovatar_template_id) {
                    $map[(int) $row->flow_id] = (int) $row->flovatar_template_id;
                }
            }
        }

        return $map;
    }

    /**
     * Template flow id => series of every Flobit-layer template that can be an upgrade INPUT (common, rare, epic). The
     * wallet read (FlovatarComponent.ComponentData) has category + rarity but no series; the contract needs all 10 in
     * one series.
     */
    public static function inputTemplates(): array
    {
        return Cache::remember('upgrader:input-templates:v1', 600, function () {
            return FlovatarTemplate::query()->whereIn('category', self::CATEGORIES)->whereIn('rarity', array_values(self::OUTPUTS))
                ->whereNotNull('flow_id')->orderBy('flow_id')->pluck('series', 'flow_id')
                ->mapWithKeys(fn ($s, $id) => [(string) $id => (int) $s])->all();
        });
    }

    /**
     * Proof that the page's numbers are the chain's: for every bucket, the per-category counts derived from the DB
     * templates of the on-chain ids must equal the contract's own getPoolSummary() counts, and the ids must add up to
     * the bucket size. Returns rows [bucket, category, chain, db] and the list of ids the DB doesn't know.
     */
    public static function verify(?array $chain = null): array
    {
        $chain ??= self::readChain();
        $rows = [];
        $unknown = [];
        foreach ((array) $chain['buckets'] as $b) {
            $ids = array_map('intval', (array) $b['ids']);
            $tplOf = self::templatesOf($ids);
            $cats = FlovatarTemplate::query()->whereIn('id', array_values(array_unique($tplOf)) ?: [0])->pluck('category', 'id');
            $db = ['all' => 0];
            foreach ($ids as $id) {
                $cat = isset($tplOf[$id]) ? ($cats[$tplOf[$id]] ?? null) : null;
                if ($cat === null) {
                    $unknown[] = $id;

                    continue;
                }
                $db[$cat] = ($db[$cat] ?? 0) + 1;
                $db['all']++;
            }
            $key = $b['series'].'|'.$b['rarity'];
            $rows[] = [$key, 'ids', (int) ($b['categories']['all'] ?? 0), count($ids)];
            foreach ((array) $b['categories'] as $cat => $n) {
                $rows[] = [$key, $cat, (int) $n, (int) ($db[$cat] ?? 0)];
            }
            $rows[] = [$key, 'available', (int) $b['available'], (int) $b['available']];
        }

        return ['rows' => $rows, 'unknown' => $unknown, 'height' => (int) ($chain['height'] ?? 0)];
    }
}
