<?php

namespace Tests\Feature;

use App\Http\Controllers\HomeController;
use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Models\Flovatar;
use App\Support\Stealth;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * Site v2 homepage (SITE_V2_MODE, resources/views/home-v2.blade.php): off / anonymous stealth = the old homepage, on =
 * the stage with the configured Flovatars of the Week (config/site_v2.php), falling back to existing Flovatars when the
 * configured ids don't exist (testnet). Links to flagged features appear only while the feature is visible.
 */
class SiteV2HomeTest extends TestCase
{
    private const SECRET = 'test-stealth-secret-0123456789abcdef-XYZ';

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
            'flovatar.dustSwap.enabled' => false,
            'stealth.secret' => self::SECRET,
            'stealth.admin_addresses' => ['0x989eaeed9ce94cd2'],
            'stealth.features' => ['passkey' => null, 'swap' => null,
                'islands' => null, 'fub' => null, 'rewind' => null, 'site_v2' => null],
            'site_v2.fotw' => [3980, 629, 4927],
            'site_v2.community' => [1100, 629, 91],
            'site_v2.legends' => [],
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

    private function flovatars(array $rows): void
    {
        foreach ($rows as [$id, $name, $address]) {
            Flovatar::create(['flow_id' => $id, 'name' => $name, 'flow_address' => $address, 'svg' => '<g id="x"/>', 'flow_metadata' => ['mint' => $id]]);
        }
    }

    private function seedMainnetLike(): void
    {
        $this->flovatars([
            [91, null, '0x7bf0aaaaaaaaaaaa'], [629, 'C-3PFLO', '0x16aebbbbbbbbbbbb'], [1100, 'Flovatar #1100', '0x830ccccccccccccc'],
            [3980, 'Penny <b>Tar</b>', '0x5f66dddddddddddd'], [4927, '', '0xc8c7eeeeeeeeeeee'], [7, 'Not a pick', '0x1111111111111111'],
        ]);
    }

    private function v2(string $mode = 'on'): void
    {
        config(['stealth.features.site_v2' => $mode]);
    }

    /** The homepage block only (between the root and its data island): nav/footer copy is not this test's business. */
    private function block(string $html): string
    {
        $a = strpos($html, '<div class="hv" id="hv">');
        $b = strpos($html, 'id="hv-data"');
        $this->assertNotFalse($a, 'v2 homepage root');
        $this->assertNotFalse($b, 'v2 homepage data island');

        return substr($html, $a, $b - $a);
    }

    private function data(string $html): array
    {
        $this->assertSame(1, preg_match('#<script type="application/json" id="hv-data">(.*?)</script>#s', $html, $m));

        return json_decode($m[1], true, 512, JSON_THROW_ON_ERROR);
    }

    public function test_off_and_anonymous_stealth_keep_the_old_homepage(): void
    {
        $this->seedMainnetLike();
        foreach ([null, 'off', 'stealth'] as $mode) {
            config(['stealth.features.site_v2' => $mode]);
            $html = $this->get('/')->assertOk()->getContent();
            $this->assertStringContainsString('id="home-hero-box"', $html, 'old hero, mode '.var_export($mode, true));
            foreach (['hv-hero', 'hv-data', 'home-v2.js', 'site-v2'] as $needle) {
                $this->assertStringNotContainsString($needle, $html, "$needle with mode ".var_export($mode, true));
            }
        }
    }

    public function test_stealth_unlock_gets_the_v2_homepage_privately(): void
    {
        $this->seedMainnetLike();
        $this->v2('stealth');
        $res = $this->withUnencryptedCookie('fl_s', Stealth::makeCookie('s', null, 60)->getValue())->get('/')->assertOk();
        $this->assertStringContainsString('id="hv-hero"', $res->getContent());
        $this->assertStringNotContainsString('id="home-hero-box"', $res->getContent());
        $this->assertStringContainsString('no-store', (string) $res->headers->get('Cache-Control'));
    }

