<?php

namespace App\Chain\Solana;

use App\Services\SolanaIslands\Chain as IslandsChain;
use App\Services\SolanaIslands\Decoder;
use App\Services\SolanaIslands\Pda;
use App\Services\SolanaIslands\Rpc as IslandsRpc;
use App\Services\SolFub\SolChain;
use App\Support\SolanaData;
use App\Support\SolFub;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * Everything the collection page of the Solana host shows for one wallet (GET /sol/api/collection/{address}, docs/
 * SOLANA-SITE.md §Collection page). The page is testnet's Flow collection page (resources/views/collection.blade.php)
 * fed by a Solana adapter (resources/js/sol-collection): this is its data, read from the server's indexes and RPC only.
 *
 *   items    Reader::wallet() (every indexed instance: portal 5x55 + builders M321…): Flovatars, Flobots, Flobits
 *            (Sparks, boosts and TerraKits are Flobits of their category), Likees, packs; each with its item page and art
 *   listed   the wallet's market listings (sol_listings, the items sit in the market escrow)
 *   islands  Asteroid Islands of the islands program (SOLANA_ISLANDS), cards like the Flow islands tab
 *   funs     F.U.N.s: Core assets in the [\"funcoll\", fub] collection of a FUB of the FUB program (SOLANA_FUB)
 *   drip     ĐUST drip per Flovatar of the builders instance (SolanaData::walletDrip, claim_drip rule)
 * Every part degrades to empty on its own (a missing table / RPC error never hides the rest).
 */
class CollectionData
{
    public const SEGMENTS = ['flovatar' => 'flovatars', 'flobot' => 'flobots', 'flobit' => 'components', 'collectible' => 'collectibles'];

    /** attributes a card needs (rarity counts, parts, layers, name); never the eq: list (slots carry it) */
    private const KEEP_ATTRS = '/^(rare|epic|legendary|body|hair|facial_hair|eyes|nose|mouth|clothing|head|arms|legs|face|rarity|mint|series|name|type|items|layer_\d+)$/';

    public static function forWallet(string $address, bool $fresh = false): array
    {
        $out = ['address' => $address, 'items' => (object) [], 'listed' => [], 'islands' => [], 'funs' => [], 'count' => 0,
            'drip' => null, 'errors' => []];
        $w = null;
        try {
            $w = Reader::make()->wallet($address, $fresh);
            $items = [];
            foreach ($w['items'] as $kind => $list) {
                foreach ($list as $a) {
                    $items[$kind][] = self::card($kind, $a);
                }
            }
            $out['items'] = (object) $items;
            $out['count'] = (int) $w['count'];
            $out['listed'] = self::listed((array) $w['listed']);
        } catch (Throwable $e) {
            report($e);
            $out['errors'][] = 'items';
        }
        // the drip from the wallet read itself (chain attributes: a claim made a second ago is already counted), else the index
        $out['drip'] = self::drip($address, $w ? (array) ($w['items']['flovatar'] ?? []) : null);
        try {
            [$out['islands'], $out['funs']] = self::islandsAndFuns($address);
        } catch (Throwable $e) {
            report($e);
            $out['errors'][] = 'islands';
        }

        return $out;
    }

    /** One wallet item in the shape the page adapter maps to the Flow card objects. */
    public static function card(string $kind, array $a): array
    {
        $prog = $a['program'] ?? null;
        $tid = isset($a['template_id']) ? (int) $a['template_id'] : null;
        $c = [
            'kind' => $kind, 'address' => (string) ($a['address'] ?? ''), 'flow_id' => (string) $a['flow_id'], 'program' => $prog,
            'collection' => $a['collection'] ?? null, 'name' => (string) ($a['name'] ?? ''), 'template_id' => $tid,
            'attributes' => array_filter((array) ($a['attributes'] ?? []), fn ($k) => (bool) preg_match(self::KEEP_ATTRS, (string) $k), ARRAY_FILTER_USE_KEY),
            'worn' => count((array) ($a['slots'] ?? [])),
            'image' => $kind === 'flobit' ? Art::templateImage((int) $tid, $prog)
                : ($kind === 'collectible' && ! empty($a['slots']['background']) ? '/sol/image/collectible/'.$a['flow_id'].'.svg' // Psyche Likee background
                : Art::itemImage($kind, (string) $a['flow_id'], true, ! Art::isExtra($prog), $a['image'] ?? null, $prog)),
            'url' => self::url($kind, (string) $a['flow_id'], (string) ($a['address'] ?? '')),
        ];
        if ($kind === 'flobit' && $tid !== null) {
            // name / category / rarity from the template table of the item's ids = its art's source (TemplateMeta). Key
            // present = the page's own template list (this site's DB) is another id space: the adapter never reads it for
            // this card; null = unknown there. No key = this site's DB is the instance's table.
            $host = TemplateMeta::hostFor($prog);
            if ($host !== '') {
                try {
                    $c['template'] = TemplateMeta::of($host, $tid);
                } catch (Throwable) {
                    $c['template'] = null;
                }
            }
            try {
                $p = $prog ?? Addresses::program();
                $t = CategoryMap::load(null, $p)->template($tid);
                $c['category'] = $t['category'] ?? null; // numeric catmap category (sol-builders/tx.mjs CAT)
                if (Art::isExtra($p) || (config('solana_builders.enabled') && $p === (string) config('solana_builders.program'))) {
                    $c['rarity'] = RarityMap::load(null, $p)->rarity($tid);
                }
            } catch (Throwable) {
                // the page falls back to the template list (window.templates)
            }
        }

        return $c;
    }

    public static function url(string $kind, string $flowId, string $asset): string
    {
        if ($kind === 'pack') {
            // packs have no item page: the Solana packs page opens them; the market page / explorer otherwise
            return SolSite::marketEnabled() && $asset !== '' ? '/market/item/'.$asset : SolSite::explorer('address', $asset);
        }

        return '/'.(self::SEGMENTS[$kind] ?? $kind).'/'.$flowId;
    }

    /** Listings of the wallet (the items sit in the market escrow): cards + price. */
    private static function listed(array $rows): array
    {
        if (! $rows) {
            return [];
        }
        $assets = [];
        try {
            foreach (DB::table('sol_assets')->whereIn('address', array_column($rows, 'asset_address'))->get(['address', 'kind', 'flow_id', 'name', 'program', 'collection', 'attrs', 'image']) as $r) {
                $assets[$r->address] = $r;
            }
        } catch (Throwable) {
        }
        $out = [];
        foreach ($rows as $l) {
            $r = $assets[$l['asset_address']] ?? null;
            $attrs = $r ? (is_array($r->attrs) ? $r->attrs : (json_decode((string) $r->attrs, true) ?: [])) : [];
            $kind = (string) ($l['kind'] ?? ($r->kind ?? 'flovatar'));
            $card = self::card($kind, ['address' => $l['asset_address'], 'flow_id' => (string) $l['flow_id'], 'program' => $r->program ?? null,
                'collection' => $r->collection ?? null, 'name' => $r->name ?? '', 'attributes' => $attrs, 'image' => $r->image ?? null,
                'template_id' => $attrs['template_id'] ?? null, 'slots' => []]);
            $dust = (string) config('solana_market.dust.mint', '');
            $isDust = ($l['currency'] ?? null) !== null && $l['currency'] === $dust;
            $dec = ($l['currency'] ?? null) === null ? 9 : ($isDust ? 8 : 0);
            $out[] = $card + ['price' => (float) ((string) ($l['amount'] ?? '0')) / (10 ** $dec), 'currency' => ($l['currency'] ?? null) === null ? 'SOL' : ($isDust ? 'ĐUST' : 'units'),
                'priceText' => SolSite::price((string) ($l['amount'] ?? '0'), $l['currency'] ?? null), 'url' => SolSite::marketEnabled() ? '/market/item/'.$l['asset_address'] : $card['url']];
        }

        return $out;
    }

    /**
     * Drip per Flovatar of the builders instance (what claim_drip pays now) + totals. $flovatars = the wallet read's
     * Flovatars (live attributes); null = the index (SolanaData::walletDrip).
     */
    public static function drip(string $address, ?array $flovatars = null): array
    {
        $claim = (bool) config('solana_dust.claim');
        $out = ['claim' => $claim, 'program' => $claim ? (string) config('solana_dust.builders_program') : null, 'flovatars' => (object) [],
            'claimable_e8' => 0, 'per_day_e8' => 0];
        try {
            $rows = $flovatars === null ? SolanaData::walletDrip($address) : self::dripRows($flovatars);
        } catch (Throwable $e) {
            report($e);

            return $out;
        }
        $map = [];
        foreach ($rows as $r) {
            $d = $r['drip'];
            $map[$r['flow_id']] = ['address' => $r['address'], 'known' => (bool) $d['known'], 'days' => (int) $d['days'], 'amount_e8' => (int) $d['amount_e8'],
                'per_day_e8' => (int) $d['per_day_e8'], 'next' => $d['next']];
            $out['claimable_e8'] += (int) $d['amount_e8'];
            $out['per_day_e8'] += $d['known'] ? (int) $d['per_day_e8'] : 0;
        }
        $out['flovatars'] = (object) $map;

        return $out;
    }

    /** SolanaData::walletDrip's rows from live wallet items: only the builders instance's Flovatars (its program pays). */
    private static function dripRows(array $flovatars): array
    {
        $only = SolanaData::dripCollection();
        $list = array_values(array_filter($flovatars, fn ($a) => $only === '' || ($a['collection'] ?? null) === $only));
        $reg = SolanaData::dripStarts(array_column($list, 'flow_id'));
        $rows = [];
        foreach ($list as $a) {
            $rows[] = ['flow_id' => (string) $a['flow_id'], 'address' => (string) ($a['address'] ?? ''),
                'drip' => SolanaData::drip((array) ($a['attributes'] ?? []), null, (int) ($reg['starts'][(string) $a['flow_id']] ?? 0), $reg['unknown'], (array) ($reg['program'] ?? []))];
        }

        return $rows;
    }

    /**
     * Islands of the wallet (islands program, Flow islands-tab card fields) and its F.U.N.s. One getProgramAccounts on
     * mpl-core by owner (IslandsChain::wallet, cached 15 s) answers both.
     *
     * @return array{0: list<array>, 1: list<array>}
     */
    public static function islandsAndFuns(string $address): array
    {
        if (! config('solana_islands.enabled')) {
            return [[], []];
        }
        $chain = app(IslandsChain::class);
        $w = Cache::remember('sol-collection:islands:'.$address, 15, fn () => $chain->wallet($address));
        $cfg = $chain->rawConfig();
        $islands = array_map(fn ($s) => [
            'id' => (int) $s['serial'], 'serial' => (int) $s['serial'], 'designation' => (string) $s['designation'], 'name' => (string) $s['name'],
            'rarity' => (string) $s['rarity'], 'residents' => (int) $s['residents'], 'capacity' => (int) (($cfg['capacity'] ?? [])[$s['rarity']] ?? 0),
            'url' => '/islands/'.(int) $s['serial'], 'image' => '/islands/'.(int) $s['serial'].'/scene.svg',
        ], (array) ($w['islands'] ?? []));

        return [$islands, self::funs((array) ($w['others'] ?? []))];
    }

    /** F.U.N.s among a wallet's other Core assets: collection = [\"funcoll\", fub] of a FUB of the FUB program. */
    public static function funs(array $others): array
    {
        $program = (string) config('solfub.program_id');
        if (! SolFub::active() || ! SolFub::isAddress($program) || ! $others) {
            return [];
        }
        $fubs = self::fubCollections($program);
        $out = [];
        foreach ($others as $o) {
            $fub = $fubs[$o['collection'] ?? ''] ?? null;
            if (! $fub || ! preg_match('/#(\d{1,10})\s*$/', (string) $o['name'], $m)) {
                continue;
            }
            $serial = (int) $m[1];
            if (Pda::find(['fun', Decoder::b58decode($fub['address']), pack('V', $serial)], $program)[0] !== $o['asset']) {
                continue; // not the F.U.N. PDA of that serial: not one of ours
            }
            $out[] = ['asset' => $o['asset'], 'fub' => $fub['address'], 'fubId' => $fub['id'], 'fubName' => $fub['name'], 'serial' => $serial,
                'name' => (string) $o['name'], 'url' => '/fub/'.$fub['id'].'/fun/'.$serial, 'image' => self::funImage($fub, $o['asset'], $program)];
        }

        return $out;
    }

    /** funcoll PDA => {address, id, name} of every FUB of the program (cached 2 min). */
    public static function fubCollections(string $program): array
    {
        return Cache::remember('sol-collection:fubs:'.$program, 120, function () use ($program) {
            $rpc = app(IslandsRpc::class);
            $disc = Decoder::b58encode(SolChain::disc('FubState'));
            $out = [];
            foreach ($rpc->programAccounts($program, [['memcmp' => ['offset' => 0, 'bytes' => $disc]]]) as $addr => $d) {
                try {
                    $st = SolChain::decodeFub((string) $d);
                } catch (Throwable) {
                    continue;
                }
                $coll = Pda::find(['funcoll', Decoder::b58decode($addr)], $program)[0];
                $out[$coll] = ['address' => $addr, 'id' => (int) $st['id'], 'name' => self::fubName((string) $d) ?: 'FUB #'.$st['id'], 'layers' => self::fubLayers((string) $d)];
            }

            return $out;
        });
    }

    /** FubState layer slots after the fixed header (16 × 25 bytes at 306: key[16], keyLen, kind, z, …), z order. */
    public static function fubLayers(string $d): array
    {
        $layers = [];
        if (strlen($d) < 306 + 16 * 25) {
            return [];
        }
        for ($slot = 0, $o = 306; $slot < 16; $slot++, $o += 25) {
            if (ord($d[$o + 17]) !== 0) {
                $layers[] = ['slot' => $slot, 'key' => substr($d, $o, min(16, ord($d[$o + 16]))), 'z' => ord($d[$o + 18])];
            }
        }
        usort($layers, fn ($a, $b) => $a['z'] <=> $b['z']);

        return $layers;
    }

    public static function fubName(string $d): string
    {
        $o = 306 + 16 * 25;
        if (strlen($d) < $o + 4) {
            return '';
        }
        $len = unpack('V', $d, $o)[1];
        $name = $len > 0 && $len <= 64 && strlen($d) >= $o + 4 + $len ? substr($d, $o + 4, $len) : '';

        return mb_check_encoding($name, 'UTF-8') ? trim($name) : '';
    }

    /**
     * Art of a F.U.N.: its items (asset attribute per layer key = item id) composed in z order by the site's compose
     * endpoint (/fub-content/sol/compose.svg, items known to this server). null = no art (the card shows the FUB art).
     */
    private static function funImage(array $fub, string $asset, string $program): ?string
    {
        try {
            return Cache::remember('sol-collection:fun-art:'.$asset, 600, function () use ($fub, $asset, $program) {
                $rpc = app(IslandsRpc::class);
                $acc = $rpc->accounts([$asset])[$asset] ?? null;
                $a = $acc ? Decoder::coreAsset((string) $acc['data']) : null;
                if (! $a) {
                    return null;
                }
                $ids = [];
                foreach ($fub['layers'] as $l) {
                    $v = $a['attributes'][$l['key']] ?? null;
                    if (is_string($v) && ctype_digit($v)) {
                        $ids[] = (int) $v;
                    }
                }
                if (! $ids) {
                    return null;
                }
                $chunks = array_values(array_unique(array_map(fn ($i) => intdiv($i, 128), $ids)));
                $keys = array_map(fn ($c) => Pda::find(['fubitems', Decoder::b58decode($fub['address']), pack('v', $c)], $program)[0], $chunks);
                $accs = $rpc->accounts($keys);
                $shas = [];
                foreach ($ids as $id) {
                    $d = (string) (($accs[$keys[array_search(intdiv($id, 128), $chunks, true)]] ?? [])['data'] ?? '');
                    $o = 44 + ($id % 128) * 68;
                    if (strlen($d) >= $o + 68) {
                        $shas[] = bin2hex(substr($d, $o + 8, 32));
                    }
                }

                return $shas ? '/fub-content/sol/compose.svg?h='.implode(',', $shas) : null;
            });
        } catch (Throwable) {
            return null;
        }
    }
}
