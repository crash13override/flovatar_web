<?php

namespace Tests\Feature;

use App\Chain\Solana\TemplateMeta;
use App\Chain\Solana\UpgraderPool;
use App\Http\Middleware\ThrottleRequestsPerRoute;
use Illuminate\Http\Client\Request as HttpRequest;
use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

/**
 * /upgrader on the Solana host = the Flow /upgrader page on the Solana Flobit Upgrader program (App\Chain\Solana\UpgraderPool,
 * App\Http\Controllers\Solana\UpgraderController, resources/views/sol-site/upgrader.blade.php). Fixture:
 * tests/Fixtures/sol-upgrader-devnet.json (public devnet accounts of the rehearsal program UPGz…: config, 5 pools, the 8
 * pool Flobits' Core assets, the flovatar DcB6… catmap + raritymap, the art source's names of the 8 designs).
 */
class SolanaUpgraderPageTest extends TestCase
{
    private const SOL = 'solana.test';

    private const ART = 'https://art.example.test';

    private const PROGRAM = 'UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT';

    private const FLOVATAR = 'DcB6jyRKMmwVqp8Wm8nfFUyhNy9pjYokqxP1NzGa9obz';

    private array $fx;

    private bool $rpcDown = false;

    private int $rpcCalls = 0;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        $this->fx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-upgrader-devnet.json')), true);
        config([
            'database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array', 'cache.default' => 'array', 'headless.enabled' => false, 'app.banner' => '',
            'services.flow.network' => 'testnet', 'portal.enabled' => false,
            'stealth.features' => ['passkey' => null, 'dust_market' => null, 'quests' => null, 'swap' => null, 'terrakit' => null,
                'islands' => null, 'fub' => null, 'rewind' => null, 'site_v2' => null],
            'solana_site.force_v2' => true, 'solana_site.home_v2' => false, 'solana_islands.enabled' => false, 'solfub.enabled' => false,
            'solana_chain.rpc_url' => 'https://rpc.example.test/', 'solana_chain.helius_key_file' => '', 'solana_chain.cluster' => 'devnet',
            'solana_chain.flovatar_program' => self::FLOVATAR, 'solana_chain.extra_programs' => '', 'solana_chain.art_host' => self::ART,
            'solana_chain.das' => false, 'solana_chain.flow_schema' => '',
        ]);
        DB::purge();
        Cache::flush();
        TemplateMeta::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        // the art source's template names (TemplateMeta's cache: no HTTP)
        Cache::put('sol-tplmeta:v1:'.md5(self::ART), ['at' => now()->getTimestamp(), 'list' => $this->fx['templateMeta']], 3600);
        Http::fake([
            'rpc.example.test/*' => fn (HttpRequest $r) => $this->rpc($r),
            'art.example.test/api/image/template/402' => Http::response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3000 3000"><rect width="10" height="10"/></svg>'),
            'art.example.test/*' => Http::response('<html>no</html>', 200),
        ]);
    }

    /** JSON-RPC from the fixture's accounts (getMultipleAccounts / getAccountInfo); 503 while $rpcDown. */
    private function rpc(HttpRequest $r)
    {
        $this->rpcCalls++;
        if ($this->rpcDown) {
            return Http::response('down', 503);
        }
        $body = $r->data();
        $acc = fn (string $k) => ($a = $this->fx['accounts'][$k] ?? null) ? ['owner' => $a['owner'], 'lamports' => $a['lamports'], 'data' => [$a['data'], 'base64'], 'executable' => false] : null;
        $ctx = ['slot' => $this->fx['slot']];
        $result = match ($body['method']) {
            'getMultipleAccounts' => ['context' => $ctx, 'value' => array_map($acc, $body['params'][0])],
            'getAccountInfo' => ['context' => $ctx, 'value' => $acc($body['params'][0])],
            default => null,
        };

        return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => $result]);
    }

    private function loadRoutes(array $config = []): void
    {
        config($config + ['solana_site.hosts' => [self::SOL], 'solana_chain.enabled' => true, 'solana_upgrader.enabled' => true,
            'solana_upgrader.program' => self::PROGRAM, 'solana_upgrader.flovatar_program' => self::FLOVATAR]);
        Route::setRoutes(new RouteCollection);
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function rar(array $snap, string $r): array
    {
        return collect($snap['rarities'])->firstWhere('rarity', $r);
    }

    // ------------------------------------------------------------------------------------------ data

    public function test_pool_snapshot_is_the_programs_pools_in_the_flow_pages_shape(): void
    {
        $this->loadRoutes();
        $s = UpgraderPool::build();
        $this->assertFalse($s['stale']);
        $this->assertTrue($s['enabled']);
        $this->assertSame(20.0, (float) $s['price']);
        $this->assertSame(3, $s['maxPending']);
        $this->assertSame(0, $s['pendingTotal']);
        $this->assertSame($this->fx['slot'], $s['height']);
        $this->assertSame(['legendary', 'epic', 'rare'], array_column($s['rarities'], 'rarity'), 'legendary first, as on Flow');
        $this->assertSame(['epic', 'rare', 'common'], array_column($s['rarities'], 'input'));

        $leg = $this->rar($s, 'legendary');
        $this->assertSame([1, 1, 0], [$leg['available'], $leg['inPool'], $leg['unknown']]);
        $this->assertSame(['accessory' => 0, 'background' => 0, 'eyeglasses' => 0, 'hat' => 1], $leg['categories']);
        $this->assertSame([['templateId' => 402, 'name' => 'Crown Gold', 'category' => 'hat', 'series' => 1, 'count' => 1]], $leg['designs']);
        $this->assertSame(['available' => 1, 'inPool' => 1, 'categories' => ['accessory' => 0, 'background' => 0, 'eyeglasses' => 0, 'hat' => 1]], $leg['series']['1']);
        $this->assertSame(0, $leg['series']['2']['inPool'], 'the empty series-2 pool is listed with 0');

        $epic = $this->rar($s, 'epic');
        $this->assertSame(['Bomb', 'Cane'], array_column($epic['designs'], 'name'));
        $this->assertSame(2, $epic['categories']['accessory']);

        $rare = $this->rar($s, 'rare');
        $this->assertSame(5, $rare['available']);
        $this->assertSame(['accessory' => 3, 'background' => 0, 'eyeglasses' => 1, 'hat' => 1], $rare['categories']);
        $this->assertSame(5, array_sum(array_column($rare['designs'], 'count')));

        // upgrade inputs from the program's maps: Flobit layers of rarity common / rare / epic, with their series
        $inputs = (array) $s['inputTemplates'];
        $rarities = (array) $s['inputRarities'];
        $this->assertNotEmpty($inputs);
        $this->assertSame(array_keys($inputs), array_keys($rarities));
        $this->assertEmpty(array_diff(array_unique(array_values($rarities)), ['common', 'rare', 'epic']));
        $this->assertSame(1, $inputs['3'], 'Bomb (template 3): series 1');
        $this->assertSame('epic', $rarities['3']);
        $this->assertArrayNotHasKey('402', $inputs, 'legendary is never an input');
    }

    public function test_verify_proves_the_page_numbers_against_a_fresh_chain_read(): void
    {
        $this->loadRoutes();
        $v = UpgraderPool::verify();
        $this->assertSame([], $v['problems']);
        $this->assertTrue($v['ok']);
        $rows = collect($v['rows'])->keyBy(0);
        $this->assertSame([1, 1], [$rows['legendary ×design 402'][1], $rows['legendary ×design 402'][2]]);
        $this->assertSame([5, 5], [$rows['1|rare available'][1], $rows['1|rare available'][2]]);

        // a page number that is not the chain's is caught
        $page = UpgraderPool::build();
        $page['rarities'][2]['series']['1']['available'] = 6;
        $this->assertFalse(UpgraderPool::verify(null, $page)['ok']);
        $this->artisan('sol:upgrader-pool', ['--verify' => true])->expectsOutputToContain('OK: every number on the page matches the chain')->assertSuccessful();
    }

    public function test_fails_closed_and_keeps_the_last_good_numbers_when_the_rpc_is_down(): void
    {
        $this->loadRoutes();
        $this->rpcDown = true;
        $s = UpgraderPool::build();
        $this->assertTrue($s['stale']);
        $this->assertFalse($s['enabled'], 'nothing read: upgrades off');
        $this->assertSame([0, 0, 0], array_column($s['rarities'], 'available'));

        $this->rpcDown = false;
        $good = UpgraderPool::build();
        $this->assertFalse($good['stale']);
        $this->rpcDown = true;
        $again = UpgraderPool::build();
        $this->assertTrue($again['stale']);
        $this->assertSame(1, $this->rar($again, 'legendary')['available'], 'the last good snapshot');
    }

    public function test_snapshot_is_cached_and_min_height_rebuilds_once(): void
    {
        $this->loadRoutes();
        UpgraderPool::snapshot();
        $n = $this->rpcCalls;
        UpgraderPool::snapshot();
        $this->assertSame($n, $this->rpcCalls, 'served from the 60 s cache');
        UpgraderPool::snapshot($this->fx['slot'] + 10);
        $this->assertGreaterThan($n, $this->rpcCalls, 'a newer slot asked for: rebuilt');
        $m = $this->rpcCalls;
        UpgraderPool::snapshot($this->fx['slot'] + 10);
        $this->assertSame($m, $this->rpcCalls, 'once per 5 s');
    }

    // ------------------------------------------------------------------------------------------ page + API

    public function test_the_solana_upgrader_page_is_the_flow_page_on_the_program(): void
    {
        $this->loadRoutes();
        $html = (string) $this->get('http://'.self::SOL.'/upgrader')->assertOk()->getContent();
        $this->assertStringNotContainsString('This feature lives on Flow', $html);
        foreach (['<h1><span class="text-blue">Flobit Upgrader</span></h1>', 'How the draw works', 'All 10 from the same slot',
            'x-data="upgraderPage(window.upgraderPool)"', 'data-sol-page="upgrader"', 'Pick 10 for me', 'What you can get',
            'Commit 10 Flobits + 20 ĐUST', 'Reveal my Flobit', '20 ĐUST + a small Solana network fee', '@click.prevent.stop="connect()"',
            'Live from the Upgrader program on Solana devnet', 'lands in your wallet'] as $s) {
            $this->assertStringContainsString($s, $html, $s);
        }
        // sections legendary -> epic -> rare, with counts + per-slot counts printed server-side (zeros greyed)
        preg_match_all('/data-upgrader-rarity="([a-z]+)"/', $html, $m);
        $this->assertSame(['legendary', 'epic', 'rare'], $m[1]);
        $this->assertStringContainsString('<strong x-text="fmt(rar(r).available)">5</strong>', $html);
        $this->assertMatchesRegularExpression('#data-upgrader="slots-legendary">.*?<span data-slot="hat"[^>]*class="upg-slot">Hat <strong[^>]*>1</strong>#s', $html);
        $this->assertMatchesRegularExpression('#data-upgrader="slots-legendary">.*?<span data-slot="background"[^>]*class="upg-slot is-zero">Background#s', $html);
        // the Solana assets + page config (no RPC URL), the snapshot for anonymous visitors
        $this->assertLessThan(strpos($html, '<body'), (int) strpos($html, 'window.SOL_SITE = '), 'in <head>: the mixin before app.js starts Alpine');
        preg_match('/window\.SOL_SITE = (\{.*?\});<\/script>/s', $html, $c);
        $client = json_decode($c[1], true);
        $this->assertSame(['pool' => '/sol/api/upgrader/pool'], $client['upgraderPage']);
        $this->assertSame(['program' => self::PROGRAM, 'flovatarProgram' => self::FLOVATAR], $client['upgrader']);
        $this->assertSame(self::ART, $client['artHost']);
        $this->assertStringNotContainsString('rpc.example.test', $html);
        preg_match('/window\.upgraderPool = (\{.*?\});\s*<\/script>/s', $html, $p);
        $pool = json_decode($p[1], true);
        $this->assertSame('Crown Gold', $this->rar($pool, 'legendary')['designs'][0]['name']);
        // no Flow-only parts: FCL connect, Inbox, refund, marketplace sweep
        foreach (['fcl.authenticate()', 'Inbox', 'went back to your Inbox', 'buy-missing', 'market-cart'] as $s) {
            $this->assertStringNotContainsString($s, $html, $s);
        }
    }

    public function test_pool_api_and_template_art_proxy(): void
    {
        $this->loadRoutes();
        $r = $this->getJson('http://'.self::SOL.'/sol/api/upgrader/pool?minHeight=1')->assertOk();
        $this->assertStringContainsString('no-store', (string) $r->headers->get('Cache-Control'));
        $this->assertSame(['legendary', 'epic', 'rare'], array_column($r->json('rarities'), 'rarity'));
        $this->assertSame('solana', $r->json('chain'));

        $svg = $this->get('http://'.self::SOL.'/sol/image/template/402.svg')->assertOk();
        $this->assertStringStartsWith('image/svg+xml', (string) $svg->headers->get('Content-Type'));
        $this->assertStringContainsString("default-src 'none'", (string) $svg->headers->get('Content-Security-Policy'));
        $this->assertStringStartsWith('<svg', $svg->getContent());
        $this->get('http://'.self::SOL.'/sol/image/template/7.svg')->assertNotFound(); // not an SVG at the source
    }

    public function test_flag_off_keeps_the_flow_only_note_and_the_flow_host_keeps_its_page(): void
    {
        $this->loadRoutes(['solana_upgrader.enabled' => false]);
        $this->assertStringContainsString('This feature lives on Flow', (string) $this->get('http://'.self::SOL.'/upgrader')->getContent());
        $this->get('http://'.self::SOL.'/sol/api/upgrader/pool')->assertNotFound();

        $this->loadRoutes();
        $this->assertSame('sol.upgrader', Route::getRoutes()->match(Request::create('http://'.self::SOL.'/upgrader'))->getName());
        $this->assertSame('upgrader', Route::getRoutes()->match(Request::create('http://localhost/upgrader'))->getName(), 'Flow host: the Flow page');
        $this->assertContains('upgrader', \App\Support\Chain::servedOnSolana());
    }

    public function test_more_menu_footer_and_collection_link_on_the_solana_host(): void
    {
        $this->loadRoutes();
        $html = (string) $this->get('http://'.self::SOL.'/upgrader')->getContent();
        preg_match('#<div class="sub-menu menu-drop" id="sub-nav-more">.*?</div>#s', $html, $more);
        preg_match_all('#<a href="([^"]+)"[^>]*>([^<]+)</a>#', $more[0], $links, PREG_SET_ORDER);
        $this->assertSame(['Story', 'Flobit Upgrader', 'Explore', 'Brand Styleguide', 'DAO'], array_column($links, 2));
        $this->assertSame('/upgrader', $links[1][1]);
        $this->assertMatchesRegularExpression('#<li class="active "[^>]*id="nav-more"#', $html, 'More is the active entry on /upgrader');
        $this->assertStringContainsString('<a href="/upgrader" data-nav="footer-upgrader">Flobit Upgrader</a>', $html);
        $this->assertStringNotContainsString('footer-combos', $html, 'the combos page stays Flow-only');

        $this->loadRoutes(['solana_upgrader.enabled' => false]);
        $off = (string) $this->get('http://'.self::SOL.'/privacy')->getContent();
        $this->assertStringNotContainsString('href="/upgrader"', $off);
    }
}
