<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Models\PasskeyAccount;
use App\Models\PasskeyCredential;
use App\Models\QuestChallenge;
use App\Models\QuestClaim;
use App\Models\User;
use App\Services\Headless\StaticSiteBuilder;
use App\Support\PasskeyLogin;
use App\Support\Stealth;
use App\Support\Takeover;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * Takeover layer / avatar overlay tool / hidden code page (App\Support\Takeover, docs/TAKEOVER.md) + the "code" ĐUST quest.
 * Off = byte-identical pages and no routes; stealth = only the stealth gate sees it; on = public, but the runtime config
 * only ever exposes the phase that has started; the hidden page exists only for the right code.
 */
class TakeoverTest extends TestCase
{
    private const SECRET = 'test-stealth-secret-0123456789abcdef-XYZ';

    private const CODE = 'Abc123-Def456-Ghi7';

    private string $dir;

    protected function setUp(): void
    {
        parent::setUp();
        $this->dir = sys_get_temp_dir().'/takeover-test-'.uniqid();
        @mkdir($this->dir.'/assets', 0775, true);
        config([
            'database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array', 'cache.default' => 'array', 'headless.enabled' => false,
            'services.flow.network' => 'testnet',
            'stealth.secret' => self::SECRET, 'stealth.admin_addresses' => ['0x989eaeed9ce94cd2'],
            'stealth.features' => ['passkey' => null, 'dust_market' => null, 'quests' => null, 'swap' => null, 'terrakit' => null, 'takeover' => null, 'pfp' => null, 'puzzle' => null],
            'flovatar.dustSwap.enabled' => false, 'terrakit.check_enabled' => false,
            'takeover.config_path' => $this->dir.'/config.json', 'takeover.assets_dir' => $this->dir.'/assets',
            'takeover.tool_path' => 'tooltest', 'takeover.puzzle_code' => self::CODE, 'takeover.puzzle_quest' => 'code_reward',
        ]);
        DB::purge();
        Takeover::flushMemo();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        file_put_contents($this->dir.'/config.json', json_encode([
            'until' => '2030-01-10T00:00:00Z',
            'glyph' => 'glyph.svg',
            'signature' => 'SIGNATURE-LINE',
            'labels' => ['next' => 'NEXT-LABEL', 'dismiss' => 'Hide'],
            'glitch' => ['min' => 20, 'max' => 40, 'intensity' => 0.5],
            'assets' => [
                'glyph.svg' => ['for' => ['takeover', 'puzzle']],
                'overlay.svg' => ['for' => ['pfp'], 'from' => '2030-01-05T17:00:00Z'],
            ],
            'phases' => [
                ['id' => 'p1', 'from' => '2030-01-01T17:00:00Z', 'style' => 'glitch', 'title' => 'FIRST-TITLE', 'text' => ['FIRST-TEXT'], 'next' => ['at' => '2030-01-03T17:00:00Z', 'label' => 'TWO']],
                ['id' => 'p2', 'from' => '2030-01-03T17:00:00Z', 'style' => 'glitch', 'title' => 'SECOND-TITLE', 'text' => 'SECOND-TEXT', 'link' => ['url' => 'javascript:alert(1)', 'label' => 'x']],
                ['id' => 'p3', 'from' => '2030-01-05T17:00:00Z', 'style' => 'liberated', 'title' => 'THIRD-TITLE', 'text' => 'THIRD-TEXT', 'link' => ['url' => '/tooltest', 'label' => 'Try it']],
            ],
            'tool' => ['overlay' => 'overlay.svg', 'tag' => 'example.com/tooltest', 'title' => 'TOOL-TITLE'],
            'puzzle' => ['title' => 'PUZZLE-TITLE', 'message' => ['PUZZLE-LINE']],
        ]));
        file_put_contents($this->dir.'/assets/glyph.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>');
        file_put_contents($this->dir.'/assets/overlay.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3000 3000"><rect width="10" height="10"/></svg>');
        file_put_contents($this->dir.'/assets/secret.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>');
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        foreach (['config.json', 'assets/glyph.svg', 'assets/overlay.svg', 'assets/secret.svg'] as $f) {
            @unlink($this->dir.'/'.$f);
        }
        @rmdir($this->dir.'/assets');
        @rmdir($this->dir);
        parent::tearDown();
    }

