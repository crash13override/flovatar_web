<?php

namespace App\Support;

use App\Http\Controllers\HomeController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Throwable;

/**
 * Site v2 (refreshed design, docs/SITE-V2.md): SITE_V2_MODE = off | stealth | on, Stealth feature `site_v2`.
 *
 *  off      every page renders exactly as before (no `site-v2` body class, no v2.css link, old markup branches).
 *  stealth  only stealth requests (signed fl_s cookie / admin wallet session) get the v2 look; anonymous visitors,
 *           crawlers and static (headless) builds get the "off" output byte for byte.
 *  on       public, static shells are built with the v2 look.
 *
 * All v2 CSS (resources/scss/v2.scss → public/css/v2.css) is scoped under `body.site-v2`; markup that differs lives in
 * `@if(\App\Support\SiteV2::active()) … @else <old> @endif` branches, so the off path is untouched.
 */
class SiteV2
{
    public const FEATURE = 'site_v2';

    /** Class added to <body> by every layout while v2 is active for the request. */
    public const BODY_CLASS = 'site-v2';

    /**
     * Is the v2 look rendered for this request? (Blade/controllers; marks a stealth render private.)
     * The Solana host (App\Support\Chain, SOLANA_SITE_V2) always gets it, whatever SITE_V2_MODE says.
     */
    public static function active(?Request $request = null): bool
    {
        if (Chain::forcesSiteV2($request)) {
            return true;
        }

        return Stealth::visible(self::FEATURE, $request);
    }

    /** off | stealth | on (config only, never request-based). */
    public static function mode(): string
    {
        return Stealth::mode(self::FEATURE);
    }

    /**
     * ' site-v2' (leading space) while active, '' otherwise: appended to the layout's body class attribute.
     * The homepage also gets 'v2-nav-flow' (before 'site-v2'): its hero starts below the navigation bar instead of under it.
     * The Solana host also gets 'chain-solana' (after 'site-v2'): the per-chain accent token --v2-chain.
     */
    public static function bodyClass(?Request $request = null): string
    {
        if (! self::active($request)) {
            return '';
        }
        $request ??= request();

        return ($request->routeIs('home') ? ' v2-nav-flow' : '').' '.self::BODY_CLASS.(Chain::isSolana($request) ? ' chain-solana' : '');
    }

    /**
     * Brand spelling for page content rendered in v2: ĐUST is written with Đ (U+0110). The v1 views use Ð (U+00D0, Eth)
     * for the token symbol, in text and in Alpine expressions such as x-text="'Ð '+price"; that character has no other
     * use on the site, so the whole page slot is mapped in one place instead of branching every view.
     */
    public static function polish(mixed $html): string
    {
        return str_replace("\u{00D0}", "\u{0110}", (string) $html);
    }

    /**
     * URL of the v2 stylesheet: mix('css/v2.css'). A manifest without the entry (deploy in progress, old build) must
     * not take the whole site down, so it falls back to the plain path.
     */
    public static function cssUrl(): string
    {
        try {
            return (string) mix('css/v2.css');
        } catch (Throwable) {
            return '/css/v2.css';
        }
    }

    /**
     * Flovatar ids for the v2 transaction loader (partials/v2/tx-loader): the homepage picks (config/site_v2.php,
     * HomeController::v2Picks, same 10-minute cache), used when the page knows no Flovatar of the visitor's own.
     * Public data, the same for every visitor (static-safe). Never fails a page: no list = the loader shows its sphere.
     *
     * @return array<int, int>
     */
    public static function loaderPicks(): array
    {
        try {
            $picks = Cache::remember('home-v2-picks-v2', now()->addMinutes(10), fn () => HomeController::v2Picks());
            $ids = array_values(array_filter(array_map(static fn ($p) => (int) ($p['id'] ?? 0), (array) $picks)));

            return array_slice($ids, 0, max(1, (int) config('site_v2.lineup', 12)));
        } catch (Throwable) {
            return [];
        }
    }
}
