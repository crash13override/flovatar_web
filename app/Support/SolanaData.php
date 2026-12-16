<?php

namespace App\Support;

use App\Chain\Solana\SolanaRpc;
use App\Chain\Solana\SolSite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * Solana-site read side of W1 (docs/SOLANA-SITE.md §Solana home, §ĐUST, rankings, activity): the v2 homepage data, the
 * ĐUST page (balance + drip per Flovatar), rankings and the activity of an address. Reads W2's index (sol_assets,
 * sol_events; App\Chain\Solana\Indexer) and, for ĐUST amounts only, the server RPC (App\Chain\Solana\SolanaRpc: the keyed
 * URL stays on the server). Every method degrades to empty values: a missing table, an unreachable RPC or an empty index
 * gives empty lists / nulls, never an exception, so the pages show their empty states.
 */
class SolanaData
{
    /** Solana host with W2's Solana data pages on. */
    public static function enabled(?Request $request = null): bool
    {
        return Chain::isSolana($request) && class_exists(SolSite::class) && SolSite::enabled();
    }

    private static function ttl(): int
    {
        return max(5, (int) config('solana_dust.ttl', 60));
    }

    private static function cached(string $key, callable $fn, ?int $ttl = null)
    {
        return Cache::remember('sol-w1:'.$key, $ttl ?? self::ttl(), function () use ($fn) {
            try {
                return $fn();
            } catch (Throwable $e) {
                report($e);

                return null;
            }
        });
    }

    // ------------------------------------------------------------------ drip (FlovatarInbox rule, P1 spec v1)

    /** Flovatar.getRarityScore in 1e-8 units (truncating, like UFix64): builders.rs rarity_score_e8. */
    public static function rarityScoreE8(int $rare, int $epic, int $legendary): int
    {
        [$r, $e, $l] = [max(0, $rare), max(0, $epic), max(0, $legendary)];
        $total = $r + $e + $l;
        $commons = max(0, 6 - $total);
        if ($total > 6) {
            if ($r > 0) {
                $r--;
            } elseif ($e > 0) {
                $e--;
            } elseif ($l > 0) {
                $l--;
            }
        }
        $score = $l * 125 + $e * 25 + $r * 5 + $commons;

        return intdiv(max(0, $score - 6) * 100 * 100000000, 744);
    }

    /** days × (3 + score) × rate, in 1e-8 ĐUST (builders.rs drip_amount). */
    public static function dripAmountE8(int $days, int $scoreE8, int $rateE8): int
    {
        $s = 3 * 100000000 + $scoreE8;
        $x = $days * $s; // (days · 1e8) · s / 1e8, then × rate / 1e8 (u128 in the program): split to stay in 64 bits
        $hi = intdiv($x, 100000000);
        $lo = $x % 100000000;

        return $hi * $rateE8 + intdiv($lo * $rateE8, 100000000);
    }

