<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Support\Chain;
use App\Support\SolanaPointers;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * Pointers from the Flow site to the Solana side (SOLANA_POINTERS, App\Support\SolanaPointers): the chain pill ported from
 * feature/solana-site in both navigations and the builder notice bar. Flag off = nothing. (/islands + /fub panel: IslandsTest,
 * FubTest.) In-memory SQLite.
 */
class SolanaPointersTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array',
            'cache.default' => 'array',
            'headless.enabled' => false,
            'services.flow.network' => 'testnet',
            'solana_site.hosts' => [],
            'solana_site.url' => '',
            'solana_site.flow_pill' => false,
            'solana_site.flow_crosslinks' => false,
            'solana_pointers.enabled' => false,
            'solana_pointers.url' => 'https://solana.flovatar.com',
            'solana_pointers.portal_url' => 'https://solana.flovatar.com/',
            'stealth.features.site_v2' => null,
        ]);
        DB::purge();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        // the builders' template-script version reads the template tables (empty is fine)
        foreach (['flovatar_templates', 'flobot_templates', 'dust_collectible_templates'] as $t) {
            \Illuminate\Support\Facades\Schema::create($t, function ($b) {
                $b->increments('id');
                $b->integer('series')->nullable();
                $b->unsignedBigInteger('flow_id')->nullable();
                $b->integer('burned')->default(0);
                $b->integer('max_mintable')->default(0);
                $b->timestamps();
            });
        }
    }

    private function on(): void
    {
        config(['solana_pointers.enabled' => true]);
    }

    private function v2(): void
    {
        config(['stealth.features.site_v2' => 'on']);
    }

    public function test_off_by_default_renders_nothing(): void
    {
        $this->assertStringContainsString("'enabled' => (bool) env('SOLANA_POINTERS', false)", file_get_contents(base_path('config/solana_pointers.php')));
        $this->assertFalse(SolanaPointers::enabled());
        foreach ([false, true] as $v2) {
            if ($v2) {
                $this->v2();
            }
            $html = $this->get('/dust')->assertOk()->getContent();
            $this->assertStringNotContainsString('v2-chain', $html, $v2 ? 'v2' : 'legacy');
            $this->assertStringNotContainsString('data-chain-portal', $html);
            $this->assertStringNotContainsString('sp-notice', $html);
        }
    }

    public function test_pill_in_the_legacy_navigation(): void
    {
        $this->on();
        $html = $this->get('/dust?x=1')->assertOk()->getContent();
        $this->assertStringNotContainsString('site-v2', $this->bodyTag($html));
        $this->assertStringContainsString('<details class="v2-chain v2-chain--flow" data-chain="flow"', $html);
        $this->assertStringContainsString('<span class="v2-chain__name">Flow</span>', $html);
        $this->assertStringContainsString('aria-label="You are on Flovatar Flow. Go to the Solana side or visit the Portal"', $html);
        $this->assertStringContainsString('href="https://solana.flovatar.com/portal" data-chain-switch="solana"', $html, 'the Solana Portal, never the same subpage');
        $this->assertStringContainsString('Go to the Solana side</a>', $html);
        $this->assertStringContainsString('href="https://solana.flovatar.com/" data-chain-portal', $html);
        $this->assertStringContainsString('Visit the Portal</a>', $html);
        // outside ul.nav (stays in the bar on phones), before the account menu
        $pill = strpos($html, 'class="v2-chain ');
        $this->assertGreaterThan(strpos($html, '<ul class="nav">'), $pill);
        $this->assertLessThan(strpos($html, '<div class="user-menu"'), $pill);
    }

    public function test_pill_in_the_v2_navigation_is_the_solana_site_partial(): void
    {
        $this->on();
        $this->v2();
        $html = $this->get('/dust')->assertOk()->getContent();
        $this->assertStringContainsString('site-v2', $this->bodyTag($html));
        $this->assertSame(1, substr_count($html, '<details class="v2-chain v2-chain--flow"'));
        $this->assertStringContainsString('href="https://solana.flovatar.com/portal" data-chain-switch="solana"', $html);
        $this->assertStringContainsString('href="https://solana.flovatar.com/" data-chain-portal', $html);
    }

    public function test_urls_are_config_driven(): void
    {
        $this->on();
        config(['solana_pointers.portal_url' => 'https://solana.example.test/portal', 'solana_pointers.url' => 'https://sol.example.test']);
        $html = $this->get('/dust')->assertOk()->getContent();
        $this->assertStringContainsString('href="https://sol.example.test/portal" data-chain-switch="solana"', $html);
        $this->assertStringContainsString('href="https://solana.example.test/portal" data-chain-portal', $html);
        // SOLANA_SITE_URL (feature/solana-site config) wins over the pointers' default origin
        config(['solana_site.url' => 'https://solana.flovatar.com', 'solana_pointers.portal_url' => '']);
        $this->assertSame('https://solana.flovatar.com', Chain::solanaUrl());
        $this->assertSame('https://solana.flovatar.com/portal', Chain::portalUrl(), 'empty override = the /portal route');
        $this->assertSame('https://solana.flovatar.com/islands', SolanaPointers::url('/islands'));
    }

    public function test_solana_host_never_shows_the_flow_pointers(): void
    {
        $this->on();
        config(['solana_site.hosts' => ['solana.flovatar.test']]);
        $req = \Illuminate\Http\Request::create('https://solana.flovatar.test/builder');
        $this->assertFalse(SolanaPointers::enabled($req));
        $this->assertTrue(SolanaPointers::enabled(\Illuminate\Http\Request::create('https://testnet.flovatar.com/builder')));
    }

    public function test_builder_notice_bar_on_every_builder_only_with_the_flag(): void
    {
        $paths = ['/builder', '/builder/flobot', '/builder-psyche'];
        $this->get('/flobot/builder')->assertStatus(301)->assertRedirect('/builder/flobot'); // old alias (Luca 25 Dec 2026)
        foreach ($paths as $p) {
            $html = $this->get($p)->assertOk()->getContent();
            $this->assertStringNotContainsString('data-solana-pointer="builder"', $html, "$p flag off");
        }
        $this->on();
        foreach ($paths as $p) {
            $html = $this->get($p)->assertOk()->getContent();
            $this->assertSame(1, substr_count($html, 'data-solana-pointer="builder"'), $p);
            $this->assertStringContainsString('When the Portal opens, all builders move to the other side, on Solana. Your Flovatars cross with you.', $html);
            $this->assertStringContainsString('href="https://solana.flovatar.com/" data-chain-portal>Visit the Portal', $html);
            // on top: before the navigation
            $this->assertLessThan(strpos($html, '<nav id="main-nav"'), strpos($html, 'data-solana-pointer="builder"'), $p);
        }
        // not on other pages
        $this->assertStringNotContainsString('data-solana-pointer="builder"', $this->get('/dust')->getContent());
        // the builders that need MySQL to render (crc32 in the template-script version) are matched by route name
        foreach (['/builder/dust', '/builder/dust/2', '/builder/asteroid', '/builder', '/flobot/builder', '/builder/flobot', '/builder-psyche'] as $p) {
            $route = app('router')->getRoutes()->match(\Illuminate\Http\Request::create($p));
            $this->assertTrue($route->named(...SolanaPointers::BUILDER_ROUTES), $p.' ('.$route->getName().')');
        }
        $this->assertFalse(app('router')->getRoutes()->match(\Illuminate\Http\Request::create('/marketplace'))->named(...SolanaPointers::BUILDER_ROUTES));
    }

    private function bodyTag(string $html): string
    {
        return preg_match('/<body[^>]*>/', $html, $m) ? $m[0] : '';
    }

    public function test_sign_up_entries_go_to_the_solana_account(): void
    {
        $this->v2();
        $html = $this->get('/dust')->assertOk()->getContent();
        $this->assertStringNotContainsString('?signup=1', $html, 'off: today\'s behaviour');
        $this->get('/passkey')->assertNotFound();

        $this->on();
        $html = $this->get('/dust')->assertOk()->getContent();
        $this->assertSame(2, substr_count($html, '<a href="https://solana.flovatar.com/?signup=1" class="btn btn-sm" data-signup="solana"'), 'desktop + mobile Sign up');
        $this->assertStringContainsString('Sign up on the Solana side: email + Face ID, no wallet needed.', $html);
        $this->assertStringNotContainsString("open-signin', { step: 'passkey' }", $html);
        // routes/web.php registers it at boot while SOLANA_POINTERS is on, AFTER the passkey routes (same URI: the last wins)
        \Illuminate\Support\Facades\Route::middleware(['web', 'stealth:passkey'])->get('passkey', fn () => 'flow passkey page');
        \Illuminate\Support\Facades\Route::middleware('web')->get('passkey', \App\Http\Controllers\SolanaSignupController::class);
        $src = file_get_contents(base_path('routes/web.php'));
        $this->assertGreaterThan(strpos($src, "group(__DIR__.'/passkey.php')"), strpos($src, 'SolanaSignupController::class'), 'registered after the passkey routes');
        $this->get('/passkey')->assertRedirect('https://solana.flovatar.com/?signup=1');
        config(['solana_site.hosts' => ['solana.test']]);
        $this->get('http://solana.test/passkey')->assertNotFound();
    }

    public function test_footer_works_with_both_chains_in_host_order(): void
    {
        $this->v2();
        $foot = fn () => substr($h = $this->get('/dust')->assertOk()->getContent(), strpos($h, '<footer'));
        $html = $foot();
        $this->assertStringContainsString('Powered by <a href="https://flow.com" target="_blank" rel="noopener">Flow</a></p>', $html);
        $this->assertStringNotContainsString('Phantom', $html, 'off: Flow wallets only');

        $this->on();
        $html = $foot();
        $this->assertMatchesRegularExpression('#Flow Wallet.*Dapper.*Emerald City.*\.find.*>Solana<.*Phantom.*Privy.*MetaMask#s', $html, 'Flow host: Flow group first');
        $this->assertStringContainsString('>Flow</a> · <a href="https://solana.com" target="_blank" rel="noopener">Solana</a></p>', $html);

        config(['solana_site.hosts' => ['solana.test']]);
        $h = $this->get('http://solana.test/privacy')->getContent();
        $html = substr($h, (int) strpos($h, '<footer'));
        $this->assertMatchesRegularExpression('#>Solana<.*Phantom.*Privy.*MetaMask.*Flow Wallet.*Dapper.*Emerald City.*\.find#s', $html, 'Solana host: Solana group first');
        $this->assertStringContainsString('Powered by <a href="https://solana.com" target="_blank" rel="noopener">Solana</a> · <a href="https://flow.com"', $html);
    }

    public function test_dust_page_says_dust_moves_to_solana_only_with_the_flag(): void
    {
        $this->v2();
        $html = $this->get('/dust')->assertOk()->getContent();
        $this->assertStringNotContainsString('dust-solana', $html);
        $this->assertStringContainsString('ĐUST is tradable against FLOW through a liquidity pool', $html);
        $this->on();
        $html = $this->get('/dust')->assertOk()->getContent();
        $this->assertStringContainsString('id="dust-solana"', $html);
        $this->assertStringContainsString('ĐUST is moving to Solana', $html);
        $this->assertStringContainsString('When the Portal opens, ĐUST crosses to Solana', $html);
        $this->assertStringContainsString('href="https://solana.flovatar.com/" class="btn-pink">Visit the Portal</a>', $html);
    }
}