    public function test_on_renders_the_stage_with_the_configured_picks_in_order(): void
    {
        $this->seedMainnetLike();
        $this->v2();
        $html = $this->get('/')->assertOk()->getContent();
        $data = $this->data($html);

        // Flovatars of the Week first (config order), then the community picks; unknown ids skipped, then existing ones fill up
        $this->assertSame([3980, 629, 4927, 1100, 91, 7], array_column($data['items'], 'id'));
        $this->assertSame([true, true, true, false, false, false], array_column($data['items'], 'fotw'));
        $this->assertSame([0, 1, 2], $data['rail'], 'the line-up = the Flovatars of the Week');

        $first = $data['items'][0];
        $this->assertSame(['id', 'name', 'named', 'owner', 'fotw', 'legend', 'tag', 'svg', 'thumb'], array_keys($first), 'public fields only');
        $this->assertSame('Penny <b>Tar</b>', $first['name']);
        $this->assertSame('0x5f66…', $first['owner'], 'short owner address');
        $this->assertSame('/api/image/nobg/3980', $first['svg']);
        $this->assertSame('Flovatar #4927', $data['items'][2]['name'], 'empty name falls back');
        $this->assertFalse($data['items'][2]['named']);
        $this->assertFalse($data['items'][3]['named'], '"Flovatar #1100" is not a custom name');
        $this->assertStringNotContainsString('dddddddddddd', $html, 'no full owner address in the page');

        $block = $this->block($html);
        $this->assertStringContainsString('Penny &lt;b&gt;Tar&lt;/b&gt;', $block, 'names are escaped');
        $this->assertStringNotContainsString('<b>Tar</b>', $html);
        $this->assertSame(3, substr_count($block, 'class="hv-slot" type="button"'), 'one rail slot per line-up pick');
        $this->assertSame(6, preg_match_all('#class="hv-tile [^"]*" href="/flovatars/\d+" data-i="\d+"#', $block), 'every pick is on the wall');
        $this->assertStringContainsString('Your creativity powers the Megaverse. <b>Again.</b>', $block);
        $this->assertStringContainsString('A Dust <em>Odyssey</em>', $block, 'series title as approved');
        $this->assertStringContainsString('home-v2.js', $html);
        $this->assertStringContainsString('<noscript><img class="hv-fvstatic" src="/api/image/nobg/3980"', $block, 'first pick without JS');
    }

    public function test_series_release_line_comes_from_config_and_is_date_free_by_default(): void
    {
        $this->v2();
        $this->assertStringNotContainsString('16 Dec', file_get_contents(resource_path('views/partials/v2/home-series.blade.php')), 'no hard-coded premiere date');
        $html = $this->get('/')->assertOk()->getContent();
        $this->assertStringContainsString('<p class="hv-series__date"><small>A Dust Odyssey</small>Season 1</p>', $html);
        // the frame = the official trailer (Luca, 14 Dec 2026)
        $this->assertStringContainsString('href="https://youtu.be/t6_TK5gPuJU"', $html);
        $this->assertStringContainsString('src="/images/ado/trailer-poster.jpg"', $html);
        $this->assertStringContainsString('<b>Trailer</b>', $html);
        $this->assertDoesNotMatchRegularExpression('#hv-series__date.{0,80}(premiere|\d{1,2} Dec)#i', $html);

        config(['site_v2.series_kicker' => 'Episode 1 · Part 1', 'site_v2.series_headline' => 'Out <now>']);
        $html = $this->get('/')->assertOk()->getContent();
        $this->assertStringContainsString('<p class="hv-series__date"><small>Episode 1 · Part 1</small>Out &lt;now&gt;</p>', $html, 'escaped');

        config(['site_v2.series_kicker' => '', 'site_v2.series_headline' => 'Season 1']);
        $this->assertStringContainsString('<p class="hv-series__date">Season 1</p>', $this->get('/')->getContent(), 'no kicker');

        config(['site_v2.series_headline' => '']);
        $html = $this->get('/')->assertOk()->getContent();
        $this->assertStringNotContainsString('hv-series__date', $html, 'empty headline = no release line');
        $this->assertStringContainsString('A Dust <em>Odyssey</em>', $html, 'the block itself stays');
    }

