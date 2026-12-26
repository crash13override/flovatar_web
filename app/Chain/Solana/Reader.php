<?php

namespace App\Chain\Solana;

use App\Models\SolListing;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * What the Solana pages read (item, wallet, still-on-Flow counts). Live chain reads with short caches; every live read
 * also refreshes the read model (Indexer::store), so the showroom heals even without the webhook.
 */
class Reader
{
    public function __construct(private ChainReader $chain, private ?Indexer $indexer = null) {}

    public static function make(): self
    {
        $chain = ChainReader::make();

        return new self($chain, new Indexer($chain));
    }

    /**
     * One item by (kind, Flow id): null when there is no live asset on Solana (it lives on Flow, or was burned).
     * Adds: slots [slot => {flobit_id, template_id, address}] for hosts, listing (sol_listings) and host for worn Flobits.
     */
    public function item(string $kind, string $flowId, bool $fresh = false): ?array
    {
        $address = $this->resolve($kind, $flowId, $fresh);
        $key = 'sol-chain:item:'.$address;
        if ($fresh) {
            Cache::forget($key);
        }
        $a = Cache::remember($key, max(3, (int) config('solana_chain.asset_ttl')), function () use ($address) {
            $a = $this->chain->asset($address);
            if ($a && $this->indexer) {
                try {
                    $this->indexer->store($a);
                } catch (Throwable $e) {
                    Log::warning('sol item not stored: '.$e->getMessage());
                }
            }

            return $a ?: false;
        });
        if (! $a) {
            return null;
        }
        $a['slots'] = [];
        $program = $a['program'] ?? Addresses::program();
        if (array_key_exists($kind, (array) config('solana_chain.host_slots')) || ($kind === 'collectible' && $a['equipped'])) {
            // hosts (Psyche Likee too, with its background: also listed when the flag is off so the art stays right)
            $map = CategoryMap::load($this->chain->rpc(), $program);
            foreach ($a['equipped'] as $flobitId => $templateId) {
                $slot = $map->slot($templateId) ?? 'other';
                $a['slots'][$slot] = ['flobit_id' => (string) $flobitId, 'template_id' => (int) $templateId, 'address' => Addresses::asset('flobit', $flobitId, $program)];
            }
            $a['equip_pda'] = Addresses::equip($a['address'], $program);
        }
        if ($kind === 'flobit') {
            $a['worn_by'] = DB::table('sol_equips')->where('flobit_address', $a['address'])->first(['host_kind', 'host_flow_id', 'host_address', 'slot']);
        }
        $a['listing'] = $this->listing($a['address']);
        if ($a['listing'] && $a['owner'] !== $a['listing']['list_state']) {
            // the asset left escrow (sold / delisted) since the row was written: drop the stale listing
            SolListing::where('asset_address', $a['address'])->delete();
            DB::table('sol_assets')->where('address', $a['address'])->where('holder', 'listing')->update(['holder' => 'wallet', 'owner' => $a['owner']]);
            $a['listing'] = null;
        }
        if (! $a['listing'] && $a['owner'] === Listings::listStatePda($a['address'])) {
            // in Tensor escrow but not indexed yet: read the ListState now
            try {
                if (Listings::make()->syncAsset($a['address'])) {
                    $a['listing'] = $this->listing($a['address']);
                }
            } catch (Throwable $e) {
                Log::warning('sol listing not read: '.$e->getMessage());
            }
        }

        return $a;
    }

