<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Services\SolanaIslands\Art;
use App\Services\SolanaIslands\AssetArt;
use App\Services\SolanaIslands\Belt;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * The WebGL Asteroid belt on /islands of the Solana site host (SolanaIslandsBeltController, App\Services\SolanaIslands\Belt,
 * resources/views/sol-islands/belt.blade.php, docs/SOLANA-ISLANDS.md § Belt): site layout + server-rendered island list
 * from the islands program, the belt manifest and the content-keyed island art without its sky. An islands host that is
 * not the Solana site host and the demo pages keep the islands' own page. RPC faked with real devnet bytes
 * (tests/Fixtures/sol-islands-devnet.json).
 */
class SolanaIslandsBeltTest extends TestCase
{
    private const SOL = 'solana.example.test';

    private const URL = 'http://'.self::SOL;

    private const PROGRAM = 'FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6';

    private array $fx;

    private bool $rpcDown = false;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        $this->fx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-islands-devnet.json')), true);
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array',
            'cache.default' => 'array',
            'headless.enabled' => false,
            'render.legacy_fallback' => false,
            'services.flow.network' => 'testnet',
            'app.banner' => '',
            'flovatar.dustSwap.enabled' => false,
            'terrakit.check_enabled' => false,
            'stealth.features' => ['passkey' => null, 'dust_market' => null, 'quests' => null, 'swap' => null, 'terrakit' => null,
                'islands' => null, 'fub' => null, 'rewind' => null, 'site_v2' => null],
            'portal.enabled' => false,
            'portal.host' => '',
            'portal.privy.app_id' => '', 'portal.privy.client_id' => '', 'portal.privy.funding' => false,
            'solana_site.hosts' => [self::SOL],
            'solana_site.url' => '',
            'solana_site.flow_url' => '',
            'solana_site.force_v2' => true,
            'solana_site.noindex' => true,
            'solana_site.home_v2' => false,
            'solana_site.flow_pill' => false,
            'solana_nav.welcome' => true,
            'solana_nav.redirects' => true,
            'solana_nav.canonical' => 'flow',
            'solfub.enabled' => false,
            'solana_islands.rpc_url' => 'https://rpc.example.test/?api-key=secret',
            'solana_islands.art_file' => '',
            'solana_islands.cluster' => 'devnet',
            'solana_islands.program' => self::PROGRAM,
        ]);
        DB::purge();
        Cache::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        Schema::create('flovatars', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->longText('svg')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        $this->fakeRpc();
    }

    private function loadRoutes(array $config = []): void
    {
        config(['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL] + $config);
        Route::setRoutes(new RouteCollection());
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    /** Same fake as SolanaIslandsTest: answers from the captured devnet accounts (island #1 'E2E Outpost'). */
    private function fakeRpc(): void
    {
        $acc = fn (string $name) => ['owner' => $this->fx['accounts'][$name]['owner'], 'lamports' => 1, 'data' => [$this->fx['accounts'][$name]['data'], 'base64'], 'executable' => false];
        $byAddr = [];
        foreach ($this->fx['accounts'] as $name => $a) {
            $byAddr[$a['address']] = $name;
        }
        Http::fake(['rpc.example.test/*' => function ($request) use ($acc, $byAddr) {
            if ($this->rpcDown) {
                return Http::response('down', 502);
            }
            $body = json_decode($request->body(), true);
            $p = $body['params'] ?? [];
            $result = match ($body['method']) {
                'getMultipleAccounts' => ['value' => array_map(fn ($k) => isset($byAddr[$k]) ? $acc($byAddr[$k]) : null, $p[0])],
                'getProgramAccounts' => $p[0] === self::PROGRAM
                    ? (isset($p[1]['filters'][0]['dataSize'])
                        ? [['pubkey' => $this->fx['accounts']['template79']['address'], 'account' => $acc('template79')]]
                        : [['pubkey' => $this->fx['accounts']['istate1']['address'], 'account' => $acc('istate1')]])
                    : array_values(array_map(fn ($n) => ['pubkey' => $this->fx['accounts'][$n]['address'], 'account' => $acc($n)],
                        array_filter(['flovatarTest', 'island1', 'voucher'], fn ($n) => substr(base64_decode($this->fx['accounts'][$n]['data']), 1, 32) === \App\Services\SolanaIslands\Decoder::b58decode($p[1]['filters'][0]['memcmp']['bytes'])))),
                'getBalance' => ['value' => 60000000],
                default => null,
            };

            return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => $result]);
        }]);
    }

    public function test_belt_page_in_the_site_layout_of_the_solana_host(): void
    {
        $this->loadRoutes();
        $r = $this->get(self::URL.'/islands')->assertOk();
        $r->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        $html = $r->getContent();
        // the site around it: v2 layout of the Solana host, nav over the full-viewport stage
        $this->assertMatchesRegularExpression('#<body class="header-transparent [^"]*site-v2 chain-solana#', $html);
        $this->assertStringContainsString('id="main-nav"', $html);
        $this->assertStringContainsString('window.SOL_WALLET = ', $html, 'the site wallet (My islands)');
        $this->assertStringNotContainsString('class="si-body"', $html, 'not the islands\' own document');
        // the belt
        $this->assertStringContainsString('x-data="solBelt"', $html);
        $this->assertStringContainsString('<canvas class="belt-canvas"', $html);
        $this->assertStringContainsString('window.SOL_BELT = {"manifest":"\/islands\/api\/belt"', $html);
        $this->assertStringContainsString('"center":"Nova City"', $html);
        $this->assertStringContainsString('Signal obscured. Storm interference is too strong to see below the clouds.', $html);
        $this->assertStringContainsString('"demo":true', $html, '?demo=N allowed off mainnet');
        $this->assertStringContainsString('<button type="button" class="belt-demo-btn" data-belt="demo-toggle"', $html, 'top-right demo switch off mainnet');
        // Terraform CTA goes to the builder's new home (/islands/terraform redirects there)
        $this->assertStringContainsString('<a href="/builder/asteroid" class="btn btn-pink" data-test="cta-terraform">', $html);
        // server-rendered list (no WebGL / reduced motion / no JS / crawlers): real devnet island, linked to its page
        $this->assertStringContainsString('<a href="/islands/1" class="isl-card isl-r-common" data-island-ssr="1">', $html);
        $this->assertStringContainsString('<img loading="lazy" src="/islands/1/scene.svg" alt="E2E Outpost">', $html);
        $this->assertStringContainsString('<span class="isl-designation">K313/0001</span>', $html);
        $this->assertStringContainsString('2/5 residents', $html);
        $this->assertStringContainsString('<b x-text="ready ? total : 1">1</b> islands in orbit', $html);
        // nothing secret, no Flow wallet code
        $this->assertStringNotContainsString('api-key', $html);
        $this->assertStringNotContainsString('secret', $html);
        $this->assertStringNotContainsString('fcl.authenticate()', $html);
        $this->assertStringNotContainsString('window.ISLANDS = ', $html, 'the Flow islands bundle stays off');
    }

    public function test_no_demo_switch_on_mainnet(): void
    {
        config(['solana_islands.cluster' => 'mainnet-beta']);
        $this->loadRoutes();
        $html = $this->get(self::URL.'/islands')->assertOk()->getContent();
        $this->assertStringContainsString('"demo":false', $html);
        $this->assertStringNotContainsString('belt-demo-btn', $html);
    }

    public function test_demo_pages_and_other_islands_hosts_keep_the_islands_page(): void
    {
        $this->loadRoutes();
        $this->get(self::URL.'/islands?mock=1')->assertOk()->assertSee('x-data="solIslandsHome"', false)->assertDontSee('solBelt');
        $this->get(self::URL.'/islands?mock=0')->assertOk()->assertSee('x-data="solBelt"', false);
        // an islands host that is not the Solana site host (older setup): the islands' own document
        $this->loadRoutes(['solana_site.hosts' => []]);
        $this->get(self::URL.'/islands')->assertOk()->assertSee('x-data="solIslandsHome"', false)->assertDontSee('solBelt');
        // the Flow host never gets it
        $this->assertNotSame('sol-islands.index', rescue(fn () => Route::getRoutes()->match(\Illuminate\Http\Request::create('http://flovatar.example.test/islands'))->getName(), null, false));
    }

    public function test_chain_down_keeps_the_page_up(): void
    {
        $this->loadRoutes();
        $this->rpcDown = true;
        $html = $this->get(self::URL.'/islands')->assertOk()->getContent();
        $this->assertStringContainsString("We couldn't read the belt from Solana right now.", $html);
        $this->assertStringContainsString('x-data="solBelt"', $html);
        $this->getJson(self::URL.'/islands/api/belt')->assertStatus(503)->assertHeader('Cache-Control', 'no-store, private');
    }

    public function test_belt_manifest(): void
    {
        $this->loadRoutes();
        $r = $this->getJson(self::URL.'/islands/api/belt')->assertOk();
        $this->assertStringContainsString('s-maxage=30', (string) $r->headers->get('Cache-Control'));
        $m = $r->json();
        $this->assertSame('solana', $m['chain']);
        $this->assertSame('K313/', $m['prefix']);
        $this->assertSame(1, $m['count']);
        $this->assertSame(['common' => 1, 'epic' => 0, 'legendary' => 0], $m['counts']);
        $this->assertSame(['common' => 5, 'epic' => 25, 'legendary' => 125], $m['capacity']);
        $this->assertSame(['w' => 96, 'h' => 128, 'cols' => 21, 'rows' => 16, 'per' => 336, 'size' => 2048, 'pad' => 2], $m['cell']);
        $this->assertSame([], $m['atlases']);
        $this->assertSame('/islands/api/belt/art/{id}-{key}.svg', $m['art']);
        $this->assertSame($m['art'], $m['sprite']);
        $this->assertSame(['H5aGBsaJn4pR5igvBddRKvfd4sktRpQHCZgAvtFNwF1C'], $m['owners']);
        [$row] = $m['islands'];
        // [serial, rarity, name, residents, owner index, terraformed, has art, key]
        $this->assertSame([1, 0, 'E2E Outpost', 2, 0], array_slice($row, 0, 5));
        $this->assertGreaterThan(1_700_000_000, $row[5]);
        $this->assertSame(1, $row[6]);
        $this->assertMatchesRegularExpression('/^[a-f0-9]{12}$/', $row[7]);
    }

    public function test_belt_art_is_the_scene_without_its_sky_and_content_keyed(): void
    {
        $this->loadRoutes();
        $island = $this->getJson(self::URL.'/islands/api/islands/1')->assertOk()->json();
        $layers = (array) $island['layers'];
        $this->assertArrayHasKey('sky', $layers);
        // every layer's template with art (the fixture's art does not match the chain hashes, so it is faked here)
        $templates = [];
        foreach ($layers as $layer => $id) {
            $templates[$id] = ['id' => $id, 'layer' => $layer, 'rarity' => 'common', 'sha256' => str_repeat('0', 64)];
        }
        Cache::put('sol-islands:templates:'.self::PROGRAM, $templates, 600);
        $this->app->instance(Art::class, new class extends Art
        {
            public function svg(int $id, array $chain): ?array
            {
                return ['svg' => '<g data-t="'.$id.'"/>', 'svgFront' => $chain['layer'] === 'structure' ? '<g data-front="'.$id.'"/>' : ''];
            }
        });
        $key = $this->getJson(self::URL.'/islands/api/belt')->json('islands.0.7');

        $r = $this->get(self::URL.'/islands/api/belt/art/1-'.$key.'.svg')->assertOk();
        $r->assertHeader('Content-Type', 'image/svg+xml');
        $this->assertStringContainsString('immutable', (string) $r->headers->get('Cache-Control'));
        $this->assertStringContainsString("default-src 'none'", (string) $r->headers->get('Content-Security-Policy'));
        $svg = $r->getContent();
        $this->assertStringContainsString('viewBox="0 0 3025.27 4033.12" width="384" height="512"', $svg, 'intrinsic size for <img> rasterising');
        $this->assertStringNotContainsString('layer-sky', $svg);
        $this->assertStringNotContainsString('data-t="'.$layers['sky'].'"', $svg);
        foreach (['base', 'structure'] as $l) {
            $this->assertStringContainsString('<g id="layer-'.$l.'"><g data-t="'.$layers[$l].'"/></g>', $svg);
        }
        $this->assertStringContainsString('<g id="layer-structure-front"><g data-front="'.$layers['structure'].'"/></g>', $svg);
        $this->assertLessThan(strpos($svg, 'layer-structure-front'), strpos($svg, 'layer-structure"'), 'scene order kept');

        // an old key gets today's art, briefly cacheable; unknown island / malformed key = 404
        $old = $this->get(self::URL.'/islands/api/belt/art/1-000000000000.svg')->assertOk();
        $this->assertSame('max-age=60, public', $old->headers->get('Cache-Control'));
        $this->assertSame($svg, $old->getContent());
        $this->get(self::URL.'/islands/api/belt/art/99-'.$key.'.svg')->assertNotFound();
        $this->get(self::URL.'/islands/api/belt/art/1-XYZ.svg')->assertNotFound();
    }

    /** Luca 16 Dec: the residents placed on an island show in the belt art and in the card / dialog art (scene.svg). */
    public function test_belt_art_and_scene_svg_draw_the_residents(): void
    {
        $this->loadRoutes();
        $island = $this->getJson(self::URL.'/islands/api/islands/1')->assertOk()->json();
        $valid = array_values(array_filter($island['residentsList'], fn ($r) => $r['valid']));
        $premium = array_values(array_filter($valid, fn ($r) => $r['slotKind'] === 0));
        $standard = array_values(array_filter($valid, fn ($r) => $r['slotKind'] === 1));
        $this->assertNotEmpty($premium, 'fixture island #1 has a valid premium resident');
        $layers = (array) $island['layers'];
        $templates = [];
        foreach ($layers as $layer => $id) {
            $templates[$id] = ['id' => $id, 'layer' => $layer, 'rarity' => 'common', 'sha256' => str_repeat('0', 64)];
        }
        Cache::put('sol-islands:templates:'.self::PROGRAM, $templates, 600);
        $this->app->instance(Art::class, new class extends Art
        {
            public function svg(int $id, array $chain): ?array
            {
                return ['svg' => '<g data-t="'.$id.'"/>', 'svgFront' => ''];
            }

            public function info(int $id, array $chain): ?array
            {
                return ['name' => '#'.$id, 'description' => '', 'svgLength' => strlen('<g data-t="'.$id.'"/>'), 'svgFrontLength' => 0,
                    'anchors' => $chain['layer'] === 'structure' ? ['P1' => [1200.0, 2600.0, 0.0, 'back', true]] : [],
                    'screen' => $chain['layer'] === 'display' ? ['x' => 10.0, 'y' => 20.0, 'w' => 300.0, 'h' => 200.0, 'quad' => []] : null,
                    'animated' => null, 'builder' => null];
            }
        });
        $this->app->instance(AssetArt::class, new class extends AssetArt
        {
            public function __construct() {}

            public function dataUri(string $asset): ?string
            {
                return 'data:image/svg+xml;base64,'.base64_encode('<svg data-asset="'.$asset.'"/>');
            }
        });
        $s = app(\App\Services\SolanaIslands\Chain::class)->island(1);
        $key = $this->getJson(self::URL.'/islands/api/belt')->json('islands.0.7');
        $this->assertNotSame(Belt::key($s), $key, 'the residents are part of the art key');

        $belt = $this->get(self::URL.'/islands/api/belt/art/1-'.$key.'.svg')->assertOk();
        $this->assertStringContainsString('immutable', (string) $belt->headers->get('Cache-Control'));
        $scene = $this->get(self::URL.'/islands/1/scene.svg')->assertOk();
        foreach (['belt' => $belt->getContent(), 'scene' => $scene->getContent()] as $what => $svg) {
            $this->assertSame(count($premium), substr_count($svg, 'class="island-resident"'), $what.': every valid premium resident');
            foreach ($premium as $r) {
                $this->assertStringContainsString('data:image/svg+xml;base64,'.base64_encode('<svg data-asset="'.$r['asset'].'"/>'), $svg, $what);
            }
            if ($premium[0]['slot'] === 'P1') {
                // the structure's P1 anchor: behind structure:front, flipped, common tier scale 0.16
                $this->assertStringContainsString('<g id="residents-back"><g class="island-resident" data-slot="P1"><ellipse cx="1200" cy="2600" rx="89.6" ry="9.28"', $svg, $what);
                $this->assertStringContainsString('translate(960 2164) scale(0.16) translate(3000,0) scale(-1,1)', $svg, $what);
            }
            if ($standard && isset($layers['display'])) {
                $this->assertStringContainsString('<g id="display-screen"><defs><clipPath id="screen-clip-1">', $svg, $what.': first standard resident on the screen');
            }
            $this->assertStringNotContainsString('<g id="residents-front"/>', $svg, 'empty placeholders dropped');
        }
        $this->assertStringContainsString('layer-sky', $scene->getContent());
        $this->assertStringNotContainsString('layer-sky', $belt->getContent());
    }

    /** Luca 16 Dec: the FUB studio's island picker shows the island (its asset's art = a redirect to its scene). */
    public function test_art_of_an_island_asset_is_its_scene(): void
    {
        $this->loadRoutes();
        $island = $this->getJson(self::URL.'/islands/api/islands/1')->assertOk()->json();
        $key = $this->getJson(self::URL.'/islands/api/belt')->json('islands.0.7');
        $r = $this->get(self::URL.'/islands/api/art/'.$island['asset'])->assertRedirect('/islands/1/scene.svg?v='.$key);
        $this->assertStringContainsString('max-age=60', (string) $r->headers->get('Cache-Control'));
    }

    public function test_art_key_follows_the_scene_not_the_name(): void
    {
        $s = ['serial' => 1, 'rarity' => 'common', 'layers' => ['sky' => 1, 'base' => 2], 'tint' => null, 'name' => 'A'];
        $k = Belt::key($s);
        $this->assertMatchesRegularExpression('/^[a-f0-9]{12}$/', $k);
        $this->assertSame($k, Belt::key(['name' => 'B', 'layers' => ['base' => 2, 'sky' => 1]] + $s), 'name and layer order do not matter');
        $this->assertNotSame($k, Belt::key(['layers' => ['sky' => 3, 'base' => 2]] + $s));
        $this->assertNotSame($k, Belt::key(['tint' => '#ef2ac1'] + $s));
        $this->assertNotSame($k, Belt::key(['rarity' => 'epic'] + $s));
        $drawn = [['slot' => 'P1', 'asset' => 'A', 'premium' => true]];
        $this->assertNotSame($k, Belt::key($s, $drawn), 'a resident moving in changes the key');
        $this->assertNotSame(Belt::key($s, $drawn), Belt::key($s, [['slot' => 'P2', 'asset' => 'A', 'premium' => true]]));
    }
}
