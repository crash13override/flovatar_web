<?php

namespace Tests\Feature;

use App\Models\SolFubDraft;
use App\Services\SolFub\OperatorDoc;
use App\Services\SolFub\SolChain;
use App\Support\SolFub;
use App\Support\SolWalletAuth;
use Illuminate\Http\Request;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Tests\TestCase;

/**
 * FUB on Solana web (config/solfub.php, docs/SOLANA-FUB.md): host-only and off by default, the Flow /fub untouched,
 * wallet sign-in (ed25519), drafts with the program's rules, commit/publish verified against the FUB account, the
 * token-only operator API, user SVG served only once on chain (or to its owner).
 */
class SolFubTest extends TestCase
{
    private const HOST = 'solana.example.test';

    private const PROGRAM = '83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz';

    private const RPC = 'https://rpc.devnet.example.test';

    private const TOKEN = 'operator-token-0123456789abcdef0123456789';

    private const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3000 3000"><g id="hat"><path d="M100 100L2900 2900" stroke="#000" stroke-width="13"/></g></svg>';

    private string $pk;

    private string $sk;

    private string $wallet;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMix();
        config(['database.default' => 'sqlite', 'database.connections.sqlite.database' => ':memory:', 'cache.default' => 'array', 'session.driver' => 'array',
            'services.flow.network' => 'testnet', 'app.banner' => '', 'portal.privy.app_id' => '', 'fub.contract' => '']);
        DB::purge();
        (require base_path('database/migrations/2026_12_06_023402_create_sol_fub_tables.php'))->up();
        $kp = sodium_crypto_sign_keypair();
        $this->pk = sodium_crypto_sign_publickey($kp);
        $this->sk = sodium_crypto_sign_secretkey($kp);
        $this->wallet = SolFub::b58encode($this->pk);
    }

    private function loadRoutes(array $config): void
    {
        config($config);
        Route::setRoutes(new RouteCollection);
        Route::middleware('web')->group(base_path('routes/web.php'));
        Route::getRoutes()->refreshNameLookups();
    }

    private function on(array $extra = []): void
    {
        $this->loadRoutes($extra + ['solfub.enabled' => true, 'solfub.host' => self::HOST, 'solfub.cluster' => 'devnet', 'solfub.program_id' => self::PROGRAM,
            'solfub.rpc' => self::RPC, 'solfub.server_rpc' => '', 'solfub.operator_token' => self::TOKEN]);
    }

    private function routeName(string $url): ?string
    {
        return Route::getRoutes()->match(Request::create($url))->getName();
    }

    private function url(string $path): string
    {
        return 'http://'.self::HOST.'/'.ltrim($path, '/');
    }

    /** sign in as $this->wallet through the real challenge/verify endpoints */
    private function signIn(): void
    {
        $c = $this->postJson($this->url('api/solfub/auth/challenge'), ['address' => $this->wallet])->assertOk()->json();
        $sig = SolFub::b58encode(sodium_crypto_sign_detached($c['message'], $this->sk));
        $this->postJson($this->url('api/solfub/auth/verify'), ['address' => $this->wallet, 'signature' => $sig])->assertOk()->assertJson(['wallet' => $this->wallet]);
        // like a browser: send the session cookie back (cookie-less GETs are stateless on this site, App\Support\PublicCache)
        $this->withCredentials()->withCookie(config('session.cookie'), $this->app['session']->getId());
    }

    /** FubState bytes (programs/fub state.rs layout) */
    private function fubBytes(array $o = []): string
    {
        $o += ['status' => 0, 'tier' => 0, 'id' => 7, 'island' => str_repeat("\x11", 32), 'creator' => $this->pk, 'slots' => 25, 'mintCap' => 500, 'staged' => 0];
        $d = SolChain::disc('FubState').chr(1).chr(255).chr(254).chr($o['status']).chr(0).chr($o['tier']).chr(1).chr(0).pack('P', $o['id'])
            .$o['island'].$o['creator'].$o['creator'].pack('V4', $o['slots'], $o['mintCap'], $o['mintCap'], 0).chr(1).chr(1).chr(0).chr(0)
            .pack('v2', 0, 0).pack('V3', 0, 0, 0).pack('v', $o['staged']).pack('V', 2).str_repeat("\x22", 32).str_repeat("\0", 32).str_repeat("\0", 32);

        return str_pad($d, 858, "\0");
    }

    /** @var array{0: ?string, 1: string, 2: string}|null what the fake RPC answers (one fake, mutable answer) */
    private ?array $rpc = null;

    private function fakeRpc(?string $data, string $owner = self::PROGRAM, string $genesis = SolChain::DEVNET_GENESIS): void
    {
        $first = $this->rpc === null;
        $this->rpc = [$data, $owner, $genesis];
        if (! $first) {
            return;
        }
        Http::fake([self::RPC => function ($req) {
            [$data, $owner, $genesis] = $this->rpc;
            if ($req->data()['method'] === 'getGenesisHash') {
                return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => $genesis]);
            }

            return Http::response(['jsonrpc' => '2.0', 'id' => 1, 'result' => ['value' => $data === null ? null : ['owner' => $owner, 'data' => [base64_encode($data), 'base64']]]]);
        }]);
    }

    private function draftWithItem(): array
    {
        $d = $this->postJson($this->url('api/solfub/drafts'), ['name' => 'Orbit Pets', 'description' => 'Pets.'])->assertCreated()->json();
        $this->postJson($this->url('api/solfub/drafts/'.$d['id'].'/layers'), ['name' => 'Background'])->assertCreated();
        $r = $this->postJson($this->url('api/solfub/drafts/'.$d['id'].'/items'), ['layer' => 'background', 'name' => 'Sky', 'price' => 5, 'svg' => self::SVG])->assertCreated()->json();

        return [$d['id'], $r['draft']['items'][0]];
    }

    // ------------------------------------------------------------------------------------------------- switch

    public function test_off_by_default_and_flow_fub_untouched(): void
    {
        $this->loadRoutes(['solfub.enabled' => false, 'solfub.host' => self::HOST]);
        $this->assertFalse(Route::has('solfub.index'));
        $this->assertSame('fub', $this->routeName($this->url('fub')));
        $this->assertFalse(SolFub::active());
    }

    public function test_fails_closed_without_host_or_on_mainnet(): void
    {
        $this->loadRoutes(['solfub.enabled' => true, 'solfub.host' => '', 'solfub.cluster' => 'devnet', 'solfub.program_id' => self::PROGRAM]);
        $this->assertFalse(Route::has('solfub.index'));
        $this->loadRoutes(['solfub.enabled' => true, 'solfub.host' => self::HOST, 'solfub.cluster' => 'mainnet-beta', 'solfub.program_id' => self::PROGRAM]);
        $this->assertFalse(Route::has('solfub.index'));
        $this->loadRoutes(['solfub.enabled' => true, 'solfub.host' => self::HOST, 'solfub.cluster' => 'devnet', 'solfub.program_id' => 'not-a-key']);
        $this->assertFalse(Route::has('solfub.index'));
    }

    public function test_host_only_routes(): void
    {
        $this->on();
        $this->assertSame('solfub.index', $this->routeName($this->url('fub')));
        $this->assertSame('solfub.studio', $this->routeName($this->url('fub/studio')));
        $this->assertSame('solfub.builder', $this->routeName($this->url('builder/fub')));
        $this->assertSame('solfub.builder.draft', $this->routeName($this->url('builder/fub/3')));
        $this->assertSame('solfub.fun', $this->routeName($this->url('fub/12/fun/1')));
        $this->assertSame('solfub.show', $this->routeName($this->url('fub/12')));
        $this->assertSame('solfub.show', $this->routeName($this->url('fub/'.self::PROGRAM)));
        // every other host keeps the Flow /fub
        $this->assertSame('fub', $this->routeName('http://testnet.example.test/fub'));
        $this->expectException(NotFoundHttpException::class);
        $this->routeName('http://testnet.example.test/api/solfub/drafts');
    }

    public function test_pages_render_public_boot_only(): void
    {
        $this->on(['solfub.server_rpc' => 'https://private-rpc.example.test/?key=secret123']);
        foreach (['fub', 'builder/fub', 'builder/fub/3', 'fub/7', 'fub/'.self::PROGRAM, 'fub/7/fun/1'] as $p) {
            $r = $this->get($this->url($p))->assertOk();
            $r->assertSee('window.SOLFUB', false);
            $r->assertSee(self::PROGRAM, false);
            $r->assertSee(SolFub::tosHash(), false);
            $r->assertDontSee('secret123', false);
            $r->assertDontSee(self::TOKEN, false);
        }
        $this->get($this->url('fub/not-a-fub'))->assertNotFound();
        $this->get($this->url('fub/7?mock=1'))->assertOk()->assertSee('data-solfub-demo', false);
    }

    // ------------------------------------------------------------------------------------------------- sign-in

    public function test_wallet_sign_in_checks_the_ed25519_signature_once(): void
    {
        $this->on();
        $this->getJson($this->url('api/solfub/drafts'))->assertUnauthorized();
        $c = $this->postJson($this->url('api/solfub/auth/challenge'), ['address' => $this->wallet])->assertOk()->json();
        $this->assertStringContainsString($this->wallet, $c['message']);
        $this->assertStringContainsString('URI: https://'.self::HOST, $c['message']);
        $this->assertStringContainsString("Version: 1\nChain ID: devnet", $c['message']);
        // a signature of another message / by another key is refused (and burns the challenge)
        $other = sodium_crypto_sign_keypair();
        $bad = base64_encode(sodium_crypto_sign_detached($c['message'], sodium_crypto_sign_secretkey($other)));
        $this->postJson($this->url('api/solfub/auth/verify'), ['address' => $this->wallet, 'signature' => $bad])->assertStatus(422);
        $good = SolFub::b58encode(sodium_crypto_sign_detached($c['message'], $this->sk));
        $this->postJson($this->url('api/solfub/auth/verify'), ['address' => $this->wallet, 'signature' => $good])->assertStatus(422); // challenge already used
        $this->postJson($this->url('api/solfub/auth/challenge'), ['address' => '0x27407eda8e2bb47c'])->assertStatus(422);
        $this->signIn();
        $this->getJson($this->url('api/solfub/auth/me'))->assertJson(['wallet' => $this->wallet]);
        $this->getJson($this->url('api/solfub/drafts'))->assertOk()->assertJson(['wallet' => $this->wallet, 'drafts' => []]);
        $this->postJson($this->url('api/solfub/auth/logout'))->assertOk();
        $this->getJson($this->url('api/solfub/drafts'))->assertUnauthorized();
    }

    // ------------------------------------------------------------------------------------------------- drafts

    public function test_draft_editing_follows_the_program_rules(): void
    {
        $this->on();
        $this->signIn();
        [$id, $item] = $this->draftWithItem();
        $d = SolFubDraft::find($id);
        $stored = $d->items()->first();
        $this->assertSame(hash('sha256', $stored->svg), $item['sha256']);
        $this->assertSame(strlen($stored->svg), $item['size']);
        // the studio home's list: a cover (first item of every layer) for the thumbnail
        $this->getJson($this->url('api/solfub/drafts'))->assertOk()->assertJsonPath('drafts.0.cover', [$item['sha256']])->assertJsonPath('drafts.0.layers', 1);
        $this->assertStringStartsWith('<g id="s'.$stored->id.'-root"', $stored->svg);
        $base = $this->url('api/solfub/drafts/'.$id);
        $this->postJson($base.'/items', ['layer' => 'background', 'name' => 'Free', 'price' => 0, 'svg' => self::SVG])->assertStatus(422); // no free items
        $this->postJson($base.'/items', ['layer' => 'background', 'name' => 'A<b', 'price' => 1, 'svg' => self::SVG])->assertStatus(422);
        $this->postJson($base.'/items', ['layer' => 'background', 'name' => str_repeat('é', 21), 'price' => 1, 'svg' => self::SVG])->assertStatus(422); // 42 bytes
        $this->postJson($base.'/items', ['layer' => 'background', 'name' => 'Curve', 'price' => 10, 'curve_bps' => 500, 'svg' => self::SVG])->assertStatus(422); // no ceiling
        $this->postJson($base.'/items', ['layer' => 'nope', 'name' => 'X', 'price' => 1, 'svg' => self::SVG])->assertStatus(422);
        $this->postJson($base.'/items', ['layer' => 'background', 'name' => 'Evil', 'price' => 1, 'svg' => '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'])->assertStatus(422);
        $this->patchJson($base, ['royalty_bps' => 1001])->assertStatus(422);
        $this->patchJson($base, ['royalty_bps' => 750, 'license' => 'cc0'])->assertOk()->assertJsonPath('settings.royalty_bps', 750);
        $this->postJson($base.'/layers', ['name' => 'Critter', 'required' => true])->assertCreated()->assertJsonPath('layers.1.key', 'critter');
        $this->postJson($base.'/layers/reorder', ['keys' => ['critter', 'background']])->assertOk()->assertJsonPath('layers.0.key', 'critter');
        $this->postJson($base.'/layers/reorder', ['keys' => ['critter']])->assertStatus(422);
        // another wallet sees nothing
        $other = sodium_crypto_sign_keypair();
        $this->app['session']->flush();
        $this->wallet = SolFub::b58encode(sodium_crypto_sign_publickey($other));
        $this->sk = sodium_crypto_sign_secretkey($other);
        $this->signIn();
        $this->getJson($base)->assertNotFound();
        $this->patchJson($base, ['name' => 'Mine'])->assertNotFound();
        $this->get($this->url('fub-content/sol/item/'.$item['sha256'].'.svg'))->assertNotFound(); // not on chain: owner only
    }

    // ------------------------------------------------------------------------------------------------- commit / operator / publish

    public function test_commit_is_verified_on_chain_then_the_operator_syncs_and_publish_freezes(): void
    {
        $this->on();
        $this->signIn();
        [$id, $item] = $this->draftWithItem();
        $base = $this->url('api/solfub/drafts/'.$id);
        $fub = SolFub::b58encode(str_repeat("\x33", 32));
        $sig = str_repeat('5', 88);
        // not this wallet's FUB / not the program's / mainnet RPC / missing
        $this->fakeRpc($this->fubBytes(['creator' => str_repeat("\x44", 32)]));
        $this->postJson($base.'/commit', ['fub' => $fub, 'signature' => $sig])->assertStatus(422)->assertJsonValidationErrors('fub');
        $this->fakeRpc($this->fubBytes(), 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb');
        $this->postJson($base.'/commit', ['fub' => $fub, 'signature' => $sig])->assertStatus(422);
        $this->app['cache']->flush();
        $this->fakeRpc($this->fubBytes(), self::PROGRAM, SolChain::MAINNET_GENESIS);
        $this->postJson($base.'/commit', ['fub' => $fub, 'signature' => $sig])->assertStatus(422);
        $this->app['cache']->flush();
        $this->fakeRpc(null);
        $this->postJson($base.'/commit', ['fub' => $fub, 'signature' => $sig])->assertStatus(422);
        $this->fakeRpc($this->fubBytes(['tier' => 1, 'slots' => 125, 'mintCap' => 2500]));
        $c = $this->postJson($base.'/commit', ['fub' => $fub, 'signature' => $sig])->assertOk()->json();
        $this->assertSame('committed', $c['status']);
        $this->assertSame($fub, $c['fub']);
        $this->assertSame(7, $c['chainId']);
        $this->assertSame('epic', $c['settings']['tier']);
        $this->assertSame(2500, $c['settings']['max_supply']);
        $this->assertSame('pending', $c['syncState']);
        $this->assertSame(12, $c['budget']['maxLayers']);
        $this->assertSame($fub, $c['operatorDoc']['fub']);

        // operator API: token-only
        $op = $this->url('api/solfub/operator');
        $this->getJson($op.'/pending')->assertUnauthorized();
        $this->getJson($op.'/pending', ['Authorization' => 'Bearer wrong-token-0123456789abcdef0123456789'])->assertUnauthorized();
        $auth = ['Authorization' => 'Bearer '.self::TOKEN];
        $this->getJson($op.'/pending', $auth)->assertOk()->assertJsonPath('drafts.0.id', $id);
        $doc = $this->getJson($op.'/drafts/'.$id, $auth)->assertOk()->json();
        $this->assertSame(hash('sha256', $doc['info']['json']), $doc['info']['hash']);
        $this->assertSame(hash('sha256', $doc['namesJson']), $doc['namesHash']);
        $this->assertSame('500000000', $doc['items'][0]['price']);
        $this->assertSame(hash('sha256', $doc['items'][0]['metaJson']), $doc['items'][0]['metaHash']);
        $this->assertSame($item['sha256'], $doc['items'][0]['sha256']);
        $this->assertSame($this->wallet, $doc['creator']);
        $this->postJson($op.'/drafts/'.$id.'/report', ['op' => ['kind' => 'set_layers', 'namesHash' => $doc['namesHash']], 'ok' => true, 'signature' => $sig], $auth)->assertOk();
        $this->postJson($op.'/drafts/'.$id.'/report', ['op' => ['kind' => 'put', 'item' => 0, 'draftItemId' => $item['id'], 'metaHash' => $doc['items'][0]['metaHash']],
            'ok' => true, 'signature' => $sig, 'label' => 'add item #0'], $auth)->assertOk();
        $this->postJson($op.'/drafts/'.$id.'/done', ['inSync' => true, 'revision' => $doc['revision']], $auth)->assertJson(['syncState' => 'idle']);
        $s = $this->getJson($base)->json();
        $this->assertSame(0, $s['items'][0]['chainItemId']);
        $this->assertTrue($s['items'][0]['synced']);
        $this->assertSame('idle', $s['syncState']);
        $this->assertSame('add item #0', $s['log'][0]['label']);
        // on chain -> the art is public by its hash, with the sandbox CSP
        $this->app['session']->flush();
        $svg = $this->get($this->url('fub-content/sol/item/'.$item['sha256'].'.svg'))->assertOk();
        $this->assertStringContainsString('sandbox', $svg->headers->get('Content-Security-Policy'));
        $this->assertStringStartsWith('image/svg+xml', $svg->headers->get('Content-Type'));
        $this->get($this->url('fub-content/sol/compose.svg?h='.$item['sha256']))->assertOk()->assertSee('fun-l0', false);
        $this->getJson($this->url('api/solfub/meta/'.$fub))->assertNotFound(); // texts public only once published
        $this->signIn();
        // an edit puts the draft back in the queue
        $this->patchJson($base, ['description' => 'Pets that orbit.'])->assertOk()->assertJsonPath('syncState', 'pending');

        // publish: verified on chain (status open), items become live and frozen; additions still allowed
        $this->fakeRpc($this->fubBytes(['tier' => 1, 'slots' => 125, 'mintCap' => 2500]));
        $this->postJson($base.'/published', ['signature' => $sig])->assertStatus(422); // chain still says building
        $this->fakeRpc($this->fubBytes(['status' => 1, 'tier' => 1, 'slots' => 125, 'mintCap' => 2500]));
        $p = $this->postJson($base.'/published', ['signature' => $sig])->assertOk()->json();
        $this->assertSame('published', $p['status']);
        $this->assertTrue($p['items'][0]['live']);
        $this->patchJson($base.'/items/'.$item['id'], ['price' => 9])->assertStatus(422);
        $this->deleteJson($base.'/items/'.$item['id'].'?confirm=1')->assertStatus(422);
        $this->patchJson($base, ['name' => 'Renamed'])->assertStatus(422);
        $this->postJson($base.'/layers', ['name' => 'New layer'])->assertStatus(422);
        $this->postJson($base.'/items', ['layer' => 'background', 'name' => 'Night', 'price' => 8, 'svg' => self::SVG])->assertCreated();
        $meta = $this->getJson($this->url('api/solfub/meta/'.$fub))->assertOk()->json();
        $this->assertSame('Sky', $meta['items']['0']['name']);
        $this->assertSame(hash('sha256', $meta['items']['0']['metaJson']), $meta['items']['0']['metaHash']);
        $this->assertSame($doc['items'][0]['metaHash'], OperatorDoc::metaHash(SolFubDraft::find($id)->items()->first()));
    }

    public function test_operator_api_does_not_exist_without_a_token(): void
    {
        $this->on(['solfub.operator_token' => '']);
        $this->getJson($this->url('api/solfub/operator/pending'), ['Authorization' => 'Bearer '])->assertNotFound();
        $this->on(['solfub.operator_token' => 'short']);
        $this->getJson($this->url('api/solfub/operator/pending'), ['Authorization' => 'Bearer short'])->assertNotFound();
    }

    public function test_committed_drafts_can_not_be_deleted_and_fubs_link_once(): void
    {
        $this->on();
        $this->signIn();
        [$id] = $this->draftWithItem();
        $fub = SolFub::b58encode(str_repeat("\x33", 32));
        $this->fakeRpc($this->fubBytes());
        $this->postJson($this->url('api/solfub/drafts/'.$id.'/commit'), ['fub' => $fub, 'signature' => str_repeat('5', 88)])->assertOk();
        $this->deleteJson($this->url('api/solfub/drafts/'.$id.'?confirm=1'))->assertStatus(422);
        $other = $this->postJson($this->url('api/solfub/drafts'), ['name' => 'Second'])->json();
        $this->postJson($this->url('api/solfub/drafts/'.$other['id'].'/commit'), ['fub' => $fub, 'signature' => str_repeat('5', 88)])->assertStatus(422);
    }

    public function test_stealth_fub_mode_does_not_hide_the_solana_pages_on_their_host(): void
    {
        $this->on(['stealth.features.fub' => 'stealth']);
        $this->get($this->url('fub/7'))->assertOk();
    }

    public function test_base58_helpers(): void
    {
        $this->assertTrue(SolFub::isAddress(self::PROGRAM));
        $this->assertTrue(SolFub::isAddress('11111111111111111111111111111111'));
        $this->assertFalse(SolFub::isAddress('0x2c6a4c4342aeca55'));
        $this->assertFalse(SolFub::isAddress(SolFub::b58encode(str_repeat("\x7f", 31)))); // 31 bytes
        $this->assertFalse(SolFub::isAddress(self::PROGRAM.'1'));
        $this->assertSame(32, strlen((string) SolFub::b58decode(self::PROGRAM)));
        $this->assertSame(self::PROGRAM, SolFub::b58encode((string) SolFub::b58decode(self::PROGRAM)));
        $this->assertSame(64, strlen(SolFub::tosHash()));
        $this->assertStringStartsWith('fub-sol-terms-1', SolFub::termsText());
        $this->assertSame(1, preg_match('/^[\x20-\x7E\n]+$/', SolFub::termsText()));
        $this->assertSame(SolWalletAuth::message('h', 'a', 'n', 'i'), SolWalletAuth::message('h', 'a', 'n', 'i'));
        // SIWS shape wallets accept (Phantom refuses unknown fields such as "Cluster:" with "invalid formatting")
        $m = SolWalletAuth::message('solana.flovatar.com', self::PROGRAM, 'abcDEF123456abcDEF123456', '2026-12-07T01:00:00Z');
        $this->assertMatchesRegularExpression('/\\Asolana\\.flovatar\\.com wants you to sign in with your Solana account:\\n[1-9A-HJ-NP-Za-km-z]{32,44}\\n\\n[^\\n]+\\n\\nURI: https:\\/\\/solana\\.flovatar\\.com\\nVersion: 1\\nChain ID: (mainnet|testnet|devnet|localnet)\\nNonce: [A-Za-z0-9]{8,}\\nIssued At: \\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\dZ\\z/', $m);
        $this->assertStringNotContainsString('Cluster:', $m);
    }
}
