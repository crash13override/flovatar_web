<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Services\Headless\StaticSiteBuilder;
use App\Support\PublicCache;
use App\Support\UpgraderPool;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * Flobit Upgrader page (/upgrader) + its data endpoint GET /api/v2/upgrader/pool (App\Support\UpgraderPool): on-chain
 * pool ids per series|rarity mapped to designs through the indexer DB, legendary first, fail closed on chain errors,
 * proof command (flovatar:upgrader-pool --verify) and the links to the page.
 */
class UpgraderPageTest extends TestCase
{
    private const ADDR = '0x2c6a4c4342aeca55';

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
            'services.flow.rest' => 'https://rest-testnet.onflow.org',
            'flovatar.contractAddress' => self::ADDR,
            'flovatar.dustSwap.enabled' => false,
            'stealth.features.site_v2' => 'on',
            'solana_site.hosts' => [],
        ]);
        DB::purge();
        Cache::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        Schema::create('flovatar_templates', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->string('category')->nullable();
            $t->string('color')->nullable();
            $t->string('series')->nullable();
            $t->string('rarity')->nullable();
            $t->longText('svg')->nullable();
            $t->integer('max_mintable')->nullable();
            $t->integer('burned')->default(0);
            $t->integer('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        Schema::create('flovatar_components', function (Blueprint $t) {
            $t->increments('id');
            $t->unsignedBigInteger('flovatar_template_id')->nullable();
            $t->integer('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->boolean('destroyed')->default(0);
            $t->boolean('packed')->default(0);
            $t->timestamps();
        });
        // templates: legendary 900 hat / 901 background, epic 800 hat, rare 700 accessory; inputs 600 epic hat (also an
        // output), 500 rare eyeglasses, 400 common hat; a body template (not a Flobit layer) 300
        foreach ([[900, 'Crown', 'hat', 'legendary'], [901, 'Nebula', 'background', 'legendary'], [800, 'Cap', 'hat', 'epic'],
            [700, 'Pin', 'accessory', 'rare'], [600, 'Beanie', 'hat', 'epic'], [500, 'Specs', 'eyeglasses', 'rare'],
            [400, 'Bucket', 'hat', 'common'], [300, 'Body', 'body', 'common']] as [$fid, $name, $cat, $rar]) {
            DB::table('flovatar_templates')->insert(['id' => $fid, 'flow_id' => $fid, 'name' => $name, 'category' => $cat, 'rarity' => $rar, 'series' => '1']);
        }
        $ids = ['1001' => 900, '1002' => 900, '1003' => 901, '2001' => 800, '2002' => 600, '2003' => 600, '2004' => 600, '3001' => 700];
        foreach ($ids as $id => $tpl) {
            DB::table('flovatar_components')->insert(['flow_id' => (int) $id, 'flovatar_template_id' => $tpl]);
        }
    }

    // ---------------------------------------------------------------- JSON-Cadence fixtures

    private static function cdc($v, ?string $type = null): array
    {
        if ($type === 'UInt64' || $type === 'Int' || $type === 'UInt32') {
            return ['type' => $type, 'value' => (string) $v];
        }
        if (is_bool($v)) {
            return ['type' => 'Bool', 'value' => $v];
        }
        if (is_float($v)) {
            return ['type' => 'UFix64', 'value' => number_format($v, 8, '.', '')];
        }
        if (is_int($v)) {
            return ['type' => 'Int', 'value' => (string) $v];
        }
        if (is_string($v)) {
            return ['type' => 'String', 'value' => $v];
        }

        return ['type' => 'Unknown', 'value' => null];
    }

    private static function bucket(int $series, string $rarity, int $available, array $cats, array $ids): array
    {
        $catKv = [];
        foreach ($cats as $k => $n) {
            $catKv[] = ['key' => self::cdc($k), 'value' => self::cdc($n, 'Int')];
        }

        return ['type' => 'Dictionary', 'value' => [
            ['key' => self::cdc('series'), 'value' => self::cdc($series, 'UInt32')],
            ['key' => self::cdc('rarity'), 'value' => self::cdc($rarity)],
            ['key' => self::cdc('available'), 'value' => self::cdc($available, 'Int')],
            ['key' => self::cdc('categories'), 'value' => ['type' => 'Dictionary', 'value' => $catKv]],
            ['key' => self::cdc('ids'), 'value' => ['type' => 'Array', 'value' => array_map(fn ($i) => self::cdc($i, 'UInt64'), $ids)]],
        ]];
    }

    /** The default pool: legendary 3 (1 reserved by a pending upgrade), epic 4 + 1 unknown id, rare 1. */
    private static function chain(bool $enabled = true, int $height = 1000, ?array $buckets = null): array
    {
        $buckets ??= [
            self::bucket(1, 'rare', 1, ['all' => 1, 'accessory' => 1], [3001]),
            self::bucket(1, 'epic', 5, ['all' => 5, 'hat' => 5], [2001, 2002, 2003, 2004, 2999]),
            self::bucket(1, 'legendary', 2, ['all' => 3, 'hat' => 2, 'background' => 1, 'accessory' => 0], [1001, 1002, 1003]),
        ];

        return ['type' => 'Dictionary', 'value' => [
            ['key' => self::cdc('enabled'), 'value' => self::cdc($enabled)],
            ['key' => self::cdc('price'), 'value' => self::cdc(20.0)],
            ['key' => self::cdc('maxPending'), 'value' => self::cdc(3, 'Int')],
            ['key' => self::cdc('pending'), 'value' => self::cdc(1, 'UInt64')],
            ['key' => self::cdc('height'), 'value' => self::cdc($height, 'UInt64')],
            ['key' => self::cdc('buckets'), 'value' => ['type' => 'Array', 'value' => $buckets]],
        ]];
    }

    private function fakeChain(array ...$responses): void
    {
        $seq = Http::sequence();
        foreach ($responses as $r) {
            $seq = $seq->push('"'.base64_encode(json_encode($r)).'"', 200);
        }
        Http::fake(['*/v1/scripts*' => $seq]);
    }

    // ---------------------------------------------------------------- data endpoint

    public function test_pool_endpoint_maps_chain_ids_to_designs_legendary_first(): void
    {
        $this->fakeChain(self::chain());
        $res = $this->getJson('/api/v2/upgrader/pool')->assertOk();
        $this->assertStringContainsString('s-maxage=60', (string) $res->headers->get('Cache-Control'));
        $this->assertStringContainsString('public', (string) $res->headers->get('Cache-Control'));
        $j = $res->json();

        $this->assertTrue($j['enabled']);
        $this->assertSame(['legendary', 'epic', 'rare'], array_column($j['rarities'], 'rarity'));
        $this->assertSame(['epic', 'rare', 'common'], array_column($j['rarities'], 'input'));
        [$leg, $epic, $rare] = $j['rarities'];
        // available = pool minus pending reservations (contract getAvailable); designs = what is physically in the pool
        $this->assertSame(2, $leg['available']);
        $this->assertSame(3, $leg['inPool']);
        $this->assertSame([['templateId' => 900, 'name' => 'Crown', 'category' => 'hat', 'series' => 1, 'count' => 2],
            ['templateId' => 901, 'name' => 'Nebula', 'category' => 'background', 'series' => 1, 'count' => 1]], $leg['designs']);
        $this->assertSame(['accessory' => 0, 'background' => 1, 'eyeglasses' => 0, 'hat' => 2], $leg['categories']);
        $this->assertSame(['available' => 2, 'inPool' => 3, 'categories' => ['hat' => 2, 'background' => 1, 'accessory' => 0]], $leg['series']['1']);
        // most copies first, then name; the id the DB doesn't know counts as unknown (still in the on-chain totals)
        $this->assertSame([[600, 3], [800, 1]], array_map(fn ($d) => [$d['templateId'], $d['count']], $epic['designs']));
        $this->assertSame(1, $epic['unknown']);
        $this->assertSame(5, $epic['available']);
        $this->assertSame(1, $rare['available']);
        // series of every Flobit-layer template that can be an INPUT (common/rare/epic), not outputs-only or body parts
        $this->assertSame(['400' => 1, '500' => 1, '600' => 1, '700' => 1, '800' => 1], $j['inputTemplates']);
        $this->assertSame(1000, $j['height']);

        Http::assertSent(function ($req) {
            $code = base64_decode($req->data()['script'] ?? '');

            return str_contains($code, 'import FlovatarComponentUpgrader from '.self::ADDR)
                && str_contains($code, 'getAuthAccount<auth(BorrowValue) &Account>('.self::ADDR.')')
                && ! str_contains($code, '0xFLOVATAR');
        });
    }

    public function test_pool_is_cached_and_min_height_rebuilds_once(): void
    {
        $this->fakeChain(self::chain(true, 1000), self::chain(true, 1010, [self::bucket(1, 'legendary', 1, ['all' => 2, 'hat' => 1, 'background' => 1], [1001, 1003])]));
        $this->getJson('/api/v2/upgrader/pool')->assertOk()->assertJsonPath('height', 1000);
        $this->getJson('/api/v2/upgrader/pool')->assertOk()->assertJsonPath('height', 1000);
        Http::assertSentCount(1);
        // after a reveal at block 1005 the page asks for data at least that new
        $j = $this->getJson('/api/v2/upgrader/pool?minHeight=1005')->assertOk()->json();
        $this->assertSame(1010, $j['height']);
        $this->assertSame(1, $j['rarities'][0]['available']);
        $this->assertSame([[900, 1], [901, 1]], array_map(fn ($d) => [$d['templateId'], $d['count']], $j['rarities'][0]['designs']));
        $this->getJson('/api/v2/upgrader/pool?minHeight=1005')->assertOk()->assertJsonPath('height', 1010);
        $this->getJson('/api/v2/upgrader/pool?minHeight=abc')->assertOk();
        Http::assertSentCount(2);
    }

    public function test_chain_error_fails_closed_or_serves_the_last_good_copy(): void
    {
        Http::fake(['*/v1/scripts*' => Http::sequence()
            ->push('{"code":400,"message":"cannot find declaration getQueueInfo"}', 400)
            ->push('"'.base64_encode(json_encode(self::chain())).'"', 200)
            ->push('boom', 500)]);
        $j = UpgraderPool::build();
        $this->assertFalse($j['enabled'], 'no read = upgrades off');
        $this->assertTrue($j['stale']);
        $this->assertSame([0, 0, 0], array_column($j['rarities'], 'available'));

        $this->assertTrue(UpgraderPool::build()['enabled']);
        $j = UpgraderPool::build();
        $this->assertTrue($j['stale']);
        $this->assertSame(2, $j['rarities'][0]['available'], 'last good numbers, flagged stale');
    }

    public function test_paused_pool_is_reported(): void
    {
        $this->fakeChain(self::chain(false));
        $this->getJson('/api/v2/upgrader/pool')->assertOk()->assertJsonPath('enabled', false);
    }

    public function test_verify_command_proves_db_counts_equal_contract_counts(): void
    {
        $ok = [self::bucket(1, 'legendary', 3, ['all' => 3, 'hat' => 2, 'background' => 1], [1001, 1002, 1003])];
        // second read: the contract says 3 hats but the DB maps one id to the background design, so the proof fails
        $bad = [self::bucket(1, 'legendary', 3, ['all' => 3, 'hat' => 3, 'background' => 0], [1001, 1002, 1003])];
        $this->fakeChain(self::chain(true, 1000, $ok), self::chain(true, 1000, $bad));
        $this->artisan('flovatar:upgrader-pool', ['--verify' => true])->expectsOutputToContain('OK: every count matches')->assertExitCode(0);
        $this->artisan('flovatar:upgrader-pool', ['--verify' => true])->expectsOutputToContain('DIFF in 2 rows')->assertExitCode(1);
    }

    // ---------------------------------------------------------------- page

    public function test_page_shows_each_rarity_with_its_upgrade_button_legendary_on_top(): void
    {
        $this->fakeChain(self::chain());
        $html = $this->get('/upgrader')->assertOk()->getContent();
        preg_match_all('#data-upgrader-rarity="([a-z]+)"#', $html, $m);
        $this->assertSame(['legendary', 'epic', 'rare'], $m[1]);
        foreach (['Upgrade to Legendary', 'Upgrade to Epic', 'Upgrade to Rare', '10 Epic Flobits + 20 ĐUST', '10 Common Flobits + 20 ĐUST'] as $needle) {
            $this->assertStringContainsString($needle, $html);
        }
        $this->assertStringContainsString('window.upgraderPool = ', $html);
        $this->assertStringContainsString('x-data="upgraderPage(window.upgraderPool)"', $html);
        $this->assertStringContainsString('<title>Flobit Upgrader | Flovatar</title>', $html);
        $this->assertDoesNotMatchRegularExpression('/migrat/i', strip_tags($html));
        // upgrades on: the paused note is hidden and the buttons are not disabled server-side
        $this->assertMatchesRegularExpression('#data-upgrader="paused" x-show="!isOn\(\)"\s+style="display: none"#', $html);
        $this->assertDoesNotMatchRegularExpression('#data-upgrader="open-legendary"[^>]*\sdisabled\s*>#', $html);
    }

    public function test_page_states_the_same_slot_rule_and_the_per_slot_counts_of_each_rarity(): void
    {
        $this->fakeChain(self::chain());
        $html = $this->get('/upgrader')->assertOk()->getContent();
        // a visible rule in the header (not the old tip)
        preg_match('#<div class="upg-rule" data-upgrader="rule">.*?</div>#s', $html, $rule);
        $this->assertNotEmpty($rule);
        $text = trim(preg_replace('/\s+/', ' ', html_entity_decode(strip_tags($rule[0]))));
        $this->assertSame('How the draw works All 10 from the same slot (e.g. 10 hats) → you get a Flobit of that slot. Mixed slots → a random Flobit from any slot. '
            .'If the Upgrader has none left of your slot at that rarity, it draws from any slot.', $text);
        $this->assertStringNotContainsString('upg-tip', $html);
        // per-slot counts per rarity, server-rendered from the pool (the static shell shows them before any JS)
        $slots = function (string $rarity) use ($html) {
            preg_match('#data-upgrader="slots-'.$rarity.'">(.*?)</p>#s', $html, $m);

            return trim(preg_replace('/\s+/', ' ', html_entity_decode(strip_tags($m[1] ?? ''))));
        };
        $this->assertSame('Hat 2 · Accessory 0 · Eyeglasses 0 · Background 1', $slots('legendary'));
        $this->assertSame('Hat 5 · Accessory 0 · Eyeglasses 0 · Background 0', $slots('epic'));
        $this->assertSame('Hat 0 · Accessory 1 · Eyeglasses 0 · Background 0', $slots('rare'));
        $this->assertMatchesRegularExpression('#<span data-slot="accessory" x-bind:class="\{ \'is-zero\': !slotN\(r, \'accessory\'\) \}" class="upg-slot is-zero">#', $html);
        // the picker's live line
        $this->assertStringContainsString('data-upgrader="can-get"', $html);
        $this->assertStringContainsString('What you can get', $html);
    }

    public function test_page_when_paused_shows_the_note_and_disabled_buttons(): void
    {
        $this->fakeChain(self::chain(false));
        $html = $this->get('/upgrader')->assertOk()->getContent();
        $this->assertStringContainsString('Flobit upgrades are paused right now.', $html);
        $this->assertDoesNotMatchRegularExpression('#data-upgrader="paused" x-show="!isOn\(\)"\s+style="display: none"#', $html);
        $this->assertMatchesRegularExpression('#data-upgrader="open-legendary"[^>]*\sdisabled\s*>#s', $html);
    }

    public function test_flobits_not_indexed_yet_are_not_shown_as_sold_out(): void
    {
        // staging (prod DB copy) or an indexer lag: the pool holds ids the DB doesn't know yet
        $this->fakeChain(self::chain(true, 1000, [self::bucket(1, 'legendary', 2, ['all' => 2, 'hat' => 2], [7001, 7002])]));
        $html = $this->get('/upgrader')->assertOk()->getContent();
        preg_match('#data-upgrader-rarity="legendary".*?</section>#s', $html, $leg);
        $this->assertMatchesRegularExpression('#class="upg-rarity__empty" x-show="!rar\(r\).inPool"\s+style="display: none"#', $leg[0]);
        preg_match('#data-upgrader-rarity="epic".*?</section>#s', $html, $epic);
        $this->assertDoesNotMatchRegularExpression('#class="upg-rarity__empty"[^>]*style="display: none"#', $epic[0], 'epic really is empty');
    }

    public function test_page_is_linked_built_and_cached_like_the_dust_page(): void
    {
        $this->fakeChain(self::chain());
        $this->assertSame(['upgrader', 'upgrader/index.html'], StaticSiteBuilder::SHELLS['/upgrader']);
        $this->assertContains('upgrader', PublicCache::PUBLIC_PATHS);
        $this->assertContains('upgrader', config('solana_site.flow_only'));
        $html = $this->get('/privacy')->assertOk()->getContent();
        preg_match('#id="sub-nav-builder".*?</ul>#s', $html, $builder);
        $this->assertStringContainsString('<a href="/upgrader" data-nav="upgrader">Flobit Upgrader</a>', $builder[0]);
        preg_match('#<footer id="footer".*?</footer>#s', $html, $foot);
        $this->assertStringContainsString('href="/upgrader"', $foot[0]);
    }
}
