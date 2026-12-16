<?php

namespace Tests\Feature;

use App\Http\Controllers\SolanaSeoController;
use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Support\CrossChain;
use App\Support\SolanaData;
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
 * W1 slice 4 (docs/SOLANA-SITE.md §Solana home, §ĐUST, rankings, activity, alternates): the Solana homepage section, the
 * ĐUST page wallet panel + drip (FlovatarInbox rule of the builders program, P1 spec v1), rankings, /transactions on the
 * Solana host from sol_events, item alternates and Solana item pages in the Solana sitemap. Fake RPC (Http::fake).
 */
class SolanaW1DataTest extends TestCase
{
    private const SOL = 'solana.example.test';

    private const SOL_URL = 'http://'.self::SOL;

    private const W1 = 'F2XDqTb3cqTHrB2Y8dQ3UjVyRTWQ8e7RPnqVxXKuGuVK';

    private const W2 = 'CfxpWGoF8egmRM4NMs4TsuCuxe42vmzP1nQVoXUzbdcB';

    private const MINT = 'GoviB1iy2QY5kq9wxw7raKGoAdFc9FHHFsnZaWUpY5C5';

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        config([
            'database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array', 'cache.default' => 'array', 'headless.enabled' => false, 'app.banner' => '',
            'services.flow.network' => 'testnet', 'render.legacy_fallback' => false,
            'portal.enabled' => false, 'portal.host' => '', 'portal.privy.app_id' => '',
            'solana_site.hosts' => [self::SOL], 'solana_site.url' => '', 'solana_site.flow_url' => '', 'solana_site.force_v2' => true,
            'solana_site.noindex' => true, 'solana_site.home_v2' => true, 'solana_site.flow_pill' => false,
            'solana_nav.welcome' => false, 'solana_islands.enabled' => false, 'solfub.enabled' => false, 'solana_market.enabled' => false,
            'solana_chain.rpc_url' => 'https://rpc.example.test/?api-key=secret', 'solana_chain.helius_key_file' => '',
            'solana_chain.flovatar_program' => '5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K', 'solana_chain.art_host' => '',
            'solana_chain.webhook_secret' => '', 'solana_chain.das' => true,
            'solana_dust.mint' => self::MINT, 'solana_dust.claim' => false,
            'stealth.features' => ['passkey' => null, 'dust_market' => null, 'quests' => null, 'swap' => null, 'terrakit' => null,
                'islands' => null, 'fub' => null, 'rewind' => null, 'site_v2' => null],
            'flovatar.dustSwap.enabled' => false, 'terrakit.check_enabled' => false,
        ]);
        DB::purge();
        Cache::flush();
        $this->withoutMiddleware(ThrottleRequestsPerRoute::class);
        foreach (['flovatars', 'flobots', 'dust_collectibles'] as $table) {
            Schema::create($table, function (Blueprint $t) {
                $t->increments('id');
                $t->string('name')->nullable();
                $t->longText('svg')->nullable();
                $t->unsignedBigInteger('flow_id')->nullable();
                $t->string('flow_address')->nullable();
                $t->json('flow_metadata')->nullable();
                $t->timestamps();
            });
        }
        (require base_path('database/migrations/2026_12_07_200001_create_sol_chain_tables.php'))->up();
        $this->fakeRpc();
    }

    private function loadRoutes(array $config = []): void
    {
        config($config + ['solana_chain.enabled' => true]);
        Route::setRoutes(new RouteCollection);
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function fakeRpc(): void
    {
        Http::fake(['rpc.example.test/*' => function ($req) {
            $b = $req->data();
            $tokenAcc = fn (string $owner) => base64_encode(\App\Support\SolFub::b58decode(self::MINT).\App\Support\SolFub::b58decode($owner).str_repeat("\0", 101));
            $result = match ($b['method']) {
                'getTokenSupply' => ['context' => ['slot' => 1], 'value' => ['amount' => '123456700000000', 'decimals' => 8]],
                'getTokenAccountsByOwner' => ['context' => ['slot' => 1], 'value' => $b['params'][0] === self::W1
                    ? [['pubkey' => 'x', 'account' => ['data' => ['parsed' => ['info' => ['tokenAmount' => ['amount' => '250000000000']]]]]]] : []],
                'getTokenLargestAccounts' => ['context' => ['slot' => 1], 'value' => [
                    ['address' => '7Np41oeYqPefeNQEHSv1UDhYrehxin3NStELsSKCT4K2', 'amount' => '900000000000'],
                    ['address' => '9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin', 'amount' => '250000000000'],
                    ['address' => 'So11111111111111111111111111111111111111112', 'amount' => '0']]],
                'getMultipleAccounts' => ['context' => ['slot' => 1], 'value' => [
                    ['owner' => 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb', 'data' => [$tokenAcc(self::W2), 'base64']],
                    ['owner' => 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb', 'data' => [$tokenAcc(self::W1), 'base64']]]],
                default => null,
            };

            return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => $result]);
        }]);
    }

    private function seedSol(): void
    {
        $asset = fn (int $id, string $owner, array $attrs, string $holder = 'wallet') => [
            'address' => substr(str_repeat((string) $id, 44), 0, 32).'Aa', 'kind' => 'flovatar', 'flow_id' => $id, 'owner' => $owner, 'holder' => $holder,
            'name' => 'Flovatar #'.$id, 'attrs' => json_encode($attrs), 'burnt' => false, 'created_at' => now(), 'updated_at' => now()];
        DB::table('sol_assets')->insert([
            $asset(12, self::W1, ['flow_id' => '12', 'rare' => '1', 'epic' => '0', 'legendary' => '0', 'last_drip' => '0']),
            $asset(16, self::W1, ['flow_id' => '16', 'rare' => '0', 'epic' => '0', 'legendary' => '1']),
            $asset(15, self::W2, ['flow_id' => '15', 'rare' => '0', 'epic' => '2', 'legendary' => '0', 'last_drip' => (string) (time() - 3600)]),
        ]);
        DB::table('sol_assets')->insert(['address' => 'BurntBurntBurntBurntBurntBurnt11', 'kind' => 'flovatar', 'flow_id' => 99, 'owner' => self::W2,
            'holder' => 'wallet', 'attrs' => json_encode(['legendary' => '6']), 'burnt' => true, 'created_at' => now(), 'updated_at' => now()]);
        $ev = fn (string $sig, string $type, int $id, string $owner, int $ago) => ['signature' => $sig, 'type' => $type, 'kind' => 'flovatar', 'flow_id' => $id,
            'asset_address' => substr(str_repeat((string) $id, 44), 0, 32).'Aa', 'block_time' => now()->subMinutes($ago), 'data' => json_encode(['owner' => $owner]),
            'source' => 'webhook', 'created_at' => now(), 'updated_at' => now()];
        DB::table('sol_events')->insert([
            $ev('sigClaim12', 'claim', 12, self::W1, 30),
            $ev('sigClaim15', 'claim', 15, self::W2, 20),
            $ev('sigXfer16', 'transfer', 16, self::W1, 10),
            $ev('sigEquip15', 'equip', 15, self::W2, 5),
        ]);
    }

    // ------------------------------------------------------------------ drip math (FlovatarInbox, builders.rs)

    public function test_drip_follows_the_flow_rule_of_the_builders_program(): void
    {
        $this->assertSame(0, SolanaData::rarityScoreE8(0, 0, 0));
        $this->assertSame(10000000000, SolanaData::rarityScoreE8(0, 0, 6), 'six legendary = 100');
        $this->assertSame(SolanaData::rarityScoreE8(0, 0, 6), SolanaData::rarityScoreE8(1, 0, 6), 'more than 6 counted: one rare dropped');
        $this->assertSame(intdiv(4 * 100 * 100000000, 744), SolanaData::rarityScoreE8(1, 0, 0));
        // P1 localnet smoke: a new common Flovatar paid 3,423.78 ĐUST for 1,248 days
        $this->assertSame(342377568000, SolanaData::dripAmountE8(1248, 0, 91447000));
        // the biggest case stays exact in 64 bits (u128 in the program)
        $this->assertSame(47095205000000, SolanaData::dripAmountE8(5000, 10000000000, 91447000));

        $start = 1688768515;
        $d = SolanaData::drip(['last_drip' => '0'], $start + 1248 * 86400 + 5);
        $this->assertTrue($d['known']);
        $this->assertSame(1248, $d['days']);
        $this->assertSame(342377568000, $d['amount_e8']);
        $one = SolanaData::drip(['last_drip' => (string) ($start + 100)], $start + 100 + 86400);
        $this->assertSame(0, $one['days'], 'exactly one day is not claimable yet (strictly more than one day)');
        $this->assertNotNull($one['next']);
        $this->assertFalse(SolanaData::drip(['rare' => '1'])['known'], 'no last_drip attribute yet: the program refuses');
        $this->assertSame('3,423.78', SolanaData::formatDust(342377568000));
    }

    // ------------------------------------------------------------------ homepage

    public function test_solana_home_shows_index_data_and_empty_states(): void
    {
        $this->loadRoutes();
        $html = $this->get(self::SOL_URL.'/')->assertOk()->getContent();
        $this->assertStringContainsString('data-sol-home', $html);
        $this->assertStringContainsString('data-empty="featured"', $html);
        $this->assertStringContainsString('data-empty="arrivals"', $html);
        $this->assertStringContainsString('data-portal-cta="solana-home"', $html);
        $this->assertStringContainsString('1,234,567', $html, 'ĐUST supply from getTokenSupply');

        Cache::flush();
        $this->seedSol();
        $html = $this->get(self::SOL_URL.'/')->assertOk()->getContent();
        $this->assertStringContainsString('data-sol-featured', $html);
        $this->assertStringNotContainsString('data-empty="featured"', $html);
        $this->assertMatchesRegularExpression('#<b>Flovatar \#(12|15|16)</b>#', $html);
        $this->assertStringContainsString('data-sol-arrivals', $html);
        $this->assertSame(2, substr_count($html, 'Via Portal'), 'one card per Portal claim');
        $this->assertStringNotContainsString('#99', $html, 'burnt items are never shown');

        // data pages off / Flow host: no Solana section
        $this->loadRoutes(['solana_chain.enabled' => false]);
        $this->assertStringNotContainsString('data-sol-home', $this->get(self::SOL_URL.'/')->getContent());
        $this->assertStringNotContainsString('data-sol-home', $this->get('http://localhost/')->getContent());
    }

    // ------------------------------------------------------------------ ĐUST page

    public function test_dust_page_panel_and_wallet_json(): void
    {
        $this->loadRoutes();
        $this->seedSol();
        $html = $this->get(self::SOL_URL.'/dust')->assertOk()->getContent();
        $this->assertStringContainsString('x-data="solDust"', $html);
        $this->assertStringContainsString('window.SOL_DUST = {"claim":false', $html);
        $this->assertStringContainsString('Claiming on Solana opens with the Flovatar builders.', $html);
        $this->assertStringNotContainsString('x-data="solDust"', $this->get('http://localhost/dust')->getContent(), 'Flow host untouched');

        $j = $this->getJson(self::SOL_URL.'/sol/api/dust/'.self::W1)->assertOk()->json();
        $this->assertSame('250000000000', $j['balance_e8']);
        $this->assertSame('2,500.00', $j['balance']);
        $this->assertSame(['12', '16'], array_column($j['flovatars'], 'flow_id'));
        $this->assertTrue($j['flovatars'][0]['drip']['known']);
        $this->assertGreaterThan(1000, $j['flovatars'][0]['drip']['days']);
        $this->assertFalse($j['flovatars'][1]['drip']['known'], '#16 has no last_drip yet');
        $this->assertSame($j['flovatars'][0]['drip']['amount_e8'], $j['claimable_e8']);
        $this->assertFalse($j['claim']);

        $w2 = $this->getJson(self::SOL_URL.'/sol/api/dust/'.self::W2)->json();
        $this->assertSame('0', $w2['balance_e8']);
        $this->assertSame(0, $w2['flovatars'][0]['drip']['days'], 'claimed an hour ago');

        config(['solana_dust.claim' => true]);
        $this->assertStringContainsString('window.SOL_DUST = {"claim":true,"program":"BuwUzZezhJSsbQaB1vvcCQiy5GBKW7To7SAnUae1SZkS"', $this->get(self::SOL_URL.'/dust')->getContent());
        $this->get(self::SOL_URL.'/sol/api/dust/not-an-address')->assertNotFound();
    }

    // ------------------------------------------------------------------ rankings + activity

    public function test_rankings(): void
    {
        $this->loadRoutes();
        $html = $this->get(self::SOL_URL.'/rankings')->assertOk()->getContent();
        $this->assertStringContainsString('data-empty="rarest"', $html);
        $this->assertStringContainsString('data-empty="collectors"', $html);

        Cache::flush();
        $this->seedSol();
        $html = $this->get(self::SOL_URL.'/rankings')->assertOk()->getContent();
        $this->assertSame(['16', '15', '12'], array_column(SolanaData::rarest(5), 'flow_id'), 'legendary > 2 epic > rare; burnt skipped');
        $this->assertSame([['owner' => self::W1, 'flovatar' => 2, 'total' => 2], ['owner' => self::W2, 'flovatar' => 1, 'total' => 1]], SolanaData::collectors());
        $this->assertSame([['owner' => self::W2, 'amount_e8' => '900000000000'], ['owner' => self::W1, 'amount_e8' => '250000000000']], SolanaData::dustHolders(), 'token account owners decoded, zero balances dropped');
        $this->assertStringContainsString('data-rank="collectors"', $html);
        $this->assertStringContainsString('data-rank="holders"', $html);
        $this->assertStringContainsString('9,000.00', $html);
        $this->assertNotSame(200, $this->get('http://localhost/rankings')->getStatusCode(), 'no rankings route on the Flow host');
    }

    public function test_transactions_on_the_solana_host_come_from_the_index(): void
    {
        // data pages off: still the Flow-only note
        $this->loadRoutes(['solana_chain.enabled' => false]);
        $this->assertStringContainsString('This feature lives on Flow', $this->get(self::SOL_URL.'/transactions')->getContent());

        $this->loadRoutes();
        $this->seedSol();
        $home = $this->get(self::SOL_URL.'/transactions')->assertOk()->getContent();
        $this->assertStringNotContainsString('This feature lives on Flow', $home);
        $this->assertStringContainsString('data-sol-arrivals', $home);

        $html = $this->get(self::SOL_URL.'/transactions/'.self::W1)->assertOk()->getContent();
        $this->assertStringContainsString('data-activity', $html);
        $this->assertSame(2, substr_count($html, '<tr data-type='), 'claim #12 + transfer #16 (W1)');
        $this->assertMatchesRegularExpression('#data-type="transfer".*data-type="claim"#s', $html, 'newest first');
        $this->assertStringContainsString('Arrived through the Portal', $html);
        $this->assertStringContainsString('href="/flovatars/16"', $html);

        $this->assertStringContainsString('data-empty="activity"', $this->get(self::SOL_URL.'/transactions/'.self::MINT)->getContent());
        $this->get(self::SOL_URL.'/transactions?address='.self::W2)->assertRedirect('/transactions/'.self::W2);
        $this->get(self::SOL_URL.'/transactions?address=0x27407eda8e2bb47c')->assertRedirect('https://testnet.flovatar.com/transactions/0x27407eda8e2bb47c');
        $this->assertStringContainsString('not a Solana or Flow address', $this->get(self::SOL_URL.'/transactions?address=nope')->getContent());
    }

    // ------------------------------------------------------------------ alternates + sitemap

    public function test_item_alternates_and_solana_items_in_the_sitemap_only_when_public(): void
    {
        $this->loadRoutes();
        $this->seedSol();
        $req = fn (string $url) => Request::create($url);
        $this->assertNull(CrossChain::alternateUrl($req('http://localhost/flovatars/12/0x27407eda8e2bb47c')), 'noindex on: nothing');

        config(['solana_site.noindex' => false]);
        $this->assertSame('https://'.self::SOL.'/flovatars/12', CrossChain::alternateUrl($req('http://localhost/flovatars/12/0x27407eda8e2bb47c')));
        $this->assertSame('https://testnet.flovatar.com/components/7', CrossChain::alternateUrl($req(self::SOL_URL.'/components/7')));
        $this->assertNull(CrossChain::alternateUrl($req('http://localhost/flovatars/12/0x27407eda8e2bb47c/download/svg')));
        // W2 slice 3: the Solana host has a Likee item page now (sol.collectible)
        $this->assertSame('https://'.self::SOL.'/collectibles/3', CrossChain::alternateUrl($req('http://localhost/collectibles/3/0x27407eda8e2bb47c')));
        $this->assertNull(CrossChain::alternateUrl($req('http://localhost/privacy')));

        // in the layout head (a probe route registered first: the item controllers need the full item tables)
        Route::setRoutes(new RouteCollection);
        Route::get('flobots/{id}', fn () => view('privacy'))->middleware('web');
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
        $this->assertNull(CrossChain::alternateUrl($req('http://localhost/flovatars/12/x/probe-alt')), '4 segments: not an item page');
        $this->assertStringContainsString('<link rel="alternate" href="https://'.self::SOL.'/flobots/4" data-chain-alternate="solana" />', $this->get('http://localhost/flobots/4')->getContent());
        $this->assertStringContainsString('<link rel="alternate" href="https://testnet.flovatar.com/flobots/4" data-chain-alternate="flow" />', $this->get(self::SOL_URL.'/flobots/4')->getContent());
        $this->loadRoutes();

        // sitemap: Solana items + rankings/activity once public
        $xml = $this->get(self::SOL_URL.'/sitemap.xml')->assertOk()->getContent();
        foreach (['/flovatars/12', '/flovatars/15', '/flovatars/16', '/rankings', '/transactions'] as $p) {
            $this->assertStringContainsString('<loc>'.self::SOL_URL.$p.'</loc>', $xml);
        }
        $this->assertStringNotContainsString('/flovatars/99', $xml, 'burnt');
        $this->assertSame(['/flovatars/12', '/flovatars/15', '/flovatars/16'], SolanaSeoController::itemPaths());
        config(['solana_site.noindex' => true]);
        $this->get(self::SOL_URL.'/sitemap.xml')->assertNotFound();
    }

    public function test_flow_host_unchanged_with_the_slice_on(): void
    {
        foreach (['/', '/dust', '/privacy'] as $path) {
            config(['solana_site.hosts' => [], 'solana_chain.enabled' => false]);
            $this->loadRoutes(['solana_chain.enabled' => false]);
            $before = $this->get('http://localhost'.$path)->assertOk()->getContent();
            config(['solana_site.hosts' => [self::SOL]]);
            $this->loadRoutes(['solana_chain.enabled' => true]);
            $this->seedSol();
            $this->assertSame($before, $this->get('http://localhost'.$path)->assertOk()->getContent(), "Flow $path");
            DB::table('sol_assets')->delete();
            DB::table('sol_events')->delete();
        }
    }
}
