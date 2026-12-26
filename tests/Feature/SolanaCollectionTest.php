<?php

namespace Tests\Feature;

use App\Chain\Solana\CollectionData;
use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Services\SolanaIslands\Chain as IslandsChain;
use App\Support\CollectionCards;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * Collection page of the Solana host = testnet's Flow collection page + the Solana adapter (docs/SOLANA-SITE.md
 * §Collection page). Fixture: tests/Fixtures/sol-collection-devnet.json (public devnet data of the QA wallet F2XD…:
 * portal 5x55 + builders M321 items, 4 islands; a pack and a F.U.N. placed in it).
 */
class SolanaCollectionTest extends TestCase
{
    private const SOL = 'solana.test';

    private const FLOW = 'flow.test';

    private const QA = 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht';

    private const OTHER = 'A4K8xriGFToMLSkBq2kYsEriEQX2THzgCzF3SuJYD8Dy';

    private const BUILDERS = 'M321R6gKLpsyz8Y4YouG4yTSqboYirVH93dwxdcaAja';

    private const FUB_PROGRAM = '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz';

    private array $fx;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        $this->fx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-collection-devnet.json')), true);
        config([
            'database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array', 'cache.default' => 'array', 'headless.enabled' => false, 'app.banner' => '',
            'services.flow.network' => 'testnet', 'portal.enabled' => false, 'flovatar.dustEnabled' => true,
            'solana_chain.rpc_url' => 'https://rpc.example.test/', 'solana_chain.helius_key_file' => '', 'solana_chain.cluster' => 'devnet',
            'solana_chain.flovatar_program' => '5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', 'solana_chain.art_host' => '',
            'solana_chain.extra_programs' => self::BUILDERS, 'solana_chain.das' => false,
            'solana_dust.mint' => 'AzTdtcbooaRB7XEQ2HvBQozMo8WRQz6og9H8Ugrtrn9Q', 'solana_market.dust.mint' => 'GoviB1iy2QY5kq9wxw7raKGoAdFc9FHHFsnZaWUpY5C5',
            'solana_wallet.cluster' => 'devnet',
        ]);
        DB::purge();
        Cache::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        (require base_path('database/migrations/2026_12_07_200001_create_sol_chain_tables.php'))->up();
        (require base_path('database/migrations/2026_12_07_200002_add_data_to_sol_listings.php'))->up();
        foreach (['flovatars', 'flobots', 'dust_collectibles'] as $table) {
            Schema::create($table, function (Blueprint $t) {
                $t->increments('id');
                $t->unsignedBigInteger('flow_id')->nullable();
                $t->string('flow_address')->nullable();
            });
        }
        // the Flow page's template lists (Controller::templatesLean / getDustTemplatesLean)
        Schema::create('flovatar_templates', function (Blueprint $t) {
            $t->increments('id');
            foreach (['name', 'category', 'color', 'series', 'rarity', 'description', 'flow_address'] as $c) {
                $t->string($c)->nullable();
            }
            $t->longText('svg')->nullable();
            $t->integer('max_mintable')->default(0);
            $t->integer('burned')->default(0);
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        Schema::create('dust_templates', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->integer('layer')->nullable();
            $t->string('rarity')->nullable();
            $t->unsignedInteger('dust_series_id')->nullable();
            $t->longText('svg')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->timestamps();
        });
        DB::table('flovatar_templates')->insert(['flow_id' => 296, 'name' => 'Rock Hat', 'category' => 'hat', 'rarity' => 'common', 'max_mintable' => 250]);
        Http::fake(['rpc.example.test/*' => Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => null])]);
        // the chain reads come from the fixture: the wallet's assets (Reader's cache) + the islands program's wallet read
        Cache::put('sol-chain:wallet:'.self::QA, $this->fx['assets'], 600);
        Cache::put('sol-chain:wallet:'.self::OTHER, [], 600);
        $islands = $this->fx['islands'];
        $this->app->instance(IslandsChain::class, new class($islands) extends IslandsChain
        {
            public function __construct(private array $fxWallet) {}

            public function wallet(string $owner, bool $all = false): array
            {
                return $owner === $this->fxWallet['address'] ? $this->fxWallet : ['address' => $owner, 'islands' => [], 'others' => []];
            }

            public function rawConfig(bool $fresh = false): array
            {
                return ['capacity' => ['common' => 5, 'epic' => 25, 'legendary' => 125], 'designationPrefix' => 'K313/'];
            }
        });
        $fub = $this->fx['fub'];
        Cache::put('sol-collection:fubs:'.self::FUB_PROGRAM, [$fub['collection'] => ['address' => $fub['address'], 'id' => $fub['id'], 'name' => 'Orbit Critters', 'layers' => []]], 600);
        Cache::put('sol-collection:fun-art:AsEgvRnKMvyaU1JosHe1rgenKZDg86ukBDPHquPZD7R5', null, 600);
    }

    private function loadRoutes(array $config = []): void
    {
        config($config + ['solana_site.hosts' => [self::SOL], 'solana_chain.enabled' => true]);
        Route::setRoutes(new RouteCollection);
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function solanaHost(array $config = []): void
    {
        $this->loadRoutes($config + ['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL,
            'solfub.enabled' => true, 'solfub.listed' => true, 'solfub.host' => self::SOL, 'solfub.cluster' => 'devnet', 'solfub.program_id' => self::FUB_PROGRAM]);
    }

    private function client(string $html): array
    {
        $this->assertMatchesRegularExpression('/window\.SOL_SITE = (\{.*?\});<\/script>/s', $html);
        preg_match('/window\.SOL_SITE = (\{.*?\});<\/script>/s', $html, $m);

        return json_decode($m[1], true);
    }

    // ------------------------------------------------------------------------------------------ page

    public function test_the_solana_page_is_the_flow_collection_page_with_the_solana_parts(): void
    {
        $this->solanaHost(['solana_dust.claim' => true, 'solana_dust.builders_program' => self::BUILDERS]);
        $html = (string) $this->get('http://'.self::SOL.'/collection/'.self::QA)->assertOk()->getContent();
        $this->assertStringStartsNotWith('<div', ltrim($html)); // nothing before the doctype (standards mode)
        // the Flow page: component, ĐUST box, airdrop panel, tabs, grids
        $this->assertStringContainsString("x-data=\"collectionData('".self::QA."', ''", $html);
        $this->assertStringContainsString("initCollection(\$dispatch, '".self::QA."'", $html);
        $this->assertSame(1, preg_match_all('/<strong class="title">Daily [ÐĐ]UST<\/strong>/u', $html));
        $this->assertStringContainsString('window.templates = [{"id":1,"name":"Rock Hat","category":"hat"', $html); // template names / categories
        foreach (['<strong class="title">Earned ', 'Current balance', 'Claim all Airdrops', 'Your Collection',
            "activeTab = 'flovatar'", "activeTab = 'flobot'", "activeTab = 'collectible'", "activeTab = 'spark'", "activeTab = 'flobit'",
            "activeTab = 'terrakit'", "activeTab = 'pack'", "activeTab = 'islands'", "activeTab = 'funs'", 'data-grid="flovatar"', 'Open Airdrop Pack'] as $s) {
            $this->assertStringContainsString($s, $html, $s);
        }
        // Solana: no Sportvatar tab, no Flow EVM box, the airdrop note, the Solana card expressions, Solana send field
        $this->assertStringNotContainsString("activeTab = 'sportvatar'", $html);
        $this->assertStringNotContainsString('data-evm="profile"', $html);
        $this->assertStringContainsString('data-sol-collection="airdrop-note"', $html);
        $this->assertStringContainsString('data-sol-collection="upgrade-note"', $html);
        $this->assertStringContainsString('<img x-bind:src="flovatar.image">', $html);
        $this->assertStringContainsString('x-bind:href="flovatar.url"', $html);
        $this->assertStringContainsString("' <span>'+(flovatar.currency || 'SOL')+'</span>'", $html);
        $this->assertStringContainsString('placeholder="Solana address"', $html);
        $this->assertStringNotContainsString("'/api/image/'+flovatar.id", $html);
        $this->assertStringContainsString('data-sol-page="collection"', $html);
        // TerraKit stacks: the stack's art (the cards' art source), not this host's template ids
        $this->assertStringContainsString('<img x-bind:src="flobit.image || (\'/api/image/template/\'+flobit.templateId)" alt="flobit" />', $html);
        // page config: data API, ĐUST mints with the account menu's labels (site mint first, devnet test mint after), claim on
        $c = $this->client($html)['collection'];
        $this->assertSame('/sol/api/collection/'.self::QA, $c['api']);
        $this->assertSame(['AzTdtcbooaRB7XEQ2HvBQozMo8WRQz6og9H8Ugrtrn9Q', 'GoviB1iy2QY5kq9wxw7raKGoAdFc9FHHFsnZaWUpY5C5'], array_column($c['dust'], 'mint'));
        $this->assertSame(['ĐUST', 'ĐUST (market/FUB test mint)'], array_column($c['dust'], 'label'));
        $this->assertTrue($c['claim']);
        $this->assertSame(self::BUILDERS, $c['dripProgram']);
        // the page answers to the Flow route name (same layout / nav) and leaves the shared cards in Flow mode afterwards
        $this->assertFalse(CollectionCards::isSolana());
    }

    /** Flobit Upgrader (config/solana_upgrader.php): off = the old note; on = page config, the 2-step markup, the relay. */
    public function test_flobit_upgrader_flag(): void
    {
        $this->solanaHost(['solana_upgrader.enabled' => false]);
        $html = (string) $this->get('http://'.self::SOL.'/collection/'.self::QA)->assertOk()->getContent();
        $this->assertNull($this->client($html)['upgrader']);
        $this->assertStringContainsString('Flobit upgrades are not on Solana yet.', $html);
        [$main] = \App\Http\Controllers\Solana\ApiController::relayPrograms();
        $this->assertNotContains('UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT', $main);

        $this->solanaHost(['solana_upgrader.enabled' => true, 'solana_upgrader.program' => 'UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT',
            'solana_upgrader.flovatar_program' => 'DcB6jyRKMmwVqp8Wm8nfFUyhNy9pjYokqxP1NzGa9obz']);
        $html = (string) $this->get('http://'.self::SOL.'/collection/'.self::QA)->assertOk()->getContent();
        $this->assertSame(['program' => 'UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT', 'flovatarProgram' => 'DcB6jyRKMmwVqp8Wm8nfFUyhNy9pjYokqxP1NzGa9obz'],
            $this->client($html)['upgrader']);
        foreach (['data-sol-collection="upgrade-steps"', 'data-sol-collection="upgrade-pending"', 'x-text="solUpgNote()"', 'solUpgReveal()', 'solUpgResume()'] as $s) {
            $this->assertStringContainsString($s, $html, $s);
        }
        // the Flobit tab's rule line + link to the Solana /upgrader page (like the Flow collection page)
        $this->assertStringContainsString('data-sol-collection="pool-link"', $html);
        $this->assertStringContainsString('<a href="/upgrader">See what&rsquo;s in the Upgrader &rarr;</a>', $html);
        [$main] = \App\Http\Controllers\Solana\ApiController::relayPrograms();
        $this->assertContains('UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT', $main);
        // the Flow host never gets the Solana upgrade markup
        $flow = (string) $this->get('http://'.self::FLOW.'/collection/0x01cf0e2f2f715450')->getContent();
        $this->assertStringNotContainsString('data-sol-collection="upgrade-steps"', $flow);
    }

    public function test_claim_off_and_mainnet_show_no_test_mint_and_no_claim(): void
    {
        $this->solanaHost(['solana_dust.claim' => false, 'solana_wallet.cluster' => 'mainnet-beta', 'solana_chain.cluster' => 'mainnet-beta']);
        $c = $this->client((string) $this->get('http://'.self::SOL.'/collection/'.self::QA)->assertOk()->getContent())['collection'];
        $this->assertFalse($c['claim']);
        $this->assertNull($c['dripProgram']);
        $this->assertSame(['ĐUST'], array_column($c['dust'], 'label'));
    }

    public function test_still_on_flow_box_for_a_named_flow_address(): void
    {
        $this->solanaHost();
        $html = (string) $this->get('http://'.self::SOL.'/collection/'.self::QA.'?flow=0x0000000000000012')->assertOk()->getContent();
        $this->assertStringContainsString('Nothing left on Flow at <span class="sol-mono">0x0000000000000012</span>', $html);
        $plain = (string) $this->get('http://'.self::SOL.'/collection/'.self::QA)->assertOk()->getContent();
        $this->assertStringContainsString('data-sol-flow-form', $plain);
        $this->assertStringContainsString('x-show="isCollectionOwner()"', $plain); // the form only for the wallet's owner
    }

    // ------------------------------------------------------------------------------------------ data API

    public function test_api_returns_every_kind_with_item_pages_and_art(): void
    {
        $this->solanaHost();
        $d = $this->getJson('http://'.self::SOL.'/sol/api/collection/'.self::QA)->assertOk()->assertHeader('Cache-Control', 'no-store, private')->json();
        $this->assertSame(35, $d['count']);
        $kinds = array_map('count', $d['items']);
        $this->assertSame(['flobit' => 21, 'flovatar' => 8, 'flobot' => 3, 'collectible' => 2, 'pack' => 1], $kinds);
        $by = fn ($kind, $id) => collect($d['items'][$kind])->firstWhere('flow_id', $id);
        // both instances; each item links to its Solana page and carries its own art (an extra instance's #24 is not Flow's #24)
        $this->assertSame('/flovatars/1', $by('flovatar', '1')['url']);
        $this->assertSame('/flovatars/24', $by('flovatar', '24')['url']);
        $this->assertSame(self::BUILDERS, $by('flovatar', '24')['program']);
        $this->assertSame('/sol/image/flovatar/24.svg', $by('flovatar', '24')['image']);
        $this->assertSame('/flobots/4', $by('flobot', '4')['url']);
        $this->assertSame('/collectibles/5', $by('collectible', '5')['url']);
        $this->assertSame('/components/4611686018427388929', $by('flobit', '4611686018427388929')['url']); // id stays a string
        $this->assertSame('/api/image/template/272', $by('flobit', '4611686018427388929')['image']);
        $this->assertSame('deluxe', $by('pack', '31000050')['attributes']['type']);
        $this->assertArrayNotHasKey('eq:4611686018427387968', $by('flovatar', '1')['attributes']);
        $this->assertSame(['1', '1', '1'], [$by('flovatar', '24')['attributes']['rare'], $by('flovatar', '24')['attributes']['epic'], $by('flovatar', '24')['attributes']['legendary']]);
        // islands (Flow islands-tab card fields) + the F.U.N. (collection = [\"funcoll\", fub], asset = its [\"fun\", fub, 1] PDA)
        $this->assertCount(4, $d['islands']);
        $isl = collect($d['islands'])->firstWhere('serial', 2);
        $this->assertSame(['K313/0002', 'epic', 25, '/islands/2', '/islands/2/scene.svg'], [$isl['designation'], $isl['rarity'], $isl['capacity'], $isl['url'], $isl['image']]);
        $this->assertSame([['asset' => 'AsEgvRnKMvyaU1JosHe1rgenKZDg86ukBDPHquPZD7R5', 'fub' => 'HfijTBkvpkcjsH2Ax2LUwS1QpwV3bMKMamTLxCXEwK7f', 'fubId' => 1,
            'fubName' => 'Orbit Critters', 'serial' => 1, 'name' => 'Orbit Critters #1', 'url' => '/fub/1/fun/1', 'image' => null]], $d['funs']);
        $this->assertSame([], $d['errors']);
    }

    public function test_other_wallet_and_flags_off(): void
    {
        $this->loadRoutes(['solana_islands.enabled' => false]);
        $d = $this->getJson('http://'.self::SOL.'/sol/api/collection/'.self::OTHER)->assertOk()->json();
        $this->assertSame(0, $d['count']);
        $this->assertSame([], $d['islands']);
        $this->assertSame([], $d['funs']);
        $this->assertFalse($d['drip']['claim']);
        // a Flow address never reaches the Solana API / page routes
        $this->get('http://'.self::SOL.'/sol/api/collection/0x2a0eccae942667be')->assertNotFound();
    }

    public function test_drip_of_the_builders_flovatars(): void
    {
        $this->solanaHost(['solana_dust.claim' => true, 'solana_dust.builders_program' => self::BUILDERS, 'solana_builders.enabled' => true,
            'solana_builders.program' => self::BUILDERS]);
        $day = 86400;
        $now = time();
        DB::table('sol_assets')->insert([
            // builders instance Flovatar #24 (collection BxVkN8…): last claim 3.5 days ago, 1 legendary
            ['address' => '5D7KdvGAvXPkdJ1ivPFBMRnqrhC7Y5MrZqJ4L3Dz5bRm', 'kind' => 'flovatar', 'flow_id' => '24', 'collection' => 'BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan',
                'owner' => self::QA, 'holder' => 'wallet', 'burnt' => false, 'name' => 'Flovatar #24', 'attrs' => json_encode(['legendary' => '1', 'last_drip' => (string) ($now - 3 * $day - 3600)])],
            // portal instance Flovatar: not paid by the builders' drip
            ['address' => 'bb7wta8Ni95cscpd3Ymew1MQqUXVSavaRpBbF9WYmJF', 'kind' => 'flovatar', 'flow_id' => '1', 'collection' => 'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg',
                'owner' => self::QA, 'holder' => 'wallet', 'burnt' => false, 'name' => 'Flovatar #1', 'attrs' => json_encode(['last_drip' => '0'])],
        ]);
        $drip = CollectionData::drip(self::QA);
        $this->assertTrue($drip['claim']);
        $this->assertSame(self::BUILDERS, $drip['program']);
        $this->assertSame(['24'], array_map('strval', array_keys((array) $drip['flovatars'])));
        $f = ((array) $drip['flovatars'])['24'];
        $this->assertSame(3, $f['days']);
        // (3 + score(1 legendary)) × 0.91447 per day; score = (125 + 5 commons − 6) × 100 / 744
        $perDay = \App\Support\SolanaData::dripAmountE8(1, \App\Support\SolanaData::rarityScoreE8(0, 0, 1), 91447000);
        $this->assertSame($perDay, $f['per_day_e8']);
        $this->assertSame(\App\Support\SolanaData::dripAmountE8(3, \App\Support\SolanaData::rarityScoreE8(0, 0, 1), 91447000), $drip['claimable_e8']);
        $this->assertSame($perDay, $drip['per_day_e8']);
        // `last_drip` 0 = the program's BuilderConfig.drip_start (testnet-native devnet instance: 2026-11-21 21:01:51), read
        // from the chain with the registry; without it the Flow distribution start (2023-07-07)
        $start = 1795294911;
        $d = \App\Support\SolanaData::drip(['last_drip' => '0'], $start + 15 * $day + 60, 0, 0, ['start' => $start, 'rate' => 91447000, 'end' => 0]);
        $this->assertSame([15, $start], [$d['days'], $d['last']]);
        $this->assertSame(1249, \App\Support\SolanaData::drip(['last_drip' => '0'], 1688768515 + 1249 * $day + 60)['days']);
        $ended = \App\Support\SolanaData::drip(['last_drip' => '0'], $start + 15 * $day, 0, 0, ['start' => $start, 'end' => $start + 2 * $day + 5]);
        $this->assertSame(2, $ended['days']);
    }

    // ------------------------------------------------------------------------------------------ Flobit template meta

    /** A catmap account of the program in CategoryMap's cache: entry i = template i + 1 (hat unless listed). */
    private function putCatmap(string $program, array $codes, int $count = 600): void
    {
        $entries = '';
        for ($t = 1; $t <= $count; $t++) {
            $entries .= chr($codes[$t] ?? 9).chr(1);
        }
        $data = str_repeat("\0", 8).pack('V', $count)."\1\0".str_repeat("\0", 32).$entries;
        Cache::put('sol-chain:catmap:'.\App\Chain\Solana\Addresses::catmap($program), base64_encode($data), 300);
    }

    private const PAULY_CODES = [458 => 12, 73 => 13, 75 => 13, 586 => 14, 589 => 15, 590 => 15, 592 => 16, 12 => 9];

    /** flovatar.com's /api/v2/templates for Pauly's template ids (mainnet; this test DB's flovatar_templates = testnet rows). */
    private function mainnetTemplates(): array
    {
        $t = fn ($id, $name, $cat, $rarity, $max = 0) => ['id' => $id, 'name' => $name, 'category' => $cat, 'color' => 'default', 'series' => '1', 'rarity' => $rarity,
            'description' => '', 'max_mintable' => $max, 'burned' => 0, 'flow_id' => $id, 'flow_address' => '0x921ea449dffec68a', 'created_at' => null, 'updated_at' => null];

        return [$t(12, 'Cowboy Hat', 'hat', 'rare', 250), $t(73, 'Epic', 'boost', 'epic'), $t(75, 'Rare', 'boost', 'rare'), $t(458, 'Spark', 'spark', 'common'),
            $t(586, 'Flobot Kit', 'flobotkit', 'common'), $t(589, 'FUB', 'fub', 'common'), $t(590, 'FUB', 'fub', 'epic'), $t(592, 'Asteroid', 'land', 'common')];
    }

    public function test_flobit_cards_carry_the_template_meta_of_their_art_source_not_this_db(): void
    {
        \App\Chain\Solana\TemplateMeta::flush();
        // this site's DB = Flow testnet: the same ids are other templates (Pauly, 23 Dec: Spark shown as "Double Overtime")
        DB::table('flovatar_templates')->insert([
            ['flow_id' => 458, 'name' => 'Double Overtime', 'category' => 'eyeglasses', 'rarity' => 'epic', 'max_mintable' => 100],
            ['flow_id' => 73, 'name' => 'FUB', 'category' => 'fub', 'rarity' => 'epic', 'max_mintable' => 1000],
        ]);
        $default = (string) config('solana_chain.flovatar_program');
        config(['solana_chain.art_host' => 'https://art.example.test', 'solana_builders.templates_origin' => 'https://origin.example.test', 'solana_builders.enabled' => false]);
        Http::fake([
            'art.example.test/api/v2/templates' => Http::response($this->mainnetTemplates()),
            'origin.example.test/api/v2/templates' => Http::response([['flow_id' => 458, 'name' => 'Origin Spark', 'category' => 'spark', 'rarity' => 'common', 'max_mintable' => 0]]),
            'rpc.example.test/*' => Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => null]),
        ]);
        $this->putCatmap($default, self::PAULY_CODES);
        $card = fn ($tid, $prog = null) => CollectionData::card('flobit', ['address' => 'A'.$tid, 'flow_id' => (string) (4611686018427387904 + $tid), 'program' => $prog ?? $default,
            'template_id' => $tid, 'attributes' => ['template_id' => (string) $tid], 'slots' => []]);
        $expect = [458 => [12, 'Spark', 'spark'], 73 => [13, 'Epic', 'boost'], 75 => [13, 'Rare', 'boost'], 586 => [14, 'Flobot Kit', 'flobotkit'],
            589 => [15, 'FUB', 'fub'], 592 => [16, 'Asteroid', 'land'], 12 => [9, 'Cowboy Hat', 'hat']];
        foreach ($expect as $tid => [$code, $name, $cat]) {
            $c = $card($tid);
            $this->assertSame([$code, $name, $cat], [$c['category'], $c['template']['name'], $c['template']['category']], "tid $tid");
            $this->assertSame('https://art.example.test/api/image/template/'.$tid, $c['image']); // the same source as the art
        }
        $this->assertSame(['name' => 'Epic', 'category' => 'boost', 'rarity' => 'epic', 'max_mintable' => 0], $card(73)['template']);
        $this->assertSame(250, $card(12)['template']['max_mintable']);
        // unknown at the source: key present, null (the page must not read this DB's row of that id)
        $this->assertArrayHasKey('template', $c = $card(599));
        $this->assertNull($c['template']);
        // an extra instance: its templates origin (= its art host)
        $x = $card(458, self::BUILDERS);
        $this->assertSame(['https://origin.example.test/api/image/template/458', 'Origin Spark'], [$x['image'], $x['template']['name']]);
        // one fetch per host, cached
        $this->assertCount(1, Http::recorded(fn ($r) => str_contains($r->url(), 'art.example.test/api/v2/templates')));
        $this->assertCount(1, Http::recorded(fn ($r) => str_contains($r->url(), 'origin.example.test/api/v2/templates')));
        // art from this site (no art host / no origin): this DB IS the instance's table, no meta key (the page list is right)
        config(['solana_chain.art_host' => '', 'solana_builders.templates_origin' => '']);
        \App\Chain\Solana\TemplateMeta::flush();
        $this->assertArrayNotHasKey('template', $card(458));
        $this->assertArrayNotHasKey('template', $card(458, self::BUILDERS));
        $this->assertSame('/api/image/template/458', $card(458)['image']);
    }

    public function test_template_meta_source_down_serves_the_last_good_copy_and_retries_once_a_minute(): void
    {
        \App\Chain\Solana\TemplateMeta::flush();
        $calls = 0;
        $up = true;
        Http::fake(['art.example.test/api/v2/templates' => function () use (&$calls, &$up) {
            $calls++;

            return $up ? Http::response($this->mainnetTemplates()) : Http::response('boom', 500);
        }]);
        $m = \App\Chain\Solana\TemplateMeta::class;
        $this->assertSame('Spark', $m::of('https://art.example.test', 458)['name']);
        // an hour later the source is down: the stale copy, one retry per minute
        $this->travel(61)->minutes();
        $up = false;
        $m::flush();
        $this->assertSame('Spark', $m::of('https://art.example.test', 458)['name']);
        $m::flush();
        $this->assertSame('Spark', $m::of('https://art.example.test', 458)['name']);
        $this->assertSame(2, $calls);
        // never had a copy + down: nothing (cards show the catmap category and "Flobit #id"), no request storm
        Cache::flush();
        $m::flush();
        $this->assertNull($m::of('https://art.example.test', 458));
        $this->assertSame([], $m::list('https://art.example.test'));
        $this->assertSame(3, $calls);
        $this->assertSame([], $m::list(''));
    }

    public function test_solana_collection_page_lists_the_templates_of_its_art_source(): void
    {
        \App\Chain\Solana\TemplateMeta::flush();
        $up = true;
        Http::fake(['art.example.test/api/v2/templates' => function () use (&$up) {
            return $up ? Http::response($this->mainnetTemplates()) : Http::response('down', 503);
        }]);
        $this->solanaHost(['solana_chain.art_host' => 'https://art.example.test']);
        $html = (string) $this->get('http://'.self::SOL.'/collection/'.self::QA)->assertOk()->getContent();
        $this->assertStringContainsString('window.templates = [{"id":12,"name":"Cowboy Hat","category":"hat"', $html);
        $this->assertStringNotContainsString('"name":"Rock Hat"', $html);
        // source down and never cached: this DB's list, as before
        Cache::flush();
        \App\Chain\Solana\TemplateMeta::flush();
        $up = false;
        $html = (string) $this->get('http://'.self::SOL.'/collection/'.self::QA)->assertOk()->getContent();
        $this->assertStringContainsString('window.templates = [{"id":1,"name":"Rock Hat","category":"hat"', $html);
    }

    // ------------------------------------------------------------------------------------------ Flow host

    public function test_flow_host_collection_page_keeps_the_flow_markup(): void
    {
        $this->loadRoutes();
        $html = (string) $this->get('http://'.self::FLOW.'/collection/0x2a0eccae942667be')->getContent();
        $this->assertStringContainsString("<img x-bind:src=\"'/api/image/'+flovatar.id\">", $html);
        $this->assertStringContainsString("x-bind:href=\"window.itemUrl('flovatars', flovatar.id, address)\"", $html);
        $this->assertStringContainsString("formatPrice(flovatar.price)+' <span>Flow</span>'", $html);
        $this->assertStringContainsString("x-bind:href=\"'/components/'+component.id+'/'+address\"", $html);
        $this->assertStringContainsString('placeholder="0x0000000000000000"', $html);
        $this->assertStringContainsString("<img x-bind:src=\"'/api/image/template/'+flobit.templateId\" alt=\"flobit\" />", $html); // TerraKit stack, Flow as is
        // Sportvatars tab hidden until Sportvatar is ready again (Luca, 14 Dec 2026): COLLECTION_SPORTVATAR_TAB brings it back
        $this->assertStringNotContainsString("activeTab = 'sportvatar'", $html);
        $this->assertStringNotContainsString('value="sportvatar"', $html);
        $this->assertStringNotContainsString('Claim on Sportvatar', $html);
        config(['flovatar.collectionSportvatarTab' => true]);
        $on = (string) $this->get('http://'.self::FLOW.'/collection/0x2a0eccae942667be')->getContent();
        $this->assertStringContainsString("activeTab = 'sportvatar'", $on);
        $this->assertStringContainsString('Claim on Sportvatar', $on);
        foreach (['sol-coll', 'data-sol-collection', 'solFuns', 'solIslands', 'data-sol-page', 'SOL_SITE'] as $s) {
            $this->assertStringNotContainsString($s, $html, $s);
        }
    }

    public function test_shared_cards_print_the_flow_expressions_byte_for_byte_off_the_solana_page(): void
    {
        $this->loadRoutes();
        $expect = [
            'partials.flovatar' => ["<a x-bind:href=\"window.itemUrl('flovatars', flovatar.id, address)\" class=\"card\"", "<img x-bind:src=\"'/api/image/'+flovatar.id\">"],
            'partials.flobot' => ["<a x-bind:href=\"window.itemUrl('flobots', flobot.id, address)\" class=\"card\"", "<img x-bind:src=\"'/api/image/flobot/'+flobot.id\">"],
            'partials.collectible' => ["<a x-bind:href=\"window.itemUrl('collectibles', collectible.id, address)\" class=\"card\"", "<img x-bind:src=\"'/api/image/collectible/'+collectible.id\">"],
            'partials.component-collection' => ["<img x-bind:src=\"'/api/image/template/'+component.templateId\" alt=\"flobit\" />",
                "<img x-bind:src=\"component.metadata ? '/api/image/template/'+component.metadata.templateId : '/api/image/template/'+component.templateId\" />"],
        ];
        foreach ($expect as $view => $strings) {
            $out = view($view)->render();
            foreach ($strings as $s) {
                $this->assertStringContainsString($s, $out, $view);
            }
            $this->assertStringNotContainsString('{!!', $out);
            $this->assertStringNotContainsString('.currency', $out);
        }
    }
}