    private function mode(string $feature, ?string $mode): void
    {
        config(["stealth.features.$feature" => $mode]);
    }

    /** Routes are registered at boot from config: register them like routes/web.php + routes/api.php would. */
    private function routes(): void
    {
        Route::middleware('web')->group(base_path('routes/takeover.php'));
        Route::prefix('api/v2/takeover')->middleware('api')->withoutMiddleware('throttle:api')->group(function () {
            Route::get('/', [\App\Http\Controllers\TakeoverController::class, 'config']);
            Route::get('asset/{file}', [\App\Http\Controllers\TakeoverController::class, 'asset'])->where('file', Takeover::ASSET_RE);
        });
        app('router')->getRoutes()->refreshNameLookups();
    }

    private function cookie(): string
    {
        return Stealth::makeCookie('s', null, 60)->getValue();
    }

    private function assertPrivate($response): void
    {
        $cc = (string) $response->headers->get('Cache-Control');
        $this->assertStringContainsString('private', $cc);
        $this->assertStringContainsString('no-store', $cc);
        $this->assertStringNotContainsString('public', $cc);
    }

    private function withoutCookies(): static
    {
        $this->defaultCookies = [];
        $this->unencryptedCookies = [];

        return $this;
    }

    // ------------------------------------------------------------------ off / stealth parity

    public function test_off_means_nothing_byte_identical_pages_no_routes_no_static_objects(): void
    {
        $before = $this->get('/dust')->assertOk()->getContent();
        $this->assertFalse(Takeover::active());
        $this->get('/api/v2/takeover')->assertNotFound();
        $this->get('/tooltest')->assertNotFound();
        $this->get('/tooltest/'.self::CODE)->assertNotFound();
        $this->get('/fx/k.js')->assertNotFound();
        $this->get('/fx/j.js')->assertNotFound();
        foreach (['window.TAKEOVER', '/fx/k.js', 'data-takeover', self::CODE] as $needle) {
            $this->assertStringNotContainsString($needle, $before);
        }
        $shells = array_keys(StaticSiteBuilder::shells());
        $this->assertNotContains('/tooltest', $shells);
        $this->assertNotContains('/tooltest/'.self::CODE, $shells);

        // stealth: anonymous visitors (and static builds) get exactly the off output
        foreach (['takeover', 'pfp', 'puzzle'] as $f) {
            $this->mode($f, 'stealth');
        }
        $this->routes();
        $anon = $this->get('/dust')->assertOk();
        $this->assertSame($before, $anon->getContent(), 'stealth = byte-identical to off for anonymous visitors');
        $api = $this->get('/api/v2/takeover');
        $api->assertNotFound();
        $this->assertStringContainsString('no-store', (string) $api->headers->get('Cache-Control'), 'a 404 is never edge-cached');
        $this->get('/tooltest')->assertNotFound();
        $this->get('/tooltest/'.self::CODE)->assertNotFound();
        $this->assertSame([], array_values(array_filter(array_keys(StaticSiteBuilder::shells()), fn ($p) => str_starts_with($p, '/tooltest'))), 'static builds never see stealth pages');
    }

