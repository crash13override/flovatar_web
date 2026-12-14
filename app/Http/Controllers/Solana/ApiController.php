<?php

namespace App\Http\Controllers\Solana;

use App\Chain\Solana\Addresses;
use App\Chain\Solana\Art;
use App\Chain\Solana\CategoryMap;
use App\Chain\Solana\Indexer;
use App\Chain\Solana\Reader;
use App\Chain\Solana\SendRelay;
use App\Chain\Solana\SolanaRpc;
use App\Chain\Solana\TxGuard;
use App\Http\Controllers\Controller;
use App\Services\SolanaIslands\RpcError;
use Illuminate\Http\Request;
use InvalidArgumentException;
use Throwable;

/**
 * /sol/api/* of the Solana host (docs/SOLANA-SITE.md §F2/F4). Reads are public chain data; the RPC proxy only lets
 * through what the page needs (blockhash, simulate, statuses); /send broadcasts an already SIGNED transaction that only
 * calls the flovatar program / mpl-core / ComputeBudget (TxGuard); /webhook takes Helius deliveries (authHeader secret).
 * The keyed RPC URL never leaves the server.
 */
class ApiController extends Controller
{
    public const RPC_METHODS = ['getLatestBlockhash', 'simulateTransaction', 'getSignatureStatuses', 'getAccountInfo', 'getMultipleAccounts', 'getBalance', 'getMinimumBalanceForRentExemption',
        'getBlockHeight', 'isBlockhashValid']; // (the last two: expiry checks of slow wallets, resources/js/sol-wallet/send.mjs)

    public function item(Request $r, string $kind, string $id)
    {
        if (! isset(config('solana_chain.kind_ids')[$kind]) || ! preg_match('/^\d{1,20}$/', $id)) {
            abort(404);
        }
        try {
            $item = Reader::make()->item($kind, $id, $r->boolean('fresh'));
        } catch (Throwable $e) {
            report($e);

            return response()->json(['error' => 'chain_unavailable'], 503);
        }
        if (! $item) {
            return response()->json(['onSolana' => false, 'kind' => $kind, 'flowId' => $id, 'address' => Addresses::asset($kind, $id)], 404);
        }

        return response()->json(['onSolana' => true] + $item)->header('Cache-Control', 'no-store');
    }

    /** A wallet's items; Flobits carry slot / category / series from the on-chain map (the page filters what fits). */
    public function wallet(Request $r, string $address)
    {
        try {
            $w = Reader::make()->wallet($address, $r->boolean('fresh'));
            $maps = [];
            $rars = [];
            foreach ($w['items']['flobit'] ?? [] as $f) {
                $p = $f['program'] ?? Addresses::program();
                $maps[$p] ??= CategoryMap::load(null, $p);
                if (Art::isExtra($p) || (config('solana_builders.enabled') && $p === (string) config('solana_builders.program'))) {
                    $rars[$p] ??= \App\Chain\Solana\RarityMap::load(null, $p); // the builders' rarity (what the program checks)
                }
            }
        } catch (Throwable $e) {
            report($e);

            return response()->json(['error' => 'chain_unavailable'], 503);
        }
        foreach ($w['items']['flobit'] ?? [] as $i => $f) {
            $map = $maps[$f['program'] ?? Addresses::program()];
            $c = $map->template($f['template_id']);
            $rar = isset($rars[$f['program'] ?? Addresses::program()]) ? $rars[$f['program'] ?? Addresses::program()]->rarity($f['template_id']) : null;
            $w['items']['flobit'][$i] = array_merge($f, ['slot' => $map->slot($f['template_id']), 'category' => $c['category'] ?? null, 'rarity' => $rar,
                'templateSeries' => $c['series'] ?? null, 'image' => Art::templateImage($f['template_id'], $f['program'] ?? null)]);
        }

        return response()->json($w + ['owner' => $address])->header('Cache-Control', 'no-store');
    }

