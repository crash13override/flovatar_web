<?php

namespace App\Http\Controllers;

use App\Services\SolanaIslands\Belt;
use App\Services\SolanaIslands\Chain;
use App\Support\Chain as SiteChain;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Route;
use Throwable;

/**
 * /islands of the Solana site host: the WebGL Asteroid belt (the testnet belt of the Flow site, resources/js/islands/belt/*)
 * fed by the islands program, inside the site's v2 layout (docs/SOLANA-ISLANDS.md § Belt).
 *
 * - Page: server-rendered island list (no-WebGL / reduced-motion / no-JS view, links to every island page), the 3D belt
 *   starts on top of it in the browser (resources/js/sol-belt). An islands host that is NOT the Solana site host and the
 *   demo pages (`?mock=1`) keep the islands' own page (SolanaIslandsController::index).
 * - /islands/api/belt: compact manifest (the Flow belt's format), /islands/api/belt/art/{serial}-{key}.svg: the island
 *   scene without its sky, content-keyed (the page draws the atlas cells and close-up sprites from it).
 */
class SolanaIslandsBeltController extends Controller
{
    public const PER_PAGE = 60;

    public function __construct(private Chain $chain, private Belt $belt) {}

    public function index(Request $request)
    {
        if (! SiteChain::isSolana($request) || ($request->has('mock') && $request->query('mock') !== '0')) {
            return app(SolanaIslandsController::class)->index();
        }
        $cluster = (string) config('solana_islands.cluster');
        $mainnet = $cluster === 'mainnet-beta';
        $islands = [];
        $prefix = 'K313/';
        $error = false;
        try {
            $prefix = $this->chain->rawConfig()['designationPrefix'] ?: $prefix;
            foreach ($this->chain->islands() as $s) {
                if ($s['owner']) {
                    $islands[] = Chain::card($s, $prefix);
                }
            }
        } catch (Throwable $e) {
            report($e);
            $error = true;
        }
        $counts = ['common' => 0, 'epic' => 0, 'legendary' => 0];
        foreach ($islands as $i) {
            $counts[$i['rarity']] = ($counts[$i['rarity']] ?? 0) + 1;
        }
        $page = max(1, (int) $request->query('page', 1));
        $list = new LengthAwarePaginator(array_slice($islands, ($page - 1) * self::PER_PAGE, self::PER_PAGE), count($islands), self::PER_PAGE, $page,
            ['path' => '/islands', 'query' => array_filter(['view' => $request->query('view') === 'list' ? 'list' : null])]);
        $boot = [
            'manifest' => '/islands/api/belt',
            'api' => '/islands/api',
            'cluster' => $cluster,
            'explorer' => 'https://explorer.solana.com',
            'explorerSuffix' => $mainnet ? '' : '?cluster='.$cluster,
            'collection' => Route::has('sol.collection'),
            'center' => (string) config('islands.belt.center_name', 'Nova City'),
            'demo' => ! $mainnet,
            'demoDefault' => (int) config('islands.belt.demo_default', 2000),
            'prefix' => $prefix,
        ];

        return response()->view('sol-islands.belt', ['boot' => $boot, 'islands' => $list, 'total' => count($islands), 'counts' => $counts,
            'prefix' => $prefix, 'chainError' => $error, 'terraformUrl' => '/builder/asteroid'])
            ->header('X-Robots-Tag', $mainnet ? 'all' : 'noindex, nofollow');
    }

    public function manifest()
    {
        try {
            return response()->json($this->belt->manifest())->header('Cache-Control', 'public, max-age=10, s-maxage=30');
        } catch (Throwable $e) {
            report($e);

            return response()->json(['error' => 'chain-unavailable'], 503)->header('Cache-Control', 'no-store');
        }
    }

    /** Island scene without its sky. A current key is immutable; an old key gets today's art, briefly cacheable. */
    public function art(int $serial, string $key)
    {
        try {
            $s = $this->chain->island($serial);
        } catch (Throwable $e) {
            return response('', 503, ['Cache-Control' => 'no-store']);
        }
        abort_unless($s && $s['owner'] && $s['layers'], 404);
        $drawn = $this->belt->drawn($s);
        $art = $this->belt->art($s, $drawn);
        $current = $drawn !== null && hash_equals(Belt::key($s, $drawn), $key) && $art['complete'];

        return response($art['svg'], 200, ['Content-Type' => 'image/svg+xml',
            'Cache-Control' => $current ? 'public, max-age=31536000, immutable' : 'public, max-age=60',
            'Content-Security-Policy' => "default-src 'none'; style-src 'unsafe-inline'; img-src data:",
            'X-Content-Type-Options' => 'nosniff']);
    }
}