    public function test_stealth_gate_sees_overlay_and_answers_are_private(): void
    {
        Carbon::setTestNow('2030-01-02T12:00:00Z');
        $this->mode('takeover', 'stealth');
        $this->routes();
        $html = $this->withUnencryptedCookie('fl_s', $this->cookie())->get('/dust')->assertOk();
        $this->assertStringContainsString('window.TAKEOVER', $html->getContent());
        $this->assertStringContainsString('/fx/k.js', $html->getContent());
        $this->assertStringContainsString('no-store', (string) $html->headers->get('Cache-Control'));
        $this->flushHeaders();
        $api = $this->withCredentials()->withUnencryptedCookie('fl_s', $this->cookie())->getJson('/api/v2/takeover')->assertOk();
        $this->assertPrivate($api);
        $this->assertSame('FIRST-TITLE', $api->json('overlay.title'));
        $this->assertArrayNotHasKey('tool', $api->json(), 'tool section only while PFP_TOOL_MODE is visible');
    }

    // ------------------------------------------------------------------ runtime config

    public function test_on_config_exposes_only_the_started_phase_never_future_texts(): void
    {
        $this->mode('takeover', 'on');
        $this->routes();

        Carbon::setTestNow('2030-01-01T16:59:59Z');
        $r = $this->getJson('/api/v2/takeover')->assertOk();
        $this->assertFalse($r->json('overlay.active'));
        $this->assertStringContainsString('public', (string) $r->headers->get('Cache-Control'));
        $this->assertStringContainsString('s-maxage=60', (string) $r->headers->get('Cache-Control'));
        foreach (['FIRST', 'SECOND', 'THIRD', '2030-01-03', 'SIGNATURE'] as $n) {
            $this->assertStringNotContainsString($n, $r->getContent(), "nothing before the first phase ($n)");
        }

        Carbon::setTestNow('2030-01-01T17:00:00Z');
        $r = $this->getJson('/api/v2/takeover')->assertOk();
        $this->assertTrue($r->json('overlay.active'));
        $this->assertSame('p1', $r->json('overlay.id'));
        $this->assertSame(['FIRST-TEXT'], $r->json('overlay.lines'));
        $this->assertSame(['at' => '2030-01-03T17:00:00Z', 'label' => 'TWO'], $r->json('overlay.next'));
        $this->assertSame(['min' => 20, 'max' => 40, 'intensity' => 0.5], $r->json('overlay.glitch'));
        $this->assertStringStartsWith('/api/v2/takeover/asset/glyph.svg?v=', $r->json('overlay.glyph'));
        $this->assertStringNotContainsString('SECOND', $r->getContent());
        $this->assertStringNotContainsString('THIRD', $r->getContent());

        // ?at= preview is for stealth testers only
        $r = $this->getJson('/api/v2/takeover?at=2030-01-05T18:00:00Z')->assertOk();
        $this->assertSame('p1', $r->json('overlay.id'));
        $this->flushHeaders();
        $p = $this->withCredentials()->withUnencryptedCookie('fl_s', $this->cookie())->getJson('/api/v2/takeover?at=2030-01-05T18:00:00Z')->assertOk();
        $this->assertSame('p3', $p->json('overlay.id'));
        $this->assertPrivate($p);

        Carbon::setTestNow('2030-01-04T00:00:00Z');
        $r = $this->withoutCookies()->getJson('/api/v2/takeover')->assertOk();
        $this->assertSame('p2', $r->json('overlay.id'));
        $this->assertSame(['SECOND-TEXT'], $r->json('overlay.lines'));
        $this->assertNull($r->json('overlay.next'));
        $this->assertNull($r->json('overlay.link'), 'javascript: links are dropped');

        Carbon::setTestNow('2030-01-06T00:00:00Z');
        $r = $this->getJson('/api/v2/takeover')->assertOk();
        $this->assertSame('liberated', $r->json('overlay.style'));
        $this->assertSame(['url' => '/tooltest', 'label' => 'Try it'], $r->json('overlay.link'));

        Carbon::setTestNow('2030-01-10T00:00:00Z');
        $this->assertFalse($this->getJson('/api/v2/takeover')->assertOk()->json('overlay.active'), 'until ends the layer');

        // a broken file = inactive, never an error page
        file_put_contents($this->dir.'/config.json', '{broken');
        Takeover::flushMemo();
        $this->assertFalse($this->getJson('/api/v2/takeover')->assertOk()->json('overlay.active'));
    }

