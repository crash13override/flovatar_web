<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Support\CrossChain;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * Between the two chain sites, phase F6 (config/solana_nav.php, App\Support\CrossChain, docs/SOLANA-SITE.md §Between
 * the hosts): deep links carrying the other chain's address format go to the other host (302), per-host canonical,
 * first-visit banner, Islands + FUB in the v2 navigation of the Solana host and the site around the Solana Islands
 * pages (pill, link back, banner). The Flow host stays byte-identical.
 */
class SolanaNavTest extends TestCase
{
    private const SOL = 'solana.example.test';

    private const SOL_URL = 'http://'.self::SOL;

    private const FLOW_ADDR = '0x27407eda8e2bb47c';

    private const SOL_ADDR = 'So11111111111111111111111111111111111111112';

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
            'solana_islands.enabled' => false,
            'solfub.enabled' => false,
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

    private function loadRoutes(array $config = []): void
    {
        config($config);
        Route::setRoutes(new RouteCollection());
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function nav(string $html): string
    {
        preg_match('#<nav id="main-nav".*?</nav>#s', $html, $m);

        return $m[0] ?? '';
    }

    // ------------------------------------------------------------------ deep links

    public function test_item_and_collection_links_with_the_other_chains_address_go_to_the_other_host(): void
    {
        // Flow host, Solana address -> Solana host (same path + query)
        foreach (['/flovatars/12/'.self::SOL_ADDR, '/flobots/3/'.self::SOL_ADDR, '/collection/'.self::SOL_ADDR, '/flovatars/12/'.self::SOL_ADDR.'?ref=x'] as $path) {
            $this->get('http://localhost'.$path)->assertStatus(302)->assertRedirect('https://'.self::SOL.$path);
        }
        // Solana host, Flow address -> Flow host
        foreach (['/flovatars/12/'.self::FLOW_ADDR, '/components/9/'.self::FLOW_ADDR, '/collection/'.self::FLOW_ADDR, '/transactions/'.self::FLOW_ADDR] as $path) {
            $r = $this->get(self::SOL_URL.$path)->assertStatus(302)->assertRedirect('https://testnet.flovatar.com'.$path);
            $this->assertSame('noindex, nofollow', $r->headers->get('X-Robots-Tag'), 'redirects of the Solana host keep noindex');
        }
        // own-chain addresses and names stay put
        $this->assertNotSame(302, $this->get(self::SOL_URL.'/flovatars/12/'.self::SOL_ADDR)->getStatusCode());
        $this->assertNotSame(302, $this->get('http://localhost/collection/somefindname')->getStatusCode());
        $this->assertNotSame(302, $this->get(self::SOL_URL.'/collection/somefindname')->getStatusCode());
        // not a base58 public key (bad checksum / length): no redirect
        $this->assertNotSame(302, $this->get('http://localhost/collection/'.str_repeat('1', 40))->getStatusCode());
        // writes are never redirected
        $this->assertNotSame(302, $this->post('http://localhost/flovatars/12/'.self::SOL_ADDR)->getStatusCode());

        // W2's Solana data pages on: the Solana host shows any item by id (chain badge), only collections still redirect
        config(['solana_chain.enabled' => true]);
        $this->assertNotSame(302, $this->get(self::SOL_URL.'/flovatars/12/'.self::FLOW_ADDR)->getStatusCode());
        $this->get(self::SOL_URL.'/collection/'.self::FLOW_ADDR)->assertStatus(302);
        $this->get('http://localhost/flovatars/12/'.self::SOL_ADDR)->assertStatus(302);
    }

    public function test_no_redirect_without_a_solana_host_or_with_the_switch_off(): void
    {
        config(['solana_site.hosts' => []]);
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/12/'.self::SOL_ADDR)->getStatusCode());
        config(['solana_site.hosts' => [self::SOL], 'solana_nav.redirects' => false]);
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/12/'.self::SOL_ADDR)->getStatusCode());
        $this->assertNotSame(302, $this->get(self::SOL_URL.'/flovatars/12/'.self::FLOW_ADDR)->getStatusCode());
    }

    // ------------------------------------------------------------------ canonical

    public function test_canonical_per_host(): void
    {
        $this->assertStringContainsString('<link rel="canonical" href="https://flovatar.com/" />', $this->get('http://localhost/privacy')->getContent(), 'Flow host unchanged');
        $html = $this->get(self::SOL_URL.'/privacy?x=1')->getContent();
        $this->assertStringContainsString('<link rel="canonical" href="https://testnet.flovatar.com/privacy" />', $html, 'generic Solana page -> Flow site until launch');
        $this->assertSame(1, substr_count($html, 'rel="canonical"'));

        config(['solana_nav.canonical' => 'self']);
        $this->assertStringContainsString('<link rel="canonical" href="'.self::SOL_URL.'/privacy" />', $this->get(self::SOL_URL.'/privacy')->getContent());

        // an item page names the host where the item lives
        Route::get('__canon_probe', function () {
            CrossChain::setCanonical('https://flovatar.com/flovatars/12/'.self::FLOW_ADDR);

            return view('privacy');
        })->middleware('web');
        $this->assertStringContainsString('<link rel="canonical" href="https://flovatar.com/flovatars/12/'.self::FLOW_ADDR.'" />', $this->get(self::SOL_URL.'/__canon_probe')->getContent());
    }

    // ------------------------------------------------------------------ first-visit banner

    public function test_first_visit_banner_on_the_solana_host_only(): void
    {
        $html = $this->get(self::SOL_URL.'/privacy')->assertOk()->getContent();
        $this->assertSame(1, substr_count($html, 'data-sol-welcome>'));
        $this->assertStringContainsString(' x-show="show && !modal" x-cloak hidden x-bind:hidden="!(show && !modal)" ', $html, 'hidden until JS checks localStorage (edge-cache safe) and while a dialog is open');
        $this->assertStringContainsString("var KEY = 'flovatar.sol-welcome.v1';", $html);
        $this->assertStringContainsString("'.modal-wrapper, [aria-modal=\"true\"]", $html, 'steps aside for legacy modals and aria-modal dialogs');
        $this->assertStringContainsString('x-on:click="dismiss()" data-sol-welcome="close"', $html, 'still dismissible');
        $this->assertLessThan(strpos($html, 'data-sol-welcome>'), strpos($html, 'window.solWelcomeData'), 'factory defined before the element');
        $this->assertStringContainsString('You\'re on <b>Flovatar Solana</b>. Sign in with MetaMask, Phantom, Solflare, Backpack or another Solana wallet.', $html, 'no Privy in the test env: no email promise');
        $this->assertStringContainsString('href="/portal">Portal</a>', $html);
        $this->assertStringContainsString('href="https://testnet.flovatar.com/privacy">Flow site</a>', $html);

        $this->assertStringNotContainsString('sol-welcome', $this->get('http://localhost/privacy')->getContent());
        config(['solana_nav.welcome' => false]);
        $this->assertStringNotContainsString('sol-welcome', $this->get(self::SOL_URL.'/privacy')->getContent());
    }

    // ------------------------------------------------------------------ Islands + FUB in the v2 navigation

    public function test_islands_and_fub_in_the_solana_nav(): void
    {
        $this->assertStringNotContainsString('nav-sol-worlds', $this->nav($this->get(self::SOL_URL.'/privacy')->getContent()), 'neither served here: no entry');

        config(['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL]);
        $html = $this->get(self::SOL_URL.'/privacy')->getContent();
        $nav = $this->nav($html);
        $this->assertStringContainsString('id="nav-sol-worlds" data-sol-nav="worlds"', $nav);
        $this->assertStringContainsString('<a href="/islands">Islands</a>', $nav);
        $this->assertStringContainsString('<li><a href="/islands">Asteroid Belt</a></li>', $nav);
        $this->assertStringContainsString('/builder/asteroid">Asteroid</a></li>', $nav, 'terraforming = the Islands builder v2, under Builder');
        $this->assertStringNotContainsString('Terraform', $nav);
        $this->assertStringNotContainsString('/islands/terraform', $html);
        $this->assertStringNotContainsString('<li><a href="/fub">FUB</a></li>', $nav);
        $this->assertStringContainsString('data-sol-nav="footer-islands"', $html);

        // FUB on, not listed yet (Luca 16 Dec: announced the next day): no link anywhere, its pages still answer
        config(['solfub.enabled' => true, 'solfub.listed' => false, 'solfub.host' => self::SOL, 'solfub.cluster' => 'devnet', 'solfub.program_id' => '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz']);
        $this->assertFalse(\App\Support\CrossChain::fubListed(request()->create(self::SOL_URL.'/')));
        $html = $this->get(self::SOL_URL.'/privacy')->getContent();
        $this->assertDoesNotMatchRegularExpression('#href="/(builder/)?fub#', $html, 'no FUB link while unlisted');
        $this->assertStringNotContainsString('footer-fub', $html);
        $this->assertStringNotContainsString('/fub', implode("\n", \App\Http\Controllers\SolanaSeoController::paths(request()->create(self::SOL_URL.'/'))));

        config(['solfub.enabled' => true, 'solfub.listed' => true, 'solfub.host' => self::SOL, 'solfub.cluster' => 'devnet', 'solfub.program_id' => '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz']);
        $html = $this->get(self::SOL_URL.'/privacy')->getContent();
        $nav = $this->nav($html);
        $this->assertStringContainsString('<li><a href="/fub">FUB</a></li>', $nav);
        $this->assertStringNotContainsString('/fub/studio', $nav, 'Islands = only Asteroid Belt + FUB (Luca, 8 Dec 2026)');
        $this->assertStringContainsString('data-sol-nav="footer-fub"', $html);

        // the Flow host never gets the Solana entries, even sharing the config
        $flow = $this->get('http://localhost/privacy')->getContent();
        $this->assertStringNotContainsString('nav-sol-worlds', $flow);
        $this->assertStringNotContainsString('data-sol-nav', $flow);

        // FUB only
        config(['solana_islands.enabled' => false]);
        $nav = $this->nav($this->get(self::SOL_URL.'/privacy')->getContent());
        $this->assertStringContainsString('<a href="/fub">Islands</a>', $nav);
        $this->assertStringNotContainsString('Asteroid Belt', $nav);
    }

    public function test_solana_main_nav_order_and_more_menu(): void
    {
        config(['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL,
            'solfub.enabled' => true, 'solfub.listed' => true, 'solfub.host' => self::SOL, 'solfub.cluster' => 'devnet', 'solfub.program_id' => '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz']);
        $nav = $this->nav($this->get(self::SOL_URL.'/privacy')->getContent());
        // top level, in order (Luca, 8 Dec 2026): Builder · Marketplace · Islands · Showroom · ĐUST · More
        preg_match_all('#<li class="[^"]*"(?: id="[^"]*")?(?: data-sol-nav="[^"]*")?>\s*<a [^>]*>([^<]+)</a>#', $nav, $m);
        $this->assertSame(['Builder', 'Marketplace', 'Islands', 'Showroom', 'ĐUST', 'More'], array_slice($m[1], 0, 6), 'then the wallet/account menu');
        // ĐUST: one page, no sub-menu
        $this->assertStringNotContainsString('sub-nav-dust', $nav);
        $this->assertStringNotContainsString('/rankings', $nav);
        $this->assertStringNotContainsString('/get-dust', $nav);
        // More: Story, Explore, Brand Styleguide, DAO (Squads), nothing else
        preg_match('#<div class="sub-menu menu-drop" id="sub-nav-more">.*?</div>#s', $nav, $more);
        preg_match_all('#<a href="([^"]+)"[^>]*>([^<]+)</a>#', $more[0], $links, PREG_SET_ORDER);
        $this->assertSame(['Story', 'Explore', 'Brand Styleguide', 'DAO'], array_column($links, 2));
        $this->assertSame('https://brand.flovatar.com/', $links[2][1]);
        $this->assertSame('https://app.squads.so/squads/5m1BzEbH6WPhwh8jfkP6J6pbbFErd6eJQiwun2RkWx4a/home', $links[3][1]);
        $this->assertStringNotContainsString('toucans', $nav);
        $this->assertStringNotContainsString('get-started', $nav);
        // with the Solana Flobit Upgrader on (SOLANA_UPGRADER + data pages): Flobit Upgrader 2nd, like the Flow host's More
        config(['solana_chain.enabled' => true, 'solana_upgrader.enabled' => true, 'solana_upgrader.program' => 'UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT',
            'solana_upgrader.flovatar_program' => 'DcB6jyRKMmwVqp8Wm8nfFUyhNy9pjYokqxP1NzGa9obz']);
        $withUpg = $this->nav($this->get(self::SOL_URL.'/privacy')->getContent());
        preg_match('#<div class="sub-menu menu-drop" id="sub-nav-more">.*?</div>#s', $withUpg, $more);
        preg_match_all('#<a href="([^"]+)"[^>]*>([^<]+)</a>#', $more[0], $links, PREG_SET_ORDER);
        $this->assertSame(['Story', 'Flobit Upgrader', 'Explore', 'Brand Styleguide', 'DAO'], array_column($links, 2));
        $this->assertSame('/upgrader', $links[1][1]);
        config(['solana_chain.enabled' => false, 'solana_upgrader.enabled' => false]);
        // Flow host keeps its nav (Toucans DAO, ĐUST sub-menu)
        $flow = $this->nav($this->get('http://localhost/privacy')->getContent());
        $this->assertStringNotContainsString('nav-more', $flow);
    }

    public function test_flow_v2_nav_dust_is_one_link_without_a_sub_menu(): void
    {
        // Luca, 14 Dec 2026: the ĐUST sub-menu (only "About ĐUST" on Flow) is useless
        config(['stealth.features.site_v2' => 'on']);
        $html = $this->get('/privacy')->getContent();
        $this->assertStringContainsString('id="nav-dust"', $html);
        $this->assertStringNotContainsString('sub-nav-dust', $html);
        $this->assertStringNotContainsString('About ĐUST', $html);
    }

    public function test_solana_islands_pages_get_the_site_around_them(): void
    {
        $this->withoutMix();
        $this->loadRoutes(['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL, 'solana_islands.art_file' => '', 'solana_islands.rpc_url' => 'https://rpc.example.test/?k=x']);
        // (/islands itself is the WebGL belt and /islands/{serial} the testnet island page, both in the site layout here:
        // SolanaIslandsBeltTest, SolanaIslandPageTest; the demo pages ?mock=1 keep the islands' own document)
        $html = $this->get(self::SOL_URL.'/islands/7?mock=1')->assertOk()->getContent();
        $this->assertStringContainsString('<a href="/" class="si-site" data-sol-nav="site">Flovatar</a>', $html);
        $this->assertStringContainsString('<details class="v2-chain v2-chain--solana" data-chain="solana"', $html);
        $this->assertStringContainsString('<span class="v2-chain__porthole" aria-hidden="true">', $html, 'porthole icon in the islands bar too');
        $this->assertStringContainsString('Go to the Flow side</a>', $html);
        $this->assertStringContainsString('Visit the Portal</a>', $html);
        $this->assertMatchesRegularExpression('#</div>\s*<details class="v2-chain.*?</details>\s*</header>#s', $html, 'pill at the end of the islands bar');
        $this->assertStringContainsString('data-sol-welcome>', $html);

        // islands host that is not the Solana site host (older setup): page unchanged
        $this->loadRoutes(['solana_site.hosts' => [], 'solana_islands.enabled' => true, 'solana_islands.host' => self::SOL]);
        $html = $this->get(self::SOL_URL.'/islands')->assertOk()->getContent();
        $this->assertStringNotContainsString('si-site', $html);
        $this->assertStringNotContainsString('v2-chain', $html);
        $this->assertStringNotContainsString('sol-welcome', $html);
    }

    public function test_flow_host_pages_stay_byte_identical_with_the_nav_features_on(): void
    {
        foreach ([null, 'on'] as $v2) {
            foreach (['/', '/privacy', '/dust', '/login'] as $path) {
                config(['stealth.features.site_v2' => $v2, 'solana_site.hosts' => [], 'solana_islands.enabled' => false]);
                $before = $this->get('http://localhost'.$path)->assertOk()->getContent();
                config(['solana_site.hosts' => [self::SOL], 'solana_islands.enabled' => true, 'solana_islands.host' => self::SOL]);
                $this->assertSame($before, $this->get('http://localhost'.$path)->assertOk()->getContent(), "Flow $path (v2 ".($v2 ?? 'unset').')');
            }
        }
    }

    // ------------------------------------------------------------------ copy audit (W1, 8 Dec 2026)

    public function test_solana_host_copy_speaks_solana(): void
    {
        $this->loadRoutes(); // /get-started is a host-bound route of the Solana host
        $gs = $this->get(self::SOL_URL.'/get-started')->assertOk()->getContent();
        $this->assertStringContainsString('SET UP A SOLANA WALLET', $gs);
        $this->assertStringContainsString('GET SOL AND ĐUST', $gs);
        $this->assertStringContainsString('Flovatar lives on the <span class="highlight-txt">Solana blockchain</span>', $gs);
        $this->assertStringContainsString('Test site: <span class="highlight-txt">devnet SOL</span>', $gs);
        // the footer's "Works with" lists both chains on purpose (Luca, 7 Dec 2026): the page copy only
        $gsBody = preg_replace('#<footer id="footer".*?</footer>#s', '', $gs);
        foreach (['Blocto', 'Dapper', 'GET FLOW CURRENCY', 'SET UP A FLOW WALLET', 'Flow Wallet', 'Built on Flow'] as $flowCopy) {
            $this->assertStringNotContainsString($flowCopy, $gsBody, "get-started: $flowCopy");
        }
        // the Flow site dropped /get-started (develop 737c83b, testnet reveal cleanup)
        $this->get('http://localhost/get-started')->assertNotFound();

        // the Flow account set-up + Flow/Dapper wallet chooser modals are not on Solana pages
        foreach (['/get-started', '/privacy', '/dust'] as $path) {
            $html = $this->get(self::SOL_URL.$path)->getContent();
            $this->assertStringNotContainsString('x-show="showInitPopup"', $html, $path);
            $this->assertStringNotContainsString('x-show="showMaintenance"', $html, $path);
            $this->assertStringNotContainsString('fcl.authenticate()', $html, $path);
        }
        $this->assertStringContainsString('x-show="showInitPopup"', $this->get('http://localhost/privacy')->getContent());

        // ĐUST page: Solana token wording first
        $this->assertStringContainsString('On Solana, ĐUST is a standard Solana token', $this->get(self::SOL_URL.'/dust')->getContent());
        $this->assertStringNotContainsString('On Solana, ĐUST', $this->get('http://localhost/dust')->getContent());
    }

    public function test_flow_minting_and_sales_pages_say_they_live_on_flow(): void
    {
        foreach (['/builder', '/flobot/builder', '/builder/dust', '/pack', '/marketplace', '/fub', '/transactions'] as $path) {
            $r = $this->get(self::SOL_URL.$path);
            $this->assertStringContainsString('This feature lives on Flow', $r->getContent(), $path);
        }
        $this->assertStringContainsString('data-flow-only-note="builder"', $this->get(self::SOL_URL.'/builder')->getContent());
        $market = $this->get(self::SOL_URL.'/marketplace')->getContent();
        $this->assertStringContainsString('data-flow-only-note="market"', $market);
        $this->assertStringNotContainsString('Open the Solana market', $market, 'no Solana market configured here');
        config(['solana_market.enabled' => true, 'solana_market.host' => self::SOL]);
        $this->assertStringContainsString('<a class="v2-btn" href="/market">Open the Solana market</a>', $this->get(self::SOL_URL.'/marketplace')->getContent());
        $this->assertStringContainsString('href="/market" data-sol-nav="market"', $this->nav($this->get(self::SOL_URL.'/privacy')->getContent()));

        // the Solana FUB pages (host-bound routes) win over the Flow-only /fub
        $this->withoutMix();
        $this->loadRoutes(['solfub.enabled' => true, 'solfub.listed' => true, 'solfub.host' => self::SOL, 'solfub.cluster' => 'devnet', 'solfub.program_id' => '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz']);
        $fub = $this->get(self::SOL_URL.'/fub')->assertOk()->getContent();
        $this->assertStringNotContainsString('This feature lives on Flow', $fub);
        $this->assertStringContainsString('data-solfub="home"', $fub);
        $this->assertStringContainsString('window.SOL_WALLET = ', $fub, 'the site wallet is loaded on the FUB pages');
        // (the Flow host is never touched by the list: SolanaSiteTest::test_flow_only_paths_are_untouched_on_the_flow_host)
    }

    public function test_login_on_the_solana_host_is_sign_in_with_solana(): void
    {
        $html = $this->get(self::SOL_URL.'/login?next=/showroom')->assertOk()->getContent();
        $this->assertStringContainsString('data-sol-login="go"', $html);
        $this->assertStringContainsString('Sign in with Solana', $html);
        $this->assertStringNotContainsString('fcl.', $html);
        $flow = $this->get('http://localhost/login')->assertOk()->getContent();
        $this->assertStringNotContainsString('data-sol-login', $flow);
    }

    public function test_asteroid_builder_is_the_islands_builder_v2_on_the_solana_host(): void
    {
        $this->withoutMix();
        $this->loadRoutes(['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL, 'solana_islands.art_file' => '', 'solana_islands.rpc_url' => 'https://rpc.example.test/?k=x',
            'islands.show_size_meter' => true]);
        $r = $this->get(self::SOL_URL.'/builder/asteroid')->assertOk()->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        $html = $r->getContent();
        $this->assertStringNotContainsString('This feature lives on Flow', $html, '/builder/asteroid is off the Flow-only list here');
        // the testnet builder v2 markup (shared partial) with the Solana component, in the site layout
        foreach (['<section class="isb" x-data="solAsteroidBuilder" data-islands="builder"', 'data-islands="grid"', 'data-islands="burn-badge"', 'data-islands="randomize"',
            'aria-label="Save a PNG of the preview"', 'data-islands="cta"', 'data-islands="review"', 'data-islands="understood"', 'data-islands="done"', 'Congratulations',
            ':src="tabIcon(t.key, true)"', 'data-islands="pay"', 'catClass(t.key)', 'Reading your account on Solana', 'The islands program accepts this scene', 'about 0.005 SOL', 'id="main-nav"', 'window.SOL_ASTEROID = '] as $needle) {
            $this->assertStringContainsString($needle, $html, $needle);
        }
        $this->assertMatchesRegularExpression('#window\.SOL_WALLET = .*?window\.SOL_ASTEROID = #s', $html, 'site wallet first, then the builder bundle (before app.js)');
        $this->assertStringContainsString('"api":"\/islands\/api"', $html);
        // no Flow wallet paths, no size figures (even with the internal meter flag on)
        foreach (['data-islands="dapper"', '/terrakit/check', 'Flow blockchain', 'island contract', 'x-data="islandsBuilder"', 'fcl.authenticate()'] as $flow) {
            $this->assertStringNotContainsString($flow, $html, $flow);
        }
        $this->assertDoesNotMatchRegularExpression('/\bKB\b|\bkB\b|bytes|isb-meter|data-islands="budget"/i', $html);
        $this->assertStringContainsString('id="nav-sol-worlds"', $html);
        $this->assertMatchesRegularExpression('#<li class="active " id="nav-builder"#', $html, 'Builder is the active entry (Asteroid sits under Builder)');
        $this->assertDoesNotMatchRegularExpression('#<li class="active " id="nav-sol-worlds"#', $html);
        $this->assertFalse(\App\Support\Chain::isFlowOnlyPath(\Illuminate\Http\Request::create(self::SOL_URL.'/builder/asteroid')));
        $this->assertTrue(\App\Support\Chain::isFlowOnlyPath(\Illuminate\Http\Request::create(self::SOL_URL.'/builder')));

        // the old Terraform page is gone: 302 to the builder
        $this->get(self::SOL_URL.'/islands/terraform')->assertStatus(302)->assertRedirect(self::SOL_URL.'/builder/asteroid');
        $this->get(self::SOL_URL.'/islands/build')->assertStatus(302)->assertRedirect(self::SOL_URL.'/builder/asteroid');
        foreach (['/islands', '/islands/7'] as $path) {
            $page = $this->get(self::SOL_URL.$path)->assertOk()->getContent();
            $this->assertStringNotContainsString('/islands/terraform', $page, $path);
            $this->assertStringContainsString('href="/builder/asteroid"', $page, $path);
        }

        // the Flow host keeps its asteroid builder route; without the Solana islands the Solana host says "lives on Flow"
        $this->assertSame('builder.asteroid', Route::getRoutes()->match(\Illuminate\Http\Request::create('http://localhost/builder/asteroid'))->getName());
        $this->loadRoutes(['solana_islands.enabled' => false]);
        $this->assertStringContainsString('This feature lives on Flow', $this->get(self::SOL_URL.'/builder/asteroid')->getContent());
        $this->assertTrue(\App\Support\Chain::isFlowOnlyPath(\Illuminate\Http\Request::create(self::SOL_URL.'/builder/asteroid')));
    }

    public function test_islands_pages_use_the_site_wallet_on_the_solana_host(): void
    {
        $this->withoutMix();
        $this->loadRoutes(['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL, 'solana_islands.art_file' => '', 'solana_islands.rpc_url' => 'https://rpc.example.test/?k=x']);
        $html = $this->get(self::SOL_URL.'/islands/7?mock=1')->assertOk()->getContent();
        // site wallet boot + script, then the islands bundle (mix URLs are empty under withoutMix)
        $this->assertMatchesRegularExpression('#<script>window\.SOL_WALLET = [^\n]*</script>\s*<script src="[^"]*" defer></script>\s*<script src="[^"]*" defer></script>\s*</head>#', $html, 'site wallet before the islands bundle');
        $this->assertStringContainsString('<div class="site-v2 chain-solana si-solw">', $html);
        $this->assertSame(1, substr_count($html, 'x-data="solWallet()"'));

        $this->loadRoutes(['solana_site.hosts' => [], 'solana_islands.enabled' => true, 'solana_islands.host' => self::SOL]);
        $html = $this->get(self::SOL_URL.'/islands')->assertOk()->getContent();
        $this->assertStringNotContainsString('SOL_WALLET', $html, 'islands host without the Solana site: own wallets only');
    }

    // ------------------------------------------------------------------ robots + sitemap

    public function test_solana_host_robots_and_sitemap(): void
    {
        $this->loadRoutes();
        $r = $this->get(self::SOL_URL.'/robots.txt')->assertOk();
        $this->assertSame("User-agent: *\nDisallow:\n", $r->getContent(), 'noindex: crawlers may fetch (they must see the noindex), no sitemap');
        $this->assertSame('noindex, nofollow', $r->headers->get('X-Robots-Tag'));
        $this->get(self::SOL_URL.'/sitemap.xml')->assertNotFound();

        $this->loadRoutes(['solana_site.noindex' => false, 'solana_islands.enabled' => true, 'solana_islands.host' => self::SOL]);
        $this->assertStringContainsString("Sitemap: http://solana.example.test/sitemap.xml\n", $this->get(self::SOL_URL.'/robots.txt')->getContent());
        $xml = $this->get(self::SOL_URL.'/sitemap.xml')->assertOk()->assertHeader('Content-Type', 'application/xml; charset=utf-8')->getContent();
        $this->assertStringContainsString('<loc>http://solana.example.test/</loc>', $xml);
        $this->assertStringContainsString('<loc>http://solana.example.test/get-started</loc>', $xml);
        $this->assertStringContainsString('<loc>http://solana.example.test/islands</loc>', $xml);
        $this->assertStringContainsString('<loc>http://solana.example.test/builder/asteroid</loc>', $xml, 'the Solana asteroid builder is served here');
        $this->assertStringNotContainsString('/builder<', $xml);

        // Flow-only paths never listed, whatever the config says
        config(['solana_nav.sitemap' => ['/', 'builder', 'marketplace']]);
        $this->assertSame(['/', 'islands', 'builder/asteroid'], \App\Http\Controllers\SolanaSeoController::paths(\Illuminate\Http\Request::create(self::SOL_URL.'/sitemap.xml')));

        // the Flow host has no such routes (public/robots.txt + the headless sitemap stay)
        $this->get('http://localhost/sitemap.xml')->assertNotFound();
        $this->get('http://localhost/robots.txt')->assertNotFound();
    }

    public function test_flow_item_pages_of_items_now_on_solana_go_to_the_solana_item_page(): void
    {
        Schema::create('sol_assets', function (Blueprint $t) {
            $t->id();
            $t->string('address', 44)->unique();
            $t->string('kind', 16);
            $t->unsignedBigInteger('flow_id');
            $t->boolean('burnt')->default(false);
        });
        DB::table('sol_assets')->insert(['address' => self::SOL_ADDR, 'kind' => 'flovatar', 'flow_id' => 12, 'burnt' => false]);
        DB::table('sol_assets')->insert(['address' => '11111111111111111111111111111112', 'kind' => 'flovatar', 'flow_id' => 14, 'burnt' => true]);

        // data pages off: nothing changes on the Flow host
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/12/'.self::FLOW_ADDR)->getStatusCode());

        $this->withoutMix();
        $this->loadRoutes(['solana_chain.enabled' => true]);
        $this->get('http://localhost/flovatars/12/'.self::FLOW_ADDR.'?ref=x')->assertStatus(302)->assertRedirect('https://'.self::SOL.'/flovatars/12?ref=x');
        $this->get('http://localhost/flovatars/12')->assertStatus(302)->assertRedirect('https://'.self::SOL.'/flovatars/12');
        // still on Flow (no asset) / burnt on Solana / sub-pages / json: stay
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/13/'.self::FLOW_ADDR)->getStatusCode());
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/14/'.self::FLOW_ADDR)->getStatusCode());
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/12/'.self::FLOW_ADDR.'/download/svg')->getStatusCode());
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/json/12')->getStatusCode());
        // the Solana host never sends an item back (W2 shows every item with a chain badge)
        $this->assertNotSame(302, $this->get(self::SOL_URL.'/flovatars/12')->getStatusCode());
        // switch off
        config(['solana_nav.redirects' => false]);
        $this->assertNotSame(302, $this->get('http://localhost/flovatars/12/'.self::FLOW_ADDR)->getStatusCode());
    }

    public function test_wallet_sends_through_the_server_relay_only(): void
    {
        $this->assertStringContainsString('"relay":null', $this->get(self::SOL_URL.'/privacy')->getContent(), 'no data pages: no relay, the bundle refuses to send');
        $this->withoutMix();
        $this->loadRoutes(['solana_chain.enabled' => true]);
        $this->assertStringContainsString('"relay":{"send":"\/sol\/api\/send","rpc":"\/sol\/api\/rpc"}', $this->get(self::SOL_URL.'/privacy')->getContent());
    }

    public function test_env_banner_names_the_solana_cluster_on_the_solana_host(): void
    {
        config(['app.banner' => 'TESTNET - Flow testnet, nothing here is real', 'solana_wallet.banner' => '']);
        $sol = $this->get(self::SOL_URL.'/privacy')->getContent();
        $this->assertStringNotContainsString('Flow testnet', $sol);
        $this->assertMatchesRegularExpression('#<div id="env-banner"[^>]*>[^<]*Solana devnet#', $sol);
        $this->assertStringContainsString('TESTNET - Flow testnet, nothing here is real</div>', $this->get('http://localhost/privacy')->getContent());
    }
}