    /**
     * Drip of one Flovatar (builders program claim_drip, P1 spec v1.1). Start, as the program takes it: the `last_drip`
     * attribute (0 = distribution start) and the drip-start registry entry ($registry, Unix s) — the later one when both
     * exist — else the registry entry, else the program's `drip_unknown_start` ($unknownStart; 0 = the program refuses).
     *
     * @return array{known: bool, last: ?int, days: int, amount_e8: int, per_day_e8: int, score: float, next: ?int, source: ?string}
     */
    public static function drip(array $attrs, ?int $now = null, int $registry = 0, int $unknownStart = 0, array $program = []): array
    {
        $now ??= time();
        $cfg = (array) config('solana_dust.drip');
        $day = (int) ($cfg['day'] ?? 86400);
        // the program's own BuilderConfig values when read (dripStarts): drip_start is what `last_drip` 0 means (the
        // testnet-native devnet instance starts at testnet's distribution start, not 2023-07-07), drip_rate, drip_end
        $rate = (int) (($program['rate'] ?? 0) ?: ($cfg['rate_e8'] ?? 91447000));
        $zero = (int) (($program['start'] ?? 0) ?: ($cfg['start'] ?? 1688768515));
        if (($program['end'] ?? 0) > 0) {
            $now = min($now, (int) $program['end']);
        }
        $n = fn (string $k) => is_numeric($attrs[$k] ?? null) ? (int) $attrs[$k] : 0;
        $score = self::rarityScoreE8($n('rare'), $n('epic'), $n('legendary'));
        $perDay = self::dripAmountE8(1, $score, $rate);
        $raw = $attrs['last_drip'] ?? null;
        // the program parses the attribute as u32 (anything else = no attribute); 0 = the distribution start
        $attrStart = is_string($raw) || is_int($raw) ? (preg_match('/^\d{1,10}$/', (string) $raw) && (int) $raw <= 4294967295 ? (int) $raw : null) : null;
        $attrStart = $attrStart === 0 ? $zero : $attrStart;
        [$last, $source] = match (true) {
            $attrStart !== null => [max($attrStart, $registry), $registry > $attrStart ? 'registry' : 'attribute'],
            $registry > 0 => [$registry, 'registry'],
            $unknownStart > 0 => [$unknownStart, 'default'],
            default => [null, null],
        };
        if ($last === null) {
            // no start known yet (claim leaf without the attribute, no registry entry): the program refuses it
            return ['known' => false, 'last' => null, 'days' => 0, 'amount_e8' => 0, 'per_day_e8' => $perDay, 'score' => $score / 1e8, 'next' => null, 'source' => null];
        }
        $last = max($last, (int) ($cfg['start'] ?? 1688768515)); // spec v1.2 (review M-2): never before the distribution start
        $diff = $now - $last;
        $days = $diff > $day ? intdiv($diff, $day) : 0;

        return ['known' => true, 'last' => $last, 'days' => $days, 'amount_e8' => self::dripAmountE8($days, $score, $rate),
            'per_day_e8' => $perDay, 'score' => $score / 1e8, 'next' => $days > 0 ? null : $last + $day + 1, 'source' => $source];
    }

    public const DRIP_START_PER_CHUNK = 2500;

    public const DRIP_START_HEADER_LEN = 16;

    /**
     * DripClaimed events (spec v1.2: a claim larger than the day's cap / vault pays the whole days that fit) of one
     * confirmed transaction of the builders program: [{flow_id, owner, days, amount_e8, last_claimed}]. Read from the
     * "Program data:" logs emitted inside the builders program's own invocation; [] when the tx failed or is unknown.
     */
    public static function dripClaimed(string $signature): array
    {
        $program = (string) config('solana_dust.builders_program');
        if (! preg_match('/^[1-9A-HJ-NP-Za-km-z]{64,90}$/', $signature) || ! \App\Chain\Solana\Addresses::isAddress($program)) {
            return [];
        }
        try {
            $tx = SolanaRpc::make()->call('getTransaction', [$signature, ['encoding' => 'json', 'maxSupportedTransactionVersion' => 0, 'commitment' => 'confirmed']], 15);
        } catch (Throwable) {
            return [];
        }

        return self::dripClaimedFromTx(is_array($tx) ? $tx : null, $program);
    }

    /** @internal parsing half of dripClaimed() (tests) */
    public static function dripClaimedFromTx(?array $tx, string $program): array
    {
        if (! $tx || ($tx['meta']['err'] ?? null) !== null) {
            return [];
        }
        $disc = substr(hash('sha256', 'event:DripClaimed', true), 0, 8);
        $stack = [];
        $out = [];
        foreach ((array) ($tx['meta']['logMessages'] ?? []) as $line) {
            if (preg_match('/^Program (\S+) invoke \[\d+\]$/', (string) $line, $m)) {
                $stack[] = $m[1];
            } elseif (preg_match('/^Program (\S+) (success|failed)/', (string) $line)) {
                array_pop($stack);
            } elseif (end($stack) === $program && str_starts_with((string) $line, 'Program data: ')) {
                $d = base64_decode(substr((string) $line, 14), true);
                if ($d === false || strlen($d) < 72 || substr($d, 0, 8) !== $disc) {
                    continue;
                }
                $u64 = fn (int $o) => gmp_strval(gmp_import(strrev(substr($d, $o, 8)), 1, GMP_MSW_FIRST | GMP_BIG_ENDIAN));
                $out[] = ['flow_id' => $u64(8), 'owner' => \App\Services\SolanaIslands\Decoder::b58encode(substr($d, 16, 32)),
                    'days' => (int) $u64(48), 'amount_e8' => $u64(56), 'last_claimed' => unpack('q', substr($d, 64, 8))[1]];
            }
        }

        return $out;
    }