    /**
     * Address of (kind, Flow id) among the instances: the default program's PDA when only one program is indexed; else
     * the indexed live row, else the first live PDA in instance order (default first). Unknown everywhere = the default
     * PDA (the caller reads it and finds nothing).
     */
    public function resolve(string $kind, string $flowId, bool $fresh = false): string
    {
        $programs = Addresses::programs();
        if (count($programs) < 2) {
            return Addresses::asset($kind, $flowId);
        }
        $cands = [];
        foreach ($programs as $p) {
            $cands[$p] = Addresses::asset($kind, $flowId, $p);
        }
        $key = 'sol-chain:resolve:'.$kind.':'.$flowId.':'.md5(implode(',', $programs));
        if ($fresh) {
            Cache::forget($key);
        }

        return Cache::remember($key, 60, function () use ($cands, $kind, $flowId) {
            try {
                $rows = DB::table('sol_assets')->where('kind', $kind)->where('flow_id', $flowId)->where('burnt', false)->whereIn('address', array_values($cands))->pluck('address')->all();
                foreach ($cands as $addr) {
                    if (in_array($addr, $rows, true)) {
                        return $addr;
                    }
                }
            } catch (Throwable) {
            }
            $live = $this->chain->assets(array_values($cands));
            foreach ($cands as $addr) {
                if (! empty($live[$addr])) {
                    return $addr;
                }
            }

            return reset($cands);
        });
    }

    public function listing(string $assetAddress): ?array
    {
        try {
            $l = SolListing::where('asset_address', $assetAddress)->first();
        } catch (Throwable) {
            return null;
        }

        return $l ? ['seller' => $l->seller, 'currency' => $l->currency, 'amount' => (string) $l->amount, 'list_state' => $l->list_state] : null;
    }

    /**
     * A wallet's Solana items, grouped by kind, each host with its worn Flobits (slots); plus the listings it made.
     *
     * @return array{items: array<string, array>, listed: array, count: int}
     */
    public function wallet(string $owner, bool $fresh = false): array
    {
        $key = 'sol-chain:wallet:'.$owner;
        if ($fresh) {
            Cache::forget($key);
        }
        $assets = Cache::remember($key, max(3, (int) config('solana_chain.wallet_ttl')), fn () => array_values($this->chain->wallet($owner)));
        $maps = [];
        $groups = [];
        foreach ($assets as $a) {
            $a['slots'] = [];
            if ($a['equipped']) {
                $p = $a['program'] ?? Addresses::program();
                $map = $maps[$p] ??= CategoryMap::load($this->chain->rpc(), $p);
                foreach ($a['equipped'] as $fid => $tid) {
                    $a['slots'][$map->slot($tid) ?? 'other'] = ['flobit_id' => (string) $fid, 'template_id' => (int) $tid];
                }
            }
            $groups[$a['kind']][] = $a;
        }
        foreach ($groups as &$list) {
            usort($list, fn ($x, $y) => strnatcmp($x['flow_id'], $y['flow_id']));
        }
        unset($list);
        $listed = [];
        try {
            $listed = SolListing::where('seller', $owner)->get(['asset_address', 'kind', 'flow_id', 'currency', 'amount'])->toArray();
        } catch (Throwable) {
        }

        return ['items' => $groups, 'listed' => $listed, 'count' => count($assets)];
    }

    /** Items a Flow address still holds on Flow (the indexed Flow tables): what "Still on Flow: N → Portal" counts. */
    public static function flowHoldings(string $flowAddress): array
    {
        $flowAddress = strtolower($flowAddress);
        if (! preg_match('/^0x[0-9a-f]{16}$/', $flowAddress)) {
            return ['flovatar' => 0, 'flobit' => 0, 'flobot' => 0, 'collectible' => 0, 'total' => 0];
        }

        return Cache::remember('sol-chain:flow-holdings:'.$flowAddress, 60, function () use ($flowAddress) {
            $count = function (string $table, ?callable $extra = null) use ($flowAddress) {
                try {
                    $q = DB::table(\App\Chain\FlowCatalog::table($table))->where('flow_address', $flowAddress);
                    if ($extra) {
                        $extra($q);
                    }

                    return $q->count();
                } catch (Throwable) {
                    return 0;
                }
            };
            $out = [
                'flovatar' => $count('flovatars'),
                'flobit' => $count('flovatar_components', fn ($q) => $q->where('destroyed', false)),
                'flobot' => $count('flobots'),
                'collectible' => $count('dust_collectibles'),
            ];
            $out['total'] = array_sum($out);

            return $out;
        });
    }
}
