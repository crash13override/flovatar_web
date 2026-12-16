<?php

namespace App\Http\Controllers;

use App\Chain\Solana\SendRelay;
use App\Models\Flovatar;
use App\Services\Islands\ResidentArt;
use App\Services\SolanaIslands\Art;
use App\Services\SolanaIslands\Chain;
use App\Services\SolanaIslands\Decoder;
use App\Services\SolanaIslands\Rpc;
use App\Services\SolanaIslands\RpcError;
use App\Services\SolanaIslands\TxGuard;
use App\Support\PortalPrivy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use InvalidArgumentException;
use Throwable;

/**
 * Asteroid Islands on Solana (config/solana_islands.php, docs/SOLANA-ISLANDS.md): the /islands pages of the Solana host.
 *
 * Pages are static shells (data comes from /islands/api/*); everything a holder changes is a transaction signed in the
 * browser: Phantom / Solflare / Backpack sign and send it themselves, the Solana account (Privy) only signs and the
 * page hands the signed bytes to /islands/api/send (islands-program instructions only, see TxGuard). `?mock=1` runs the
 * pages against demo data in the browser: nothing is signed or sent.
 */
class SolanaIslandsController extends Controller
{
    public function __construct(private Chain $chain, private Art $art, private Rpc $rpc) {}

    // ------------------------------------------------------------------------------------------------ pages

    public function index()
    {
        return $this->page('sol-islands.index', ['page' => 'home']);
    }

    /**
     * /builder/asteroid: the Islands builder v2 of the Flow testnet (views islands/partials/builder + sol-islands/builder,
     * JS resources/js/islands/builder.mjs with the Solana adapter resources/js/sol-asteroid) inside the site layout.
     */
    public function builder()
    {
        $cluster = (string) config('solana_islands.cluster');
        $boot = [
            'api' => '/islands/api',
            'cluster' => $cluster,
            'explorer' => 'https://explorer.solana.com',
            'explorerSuffix' => $cluster === 'mainnet-beta' ? '' : '?cluster='.$cluster,
            // unopened TerraKit packs open in place where the Solana pack pages are served (same path as /pack)
            'packs' => \Illuminate\Support\Facades\Route::has('sol.api.packs') && \Illuminate\Support\Facades\Route::has('sol.api.pack-open'),
            'packsProgram' => (string) config('solana_chain.flovatar_program'),
            'portalUrl' => \Illuminate\Support\Facades\Route::has('portal') ? '/portal' : '/',
            // TerraKit art = the voucher's Flow template image (SOLANA_CHAIN_ART_HOST; '' = this site, which shares the DB)
            'artHost' => \App\Chain\Solana\Art::host(),
        ];

        return response()->view('sol-islands.builder', ['boot' => $boot])
            ->header('X-Robots-Tag', $cluster !== 'mainnet-beta' ? 'noindex, nofollow' : 'all');
    }

    public function show(Request $request, int $serial)
    {
        abort_unless($serial > 0 && $serial < 1_000_000, 404);
        // the Solana site host: the Flow testnet island page in the site layout (+ the island's FUB); the islands' own
        // document elsewhere and for the demo (?mock=1)
        if (\App\Support\Chain::isSolana($request) && ! ($request->has('mock') && $request->query('mock') !== '0')) {
            return $this->sitePage($request, $serial);
        }

        return $this->page('sol-islands.show', ['page' => 'island', 'serial' => $serial]);
    }