    public function test_assets_only_when_declared_published_and_visible(): void
    {
        Carbon::setTestNow('2030-01-02T00:00:00Z');
        $this->mode('takeover', 'on');
        $this->routes();
        $g = $this->get('/api/v2/takeover/asset/glyph.svg')->assertOk();
        $this->assertSame('image/svg+xml', $g->headers->get('Content-Type'));
        $this->assertStringContainsString('sandbox', (string) $g->headers->get('Content-Security-Policy'));
        $this->assertStringContainsString('public', (string) $g->headers->get('Cache-Control'));
        $this->get('/api/v2/takeover/asset/secret.svg')->assertNotFound(); // on disk but not declared
        $this->get('/api/v2/takeover/asset/overlay.svg')->assertNotFound(); // pfp not visible
        $this->get('/api/v2/takeover/asset/..%2Fconfig.json')->assertNotFound();
        $this->mode('pfp', 'on');
        $this->get('/api/v2/takeover/asset/overlay.svg')->assertNotFound(); // declared from a later date
        $this->flushHeaders();
        $pre = $this->withUnencryptedCookie('fl_s', $this->cookie())->get('/api/v2/takeover/asset/overlay.svg')->assertOk();
        $this->assertPrivate($pre); // stealth tester preview of a later asset: never edge-cached
        Carbon::setTestNow('2030-01-05T17:00:00Z');
        $pub = $this->withoutCookies()->get('/api/v2/takeover/asset/overlay.svg')->assertOk();
        $this->assertStringContainsString('public', (string) $pub->headers->get('Cache-Control'));
    }

    // ------------------------------------------------------------------ tool page + hidden page

    public function test_tool_page_and_static_shell_follow_the_mode(): void
    {
        $this->mode('pfp', 'on');
        $this->routes();
        $html = $this->get('/tooltest')->assertOk()->getContent();
        $this->assertStringContainsString('data-pfp-tool', $html);
        $this->assertStringContainsString('/fx/j.js', $html);
        $this->assertStringNotContainsString('TOOL-TITLE', $html, 'texts come from the runtime config, not the HTML');
        $this->assertArrayHasKey('/tooltest', StaticSiteBuilder::shells());
        $this->assertSame('tooltest/index.html', StaticSiteBuilder::shells()['/tooltest'][1]);
        Carbon::setTestNow('2030-01-06T00:00:00Z');
        $cfg = $this->getJson('/api/v2/takeover')->assertOk()->json('tool');
        $this->assertSame('example.com/tooltest', $cfg['tag']);
        $this->assertStringStartsWith('/api/v2/takeover/asset/overlay.svg', $cfg['overlay']);
        $this->assertFalse($cfg['placeholder']);
        $this->mode('pfp', 'off');
        $this->assertArrayNotHasKey('/tooltest', StaticSiteBuilder::shells());
    }

    public function test_hidden_page_only_with_the_right_code_and_never_in_the_sitemap(): void
    {
        $this->mode('puzzle', 'on');
        $this->routes();
        $this->get('/tooltest/WRONG-CODE-123')->assertNotFound();
        $this->get('/tooltest/'.strtolower(self::CODE))->assertRedirect('/tooltest/'.self::CODE); // one canonical URL
        $html = $this->get('/tooltest/'.self::CODE)->assertOk()->getContent();
        $this->assertStringContainsString('PUZZLE-TITLE', $html);
        $this->assertStringContainsString('PUZZLE-LINE', $html);
        $this->assertArrayHasKey('/tooltest/'.self::CODE, StaticSiteBuilder::shells());
        $this->assertStringNotContainsString(self::CODE, $this->get('/dust')->getContent(), 'the code is on no other page');

        $out = sys_get_temp_dir().'/takeover-build-'.uniqid();
        $b = new StaticSiteBuilder($out);
        $b->buildShells(['takeover-puzzle']);
        $this->assertFileExists($out.'/testnet/site/tooltest/'.self::CODE.'/index.html');
        $this->mode('puzzle', 'off');
        $b->buildShells(['takeover-puzzle']);
        $this->assertFileDoesNotExist($out.'/testnet/site/tooltest/'.self::CODE.'/index.html', 'switching off removes the page object');
        $this->mode('puzzle', 'on');
        config(['takeover.puzzle_code' => 'short']);
        $this->assertNull(Takeover::puzzleCode(), 'too short = no page');
        $this->assertFalse(Takeover::puzzleEnabled());
        @array_map('unlink', glob($out.'/testnet/site/*/*/index.html') ?: []);
    }

