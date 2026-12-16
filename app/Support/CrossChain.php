<?php

namespace App\Support;

use Illuminate\Http\Request;

/**
 * Links between the Flow and the Solana site (config/solana_nav.php, docs/SOLANA-SITE.md §Between the hosts):
 *
 *  redirectFor()   an item / collection URL whose owner address belongs to the other chain (0x… on the Solana host,
 *                  base58 on the Flow host) -> the same path + query on the other host (302). Item ids are the same
 *                  on both chains (the Portal claim is 1:1), so the link keeps working wherever it was shared.
 *  canonical()     <link rel="canonical"> of a Solana-host page: the item's own host when the page set one
 *                  (setCanonical), else the same path on the Flow site (SOLANA_SITE_CANONICAL=flow, until the public
 *                  launch) or on the Solana host (self). The Flow host keeps its canonical untouched.
 *  welcome()       first-visit banner on the Solana host (SOLANA_SITE_WELCOME).
 *  islandsHere() / fubHere()   the Solana Islands / FUB pages are served on this host (for the v2 navigation).
 */
class CrossChain
{
    private const CANONICAL = 'flovatar.canonical';

    public static function isFlowAddress(string $s): bool
    {
        return (bool) preg_match('/^0x[0-9a-fA-F]{16}$/', $s);
    }

    /** Flow item-page segment => CrossChainMap kind (the item pages /{segment}/{id} and /{segment}/{id}/{owner}). */
    public const ITEM_SEGMENTS = ['flovatars' => 'flovatar', 'flobots' => 'flobot', 'components' => 'flobit', 'collectibles' => 'collectible'];

    /**
     * "This item now lives on Solana": a Flow-host item page (with or without the owner segment) of an item whose asset
     * exists on Solana (App\Chain\CrossChainMap::chainOf, the sol_assets index, no RPC call) -> its Solana item page.
     * Only with W2's Solana data pages on (solana_chain.enabled), on the Flow host. The Solana host shows every item by
     * id with a chain badge, so it never sends an item back to Flow.
     */
    public static function movedItemUrl(Request $request): ?string
    {
        if (Chain::isSolana($request) || ! config('solana_chain.enabled', false) || ! class_exists(\App\Chain\CrossChainMap::class)) {
            return null;
        }
        $seg = $request->segments();
        if (count($seg) < 2 || count($seg) > 3 || ! isset(self::ITEM_SEGMENTS[$seg[0]]) || ! preg_match('/^\d{1,20}$/', $seg[1])) {
            return null;
        }
        $kind = self::ITEM_SEGMENTS[$seg[0]];
        // only kinds the Solana host has an item page for (routes/solana-site.php: sol.flovatar, sol.flobot, sol.flobit)
        if (! \Illuminate\Support\Facades\Route::has('sol.'.$kind) || \App\Chain\CrossChainMap::chainOf($kind, $seg[1]) !== Chain::SOLANA) {
            return null;
        }
        $url = \App\Chain\CrossChainMap::itemUrl($kind, $seg[1], Chain::SOLANA);
        $query = (string) $request->getQueryString();

        return $url === null ? null : $url.($query !== '' ? '?'.$query : '');
    }

    /**
     * `<link rel="alternate">` of an item page: the same item on the other chain's site (the item id is the same on both
     * chains). Only once the Solana site is public (SOLANA_SITE_NOINDEX off) and the Solana host has item pages
     * (SOLANA_SITE_DATA); before that nothing changes on either host.
     */
    public static function alternateUrl(?Request $request = null): ?string
    {
        $request ??= request();
        if (! Chain::solanaSiteConfigured() || config('solana_site.noindex', true) || ! config('solana_chain.enabled', false)) {
            return null;
        }
        $seg = $request->segments();
        if (count($seg) < 2 || count($seg) > 3 || ! isset(self::ITEM_SEGMENTS[$seg[0]]) || ! preg_match('/^\d{1,20}$/', $seg[1])
            || ! \Illuminate\Support\Facades\Route::has('sol.'.self::ITEM_SEGMENTS[$seg[0]])) {
            return null;
        }
        $origin = Chain::isSolana($request) ? Chain::flowUrl() : Chain::solanaUrl();

        return $origin === '' ? null : $origin.'/'.$seg[0].'/'.$seg[1];
    }

