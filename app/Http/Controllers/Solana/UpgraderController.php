<?php

namespace App\Http\Controllers\Solana;

use App\Chain\Solana\Art;
use App\Chain\Solana\SolSite;
use App\Chain\Solana\UpgraderPool;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * Flobit Upgrader page on the Solana host (/upgrader, SOLANA_UPGRADER): the Flow page's UI (resources/views/upgrader.blade.php
 * → resources/views/sol-site/upgrader.blade.php, Alpine `upgraderPage` + the Solana chain mixin resources/js/sol-upgrader/page.js)
 * on the Solana Flobit Upgrader program (App\Chain\Solana\UpgraderPool). docs/SOLANA-SITE.md § Flobit Upgrader page.
 *   GET /upgrader                         page + pool snapshot (anonymous visitors see availability without a wallet)
 *   GET /sol/api/upgrader/pool[?minHeight=SLOT]  the snapshot (no-store; the page refreshes it after commit / reveal)
 *   GET /sol/image/template/{id}.svg      same-origin copy of a template's art from the instance's art source (the page
 *                                         crops layer thumbnails from it; the art source sends no CORS headers)
 */
class UpgraderController extends Controller
{
    public function show(Request $r)
    {
        // the layout / nav render as for Flow's `upgrader` route (it is the same page)
        if ($route = $r->route()) {
            $route->setAction(array_merge($route->getAction(), ['as' => 'upgrader']));
        }

        return view('sol-site.upgrader', [
            'pool' => UpgraderPool::snapshot(),
            'client' => SolSite::clientConfig(['upgraderPage' => ['pool' => '/sol/api/upgrader/pool']]),
        ]);
    }

    public function pool(Request $r)
    {
        $min = $r->query('minHeight');
        $min = is_string($min) && ctype_digit($min) ? (int) $min : null;

        return response()->json(UpgraderPool::snapshot($min))->header('Cache-Control', 'no-store');
    }

    public function templateSvg(int $id)
    {
        $host = Art::hostFor(UpgraderPool::flovatarProgram());
        if ($id < 1 || $id > 100000 || $host === '') {
            abort(404);
        }
        $key = 'sol-upgrader:tplsvg:'.md5($host).':'.$id;
        $svg = Cache::get($key);
        if (! is_string($svg) || $svg === '') {
            $svg = '';
            // one fetch per id per minute when the art source fails
            if (Cache::add($key.':try', 1, 60)) {
                try {
                    $res = Http::timeout(10)->get(rtrim($host, '/').'/api/image/template/'.$id);
                    $body = $res->successful() ? (string) $res->body() : '';
                    if (preg_match('#^\s*(<\?xml[^>]*>\s*)?<svg\b#', $body)) {
                        $svg = $body;
                        Cache::put($key, $svg, 86400);
                    }
                } catch (Throwable $e) {
                    Log::warning('sol upgrader template svg '.$id.': '.substr($e->getMessage(), 0, 200));
                }
            }
        }
        if ($svg === '') {
            abort(404);
        }

        return response($svg, 200, ['Content-Type' => 'image/svg+xml', 'Cache-Control' => 'public, max-age=86400',
            'Content-Security-Policy' => "default-src 'none'; style-src 'unsafe-inline'; img-src data:"]);
    }
}
