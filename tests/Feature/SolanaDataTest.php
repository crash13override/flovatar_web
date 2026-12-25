<?php

namespace Tests\Feature;

use App\Chain\Solana\Addresses;
use App\Chain\Solana\CategoryMap;
use App\Chain\Solana\Indexer;
use App\Chain\Solana\Showroom;
use App\Chain\Solana\TxGuard;
use App\Http\Middleware\ThrottleRequestsPerRoute;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use InvalidArgumentException;
use Tests\TestCase;

/**
 * Solana data pages + read layer + indexer (docs/SOLANA-SITE.md §F2/F4), against REAL devnet bytes
 * (tests/Fixtures/sol-site-devnet.json: portal instance 5x55…, test wallet F2XD…, the QA transactions of 7 Dec 2026).
 */
class SolanaDataTest extends TestCase
{
    private const SOL = 'solana.test';

    private const FLOW = 'flow.test';

    private array $fx;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        $this->fx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-site-devnet.json')), true);
        config([
            'database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array', 'cache.default' => 'array', 'headless.enabled' => false, 'app.banner' => '',
            'services.flow.network' => 'testnet', 'portal.enabled' => false,
            'solana_chain.rpc_url' => 'https://rpc.example.test/?api-key=secret', 'solana_chain.helius_key_file' => '',
            'solana_chain.flovatar_program' => '5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', 'solana_chain.art_host' => '',
            'solana_chain.webhook_secret' => '', 'solana_chain.das' => true,
        ]);
        DB::purge();
        Cache::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        foreach (['flovatars', 'flobots', 'dust_collectibles'] as $table) {
            Schema::create($table, function (Blueprint $t) use ($table) {
                $t->increments('id');
                $t->string('name')->nullable();
                $t->longText('svg')->nullable();
                $t->unsignedBigInteger('flow_id')->nullable();
                $t->string('flow_address')->nullable();
                $t->json('flow_metadata')->nullable();
                if ($table !== 'flobots') {
                    $t->integer('rare_count')->default(0);
                    $t->integer('epic_count')->default(0);
                    $t->integer('legendary_count')->default(0);
                }
                $t->timestamps();
            });
        }
        Schema::create('flovatar_components', function (Blueprint $t) {
            $t->increments('id');
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->integer('flovatar_template_id')->nullable();
            $t->boolean('destroyed')->default(false);
            $t->timestamps();
        });
        Schema::create('flovatar_templates', function (Blueprint $t) {
            $t->increments('id');
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('name')->nullable();
            $t->longText('svg')->nullable();
        });
        (require base_path('database/migrations/2026_12_07_200001_create_sol_chain_tables.php'))->up();
        (require base_path('database/migrations/2026_12_07_200002_add_data_to_sol_listings.php'))->up();
    }

    private function loadRoutes(array $config = []): void
    {
        config($config + ['solana_site.hosts' => [self::SOL], 'solana_chain.enabled' => true]);
        Route::setRoutes(new RouteCollection);
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function routeName(string $url, string $method = 'GET'): ?string
    {
        return Route::getRoutes()->match(Request::create($url, $method))->getName();
    }

    /** A fake Solana RPC answering from the captured devnet accounts / DAS pages (unknown accounts = null). */
    private function fakeRpc(array $override = []): void
    {
        $byAddr = [];
        foreach ($this->fx['accounts'] as $a) {
            $byAddr[$a['address']] = $a;
        }
        foreach ($override as $addr => $a) {
            $byAddr[$addr] = $a;
        }
        Http::fake(['rpc.example.test/*' => function ($req) use ($byAddr) {
            $b = $req->data();
            $acc = fn ($k) => isset($byAddr[$k]) && $byAddr[$k] ? ['owner' => $byAddr[$k]['owner'], 'lamports' => 1, 'data' => [$byAddr[$k]['data'], 'base64'], 'executable' => false] : null;
            $result = match ($b['method']) {
                'getMultipleAccounts' => ['context' => ['slot' => 1], 'value' => array_map($acc, $b['params'][0])],
                'getAccountInfo' => ['context' => ['slot' => 1], 'value' => $acc($b['params'][0])],
                'getAssetsByOwner' => $this->fx['getAssetsByOwner'],
                'getAssetsByGroup' => $b['params']['groupValue'] === 'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg' ? $this->fx['getAssetsByGroupFlovatar'] : ['total' => 0, 'items' => []],
                'getLatestBlockhash' => ['context' => ['slot' => 1], 'value' => ['blockhash' => 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi', 'lastValidBlockHeight' => 1]],
                'sendTransaction' => 'SIG-'.substr(md5((string) $b['params'][0]), 0, 8),
                default => null,
            };

            return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => $result]);
        }]);
    }

    private function seedFlow(): void
    {
        foreach ([[1, 'Giulia', 0, 0, 0], [12, '', 1, 0, 0], [15, '', 0, 1, 0], [16, 'Luca', 0, 0, 1]] as [$id, $name, $r, $e, $l]) {
            DB::table('flovatars')->insert(['flow_id' => $id, 'name' => $name, 'svg' => '<g id="face-'.$id.'"/>', 'flow_address' => '0x00000000000000'.str_pad((string) $id, 2, '0', STR_PAD_LEFT),
                'rare_count' => $r, 'epic_count' => $e, 'legendary_count' => $l]);
        }
        DB::table('flovatar_templates')->insert([['flow_id' => 296, 'name' => 'Rock Hat', 'svg' => '<g id="tpl-296"/>'], ['flow_id' => 299, 'name' => 'Pin', 'svg' => '<g id="tpl-299"/>']]);
    }

    // ------------------------------------------------------------------------------------------ routing

    public function test_routes_only_on_the_solana_host_and_only_with_the_flag(): void
    {
        $this->loadRoutes(['solana_chain.enabled' => false]);
        $this->assertSame('showroom', $this->routeName('http://'.self::SOL.'/showroom'));
        $this->assertFalse(Route::has('sol.showroom'));

        $this->loadRoutes();
        $this->assertSame('sol.showroom', $this->routeName('http://'.self::SOL.'/showroom'));
        $this->assertSame('sol.showroom.flobot', $this->routeName('http://'.self::SOL.'/showroom/flobot'));
        $this->assertSame('sol.flovatar', $this->routeName('http://'.self::SOL.'/flovatars/15'));
        $this->assertSame('sol.flovatar.addr', $this->routeName('http://'.self::SOL.'/flovatars/15/F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht'));
        $this->assertSame('sol.flobit', $this->routeName('http://'.self::SOL.'/components/72005'));
        $this->assertSame('sol.collection', $this->routeName('http://'.self::SOL.'/collection/F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht'));
        // a Flow address / a name on the Solana host still reach the Flow collection routes
        $this->assertSame('collection', $this->routeName('http://'.self::SOL.'/collection/0x2a0eccae942667be'));
        $this->assertSame('sol.api.webhook', $this->routeName('http://'.self::SOL.'/sol/api/webhook', 'POST'));

        // the Flow host keeps every Flow route
        $this->assertSame('showroom', $this->routeName('http://'.self::FLOW.'/showroom'));
        $this->assertNotSame('sol.collection', $this->routeName('http://'.self::FLOW.'/collection/F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht'));
        $this->assertNotSame('sol.flovatar.addr', $this->routeName('http://'.self::FLOW.'/flovatars/15/0x2a0eccae942667be'));
        $this->assertSame(404, $this->get('http://'.self::FLOW.'/sol/api/item/flovatar/15')->status());
    }

    public function test_flow_host_pages_unchanged_by_the_data_pages(): void
    {
        $this->seedFlow();
        $this->loadRoutes(['solana_chain.enabled' => false]);
        $off = $this->get('http://'.self::FLOW.'/showroom');
        $this->loadRoutes();
        $on = $this->get('http://'.self::FLOW.'/showroom');
        $this->assertSame($off->status(), $on->status());
        $this->assertSame($off->getContent(), $on->getContent());
        $this->assertStringNotContainsString('sol-site', (string) $on->getContent());
    }

    // ------------------------------------------------------------------------------------------ chain primitives

    public function test_pdas_and_category_map_match_devnet(): void
    {
        $this->assertSame($this->fx['accounts']['flovatar15']['address'], Addresses::asset('flovatar', 15));
        $this->assertSame($this->fx['accounts']['flobit72084']['address'], Addresses::asset('flobit', 72084));
        $this->assertSame($this->fx['accounts']['catmap']['address'], Addresses::catmap());
        $this->assertSame('GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg', Addresses::collectionOf('flovatar'));

        $map = CategoryMap::decode(base64_decode($this->fx['accounts']['catmap']['data']));
        $this->assertSame(307, $map->count());
        $this->assertSame('hat', $map->slot(296));
        $this->assertSame('eyeglasses', $map->slot(57));
        $this->assertSame('accessory', $map->slot(299));
        $this->assertNull($map->slot(69)); // land voucher template: category 16, no slot
        $this->assertNull($map->wearError(296, 'flovatar', 1));
        $this->assertSame('NotWearable', $map->wearError(296, 'flobot'));
        $this->assertSame('WrongSeries', $map->wearError(296, 'flovatar', 2));
        $this->assertSame('UnknownTemplate', $map->wearError(9999, 'flovatar'));
    }

    // ------------------------------------------------------------------------------------------ pages

    public function test_flow_side_can_come_from_another_schema(): void
    {
        // the site's own (testnet) rows: must NOT show once SOLANA_CHAIN_FLOW_SCHEMA points elsewhere
        $this->seedFlow();
        // "mainnet" schema on the same server (SQLite ATTACH = MySQL schema.table)
        DB::statement("ATTACH DATABASE ':memory:' AS mainnet");
        DB::statement('CREATE TABLE mainnet.flovatars (id integer primary key, name varchar, svg text, flow_id integer, flow_address varchar, rare_count integer default 0, epic_count integer default 0, legendary_count integer default 0)');
        foreach ([1 => 'One', 5838 => 'Claimed', 6720 => 'Last on Flow'] as $id => $name) {
            DB::table('mainnet.flovatars')->insert(['flow_id' => $id, 'name' => $name, 'flow_address' => '0x2a0eccae942667be', 'svg' => '<g id="m'.$id.'"/>']);
        }
        foreach ([[5838, 'HLwLpd6mSEveNP4mg1WoDHH3spVTQLfqqDNdsKTNpPd6'], [6721, 'HgwX4Ks996QPs1qozqy1D2Yyt3EeQpkdUqaPnjuB2trg']] as [$id, $addr]) {
            DB::table('sol_assets')->insert(['address' => $addr, 'kind' => 'flovatar', 'flow_id' => $id, 'owner' => 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht', 'holder' => 'wallet', 'burnt' => false, 'name' => 'Flovatar #'.$id]);
        }
        config(['solana_chain.flow_schema' => 'mainnet', 'solana_chain.art_host' => 'https://flovatar.com', 'solana_builders.templates_origin' => 'https://flovatar.com']);
        $this->assertSame('mainnet.flovatars as f', \App\Chain\FlowCatalog::table('flovatars as f'));

        $all = Showroom::query('flovatar');
        $this->assertSame(['all' => 4, 'solana' => 2, 'flow' => 2], $all['counts'], 'mainnet rows + the Solana-only mint, no testnet rows');
        $this->assertSame(['6721', '6720', '5838', '1'], array_column($all['items'], 'flow_id'));
        $this->assertSame(['solana', 'flow', 'solana', 'flow'], array_column($all['items'], 'chain'));
        $this->assertSame('/sol/image/flovatar/6721.svg', $all['items'][0]['image'], 'Solana mint composed from its (mainnet) templates');
        $this->assertSame('https://flovatar.com/api/image/6720', $all['items'][1]['image'], 'Flow-side art from the art host');
        $this->assertSame('/sol/image/flovatar/5838.svg', $all['items'][2]['image'], 'claimed copy = its Flow face + Solana slots');
        $this->assertStringContainsString('<g id="m5838"/>', (string) \App\Chain\Solana\Art::flovatarSvg('5838', []));
        // template ids are mainnet's: composed from the templates origin, not this DB
        \Illuminate\Support\Facades\Http::fake(['flovatar.com/api/image/template/*' => \Illuminate\Support\Facades\Http::response('<svg viewBox="0 0 1 1"><g id="tpl-main"/></svg>')]);
        $this->assertStringContainsString('<g id="tpl-main"/>', (string) \App\Chain\Solana\Art::composedSvg('flovatar', ['body' => '7']));
        $this->assertStringContainsString('<g id="tpl-main"/>', (string) \App\Chain\Solana\Art::flovatarSvg('5838', ['hat' => ['template_id' => 9]]));

        // bad schema names are ignored (never interpolated)
        config(['solana_chain.flow_schema' => 'x; drop']);
        $this->assertSame('flovatars', \App\Chain\FlowCatalog::table('flovatars'));
    }

    public function test_showroom_lists_the_whole_collection_with_chain_badges_and_filter(): void
    {
        $this->seedFlow();
        foreach ([[15, 'HLwLpd6mSEveNP4mg1WoDHH3spVTQLfqqDNdsKTNpPd6'], [9000000, 'HgwX4Ks996QPs1qozqy1D2Yyt3EeQpkdUqaPnjuB2trg']] as [$id, $addr]) {
            DB::table('sol_assets')->insert(['address' => $addr, 'kind' => 'flovatar', 'flow_id' => $id, 'owner' => 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht', 'holder' => 'wallet', 'burnt' => false, 'name' => 'Flovatar #'.$id]);
        }
        $all = Showroom::query('flovatar');
        $this->assertSame(['all' => 5, 'solana' => 2, 'flow' => 3], $all['counts']);
        $this->assertSame(['9000000', '16', '15', '12', '1'], array_column($all['items'], 'flow_id'));
        $this->assertSame(['solana', 'flow', 'solana', 'flow', 'flow'], array_column($all['items'], 'chain'));
        $this->assertSame(['9000000', '15'], array_column(Showroom::query('flovatar', 'solana')['items'], 'flow_id'));
        $this->assertSame(['16', '12', '1'], array_column(Showroom::query('flovatar', 'flow')['items'], 'flow_id'));
        $this->assertSame(['16'], array_column(Showroom::query('flovatar', 'all', 'luca')['items'], 'flow_id'));
        $this->assertSame(['15'], array_column(Showroom::query('flovatar', 'all', '#15')['items'], 'flow_id'));
        $this->assertSame('16', Showroom::query('flovatar', 'all', '', 'rarity')['items'][0]['flow_id']);
        $this->assertSame('/sol/image/flovatar/15.svg', Showroom::query('flovatar', 'solana')['items'][1]['image']);

        $this->loadRoutes();
        $html = (string) $this->get('http://'.self::SOL.'/showroom?chain=solana')->assertOk()->getContent();
        $this->assertStringContainsString('data-sol-page="showroom"', $html);
        $this->assertSame(2, substr_count($html, 'class="sol-card '));
        $this->assertSame(2, substr_count($html, 'sol-badge sol-badge--solana'));
        $this->assertStringContainsString('Solana <span class="sol-chip__n">2</span>', $html);
        $this->assertStringContainsString('name="robots" content="noindex', $html);
        $json = $this->getJson('http://'.self::SOL.'/sol/api/showroom?chain=flow&kind=flovatar')->assertOk()->json();
        $this->assertSame(3, $json['total']);
    }

    public function test_item_page_reads_the_asset_live_and_heals_the_index(): void
    {
        $this->seedFlow();
        $this->fakeRpc();
        $this->loadRoutes();
        $html = (string) $this->get('http://'.self::SOL.'/flovatars/15')->assertOk()->getContent();
        $this->assertStringContainsString('sol-badge--solana', $html);
        $this->assertStringContainsString('data-slot="hat" data-flobit="4611686018427388865" data-template="296"', $html);
        $this->assertStringContainsString('data-slot="accessory" data-flobit="4611686018427388864" data-template="299"', $html);
        $this->assertStringContainsString('Rock Hat', $html); // template name from this site's table (no art host)
        $this->assertStringContainsString('window.SOL_SITE', $html);
        $this->assertStringNotContainsString('api-key', $html);
        // live read stored: asset + its 4 worn Flobits (slot from the category map)
        $this->assertSame('F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht', DB::table('sol_assets')->where('kind', 'flovatar')->where('flow_id', 15)->value('owner'));
        $this->assertSame(['accessory', 'background', 'eyeglasses', 'hat'], DB::table('sol_equips')->where('host_flow_id', 15)->orderBy('slot')->pluck('slot')->all());

        // the Solana art = Flow face + the Flobits worn on Solana, in Flow's layer order
        $svg = (string) $this->get('http://'.self::SOL.'/sol/image/flovatar/15.svg')->assertOk()->getContent();
        $this->assertMatchesRegularExpression('/face-15.*tpl-299.*tpl-296/s', $svg);

        // on Flow only (no account on Solana): "On Flow" card with the Flow page + the Portal
        $flow = (string) $this->get('http://'.self::SOL.'/flovatars/1')->assertOk()->getContent();
        $this->assertStringContainsString('data-sol-onflow', $flow);
        $this->assertStringContainsString('/flovatars/1/0x0000000000000001', $flow);
        $this->get('http://'.self::SOL.'/flovatars/424242')->assertNotFound();
    }

    public function test_collection_page_and_wallet_api(): void
    {
        $this->seedFlow();
        DB::table('flovatar_components')->insert([['flow_id' => 5, 'flow_address' => '0x0000000000000012', 'flovatar_template_id' => 3], ['flow_id' => 6, 'flow_address' => '0x0000000000000012', 'flovatar_template_id' => 3]]);
        $this->fakeRpc();
        $this->loadRoutes();
        // the page = testnet's Flow collection page; the items come from /sol/api/collection (SolanaCollectionTest)
        $html = (string) $this->get('http://'.self::SOL.'/collection/F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht?flow=0x0000000000000012')->assertOk()->getContent();
        $this->assertStringContainsString("collectionData('F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht'", $html);
        $this->assertStringContainsString('3 items at <span class="sol-mono">0x0000000000000012</span>', $html); // 1 Flovatar (#12's Flow row) + 2 Flobits
        $c = $this->getJson('http://'.self::SOL.'/sol/api/collection/F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht')->assertOk()->json();
        $urls = collect($c['items'])->flatten(1)->pluck('url')->all();
        $this->assertContains('/flovatars/15', $urls);
        $this->assertContains('/flovatars/12', $urls);
        $this->assertContains('/components/72084', $urls);
        $w = $this->getJson('http://'.self::SOL.'/sol/api/wallet/F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht')->assertOk()->json();
        $flobits = collect($w['items']['flobit'])->keyBy('flow_id');
        $this->assertSame('eyeglasses', $flobits['72084']['slot']);
        $this->assertSame('hat', $flobits['72005']['slot']);
        $this->assertSame('/api/image/template/57', $flobits['72084']['image']);
    }

    // ------------------------------------------------------------------------------------------ indexer

    public function test_backfill_and_webhook(): void
    {
        $this->fakeRpc();
        $stats = Indexer::make()->backfill('flovatar');
        $this->assertSame(2, $stats['kinds']['flovatar']);
        $this->assertSame(4, DB::table('sol_equips')->where('host_flow_id', 15)->count());
        $this->assertSame('equip', DB::table('sol_assets')->where('kind', 'flobit')->where('flow_id', '4611686018427388865')->value('holder') ?? 'equip');

        // a Helius raw delivery of the real swap transaction: #15 re-read, one event 'equip'
        $this->loadRoutes();
        $payload = [$this->fx['transactions']['swap']['raw']];
        $this->postJson('http://'.self::SOL.'/sol/api/webhook', $payload)->assertNotFound(); // no secret configured
        config(['solana_chain.webhook_secret' => 'hook-secret']);
        $this->postJson('http://'.self::SOL.'/sol/api/webhook', $payload, ['Authorization' => 'nope'])->assertStatus(401);
        $r = $this->postJson('http://'.self::SOL.'/sol/api/webhook', $payload, ['Authorization' => 'hook-secret'])->assertOk()->json();
        $this->assertGreaterThanOrEqual(1, $r['assets']);
        $ev = DB::table('sol_events')->where('signature', $this->fx['transactions']['swap']['signature'])->where('asset_address', Addresses::asset('flovatar', 15))->first();
        $this->assertNotNull($ev);
        $this->assertSame('equip', $ev->type);
        $this->assertSame('15', (string) $ev->flow_id);
        $this->assertSame('transfer', Indexer::eventType('', "Program CoREENx invoke [1]\nProgram log: Instruction: Transfer"));
        $this->assertSame('unequip', Indexer::eventType('', 'Program log: Instruction: UnequipHost'));
    }

    // ------------------------------------------------------------------------------------------ cross-chain map + listings

    public function test_cross_chain_map(): void
    {
        $this->seedFlow();
        DB::table('sol_assets')->insert(['address' => 'HLwLpd6mSEveNP4mg1WoDHH3spVTQLfqqDNdsKTNpPd6', 'kind' => 'flovatar', 'flow_id' => 15, 'owner' => 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht', 'holder' => 'wallet', 'burnt' => false]);
        config(['solana_site.hosts' => [self::SOL], 'solana_site.url' => 'https://'.self::SOL, 'solana_site.flow_url' => 'https://'.self::FLOW]);
        $this->assertSame('solana', \App\Chain\CrossChainMap::chainOf('flovatar', 15));
        $this->assertSame('flow', \App\Chain\CrossChainMap::chainOf('flovatar', 12));
        $this->assertNull(\App\Chain\CrossChainMap::chainOf('flovatar', 424242));
        $this->assertNull(\App\Chain\CrossChainMap::chainOf('nope', 1));
        $this->assertSame($this->fx['accounts']['flovatar15']['address'], \App\Chain\CrossChainMap::mintOf('flovatar', 15));
        $this->assertSame(['kind' => 'flovatar', 'flow_id' => '15'], \App\Chain\CrossChainMap::flowIdOf('HLwLpd6mSEveNP4mg1WoDHH3spVTQLfqqDNdsKTNpPd6'));
        $this->assertSame('https://'.self::SOL.'/flovatars/15', \App\Chain\CrossChainMap::itemUrl('flovatar', 15));
        $this->assertSame('https://'.self::FLOW.'/flovatars/12', \App\Chain\CrossChainMap::itemUrl('flovatar', 12));
        // live: no index row for #12 on Solana, but the PDA exists on chain (fixture) -> solana
        $this->fakeRpc();
        $this->assertSame('solana', \App\Chain\CrossChainMap::chainOf('flovatar', 12, true));
    }

    public function test_listings_from_the_index_and_stale_rows(): void
    {
        $this->seedFlow();
        $this->fakeRpc();
        $this->assertNull(\App\Chain\Solana\Listings::fromIndex(\App\Services\SolanaMarket\Market::make())); // never synced
        DB::table('sol_listings')->insert(['asset_address' => 'HLwLpd6mSEveNP4mg1WoDHH3spVTQLfqqDNdsKTNpPd6', 'list_state' => '87K5ZtGkw6gHAaK4GQMEvv6HvrFRyUS7CkW7LD16e26A',
            'kind' => 'flovatar', 'flow_id' => 15, 'seller' => 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht', 'currency' => null, 'amount' => '500000000',
            'data' => json_encode(['name' => 'Flovatar #15', 'collection' => 'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg', 'attributes' => ['series' => '1']])]);
        Cache::forever(\App\Chain\Solana\Listings::SYNC_MARK, time());
        $r = \App\Chain\Solana\Listings::fromIndex(\App\Services\SolanaMarket\Market::make());
        $this->assertSame('index', $r['source']);
        $this->assertSame('15', $r['listings'][0]['flowId']);
        $this->assertSame('500000000', $r['listings'][0]['amount']);
        $this->assertSame('500000000', $r['floor']->flovatar['sol']);
        $this->assertSame('0.5 SOL', \App\Chain\Solana\SolSite::price('500000000', null));

        // the live asset is in the owner's wallet, not in escrow: the item page drops the stale row
        $this->loadRoutes();
        $html = (string) $this->get('http://'.self::SOL.'/flovatars/15')->assertOk()->getContent();
        $this->assertStringNotContainsString('data-sol-listing', $html);
        $this->assertSame(0, DB::table('sol_listings')->count());
    }

    // ------------------------------------------------------------------------------------------ relay

    public function test_tx_guard_and_send_route(): void
    {
        $programs = ['5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', 'CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d'];
        foreach (['equip', 'swap', 'unequip', 'gift'] as $n) {
            $info = TxGuard::check(base64_decode($this->fx['transactions'][$n]['wire']), $programs);
            $this->assertSame('0', $info['version'], $n);
        }
        // the islands program is not allowed here; an unsigned capture does not verify
        try {
            TxGuard::check(base64_decode($this->fx['transactions']['equip']['wire']), ['FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6']);
            $this->fail('islands-only guard accepted a flovatar tx');
        } catch (InvalidArgumentException $e) {
            $this->assertStringContainsString('allowed programs', $e->getMessage());
        }
        try {
            TxGuard::check(base64_decode($this->fx['captures']['equip']), $programs);
            $this->fail('unsigned tx accepted');
        } catch (InvalidArgumentException $e) {
            $this->assertStringContainsString('does not verify', $e->getMessage());
        }

        $this->fakeRpc();
        $this->loadRoutes();
        $this->postJson('http://'.self::SOL.'/sol/api/send', ['tx' => $this->fx['transactions']['gift']['wire']])->assertOk()->assertJsonStructure(['signature']);
        $this->postJson('http://'.self::SOL.'/sol/api/send', ['tx' => $this->fx['captures']['gift']])->assertStatus(422);
        $this->postJson('http://'.self::SOL.'/sol/api/rpc', ['method' => 'sendTransaction', 'params' => []])->assertStatus(400);
        $this->postJson('http://'.self::SOL.'/sol/api/rpc', ['method' => 'getLatestBlockhash', 'params' => []])->assertOk()->assertJsonPath('result.value.blockhash', 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi');
        // slow wallets (resources/js/sol-wallet/send.mjs): expiry reads are allowed; sends go out with skipPreflight + maxRetries
        $this->postJson('http://'.self::SOL.'/sol/api/rpc', ['method' => 'getBlockHeight', 'params' => [['commitment' => 'confirmed']]])->assertOk();
        $this->postJson('http://'.self::SOL.'/sol/api/rpc', ['method' => 'isBlockhashValid', 'params' => ['GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi', ['commitment' => 'confirmed']]])->assertOk();
        $sends = collect(Http::recorded())->map(fn ($p) => $p[0]->data())->where('method', 'sendTransaction')->values();
        $this->assertCount(1, $sends);
        $this->assertTrue($sends[0]['params'][1]['skipPreflight']);
        $this->assertSame(5, $sends[0]['params'][1]['maxRetries']);
        // the same signed bytes again (re-broadcast while waiting): accepted, same signature
        $again = $this->postJson('http://'.self::SOL.'/sol/api/send', ['tx' => $this->fx['transactions']['gift']['wire'], 'skipPreflight' => true])->assertOk();
        $this->assertSame('SIG-'.substr(md5($sends[0]['params'][0]), 0, 8), $again->json('signature'));
    }

    // ------------------------------------------------------------------------------------------ builders (F6)

    private const BUILDERS = 'M321R6gKLpsyz8Y4YouG4yTSqboYirVH93dwxdcaAja';

    private function builderTables(): void
    {
        Schema::table('flovatar_templates', function (Blueprint $t) {
            $t->integer('series')->default(1);
            $t->integer('burned')->default(0);
            $t->integer('max_mintable')->default(0);
            $t->string('flow_address')->nullable();
            $t->timestamps();
        });
        // the Likee builder's Flow data (dust series / templates version: MySQL-only SQL) is not what these tests check
        $this->app->bind(\App\Http\Controllers\DustBuilderController::class, fn () => new class
        {
            public function __invoke()
            {
                return view('builder-dust')->with(['templatesScript' => '/templates/dust.js', 'series' => collect()]);
            }
        });
    }

    private function builderConfig(bool $on, array $extra = []): array
    {
        return $extra + ['solana_builders.enabled' => $on, 'solana_builders.program' => self::BUILDERS, 'solana_market.enabled' => false];
    }

    public function test_builders_off_the_flow_only_note_stays(): void
    {
        $this->builderTables();
        $this->loadRoutes($this->builderConfig(false));
        foreach (['/builder', '/builder/flobot', '/flobot/builder', '/builder/dust'] as $path) {
            $html = (string) $this->get('http://'.self::SOL.$path)->assertOk()->getContent();
            $this->assertStringContainsString('This feature lives on Flow', $html, $path);
            $this->assertStringNotContainsString('data-sol-page="builder"', $html, $path);
        }
        $this->get('http://'.self::SOL.'/dust/claim')->assertNotFound();
        $this->assertStringNotContainsString('"builders":{', (string) $this->get('http://'.self::SOL.'/flovatars/15')->getContent());
    }

    public function test_builders_on_the_solana_builders_win_over_the_flow_only_list(): void
    {
        $this->builderTables();
        $this->loadRoutes($this->builderConfig(true));
        $this->assertSame('sol.builder', $this->routeName('http://'.self::SOL.'/builder'));
        $this->assertSame('sol.builder.flobot', $this->routeName('http://'.self::SOL.'/builder/flobot'));
        $this->assertSame('sol.builder.dust', $this->routeName('http://'.self::SOL.'/builder/dust'));
        $this->assertSame('sol.dust.claim', $this->routeName('http://'.self::SOL.'/dust/claim'));
        foreach (['/builder' => 'builderData', '/builder/flobot' => 'flobotBuilderData', '/flobot/builder' => 'flobotBuilderData', '/builder/dust' => 'dustBuilderData'] as $path => $component) {
            $html = (string) $this->get('http://'.self::SOL.$path)->assertOk()->getContent();
            $this->assertStringNotContainsString('This feature lives on Flow', $html, $path);
            $this->assertStringContainsString('x-data="'.$component, $html, $path);           // the Flow builder view, reused
            $this->assertStringContainsString('<div hidden data-sol-page="builder"', $html, $path); // a hidden marker, no extra UI
            $this->assertStringNotContainsString('sol-builder-bar', $html, $path);
            $this->assertStringNotContainsString('data-builder-info', $html, $path.': the Flow "How this builder works" box states Flow contract rules');
            $this->assertStringContainsString('"templatesOrigin":""', $html, $path);           // template data + art from this site
            $this->assertStringContainsString('"builders":{"program":"'.self::BUILDERS.'"', $html, $path);
            $this->assertLessThan(strpos($html, '<body'), (int) strpos($html, 'js/sol-site.js'), $path); // in <head>: mixins before app.js starts Alpine
            $this->assertStringNotContainsString('api-key', $html, $path);
        }
        $this->get('http://'.self::SOL.'/dust/claim')->assertRedirect('/dust');                  // the drip lives on W1's ĐUST page
        $this->assertStringContainsString('"getDust":"https:\\/\\/jup.ag"', (string) $this->get('http://'.self::SOL.'/builder')->getContent()); // market off: Jupiter
        $this->loadRoutes($this->builderConfig(true, ['solana_market.enabled' => true, 'solana_market.host' => self::SOL]));
        $this->assertStringContainsString('"getDust":"\\/get-dust"', (string) $this->get('http://'.self::SOL.'/builder')->getContent());
        // the item page passes the attributes the customisations need (name / flags)
        $this->fakeRpc();
        $this->assertStringContainsString('"attributes":{', (string) $this->get('http://'.self::SOL.'/flovatars/15')->getContent());
    }

    /** Luca 7 Dec: builder thumbnails were this site's art for another site's template ids. Data and art share one origin. */
    public function test_builder_template_data_and_art_come_from_the_same_origin(): void
    {
        $this->builderTables();
        $this->loadRoutes($this->builderConfig(true));
        $html = (string) $this->get('http://'.self::SOL.'/builder')->getContent();
        $this->assertMatchesRegularExpression('#<script src="/templates/data/series1\.js#', $html);   // this site's data…
        $this->assertStringContainsString('"templatesOrigin":""', $html);                              // …and this site's art
        // the layout renders like the Flow (testnet) builder: Flow route name for this request only
        $this->assertMatchesRegularExpression('/<body class="header-transparent/', $html);
        $this->assertStringContainsString('class="active " id="nav-builder"', $html);
        $this->assertSame('http://'.self::SOL.'/builder', route('sol.builder'));
        config(['solana_builders.templates_origin' => 'https://origin.example.test']);
        foreach (['/builder' => 'series1', '/builder/flobot' => 'flobot'] as $path => $set) {
            $html = (string) $this->get('http://'.self::SOL.$path)->getContent();
            $this->assertStringContainsString('<script src="https://origin.example.test/templates/data/'.$set.'.js', $html, $path);
            $this->assertStringContainsString('"templatesOrigin":"https:\/\/origin.example.test"', $html, $path);
        }
        $this->assertSame('', (require base_path('config/solana_builders.php'))['templates_origin']); // default: none
    }

    public function test_builders_on_the_flow_host_is_unchanged(): void
    {
        $this->builderTables();
        $this->loadRoutes($this->builderConfig(false));
        $before = (string) $this->get('http://'.self::FLOW.'/builder')->assertOk()->getContent();
        $this->loadRoutes($this->builderConfig(true));
        $this->assertSame('builder', $this->routeName('http://'.self::FLOW.'/builder'));
        $after = (string) $this->get('http://'.self::FLOW.'/builder')->assertOk()->getContent();
        $strip = fn ($h) => preg_replace('/name="csrf-token" content="[^"]*"|_token" value="[^"]*"|nonce="[^"]*"/', '', $h);
        $this->assertSame($strip($before), $strip($after));
        $this->assertStringNotContainsString('SOL_SITE', $after);
        $this->get('http://'.self::FLOW.'/dust/claim')->assertNotFound();
    }

    public function test_relay_allows_the_builders_and_tcmp_only_when_their_flags_are_on(): void
    {
        $w = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-builders-relay.json')), true)['wires'];
        $this->fakeRpc();
        $send = fn (string $wire) => $this->postJson('http://'.self::SOL.'/sol/api/send', ['tx' => $wire]);

        $this->loadRoutes($this->builderConfig(false));
        foreach (['mint_likee', 'claim_drip', 'set_name', 'tcmp'] as $n) {
            $send($w[$n])->assertStatus(422)->assertJsonFragment(['error' => 'refused: instruction outside the allowed programs']);
        }
        $send($this->fx['transactions']['gift']['wire'])->assertOk();

        $this->loadRoutes($this->builderConfig(true, ['solana_builders.program' => 'BuwUzZezhJSsbQaB1vvcCQiy5GBKW7To7SAnUae1SZkS'])); // the wires' program (first devnet instance)
        foreach (['mint_likee', 'claim_drip', 'set_name'] as $n) {
            $send($w[$n])->assertOk()->assertJsonStructure(['signature']);   // builders + Token-2022 / ATA helpers
        }
        // helpers alone (an ATA create, no builders / flovatar / mpl-core instruction) are not relayed
        $send($w['ata_only'])->assertStatus(422)->assertJsonFragment(['error' => 'refused: no allowed instruction']);
        $send($w['tcmp'])->assertStatus(422);

        $this->loadRoutes($this->builderConfig(false, ['solana_market.enabled' => true, 'solana_market.host' => self::SOL]));
        $send($w['tcmp'])->assertOk()->assertJsonStructure(['signature']);   // market on: Tensor TCMP
        $send($w['mint_likee'])->assertStatus(422);
        [$main, $helpers] = \App\Http\Controllers\Solana\ApiController::relayPrograms();
        $this->assertContains('TCMPhJdwDryooaGtiocG1u3xcYbRpiJzb283XfCZsDp', $main);
        $this->assertSame([], $helpers);
    }

    // ------------------------------------------------------------------------------------------ Likee + titles + composed art

    public function test_likee_route_title_and_composed_art(): void
    {
        $this->loadRoutes();
        $this->assertSame('sol.collectible', $this->routeName('http://'.self::SOL.'/collectibles/807'));
        $this->assertSame('sol.collectible.addr', $this->routeName('http://'.self::SOL.'/collectibles/807/0x01cf0e2f2f715450'));
        $this->assertSame('sol.image.composed', $this->routeName('http://'.self::SOL.'/sol/image/collectible/807.svg'));
        $this->assertNotSame('sol.collectible', $this->routeName('http://'.self::FLOW.'/collectibles/807/0x01cf0e2f2f715450'));
        // a Flow-address URL of a Likee stays on the Solana host (no address redirect to Flow)
        $this->assertNull(\App\Support\CrossChain::redirectFor(Request::create('http://'.self::SOL.'/collectibles/807/0x01cf0e2f2f715450')));

        // title: on-chain name attribute, else the part after " · " of the Core name, else a Core name without "#", else Flow
        $T = fn (array $item, ?object $flow = null) => \App\Http\Controllers\Solana\ItemController::title($item, $flow);
        $this->assertSame('Lumen Builder', $T(['name' => 'Flovatar #6721 · Lumen Builder', 'attributes' => ['name' => 'Lumen Builder']]));
        $this->assertSame('Lulu', $T(['name' => 'Stardust Collectible #807 · Lulu', 'attributes' => []]));
        $this->assertSame('', $T(['name' => 'Flovatar #12', 'attributes' => []]));
        $this->assertSame('Old Flow name', $T(['name' => 'Flovatar #12', 'attributes' => []], (object) ['name' => 'Old Flow name']));

        // composed art from template attributes (builder mints have no Flow row)
        DB::table('flovatar_templates')->insert([['flow_id' => 55, 'svg' => '<g id="body"/>'], ['flow_id' => 311, 'svg' => '<g id="hair"/>'], ['flow_id' => 387, 'svg' => '<g id="hat"/>'], ['flow_id' => 633, 'svg' => '<g id="fb"/>']]);
        $svg = \App\Chain\Solana\Art::composedSvg('flovatar', ['body' => '55', 'hair' => '311', 'facial_hair' => '0'], ['hat' => ['template_id' => 387]]);
        $this->assertStringContainsString('<g id="body"/><g id="hair"/><g id="hat"/></svg>', $svg);
        $this->assertStringContainsString('fill="#000"', \App\Chain\Solana\Art::composedSvg('flobot', ['body' => '633']));
        $this->assertNull(\App\Chain\Solana\Art::composedSvg('flovatar', []));
        Schema::create('dust_series', function (Blueprint $t) { $t->increments('id'); $t->unsignedBigInteger('flow_id'); $t->text('svg_prefix')->nullable(); $t->text('svg_suffix')->nullable(); $t->json('layers')->nullable(); $t->timestamps(); });
        Schema::create('dust_templates', function (Blueprint $t) { $t->increments('id'); $t->unsignedBigInteger('flow_id'); $t->integer('dust_series_id'); $t->string('name')->nullable(); $t->longText('svg')->nullable(); $t->timestamps(); });
        DB::table('dust_series')->insert(['id' => 9, 'flow_id' => 1, 'svg_prefix' => '<svg likee>', 'svg_suffix' => '</svg>']);
        DB::table('dust_templates')->insert([['flow_id' => 34, 'dust_series_id' => 1, 'svg' => '<g l2/>'], ['flow_id' => 47, 'dust_series_id' => 1, 'svg' => '<g l3/>']]);
        $this->assertSame('<svg likee><g l2/><g l3/></svg>', \App\Chain\Solana\Art::composedSvg('collectible', ['series' => '1', 'layer_2' => '34', 'layer_3' => '47']));
        $this->assertSame('/sol/image/collectible/807.svg', \App\Chain\Solana\Art::itemImage('collectible', '807', true, false));
        $this->assertSame('/sol/image/flovatar/6721.svg', \App\Chain\Solana\Art::itemImage('flovatar', '6721', true, false));

        // a Likee still on Flow: the "On Flow" card with the Flow URL shape /collectibles/{id}/{address}
        DB::table('dust_collectibles')->insert(['flow_id' => 5, 'name' => 'Lulu', 'flow_address' => '0x01cf0e2f2f715450']);
        $this->fakeRpc();
        $html = (string) $this->get('http://'.self::SOL.'/collectibles/5')->assertOk()->getContent();
        $this->assertStringContainsString('data-sol-onflow', $html);
        $this->assertStringContainsString('/collectibles/5/0x01cf0e2f2f715450" data-flow-link', $html);
        $this->assertStringContainsString('Stardust Collectibles', $html);
        $this->assertStringContainsString('<span class="sol-item__name" data-sol-name>Lulu</span>', $html);
    }

    // ------------------------------------------------------------------------------------------ several instances

    /**
     * The site indexes the portal instance 5x55… AND the builders instance M321R6… (devnet: two deployments of the flovatar
     * program, each with its own 5 collections). Real devnet bytes: Flovatar #24 minted from the builder UI by the QA
     * wallet (tests/Fixtures/sol-builders-devnet.json) next to the portal instance's #15.
     */
    public function test_two_instances_items_carry_their_program_and_its_pdas(): void
    {
        $bx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-builders-devnet.json')), true);
        $over = [];
        foreach ($bx['accounts'] as $a) {
            $over[$a['address']] = $a;
        }
        $this->seedFlow();
        DB::table('flovatars')->insert(['flow_id' => 24, 'name' => 'Flow testnet twin', 'svg' => '<g id="face-24"/>', 'flow_address' => '0x0000000000000024']);
        $this->fakeRpc($over);
        $this->loadRoutes(['solana_chain.extra_programs' => [self::BUILDERS]]);

        // instances: default first; the extra one's collections are its PDAs ["collection", kind]
        $this->assertSame(['5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', self::BUILDERS], Addresses::programs());
        $this->assertSame('flovatar', Addresses::kindOfCollection('BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan'));
        $this->assertSame(self::BUILDERS, Addresses::programOf('BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan'));
        $this->assertSame('5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', Addresses::programOf('GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg'));
        $this->assertSame('BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan', Addresses::collectionOf('flovatar', self::BUILDERS));
        $this->assertSame('GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg', Addresses::collectionOf('flovatar'));
        $this->assertSame('4hx25qVaXKKvvz5Vy6zxKbZi75i7nUWSxUmRcmAcq29f', Addresses::asset('flovatar', 24, self::BUILDERS));
        $this->assertSame('4xcR71jtzWpnp415rPpJCovBZwbRxAaVERsxWNbxhX3C', Addresses::catmap(self::BUILDERS));

        // the builders' item: its program + collection go to the page script (equip / gift / customise target M321R6…),
        // its slots are its own instance's Flobits, the Flow testnet row #24 is NOT its twin
        $html = (string) $this->get('http://'.self::SOL.'/flovatars/24')->assertOk()->getContent();
        $this->assertStringContainsString('"program":"'.self::BUILDERS.'","collection":"BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan"', $html);
        $this->assertStringContainsString('data-slot="hat" data-flobit="31000039"', $html);
        $this->assertStringNotContainsString('/flovatars/24/0x0000000000000024', $html);
        $row = DB::table('sol_assets')->where('address', '4hx25qVaXKKvvz5Vy6zxKbZi75i7nUWSxUmRcmAcq29f')->first();
        $this->assertSame('BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan', $row->collection);
        $this->assertSame(['31000039' => 'GyzKZL7qRaeua4pVWALpTxSk981EDbeQqBK6424X5H1B'],
            DB::table('sol_equips')->where('host_address', $row->address)->orderBy('flobit_flow_id')->pluck('flobit_address', 'flobit_flow_id')->map(fn ($v) => (string) $v)->all());
        $this->assertSame(['hat'], DB::table('sol_equips')->where('host_address', $row->address)->orderBy('slot')->pluck('slot')->all()); // builders catmap
        // the worn Flobit is held by the equip PDA of the BUILDERS program
        $this->assertSame(Addresses::equip($row->address, self::BUILDERS), (string) (\App\Chain\Solana\ChainReader::make()->asset('GyzKZL7qRaeua4pVWALpTxSk981EDbeQqBK6424X5H1B')['owner'] ?? ''));

        // the portal instance's item is unchanged: default program, its Flow twin, its own Flobits
        $html15 = (string) $this->get('http://'.self::SOL.'/flovatars/15')->assertOk()->getContent();
        $this->assertStringContainsString('"program":"5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K","collection":"GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg"', $html15);
        $this->assertStringContainsString('data-slot="hat" data-flobit="4611686018427388865" data-template="296"', $html15);

        // relay: both programs; market: the extra instance's collections too
        [$main] = \App\Http\Controllers\Solana\ApiController::relayPrograms();
        $this->assertContains(self::BUILDERS, $main);
        $this->assertContains('5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', $main);
        $this->assertArrayHasKey('BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan', \App\Services\SolanaMarket\Market::make()->collections());
        $this->assertArrayHasKey('GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg', \App\Services\SolanaMarket\Market::make()->collections());

        // showroom: the builders' #24 is listed on its own (not joined to the Flow testnet #24)
        $show = Showroom::query('flovatar', 'solana', '', 'newest', 1, 50);
        $this->assertContains('24', array_column($show['items'], 'flow_id'));

        // kits / boosts take their rarity from the program's raritymap (testnet's kit templates 75/76 have none):
        // real devnet bytes, what mint_flobot checks
        $rm = \App\Chain\Solana\RarityMap::load(null, self::BUILDERS);
        $this->assertSame('B7eQ75gryD6sSaP6UF3eJJ3e6DJrqNx3yLJwUJqZtHyi', \App\Chain\Solana\RarityMap::address(self::BUILDERS));
        $this->assertSame(['common', 'epic', 'rare', 'epic', 'legendary', null], [$rm->rarity(75), $rm->rarity(76), $rm->rarity(36), $rm->rarity(37), $rm->rarity(38), $rm->rarity(999999)]);
    }

    public function test_prune_drops_rows_of_collections_no_longer_configured(): void
    {
        $row = fn ($addr, $coll, $id) => ['address' => $addr, 'kind' => 'flovatar', 'flow_id' => $id, 'collection' => $coll, 'owner' => 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht', 'holder' => 'wallet', 'burnt' => false];
        DB::table('sol_assets')->insert([$row('A1', 'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg', 15), $row('B1', 'BxVkN8KHFVvavdm9s53nmvY6xqnyE7nwunFZrKPHVwan', 24)]);
        DB::table('sol_equips')->insert(['host_address' => 'B1', 'host_kind' => 'flovatar', 'host_flow_id' => 24, 'slot' => 'hat', 'flobit_flow_id' => 1, 'flobit_address' => 'B2', 'template_id' => 1]);
        config(['solana_chain.extra_programs' => [], 'solana_builders.enabled' => false]);
        $this->assertSame(['assets' => 1, 'equips' => 1, 'listings' => 0, 'events' => 0], Indexer::prune());
        $this->assertSame(['A1'], DB::table('sol_assets')->pluck('address')->all());
    }

    public function test_one_instance_when_no_extra_program_and_builders_join_automatically(): void
    {
        config(['solana_chain.extra_programs' => [], 'solana_builders.enabled' => false]);
        $this->assertSame(['5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K'], Addresses::programs());
        $this->assertCount(5, Addresses::collections());
        $this->assertSame([], Addresses::extraCollections());
        // builders on with another program: that program is indexed too; same program (mainnet): nothing added
        config(['solana_builders.enabled' => true, 'solana_builders.program' => self::BUILDERS]);
        $this->assertSame(['5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', self::BUILDERS], Addresses::programs());
        $this->assertCount(10, Addresses::collections());
        config(['solana_builders.program' => '5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K']);
        $this->assertSame(['5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K'], Addresses::programs());
        // the relay accepts the Ed25519 precompile as a helper (buy_pack verifies the site's reservation in the same tx)
        [, $helpers] = \App\Http\Controllers\Solana\ApiController::relayPrograms();
        $this->assertContains('Ed25519SigVerify111111111111111111111111111', $helpers);
    }

    public function test_remote_templates_for_the_builders_instance(): void
    {
        config(['solana_builders.templates_origin' => 'https://origin.example.test/', 'solana_chain.extra_programs' => [self::BUILDERS]]);
        Http::fake([
            'origin.example.test/api/image/template/387' => Http::response(config('flovatar.svgOpen').'<g id="hat-387"/>'.config('flovatar.svgClose')),
            'origin.example.test/builder/dust' => Http::response("<script>\n window.series = [{\"flow_id\":1,\"name\":\"Psyche Likee\",\"svg_prefix\":\"<svg>\",\"svg_suffix\":\"</svg>\",\"layers\":{\"2\":{\"name\":\"Legs\"}}}];\n</script>"),
            'origin.example.test/templates/data/dust.js' => Http::response('window.templates = [{"flow_id":7,"dust_series_id":1,"name":"Paws","layer":2,"svg":"<g id=\"paws\"/>"},{"flow_id":8,"dust_series_id":2,"name":"Other","layer":2,"svg":""}];'),
        ]);
        $this->assertSame('https://origin.example.test/templates/data/series1.js', \App\Chain\Solana\RemoteTemplates::script('/templates/data/series1.js?v=abc'));
        $this->assertSame('/elsewhere.js', \App\Chain\Solana\RemoteTemplates::script('/elsewhere.js'));
        $this->assertSame('<g id="hat-387"/>', \App\Chain\Solana\RemoteTemplates::templateSvg(387));
        $this->assertSame('Psyche Likee', \App\Chain\Solana\RemoteTemplates::likeeSeriesRow(1)['name']);
        $this->assertSame([7 => ['name' => 'Paws', 'layer' => 2, 'svg' => '<g id="paws"/>']], \App\Chain\Solana\RemoteTemplates::dustTemplates(1));
        // art: the builders instance composes from the origin; the default instance keeps this site / SOLANA_CHAIN_ART_HOST
        $this->assertSame('https://origin.example.test/api/image/template/5', \App\Chain\Solana\Art::templateImage(5, self::BUILDERS));
        $this->assertSame('/api/image/template/5', \App\Chain\Solana\Art::templateImage(5));
        $this->assertStringContainsString('<g id="paws"/>', (string) \App\Chain\Solana\Art::composedSvg('collectible', ['series' => '1', 'layer_2' => '7'], [], self::BUILDERS));
        $this->assertStringContainsString('<g id="hat-387"/>', (string) \App\Chain\Solana\Art::composedSvg('flovatar', ['body' => '387'], [], self::BUILDERS));
    }
}