    /** /islands/{serial} on the Solana site host (views sol-islands/page + islands/partials/page, js/sol-island). */
    private function sitePage(Request $request, int $serial)
    {
        $cluster = (string) config('solana_islands.cluster');
        $mainnet = $cluster === 'mainnet-beta';
        $explorer = 'https://explorer.solana.com';
        $suffix = $mainnet ? '' : '?cluster='.$cluster;
        $prefix = 'K313/';
        $island = null;
        try {
            $prefix = $this->chain->rawConfig()['designationPrefix'] ?: $prefix;
            $island = $this->chain->island($serial);
        } catch (Throwable $e) {
            report($e); // the page still loads; the browser reads the island (and says so when it can't)
        }
        $fub = null;
        $fubHere = \App\Support\CrossChain::fubHere($request);
        if ($island && $island['owner'] && $fubHere) {
            try {
                $fub = app(\App\Services\SolanaIslands\IslandFub::class)->forIsland($island);
            } catch (Throwable $e) {
                report($e);
            }
        }
        $collection = \Illuminate\Support\Facades\Route::has('sol.collection');
        $creatorUrl = $fub ? ($collection ? '/collection/'.$fub['creator'] : $explorer.'/address/'.$fub['creator'].$suffix) : '';
        $designation = Chain::designation($prefix, $serial);
        $name = $island ? (string) $island['name'] : '';
        $boot = [
            'api' => '/islands/api',
            'cluster' => $cluster,
            'explorer' => $explorer,
            'explorerSuffix' => $suffix,
            'collection' => $collection,
            'flovatarPages' => \Illuminate\Support\Facades\Route::has('sol.flovatar'),
        ];
        $desc = $island ? ucfirst($island['rarity']).' Asteroid Island in the Kaax belt with '.count($island['residents']).' resident'.(count($island['residents']) === 1 ? '' : 's')
            .($fub && $fub['published'] ? ', home of the FUB '.$fub['name'] : '').'.' : 'An Asteroid Island of the Kaax belt.';

        return response()->view('sol-islands.page', ['serial' => $serial, 'designation' => $designation, 'islandName' => $name, 'ogDescription' => $desc,
            'fub' => $fub, 'fubHere' => $fubHere, 'fubCreatorUrl' => $creatorUrl, 'boot' => $boot])
            ->header('X-Robots-Tag', $mainnet ? 'all' : 'noindex, nofollow');
    }

    private function page(string $view, array $boot)
    {
        $cluster = (string) config('solana_islands.cluster');

        return response()->view($view, ['boot' => $boot + [
            'api' => '/islands/api',
            'cluster' => $cluster,
            'program' => (string) config('solana_islands.program'),
            'explorer' => 'https://explorer.solana.com',
            'explorerSuffix' => $cluster === 'mainnet-beta' ? '' : '?cluster='.$cluster,
            'portalUrl' => '/',
            'privy' => $this->privy(),
            'testnet' => $cluster !== 'mainnet-beta',
        ], 'serial' => $boot['serial'] ?? null])->header('X-Robots-Tag', $cluster !== 'mainnet-beta' ? 'noindex, nofollow' : 'all');
    }

    /** The Solana account: the Portal's Privy App ID + its separately built script (App\Support\PortalPrivy). */
    private function privy(): ?array
    {
        return PortalPrivy::boot();
    }

    // ------------------------------------------------------------------------------------------------ JSON API

    private function guarded(callable $f, int $maxAge = 10)
    {
        try {
            return response()->json($f())->header('Cache-Control', $maxAge ? 'public, max-age='.$maxAge : 'no-store');
        } catch (InvalidArgumentException $e) {
            return response()->json(['error' => $e->getMessage()], 404)->header('Cache-Control', 'no-store');
        } catch (Throwable $e) {
            report($e);

            return response()->json(['error' => 'chain-unavailable'], 503)->header('Cache-Control', 'no-store');
        }
    }

    public function apiConfig()
    {
        return $this->guarded(fn () => Cache::remember('sol-islands:page-config:'.config('solana_islands.program'), 30, fn () => $this->chain->pageConfig($this->art)), 30);
    }