    /** 302 target on the other chain's host, or null (stay). GET/HEAD only, and only with a Solana host configured. */
    public static function redirectFor(Request $request): ?string
    {
        if (! Chain::solanaSiteConfigured() || ! config('solana_nav.redirects', true) || ! in_array($request->getMethod(), ['GET', 'HEAD'], true)) {
            return null;
        }
        if (($moved = self::movedItemUrl($request)) !== null) {
            return $moved;
        }
        $patterns = array_values(array_filter((array) config('solana_nav.address_paths', []), 'is_string'));
        if ($patterns === [] || ! $request->is(...$patterns)) {
            return null;
        }
        $segments = $request->segments();
        $address = (string) end($segments);
        $solana = Chain::isSolana($request);
        $foreign = $solana ? self::isFlowAddress($address) : SolFub::isAddress($address);
        if (! $foreign) {
            return null;
        }
        // Solana data pages on (W2, SOLANA_SITE_DATA / config solana_chain.enabled): the Solana host serves every item by id
        // whatever the address (whole collection with chain badges) and knows where it lives: no address-based redirect.
        if ($solana && config('solana_chain.enabled', false) && $request->is('flovatars/*/*', 'flobots/*/*', 'components/*/*', 'collectibles/*/*')) {
            return null;
        }
        $origin = $solana ? Chain::flowUrl() : Chain::solanaUrl();

        return $origin === '' ? null : $origin.$request->getRequestUri();
    }

    /** An item page names the host where the item lives now (e.g. the Solana item page of a Flovatar still on Flow). */
    public static function setCanonical(string $url, ?Request $request = null): void
    {
        ($request ?? request())->attributes->set(self::CANONICAL, $url);
    }

    public static function canonical(?Request $request = null): string
    {
        $request ??= request();
        $set = $request->attributes->get(self::CANONICAL);
        if (is_string($set) && $set !== '') {
            return $set;
        }
        $origin = config('solana_nav.canonical', 'flow') === 'self' ? $request->getSchemeAndHttpHost() : Chain::flowUrl();

        return $origin.'/'.ltrim($request->path() === '/' ? '' : $request->path(), '/');
    }

    public static function welcome(?Request $request = null): bool
    {
        return Chain::isSolana($request) && (bool) config('solana_nav.welcome', true);
    }

    /** Solana Islands pages on this host (SOLANA_ISLANDS + SOLANA_ISLANDS_HOST). */
    public static function islandsHere(?Request $request = null): bool
    {
        $request ??= request();

        return (bool) config('solana_islands.enabled') && strtolower((string) config('solana_islands.host')) === strtolower($request->getHost());
    }

    /** Solana FUB pages on this host (App\Support\SolFub). */
    public static function fubHere(?Request $request = null): bool
    {
        $request ??= request();

        return SolFub::active() && SolFub::host() === strtolower($request->getHost());
    }

    /** The Solana FUB is linked from the site (SOLANA_FUB_LISTED): off = unlisted, reachable only by its URLs. */
    public static function fubListed(?Request $request = null): bool
    {
        return self::fubHere($request) && (bool) config('solfub.listed', false);
    }

    /** Solana market pages (/market, W2's SOLANA_MARKET + SOLANA_MARKET_HOST) on this host. */
    public static function marketHere(?Request $request = null): bool
    {
        $request ??= request();

        return (bool) config('solana_market.enabled') && strtolower((string) config('solana_market.host')) === strtolower($request->getHost());
    }
}