    // ------------------------------------------------------------------ code quest

    private function questSetup(): void
    {
        config([
            'passkey.enabled' => true, 'passkey.login_enabled' => true, 'quests.enabled' => true,
            'services.flow.rest' => 'https://rest-testnet.onflow.org', 'services.flow.address' => '0x2c6a4c4342aeca55', 'services.flow.storefrontaddress' => '0x2d55b98eb200daef',
            'quests.payout.secret' => 'test-secret-0123456789abcdef0123456789abcdef', 'quests.payout.rewards_address' => '0x8cd1024bebb10e25',
            'quests.admin_addresses' => ['0xc327c7079fd1b4a3'],
        ]);
        foreach (['2026_11_25_100001_create_passkey_poc_tables.php', '2026_11_25_300001_passkey_hardening.php', '2026_11_25_500001_create_dust_quests_tables.php', '2026_11_29_200001_add_code_quests_to_quest_challenges.php'] as $m) {
            (require database_path('migrations/'.$m))->up();
        }
        Schema::create('users', function (Blueprint $t) {
            $t->id();
            $t->string('name')->nullable();
            $t->string('email')->unique();
            $t->string('password')->nullable();
            $t->string('auth_type', 16)->nullable();
            $t->rememberToken();
            $t->timestamps();
        });
        Route::middleware('web')->group(base_path('routes/quests.php'));
        app('router')->getRoutes()->refreshNameLookups();
        Cache::flush();
    }

    private function passkeyAccount(int $n): PasskeyAccount
    {
        $a = PasskeyAccount::create(['address' => '0x'.str_pad(dechex(0xdef000 + $n), 16, '0', STR_PAD_LEFT), 'email' => "c{$n}@example.com", 'status' => 'active', 'email_verified_at' => now()]);
        PasskeyCredential::create(['passkey_account_id' => $a->id, 'credential_id' => 'cc'.$n, 'public_key' => str_repeat('a', 128), 'key_index' => 0, 'user_handle' => 'h', 'status' => 'active']);

        return $a;
    }

    private function as(PasskeyAccount $a): self
    {
        $user = User::firstOrCreate(['email' => $a->address], ['name' => $a->address, 'password' => 'x', 'auth_type' => 'passkey']);

        return $this->actingAs($user)->withSession([PasskeyLogin::SESSION_ACCOUNT => $a->id, PasskeyLogin::SESSION_CREDENTIAL => PasskeyCredential::where('passkey_account_id', $a->id)->value('id')]);
    }

