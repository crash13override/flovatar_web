<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Services\Headless\StaticSiteBuilder;
use App\Support\Chain;
use App\Support\SiteV2;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * The Solana site, phase F1 (config/solana_site.php, App\Support\Chain, docs/SOLANA-SITE.md): the chain comes from the
 * host; the Solana host always renders v2 with the chain pill and noindex, keeps the Portal on "/" until SOLANA_HOME_V2,
 * and answers Flow-only features with "This feature lives on Flow". The Flow host stays byte-identical.
 */
class SolanaSiteTest extends TestCase
{
    private const SOL = 'solana.example.test';

    private const SOL_URL = 'http://'.self::SOL;

    /** Key public pages that render without item data (same list as SiteV2Test). */
    private const PAGES = ['/', '/get-started', '/explore', '/dust', '/story', '/privacy'];

    /** The Flow host has no /get-started any more (develop 737c83b); the Solana host keeps its own (host-bound route). */
    private const FLOW_PAGES = ['/', '/explore', '/dust', '/story', '/privacy'];

    protected function setUp(): void
    {
        parent::setUp();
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
            'solana_site.hosts' => [],
            'solana_site.url' => '',
            'solana_site.flow_url' => '',
            'solana_site.force_v2' => true,
            'solana_site.noindex' => true,
            'solana_site.home_v2' => false,
            'solana_site.flow_pill' => false,
        ]);
        DB::purge();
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
    }

    /** routes/web.php reads the portal / Solana site config when it is loaded: load it again with this test's config. */
    private function loadRoutes(array $config = []): void
    {
        config($config);
        Route::setRoutes(new RouteCollection());
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function routeName(string $url): ?string
    {
        return Route::getRoutes()->match(Request::create($url))->getName();
    }

    private function solanaSite(array $extra = []): void
    {
        // host-bound routes of the Solana host (/get-started, robots.txt …) are registered when routes/web.php loads
        $this->loadRoutes(['solana_site.hosts' => [self::SOL]] + $extra);
    }

    private function nav(string $html): string
    {
        preg_match('#<nav id="main-nav".*?</nav>#s', $html, $m);

        return $m[0] ?? '';
    }

    // ------------------------------------------------------------------ host -> chain

    public function test_chain_comes_from_the_host_and_defaults_to_flow(): void
    {
        $this->assertSame([], (require base_path('config/solana_site.php'))['hosts'], 'SOLANA_SITE_HOST unset in the test env');
        $this->assertFalse((require base_path('config/solana_site.php'))['home_v2'], 'SOLANA_HOME_V2 defaults to false');

        // no Solana host configured: everything is Flow
        $this->assertSame('flow', Chain::forHost(self::SOL));
        $this->assertSame('flow', Chain::current(Request::create(self::SOL_URL.'/')));
        $this->assertFalse(Chain::solanaSiteConfigured());

        config(['solana_site.hosts' => [self::SOL, 'solana.localhost']]);
        $this->assertTrue(Chain::solanaSiteConfigured());
        $this->assertSame('solana', Chain::forHost(self::SOL));
        $this->assertSame('solana', Chain::forHost('SOLANA.Example.Test'));
        $this->assertSame('solana', Chain::forHost('solana.localhost'));
        $this->assertSame('flow', Chain::forHost('testnet.flovatar.com'));
        $this->assertSame('flow', Chain::forHost('solana.example.test.evil.com'));
        $this->assertSame('flow', Chain::forHost(''));
        $this->assertTrue(Chain::isSolana(Request::create(self::SOL_URL.'/privacy')));
        $this->assertTrue(Chain::isFlow(Request::create('http://localhost/privacy')));

        // cache keys: Flow keys unchanged (same entries as before), Solana keys prefixed
        $this->assertSame('home-v2-picks-v1', Chain::cacheKey('home-v2-picks-v1', Request::create('http://localhost/')));
        $this->assertSame('sol:home-v2-picks-v1', Chain::cacheKey('home-v2-picks-v1', Request::create(self::SOL_URL.'/')));

        // cross-chain origins: derived from the host / network, overridable
        $this->assertSame('https://'.self::SOL, Chain::solanaUrl());
        $this->assertSame('https://testnet.flovatar.com', Chain::flowUrl());
        config(['services.flow.network' => 'mainnet']);
        $this->assertSame('https://flovatar.com', Chain::flowUrl());
        config(['solana_site.flow_url' => 'http://flow.example.test/', 'solana_site.url' => 'http://sol.example.test']);
        $this->assertSame('http://flow.example.test', Chain::flowUrl());
        $this->assertSame('http://sol.example.test', Chain::solanaUrl());
    }

    public function test_middleware_resolves_the_chain_per_request(): void
    {
        $this->solanaSite();
        Route::get('__chain_probe', fn () => Chain::current())->middleware('web');

        $this->get(self::SOL_URL.'/__chain_probe')->assertOk()->assertSeeText('solana');
        $this->get('http://localhost/__chain_probe')->assertOk()->assertSeeText('flow');
    }

    // ------------------------------------------------------------------ Flow host regression

    public function test_flow_host_is_byte_identical_with_the_solana_site_configured(): void
    {
        foreach ([null, 'on'] as $v2) {
            foreach (self::FLOW_PAGES as $path) {
                config(['stealth.features.site_v2' => $v2, 'solana_site.hosts' => []]);
                $before = $this->get('http://localhost'.$path)->assertOk();

                $this->solanaSite();
                $after = $this->get('http://localhost'.$path)->assertOk();

                $this->assertSame($before->getContent(), $after->getContent(), "Flow $path (site v2: ".($v2 ?? 'unset').') unchanged');
                $this->assertNull($after->headers->get('X-Robots-Tag'), "Flow $path: no noindex");
                $this->assertSame((string) $before->headers->get('Cache-Control'), (string) $after->headers->get('Cache-Control'), "Flow $path: same caching");
                $this->assertStringNotContainsString('v2-chain', $after->getContent());
                $this->assertStringNotContainsString('chain-solana', $after->getContent());
                $this->assertStringNotContainsString('name="robots"', $after->getContent());
            }
        }
    }

    public function test_flow_host_routes_are_unchanged_by_the_solana_home_flag(): void
    {
        foreach ([false, true] as $homeV2) {
            $this->loadRoutes(['portal.enabled' => true, 'portal.host' => self::SOL, 'solana_site.hosts' => [self::SOL], 'solana_site.home_v2' => $homeV2]);
            $this->assertSame('home', $this->routeName('http://localhost/'));
            $this->assertSame('portal', $this->routeName('http://localhost/portal'));
            $this->assertSame('home', $this->routeName('http://testnet.flovatar.com/'));
        }
    }

    public function test_flow_only_paths_are_untouched_on_the_flow_host(): void
    {
        $this->solanaSite();
        $html = $this->get('http://localhost/treasure-hunting')->assertOk()->getContent();
        $this->assertStringNotContainsString('This feature lives on Flow', $html);
    }

    // ------------------------------------------------------------------ Solana host: v2, pill, noindex

    public function test_solana_host_forces_v2_with_the_chain_pill_and_noindex(): void
    {
        $this->solanaSite();
        $this->assertSame('off', SiteV2::mode(), 'SITE_V2_MODE unset');

        foreach (self::PAGES as $path) {
            $r = $this->get(self::SOL_URL.$path)->assertOk();
            $html = $r->getContent();
            $this->assertMatchesRegularExpression('/<body class="[^"]* site-v2 chain-solana">/', $html, "$path: v2 + chain accent class");
            $this->assertSame(1, substr_count($html, 'v2.css'), "$path links the v2 stylesheet");
            $this->assertStringContainsString('<meta name="robots" content="noindex, nofollow">', $html, "$path: meta robots");
            $this->assertSame('noindex, nofollow', $r->headers->get('X-Robots-Tag'), "$path: X-Robots-Tag");
            $this->assertStringContainsString('s-maxage', (string) $r->headers->get('Cache-Control'), "$path: still edge-cacheable (public page)");
        }

        $html = $this->get(self::SOL_URL.'/privacy?ref=x')->assertOk()->getContent();
        $nav = $this->nav($html);
        $this->assertSame(1, substr_count($nav, '<details class="v2-chain v2-chain--solana" data-chain="solana"'), 'one pill');
        // the pill: the Portal's porthole as a CSS-only icon (decorative: no canvas, no script) + the chain name
        $this->assertStringContainsString('<summary class="v2-chain__pill" aria-label="You are on Flovatar Solana. Go to the Flow side or visit the Portal"><span class="v2-chain__porthole" aria-hidden="true"><span class="v2-chain__field"><span class="v2-chain__ring"></span>', $nav);
        $this->assertSame(3, substr_count($nav, '<span class="v2-chain__ring'), 'three rings');
        $this->assertStringContainsString('<span class="v2-chain__core"></span></span><span class="v2-chain__name">Solana</span></summary>', $nav);
        preg_match('#<details class="v2-chain.*?</details>#s', $nav, $pill);
        $this->assertStringNotContainsString('<canvas', $pill[0]);
        $this->assertStringNotContainsString('<script', $pill[0]);
        // the menu: its title as before, then the two ways out
        $this->assertStringContainsString('<p class="v2-chain__now">You are on Flovatar <b>Solana</b></p>', $nav);
        $this->assertStringContainsString('href="https://testnet.flovatar.com/" data-chain-switch="flow"', $nav, 'the Flow home, never the same subpage');
        $this->assertStringContainsString('aria-hidden="true">●</span>Go to the Flow side</a>', $nav);
        $this->assertStringContainsString('href="/portal" data-chain-portal><span class="v2-chain__glyph v2-chain__glyph--portal" aria-hidden="true"></span>Visit the Portal</a>', $nav);
        $this->assertSame(2, substr_count($pill[0], '<a class="v2-chain__item"'), 'two menu items');
        $this->assertStringNotContainsString('Same page on', $pill[0]);
        $this->assertStringNotContainsString('Bring your items', $pill[0]);

        // visible on phones: the pill sits in the bar, outside the burger panel (ul.nav), right before the Solana account
        // menu (the avatar after the pill, like the Flow v2 bar on testnet; docs/SOLANA-SITE.md §Account menu)
        preg_match('#<ul class="nav">.*?</ul>\s*(<details class="v2-chain.*?</details>)\s*<div class="v2-solw".*?\n</div>\s*</div>\s*</div>\s*</nav>#s', $nav, $m);
        $this->assertNotEmpty($m, 'pill between the burger list and the Solana account menu');
        $this->assertStringNotContainsString('class="user-menu"', $nav, 'no Flow account menu on the Solana host');
        preg_match('#<ul class="nav">(.*?)\n            </ul>#s', $nav, $list);
        $this->assertStringNotContainsString('v2-chain', $list[1] ?? 'v2-chain', 'pill not inside the burger list');
    }

    public function test_solana_flags_noindex_and_v2_can_be_switched_off(): void
    {
        $this->solanaSite(['solana_site.noindex' => false]);
        $r = $this->get(self::SOL_URL.'/privacy')->assertOk();
        $this->assertNull($r->headers->get('X-Robots-Tag'));
        $this->assertStringNotContainsString('name="robots"', $r->getContent());
        $this->assertStringContainsString('v2-chain--solana', $r->getContent(), 'pill stays');

        config(['solana_site.noindex' => true, 'solana_site.force_v2' => false]);
        $r = $this->get(self::SOL_URL.'/privacy')->assertOk();
        $this->assertStringNotContainsString('site-v2', $r->getContent(), 'SOLANA_SITE_V2=false: SITE_V2_MODE decides (unset = v1)');
        $this->assertSame('noindex, nofollow', $r->headers->get('X-Robots-Tag'));
        $this->assertStringContainsString('<meta name="robots" content="noindex, nofollow">', $r->getContent());

        config(['stealth.features.site_v2' => 'on']);
        $this->assertStringContainsString(' site-v2 chain-solana"', $this->get(self::SOL_URL.'/privacy')->getContent());
    }

    public function test_og_url_is_the_page_on_the_solana_host_and_unchanged_on_flow(): void
    {
        $this->solanaSite();
        $this->get(self::SOL_URL.'/privacy?ref=x')->assertOk()
            ->assertSee('<meta property="og:url" content="'.self::SOL_URL.'/privacy" />', false);
        $this->get('http://localhost/privacy')->assertOk()
            ->assertSee('<meta property="og:url" content="https://flovatar.com/" />', false);
    }

    public function test_solana_anonymous_pages_edge_cacheable_but_not_their_apis(): void
    {
        $this->solanaSite();
        $req = fn (string $path, string $host = self::SOL_URL) => \Illuminate\Http\Request::create($host.$path);
        foreach (['/portal', '/islands', '/islands/12', '/market', '/market/activity', '/get-dust', '/rankings', '/get-started', '/', '/dust'] as $p) {
            $this->assertTrue(\App\Support\PublicCache::isPublicPage($req($p)), "$p public on the Solana host");
        }
        foreach (['/islands/api/islands/1', '/islands/api/wallet/x', '/islands/1/scene.svg', '/islands/abc', '/market/me', '/market/api/listings', '/pack', '/wallet'] as $p) {
            $this->assertFalse(\App\Support\PublicCache::isPublicPage($req($p)), "$p not forced public");
        }
        // Flow host unchanged: /portal is flovatar.com/portal (public), the Solana-only pages are not
        $this->assertTrue(\App\Support\PublicCache::isPublicPage($req('/portal', 'http://localhost')));
        foreach (['/islands', '/market', '/rankings', '/get-started', '/islands/12'] as $p) {
            $this->assertFalse(\App\Support\PublicCache::isPublicPage($req($p, 'http://localhost')), "$p stays private on Flow");
        }
        // a visitor with a session never gets the shared header
        $r = $req('/islands');
        $r->cookies->set(config('session.cookie'), 'x');
        $this->assertFalse(\App\Support\PublicCache::isPublicPage($r));
        // the read-only RPC relay called on page load (collection) starts no session for an anonymous visitor
        $this->solanaSite(['solana_chain.enabled' => true]);
        $res = $this->postJson(self::SOL_URL.'/sol/api/rpc', ['method' => 'notAllowed', 'params' => []])->assertStatus(400);
        $this->assertSame([], array_map(fn ($c) => $c->getName(), $res->headers->getCookies()), 'no Set-Cookie from sol/api/rpc');
    }

    public function test_noindex_header_also_on_non_page_responses_of_the_solana_host(): void
    {
        $this->solanaSite();
        $this->assertSame('noindex, nofollow', $this->get(self::SOL_URL.'/no-such-page-'.uniqid())->headers->get('X-Robots-Tag'));
        $this->assertNull($this->get('http://localhost/no-such-page-'.uniqid())->headers->get('X-Robots-Tag'));
    }

    public function test_flow_pill_on_the_flow_host_only_when_enabled(): void
    {
        config(['stealth.features.site_v2' => 'on']);
        $this->solanaSite();
        $this->assertStringNotContainsString('v2-chain', $this->get('http://localhost/privacy')->getContent());

        config(['solana_site.flow_pill' => true]);
        $nav = $this->nav($this->get('http://localhost/privacy')->assertOk()->getContent());
        $this->assertStringContainsString('<details class="v2-chain v2-chain--flow" data-chain="flow"', $nav);
        $this->assertStringContainsString('aria-label="You are on Flovatar Flow. Go to the Solana side or visit the Portal"><span class="v2-chain__porthole" aria-hidden="true">', $nav);
        $this->assertStringContainsString('<span class="v2-chain__core"></span></span><span class="v2-chain__name">Flow</span></summary>', $nav);
        $this->assertStringContainsString('<p class="v2-chain__now">You are on Flovatar <b>Flow</b></p>', $nav);
        $this->assertStringContainsString('href="https://'.self::SOL.'/portal" data-chain-switch="solana"', $nav);
        $this->assertStringContainsString('aria-hidden="true">◆</span>Go to the Solana side</a>', $nav);
        // "Visit the Portal" on the Flow host: SOLANA_PORTAL_URL (develop: the Portal is the root of the deployed Solana site)
        $this->assertStringContainsString('href="'.config('solana_pointers.portal_url').'" data-chain-portal><span class="v2-chain__glyph v2-chain__glyph--portal" aria-hidden="true"></span>Visit the Portal</a>', $nav);
        $this->assertStringNotContainsString('Same page on', $nav);

        // no Solana host at all: never a pill, whatever the flag says
        config(['solana_site.hosts' => []]);
        $this->assertStringNotContainsString('v2-chain', $this->get('http://localhost/privacy')->getContent());
    }

    // ------------------------------------------------------------------ homepage: Portal on "/" and "/portal"

    public function test_portal_is_the_solana_home_and_also_at_portal_by_default(): void
    {
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => self::SOL, 'solana_site.hosts' => [self::SOL]]);

        $this->assertSame('portal.home', $this->routeName(self::SOL_URL.'/'));
        $this->assertSame('portal', $this->routeName(self::SOL_URL.'/portal'));
        foreach (['/', '/portal'] as $path) {
            $r = $this->get(self::SOL_URL.$path)->assertOk();
            $r->assertSee('x-data="portal"', false);
            $this->assertSame('noindex, nofollow', $r->headers->get('X-Robots-Tag'), "$path: noindex header on the Solana host");
        }
        // the rest of the Solana host is the v2 site
        $this->assertStringContainsString('v2-chain--solana', $this->get(self::SOL_URL.'/privacy')->getContent());
    }

    public function test_portal_on_the_solana_host_sits_under_the_site_navigation_and_footer(): void
    {
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => self::SOL, 'solana_site.hosts' => [self::SOL], 'solana_site.home_v2' => true]);

        $r = $this->get(self::SOL_URL.'/portal?mock=1')->assertOk();
        $html = $r->getContent();
        // still its own document: the page's component, its stylesheet, no site layout (no app.css, no v2.css, no initApp)
        $r->assertSee('x-data="portal"', false);
        $this->assertStringNotContainsString('css/app.css', $html);
        $this->assertStringNotContainsString('css/v2.css', $html);
        $this->assertStringNotContainsString('initApp', $html);
        $this->assertStringNotContainsString('id="wrapper"', $html);
        $this->assertSame([], $r->headers->getCookies(), 'still a static page: no session, no cookie');
        // the site's navigation: logo, menu, Solana wallet, chain pill, burger; styled by its own small sheet
        $this->assertMatchesRegularExpression('#<body class="pt-body pt-body--site site-v2 chain-solana">#', $html);
        $this->assertSame(1, substr_count($html, 'css/portal-site.css'));
        $nav = $this->nav($html);
        $this->assertMatchesRegularExpression('#<div class="pt-site pt-site--nav" x-data data-portal-site="nav">\s*<nav id="main-nav" class="v2-nav">#', $html);
        $this->assertStringContainsString('<a href="/" aria-label="Flovatar home">', $nav);
        $this->assertStringContainsString('<button class="nav-opener" aria-label="Menu">', $nav);
        foreach (['Builder', 'Showroom', 'Story'] as $entry) {
            $this->assertMatchesRegularExpression('#<a href="[^"]+">'.$entry.'</a>#', $nav, "menu entry $entry");
        }
        $this->assertStringContainsString('<div class="v2-solw" x-data="solWallet()"', $nav);
        $this->assertSame(1, substr_count($nav, '<details class="v2-chain v2-chain--solana" data-chain="solana"'), 'one chain pill');
        // the pill on the Portal: "Visit the Portal" is this page; the Portal has no twin on Flow, so the Flow side is its home
        $this->assertStringContainsString('href="/portal" data-chain-portal aria-current="page">', $nav);
        $this->assertStringContainsString('href="https://testnet.flovatar.com/" data-chain-switch="flow"', $nav);
        // the navigation's wallet script, before app.js; its FCL guard is off here (step 2 connects a real Flow wallet)
        $this->assertMatchesRegularExpression('#js/portal\.js.*window\.SOL_WALLET = \{.*"fclGuard":false\};.*js/sol-wallet\.js.*js/app\.js#s', $html);
        // the page's own header is replaced: its "Your crossings" link sits beside the kicker; no route chip, no second logo
        $this->assertStringNotContainsString('class="pt-top"', $html);
        $this->assertStringNotContainsString('class="pt-logo"', $html);
        $this->assertMatchesRegularExpression('#<div class="pt-hero__top">\s*<p class="pt-kicker">[^<]+</p>\s*<a class="pt-top__link" href="\#crossings">Your crossings</a>#', $html);
        // the site's footer after the page; the first-visit banner is never on this page
        $this->assertMatchesRegularExpression('#</footer>\s*</div>\s*<div class="pt-site pt-site--foot" x-data data-portal-site="footer">\s*<footer id="footer" class="v2-foot">#', $html);
        $this->assertStringNotContainsString('sol-welcome', $html);
        $this->assertStringContainsString('sol-welcome', $this->get(self::SOL_URL.'/privacy')->getContent(), 'other pages keep the banner');
        // step 1 can say that the menu shows another account
        $this->assertStringContainsString('data-portal-site="other-account"', $html);
        // the site's class names stay out of the page's own markup (portal-site.css must not restyle it)
        preg_match('#<div class="pt" x-data="portal".*<footer class="pt-foot">#s', $html, $own);
        $this->assertNotEmpty($own);
        preg_match_all('#class="([^"]*)"#', $own[0], $classes);
        $used = array_unique(preg_split('/\s+/', implode(' ', $classes[1]), -1, PREG_SPLIT_NO_EMPTY));
        $this->assertSame([], array_values(array_intersect($used, ['btn', 'btn-sm', 'container', 'nav', 'logo', 'sub-nav', 'sub-menu', 'menu-drop', 'user-menu', 'nav-wrap', 'inner'])));

        // other pages of the host: the pill still offers the Flow home and the Portal is not "this page"
        $other = $this->nav($this->get(self::SOL_URL.'/privacy')->getContent());
        $this->assertStringContainsString('href="https://testnet.flovatar.com/" data-chain-switch="flow"', $other);
        $this->assertStringContainsString('href="/portal" data-chain-portal><span', $other);

        // SOLANA_SITE_V2=false (and SITE_V2_MODE off): no v2 site round it, the page keeps its own header
        config(['solana_site.force_v2' => false]);
        $plain = $this->get(self::SOL_URL.'/portal')->assertOk()->getContent();
        $this->assertStringContainsString('<body class="pt-body">', $plain);
        $this->assertStringContainsString('<header class="pt-top">', $plain);
        foreach (['main-nav', 'portal-site.css', 'SOL_WALLET', 'v2-chain', 'id="footer"', 'pt-hero__top'] as $absent) {
            $this->assertStringNotContainsString($absent, $plain, "$absent without the v2 site");
        }
    }

    public function test_solana_home_v2_flag_puts_the_v2_home_on_root_and_portal_on_portal(): void
    {
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => self::SOL, 'solana_site.hosts' => [self::SOL], 'solana_site.home_v2' => true]);

        $this->assertFalse(Route::has('portal.home'));
        $this->assertSame('home', $this->routeName(self::SOL_URL.'/'));
        $this->assertSame('portal', $this->routeName(self::SOL_URL.'/portal'));
        $this->get(self::SOL_URL.'/portal')->assertOk()->assertSee('x-data="portal"', false);

        $r = $this->get(self::SOL_URL.'/')->assertOk();
        $html = $r->getContent();
        $this->assertStringContainsString('id="hv"', $html, 'the v2 homepage');
        $this->assertStringNotContainsString('x-data="portal"', $html);
        $this->assertMatchesRegularExpression('/<body class="[^"]*v2-nav-flow site-v2 chain-solana">/', $html);
        $this->assertStringContainsString('<a class="hv-btn" href="/portal" data-portal-cta="hero">Open the Portal</a>', $html);
        $this->assertStringContainsString('id="hv-portal"', $html);
        $this->assertStringNotContainsString('What’s <em>live</em> now', $html, 'no "What\'s live now" on the Solana home (Luca)');
        $this->assertStringContainsString('<span class="hv-sh__idx">01</span><p class="hv-sh__kicker">The Showroom</p>', $html);
        $this->assertStringContainsString('href="/portal" data-portal-cta="band"', $html);
        $this->assertStringContainsString('href="/portal" data-portal-cta="outro"', $html);
        $this->assertSame('noindex, nofollow', $r->headers->get('X-Robots-Tag'));
        // Solana cache entry kept apart from the Flow one
        $this->assertTrue(Cache::has('sol:home-v2-picks-v3'));

        // the Flow homepage (v2 on) keeps the builder call to action and no Portal band
        config(['stealth.features.site_v2' => 'on']);
        $flow = $this->get('http://localhost/')->assertOk()->getContent();
        $this->assertStringNotContainsString('data-portal-cta', $flow);
        $this->assertStringContainsString('Create your Flovatar</a>', $flow);
    }

    public function test_solana_home_v2_without_the_portal_has_no_portal_cta(): void
    {
        $this->loadRoutes(['portal.enabled' => false, 'solana_site.hosts' => [self::SOL], 'solana_site.home_v2' => true]);
        $html = $this->get(self::SOL_URL.'/')->assertOk()->getContent();
        $this->assertStringContainsString('id="hv"', $html);
        $this->assertStringNotContainsString('data-portal-cta', $html);
    }

    // ------------------------------------------------------------------ Flow-only features

    public function test_flow_only_features_on_the_solana_host_link_to_the_flow_host(): void
    {
        $this->solanaSite();
        foreach (['/treasure-hunting', '/pack/login'] as $path) {
            $r = $this->get(self::SOL_URL.$path.'?a=1')->assertOk();
            $html = $r->getContent();
            $this->assertStringContainsString('This feature lives on Flow', $html, $path);
            $this->assertStringContainsString('href="https://testnet.flovatar.com'.$path.'?a=1" data-flow-only-link', $html, "$path: same path on Flow");
            $this->assertStringContainsString(' site-v2 chain-solana"', $html, "$path: v2 shell");
            $this->assertSame('noindex, nofollow', $r->headers->get('X-Robots-Tag'));
        }

        $this->post(self::SOL_URL.'/treasure-hunting', ['code' => 'x'])
            ->assertStatus(409)
            ->assertJson(['error' => 'flow_only', 'url' => 'https://testnet.flovatar.com/treasure-hunting']);

        // a path that is not Flow-only renders normally
        $this->assertStringNotContainsString('This feature lives on Flow', $this->get(self::SOL_URL.'/privacy')->getContent());

        // the list is configurable (SOLANA_SITE_FLOW_ONLY replaces the default)
        config(['solana_site.flow_only' => ['privacy']]);
        $this->assertStringContainsString('This feature lives on Flow', $this->get(self::SOL_URL.'/privacy')->getContent());
        $this->assertStringNotContainsString('This feature lives on Flow', $this->get(self::SOL_URL.'/fub-sale')->getContent());
    }

    public function test_flobit_combos_page_is_gone_on_every_host(): void
    {
        // Luca 26 Dec: "remove the flobit combos page completely from all sites": plain 404 like any unknown page
        // (no redirect, no Flow-only note), no static shell, no link in the More menu / footer
        $this->solanaSite();
        $this->assertArrayNotHasKey('/flobits/combos', StaticSiteBuilder::SHELLS);
        $this->assertNotContains('flobits/combos', config('solana_site.flow_only'));
        $this->assertArrayNotHasKey('flovatar:combos', Artisan::all());
        foreach (['http://localhost', self::SOL_URL] as $host) {
            foreach (['/flobits/combos', '/flobits/combos/', '/flobits/combos?x=1'] as $path) {
                $html = $this->get($host.$path)->assertNotFound()->getContent();
                $this->assertStringNotContainsString('This feature lives on Flow', $html, $host.$path);
            }
            $html = $this->get($host.'/privacy')->assertOk()->getContent();
            $this->assertStringNotContainsString('flobits/combos', $html, "$host: More menu / footer");
            $this->assertStringNotContainsString('Flobit Combos', $html, $host);
        }
    }
}