    /** Template art (body + front occluder), only when it matches the on-chain sha256. */
    public function apiTemplate(int $id)
    {
        return $this->guarded(function () use ($id) {
            $t = $this->chain->templates()[$id] ?? throw new InvalidArgumentException('unknown template');
            $svg = $this->art->svg($id, $t) ?? throw new InvalidArgumentException('art unavailable');

            return ['id' => $id, 'layer' => $t['layer'], 'rarity' => $t['rarity'], 'svg' => $svg['svg'], 'svgFront' => $svg['svgFront'],
                'svgLength' => strlen($svg['svg']), 'svgFrontLength' => strlen($svg['svgFront'])];
        }, 3600);
    }

    /** A template drawn alone (thumbnails): svgOpen + body + front. */
    public function templateSvg(int $id)
    {
        $t = $this->chain->templates()[$id] ?? abort(404);
        $svg = $this->art->svg($id, $t) ?? abort(404);
        $doc = config('solana_islands.svg_open').'>'.$svg['svg'].$svg['svgFront'].'</svg>';

        return response($doc, 200, ['Content-Type' => 'image/svg+xml', 'Cache-Control' => 'public, max-age=86400',
            'Content-Security-Policy' => "default-src 'none'; style-src 'unsafe-inline'; img-src data:"]);
    }

    public function apiIslands()
    {
        return $this->guarded(function () {
            $prefix = $this->chain->rawConfig()['designationPrefix'];

            return ['islands' => array_map(fn ($s) => Chain::card($s, $prefix), array_values(array_filter($this->chain->islands(), fn ($s) => $s['owner'])))];
        }, 5);
    }

    public function apiIsland(Request $request, int $serial)
    {
        return $this->guarded(function () use ($request, $serial) {
            $s = $this->chain->island($serial, $request->boolean('fresh')) ?? throw new InvalidArgumentException('unknown island');
            $prefix = $this->chain->rawConfig()['designationPrefix'];

            return Chain::card($s, $prefix) + ['state' => $s['state'], 'deedIds' => $s['deedIds'], 'deedRarity' => $s['deedRarity'],
                'fub' => $s['fub'], 'epoch' => $s['epoch'], 'residentsOwner' => $s['residentsOwner'], 'residentsList' => $this->chain->residents($s),
                'templates' => $this->chain->islandTemplates($s, $this->art)];
        }, 0);
    }

    /** Island card of an island asset (404 when the asset is not an island of this program). */
    public function apiIslandByAsset(string $asset)
    {
        return $this->guarded(function () use ($asset) {
            foreach ($this->chain->islands() as $s) {
                if ($s['asset'] === $asset && $s['owner']) {
                    return Chain::card($s, $this->chain->rawConfig()['designationPrefix']);
                }
            }
            throw new InvalidArgumentException('unknown island');
        }, 30);
    }

    public function apiWallet(string $address)
    {
        abort_unless(Decoder::isAddress($address), 422);

        return $this->guarded(fn () => $this->chain->wallet($address), 0);
    }

    /**
     * Art of a resident (same origin, so the scene SVG can embed it as a data: URI): Flovatars = their no-background SVG
     * (art source per collection, config flovatar_collections); any other Core NFT = the image of its metadata JSON.
     */
    public function art(string $asset)
    {
        abort_unless(Decoder::isAddress($asset), 404);
        $res = Cache::remember('sol-islands:asset-art:'.$asset, 3600, function () use ($asset) {
            try {
                $a = $this->chain->asset($asset);
            } catch (Throwable $e) {
                return null;
            }
            if (! $a) {
                return '';
            }
            $coll = config('solana_islands.flovatar_collections')[$a['group'] ?? ''] ?? null;
            if ($coll && ($id = (int) ($a['attributes']['flow_id'] ?? 0)) > 0) {
                $svg = $this->flovatarSvg($coll, $id);

                return $svg ? 'data:image/svg+xml;base64,'.base64_encode($svg) : '';
            }

            return (string) ($this->metadataImage($a['uri']) ?? '');
        });
        if ($res === null) {
            return response('', 503, ['Cache-Control' => 'no-store']);
        }
        if ($res === '' || ! preg_match('#^data:(image/[a-z+.-]+);base64,(.*)$#s', $res, $m)) {
            return response('', 404, ['Cache-Control' => 'public, max-age=300']);
        }

        return response(base64_decode($m[2]), 200, ['Content-Type' => $m[1], 'Cache-Control' => 'public, max-age=3600',
            'Content-Security-Policy' => "default-src 'none'; style-src 'unsafe-inline'; img-src data:"]);
    }

