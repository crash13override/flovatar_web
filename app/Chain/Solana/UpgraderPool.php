<?php

namespace App\Chain\Solana;

use App\Services\SolanaIslands\Decoder;
use App\Services\SolanaIslands\Pda;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Throwable;

/**
 * What the Solana Flobit Upgrader (program SOLANA_UPGRADER_PROGRAM, flovatar-solana docs/UPGRADER-SOLANA.md) holds right
 * now, for /upgrader on the Solana host and GET /sol/api/upgrader/pool. Same snapshot shape as the Flow page's
 * App\Support\UpgraderPool (resources/js/app/upgrader-logic.mjs reads both), so the Flow page's UI and rules run as they are.
 *
 * Source: the program's accounts through the site's server RPC (never the browser): config ["ucfg"] (paused flags, price,
 * max pending) and the pools ["upool", series, output rarity] = 59 B header + 9 B per Flobit (flow id u64, catmap
 * category u8). available = len − reserved (a commit reserves one Flobit until its reveal), like Flow's getAvailable.
 * A pool entry carries no template: the template of each pool Flobit is read once from its Core asset (attribute
 * template_id; it never changes after mint) and cached forever. Names = App\Chain\Solana\TemplateMeta (the art source's
 * template table: the instance's ids), slots = the entry's on-chain category byte. Entries whose asset can't be read
 * count as `unknown` (they still count in the on-chain totals). verify() re-reads everything without caches.
 *
 * Cached 60 s (+ 5 min stale while a deferred refresh runs); `minHeight` (a slot, sent by the page after a commit/reveal)
 * rebuilds once when the cached read is older than that slot. On a chain error the last good snapshot is served
 * (`stale`); with none, everything is 0 and upgrades are off (fail closed).
 */
class UpgraderPool
{
    /** Flobit layers (output order of the Flow page's slot lines is the view's). */
    public const CATEGORIES = ['accessory', 'background', 'eyeglasses', 'hat'];

    /** catmap category code => slot (flovatar program, config solana_chain.slots). */
    public const SLOT_OF = [8 => 'accessory', 9 => 'hat', 10 => 'eyeglasses', 11 => 'background'];

    /** output rarity => input rarity, legendary first: the page's section order (= the Flow page's). */
    public const OUTPUTS = ['legendary' => 'epic', 'epic' => 'rare', 'rare' => 'common'];

    /** rarity code of the program (1 common … 4 legendary). */
    public const RARITY_CODE = ['common' => 1, 'rare' => 2, 'epic' => 3, 'legendary' => 4];

    /** Pools the page reads: (series, output rarity code) = resources/js/sol-upgrader/tx.mjs POOLS. */
    public const POOLS = [[1, 2], [1, 3], [1, 4], [2, 2], [2, 3], [2, 4]];

    public const PRICE = 20.0;

    public const MAX_PENDING = 3;

    public const POOL_HEADER = 59;

    public const ENTRY = 9;

    private const KEY = 'sol-upgrader:pool:v1';

    private const LAST_GOOD = 'sol-upgrader:pool:v1:last';

    public static function enabled(): bool
    {
        return SolSite::upgraderEnabled() && (string) config('solana_upgrader.flovatar_program') !== '';
    }

    public static function program(): string
    {
        return (string) config('solana_upgrader.program');
    }

    public static function flovatarProgram(): string
    {
        return (string) config('solana_upgrader.flovatar_program');
    }

    /** Cached snapshot (see class doc). */
    public static function snapshot(?int $minHeight = null): array
    {
        $key = self::KEY.':'.self::program();
        $snap = Cache::flexible($key, [60, 360], fn () => self::build());
        if ($minHeight !== null && ($snap['height'] ?? 0) < $minHeight && ! ($snap['stale'] ?? false)) {
            // after a commit / reveal: one rebuild per 5 s at most, whoever asks
            if (Cache::add($key.':rebuild', 1, 5)) {
                $snap = self::build();
                Cache::put($key, $snap, 60);
            }
        }

        return $snap;
    }

    /** Read the chain + map the pool Flobits to designs. Never throws (see class doc). */
    public static function build(?SolanaRpc $rpc = null): array
    {
        try {
            $chain = self::readChain($rpc);
            $snap = self::fromChain($chain, self::templatesOf($chain, $rpc), self::inputTemplates($rpc));
        } catch (Throwable $e) {
            Log::warning('[sol-upgrader] pool read failed: '.substr($e->getMessage(), 0, 300));
            $last = Cache::get(self::LAST_GOOD.':'.self::program());

            return $last ? ['stale' => true] + $last : self::empty(true);
        }
        Cache::forever(self::LAST_GOOD.':'.self::program(), $snap);

        return $snap;
    }

