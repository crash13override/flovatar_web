<?php

namespace App\Chain\Solana;

use App\Models\SolAsset;
use App\Models\SolEquip;
use App\Models\SolEvent;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

/**
 * Indexer v1 (docs/SOLANA-SITE.md §F2): keeps the read model (sol_assets, sol_equips, sol_events; sol_listings via the
 * market reader) in step with the chain.
 *  - backfill(): every asset of every configured collection (DAS / gPA) confirmed with raw account reads.
 *  - webhook(): a Helius webhook delivery (raw or enhanced transactions): the touched accounts that are our Core assets
 *    are re-read from chain and stored; one sol_events row per (signature, asset).
 *  - store(): self-healing writes from the item pages' live reads.
 * The chain stays the source of truth; every write is an idempotent upsert of what the chain says now.
 */
class Indexer
{
    /** @var array<string, CategoryMap> program => map */
    private array $maps = [];

    public function __construct(private ChainReader $reader, private ?CategoryMap $map = null) {}

    public static function make(): self
    {
        return new self(ChainReader::make());
    }

    /** Category map of an instance (the injected map, when given, serves every instance: tests). */
    private function map(?string $program = null): CategoryMap
    {
        if ($this->map) {
            return $this->map;
        }
        $program = $program ?: Addresses::program();

        return $this->maps[$program] ??= CategoryMap::load($this->reader->rpc(), $program);
    }

    /** @return array{assets: int, equips: int, burnt: int, kinds: array} */
    public function backfill(?string $onlyKind = null, ?callable $log = null): array
    {
        $log ??= fn () => null;
        $stats = ['assets' => 0, 'equips' => 0, 'burnt' => 0, 'kinds' => []];
        foreach (Addresses::collections() as $collection => $kind) {
            if ($onlyKind !== null && $kind !== $onlyKind) {
                continue;
            }
            $listed = $this->reader->collection($collection);
            $live = $this->reader->assets(array_keys($listed));
            $n = 0;
            foreach ($listed as $addr => $das) {
                $a = $live[$addr] ?? null;
                if (! $a) {
                    $this->markBurnt($addr, $das);
                    $stats['burnt']++;

                    continue;
                }
                $a['image'] = $das['image'] ?? '';
                $this->store($a);
                $n++;
            }
            $stats['kinds'][$kind] = ($stats['kinds'][$kind] ?? 0) + $n; // summed over the instances
            $stats['assets'] += $n;
            $log("{$kind}: {$n} live, collection {$collection} (program ".Addresses::programOf($collection).')');
        }
        $stats['equips'] = SolEquip::count();

        return $stats;
    }

    /**
     * Drop the read-model rows of collections that are no longer configured (an instance taken out of
     * SOLANA_CHAIN_EXTRA_PROGRAMS, e.g. the first devnet builders instance): assets, their equips / listings / events.
     * The chain stays the truth; the rows are only an index. Returns counts per table.
     */
    public static function prune(): array
    {
        $keep = array_keys(Addresses::collections());
        $gone = DB::table('sol_assets')->whereNotIn('collection', $keep)->pluck('address')->all();
        $out = ['assets' => 0, 'equips' => 0, 'listings' => 0, 'events' => 0];
        foreach (array_chunk($gone, 500) as $chunk) {
            $out['equips'] += DB::table('sol_equips')->whereIn('host_address', $chunk)->orWhereIn('flobit_address', $chunk)->delete();
            $out['listings'] += DB::table('sol_listings')->whereIn('asset_address', $chunk)->delete();
            $out['events'] += DB::table('sol_events')->whereIn('asset_address', $chunk)->delete();
            $out['assets'] += DB::table('sol_assets')->whereIn('address', $chunk)->delete();
        }

        return $out;
    }