    public function test_missing_ids_fall_back_to_existing_flovatars(): void
    {
        // testnet: none of the configured mainnet ids exist, only ids 1-10
        $rows = [];
        for ($i = 10; $i >= 1; $i--) {
            $rows[] = [$i, $i === 3 ? 'Tester' : null, '0x27407eda8e2bb47c'];
        }
        $this->flovatars($rows);
        config(['flovatar.blockedAddresses' => ['0x0c7deb7a0c9cb424']]);
        $this->flovatars([[11, 'Blocked owner', '0x0c7deb7a0c9cb424']]);
        $this->v2();

        $picks = HomeController::v2Picks();
        $this->assertSame(range(1, 10), array_column($picks, 'id'), 'existing Flovatars, lowest id first, blocked owners skipped');
        $this->assertSame([false], array_values(array_unique(array_column($picks, 'fotw'))), 'no false "of the Week" claim');
        $this->assertSame(range(0, 9), HomeController::v2Lineup($picks), 'the line-up falls back to the first picks');

        $html = $this->get('/')->assertOk()->getContent();
        $block = $this->block($html);
        $this->assertSame(10, substr_count($block, 'class="hv-slot" type="button"'));
        $this->assertStringContainsString('id="hv-billTag">Community pick<', $block);
        $this->assertStringContainsString('--hv-slots: 11', $block);
        $this->assertStringNotContainsString('hv-tile__star', $block);
    }

    public function test_discord_legends_lead_the_line_up_and_the_wall_with_their_discord_name(): void
    {
        // Luca, 14 Dec 2026: the most present Discord members while he was away, first on the stage and on the wall
        $this->flovatars([[3980, 'Lumen', '0x1111111111111111'], [629, null, '0x2222222222222222'], [4927, null, '0x3333333333333333'],
            [1100, null, '0x4444444444444444'], [91, null, '0x5555555555555555'], [481, 'Cavs', '0xd2fce0c215c73c39'], [5629, null, '0x55334d046a09f2c1']]);
        config(['site_v2.legends' => [481 => 'CAVSTHEBLOCKFAN2016', 5629 => 'throop', 777 => 'missing'], 'site_v2.fotw' => [3980, 629, 4927, 481]]);
        $this->v2();

        $picks = HomeController::v2Picks();
        $this->assertSame([481, 5629, 3980, 629, 4927, 1100, 91], array_slice(array_column($picks, 'id'), 0, 7), 'legends first (missing id skipped), then FOTW, then community');
        $this->assertSame(['@CAVSTHEBLOCKFAN2016', 'Discord legend', true], [$picks[0]['owner'], $picks[0]['tag'], $picks[0]['fotw']], 'a legend that was a FOTW keeps its star, tagged legend');
        $this->assertFalse($picks[1]['fotw']);
        $this->assertSame(['0x1111…', 'Flovatar of the Week', null], [$picks[2]['owner'], $picks[2]['tag'], $picks[2]['legend']]);
        $this->assertSame([0, 1, 2, 3, 4], HomeController::v2Lineup($picks), 'line-up = legends, then the Flovatars of the Week');

        $block = $this->block($this->get('/')->assertOk()->getContent());
        $this->assertStringContainsString('id="hv-billTag">Discord legend<', $block);
        $this->assertStringContainsString('<b id="hv-billOwner">@CAVSTHEBLOCKFAN2016</b>', $block);
        $this->assertSame(2, substr_count($block, 'class="hv-tile__legend"'));
    }