    /**
     * Drip-start registry entries of the builders program (`["dripstart", u16 LE id / 2500]`: 16-byte header, then 2,500
     * u32 LE Unix starts; 0 = none) for these Flovatar ids, and BuilderConfig.drip_unknown_start (the i64 at len − 64:
     * v1.1 = before 56 reserved bytes, v1.2 = before freeze_flow_height u64 + 48 reserved — same offset, checked on a
     * v1.2 localnet). Only with SOLANA_BUILDERS (the program must be on the cluster); cached.
     *
     * @return array{starts: array<string, int>, unknown: int}
     */
    public static function dripStarts(array $flowIds): array
    {
        $none = ['starts' => [], 'unknown' => 0];
        $program = (string) config('solana_dust.builders_program');
        if (! config('solana_dust.claim') || ! $flowIds || ! \App\Chain\Solana\Addresses::isAddress($program)) {
            return $none;
        }
        $chunks = array_values(array_unique(array_map(fn ($id) => intdiv((int) $id, self::DRIP_START_PER_CHUNK), $flowIds)));
        sort($chunks);
        $res = self::cached('drip-starts:'.$program.':'.implode(',', $chunks), function () use ($program, $chunks) {
            $pda = fn (array $seeds) => \Illuminate\Support\Facades\Cache::rememberForever('sol-pda:'.$program.':'.bin2hex(implode('|', $seeds)),
                fn () => \App\Services\SolanaIslands\Pda::find($seeds, $program)[0]);
            $keys = ['builders' => $pda(['builders'])];
            foreach ($chunks as $c) {
                $keys['c'.$c] = $pda(['dripstart', pack('v', $c)]);
            }
            $acc = \App\Chain\Solana\SolanaRpc::make()->accounts(array_values($keys));
            $out = ['chunks' => [], 'unknown' => 0];
            $b = $acc[$keys['builders']] ?? null;
            if ($b && $b['owner'] === $program && substr($b['data'], 0, 8) === substr(hash('sha256', 'account:BuilderConfig', true), 0, 8) && strlen($b['data']) >= 72) {
                $out['unknown'] = max(0, (int) unpack('q', substr($b['data'], -64, 8))[1]);
                // BuilderConfig fixed head (IDL): 8 disc, bump, pause u32, locked u8, 3 next ids, 8 prices, new_mint_drip_from_start,
                // 3 minted counters → drip_start i64 @127, drip_rate u64 @135, drip_end i64 @143
                if (strlen($b['data']) >= 151) {
                    $out['program'] = ['start' => max(0, (int) unpack('q', $b['data'], 127)[1]), 'rate' => max(0, (int) unpack('P', $b['data'], 135)[1]),
                        'end' => max(0, (int) unpack('q', $b['data'], 143)[1])];
                }
            }
            $disc = substr(hash('sha256', 'account:DripStartChunk', true), 0, 8);
            foreach ($chunks as $c) {
                $a = $acc[$keys['c'.$c]] ?? null;
                if ($a && $a['owner'] === $program && substr($a['data'], 0, 8) === $disc) {
                    $out['chunks'][$c] = base64_encode($a['data']);
                }
            }

            return $out;
        }, 60);
        if (! $res) {
            return $none;
        }
        $starts = [];
        foreach ($flowIds as $id) {
            $c = intdiv((int) $id, self::DRIP_START_PER_CHUNK);
            if (! isset($res['chunks'][$c])) {
                continue;
            }
            $d = base64_decode($res['chunks'][$c]);
            $o = self::DRIP_START_HEADER_LEN + ((int) $id % self::DRIP_START_PER_CHUNK) * 4;
            $v = strlen($d) >= $o + 4 ? unpack('V', substr($d, $o, 4))[1] : 0;
            if ($v > 0) {
                $starts[(string) $id] = $v;
            }
        }

        return ['starts' => $starts, 'unknown' => (int) $res['unknown']] + (isset($res['program']) ? ['program' => $res['program']] : []);
    }