    private function flovatarSvg(array $coll, int $flowId): ?string
    {
        if ($coll['art'] === 'testnet') {
            [$lo, $hi] = config('solana_islands.test_flovatar_band');
            $id = $flowId > $lo && $flowId < $hi ? $flowId - $lo : $flowId; // TEST Flovatars borrow the art of testnet #k
            $base = (string) config('solana_islands.testnet_art');
            if ($base === '') {
                try {
                    $svg = (string) (Flovatar::where('flow_id', $id)->value('full_svg_no_bg') ?? '');

                    return str_starts_with(trim($svg), '<svg') ? trim($svg) : null;
                } catch (Throwable $e) {
                    return null;
                }
            }
            $url = $base.'/api/image/nobg/'.$id;
        } else {
            $url = str_replace('{id}', (string) $flowId, (string) $coll['art']);
        }
        try {
            $r = Http::timeout(15)->connectTimeout(5)->withHeaders(['User-Agent' => 'Mozilla/5.0 (compatible; FlovatarIslands/1.0; +https://flovatar.com)', 'Accept' => 'image/svg+xml'])->get($url);
            $body = trim((string) $r->body());

            return $r->successful() && str_starts_with($body, '<svg') && strlen($body) < 3_000_000 ? $body : null;
        } catch (Throwable $e) {
            return null;
        }
    }

    /** image of a Metaplex metadata JSON (public hosts only, via ResidentArt::dataUri). */
    private function metadataImage(string $uri): ?string
    {
        $uri = ResidentArt::httpUrl($uri);
        if ($uri === '' || ! ResidentArt::publicHost((string) parse_url($uri, PHP_URL_HOST))) {
            return null;
        }
        try {
            $j = Http::timeout(10)->connectTimeout(5)->withOptions(['allow_redirects' => false])->acceptJson()->get($uri)->json();
        } catch (Throwable $e) {
            return null;
        }
        $img = is_array($j) ? (string) ($j['image'] ?? '') : '';

        return $img !== '' ? app(ResidentArt::class)->dataUri($img) : null;
    }

    /** Metaplex metadata of an island asset (uri_base on chain = https://<host>/islands/meta/). */
    public function meta(int $serial)
    {
        $s = $this->chain->island($serial);
        abort_unless($s, 404);
        $prefix = $this->chain->rawConfig()['designationPrefix'];
        $name = 'Asteroid '.Chain::designation($prefix, $serial).($s['name'] !== '' ? ' · '.$s['name'] : '');
        $attrs = [['trait_type' => 'Designation', 'value' => Chain::designation($prefix, $serial)], ['trait_type' => 'Rarity', 'value' => ucfirst($s['rarity'])],
            ['trait_type' => 'Fused', 'value' => $s['deedCount'] === 5 ? 'yes' : 'no']];
        $templates = $this->chain->templates();
        foreach ($s['layers'] as $layer => $id) {
            $attrs[] = ['trait_type' => ucfirst($layer), 'value' => $this->art->row($id)['name'] ?? ('#'.$id)];
        }
        $url = url('/islands/'.$serial);

        return response()->json(['name' => $name, 'symbol' => 'ISLAND', 'description' => 'An Asteroid Island of the Kaax Asteroid Belt, Sector K313. Terraformed from Flovatar TerraKits.',
            'image' => url('/islands/'.$serial.'/scene.svg'), 'external_url' => $url, 'attributes' => $attrs,
            'properties' => ['category' => 'image', 'files' => [['uri' => url('/islands/'.$serial.'/scene.svg'), 'type' => 'image/svg+xml']]]])
            ->header('Cache-Control', 'public, max-age=60');
    }