    public function rpc(Request $r)
    {
        $method = (string) $r->input('method');
        if (! in_array($method, self::RPC_METHODS, true)) {
            return response()->json(['error' => ['code' => -32601, 'message' => 'method not allowed']], 400);
        }
        try {
            return response()->json(['result' => SolanaRpc::make()->call($method, (array) $r->input('params', []), 20)]);
        } catch (RpcError $e) {
            return response()->json(['error' => ['code' => $e->rpcCode, 'message' => $e->getMessage(), 'data' => $e->data]], 200);
        } catch (Throwable $e) {
            return response()->json(['error' => ['code' => -32000, 'message' => 'Solana RPC unavailable']], 503);
        }
    }

    /**
     * Broadcast a signed transaction (W1's FlovatarWallet.signAndSend relays every tx here): flovatar program / mpl-core,
     * plus the builders program (SOLANA_BUILDERS) with Token-2022 / Associated Token as helpers, plus Tensor TCMP while
     * the market is on (SOLANA_MARKET). Programs: self::relayPrograms().
     */
    public static function relayPrograms(): array
    {
        $main = array_merge(Addresses::programs(), [(string) config('solana_chain.mpl_core')]);
        $helpers = [];
        if (config('solana_builders.enabled')) {
            $main[] = (string) config('solana_builders.program');
            // helpers (never a tx's purpose): Token-2022 / Associated Token (ĐUST accounts) and the Ed25519 precompile
            // (buy_pack verifies the site's pack reservation signature in the same tx)
            $helpers = [(string) config('solana_builders.token_program'), (string) config('solana_builders.ata_program'), 'Ed25519SigVerify111111111111111111111111111'];
        }
        if (config('solana_market.enabled')) {
            $main[] = \App\Services\SolanaMarket\MarketDecoder::TCMP;
        }
        // Flobit Upgrader: commit / reveal / retry_randomness go to the upgrader program (ORAO, mpl-core and Token-2022
        // are only called by it through CPI, never top-level)
        if (\App\Chain\Solana\SolSite::upgraderEnabled()) {
            $main[] = (string) config('solana_upgrader.program');
        }

        return [array_values(array_unique(array_filter($main, 'strlen'))), array_values(array_filter($helpers, 'strlen'))];
    }

    /**
     * Broadcast a signed transaction for sign-only accounts (Privy) and the site wallet: programs = relayPrograms() (+ the
     * wallet's own guard instructions, SendRelay::WALLET_GUARDS). skipPreflight by default (the page simulated before
     * the wallet; a slow wallet's fresh blockhash may not be known to the node's preflight yet) + maxRetries; the page
     * re-broadcasts the same bytes until confirmed (SendRelay: those don't eat the new-transaction budget).
     */
    public function send(Request $r)
    {
        $wire = base64_decode((string) $r->input('tx'), true);
        if ($wire === false) {
            return response()->json(['error' => 'bad transaction encoding'], 422);
        }
        try {
            [$main, $helpers] = self::relayPrograms();
            TxGuard::check($wire, $main, array_merge($helpers, SendRelay::WALLET_GUARDS));
        } catch (InvalidArgumentException $e) {
            return response()->json(['error' => 'refused: '.$e->getMessage()], 422);
        }
        try {
            $rpc = SolanaRpc::make();
            $sig = SendRelay::send(fn ($m, $p) => $rpc->call($m, $p), $wire, SendRelay::skipPreflight($r));
        } catch (RpcError $e) {
            return response()->json(['error' => $e->getMessage(), 'data' => $e->data], 422);
        } catch (Throwable $e) {
            return response()->json(['error' => 'Solana RPC unavailable'], 503);
        }

        return response()->json(['signature' => $sig]);
    }

    /** Helius webhook (raw or enhanced): Authorization header = SOLANA_CHAIN_WEBHOOK_SECRET. */
    public function webhook(Request $r)
    {
        $secret = (string) config('solana_chain.webhook_secret');
        if ($secret === '') {
            abort(404);
        }
        if (! hash_equals($secret, (string) $r->header('Authorization'))) {
            return response()->json(['error' => 'unauthorized'], 401);
        }
        $payload = json_decode($r->getContent(), true);
        if (! is_array($payload)) {
            return response()->json(['error' => 'bad payload'], 422);
        }
        try {
            $stats = Indexer::make()->webhook($payload);
        } catch (Throwable $e) {
            report($e);

            return response()->json(['error' => 'not processed'], 500);
        }

        return response()->json(['ok' => true] + $stats);
    }
}