    // ------------------------------------------------------------------------------------------------ PDAs + decoders

    public static function configAddress(?string $program = null): string
    {
        $program = $program ?: self::program();

        return Cache::rememberForever('sol-pda:ucfg:'.$program, fn () => Pda::find(['ucfg'], $program)[0]);
    }

    public static function poolAddress(int $series, int $rarity, ?string $program = null): string
    {
        $program = $program ?: self::program();

        return Cache::rememberForever('sol-pda:upool:'.$program.':'.$series.':'.$rarity, fn () => Pda::find(['upool', chr($series), chr($rarity)], $program)[0]);
    }

    public static function poolAuthority(?string $program = null): string
    {
        $program = $program ?: self::program();

        return Cache::rememberForever('sol-pda:upauth:'.$program, fn () => Pda::find(['upauth'], $program)[0]);
    }

    /** Anchor account discriminator sha256("account:<Name>")[..8]. */
    public static function disc(string $name): string
    {
        return substr(hash('sha256', 'account:'.$name, true), 0, 8);
    }

    private static function u32(string $d, int $o): int
    {
        return unpack('V', substr($d, $o, 4))[1];
    }

    private static function u64(string $d, int $o): int
    {
        return unpack('P', substr($d, $o, 8))[1];
    }

    /** programs/upgrader UpgraderConfig (= resources/js/sol-upgrader/tx.mjs decodeConfig). */
    public static function decodeConfig(string $d): array
    {
        if (strlen($d) < 205 || substr($d, 0, 8) !== self::disc('UpgraderConfig')) {
            throw new RuntimeException('not the upgrader config');
        }

        return ['admin' => Decoder::b58encode(substr($d, 8, 32)), 'dustMint' => Decoder::b58encode(substr($d, 40, 32)),
            'flobitCollection' => Decoder::b58encode(substr($d, 72, 32)), 'commitPaused' => ord($d[168]) === 1, 'revealPaused' => ord($d[169]) === 1, 'dustPrice' => self::u64($d, 170),
            'maxPending' => ord($d[178]), 'commits' => self::u64($d, 189), 'reveals' => self::u64($d, 197)];
    }

    /** programs/upgrader Pool (= tx.mjs decodePool): entries [[flow id, category code], …]. */
    public static function decodePool(string $d): array
    {
        if (strlen($d) < self::POOL_HEADER || substr($d, 0, 8) !== self::disc('Pool')) {
            throw new RuntimeException('not an upgrader pool');
        }
        $len = self::u32($d, 11);
        if (strlen($d) < self::POOL_HEADER + $len * self::ENTRY) {
            throw new RuntimeException('short pool account');
        }
        $entries = [];
        for ($i = 0; $i < $len; $i++) {
            $o = self::POOL_HEADER + $i * self::ENTRY;
            $entries[] = [self::u64($d, $o), ord($d[$o + 8])];
        }

        return ['series' => ord($d[8]), 'rarity' => ord($d[9]), 'len' => $len, 'reserved' => self::u32($d, 15),
            'nextTicket' => self::u64($d, 19), 'head' => self::u64($d, 27), 'entries' => $entries];
    }

    // ------------------------------------------------------------------------------------------------ chain reads

    /** Config + every pool in ONE getMultipleAccounts (with its slot). Throws when the config is missing. */
    public static function readChain(?SolanaRpc $rpc = null): array
    {
        $rpc ??= SolanaRpc::make();
        $program = self::program();
        $keys = [self::configAddress($program)];
        foreach (self::POOLS as [$s, $r]) {
            $keys[] = self::poolAddress($s, $r, $program);
        }
        $res = $rpc->call('getMultipleAccounts', [$keys, ['encoding' => 'base64', 'commitment' => 'confirmed']]);
        $values = (array) ($res['value'] ?? []);
        $acc = static function (int $i) use ($values, $program): ?string {
            $v = $values[$i] ?? null;

            return is_array($v) && ($v['owner'] ?? '') === $program ? base64_decode((string) ($v['data'][0] ?? '')) : null;
        };
        $cfg = $acc(0);
        if ($cfg === null) {
            throw new RuntimeException('upgrader config not found');
        }
        $pools = [];
        foreach (self::POOLS as $i => [$s, $r]) {
            $d = $acc($i + 1);
            if ($d !== null) {
                $p = self::decodePool($d);
                if ($p['series'] !== $s || $p['rarity'] !== $r) {
                    throw new RuntimeException('pool account mismatch');
                }
                $pools[] = $p + ['address' => $keys[$i + 1]];
            }
        }

        return ['config' => self::decodeConfig($cfg), 'pools' => $pools, 'slot' => (int) ($res['context']['slot'] ?? 0)];
    }