    public function test_code_quest_created_in_admin_hidden_once_per_account_hash_only(): void
    {
        $this->questSetup();
        $admin = User::create(['email' => '0xc327c7079fd1b4a3', 'name' => 'a', 'password' => 'x']);
        $this->actingAs($admin)->postJson('/quests/admin/challenges', ['key' => 'code_reward', 'title' => 'Code', 'amount' => 500, 'verify' => 'code', 'code' => 'short'])->assertStatus(422);
        $this->actingAs($admin)->postJson('/quests/admin/challenges', ['key' => 'code_reward', 'title' => 'Code', 'amount' => 500, 'verify' => 'code', 'code' => self::CODE, 'max_claims_total' => 2])->assertOk();
        $this->actingAs($admin)->postJson('/quests/admin/challenges', ['key' => 'code_reward', 'title' => 'Dup', 'amount' => 1, 'verify' => 'code', 'code' => self::CODE])->assertStatus(422);
        $c = QuestChallenge::where('key', 'code_reward')->firstOrFail();
        $this->assertTrue($c->hidden);
        $this->assertSame(QuestChallenge::codeHash(self::CODE), $c->secret_hash);
        $this->assertStringNotContainsString(self::CODE, json_encode(DB::table('quest_challenges')->get()), 'the code itself is never stored');
        $data = $this->actingAs($admin)->getJson('/quests/admin/data')->assertOk()->json('challenges');
        $row = collect($data)->firstWhere('key', 'code_reward');
        $this->assertTrue($row['has_code']);
        $this->assertArrayNotHasKey('secret_hash', $row);

        $a = $this->passkeyAccount(1);
        $state = $this->as($a)->getJson('/quests/state')->assertOk()->json();
        $this->assertNull(collect($state['challenges'])->firstWhere('key', 'code_reward'), 'hidden until claimed');
        $this->as($a)->postJson('/quests/code_reward/claim', ['code' => 'nope-nope-nope'])->assertStatus(422);
        $this->as($a)->postJson('/quests/code_reward/claim', [])->assertStatus(422);
        $ok = $this->as($a)->postJson('/quests/code_reward/claim', ['code' => ' abc123 def456 ghi7 '])->assertOk(); // case/separators ignored
        $this->assertSame('verified', $ok->json('status'));
        $this->assertEquals(500, $ok->json('amount'));
        $this->assertNotNull(collect($ok->json('state.challenges'))->firstWhere('key', 'code_reward'), 'listed once claimed');
        $this->as($a)->postJson('/quests/code_reward/claim', ['code' => self::CODE])->assertStatus(409);

        // wallet sessions can't claim; max_claims_total holds
        $wallet = User::create(['email' => '0x1111111111111111', 'name' => 'w', 'password' => 'x']);
        $this->actingAs($wallet)->postJson('/quests/code_reward/claim', ['code' => self::CODE])->assertStatus(401);
        $this->as($this->passkeyAccount(2))->postJson('/quests/code_reward/claim', ['code' => self::CODE])->assertOk();
        $this->as($this->passkeyAccount(3))->postJson('/quests/code_reward/claim', ['code' => self::CODE])->assertStatus(409);
        $this->assertSame(2, QuestClaim::where('challenge_key', 'code_reward')->count());

        // admin can rotate the code / unhide
        $this->actingAs($admin)->postJson('/quests/admin/challenges/'.$c->id, ['code' => 'another-code-999', 'hidden' => false])->assertOk();
        $c->refresh();
        $this->assertSame(QuestChallenge::codeHash('another-code-999'), $c->secret_hash);
        $this->assertFalse($c->hidden);
    }

    public function test_cli_code_quest_stores_only_the_hash(): void
    {
        $this->questSetup();
        config(['takeover.puzzle_code' => 'cli-code-12345678']);
        $this->artisan('quests:create-code', ['key' => 'code_cli', '--title' => 'T', '--amount' => 250, '--code-from-config' => true])
            ->doesntExpectOutputToContain('cli-code-12345678')->assertExitCode(0);
        $c = \App\Models\QuestChallenge::where('key', 'code_cli')->firstOrFail();
        $this->assertSame('code', $c->verify_type);
        $this->assertTrue((bool) $c->hidden);
        $this->assertSame(\App\Models\QuestChallenge::codeHash('CLI-CODE-12345678'), $c->secret_hash);
        $this->artisan('quests:create-code', ['key' => 'code_cli', '--code-from-config' => true])->assertExitCode(1);
        $this->artisan('quests:create-code', ['key' => 'Bad Key', '--code-from-config' => true])->assertExitCode(1);
    }
}