    public function test_legends_env_format(): void
    {
        putenv('SITE_V2_LEGENDS=481:CAVSTHEBLOCKFAN2016, 5629:throop,bad,0:x,12:');
        try {
            $cfg = require base_path('config/site_v2.php');
        } finally {
            putenv('SITE_V2_LEGENDS');
        }
        $this->assertSame([481 => 'CAVSTHEBLOCKFAN2016', 5629 => 'throop'], $cfg['legends']);
    }

    public function test_an_empty_database_still_renders(): void
    {
        $this->v2();
        $html = $this->get('/')->assertOk()->getContent();
        $this->assertSame(['items' => [], 'rail' => []], $this->data($html));
        $this->assertStringContainsString('id="hv-hero"', $html);
    }

    public function test_portal_section_replaces_the_feature_list_only_with_the_solana_pointers(): void
    {
        $this->seedMainnetLike();
        $this->v2();
        config(['stealth.features.swap' => 'on', 'stealth.features.islands' => 'on', 'stealth.features.fub' => 'on', 'stealth.features.rewind' => 'on',
            'solana_pointers.enabled' => false]);
        $block = $this->block($this->get('/')->assertOk()->getContent());
        // the old "What's live now" list is gone in every state (Luca, 7 Dec 2026)
        foreach (['What’s <em>live</em> now', 'No roadmap talk', 'hv-live', 'Sign up with', 'Bring your <em>wallet.</em>', 'aria-label="Open Pack Rewind"',
            'aria-label="Open Asteroid Islands"', 'href="/quests"', 'href="/terrakit/check"', '/get-started', 'dust-swap-section', 'hv-swap', 'href="#swap"'] as $needle) {
            $this->assertStringNotContainsString($needle, $block, "$needle (feature list removed)");
        }
        // pointers off (prod until the reveal): no Portal section, no Solana word, sections numbered from 01
        foreach (['hv-pstory', 'Visit the Portal', 'Solana', 'solana.flovatar.com'] as $needle) {
            $this->assertStringNotContainsString($needle, $block, "$needle while SOLANA_POINTERS is off");
        }
        $this->assertMatchesRegularExpression('#hv-sh__idx">01</span><p class="hv-sh__kicker">The Showroom#', $block);
        $this->assertMatchesRegularExpression('#hv-sh__idx">02</span><p class="hv-sh__kicker">The animated series#', $block);

        // pointers on: the Portal is section 01, hero CTA + section CTAs, no gap in the numbering
        config(['solana_pointers.enabled' => true, 'solana_pointers.url' => 'https://solana.example.test', 'solana_pointers.portal_url' => 'https://solana.example.test/portal']);
        $block = $this->block($this->get('/')->assertOk()->getContent());
        $this->assertStringContainsString('id="hv-pstory"', $block);
        $this->assertMatchesRegularExpression('#hv-sh__idx">01</span><p class="hv-sh__kicker">Contact restored</p>\s*<h2 class="hv-sh__title">The <em>Portal</em></h2>#', $block);
        $this->assertMatchesRegularExpression('#hv-sh__idx">02</span><p class="hv-sh__kicker">The Showroom#', $block);
        $this->assertMatchesRegularExpression('#hv-sh__idx">03</span><p class="hv-sh__kicker">The animated series#', $block);
        $this->assertSame(2, substr_count($block, 'href="https://solana.example.test/portal"'), 'hero CTA + the section\'s Visit the Portal');
        $this->assertStringContainsString('href="https://solana.example.test/" data-portal="test-run">Try the test run</a>', $block);
        $this->assertStringContainsString('data-portal="hero">The Portal</a>', $block);
        $this->assertStringNotContainsString('href="#hv-community">Explore</a>', $block, 'two hero buttons only (one row)');
        $this->assertStringContainsString('class="hv-pstory__ph v2-chain__porthole"', $block, 'the CSS porthole');

        // later: the Flow host's own /portal page (portal_page.mode) takes over the links through one helper
        \Illuminate\Support\Facades\Route::get('portal', fn () => 'p')->name('portal.page');
        app('router')->getRoutes()->refreshNameLookups();
        config(['portal_page.mode' => 'tease']);
        $this->assertSame(url('/portal'), \App\Support\SolanaPointers::portalHref());
        config(['portal_page.mode' => 'off']);
        $this->assertSame('https://solana.example.test/portal', \App\Support\SolanaPointers::portalHref());
    }