    /**
     * flow id => template id of every pool Flobit (Core attribute template_id), cached forever per id. $fresh = read every
     * asset again (verify). Ids whose asset can't be read are left out (unknown).
     */
    public static function templatesOf(array $chain, ?SolanaRpc $rpc = null, bool $fresh = false): array
    {
        $flovatar = self::flovatarProgram();
        $ids = [];
        foreach ($chain['pools'] as $p) {
            foreach ($p['entries'] as [$id]) {
                $ids[$id] = true;
            }
        }
        $out = [];
        $missing = [];
        foreach (array_keys($ids) as $id) {
            $hit = $fresh ? null : Cache::get('sol-upgrader:tpl:'.$flovatar.':'.$id);
            if (is_int($hit) && $hit > 0) {
                $out[$id] = $hit;
            } else {
                $missing[Addresses::asset('flobit', (string) $id, $flovatar)] = $id;
            }
        }
        if ($missing) {
            $rpc ??= SolanaRpc::make();
            foreach ($rpc->accounts(array_keys($missing)) as $addr => $account) {
                $a = self::poolAsset($account, (string) $chain['config']['flobitCollection']);
                if ($a && $a['templateId'] > 0 && $a['flowId'] === (string) $missing[$addr]) {
                    $out[$missing[$addr]] = $a['templateId'];
                    Cache::forever('sol-upgrader:tpl:'.$flovatar.':'.$missing[$addr], $a['templateId']);
                }
            }
        }

        return $out;
    }

    /**
     * A Flobit Core asset of the upgrader's Flobit collection (config flobitCollection, the program's own pin): owner,
     * flow id, template id. null = not a Core asset of that collection.
     */
    public static function poolAsset(?array $account, string $collection): ?array
    {
        if (! $account || ($account['owner'] ?? '') !== (string) config('solana_chain.mpl_core')) {
            return null;
        }
        $core = Decoder::coreAsset((string) $account['data']);
        if (! $core || ($core['groupKind'] ?? '') !== 'collection' || ($core['group'] ?? '') !== $collection) {
            return null;
        }
        $attrs = (array) ($core['attributes'] ?? []);

        return ['owner' => (string) $core['owner'], 'flowId' => (string) ($attrs['flow_id'] ?? ''), 'templateId' => (int) ($attrs['template_id'] ?? 0)];
    }

    /**
     * Template id => series of every Flobit-layer template that can be an upgrade INPUT (common, rare, epic), from the
     * flovatar instance's on-chain maps (catmap: category + series, raritymap) — the program checks exactly these. Plus
     * template id => rarity (the wallet read's rarity can come from another table; the program's map decides).
     *
     * @return array{0: array<string, int>, 1: array<string, string>}
     */
    public static function inputTemplates(?SolanaRpc $rpc = null): array
    {
        $flovatar = self::flovatarProgram();
        $cm = CategoryMap::load($rpc, $flovatar);
        $rm = RarityMap::load($rpc, $flovatar);
        $series = [];
        $rarity = [];
        $inputs = array_values(self::OUTPUTS);
        for ($t = 1; $t <= $cm->count(); $t++) {
            $c = $cm->template($t);
            $r = $rm->rarity($t);
            if ($c && isset(self::SLOT_OF[$c['category']]) && $r !== null && in_array($r, $inputs, true)) {
                $series[(string) $t] = (int) $c['series'];
                $rarity[(string) $t] = $r;
            }
        }

        return [$series, $rarity];
    }

    // ------------------------------------------------------------------------------------------------ page data