    public static function formatDust(int|string|null $e8, int $places = 2): string
    {
        if ($e8 === null || $e8 === '') {
            return '—';
        }
        $v = (float) $e8 / 1e8;

        return number_format($v, $v > 0 && $v < 1 ? 4 : $places);
    }

    // ------------------------------------------------------------------ homepage

    /** @return array{flovatar: int, flobit: int, flobot: int, holders: int, arrivals: int, dust_supply_e8: ?string} */
    public static function stats(): array
    {
        $out = self::cached('stats', function () {
            $counts = DB::table('sol_assets')->where('burnt', false)->selectRaw('kind, count(*) c')->groupBy('kind')->pluck('c', 'kind')->all();
            $holders = DB::table('sol_assets')->where('burnt', false)->where('kind', 'flovatar')->where('holder', 'wallet')->distinct()->count('owner');
            $arrivals = DB::table('sol_events')->where('type', 'claim')->count();

            return ['flovatar' => (int) ($counts['flovatar'] ?? 0), 'flobit' => (int) ($counts['flobit'] ?? 0), 'flobot' => (int) ($counts['flobot'] ?? 0),
                'holders' => $holders, 'arrivals' => $arrivals];
        }) ?? ['flovatar' => 0, 'flobit' => 0, 'flobot' => 0, 'holders' => 0, 'arrivals' => 0];
        $out['dust_supply_e8'] = self::dustSupplyE8();

        return $out;
    }

    /** ĐUST supply on Solana (getTokenSupply), or null. */
    public static function dustSupplyE8(): ?string
    {
        $mint = (string) config('solana_dust.mint');

        return $mint === '' ? null : self::cached('supply:'.$mint, function () use ($mint) {
            $r = SolanaRpc::make()->call('getTokenSupply', [$mint, ['commitment' => 'confirmed']], 10);
            $a = $r['value']['amount'] ?? null;

            return is_string($a) && ctype_digit($a) ? $a : null;
        }, 300);
    }

    /**
     * Latest arrivals through the Portal (claim) and new mints, newest first, one row per asset.
     *
     * @return array<int, array{kind: string, flow_id: string, name: string, image: string, url: string, type: string, at: ?string, signature: string}>
     */
    public static function recentArrivals(int $limit = 8): array
    {
        return self::cached('arrivals:v2:'.$limit, function () use ($limit) {
            // a few hundred events back at most: test runs can leave long streaks of items without art (skipped below)
            $rows = DB::table('sol_events')->whereIn('type', ['claim', 'mint'])->whereNotNull('kind')->whereNotNull('flow_id')
                ->orderByDesc('block_time')->orderByDesc('id')->limit(max(60, $limit * 40))->get(['type', 'kind', 'flow_id', 'block_time', 'signature', 'asset_address']);
            $assets = DB::table('sol_assets')->whereIn('address', $rows->pluck('asset_address')->filter()->all())->get(['address', 'name', 'image', 'burnt', 'template_id'])->keyBy('address');
            $out = [];
            $seen = [];
            foreach ($rows as $r) {
                $k = $r->kind.':'.$r->flow_id;
                if (isset($seen[$k]) || count($out) >= $limit) {
                    continue;
                }
                $seen[$k] = true;
                $a = $assets->get($r->asset_address);
                $image = self::image((string) $r->kind, (string) $r->flow_id, (string) ($a->image ?? ''));
                if ($r->kind === 'flobit' && empty($a->image)) {
                    // a Flobit is its template's art (Luca 16 Dec: blank tiles); no art for that template = not shown
                    $tid = (int) ($a->template_id ?? 0);
                    if (! self::templateHasArt($tid)) {
                        continue;
                    }
                    $image = \App\Chain\Solana\Art::templateImage($tid);
                }
                $out[] = ['kind' => (string) $r->kind, 'flow_id' => (string) $r->flow_id, 'name' => (string) ($a->name ?? ucfirst((string) $r->kind).' #'.$r->flow_id),
                    'image' => $image, 'url' => self::itemPath((string) $r->kind, (string) $r->flow_id),
                    'type' => (string) $r->type, 'at' => $r->block_time ? (string) $r->block_time : null, 'signature' => (string) $r->signature];
            }

            return $out;
        }) ?? [];
    }

