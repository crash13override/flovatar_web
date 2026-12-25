<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Models\Flovatar;
use App\Models\FlovatarComponent;
use App\Support\MarketSweep;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * Marketplace cart + sweep (Flow Wallet): GET /api/v2/marketplace/sweep (App\Support\MarketSweep) returns the cheapest
 * open FLOW listings that match the filters, with the same hiding rules as the marketplace list; the cart markup
 * (partials/v2/market-cart) is on the marketplace, item, Flobit type and Upgrader pages while site v2 is on.
 */
class MarketCartTest extends TestCase
{
    private const SELLER = '0xc327c7079fd1b4a3';

    private const BLOCKED = '0x0c7deb7a0c9cb424';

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
            'flovatar.blockedAddresses' => [self::BLOCKED],
            'stealth.features.site_v2' => 'on',
            'solana_site.hosts' => [],
        ]);
        DB::purge();
        Cache::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        $this->schema();
        $this->seedRows();
    }

    private function schema(): void
    {
        Schema::create('flovatars', function (Blueprint $t) {
            $t->increments('id');
            $t->string('name')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->integer('rare_count')->default(0);
            $t->integer('epic_count')->default(0);
            $t->integer('legendary_count')->default(0);
            $t->timestamps();
        });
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
        Schema::create('flovatar_components', function (Blueprint $t) {
            $t->increments('id');
            $t->integer('flovatar_template_id')->nullable();
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->integer('mint')->default(0);
            $t->timestamps();
        });
        Schema::create('sale_offers', function (Blueprint $t) {
            $t->increments('id');
            $t->integer('item_id');
            $t->string('item_type');
            $t->unsignedBigInteger('flow_id')->nullable();
            $t->string('flow_address')->nullable();
            $t->json('flow_metadata')->nullable();
            $t->float('price')->default(0);
            $t->boolean('is_completed')->default(false);
            $t->boolean('is_dapper')->default(false);
            $t->string('listing_id')->nullable();
            $t->string('currency', 16)->nullable();
            $t->timestamps();
        });
        Schema::create('sales', function (Blueprint $t) {
            $t->increments('id');
            $t->integer('item_id');
            $t->string('item_type');
            $t->decimal('price', 12, 2)->default(0);
            $t->string('transaction_id')->nullable();
            $t->timestamp('completed_at')->nullable();
            $t->string('flow_buyer_address')->nullable();
            $t->string('flow_seller_address')->nullable();
            $t->boolean('is_dapper')->default(false);
            $t->string('currency', 16)->nullable();
            $t->timestamps();
        });
        Schema::create('flagged_items', function (Blueprint $t) {
            $t->increments('id');
            $t->string('item_type');
            $t->unsignedBigInteger('flow_id');
            $t->timestamps();
        });
    }

    private function seedRows(): void
    {
        // templates (id = flow_id + 1000 to catch id/flow_id mix-ups): common hat s1, common hat s2, rare background s1,
        // common body s1 (not an Upgrader layer), common boost (not a Flobit)
        foreach ([[10, 'Bucket', 'hat', 'common', '1'], [11, 'Cap', 'hat', 'common', '2'], [12, 'Waves', 'background', 'rare', '1'],
            [13, 'Body', 'body', 'common', '1'], [14, 'Boost', 'boost', 'common', '1']] as [$fid, $name, $cat, $rar, $series]) {
            DB::table('flovatar_templates')->insert(['id' => $fid + 1000, 'flow_id' => $fid, 'name' => $name, 'category' => $cat, 'rarity' => $rar, 'series' => $series]);
        }
        $n = 0;
        $flobit = function (int $flowId, int $tplFlowId, float $price, array $over = []) use (&$n) {
            $n++;
            DB::table('flovatar_components')->insert(['id' => $n, 'flow_id' => $flowId, 'flovatar_template_id' => $tplFlowId + 1000, 'mint' => $n]);
            DB::table('sale_offers')->insert($over + ['item_id' => $n, 'item_type' => FlovatarComponent::class, 'flow_id' => $flowId,
                'flow_address' => self::SELLER, 'price' => $price]);
        };
        $flobit(101, 10, 3.0);
        $flobit(102, 10, 1.5);
        $flobit(103, 10, 11.99);
        $flobit(104, 11, 1.0);                                   // series 2
        $flobit(105, 12, 2.0);                                   // rare background
        $flobit(106, 13, 0.5);                                   // body: not a layer
        $flobit(107, 14, 0.1);                                   // boost: never a "Flobit"
        $flobit(108, 10, 0.2, ['is_dapper' => true]);            // Dapper listing
        $flobit(109, 10, 0.3, ['is_completed' => true]);         // sold
        $flobit(110, 10, 0.4, ['flow_address' => self::BLOCKED]); // blocklisted seller
        $flobit(111, 10, 0.6, ['currency' => 'DUST']);           // ĐUST row
        $flobit(112, 10, 0.7);
        DB::table('flagged_items')->insert(['item_type' => FlovatarComponent::class, 'flow_id' => 112]); // flagged
        DB::table('flovatars')->insert([['id' => 1, 'flow_id' => 21, 'name' => 'Ada', 'rare_count' => 1], ['id' => 2, 'flow_id' => 22, 'name' => '', 'rare_count' => 0]]);
        DB::table('sale_offers')->insert([
            ['item_id' => 1, 'item_type' => Flovatar::class, 'flow_id' => 21, 'flow_address' => self::SELLER, 'price' => 999],
            ['item_id' => 2, 'item_type' => Flovatar::class, 'flow_id' => 22, 'flow_address' => self::SELLER, 'price' => 50],
        ]);
    }

    private function ids(array $q): array
    {
        return array_column(MarketSweep::find($q)['items'], 'id');
    }

    public function test_sweep_api_returns_cheapest_open_flow_listings_with_item_data(): void
    {
        $res = $this->get('/api/v2/marketplace/sweep?kind=flobit&count=3')->assertOk();
        $this->assertStringContainsString('s-maxage=60', (string) $res->headers->get('Cache-Control'));
        // count 3 -> up to 3 x 2 + 20 candidates (stale ones are dropped by the on-chain check in the browser)
        $this->assertSame(['106', '104', '102', '105', '101', '103'], array_column($res->json('items'), 'id'));
        $this->assertSame(6, $res->json('matching'));
        $first = $res->json('items.1');
        $this->assertSame(['kind' => 'flobit', 'id' => '104', 'seller' => self::SELLER, 'price' => 1, 'name' => 'Cap', 'rarity' => 'common',
            'category' => 'hat', 'templateId' => '11', 'series' => 2, 'mint' => 4, 'thumb' => '/api/image/template/11'], $first);
        // float32 column: 11.99 comes back rounded to 6 decimals
        $this->assertSame(11.99, collect($res->json('items'))->firstWhere('id', '103')['price']);
    }

    public function test_sweep_filters_rarity_slot_design_series_layers_and_max_price(): void
    {
        $this->assertSame(['104', '102', '101', '103'], $this->ids(['rarity' => 'common', 'category' => 'hat']));
        $this->assertSame(['105'], $this->ids(['rarity' => 'rare']));
        $this->assertSame(['102', '101', '103'], $this->ids(['templateid' => '10']));
        $this->assertSame(['102', '101', '103'], $this->ids(['rarity' => 'common', 'layers' => '1', 'series' => '1']));
        $this->assertSame(['106', '104', '102'], $this->ids(['maxprice' => '1.5']));
        $this->assertSame(['106'], $this->ids(['category' => 'body']));
        $this->assertSame(['107'], $this->ids(['category' => 'boost']), 'an explicit slot may be any component category');
        $this->assertSame([], $this->ids(['templateid' => '999']));
    }

    public function test_sweep_flovatars_and_rarity(): void
    {
        $all = MarketSweep::find(['kind' => 'flovatar', 'count' => 5]);
        $this->assertSame(['22', '21'], array_column($all['items'], 'id'));
        $this->assertSame('Flovatar #22', $all['items'][0]['name']);
        $this->assertSame('/api/image/22', $all['items'][0]['thumb']);
        $this->assertSame(['21'], $this->ids(['kind' => 'flovatar', 'rarity' => 'rare']));
        $this->assertSame(['22'], $this->ids(['kind' => 'flovatar', 'rarity' => 'common']));
    }

    public function test_sweep_params_are_clamped(): void
    {
        $p = MarketSweep::params(['kind' => 'x', 'count' => '5000', 'maxprice' => '-1', 'rarity' => 'mythic', 'category' => 'hat;drop', 'templateid' => '1e3', 'series' => '2', 'layers' => '1']);
        $this->assertSame(['kind' => 'flobit', 'count' => 100, 'max' => null, 'rarity' => null, 'category' => null, 'template' => null, 'series' => 2, 'layers' => true], $p);
        $this->assertSame(1, MarketSweep::params(['count' => '0'])['count']);
    }

    public function test_marketplace_page_has_cart_markup_when_site_v2_is_on(): void
    {
        $html = $this->get('/marketplace')->assertOk()->getContent();
        foreach (['data-cart="panel"', 'data-cart="tools"', 'data-cart="add"', 'data-cart="sweep"', 'Sweep the floor', 'Review &amp; buy',
            'Cart and sweep work with Flow Wallet'] as $needle) {
            $this->assertStringContainsString($needle, $html);
        }
        $this->assertStringNotContainsString('lang="it"', $html);

        config(['stealth.features.site_v2' => 'off']);
        $html = $this->get('/marketplace')->assertOk()->getContent();
        $this->assertStringNotContainsString('data-cart="panel"', $html);
        $this->assertStringNotContainsString('data-cart="add"', $html);
    }
}
