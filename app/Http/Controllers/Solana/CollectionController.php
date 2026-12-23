<?php

namespace App\Http\Controllers\Solana;

use App\Chain\Solana\CollectionData;
use App\Chain\Solana\Reader;
use App\Chain\Solana\SolSite;
use App\Chain\Solana\TemplateMeta;
use App\Chain\Solana\WalletKit;
use App\Http\Controllers\CollectionController as FlowCollection;
use App\Http\Controllers\Controller;
use App\Support\Chain;
use App\Support\CollectionCards;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;
use Throwable;

/**
 * /collection/{base58} on the Solana host = testnet's Flow collection page (resources/views/collection.blade.php, same
 * view, same Alpine component `collectionData`) fed by the Solana adapter (resources/js/sol-collection, installed as the
 * chain mixin of collectionData): the wallet's items on Solana (every indexed instance), islands, F.U.N.s, the ĐUST
 * balance and the drip claim (claim_drip of the builders program). The "Still on Flow: N → Portal" box stays for the
 * Flow address the visitor names (?flow=0x…, remembered by the page in localStorage). docs/SOLANA-SITE.md §Collection page.
 *   GET /sol/api/collection/{base58}   the page's data (App\Chain\Solana\CollectionData; ?fresh=1 skips the wallet cache)
 * /my-collection sends a connected wallet to its own page (client side: window.FlovatarWallet).
 */
class CollectionController extends Controller
{
    public function show(Request $r, string $address)
    {
        // the layout / nav render as for Flow's `collection` route (it is the same page)
        if ($route = $r->route()) {
            $route->setAction(array_merge($route->getAction(), ['as' => 'collection']));
        }
        // the Flow controller prepares the template lists (names / categories / rarity of the Flobit templates)
        try {
            $flow = app(FlowCollection::class)($address);
            $data = $flow instanceof View ? $flow->getData() : [];
        } catch (Throwable $e) {
            report($e);
            $data = [];
        }
        $data += ['templates' => [], 'templatesDust' => []];
        // the Flobit template ids of the default instance belong to its art source (TemplateMeta: on solana.flovatar.com
        // flovatar.com's = mainnet ids, this DB is Flow testnet's): the page's list comes from there too, so max-mintable,
        // sorting, filters and names match the cards; this DB's list only when the source is unavailable
        if (($tplHost = TemplateMeta::hostFor(null)) !== '' && ($remote = TemplateMeta::list($tplHost))) {
            $data['templates'] = $remote;
        }
        $flowAddress = strtolower(trim((string) $r->query('flow', '')));
        $solFlow = null;
        // (devnet rehearsal: this site's Flow data is testnet, the copies come from Flow mainnet: no "Still on Flow")
        if (preg_match('/^0x[0-9a-f]{16}$/', $flowAddress) && ! \App\Support\PortalMode::rehearsal()) {
            try {
                $solFlow = Reader::flowHoldings($flowAddress) + ['address' => $flowAddress];
            } catch (Throwable $e) {
                report($e);
            }
        }

        // the shared cards print their Solana expressions only while this page renders (App\Support\CollectionCards); the
        // ĐUST box (Daily / Earned / balance / Claim) is the Solana drip here, whatever the Flow host's ĐUST switch says
        CollectionCards::solana(true);
        $dustFlag = config('flovatar.dustEnabled');
        config(['flovatar.dustEnabled' => true]);
        try {
            $html = view('sol-site.collection', [
                'flowData' => array_merge($data, ['address' => $address, 'addressName' => '']),
                'address' => $address,
                'solFlow' => $solFlow,
                'solFlowUrl' => Chain::flowUrl(),
                'solPortalUrl' => Chain::portalUrl(),
                'client' => SolSite::clientConfig(['collection' => self::clientCollection($address)]),
            ])->render();
        } finally {
            CollectionCards::solana(false);
            config(['flovatar.dustEnabled' => $dustFlag]);
        }

        return response($html);
    }

    /** window.SOL_SITE.collection: what the page adapter needs (no RPC URL, no key). */
    public static function clientCollection(string $address): array
    {
        $claim = (bool) config('solana_dust.claim');

        return [
            'address' => $address,
            'api' => '/sol/api/collection/'.$address,
            // ĐUST mints with the account menu's labels: the site's mint first, the test mints (test clusters only) after
            'dust' => WalletKit::dustTokens(),
            'claim' => $claim,
            'dripProgram' => $claim ? (string) config('solana_dust.builders_program') : null,
            'send' => WalletKit::pageEnabled() ? ['send' => '/sol/api/wallet/send', 'simulate' => '/sol/api/wallet/simulate'] : null,
        ];
    }

    public function api(Request $r, string $address)
    {
        return response()->json(CollectionData::forWallet($address, $r->boolean('fresh')))->header('Cache-Control', 'no-store');
    }

    public function mine()
    {
        return response()->view('sol-site.my-collection', ['client' => SolSite::clientConfig()]);
    }
}