    /** A Flobit template with art: the templates origin's (mainnet ids, cached a day) or this site's. */
    private static function templateHasArt(int $tid): bool
    {
        if ($tid < 1) {
            return false;
        }
        if (\App\Chain\Solana\Art::remoteTemplates()) {
            return \App\Chain\Solana\RemoteTemplates::templateSvg($tid) !== '';
        }

        return (string) \App\Support\TemplateSvgs::get($tid) !== '';
    }

    /** Featured Flovatar on Solana: one of the twelve rarest, a different one each UTC day. */
    public static function featured(): ?array
    {
        $top = self::rarest(12);
        if (! $top) {
            return null;
        }
        // prefer Flovatars with their own art (a test asset without a Flow row / DAS image shows the placeholder)
        $withArt = array_values(array_filter($top, fn ($f) => ! str_contains($f['image'], 'sol-placeholder')));
        $top = $withArt ?: $top;

        return $top[intdiv(time(), 86400) % count($top)];
    }

    // ------------------------------------------------------------------ rankings

    /** @return array<int, array{flow_id: string, name: string, image: string, url: string, score: float, rare: int, epic: int, legendary: int, owner: string}> */
    public static function rarest(int $limit = 20): array
    {
        return self::cached('rarest:'.$limit, function () use ($limit) {
            $list = [];
            DB::table('sol_assets')->where('kind', 'flovatar')->where('burnt', false)->orderBy('id')
                ->select(['id', 'flow_id', 'name', 'image', 'attrs', 'owner', 'holder'])->chunk(1000, function ($rows) use (&$list) {
                    $flow = self::flowRows('flovatar', $rows->pluck('flow_id')->all());
                    foreach ($rows as $r) {
                        $a = is_array($r->attrs) ? $r->attrs : (json_decode((string) $r->attrs, true) ?: []);
                        $n = fn (string $k) => is_numeric($a[$k] ?? null) ? (int) $a[$k] : 0;
                        $list[] = ['flow_id' => (string) $r->flow_id, 'name' => (string) $r->name, 'image' => self::image('flovatar', (string) $r->flow_id, (string) $r->image, isset($flow[(string) $r->flow_id])),
                            'url' => self::itemPath('flovatar', (string) $r->flow_id), 'score' => self::rarityScoreE8($n('rare'), $n('epic'), $n('legendary')) / 1e8,
                            'rare' => $n('rare'), 'epic' => $n('epic'), 'legendary' => $n('legendary'), 'owner' => $r->holder === 'wallet' ? (string) $r->owner : ''];
                    }
                });
            usort($list, fn ($x, $y) => [$y['score'], (int) $x['flow_id']] <=> [$x['score'], (int) $y['flow_id']]);

            return array_slice($list, 0, $limit);
        }, 600) ?? [];
    }

    /** Wallets holding the most Flovatars on Solana (listed / worn items not counted). @return array<int, array{owner: string, flovatar: int, total: int}> */
    public static function collectors(int $limit = 20): array
    {
        return self::cached('collectors:'.$limit, function () use ($limit) {
            return DB::table('sol_assets')->where('burnt', false)->where('holder', 'wallet')->whereNotNull('owner')
                ->selectRaw("owner, sum(case when kind = 'flovatar' then 1 else 0 end) flovatar, count(*) total")
                ->groupBy('owner')->orderByDesc('flovatar')->orderByDesc('total')->orderBy('owner')->limit($limit)->get()
                ->map(fn ($r) => ['owner' => (string) $r->owner, 'flovatar' => (int) $r->flovatar, 'total' => (int) $r->total])->all();
        }, 300) ?? [];
    }

