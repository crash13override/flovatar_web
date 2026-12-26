<?php

namespace App\Support;

use Illuminate\Http\Request;

/**
 * Chain context of a request (config/solana_site.php, docs/SOLANA-SITE.md): one codebase, the chain is picked by the host.
 *
 *  current()     'solana' on a configured Solana host (SOLANA_SITE_HOST), 'flow' everywhere else, and for console /
 *                static (headless) builds, which have no request.
 *  isSolana() / isFlow()
 *  cacheKey($k)  shared cache key for data that differs per chain: Flow keys are unchanged (same entries as before),
 *                Solana keys get the 'sol:' prefix, so one chain's answer is never served on the other host.
 *
 * App\Http\Middleware\ChainContext resolves the chain once per request (request attribute `chain`) and adds the
 * noindex header on the Solana host. Nothing here changes the Flow host while SOLANA_SITE_FLOW_PILL is off.
 */
class Chain
{
    public const FLOW = 'flow';

    public const SOLANA = 'solana';

    public const ATTRIBUTE = 'chain';

    public static function current(?Request $request = null): string
    {
        $request ??= self::currentRequest();
        if (! $request) {
            return self::FLOW;
        }
        $cached = $request->attributes->get(self::ATTRIBUTE);
        if ($cached === self::FLOW || $cached === self::SOLANA) {
            return $cached;
        }

        return self::forHost($request->getHost());
    }

    /** Chain of a host name (no request needed): 'solana' for a configured Solana host, else 'flow'. */
    public static function forHost(?string $host): string
    {
        $host = strtolower(trim((string) $host));

        return $host !== '' && in_array($host, self::solanaHosts(), true) ? self::SOLANA : self::FLOW;
    }

    public static function isSolana(?Request $request = null): bool
    {
        return self::current($request) === self::SOLANA;
    }

    public static function isFlow(?Request $request = null): bool
    {
        return self::current($request) === self::FLOW;
    }

    /** Is there a Solana host at all (SOLANA_SITE_HOST set)? */
    public static function solanaSiteConfigured(): bool
    {
        return self::solanaHosts() !== [];
    }

    /** @return array<int, string> */
    public static function solanaHosts(): array
    {
        return array_values(array_filter(array_map(
            static fn ($h) => strtolower(trim((string) $h)),
            (array) config('solana_site.hosts', [])
        )));
    }

    public static function cacheKey(string $key, ?Request $request = null): string
    {
        return self::isSolana($request) ? 'sol:'.$key : $key;
    }

    // ------------------------------------------------------------------ Solana host behaviour

    /** The Solana host always renders the v2 design (SOLANA_SITE_V2, default on). */
    public static function forcesSiteV2(?Request $request = null): bool
    {
        return self::isSolana($request) && (bool) config('solana_site.force_v2', true);
    }

    /** noindex (meta robots + X-Robots-Tag) for this request: Solana host while SOLANA_SITE_NOINDEX is on. */
    public static function noindex(?Request $request = null): bool
    {
        return self::isSolana($request) && (bool) config('solana_site.noindex', true);
    }

    /** "/" of the Solana host is the v2 homepage (SOLANA_HOME_V2) instead of the Portal. */
    public static function solanaHomeV2(): bool
    {
        return (bool) config('solana_site.home_v2', false);
    }

    /**
     * Chain pill in the v2 navigation: always on the Solana host, on the Flow host only with SOLANA_SITE_FLOW_PILL or
     * SOLANA_FLOW_CROSSLINKS.
     */
    public static function showPill(?Request $request = null): bool
    {
        if (! self::solanaSiteConfigured()) {
            return false;
        }

        return self::isSolana($request) || (bool) config('solana_site.flow_pill', false) || (bool) config('solana_site.flow_crosslinks', false);
    }

    /** Is this path a Flow-only feature (SOLANA_SITE_FLOW_ONLY)? Paths this Solana host serves itself never are. */
    public static function isFlowOnlyPath(Request $request): bool
    {
        $patterns = array_values(array_filter((array) config('solana_site.flow_only', []), static fn ($p) => is_string($p) && $p !== ''));
        $served = self::servedOnSolana($request);

        return $patterns !== [] && $request->is(...$patterns) && ($served === [] || ! $request->is(...$served));
    }

    /**
     * Paths of the Flow-only list that the Solana host serves itself: /builder/asteroid = the Asteroid Islands builder on
     * Solana while the Solana islands pages are served on this host (routes/solana-islands.php); on the Flow host it
     * stays the Flow asteroid builder.
     *
     * @return list<string>
     */
    public static function servedOnSolana(?Request $request = null): array
    {
        $paths = CrossChain::islandsHere($request) ? ['builder/asteroid'] : [];
        // the Solana Flobit Upgrader page (routes/solana-site.php, SOLANA_UPGRADER)
        if (\App\Chain\Solana\SolSite::upgraderPageEnabled()) {
            $paths[] = 'upgrader';
        }

        return $paths;
    }

    // ------------------------------------------------------------------ cross-chain links

    public static function solanaUrl(): string
    {
        $url = rtrim((string) config('solana_site.url', ''), '/');
        if ($url !== '') {
            return $url;
        }
        $hosts = self::solanaHosts();

        // No Solana host on this server (develop / SOLANA_POINTERS, config/solana_pointers.php): the public Solana site
        return $hosts ? 'https://'.$hosts[0] : rtrim(trim((string) config('solana_pointers.url', '')), '/');
    }

    public static function flowUrl(): string
    {
        $url = rtrim((string) config('solana_site.flow_url', ''), '/');
        if ($url !== '') {
            return $url;
        }

        return (string) config('services.flow.network') === 'testnet' ? 'https://testnet.flovatar.com' : 'https://flovatar.com';
    }

    /** Origin of the other chain's site. */
    public static function otherUrl(?Request $request = null): string
    {
        return self::isSolana($request) ? self::flowUrl() : self::solanaUrl();
    }

    /**
     * Where "Go to the <other> side" goes, the same on every page (a subpage may not exist on the other side, Luca 16 Dec):
     * from Flow the Solana site's Portal (<Solana site>/portal: it says where you are going), from Solana the Flow home.
     */
    public static function otherHomeUrl(?Request $request = null): string
    {
        return self::isSolana($request) ? rtrim(self::flowUrl(), '/').'/' : rtrim(self::solanaUrl(), '/').'/portal';
    }

    /** The same page on the Flow host (Flow-only features). */
    public static function samePageOnFlow(?Request $request = null): string
    {
        $request ??= self::currentRequest();

        return self::flowUrl().($request ? $request->getRequestUri() : '/');
    }

    /** Where "Visit the Portal" goes: the Portal on the Solana host (/portal is always registered with PORTAL_ENABLED). */
    public static function portalUrl(?Request $request = null): string
    {
        // SOLANA_PORTAL_URL (config/solana_pointers.php): the Flow host's link to the Portal while it is the root page of
        // the deployed Solana site (default https://solana.flovatar.com/); empty = <Solana site>/portal
        $override = trim((string) config('solana_pointers.portal_url', ''));
        if ($override !== '' && ! self::isSolana($request)) {
            return $override;
        }

        return (self::isSolana($request) ? '' : self::solanaUrl()).'/portal';
    }

    /** Label + glyph of a chain for the pill. */
    public static function label(?string $chain = null): string
    {
        return ($chain ?? self::current()) === self::SOLANA ? 'Solana' : 'Flow';
    }

    private static function currentRequest(): ?Request
    {
        if (! app()->bound('request')) {
            return null;
        }
        $r = app('request');

        return $r instanceof Request ? $r : null;
    }
}
