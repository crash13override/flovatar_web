<?php

namespace Tests\Feature;

use App\Http\Middleware\ThrottleRequestsPerRoute;
use App\Models\SolFubDraft;
use App\Models\SolFubDraftItem;
use App\Models\SolFubDraftLayer;
use App\Services\SolanaIslands\IslandFub;
use App\Services\SolFub\SolChain;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

/**
 * /islands/{serial} of the Solana site host (SolanaIslandsController::sitePage, views sol-islands/page +
 * islands/partials/page, docs/SOLANA-ISLANDS.md §Island page): the Flow testnet island page (shared markup, Solana
 * component solIslandPage) in the site layout, and the island's FUB (App\Services\SolanaIslands\IslandFub): published
 * card + Visit the FUB, under construction (+ the creator's view), the owner's "Add FUB" → studio with the island
 * preselected. RPC faked with real devnet bytes (tests/Fixtures/sol-islands-devnet.json, sol-fub-devnet.json: FUB #1
 * "Orbit Critters" on K313/0002); the page-state FUBs are that FubState re-bound to the fixture's island #1.
 */
class SolanaIslandPageTest extends TestCase
{
    private const SOL = 'solana.example.test';

    private const URL = 'http://'.self::SOL;

    private const PROGRAM = 'FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6';

    private const FUB_PROGRAM = '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz';

    private const ISLAND1 = 'C41rs3GRzsWJRxfuvzQ4C2j6B5tCJgnaZy31xa8PdLYn';

    private const CREATOR = 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht';

    private array $fx;

    private array $fubFx;

    /** @var array<string, array{owner: string, data: string}> extra accounts the fake RPC serves (address => raw) */
    private array $extra = [];