    /** Largest ĐUST holders (getTokenLargestAccounts + the token accounts' owners). @return array<int, array{owner: string, amount_e8: string}> */
    public static function dustHolders(int $limit = 20): array
    {
        $mint = (string) config('solana_dust.mint');

        return $mint === '' ? [] : (self::cached('dust-holders:'.$mint.':'.$limit, function () use ($mint, $limit) {
            $rpc = SolanaRpc::make();
            $largest = (array) ($rpc->call('getTokenLargestAccounts', [$mint, ['commitment' => 'confirmed']], 10)['value'] ?? []);
            $largest = array_slice(array_values(array_filter($largest, fn ($x) => ($x['amount'] ?? '0') !== '0')), 0, $limit);
            if (! $largest) {
                return [];
            }
            $infos = (array) ($rpc->call('getMultipleAccounts', [array_column($largest, 'address'), ['encoding' => 'base64']], 10)['value'] ?? []);
            $out = [];
            foreach ($largest as $i => $acc) {
                $data = base64_decode((string) ($infos[$i]['data'][0] ?? ''), true);
                $owner = $data !== false && strlen($data) >= 64 ? \App\Services\SolanaIslands\Decoder::b58encode(substr($data, 32, 32)) : (string) $acc['address'];
                $out[] = ['owner' => $owner, 'amount_e8' => (string) $acc['amount']];
            }

            return $out;
        }, 300) ?? []);
    }

    // ------------------------------------------------------------------ wallet: ĐUST + drip, activity

    /** ĐUST balance of a wallet (sum of its token accounts of the mint), 1e-8 units, or null when unknown. */
    public static function dustBalanceE8(string $owner): ?string
    {
        $mint = (string) config('solana_dust.mint');

        return $mint === '' ? null : self::cached('dust-bal:'.$mint.':'.$owner, function () use ($mint, $owner) {
            $r = SolanaRpc::make()->call('getTokenAccountsByOwner', [$owner, ['mint' => $mint], ['encoding' => 'jsonParsed', 'commitment' => 'confirmed']], 10);
            $sum = '0';
            foreach ((array) ($r['value'] ?? []) as $acc) {
                $amt = (string) ($acc['account']['data']['parsed']['info']['tokenAmount']['amount'] ?? '0');
                $sum = ctype_digit($amt) ? (string) ((int) $sum + (int) $amt) : $sum;
            }

            return $sum;
        }, 15);
    }

    /** The wallet's Flovatars on Solana with their drip. @return array<int, array> */
    /** Flovatar collection of the builders instance when the site indexes it as an extra instance, else '' (no filter). */
    public static function dripCollection(): string
    {
        $p = (string) config('solana_dust.builders_program');
        try {
            if ($p === '' || $p === \App\Chain\Solana\Addresses::program() || ! in_array($p, \App\Chain\Solana\Addresses::programs(), true)) {
                return '';
            }

            return (string) \App\Chain\Solana\Addresses::collectionOf('flovatar', $p);
        } catch (\Throwable) {
            return '';
        }
    }

    public static function walletDrip(string $owner, ?int $now = null): array
    {
        // the drip is paid by the builders program: only its own Flovatars (its instance's collection) can claim when the
        // site indexes several instances (App\Chain\Solana\Addresses::instances)
        $only = self::dripCollection();
        $rows = self::cached('wallet-flovatars:'.$owner.':'.$only, fn () => DB::table('sol_assets')->where('kind', 'flovatar')->where('burnt', false)
            ->where('owner', $owner)->when($only !== '', fn ($q) => $q->where('collection', $only))->orderBy('flow_id')->limit(500)->get(['flow_id', 'name', 'image', 'attrs', 'address'])
            ->map(fn ($r) => (array) $r)->all(), 15) ?? [];
        $out = [];
        $flow = self::flowRows('flovatar', array_column($rows, 'flow_id'));
        $reg = self::dripStarts(array_column($rows, 'flow_id'));
        foreach ($rows as $r) {
            $a = is_array($r['attrs']) ? $r['attrs'] : (json_decode((string) $r['attrs'], true) ?: []);
            $d = self::drip($a, $now, (int) ($reg['starts'][(string) $r['flow_id']] ?? 0), $reg['unknown'], (array) ($reg['program'] ?? []));
            $out[] = ['flow_id' => (string) $r['flow_id'], 'name' => (string) $r['name'], 'address' => (string) $r['address'],
                'image' => self::image('flovatar', (string) $r['flow_id'], (string) $r['image'], isset($flow[(string) $r['flow_id']])), 'url' => self::itemPath('flovatar', (string) $r['flow_id']),
                'drip' => $d + ['amount' => self::formatDust($d['amount_e8']), 'per_day' => self::formatDust($d['per_day_e8'], 4)]];
        }

        return $out;
    }