    public function test_portal_story_names_the_fub_only_from_its_reveal_time(): void
    {
        $this->seedMainnetLike();
        $this->v2();
        config(['solana_pointers.enabled' => true, 'portal_page.mode' => 'announced',
            'portal_page.reveals' => ['fub' => '2026-12-18T17:00:00Z', 'desiglicious' => '2026-12-20T17:00:00Z']]);
        $lede = fn () => preg_match('#<p class="hv-pstory__lede">(.*?)</p>#s', $this->get('/')->assertOk()->getContent(), $m) ? $m[1] : '';

        $this->travelTo(\Carbon\CarbonImmutable::parse('2026-12-18T16:59:59Z'));
        $this->assertStringEndsWith('The Asteroid Islands are built there.', $lede());
        $this->assertStringNotContainsString('FUB', $lede());
        $this->travelTo(\Carbon\CarbonImmutable::parse('2026-12-18T17:00:00Z'));
        $this->assertStringEndsWith('The Asteroid Islands and the FUB are built there.', $lede());

        // reveal unset = never named while announced; page off (pointers only) = the full line as before
        config(['portal_page.reveals' => []]);
        $this->assertStringNotContainsString('FUB', $lede());
        config(['portal_page.mode' => 'off']);
        $this->assertStringEndsWith('The Asteroid Islands and the FUB are built there.', $lede());
        $this->travelBack();
    }

    public function test_copy_uses_the_brand_spelling_and_names_no_retired_partner(): void
    {
        $this->seedMainnetLike();
        $this->v2();
        config(['solana_pointers.enabled' => true]);
        $block = $this->block($this->get('/')->assertOk()->getContent());
        $text = html_entity_decode(strip_tags(preg_replace('#<(script|style)\b.*?</\1>#s', '', $block)));
        $this->assertStringContainsString('Your Flovatars, Flobits and TerraKits can follow', $text);
        $this->assertDoesNotMatchRegularExpression('/\bDUST\b|ÐUST/u', $text, 'ĐUST with U+0110 in prose');
        $this->assertDoesNotMatchRegularExpression('/moonpay|blocto/i', $block);
        $this->assertDoesNotMatchRegularExpression('/leaving|evacuat|last chance|shut ?down|\$\d|\d+ SOL\b/i', $text, 'Portal copy guardrails');
        $this->assertStringNotContainsString('Placeholder', $block);
    }

    public function test_the_shipped_script_keeps_qa_hooks_behind_the_qa_flag(): void
    {
        $src = file_get_contents(resource_path('js/home-v2/index.js'));
        $this->assertStringContainsString("const QA = qsAll.get('qa') === '1';", $src);
        $this->assertStringContainsString('if (QA) window.__stage = {', $src);
        $this->assertSame(1, substr_count($src, 'window.__stage ='), 'the hook object is defined once, behind QA');
        $this->assertDoesNotMatchRegularExpression('/(?<![\w\'"\]])console\./', $src.file_get_contents(resource_path('js/home-v2/engine.js')), 'no bare console.* (keeps the polyfill out of the bundle)');
        $this->assertStringContainsString('AUTOPLAY_MS = 3000', $src, 'dwell approved by the owner');
        $this->assertStringContainsString("for (const z of [\$('#hv-arena'), \$('#hv-lineup')]) {", $src, 'hover pauses on stage + line-up only (not the bill)');
    }
}