    private bool $rpcDown = false;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        $this->fx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-islands-devnet.json')), true);
        $this->fubFx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-fub-devnet.json')), true);
        config([
            'database.default' => 'sqlite',
            'database.connections.sqlite.database' => ':memory:',
            'session.driver' => 'array',
            'cache.default' => 'array',
            'headless.enabled' => false,
            'render.legacy_fallback' => false,
            'services.flow.network' => 'testnet',
            'app.banner' => '',
            'flovatar.dustSwap.enabled' => false,
            'terrakit.check_enabled' => false,
            'stealth.features' => ['passkey' => null, 'dust_market' => null, 'quests' => null, 'swap' => null, 'terrakit' => null,
                'islands' => null, 'fub' => null, 'rewind' => null, 'site_v2' => null],
            'portal.enabled' => false,
            'portal.host' => '',
            'portal.privy.app_id' => '', 'portal.privy.client_id' => '', 'portal.privy.funding' => false,
            'solana_site.hosts' => [self::SOL],
            'solana_site.url' => '',
            'solana_site.flow_url' => '',
            'solana_site.force_v2' => true,
            'solana_site.noindex' => true,
            'solana_site.home_v2' => false,
            'solana_site.flow_pill' => false,
            'solana_nav.welcome' => true,
            'solana_nav.redirects' => true,
            'solana_nav.canonical' => 'flow',
            'solfub.enabled' => false,
            'solana_islands.rpc_url' => 'https://rpc.example.test/?api-key=secret',
            'solana_islands.art_file' => '',
            'solana_islands.cluster' => 'devnet',
            'solana_islands.program' => self::PROGRAM,
        ]);
        DB::purge();
        Cache::flush();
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
        $this->fakeRpc();
    }

    private function loadRoutes(array $config = []): void
    {
        config(['solana_islands.enabled' => true, 'solana_islands.host' => self::SOL] + $config);
        Route::setRoutes(new RouteCollection());
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function withFub(): void
    {
        (require base_path('database/migrations/2026_12_06_023402_create_sol_fub_tables.php'))->up();
        $this->loadRoutes(['solfub.enabled' => true, 'solfub.listed' => true, 'solfub.host' => self::SOL, 'solfub.cluster' => 'devnet', 'solfub.program_id' => self::FUB_PROGRAM]);
    }

    /** FUB #1's real FubState re-bound to the fixture's island #1, with the given status (0 building, 1 open, 2 paused). */
    private function fubOnIsland1(int $status): string
    {
        $d = base64_decode($this->fubFx['accounts']['fub']['data']);
        $d = substr_replace($d, chr($status), 11, 1);
        $d = substr_replace($d, \App\Services\SolanaIslands\Decoder::b58decode(self::ISLAND1), 24, 32);
        $fub = IslandFub::fubAddress(self::ISLAND1, self::FUB_PROGRAM);
        $this->extra = [
            $fub => ['owner' => self::FUB_PROGRAM, 'data' => $d],
            IslandFub::chunkAddress($fub, 0, self::FUB_PROGRAM) => ['owner' => self::FUB_PROGRAM, 'data' => base64_decode($this->fubFx['accounts']['chunk0']['data'])],
        ];

        return $fub;
    }

    /** Same fake as SolanaIslandsBeltTest (island #1 'E2E Outpost') + the extra accounts of the FUB under test. */
    private function fakeRpc(): void
    {
        $acc = fn (string $name) => ['owner' => $this->fx['accounts'][$name]['owner'], 'lamports' => 1, 'data' => [$this->fx['accounts'][$name]['data'], 'base64'], 'executable' => false];
        $byAddr = [];
        foreach ($this->fx['accounts'] as $name => $a) {
            $byAddr[$a['address']] = $name;
        }
        Http::fake(['rpc.example.test/*' => function ($request) use ($acc, $byAddr) {
            if ($this->rpcDown) {
                return Http::response('down', 502);
            }
            $body = json_decode($request->body(), true);
            $p = $body['params'] ?? [];
            $one = function ($k) use ($acc, $byAddr) {
                if (isset($this->extra[$k])) {
                    return ['owner' => $this->extra[$k]['owner'], 'lamports' => 1, 'data' => [base64_encode($this->extra[$k]['data']), 'base64'], 'executable' => false];
                }

                return isset($byAddr[$k]) ? $acc($byAddr[$k]) : null;
            };
            $result = match ($body['method']) {
                'getMultipleAccounts' => ['value' => array_map($one, $p[0])],
                'getProgramAccounts' => $p[0] === self::PROGRAM
                    ? (isset($p[1]['filters'][0]['dataSize'])
                        ? [['pubkey' => $this->fx['accounts']['template79']['address'], 'account' => $acc('template79')]]
                        : [['pubkey' => $this->fx['accounts']['istate1']['address'], 'account' => $acc('istate1')]])
                    : [],
                'getBalance' => ['value' => 60000000],
                default => null,
            };

            return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => $result]);
        }]);
    }

    public function test_island_page_is_the_testnet_page_in_the_site_layout(): void
    {
        $this->loadRoutes();
        $r = $this->get(self::URL.'/islands/1')->assertOk();
        $r->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        $html = $r->getContent();
        // the site around it (v2 layout of the Solana host: nav, wallet, footer), not the islands' own document
        $this->assertMatchesRegularExpression('#<body class=" [^"]*site-v2 chain-solana#', $html, 'normal (non-transparent) header like the Flow island page');
        $this->assertStringContainsString('id="main-nav"', $html);
        $this->assertStringContainsString('<footer', $html);
        $this->assertStringNotContainsString('class="si-body"', $html);
        $this->assertMatchesRegularExpression('#window\.SOL_WALLET = .*?window\.SOL_ISLAND = #s', $html, 'site wallet first, then the island bundle (before app.js)');
        $this->assertStringContainsString('"api":"\/islands\/api"', $html);
        // the Flow testnet island page markup (islands/partials/page) with the Solana component
        foreach (['<section class="isl isl-page isp" x-data="solIslandPage(1)" data-islands="island" data-island-id="1"', '<a href="/islands">Asteroid belt</a> › <span>K313/0001</span>',
            'data-islands="scene-frame"', 'data-islands="display"', 'data-islands="zoom"', 'data-islands="owner"', 'data-islands="collection"', 'data-islands="residents"',
            'data-islands="pending-bar"', 'data-islands="layer-picker"', 'Save (one approval)', ':href="island && ownerLink()"'] as $needle) {
            $this->assertStringContainsString($needle, $html, $needle);
        }
        // Solana variant lines: only the name is on chain, Flovatars live in the scene
        $this->assertStringContainsString('data-islands="edit-name">Name</button>', $html);
        $this->assertStringNotContainsString('Name &amp; story', $html);
        $this->assertStringNotContainsString('<textarea x-model="descInput"', $html);
        $this->assertStringContainsString("'Flovatars live in the scene (or on the display).'", $html);
        // og tags of the island, nothing secret, no Flow wallet / Flow islands bundle
        $this->assertStringContainsString('<meta property="og:title" content="K313/0001 · E2E Outpost · Flovatar Asteroid Islands" />', $html);
        $this->assertStringContainsString('/islands/1/scene.svg" />', $html);
        foreach (['api-key', 'secret', 'fcl.authenticate()', 'window.ISLANDS = ', 'x-data="islandPage(', 'fubIslandCreator', 'Dapper Wallet can'] as $no) {
            $this->assertStringNotContainsString($no, $html, $no);
        }
        // FUB on Solana is off on this host: no FUB block, no "Add FUB" (the studio isn't here)
        $this->assertStringNotContainsString('data-islands="fub-', $html);
        $this->assertStringNotContainsString('data-islands="add-fub"', $html);
    }

    public function test_island_without_a_fub_offers_add_fub_to_its_owner(): void
    {
        $this->withFub();
        $html = $this->get(self::URL.'/islands/1')->assertOk()->getContent();
        // owner-only tools (x-show="isOwner"): the FUB studio with this island preselected at Commit
        $tools = substr($html, strpos($html, 'data-islands="owner"'));
        $tools = substr($tools, 0, strpos($tools, '</div>'));
        $this->assertStringContainsString(':href="\'/builder/fub?island=\' + (island ? island.asset : \'\')" title="Build a FUB on this island" data-islands="add-fub">Add FUB</a>', $tools);
        $this->assertStringNotContainsString('data-islands="fub-link"', $html);
        $this->assertStringNotContainsString('data-islands="fub-building"', $html);
    }

    public function test_island_with_a_published_fub_shows_it_and_links_to_it(): void
    {
        $this->withFub();
        $fub = $this->fubOnIsland1(1);
        $html = $this->get(self::URL.'/islands/1')->assertOk()->getContent();
        $this->assertStringContainsString('data-islands="fub-link"', $html);
        $this->assertStringContainsString('This island hosts the FUB <b>Orbit Critters</b> (1 F.U.N. minted).', $html);
        $this->assertStringContainsString('<span class="fub-badge">FUB #1</span>', $html);
        $this->assertStringContainsString('<dd data-islands="fub-minted">1 / 500</dd>', $html);
        $this->assertStringContainsString('<dd data-islands="fub-price">Đ3 – Đ5 <small>per item</small></dd>', $html);
        $this->assertStringContainsString('<a class="mono" href="https://explorer.solana.com/address/'.self::CREATOR.'?cluster=devnet" title="'.self::CREATOR.'">F2XD…t3Ht</a>', $html);
        $this->assertStringContainsString('<a class="fub-btn" href="/fub/1" data-islands="visit-fub">Visit the FUB</a>', $html);
        $this->assertStringContainsString('<li><a href="/fub/1/fun/1">F.U.N. #1</a></li>', $html);
        $this->assertStringContainsString('home of the FUB Orbit Critters.', $html, 'og description');
        $this->assertStringNotContainsString('data-islands="add-fub"', $html, 'one FUB per island');
        $this->assertStringNotContainsString('data-islands="fub-image"', $html, 'no art without the draft on this server');
        $this->assertStringContainsString('sif-fub--noart', $html);

        // with the creator's draft here: its description and the preview (first on-chain item of every layer)
        $item = $this->seedDraft($fub);
        Cache::flush();
        $html = $this->get(self::URL.'/islands/1')->assertOk()->getContent();
        $this->assertStringContainsString('<img src="/fub-content/sol/compose.svg?h='.$item->sha256.'" alt="Orbit Critters" loading="lazy" data-islands="fub-image">', $html);
        $this->assertStringContainsString('<p class="isl-desc">Little critters in orbit.</p>', $html);

        // paused: still the card, with the state
        $this->fubOnIsland1(2);
        Cache::flush();
        $this->assertStringContainsString('<span class="fub-badge sif-cap">minting paused</span>', $this->get(self::URL.'/islands/1')->getContent());
    }

    public function test_fub_under_construction_and_its_creator_view(): void
    {
        $this->withFub();
        $fub = $this->fubOnIsland1(0);
        $draft = $this->seedDraft($fub, 'committed')->draft;
        $html = $this->get(self::URL.'/islands/1')->assertOk()->getContent();
        $this->assertStringContainsString('<div class="isl-panel isl-fub-link" data-islands="fub-building" x-show="!isCreator"><p>🏗️ A FUB is under construction on this island.', $html);
        // the creator's view is matched in the browser (cacheable page): public creator address + draft id only
        $this->assertStringContainsString('<div id="fub" x-data="solIslandFub('.\Illuminate\Support\Js::from(['creator' => self::CREATOR, 'draftId' => $draft->id]).')" data-islands="fub-creator">', $html);
        foreach (['<span class="fub-act-kicker">Your FUB on this island</span>', '<h2>Orbit Critters</h2>', '<li class="done"><b>Committed</b>',
            '<a class="fub-btn" :href="studioUrl" data-islands="open-studio">Publish in the studio</a>'] as $needle) {
            $this->assertStringContainsString($needle, $html, $needle);
        }
        $this->assertStringNotContainsString('data-islands="visit-fub"', $html);
        $this->assertStringNotContainsString('data-islands="add-fub"', $html);
    }

    public function test_chain_down_keeps_the_page_up(): void
    {
        $this->withFub();
        $this->rpcDown = true;
        $html = $this->get(self::URL.'/islands/1')->assertOk()->getContent();
        $this->assertStringContainsString('x-data="solIslandPage(1)"', $html);
        $this->assertStringContainsString('<span>K313/0001</span>', $html);
        $this->assertStringContainsString("Loading the island", $html);
        $this->assertStringNotContainsString('data-islands="fub-link"', $html);
    }

    public function test_demo_pages_and_other_islands_hosts_keep_the_islands_page(): void
    {
        $this->loadRoutes();
        $this->get(self::URL.'/islands/1?mock=1')->assertOk()->assertSee('x-data="solIslandsShow"', false)->assertDontSee('solIslandPage');
        $this->loadRoutes(['solana_site.hosts' => []]);
        $this->get(self::URL.'/islands/1')->assertOk()->assertSee('x-data="solIslandsShow"', false)->assertDontSee('solIslandPage');
    }

    public function test_island_of_an_asset_api_for_the_fub_page_link(): void
    {
        $this->loadRoutes();
        $j = $this->getJson(self::URL.'/islands/api/asset/'.self::ISLAND1)->assertOk()->json();
        $this->assertSame(1, $j['serial']);
        $this->assertSame('K313/0001', $j['designation']);
        $this->getJson(self::URL.'/islands/api/asset/'.self::CREATOR)->assertNotFound();
        // the F.U.N. builder page shows "Built on island …" from it
        $this->withFub();
        $this->assertStringContainsString('data-fub="island">Built on island <a class="isl-link" :href="island ? island.url : \'#\'"', $this->get(self::URL.'/fub/1')->assertOk()->getContent());
    }

    public function test_fub_accounts_decode_with_real_devnet_bytes(): void
    {
        // the PDAs the web code derives (client.mjs fubPda / chunkPda) = the real devnet accounts
        $this->assertSame($this->fubFx['accounts']['fub']['address'], IslandFub::fubAddress($this->fubFx['island'], self::FUB_PROGRAM));
        $this->assertSame($this->fubFx['accounts']['chunk0']['address'], IslandFub::chunkAddress($this->fubFx['accounts']['fub']['address'], 0, self::FUB_PROGRAM));
        $d = base64_decode($this->fubFx['accounts']['fub']['data']);
        $st = SolChain::decodeFub($d) + IslandFub::decodeTail($d);
        $this->assertSame('Orbit Critters', $st['chainName']);
        $this->assertSame([['slot' => 0, 'key' => 'background', 'z' => 0, 'required' => true]], array_map(fn ($l) => array_intersect_key($l, ['slot' => 1, 'key' => 1, 'z' => 1, 'required' => 1]), $st['layerList']));
        $records = IslandFub::decodeChunk(base64_decode($this->fubFx['accounts']['chunk0']['data']));
        $this->assertCount(2, $records);
        $s = IslandFub::summary($this->fubFx['accounts']['fub']['address'], $st, $records, null);
        $want = ['id' => 1, 'name' => 'Orbit Critters', 'status' => 'open', 'published' => true, 'minted' => 1, 'maxSupply' => 500, 'creator' => self::CREATOR,
            'items' => 2, 'priceFrom' => 3, 'priceTo' => 5, 'image' => null, 'draftId' => null];
        $got = array_intersect_key($s, $want);
        ksort($want);
        ksort($got);
        $this->assertSame($want, $got);
        $this->assertSame([['serial' => 1, 'url' => '/fub/1/fun/1']], $s['funs']);
    }

    private function seedDraft(string $fub, string $status = 'published'): SolFubDraftItem
    {
        $d = base64_decode($this->fubFx['accounts']['chunk0']['data']);
        $sha = IslandFub::decodeChunk($d)[0]['sha256'];
        $draft = SolFubDraft::create(['owner' => self::CREATOR, 'name' => 'Orbit Critters', 'description' => 'Little critters in orbit.', 'status' => $status,
            'fub_address' => $fub, 'island_address' => self::ISLAND1, 'chain_id' => 1]);
        SolFubDraftLayer::create(['sol_fub_draft_id' => $draft->id, 'key' => 'background', 'name' => 'Background', 'required' => true, 'position' => 0]);

        return SolFubDraftItem::create(['sol_fub_draft_id' => $draft->id, 'layer_key' => 'background', 'name' => 'Sunny Hill', 'price' => 3, 'svg' => '<g/>', 'sha256' => $sha, 'size' => 4, 'chain_item_id' => 0]);
    }
}