    /** Upsert one live asset (AssetData shape) + its worn Flobits. */
    public function store(array $a): SolAsset
    {
        $now = Carbon::now();
        $row = DB::transaction(function () use ($a, $now) {
            // a re-mint after a burn reuses the PDA address: (kind, flow_id) and address both identify the row
            // (same collection: two instances may both have a #N of a kind)
            $row = SolAsset::where('address', $a['address'])->first()
                ?? SolAsset::where('kind', $a['kind'])->where('flow_id', $a['flow_id'])->where('collection', $a['collection'])->first()
                ?? new SolAsset;
            $worn = $a['kind'] === 'flobit' ? SolEquip::where('flobit_address', $a['address'])->first() : null;
            $equipPda = $worn ? Addresses::equip($worn->host_address, $a['program'] ?? null) : null;
            // a listed asset sits in Tensor Marketplace escrow: owner = its ListState PDA ["list_state", asset]
            $holder = $worn && $equipPda === $a['owner'] ? 'equip' : ($a['owner'] === Listings::listStatePda($a['address']) ? 'listing' : 'wallet');
            $row->fill([
                'address' => $a['address'],
                'kind' => $a['kind'],
                'flow_id' => $a['flow_id'],
                'collection' => $a['collection'],
                'owner' => $a['owner'],
                'holder' => $holder,
                'equip_host' => $holder === 'equip' ? $worn->host_address : null,
                'name' => mb_substr((string) $a['name'], 0, 128),
                'template_id' => $a['template_id'],
                'series' => $a['series'],
                'attrs' => $a['attributes'],
                'json_uri' => mb_substr((string) $a['json_uri'], 0, 255) ?: null,
                'image' => ($a['image'] ?? '') !== '' ? mb_substr($a['image'], 0, 255) : $row->image,
                'burnt' => false,
                'chain_seen_at' => $now,
            ]);
            $row->save();
            // hosts; a Psyche Likee too (it wears a Flovatar background on programs with feat/likee-background)
            if (in_array($a['kind'], ['flovatar', 'flobot', 'collectible'], true)) {
                $this->storeEquips($a);
            }

            return $row;
        });

        return $row;
    }

    /** Replace the worn-Flobit rows of a host with what its attributes say now; mark those Flobits as worn. */
    private function storeEquips(array $host): void
    {
        $keep = [];
        $program = $host['program'] ?? null;
        foreach ($host['equipped'] as $flobitId => $templateId) {
            $flobitAddr = Addresses::asset('flobit', $flobitId, $program);
            SolEquip::updateOrCreate(
                ['host_address' => $host['address'], 'flobit_flow_id' => $flobitId],
                ['host_kind' => $host['kind'], 'host_flow_id' => $host['flow_id'], 'slot' => $this->map($program)->slot($templateId) ?? 'other',
                    'flobit_address' => $flobitAddr, 'template_id' => $templateId]
            );
            SolAsset::where('address', $flobitAddr)->update(['holder' => 'equip', 'equip_host' => $host['address'], 'owner' => Addresses::equip($host['address'], $program)]);
            $keep[] = (string) $flobitId;
        }
        $gone = SolEquip::where('host_address', $host['address'])->get()->filter(fn ($e) => ! in_array((string) $e->flobit_flow_id, $keep, true));
        foreach ($gone as $e) {
            SolAsset::where('address', $e->flobit_address)->where('equip_host', $host['address'])->update(['holder' => 'wallet', 'equip_host' => null]);
            $e->delete();
        }
    }

    private function markBurnt(string $address, ?array $das): void
    {
        SolAsset::where('address', $address)->update(['burnt' => true, 'holder' => 'other', 'equip_host' => null, 'chain_seen_at' => Carbon::now()]);
        SolEquip::where('host_address', $address)->delete();
    }

    // ------------------------------------------------------------------------------------------ webhook