    /**
     * What happened to an address's items on Solana (sol_events): events whose new owner is the address, and events of
     * the items it holds now. Newest first.
     *
     * @return array{rows: array<int, array>, more: bool}
     */
    public static function activity(string $address, int $page = 1, int $per = 50): array
    {
        $page = max(1, min(200, $page));
        $res = self::cached('activity:'.$address.':'.$page, function () use ($address, $page, $per) {
            $mine = DB::table('sol_assets')->where('owner', $address)->limit(2000)->pluck('address')->all();
            $q = DB::table('sol_events')->where(function ($w) use ($address, $mine) {
                $w->where('data->owner', $address);
                if ($mine) {
                    $w->orWhereIn('asset_address', $mine);
                }
            })->orderByDesc('block_time')->orderByDesc('id')->offset(($page - 1) * $per)->limit($per + 1)
                ->get(['signature', 'block_time', 'type', 'kind', 'flow_id', 'asset_address', 'data']);
            $names = DB::table('sol_assets')->whereIn('address', $q->pluck('asset_address')->filter()->all())->pluck('name', 'address');
            $rows = [];
            foreach ($q->take($per) as $e) {
                $d = is_array($e->data) ? $e->data : (json_decode((string) $e->data, true) ?: []);
                $rows[] = ['type' => (string) $e->type, 'label' => self::eventLabel((string) $e->type), 'kind' => (string) $e->kind, 'flow_id' => (string) $e->flow_id,
                    'name' => (string) ($names[$e->asset_address] ?? ($e->kind ? ucfirst((string) $e->kind).' #'.$e->flow_id : 'Item')),
                    'url' => $e->kind && $e->flow_id !== null ? self::itemPath((string) $e->kind, (string) $e->flow_id) : null,
                    'at' => $e->block_time ? (string) $e->block_time : null, 'signature' => (string) $e->signature,
                    'incoming' => ($d['owner'] ?? null) === $address];
            }

            return ['rows' => $rows, 'more' => $q->count() > $per];
        }, 30);

        return $res ?? ['rows' => [], 'more' => false];
    }

    public static function eventLabel(string $type): string
    {
        return [
            'claim' => 'Arrived through the Portal', 'mint' => 'Minted', 'transfer' => 'Transferred', 'buy' => 'Bought',
            'list' => 'Listed', 'delist' => 'Listing cancelled', 'edit' => 'Listing changed', 'equip' => 'Equipped',
            'unequip' => 'Unequipped', 'open_pack' => 'Pack opened', 'burn' => 'Burned', 'update' => 'Updated',
            'dust_claim' => 'ĐUST arrived through the Portal',
        ][$type] ?? ucfirst(str_replace('_', ' ', $type));
    }

    // ------------------------------------------------------------------ helpers

    public static function itemPath(string $kind, string $flowId): string
    {
        $seg = \App\Chain\CrossChainMap::ITEM_PATHS[$kind] ?? null;

        return $seg ? '/'.$seg.'/'.$flowId : '/';
    }

    private static function image(string $kind, string $flowId, string $image, ?bool $hasFlow = null): string
    {
        $hasFlow ??= isset(self::flowRows($kind, [$flowId])[$flowId]);

        return \App\Chain\Solana\Art::itemImage($kind, $flowId, true, $hasFlow, $image !== '' ? $image : null);
    }

    /** Which of these ids have a Flow row (the Flow base SVG the Solana face image is built from). @return array<string, true> */
    private static function flowRows(string $kind, array $ids): array
    {
        $table = \App\Chain\CrossChainMap::FLOW_TABLES[$kind] ?? null;
        if (! $table || ! $ids) {
            return [];
        }
        try {
            return array_fill_keys(array_map('strval', DB::table(\App\Chain\FlowCatalog::table($table))->whereIn('flow_id', $ids)->pluck('flow_id')->all()), true);
        } catch (Throwable) {
            return [];
        }
    }
}
