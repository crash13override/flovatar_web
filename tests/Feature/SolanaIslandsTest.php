<?php

namespace Tests\Feature;

use App\Services\SolanaIslands\Art;
use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

/**
 * Asteroid Islands on Solana (config/solana_islands.php, docs/SOLANA-ISLANDS.md): off by default; /islands of the Solana
 * host only (every other host keeps its pages); the JSON API reads the chain through the server RPC (faked here with
 * real devnet bytes from tests/Fixtures/sol-islands-devnet.json); /send only takes signed islands transactions.
 */
class SolanaIslandsTest extends TestCase
{
    private const HOST = 'solana.example.test';
    private const PROGRAM = 'FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6';

    private array $fx;

    private array $rpcCalls = [];

    /** DAS answers of the fake RPC (getAsset by id, getAssetsByOwner items) */
    private array $dasAsset = [];

    private array $dasOwned = [];

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        $this->fx = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-islands-devnet.json')), true);
        config(['session.driver' => 'array', 'cache.default' => 'array', 'services.flow.network' => 'testnet', 'app.banner' => '',
            'portal.privy.app_id' => '', 'solana_islands.rpc_url' => 'https://rpc.example.test/?api-key=secret', 'solana_islands.art_file' => '']);
        Cache::flush();
    }

    private function loadRoutes(array $config): void
    {
        config($config);
        Route::setRoutes(new RouteCollection());
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function enable(): void
    {
        $this->loadRoutes(['solana_islands.enabled' => true, 'solana_islands.host' => self::HOST]);
    }

    /** A fake Solana RPC that answers from the captured devnet accounts. */
    private function fakeRpc(): void
    {
        $acc = fn (string $name) => ['owner' => $this->fx['accounts'][$name]['owner'], 'lamports' => 1, 'data' => [$this->fx['accounts'][$name]['data'], 'base64'], 'executable' => false];
        $byAddr = [];
        foreach ($this->fx['accounts'] as $name => $a) {
            $byAddr[$a['address']] = $name;
        }
        Http::fake(['rpc.example.test/*' => function ($request) use ($acc, $byAddr) {
            $body = json_decode($request->body(), true);
            $this->rpcCalls[] = $body['method'];
            $p = $body['params'] ?? [];
            $result = match ($body['method']) {
                'getMultipleAccounts' => ['value' => array_map(fn ($k) => isset($byAddr[$k]) ? $acc($byAddr[$k]) : null, $p[0])],
                'getProgramAccounts' => $p[0] === self::PROGRAM
                    ? (isset($p[1]['filters'][0]['dataSize'])
                        ? [['pubkey' => $this->fx['accounts']['template79']['address'], 'account' => $acc('template79')]]
                        : [['pubkey' => $this->fx['accounts']['istate1']['address'], 'account' => $acc('istate1')]])
                    : array_values(array_map(fn ($n) => ['pubkey' => $this->fx['accounts'][$n]['address'], 'account' => $acc($n)],
                        array_filter(['flovatarTest', 'island1', 'voucher'], fn ($n) => substr(base64_decode($this->fx['accounts'][$n]['data']), 1, 32) === \App\Services\SolanaIslands\Decoder::b58decode($p[1]['filters'][0]['memcmp']['bytes'])))),
                'getBalance' => ['value' => 60000000],
                'getAsset' => $this->dasAsset[$p['id'] ?? ''] ?? null,
                'getAssetsByOwner' => ['items' => $this->dasOwned],
                'getLatestBlockhash' => ['value' => ['blockhash' => 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi', 'lastValidBlockHeight' => 1]],
                'sendTransaction' => $this->fx['signedSetLayerTx']['signature'],
                default => null,
            };

            return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => $result]);
        }]);
    }

    private function routeName(string $url): ?string
    {
        return Route::getRoutes()->match(Request::create($url))->getName();
    }

    public function test_off_by_default(): void
    {
        $this->loadRoutes(['solana_islands.enabled' => false, 'solana_islands.host' => self::HOST]);
        $this->assertFalse(Route::has('sol-islands.index'));
        $this->assertFalse(Route::has('sol-islands.api.send'));
    }

    public function test_only_on_the_solana_host(): void
    {
        $this->enable();
        $this->assertSame('sol-islands.index', $this->routeName('http://'.self::HOST.'/islands'));
        $this->assertSame('sol-islands.show', $this->routeName('http://'.self::HOST.'/islands/12'));
        $this->assertSame('sol-islands.terraform', $this->routeName('http://'.self::HOST.'/islands/terraform'));
        // the old Terraform page is gone: the islands host here is not the Solana site host (no site layout / wallet for
        // the builder), so the old paths lead to the belt (SolanaNavTest covers /builder/asteroid on the site host)
        $this->get('http://'.self::HOST.'/islands/terraform')->assertRedirect('/islands');
        $this->get('http://'.self::HOST.'/islands/build')->assertRedirect('/islands');
        $this->assertFalse(Route::has('sol-islands.builder'));
        $this->assertSame('builder.asteroid', $this->routeName('http://'.self::HOST.'/builder/asteroid'));
        $this->assertNotSame('sol-islands.index', rescue(fn () => $this->routeName('http://flovatar.example.test/islands'), null, false));
        $this->assertSame('home', $this->routeName('http://flovatar.example.test/'));
    }

    public function test_pages_render_the_shell_without_secrets(): void
    {
        $this->enable();
        foreach (['/islands' => 'x-data="solIslandsHome"', '/islands/7' => 'x-data="solIslandsShow"'] as $path => $marker) {
            $r = $this->get('http://'.self::HOST.$path);
            $r->assertOk();
            $r->assertSee($marker, false);
            $r->assertSee('TEST · Solana devnet', false);
            $r->assertSee('"program":"'.self::PROGRAM.'"', false);
            $r->assertSee('Create your Solana account with email', false);
            $r->assertSee('Sign in with Face ID / passkey', false);
            $r->assertDontSee('Save with Face ID', false);
            $r->assertSee('I already have a Solana wallet', false);
            $r->assertDontSee('api-key', false);
            $r->assertDontSee('secret', false);
            $r->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        $this->get('http://'.self::HOST.'/islands/7')->assertSee('"serial":7', false);
    }

    public function test_api_config_islands_island_wallet(): void
    {
        $this->enable();
        $this->fakeRpc();
        // the art comes from island_templates or the export file; without either, templates are left out (not guessed)
        $tmp = tempnam(sys_get_temp_dir(), 'art');
        $svg = str_repeat('x', 26430);
        file_put_contents($tmp, json_encode([['id' => 79, 'name' => 'Grey Kaax', 'description' => '', 'svg' => $svg, 'svgFront' => '', 'metadata' => ['anchors' => '[{"slot":"P1","x":1512,"y":2600,"scale":0.27,"z":"front"}]']]]));
        config(['solana_islands.art_file' => $tmp]);
        $c = $this->getJson('http://'.self::HOST.'/islands/api/config')->assertOk()->json();
        $this->assertSame(self::PROGRAM, $c['program']);
        $this->assertSame(['common' => 69, 'epic' => 70, 'legendary' => 71], $c['deedTemplates']);
        $this->assertSame(['sky', 'fx'], $c['mutableLayers']);
        $this->assertSame([], $c['templates'], 'art whose sha256 differs from the chain is never served');
        // with the right bytes
        Cache::flush();
        $row = json_decode((string) file_get_contents(base_path('tests/Fixtures/sol-islands-devnet.json')), true);
        $this->assertNotEmpty($row);

        $list = $this->getJson('http://'.self::HOST.'/islands/api/islands')->assertOk()->json('islands');
        $this->assertSame('K313/0001', $list[0]['designation']);
        $this->assertSame('H5aGBsaJn4pR5igvBddRKvfd4sktRpQHCZgAvtFNwF1C', $list[0]['owner']);

        $one = $this->getJson('http://'.self::HOST.'/islands/api/islands/1')->assertOk()->json();
        $this->assertSame('E2E Outpost', $one['name']);
        $this->assertIsArray($one['templates'], 'the island\'s own templates (enabled or not) ride along for its page');
        $p1 = collect($one['residentsList'])->firstWhere('slot', 'P1');
        $this->assertSame('valid', $p1['status']);
        $this->assertSame('Flovatar', $p1['family']);
        $this->getJson('http://'.self::HOST.'/islands/api/islands/99')->assertNotFound();

        $w = $this->getJson('http://'.self::HOST.'/islands/api/wallet/H5aGBsaJn4pR5igvBddRKvfd4sktRpQHCZgAvtFNwF1C')->assertOk()->json();
        $this->assertSame('9200001', $w['flovatars'][0]['flowId']);
        $this->assertTrue($w['flovatars'][0]['premium']);
        $this->assertTrue($w['flovatars'][0]['test']);
        $this->assertSame('K313/0001', $w['islands'][0]['designation']);
        $this->assertSame(60000000, $w['balance']);
        $luca = $this->getJson('http://'.self::HOST.'/islands/api/wallet/A4K8xriGFToMLSkBq2kYsEriEQX2THzgCzF3SuJYD8Dy')->assertOk()->json();
        $this->assertSame([['asset' => $this->fx['accounts']['voucher']['address'], 'flowId' => '910000007', 'rarity' => 'common', 'templateId' => 69, 'test' => true, 'name' => 'Flobit #910000007',
            'standard' => true]], $luca['terrakits'], 'TerraKits carry the program rule too: the island page lists them as display residents');
        $this->assertTrue($w['islands'][0]['standard'], 'islands are NFTs: another island of the wallet may live on the display');
        $this->assertSame([], $luca['nonCore'], 'non-Core NFTs only on ?all=1 (the island page)');
        $this->get('http://'.self::HOST.'/islands/api/wallet/not-an-address')->assertNotFound();

        $meta = $this->getJson('http://'.self::HOST.'/islands/meta/1.json')->assertOk()->json();
        $this->assertSame('Asteroid K313/0001 · E2E Outpost', $meta['name']);
        $this->assertStringEndsWith('/islands/1/scene.svg', $meta['image']);
    }

    public function test_wallet_all_lists_non_core_nfts_from_das_and_art_falls_back_to_the_das_image(): void
    {
        $this->enable();
        config(['solana_chain.rpc_url' => 'https://rpc.example.test/?api-key=secret', 'solana_chain.das' => true]);
        $this->fakeRpc();
        $voucher = $this->fx['accounts']['voucher']['address'];
        $this->dasOwned = [
            ['id' => $voucher, 'interface' => 'MplCoreAsset', 'content' => ['metadata' => ['name' => 'core: listed by the chain read']]],
            ['id' => 'Spl1111111111111111111111111111111111111111', 'interface' => 'ProgrammableNFT', 'content' => ['metadata' => ['name' => 'Mad Lad #1'],
                'links' => ['image' => 'https://img.example.test/1.png']], 'grouping' => [['group_key' => 'collection', 'group_value' => 'J1S9H3QjnRtBbbuD4HjPV6RpRhwuk4zKbxsnCHuTgh9w']]],
            ['id' => 'Cnft111111111111111111111111111111111111111', 'interface' => 'V1_NFT', 'compression' => ['compressed' => true], 'content' => ['metadata' => ['name' => 'Tiny']]],
            ['id' => 'Fung111111111111111111111111111111111111111', 'interface' => 'FungibleToken', 'content' => ['metadata' => ['name' => 'USDC']]],
            ['id' => 'Burn111111111111111111111111111111111111111', 'interface' => 'V1_NFT', 'burnt' => true],
        ];
        $w = $this->getJson('http://'.self::HOST.'/islands/api/wallet/A4K8xriGFToMLSkBq2kYsEriEQX2THzgCzF3SuJYD8Dy?all=1')->assertOk()->json();
        $this->assertSame([
            ['asset' => 'Spl1111111111111111111111111111111111111111', 'name' => 'Mad Lad #1', 'collection' => 'J1S9H3QjnRtBbbuD4HjPV6RpRhwuk4zKbxsnCHuTgh9w', 'kind' => 'spl', 'image' => 'https://img.example.test/1.png'],
            ['asset' => 'Cnft111111111111111111111111111111111111111', 'name' => 'Tiny', 'collection' => null, 'kind' => 'compressed', 'image' => ''],
        ], $w['nonCore'], 'Core assets come from the chain read; fungibles and burnt ones are left out');
        $this->assertCount(1, $w['terrakits']);

        // art: the voucher's metadata JSON host is gone -> the image DAS cached for it
        $png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=');
        $this->dasAsset = [$voucher => ['content' => ['links' => ['image' => 'https://flovatar.com/api/image/template/74']]]];
        Http::fake(['flovatar.com/api/image/template/74' => Http::response($png, 200, ['Content-Type' => 'image/png']), '*' => Http::response('', 404)]);
        $r = $this->get('http://'.self::HOST.'/islands/api/art/'.$voucher);
        $r->assertOk();
        $this->assertSame('image/png', $r->headers->get('Content-Type'));
        $this->assertSame($png, $r->getContent());
    }

    public function test_art_file_gz_serves_solana_only_templates_and_flags_post_mint_buildings(): void
    {
        // release export (resources/islands/solana-devnet-art.json.gz shape): gzip JSON list, Flow-shaped string metadata
        $tmp = tempnam(sys_get_temp_dir(), 'art').'.json.gz';
        $body = '<g id="b"/>';
        $front = '<g id="f"/>';
        file_put_contents($tmp, gzencode(json_encode([
            ['id' => 1072, 'name' => 'Eggshell Hatchery', 'description' => 'd', 'svg' => $body, 'svgFront' => '',
                'metadata' => ['builder' => 'false', 'animated' => '6s', 'code' => 'fdeu3']],
            ['id' => 1044, 'name' => 'Rocket Pad', 'description' => 'r', 'svg' => $body, 'svgFront' => $front,
                'metadata' => ['anchors' => '[{"slot":"P1","x":1773,"y":1715,"scale":0.2,"z":"back","flip":false},{"slot":"P6","x":529,"y":2454,"scale":0.259,"z":"front","flip":false}]']],
        ])));
        config(['solana_islands.art_file' => $tmp]);
        $art = app(\App\Services\SolanaIslands\Art::class);

        $b = $art->info(1072, ['sha256' => hash('sha256', $body)]);
        $this->assertSame('Eggshell Hatchery', $b['name']);
        $this->assertFalse($b['builder']);
        $this->assertSame('6s', $b['animated']);
        $this->assertNull($art->info(1072, ['sha256' => str_repeat('0', 64)]), 'bytes must match the chain');

        $chain = Art::chainHash($body, $front);
        $r = $art->info(1044, ['sha256' => $chain]);
        $this->assertNull($r['builder']);
        $this->assertSame([1773.0, 1715.0, 0.2, 'back', false], $r['anchors']['P1']);
        $this->assertArrayHasKey('P6', $r['anchors']);
        $this->assertSame(['svg' => $body, 'svgFront' => $front], $art->svg(1044, ['sha256' => $chain]));
        @unlink($tmp);
        Cache::flush();

        // the shipped export reads and every row hashes to the sha256 it was registered with on chain
        config(['solana_islands.art_file' => resource_path('islands/solana-devnet-art.json.gz')]);
        $rows = json_decode((string) gzdecode((string) file_get_contents(resource_path('islands/solana-devnet-art.json.gz'))), true);
        $this->assertCount(133, $rows);
        $art = app(\App\Services\SolanaIslands\Art::class);
        foreach ($rows as $t) {
            $this->assertSame($t['sha256'], Art::chainHash($t['svg'], $t['svgFront']), $t['code']);
            $this->assertNotNull($art->info((int) $t['id'], ['sha256' => $t['sha256']]), $t['code']);
        }
    }

    public function test_rpc_proxy_is_read_only_and_send_is_guarded(): void
    {
        $this->enable();
        $this->fakeRpc();
        $this->postJson('http://'.self::HOST.'/islands/api/rpc', ['method' => 'sendTransaction', 'params' => ['x']])->assertStatus(403);
        $this->postJson('http://'.self::HOST.'/islands/api/rpc', ['method' => 'requestAirdrop', 'params' => []])->assertStatus(403);
        $this->postJson('http://'.self::HOST.'/islands/api/rpc', ['method' => 'getLatestBlockhash', 'params' => [['commitment' => 'confirmed']]])
            ->assertOk()->assertJsonPath('result.value.blockhash', 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi');
        // a SOL transfer / junk is refused before anything reaches the RPC
        $this->postJson('http://'.self::HOST.'/islands/api/send', ['transaction' => base64_encode(str_repeat('a', 300))])->assertStatus(400);
        $this->assertNotContains('sendTransaction', $this->rpcCalls);
        // a real signed islands transaction is broadcast
        $this->postJson('http://'.self::HOST.'/islands/api/send', ['transaction' => $this->fx['signedSetLayerTx']['wire']])
            ->assertOk()->assertJsonPath('signature', $this->fx['signedSetLayerTx']['signature'])->assertJsonPath('payer', 'H5aGBsaJn4pR5igvBddRKvfd4sktRpQHCZgAvtFNwF1C');
        $this->assertContains('sendTransaction', $this->rpcCalls);
    }
}
