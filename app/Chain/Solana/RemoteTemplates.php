<?php

namespace App\Chain\Solana;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * Templates of an EXTRA instance from another site (SOLANA_BUILDERS_TEMPLATES_ORIGIN, e.g. https://flovatar.com).
 *
 * The builders program checks template ids against its on-chain maps (v4 = the MAINNET template table). A server whose
 * own DB is Flow testnet's (solana.flovatar.com on devnet) has other ids, so for the builders instance the builder pages
 * load the template sets + Likee series of the origin, and the item art / names of that instance's items come from the
 * origin too. Origin '' = this site's DB (mainnet, or a local copy of it). Responses are cached; a failed fetch is logged
 * and gives nothing (never this DB's non-matching rows).
 */
class RemoteTemplates
{
    public static function origin(): string
    {
        return rtrim((string) config('solana_builders.templates_origin', ''), '/');
    }

    /** The origin's copy of a local /templates/data/{set}.js URL. */
    public static function script(string $localUrl): string
    {
        $path = (string) parse_url($localUrl, PHP_URL_PATH);

        return preg_match('#^/templates/data/[a-z0-9_-]+\.js$#', $path) ? self::origin().$path : $localUrl;
    }

    /** window.series of the origin's Likee builder page ($path = /builder/dust or /builder/dust/{n}); null = unavailable. */
    public static function likeeSeries(string $path = '/builder/dust'): ?array
    {
        $o = self::origin();
        if ($o === '' || ! preg_match('#^/builder/dust(/\d{1,4})?$#', $path)) {
            return null;
        }

        return Cache::remember('sol-rtpl:series:'.md5($o.$path), 900, function () use ($o, $path) {
            try {
                // the origin's WAF answers 403 to the default Guzzle user agent on HTML pages (seen 26 Dec 2026:
                // every remote Likee composition was null); the data endpoints don't need it
                $html = (string) Http::withHeaders(['User-Agent' => 'Mozilla/5.0 (compatible; FlovatarSolanaSite/1.0)', 'Accept' => 'text/html'])
                    ->timeout(20)->get($o.$path)->throw()->body();
                if (preg_match('/window\.series = (.*?);\s*\n/s', $html, $m) && is_array($s = json_decode($m[1], true))) {
                    return $s;
                }
            } catch (Throwable $e) {
                Log::warning('sol remote series: '.$e->getMessage());
            }

            return null;
        });
    }

    /** One Likee series of the origin ({svg_prefix, svg_suffix, layers…}) or null. */
    public static function likeeSeriesRow(int $series): ?array
    {
        foreach ((array) self::likeeSeries() as $s) {
            if ((int) ($s['flow_id'] ?? 0) === $series) {
                return $s;
            }
        }

        return null;
    }

    /** Likee templates of a series from the origin's dust.js: flow_id => {name, layer, svg}. */
    public static function dustTemplates(int $series): array
    {
        $o = self::origin();
        if ($o === '') {
            return [];
        }

        return Cache::remember('sol-rtpl:dust:'.md5($o).':'.$series, 3600, function () use ($o, $series) {
            try {
                $js = (string) Http::timeout(30)->get($o.'/templates/data/'.($series === 1 ? 'dust' : 'dust'.$series).'.js')->throw()->body();
                $rows = json_decode(substr($js, (int) strpos($js, '['), strrpos($js, ']') - (int) strpos($js, '[') + 1), true);
                $out = [];
                foreach ((array) $rows as $r) {
                    if ((int) ($r['dust_series_id'] ?? 0) === $series) {
                        $out[(int) $r['flow_id']] = ['name' => (string) ($r['name'] ?? ''), 'layer' => (int) ($r['layer'] ?? 0), 'svg' => (string) ($r['svg'] ?? '')];
                    }
                }

                return $out;
            } catch (Throwable $e) {
                Log::warning('sol remote dust templates: '.$e->getMessage());

                return [];
            }
        });
    }

    /** Inner SVG of a Flovatar / Flobot / Flobit template from the origin (/api/image/template/{id} minus the outer <svg>). */
    public static function templateSvg(int $id): string
    {
        $o = self::origin();
        if ($o === '' || $id < 1) {
            return '';
        }

        return (string) Cache::remember('sol-rtpl:tpl:'.md5($o).':'.$id, 86400, function () use ($o, $id) {
            try {
                $svg = (string) Http::timeout(15)->get($o.'/api/image/template/'.$id)->throw()->body();
                if (preg_match('#^\s*<svg\b[^>]*>(.*)</svg>\s*$#s', $svg, $m)) {
                    return $m[1];
                }
            } catch (Throwable $e) {
                Log::warning('sol remote template '.$id.': '.$e->getMessage());
            }

            return '';
        });
    }
}
