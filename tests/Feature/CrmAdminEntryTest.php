<?php

namespace Tests\Feature;

use App\Support\Stealth;
use Tests\CrmTestCase;

/**
 * Account-menu "Admin panel" entry (partials/navigation + /fx/a.js, Stealth::adminEntry): rendered only for requests
 * that may see stealth features (valid fl_s cookie or an admin wallet session) while the CRM is enabled. Anonymous
 * visitors get byte-identical pages with no trace of the panel; a rendered entry is never edge-cached.
 */
class CrmAdminEntryTest extends CrmTestCase
{
    private const PAGE = '/dust';

    protected function setUp(): void
    {
        parent::setUp();
        config([
            'flovatar.dustSwap.enabled' => false,
            'terrakit.check_enabled' => false,
            'stealth.secret' => 'test-stealth-secret-0123456789abcdef-XYZ',
            'stealth.features' => ['passkey' => null, 'dust_market' => null, 'quests' => null, 'swap' => null, 'terrakit' => null],
        ]);
    }

    private function stealthCookie(): string
    {
        return Stealth::makeCookie('s', null, 60)->getValue();
    }

    private function withoutCookies(): static
    {
        $this->defaultCookies = [];
        $this->unencryptedCookies = [];

        return $this;
    }

    public function test_anonymous_page_has_no_entry_and_is_identical_with_the_panel_on_or_off(): void
    {
        $on = $this->get(self::PAGE)->assertOk();
        $html = $on->getContent();
        $this->assertStringNotContainsString('data-admin-entry', $html);
        $this->assertStringNotContainsString('Admin panel', $html);
        $this->assertStringNotContainsString('/fx/a.js', $html);
        $this->assertStringNotContainsString('/admin', $html);
        $this->assertStringNotContainsString(self::ADMIN, $html, 'no admin address in public HTML');
        $this->assertStringContainsString('s-maxage', (string) $on->headers->get('Cache-Control'));

        config(['crm.enabled' => false]);
        $this->assertSame($html, $this->get(self::PAGE)->assertOk()->getContent(), 'anonymous parity: panel on = off');

        $forged = $this->withUnencryptedCookie('fl_s', 'eyJrIjoicyJ9.bogus')->get(self::PAGE)->assertOk()->getContent();
        $this->assertStringNotContainsString('data-admin-entry', $forged);
    }

    public function test_stealth_cookie_shows_the_entry_and_its_script_privately(): void
    {
        $r = $this->withUnencryptedCookie('fl_s', $this->stealthCookie())->get(self::PAGE)->assertOk();
        $html = $r->getContent();
        $this->assertStringContainsString('<li data-admin-entry', $html);
        $this->assertStringContainsString('>Admin panel</a>', $html);
        $this->assertStringContainsString('<script src="/fx/a.js?id=', $html);
        $this->assertStringContainsString('no-store', (string) $r->headers->get('Cache-Control'), 'never edge-cached');
        $this->assertStringNotContainsString(self::ADMIN, $html, 'the entry never names admin addresses');
    }

    public function test_admin_wallet_session_shows_the_entry_other_wallets_do_not(): void
    {
        $html = $this->asAdmin()->get(self::PAGE)->assertOk()->getContent();
        $this->assertStringContainsString('data-admin-entry', $html);

        $this->app['auth']->forgetGuards();
        $this->withoutCookies();
        $html = $this->asWallet(self::OTHER)->get(self::PAGE)->assertOk()->getContent();
        $this->assertStringNotContainsString('data-admin-entry', $html);
        $this->assertStringNotContainsString('/fx/a.js', $html);
    }

    public function test_no_entry_when_the_panel_is_disabled_even_with_stealth(): void
    {
        config(['crm.enabled' => false]);
        $html = $this->withUnencryptedCookie('fl_s', $this->stealthCookie())->get(self::PAGE)->assertOk()->getContent();
        $this->assertStringNotContainsString('data-admin-entry', $html);
        $this->assertStringNotContainsString('/fx/a.js', $html);
    }

    public function test_entry_script_is_served_only_to_the_same_audience(): void
    {
        $dir = storage_path('app/fx');
        @mkdir($dir, 0775, true);
        $created = ! is_file($dir.'/a.js');
        if ($created) {
            file_put_contents($dir.'/a.js', '/* test bundle */');
        }
        try {
            $this->get('/fx/a.js')->assertNotFound();
            $this->get('/fx/a.css')->assertNotFound();
            $r = $this->withUnencryptedCookie('fl_s', $this->stealthCookie())->get('/fx/a.js');
            $r->assertOk();
            $this->assertStringContainsString('private', (string) $r->headers->get('Cache-Control'));
            $this->assertStringContainsString('no-store', (string) $r->headers->get('Cache-Control'));
            config(['crm.enabled' => false]);
            $this->withUnencryptedCookie('fl_s', $this->stealthCookie())->get('/fx/a.js')->assertNotFound();
            config(['crm.enabled' => true]);
            $this->withoutCookies();
            $this->asWallet(self::OTHER)->get('/fx/a.js')->assertNotFound();
            $this->assertFileDoesNotExist(public_path('fx/a.js'), 'bundles never live under public/');
        } finally {
            if ($created) {
                @unlink($dir.'/a.js');
            }
        }
    }

    public function test_static_builds_never_render_the_entry(): void
    {
        $this->assertFalse(Stealth::adminEntry(\Illuminate\Http\Request::create(self::PAGE)));
    }
}