    /** The island scene without residents (wallet / marketplace image). */
    public function sceneSvg(int $serial)
    {
        $s = $this->chain->island($serial) ?? abort(404);
        $templates = $this->chain->templates();
        $parts = [config('solana_islands.svg_open')];
        if ($s['tint']) {
            $parts[] = ' style="--island-tint:'.$s['tint'].'"';
        }
        $parts[] = ' data-island="'.$serial.'">';
        foreach (config('solana_islands.scene_order') as $entry) {
            if ($entry[0] === '@') {
                continue;
            }
            $front = str_ends_with($entry, ':front');
            $layer = $front ? substr($entry, 0, -6) : $entry;
            $id = $s['layers'][$layer] ?? null;
            $svg = $id && isset($templates[$id]) ? $this->art->svg($id, $templates[$id]) : null;
            $body = $svg ? ($front ? $svg['svgFront'] : $svg['svg']) : '';
            if ($body !== '') {
                $parts[] = '<g id="layer-'.$layer.($front ? '-front' : '').'">'.$body.'</g>';
            }
        }
        $parts[] = '</svg>';

        return response(implode('', $parts), 200, ['Content-Type' => 'image/svg+xml', 'Cache-Control' => 'public, max-age=60',
            'Content-Security-Policy' => "default-src 'none'; style-src 'unsafe-inline'; img-src data:"]);
    }

    // ------------------------------------------------------------------------------------------------ RPC + send

    private const READ_METHODS = ['getLatestBlockhash', 'getSignatureStatuses', 'getBalance', 'getAccountInfo', 'getMultipleAccounts', 'simulateTransaction', 'getBlockHeight', 'isBlockhashValid'];

    /** Read-only RPC for the page (keyed URL stays on the server). simulateTransaction never verifies or sends. */
    public function rpc(Request $request)
    {
        $method = (string) $request->input('method');
        $params = (array) $request->input('params', []);
        if (! in_array($method, self::READ_METHODS, true)) {
            return response()->json(['error' => 'method not allowed'], 403);
        }
        if ($method === 'simulateTransaction') {
            $params = [(string) ($params[0] ?? ''), ['encoding' => 'base64', 'sigVerify' => false, 'replaceRecentBlockhash' => true, 'commitment' => 'confirmed']];
        }
        try {
            return response()->json(['result' => $this->rpc->call($method, $params)])->header('Cache-Control', 'no-store');
        } catch (RpcError $e) {
            return response()->json(['error' => $e->getMessage(), 'data' => $e->data], 400);
        } catch (Throwable $e) {
            return response()->json(['error' => 'rpc-unavailable'], 503);
        }
    }

    /** Broadcast a fully signed islands transaction (accounts that can only sign, e.g. the Solana account). */
    public function send(Request $request)
    {
        $wire = base64_decode((string) $request->input('transaction'), true);
        if ($wire === false) {
            return response()->json(['error' => 'bad transaction'], 400);
        }
        try {
            $tx = TxGuard::check($wire, (string) config('solana_islands.program'), SendRelay::WALLET_GUARDS);
        } catch (InvalidArgumentException $e) {
            return response()->json(['error' => 'refused: '.$e->getMessage()], 400);
        }
        try {
            // skipPreflight by default (the page simulated before the wallet) + maxRetries; re-broadcasts: SendRelay
            $sig = SendRelay::send(fn ($m, $p) => $this->rpc->call($m, $p), $wire, SendRelay::skipPreflight($request));
        } catch (RpcError $e) {
            $logs = is_array($e->data) ? ($e->data['logs'] ?? []) : [];

            return response()->json(['error' => $e->getMessage(), 'logs' => array_slice((array) $logs, -12)], 400);
        } catch (Throwable $e) {
            return response()->json(['error' => 'send_failed'], 503);
        }

        return response()->json(['signature' => $sig, 'payer' => $tx['payer']]);
    }
}
