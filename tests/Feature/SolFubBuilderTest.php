<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

/**
 * /builder/fub on the Solana host (docs/SOLANA-FUB-BUILDER.md): the testnet FUB v1 studio (fub-shell, Desiglicious 3000
 * vending machine, refill dialog) wired to the Solana FUB program; the first Solana studio URLs redirect there; FUB in the
 * Builder menu of the Solana host only; the F.U.N. builder / F.U.N. pages use the v1 markup. The Flow host is unchanged.
 */
class SolFubBuilderTest extends TestCase
{
    private const SOL = 'solana.example.test';

    private const SOL_URL = 'http://'.self::SOL;

    private const PROGRAM = '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz';

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        config([
            'database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:', 'session.driver' => 'array', 'cache.default' => 'array',
            'headless.enabled' => false, 'render.legacy_fallback' => false, 'services.flow.network' => 'testnet', 'app.banner' => '',
            'flovatar.dustSwap.enabled' => false, 'terrakit.check_enabled' => false,
            'stealth.features' => ['passkey' => null, 'dust_market' => null, 'quests' => null, 'swap' => null, 'terrakit' => null,
                'islands' => null, 'fub' => null, 'rewind' => null, 'site_v2' => null],
            'portal.enabled' => false, 'portal.host' => '', 'portal.privy.app_id' => '', 'portal.privy.client_id' => '', 'portal.privy.funding' => false,
            'solana_site.hosts' => [self::SOL], 'solana_site.url' => '', 'solana_site.flow_url' => '', 'solana_site.force_v2' => true,
            'solana_site.noindex' => true, 'solana_site.home_v2' => false, 'solana_site.flow_pill' => false,
            'solana_nav.welcome' => true, 'solana_nav.redirects' => true, 'solana_nav.canonical' => 'flow',
            'solana_islands.enabled' => false, 'solfub.enabled' => false, 'fub.contract' => '', 'fub.tool_token' => '',
        ]);
        DB::purge();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
    }

    private function loadRoutes(bool $fub): void
    {
        config($fub
            ? ['solfub.enabled' => true, 'solfub.listed' => true, 'solfub.host' => self::SOL, 'solfub.cluster' => 'devnet', 'solfub.program_id' => self::PROGRAM, 'solfub.rpc' => 'https://rpc.devnet.example.test']
            : ['solfub.enabled' => false]);
        Route::setRoutes(new RouteCollection);
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    /** the studio section only (the site chrome around it is tested elsewhere) */
    private function section(string $html, string $marker): string
    {
        $at = strpos($html, $marker);
        $this->assertNotFalse($at, 'missing '.$marker);
        $end = strpos($html, '</section>', $at);

        return substr($html, $at, $end - $at);
    }

    private function nav(string $html): string
    {
        $at = strpos($html, 'id="nav-builder"');
        $this->assertNotFalse($at, 'no Builder menu');

        return substr($html, $at, strpos($html, '</ul>', $at) - $at);
    }

    public function test_builder_fub_is_the_testnet_studio_on_solana(): void
    {
        $this->loadRoutes(true);
        $html = $this->get(self::SOL_URL.'/builder/fub')->assertOk()->getContent();
        $this->assertStringNotContainsString('This feature lives on Flow', $html);
        $this->assertStringContainsString('x-data="solfubFubStudio(0)"', $html);
        $s = $this->section($html, 'x-data="solfubFubStudio(0)"');
        // the testnet FUB v1 layout: builder shell, tabs, Desiglicious vending machine, refill dialog, item + confirm dialogs
        foreach (['fub-shell_options', 'fub-shell_machine', 'data-fub="tab-commit"', 'data-fub="tab-publish"', 'data-fub="tab-assistant"', 'class="fub-vm"',
            'fub-vm-levels', 'Insert ĐUST', 'data-fub="assistant-send"', 'data-fub="refill-dialog"', 'data-fub="refill-pay"', 'data-fub="item-dialog"',
            'data-fub="confirm-dialog"', 'data-fub="vouchers"', 'data-fub="commit-islands"', 'data-fub="new-draft"', 'data-fub="new-form"', 'data-fub="home-tab-drafts"', 'data-fub="home-tab-live"'] as $needle) {
            $this->assertStringContainsString($needle, $s, $needle);
        }
        // Solana, not Flow: no FCL anywhere in the studio, burns ĐUST on Solana
        $this->assertStringNotContainsString('fcl.', $s);
        $this->assertStringNotContainsString('Pay with FLOW', $s);
        $this->assertStringContainsString('burned on Solana', $s);
        $this->assertStringContainsString('window.SOLFUB = ', $html);
        $this->assertStringNotContainsString('window.SOLFUB_ASSISTANT', $html, 'the assistant is off without its config');

        $this->assertStringContainsString('x-data="solfubFubStudio(5)"', $this->get(self::SOL_URL.'/builder/fub/5')->assertOk()->getContent());
        $this->get(self::SOL_URL.'/builder/fub/abc')->assertNotFound();
    }

    public function test_old_solana_studio_urls_redirect_to_the_builder_menu(): void
    {
        $this->loadRoutes(true);
        $this->get(self::SOL_URL.'/fub/studio')->assertStatus(302)->assertRedirect('/builder/fub');
        $this->get(self::SOL_URL.'/fub/studio/7')->assertStatus(302)->assertRedirect('/builder/fub/7');
        $this->get(self::SOL_URL.'/fub/studio/7?mock=1')->assertStatus(302)->assertRedirect('/builder/fub/7?mock=1');
        // /fub (the Solana FUB directory) is unchanged and links to the new studio
        $home = $this->get(self::SOL_URL.'/fub')->assertOk()->getContent();
        $this->assertStringContainsString('data-solfub="home"', $home);
        $this->assertStringContainsString("'/builder/fub'", $home);
        $this->assertStringNotContainsString("'/fub/studio", $home);
    }

    public function test_fun_builder_and_fun_pages_use_the_v1_markup(): void
    {
        $this->loadRoutes(true);
        $b = $this->get(self::SOL_URL.'/fub/7')->assertOk()->getContent();
        $this->assertStringContainsString("x-data=\"solfubBuilder('7')\"", $b);
        $s = $this->section($b, 'data-fub="builder"');
        foreach (['fub-shell_tabs', 'data-fub="mint"', 'Randomize', 'data-fub="minted"', 'funUrl(minted.serial)'] as $needle) {
            $this->assertStringContainsString($needle, $s, $needle);
        }
        $this->assertStringContainsString("solfubBuilder('".self::PROGRAM."')", $this->get(self::SOL_URL.'/fub/'.self::PROGRAM)->assertOk()->getContent());
        $f = $this->get(self::SOL_URL.'/fub/7/fun/3')->assertOk()->getContent();
        $this->assertStringContainsString("x-data=\"solfubFun('7', 3)\"", $f);
        $this->assertStringContainsString('data-fub="traits"', $f);
        $this->get(self::SOL_URL.'/fub/7/fun/0')->assertNotFound();
        $this->get(self::SOL_URL.'/fub/7/fun/x')->assertNotFound();
    }

    public function test_fub_in_the_builder_menu_of_the_solana_host_only(): void
    {
        $this->loadRoutes(true);
        $sol = $this->nav($this->get(self::SOL_URL.'/privacy')->assertOk()->getContent());
        $this->assertStringContainsString('<li><a href="/builder/fub" data-sol-nav="builder-fub">FUB</a></li>', $sol);
        $this->assertLessThan(strpos($sol, 'builder-fub'), strpos($sol, '>Asteroid<'), 'FUB comes after the other builders');

        // Flow host: no FUB item, no /builder/fub, same navigation bytes with the Solana FUB on or off
        $flowOn = $this->nav($this->get('http://localhost/privacy')->assertOk()->getContent());
        $this->assertStringNotContainsString('builder/fub', $flowOn);
        $this->get('http://localhost/builder/fub')->assertNotFound();
        $this->loadRoutes(false);
        $flowOff = $this->nav($this->get('http://localhost/privacy')->assertOk()->getContent());
        $this->assertSame($flowOff, $flowOn);
        // Solana host without the Solana FUB: no item
        $this->assertStringNotContainsString('builder-fub', $this->nav($this->get(self::SOL_URL.'/privacy')->assertOk()->getContent()));
    }
}