    /**
     * A Helius webhook delivery: a list of transactions (raw: transaction.message.accountKeys + meta.logMessages;
     * enhanced: accountData[].account + type). Returns [transactions, assets refreshed, events written].
     */
    public function webhook(array $payload): array
    {
        $txs = array_is_list($payload) ? $payload : [$payload];
        $stats = ['transactions' => 0, 'assets' => 0, 'events' => 0];
        foreach (array_slice($txs, 0, 100) as $tx) {
            if (! is_array($tx)) {
                continue;
            }
            $stats['transactions']++;
            [$sig, $slot, $time, $keys, $type] = self::parseTx($tx);
            if ($sig === '' || ! $keys) {
                continue;
            }
            // our assets among the touched accounts: read them all (getMultipleAccounts, 100/call), keep Core assets
            // of our collections (this also catches brand-new mints and burns of known rows)
            $known = SolAsset::whereIn('address', $keys)->pluck('address')->all();
            $live = $this->reader->assets($keys);
            foreach ($keys as $k) {
                $a = $live[$k] ?? null;
                if (! $a && ! in_array($k, $known, true)) {
                    continue;
                }
                if ($a) {
                    $this->store($a);
                    if (in_array($type, ['list', 'delist', 'buy', 'edit', 'transfer'], true) || ($row = SolAsset::where('address', $k)->first()) && $row->holder === 'listing') {
                        try {
                            Listings::make()->syncAsset($k);
                        } catch (\Throwable $e) {
                            Log::warning('sol webhook listing not refreshed: '.$e->getMessage());
                        }
                    }
                } else {
                    $this->markBurnt($k, null);
                }
                $stats['assets']++;
                $row = SolAsset::where('address', $k)->first();
                try {
                    SolEvent::firstOrCreate(
                        ['signature' => $sig, 'asset_address' => $k, 'type' => $a ? $type : 'burn'],
                        ['slot' => $slot, 'block_time' => $time ? Carbon::createFromTimestamp($time) : null, 'kind' => $row?->kind,
                            'flow_id' => $row?->flow_id, 'source' => 'webhook', 'data' => ['owner' => $a['owner'] ?? null]]
                    );
                    $stats['events']++;
                } catch (\Throwable $e) {
                    Log::warning('sol webhook event not stored: '.$e->getMessage());
                }
            }
        }

        return $stats;
    }

    /** @return array{0: string, 1: ?int, 2: ?int, 3: array<string>, 4: string} signature, slot, time, account keys, type */
    public static function parseTx(array $tx): array
    {
        $sig = (string) ($tx['signature'] ?? ($tx['transaction']['signatures'][0] ?? ''));
        $slot = isset($tx['slot']) ? (int) $tx['slot'] : null;
        $time = isset($tx['timestamp']) ? (int) $tx['timestamp'] : (isset($tx['blockTime']) ? (int) $tx['blockTime'] : null);
        $keys = [];
        foreach ((array) ($tx['transaction']['message']['accountKeys'] ?? []) as $k) {
            $keys[] = is_array($k) ? (string) ($k['pubkey'] ?? '') : (string) $k;
        }
        foreach ((array) ($tx['meta']['loadedAddresses']['writable'] ?? []) as $k) {
            $keys[] = (string) $k;
        }
        foreach ((array) ($tx['accountData'] ?? []) as $a) {
            $keys[] = (string) ($a['account'] ?? '');
        }
        $keys = array_values(array_unique(array_filter($keys, fn ($k) => Addresses::isAddress($k))));
        $logs = implode("\n", (array) ($tx['meta']['logMessages'] ?? []));

        return [$sig, $slot, $time, array_slice($keys, 0, 64), self::eventType((string) ($tx['type'] ?? ''), $logs)];
    }

    public static function eventType(string $enhanced, string $logs): string
    {
        $map = [
            '/Instruction: (EquipHost|Equip)\b/' => 'equip',
            '/Instruction: (UnequipHost|Unequip)\b/' => 'unequip',
            '/Instruction: (ClaimNft|ClaimAttested)\b/' => 'claim',
            '/Instruction: OpenPack\b/' => 'open_pack',
            '/Instruction: (BuyCore|BuyCoreSpl)\b/' => 'buy',
            '/Instruction: (ListCore)\b/' => 'list',
            '/Instruction: (DelistCore)\b/' => 'delist',
            '/Instruction: (EditCore|Edit)\b/' => 'edit',
            '/Instruction: Transfer(V1)?\b/' => 'transfer',
            '/Instruction: Burn(V1)?\b/' => 'burn',
        ];
        foreach ($map as $re => $type) {
            if (preg_match($re, $logs)) {
                return $type;
            }
        }
        $e = strtolower($enhanced);

        return match (true) {
            str_contains($e, 'transfer') => 'transfer',
            str_contains($e, 'sale') => 'buy',
            str_contains($e, 'cancel') => 'delist',
            str_contains($e, 'listing') => 'list',
            str_contains($e, 'burn') => 'burn',
            str_contains($e, 'mint') => 'mint',
            default => 'update',
        };
    }
}