    /** Pure part: chain read + templates + input maps -> page data (App\Support\UpgraderPool::fromChain shape). */
    public static function fromChain(array $chain, array $templateOf, array $inputs = [[], []]): array
    {
        $cfg = $chain['config'];
        $host = TemplateMeta::hostFor(self::flovatarProgram());
        $meta = $host !== '' ? TemplateMeta::map($host) : [];
        $byCode = array_flip(self::RARITY_CODE);

        $rarities = [];
        foreach (self::OUTPUTS as $rarity => $input) {
            $rarities[$rarity] = self::emptyRarity($rarity, $input);
        }
        $pendingTotal = 0;
        foreach ($chain['pools'] as $p) {
            $rarity = $byCode[$p['rarity']] ?? null;
            if (! isset($rarities[$rarity])) {
                continue;
            }
            $pendingTotal += max(0, $p['nextTicket'] - $p['head']);
            $r = &$rarities[$rarity];
            $available = max(0, $p['len'] - $p['reserved']);
            $cats = array_fill_keys(self::CATEGORIES, 0);
            foreach ($p['entries'] as [$id, $code]) {
                $slot = self::SLOT_OF[$code] ?? null;
                if ($slot !== null) {
                    $cats[$slot]++;
                }
                $tid = $templateOf[$id] ?? null;
                if (! $tid || $slot === null) {
                    $r['unknown']++;

                    continue;
                }
                $k = (string) $tid;
                if (! isset($r['designs'][$k])) {
                    $name = isset($meta[$tid]['name']) && $meta[$tid]['name'] !== '' ? (string) $meta[$tid]['name'] : 'Flobit design #'.$tid;
                    $r['designs'][$k] = ['templateId' => (int) $tid, 'name' => $name, 'category' => $slot, 'series' => (int) $p['series'], 'count' => 0];
                }
                $r['designs'][$k]['count']++;
            }
            $r['available'] += $available;
            $r['inPool'] += $p['len'];
            $r['series'][(string) $p['series']] = ['available' => $available, 'inPool' => $p['len'], 'categories' => $cats];
            foreach (self::CATEGORIES as $cat) {
                $r['categories'][$cat] += $cats[$cat];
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
            'network' => (string) config('solana_chain.cluster'),
            'chain' => 'solana',
            'program' => self::program(),
            'enabled' => ! $cfg['commitPaused'],
            'revealPaused' => (bool) $cfg['revealPaused'],
            'price' => $cfg['dustPrice'] / 1e8,
            'maxPending' => (int) $cfg['maxPending'],
            'pendingTotal' => $pendingTotal,
            'height' => (int) $chain['slot'],
            'updatedAt' => now()->toIso8601String(),
            'stale' => false,
            'rarities' => array_values($rarities),
            'inputTemplates' => (object) ($inputs[0] ?? []),
            'inputRarities' => (object) ($inputs[1] ?? []),
        ];
    }

    private static function emptyRarity(string $rarity, string $input): array
    {
        return ['rarity' => $rarity, 'input' => $input, 'available' => 0, 'inPool' => 0, 'unknown' => 0,
            'series' => [], 'categories' => array_fill_keys(self::CATEGORIES, 0), 'designs' => []];
    }

    /** Snapshot shape when nothing could be read: everything 0 and upgrades off (fail closed). */
    public static function empty(bool $stale = false): array
    {
        $rarities = [];
        foreach (self::OUTPUTS as $rarity => $input) {
            $rarities[] = self::emptyRarity($rarity, $input);
        }

        return ['network' => (string) config('solana_chain.cluster'), 'chain' => 'solana', 'program' => self::program(), 'enabled' => false,
            'revealPaused' => false, 'price' => self::PRICE, 'maxPending' => self::MAX_PENDING, 'pendingTotal' => 0, 'height' => 0,
            'updatedAt' => null, 'stale' => $stale, 'rarities' => $rarities, 'inputTemplates' => (object) [], 'inputRarities' => (object) []];
    }

    // ------------------------------------------------------------------------------------------------ proof

    /**
     * Proof that the page's numbers are the chain's: a fresh read (no cache: config, pools and EVERY pool asset again)
     * against the snapshot the page serves. Rows [check, page, chain]; `ok` = all equal. Also checks that every pool
     * Flobit is held by the pool authority, has the pool's series/rarity in the program's maps and its entry category.
     */
    public static function verify(?SolanaRpc $rpc = null, ?array $page = null): array
    {
        $rpc ??= SolanaRpc::make();
        $page ??= self::snapshot();
        $chain = self::readChain($rpc);
        $flovatar = self::flovatarProgram();
        $auth = self::poolAuthority();
        $cm = CategoryMap::load($rpc, $flovatar);
        $rm = RarityMap::load($rpc, $flovatar);
        $byCode = array_flip(self::RARITY_CODE);
        $rows = [];
        $problems = [];
        $assets = [];
        foreach ($chain['pools'] as $p) {
            foreach ($p['entries'] as [$id]) {
                $assets[Addresses::asset('flobit', (string) $id, $flovatar)] = $id;
            }
        }
        $read = [];
        foreach ($rpc->accounts(array_keys($assets)) as $addr => $account) {
            $read[$assets[$addr]] = self::poolAsset($account, (string) $chain['config']['flobitCollection']);
        }
        $pageR = [];
        foreach ($page['rarities'] as $r) {
            $pageR[$r['rarity']] = $r;
        }
        $sum = [];
        foreach ($chain['pools'] as $p) {
            $rarity = $byCode[$p['rarity']] ?? '?';
            $key = $p['series'].'|'.$rarity;
            $ps = $pageR[$rarity]['series'][(string) $p['series']] ?? ['available' => null, 'inPool' => null, 'categories' => []];
            $rows[] = [$key.' inPool', $ps['inPool'], $p['len']];
            $rows[] = [$key.' available', $ps['available'], max(0, $p['len'] - $p['reserved'])];
            $cats = array_fill_keys(self::CATEGORIES, 0);
            foreach ($p['entries'] as [$id, $code]) {
                $slot = self::SLOT_OF[$code] ?? null;
                if ($slot === null) {
                    $problems[] = "$key flobit $id: entry category $code is not a layer";

                    continue;
                }
                $cats[$slot]++;
                $a = $read[$id] ?? null;
                if (! $a) {
                    $problems[] = "$key flobit $id: asset not readable";

                    continue;
                }
                if ($a['owner'] !== $auth) {
                    $problems[] = "$key flobit $id: held by {$a['owner']}, not the pool authority";
                }
                if ($a['flowId'] !== (string) $id) {
                    $problems[] = "$key flobit $id: asset says flow id {$a['flowId']}";
                }
                $tid = $a['templateId'];
                $t = $cm->template($tid);
                if (! $t || $t['series'] !== $p['series'] || (self::SLOT_OF[$t['category']] ?? null) !== $slot || $rm->rarity($tid) !== $rarity) {
                    $problems[] = "$key flobit $id: template $tid does not match the pool (catmap/raritymap)";
                }
                $sum[$rarity][$tid] = ($sum[$rarity][$tid] ?? 0) + 1;
            }
            foreach (self::CATEGORIES as $cat) {
                $rows[] = [$key.' '.$cat, (int) ($ps['categories'][$cat] ?? -1), $cats[$cat]];
            }
        }
        foreach (self::OUTPUTS as $rarity => $_) {
            $pr = $pageR[$rarity] ?? ['available' => null, 'designs' => [], 'unknown' => null];
            $designs = [];
            foreach ($pr['designs'] as $d) {
                $designs[(int) $d['templateId']] = (int) $d['count'];
            }
            $chainDesigns = $sum[$rarity] ?? [];
            ksort($designs);
            ksort($chainDesigns);
            $rows[] = [$rarity.' designs', count($designs), count($chainDesigns)];
            foreach ($chainDesigns + $designs as $tid => $_n) {
                $rows[] = [$rarity.' ×design '.$tid, $designs[$tid] ?? 0, $chainDesigns[$tid] ?? 0];
            }
            $rows[] = [$rarity.' available (all series)', $pr['available'], array_sum(array_map(fn ($p) => ($byCode[$p['rarity']] ?? '') === $rarity ? max(0, $p['len'] - $p['reserved']) : 0, $chain['pools']))];
        }
        $rows[] = ['enabled (commit not paused)', $page['enabled'], ! $chain['config']['commitPaused']];
        $rows[] = ['price ĐUST', $page['price'], $chain['config']['dustPrice'] / 1e8];
        $rows[] = ['max pending', $page['maxPending'], $chain['config']['maxPending']];
        $ok = ! $problems;
        foreach ($rows as $row) {
            $ok = $ok && $row[1] == $row[2];
        }

        return ['ok' => $ok, 'rows' => $rows, 'problems' => $problems, 'pageSlot' => (int) ($page['height'] ?? 0), 'chainSlot' => $chain['slot'],
            'program' => self::program(), 'flovatarProgram' => $flovatar];
    }
}
