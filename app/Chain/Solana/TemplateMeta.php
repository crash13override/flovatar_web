<?php

namespace App\Chain\Solana;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * Template names / categories / rarities of the Flobits of a Solana instance, from the SAME source as their art
 * (Art::hostFor: the host whose /api/image/template/{id} draws the card). A Solana Flobit's template id is an id of
 * the template table its program was seeded from (catmap / rarity map): on solana.flovatar.com the builders instance
 * holds MAINNET ids while this site's DB is Flow testnet's, so this DB's flovatar_templates row of the same id is
 * another template (tid 458 = Spark on mainnet, "Double Overtime" here). Host '' = this site's DB is the instance's
 * table: the page's own template list is right and nothing is fetched.
 *
 * The list = the host's GET /api/v2/templates (Controller::templatesLean('all'), no SVGs, ~250 KB), cached 1 h; the
 * last good copy is served for 7 days while a refresh fails, and a failed refresh is retried at most once a minute.
 */
class TemplateMeta
{
    private const FRESH = 3600;

    private const KEEP = 7 * 86400;

    private const FIELDS = ['id', 'name', 'category', 'color', 'series', 'rarity', 'description', 'max_mintable', 'burned', 'flow_id', 'flow_address'];

    /** @var array<string, array<int, array>> host => flow_id => meta (per process) */
    private static array $maps = [];

    /** Template source host of an instance's Flobits ('' = this site's DB). */
    public static function hostFor(?string $program): string
    {
        return rtrim(Art::hostFor($program), '/');
    }

    /** The host's lean template list (same shape as this site's window.templates); [] = unavailable. */
    public static function list(string $host): array
    {
        $host = rtrim($host, '/');
        if ($host === '') {
            return [];
        }
        $key = 'sol-tplmeta:v1:'.md5($host);
        $hit = Cache::get($key);
        $stale = is_array($hit) && is_array($hit['list'] ?? null) ? $hit['list'] : null;
        if ($stale !== null && (int) ($hit['at'] ?? 0) > now()->getTimestamp() - self::FRESH) {
            return $stale;
        }
        if (! Cache::add($key.':try', 1, 60)) {
            return $stale ?? [];
        }
        try {
            $rows = Http::timeout(10)->acceptJson()->get($host.'/api/v2/templates')->throw()->json();
            $list = [];
            foreach (is_array($rows) ? $rows : [] as $r) {
                if (is_array($r) && isset($r['flow_id']) && is_numeric($r['flow_id'])) {
                    $list[] = array_intersect_key($r, array_flip(self::FIELDS));
                }
            }
            if ($list) {
                Cache::put($key, ['at' => now()->getTimestamp(), 'list' => $list], self::KEEP);
                unset(self::$maps[$host]);

                return $list;
            }
            Log::warning('sol template meta: empty list from '.$host);
        } catch (Throwable $e) {
            Log::warning('sol template meta: '.$e->getMessage());
        }

        return $stale ?? [];
    }

    /** flow_id => {name, category, rarity, max_mintable} of the host's templates. */
    public static function map(string $host): array
    {
        $host = rtrim($host, '/');
        if (! isset(self::$maps[$host])) {
            $m = [];
            foreach (self::list($host) as $t) {
                $m[(int) $t['flow_id']] = ['name' => isset($t['name']) ? (string) $t['name'] : null, 'category' => isset($t['category']) ? (string) $t['category'] : null,
                    'rarity' => isset($t['rarity']) ? (string) $t['rarity'] : null, 'max_mintable' => isset($t['max_mintable']) ? (int) $t['max_mintable'] : null];
            }
            if (! $m) {
                return []; // not memoised: the next call may get the list
            }
            self::$maps[$host] = $m;
        }

        return self::$maps[$host];
    }

    /** Meta of one template of the host, or null (unknown there). */
    public static function of(string $host, int $templateId): ?array
    {
        return self::map($host)[$templateId] ?? null;
    }

    /** Tests: drop the per-process copies. */
    public static function flush(): void
    {
        self::$maps = [];
    }
}
