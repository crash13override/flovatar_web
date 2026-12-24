<?php

namespace App\Support;

use Illuminate\Http\Request;

/**
 * Edge-cacheable anonymous pages (Cloudflare Cache Rule, see docs/EDGE-CACHE.md).
 *
 * A request is "stateless" when it can be answered without a Laravel session:
 *  - anonymous GET/HEAD (no session cookie, no remember cookie) to any web route that
 *    does not need a session (see SESSION_PATHS), or
 *  - GET/HEAD to a path that never needs a session (ALWAYS_STATELESS_PATHS), or
 *  - an anonymous read-only search POST (READONLY_POST_PATHS, CSRF-exempt).
 * Stateless requests get an in-memory session that is never saved and no cookies are
 * set (except the encrypted login-nonce cookie issued by /login/nonce).
 *
 * Stateless GETs to PUBLIC_PATHS get
 *   Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300
 * so Cloudflare can cache them for 60 s. Everything else that carries a session gets
 *   Cache-Control: private, no-store.
 */
class PublicCache
{
    public const ATTRIBUTE = 'flovatar.stateless';

    public const PUBLIC_HEADER = 'public, max-age=0, s-maxage=60, stale-while-revalidate=300';

    public const PRIVATE_HEADER = 'private, no-store';

    /** Paths (Request::is patterns) that always need a real session. Checked first. */
    public const SESSION_PATHS = [
        'login', 'logout', 'csrf-token',
        'pack', 'pack/*', 'sportpacks',
        'twitter/*', 'flovatars/*/*/twitter',
        'treasure-hunting', 'treasure-hunting/*',
        'subscribe', 'graffle',
        'admin', 'admin/*', 'sanctum/*',
        'api/v2/auth/*',
        'passkey', 'passkey/*',
        'chat/tester/*', // sets the FlovaChat tester cookie (stateless requests may not set cookies)
    ];

    /** GET paths that never need a session, even for logged-in users (images, JSON). */
    public const ALWAYS_STATELESS_PATHS = [
        'api/image/*', 'templates/svg/*', 'templates/data/*',
        'flovatars/json/*', 'flobots/json/*', 'components/json/*', 'collectibles/json/*',
        'accessories/json/*', 'evm/collections/*',
    ];

    /** Public pages: anonymous GETs get the shared-cache header. */
    public const PUBLIC_PATHS = [
        '/', 'builder', 'builder/*', 'flobot/builder',
        'marketplace', 'marketplace/*',
        'showroom', 'showroom/*',
        'flovatars/*', 'flobots/*', 'collectibles/*', 'components/*', 'flobits/*', 'dust/accessories/*',
        'collection/*',
        'transactions', 'transactions/*',
        'explore', 'story', 'terms', 'privacy', 'policy', 'dust', 'upgrader',
        'portal', // flovatar.com/portal (PORTAL_PAGE_MODE): same page for every visitor; 404 while off
        'api/image/*', 'templates/svg/*', 'templates/data/*',
        'accessories/json/*', 'evm/collections/*',
    ];

    /**
     * Public pages of the Solana host only (App\Support\Chain): /get-started left the Flow site (its 404 stays uncached
     * there). The Portal, the belt, the market and the rankings render the same HTML for every anonymous visitor (live
     * data and wallet UI load in the browser), so a Cloudflare cache rule may keep them 60 s (solana-audit 16 Dec).
     * Their JSON APIs (islands/api/*, market/api/*) keep their own headers: never add a wildcard that reaches them.
     */
    public const SOLANA_PUBLIC_PATHS = ['get-started', 'portal', 'islands', 'market', 'market/activity', 'market/item/*', 'get-dust', 'rankings'];

    /** Solana-host public pages by exact pattern (island pages /islands/{serial}, not /islands/api/... or scene.svg). */
    public const SOLANA_PUBLIC_PATTERNS = ['#^islands/\d+$#'];

    /** PUBLIC_PATHS that stay private on the Solana host (none today; /portal there is the Portal itself, now public above). */
    public const SOLANA_PRIVATE_PATHS = [];

    /** Read-only search endpoints called with POST from public pages (no CSRF, no session). */
    public const READONLY_POST_PATHS = [
        'search',
        'showroom/search', 'showroom/flobot/search', 'showroom/dust-collectible/search',
        'transactions/search',
        'builder/search', 'flobot/builder/search',
        // islands: re-read one island from the chain into the index (changes no user state; throttled per IP)
        'api/islands/*/refresh',
        // Solana host read-only RPC relays (method allowlist, CSRF-exempt, per-IP throttle): the collection page calls
        // sol/api/rpc on load, which gave every anonymous visitor a session cookie = no edge cache on later pages
        'sol/api/rpc', 'islands/api/rpc', 'market/api/rpc',
    ];

    /** Status codes a shared cache may keep for 60 s. */
    public const CACHEABLE_STATUS = [200, 203, 301, 302, 404, 410];

    public static function hasSessionCookie(Request $request): bool
    {
        if ($request->cookies->has(config('session.cookie'))) {
            return true;
        }
        foreach ($request->cookies->keys() as $name) {
            if (str_starts_with($name, 'remember_web_')) {
                return true;
            }
        }

        return false;
    }

    public static function isReading(Request $request): bool
    {
        return in_array($request->getMethod(), ['GET', 'HEAD', 'OPTIONS'], true);
    }

    /** Decide (and remember) whether this request runs without a session. */
    public static function isStateless(Request $request): bool
    {
        if ($request->attributes->has(self::ATTRIBUTE)) {
            return (bool) $request->attributes->get(self::ATTRIBUTE);
        }

        $stateless = self::decide($request);
        $request->attributes->set(self::ATTRIBUTE, $stateless);

        return $stateless;
    }

    protected static function decide(Request $request): bool
    {
        if ($request->is(...self::SESSION_PATHS)) {
            return false;
        }

        if (self::isReading($request)) {
            if ($request->is(...self::ALWAYS_STATELESS_PATHS)) {
                return true;
            }
            // stealth launch: a VALID signed fl_s cookie = an admin/tester (App\Support\Stealth) → real session, never shared
            if (Stealth::cookiePayload($request) !== null) {
                return false;
            }

            return ! self::hasSessionCookie($request);
        }

        if ($request->isMethod('POST') && $request->is(...self::READONLY_POST_PATHS)) {
            return ! self::hasSessionCookie($request);
        }

        return false;
    }

    /** Stateless GET/HEAD to a public page: may be stored by Cloudflare. */
    public static function isPublicPage(Request $request): bool
    {
        return in_array($request->getMethod(), ['GET', 'HEAD'], true)
            && self::isStateless($request)
            && (Chain::isSolana($request)
                ? ($request->is(...self::PUBLIC_PATHS) && (self::SOLANA_PRIVATE_PATHS === [] || ! $request->is(...self::SOLANA_PRIVATE_PATHS)))
                    || $request->is(...self::SOLANA_PUBLIC_PATHS) || self::matchesSolanaPattern($request)
                : $request->is(...self::PUBLIC_PATHS));
    }

    private static function matchesSolanaPattern(Request $request): bool
    {
        foreach (self::SOLANA_PUBLIC_PATTERNS as $re) {
            if (preg_match($re, $request->path()) === 1) {
                return true;
            }
        }

        return false;
    }
}
