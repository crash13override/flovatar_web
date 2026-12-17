<?php

namespace Tests\Feature;

use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

/**
 * The Portal (config/portal.php, docs/PORTAL.md): off by default; /portal when enabled; the root of the portal host is
 * the portal while every other path of that host (and every other host) stays the normal site.
 */
class PortalTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        config(['session.driver' => 'array', 'cache.default' => 'array', 'services.flow.network' => 'testnet', 'app.banner' => '',
            'portal.privy.app_id' => '', 'portal.privy.client_id' => '', 'portal.privy.funding' => false]);
    }

    /** routes/web.php reads the portal config when it is loaded: load it again with this test's config. */
    private function loadRoutes(array $config): void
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

    public function test_off_by_default_no_route_at_all(): void
    {
        $this->loadRoutes(['portal.enabled' => false, 'portal.host' => 'solana.example.test']);

        $this->assertFalse(Route::has('portal'));
        $this->assertFalse(Route::has('portal.home'));
        $this->assertSame('home', $this->routeName('http://solana.example.test/'));
        // with the Portal off, /portal is the Flow site's Portal page route (PORTAL_PAGE_MODE, 404 while that mode is off)
        $this->assertSame('portal.page', $this->routeName('http://solana.example.test/portal'));
    }

    public function test_portal_page_when_enabled(): void
    {
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => '']);

        $this->assertFalse(Route::has('portal.home'));
        $response = $this->get('/portal');
        $response->assertOk();
        $response->assertSee('x-data="portal"', false);
        $response->assertSee('x-ref="sparks"', false);
        // the WebGL porthole canvas, and the flat ring it falls back to
        $response->assertSee('x-ref="gl"', false);
        $response->assertSee('class="pt-gate is-gl-wait"', false);
        $response->assertSee('pt-swirl', false);
        $response->assertSee('"apiBase":"\/portal-api"', false);
        $response->assertSee('"network":"testnet"', false);
        // four numbered steps, the two actions of the crossing, the one-way warning
        foreach (['Choose your destination', 'Step into the portal', 'Cross', 'Arrival', 'Send through the portal', 'One way, for now.', 'Your crossings',
            'Create your Solana account with email', 'Send code', 'Sign in with Face ID / passkey', 'Add Face ID for faster sign-in next time', 'I already have a Solana wallet', 'First, add SOL to your account', 'Where are my Flovatars?'] as $text) {
            $response->assertSee($text);
        }
        $this->assertSame(4, substr_count($response->getContent(), 'class="pt-step"'));
        // email is the sign-up; no mandatory passkey step, no social buttons
        $response->assertDontSee('Save with Face ID');
        $response->assertDontSee('Continue with Google');
        // no Privy App ID configured: the Solana account is off (the page then offers the wallets only)
        $response->assertSee('"privy":null', false);
        // testnet: never indexed; no session, no cookie (a static, cacheable page)
        $response->assertSee('<meta name="robots" content="noindex, nofollow">', false);
        $this->assertSame([], $response->headers->getCookies());
        // not the Solana host: the page's own header and footer line, nothing of the site round it
        // (the Solana host: SolanaSiteTest::test_portal_on_the_solana_host_sits_under_the_site_navigation_and_footer)
        $html = $response->getContent();
        $this->assertStringContainsString('<body class="pt-body">', $html);
        $this->assertMatchesRegularExpression('#<header class="pt-top">\s*<a class="pt-logo" href="https://flovatar.com" aria-label="Flovatar">#', $html);
        $this->assertStringContainsString('<a class="pt-top__link" href="#crossings">Your crossings</a>', $html);
        $this->assertStringContainsString('<a href="https://flovatar.com">flovatar.com</a>', $html);
        foreach (['main-nav', 'portal-site.css', 'SOL_WALLET', 'sol-wallet.js', 'v2-chain', 'id="footer"', 'pt-hero__top', 'pt-site', 'site-v2', 'data-portal-site'] as $absent) {
            $this->assertStringNotContainsString($absent, $html, "$absent off the Solana host");
        }
    }

    public function test_root_of_the_portal_host_is_the_portal_and_the_rest_is_the_site(): void
    {
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => 'solana.example.test']);

        $this->assertSame('portal.home', $this->routeName('https://solana.example.test/'));
        $this->assertSame('portal', $this->routeName('https://solana.example.test/portal'));
        $this->assertSame('marketplace', $this->routeName('https://solana.example.test/marketplace'));
        $this->assertSame('collection', $this->routeName('https://solana.example.test/collection/0x27407eda8e2bb47c'));
        // other hosts keep their homepage
        $this->assertSame('home', $this->routeName('https://testnet.example.test/'));
        $this->assertSame('portal', $this->routeName('https://testnet.example.test/portal'));

        $response = $this->get('https://solana.example.test/');
        $response->assertOk();
        $response->assertSee('x-data="portal"', false);
    }

    public function test_face_id_account_needs_the_public_app_id_and_the_built_script(): void
    {
        $dir = 'js/portal-privy-test-'.bin2hex(random_bytes(4));
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => '', 'portal.privy.dir' => $dir,
            'portal.privy.app_id' => 'cmtestappid0000000000000', 'portal.privy.client_id' => '', 'portal.privy.funding' => false]);

        // App ID set but the script was never built (npm run portal:privy): still off
        $this->get('/portal')->assertOk()->assertSee('"privy":null', false);

        @mkdir(public_path($dir), 0777, true);
        file_put_contents(public_path($dir.'/manifest.json'), json_encode(['entry' => 'index.js', 'id' => 'abc123def456']));
        try {
            $response = $this->get('/portal');
            $response->assertOk();
            $response->assertSee('"privy":{"appId":"cmtestappid0000000000000","clientId":"","chunk":"\/'.str_replace('/', '\/', $dir).'\/index.js?id=abc123def456","funding":false,"loginMethods":["email"]}', false);
            // PORTAL_PRIVY_LOGIN_METHODS: filtered, fixed order; unknown names dropped; empty = email
            config(['portal.privy.login_methods' => 'Apple, email, sms, google']);
            $this->get('/portal')->assertSee('"loginMethods":["email","google","apple"]', false);
            config(['portal.privy.login_methods' => ' , nope']);
            $this->get('/portal')->assertSee('"loginMethods":["email"]', false);
            config(['portal.privy.login_methods' => 'email']);
            // the script itself is never referenced by the markup: the page imports it on first use
            $response->assertDontSee('<script src="/'.$dir, false);
            $this->assertSame([], $response->headers->getCookies());

            // a manifest naming anything but a plain .js file is ignored
            file_put_contents(public_path($dir.'/manifest.json'), json_encode(['entry' => '../x.js', 'id' => 'a']));
            $this->get('/portal')->assertSee('"privy":null', false);
            // a malformed App ID is ignored
            file_put_contents(public_path($dir.'/manifest.json'), json_encode(['entry' => 'index.js', 'id' => 'a']));
            config(['portal.privy.app_id' => 'not an id"<']);
            $this->get('/portal')->assertSee('"privy":null', false);
        } finally {
            @unlink(public_path($dir.'/manifest.json'));
            @rmdir(public_path($dir));
        }
    }

    public function test_banner_and_mainnet_meta(): void
    {
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => '', 'app.banner' => 'TESTNET - nothing here is real']);
        $this->get('/portal')->assertSee('id="env-banner"', false)->assertSee('TESTNET - nothing here is real');

        config(['services.flow.network' => 'mainnet', 'app.banner' => '']);
        $response = $this->get('/portal');
        $response->assertDontSee('name="robots"', false);
        $response->assertDontSee('id="env-banner"', false);
        $response->assertSee('"flowscan":"https:\/\/www.flowscan.io"', false);
    }

    /** Devnet rehearsal (PORTAL_MODE=rehearsal + PORTAL_FLOW_NETWORK=mainnet, App\Support\PortalMode). */
    public function test_rehearsal_mode_flow_mainnet_proof_and_devnet_copies(): void
    {
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => '', 'portal.mode' => 'rehearsal', 'portal.flow_network' => 'mainnet',
            'portal.image_base' => '', 'portal.api_base' => '/portal-rehearsal-api']);
        $this->assertTrue(\App\Support\PortalMode::rehearsal());
        $response = $this->get('/portal');
        $response->assertOk();
        $html = $response->getContent();
        // boot: Flow mainnet for this page only (the site stays on its own network), Flow Wallet + Dapper, Blocto excluded
        $response->assertSee('"mode":"rehearsal"', false);
        $response->assertSee('"network":"mainnet"', false);
        $response->assertSee('"apiBase":"\/portal-rehearsal-api"', false);
        $response->assertSee('"accessNode":"https:\/\/rest-mainnet.onflow.org"', false);
        $response->assertSee('"discoveryWallet":"https:\/\/fcl-discovery.onflow.org\/authn"', false);
        $response->assertSee('"include":["0x33f75ff0b830dcec","0xead892083b3e2c6c"]', false);
        $response->assertSee('"exclude":["0x55ad22f01ef568a1","0x95b85a9ef4daabb1","0xe5cd26afebe62781"]', false);
        $response->assertSee('"0xFlovatar":"0x921ea449dffec68a"', false);
        $response->assertSee('"imageBase":"https:\/\/flovatar.com"', false);
        $response->assertSee('"flowSite":"https:\/\/flovatar.com"', false);
        $response->assertSee('"flowscan":"https:\/\/www.flowscan.io"', false);
        // the banner, the proof step, the notices; no lock transaction
        foreach (['Devnet simulation', 'Rehearsal', 'The real journey starts in January', 'Nothing leaves your Flow wallet', "Prove they're yours", "Sign to prove they're yours",
            'Used Blocto?', 'Dapper works for this rehearsal', 'A rehearsal: nothing leaves Flow.', 'Connect and sign with Flow Wallet or Dapper'] as $text) {
            $this->assertStringContainsString($text, $html, $text);
        }
        foreach (['Send through the portal', 'One way, for now.', 'Follow the Flow transaction', 'This portal works with Flow Wallet.', 'txCode'] as $absent) {
            $this->assertStringNotContainsString($absent, $html, "$absent not in the rehearsal");
        }
        // English only (Luca 16 Dec: no Italian on the portal)
        $this->assertStringNotContainsString('Prova generale', $html);
        $this->assertStringNotContainsString('lang="it"', $html);
        // no Flow testnet anywhere on the page (Phantom's own setting is called \"Testnet mode\": that one is Solana devnet)
        $this->assertSame(0, preg_match('/flow testnet|testnet\.flow|testnet\.flovatar|rest-testnet|\/testnet\//i', $html), 'no Flow testnet reference');
        $response->assertSee('<meta name="robots" content="noindex, nofollow">', false);

        // PORTAL_IMAGE_BASE still wins
        config(['portal.image_base' => 'https://img.example.test']);
        $this->get('/portal')->assertSee('"imageBase":"https:\/\/img.example.test"', false);
    }

    public function test_rehearsal_needs_both_keys_and_flow_mainnet(): void
    {
        foreach ([['portal.mode' => 'rehearsal', 'portal.flow_network' => ''], ['portal.mode' => 'rehearsal', 'portal.flow_network' => 'testnet'],
            ['portal.mode' => 'lock', 'portal.flow_network' => 'mainnet']] as $cfg) {
            $this->loadRoutes(['portal.enabled' => true, 'portal.host' => ''] + $cfg);
            $this->assertFalse(\App\Support\PortalMode::rehearsal(), json_encode($cfg));
            $html = $this->get('/portal')->assertOk()->getContent();
            $this->assertStringContainsString('"mode":"lock"', $html);
            $this->assertStringContainsString('Send through the portal', $html);
            $this->assertStringNotContainsString('pt-rehearsal__title', $html);
            $this->assertStringNotContainsString('Devnet simulation', $html);
        }
        // lock mode on the site's own network: FCL untouched
        $this->loadRoutes(['portal.enabled' => true, 'portal.host' => '', 'portal.mode' => 'lock', 'portal.flow_network' => '']);
        $this->get('/portal')->assertSee('"fcl":null', false)->assertSee('"network":"testnet"', false);
        // PORTAL_ENABLED off: never rehearsal
        config(['portal.enabled' => false, 'portal.mode' => 'rehearsal', 'portal.flow_network' => 'mainnet']);
        $this->assertFalse(\App\Support\PortalMode::rehearsal());
    }

    public function test_solana_host_banner_says_rehearsal_not_testnet(): void
    {
        config(['solana_wallet.banner' => '', 'portal.enabled' => true, 'portal.mode' => 'lock', 'portal.flow_network' => '']);
        $this->assertStringStartsWith('TESTNET - Solana ', \App\Support\SolanaLogin::banner());
        config(['portal.mode' => 'rehearsal', 'portal.flow_network' => 'mainnet']);
        $banner = \App\Support\SolanaLogin::banner();
        $this->assertStringStartsWith('DEVNET SIMULATION - Solana ', $banner);
        $this->assertStringContainsString('nothing here is real yet', $banner);
        $this->assertStringContainsString('copies of Flow mainnet items', $banner);
        $this->assertStringNotContainsString('TESTNET', $banner);
        config(['solana_wallet.banner' => 'Custom']);
        $this->assertSame('Custom', \App\Support\SolanaLogin::banner());
    }
}
