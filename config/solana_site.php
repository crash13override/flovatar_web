<?php

/*
 * The Solana site (docs/SOLANA-SITE.md, App\Support\Chain): one codebase, the chain is picked by the HOST of the request.
 * The Solana host (e.g. solana.flovatar.com) is the Solana side of the site; every other host is the Flow site.
 *
 * Off by default: with SOLANA_SITE_HOST empty there is no Solana host, every request is Flow and every page renders
 * exactly as before. Even with a Solana host set, the Flow host output is unchanged unless SOLANA_SITE_FLOW_PILL=true.
 *
 *   SOLANA_SITE_HOST       host(s) of the Solana site, comma separated (first = canonical), e.g. solana.flovatar.com.
 *                          Empty = no Solana host.
 *   SOLANA_SITE_URL        origin of the Solana site for links from the other host. Default https://<first host>.
 *   SOLANA_SITE_FLOW_URL   origin of the Flow site for links from the Solana host. Default by network:
 *                          testnet -> https://testnet.flovatar.com, otherwise https://flovatar.com.
 *   SOLANA_SITE_V2         true (default) = the Solana host always renders the v2 design (SITE_V2_MODE is ignored there).
 *   SOLANA_SITE_NOINDEX    true (default) = noindex on the Solana host (<meta name="robots"> + X-Robots-Tag) while the
 *                          Solana site is reserved (Luca, 7 Dec 2026, Q10 a).
 *   SOLANA_HOME_V2         false (default) = "/" of the Solana host stays the Portal (Luca, 7 Dec 2026: until ~23 Dec);
 *                          the Portal is also at /portal. true = "/" is the v2 homepage with the Portal call to action and
 *                          the Portal lives at /portal only. Needs PORTAL_ENABLED=true for the Portal routes.
 *   SOLANA_SITE_FLOW_PILL  false (default) = the chain pill shows on the Solana host only; true = also on the Flow host
 *                          (v2 navigation), linking to the Solana side. Changes the Flow pages: leave off until launch.
 *   SOLANA_SITE_FLOW_ONLY  comma list of path patterns (Request::is) that only exist on Flow; replaces the default list.
 *                          On the Solana host they render "This feature lives on Flow" with a link to the same path on
 *                          the Flow host instead of the Flow page (which would talk to Flow wallets/contracts).
 */

$list = static fn ($raw, array $default = []): array => ($raw === null || trim((string) $raw) === '')
    ? $default
    : array_values(array_filter(array_map(static fn ($s) => trim((string) $s), explode(',', (string) $raw)), static fn ($s) => $s !== ''));

return [
    'hosts' => array_map('strtolower', $list(env('SOLANA_SITE_HOST'))),
    // empty = derived by App\Support\Chain (https://<first host>; Flow origin by services.flow.network)
    'url' => rtrim(trim((string) env('SOLANA_SITE_URL', '')), '/'),
    'flow_url' => rtrim(trim((string) env('SOLANA_SITE_FLOW_URL', '')), '/'),
    'force_v2' => (bool) env('SOLANA_SITE_V2', true),
    'noindex' => (bool) env('SOLANA_SITE_NOINDEX', true),
    'home_v2' => (bool) env('SOLANA_HOME_V2', false),
    'flow_pill' => (bool) env('SOLANA_SITE_FLOW_PILL', false),
    // Flow host → Solana links (App\Support\FlowCrosslinks): "Moved to Solana →" on showroom cards, "On Solana: N items"
    // on Flow collection pages (wallets linked through the Portal), and the chain pill (implies flow_pill). Off = the
    // Flow host is byte-identical.
    'flow_crosslinks' => (bool) env('SOLANA_FLOW_CROSSLINKS', false),

    // Flow-only features (plan §1/§3): historical events, Dapper / Flow wallet flows, Flow sales pages, Flow EVM gallery.
    'flow_only' => $list(env('SOLANA_SITE_FLOW_ONLY'), [
        'treasure-hunting',
        'pack/login',
        'fub-sale',
        'land-sale',
        'fub-test',
        'evm',
        'pack-rewind', 'pack-rewind/*',
        'terrakit/check', 'terrakit/check/*',
        // Flow minting and Flow sales (W1 copy audit, 8 Dec 2026): the builders mint with Flow contracts until the Solana
        // builders ship (plan F7), packs are sold on Flow, /marketplace is the Flow storefront (Solana: /market)
        'builder', 'builder/*', 'flobot/builder', 'flobot/builder/*', 'builder-psyche',
        'pack', 'pack/*', 'sportpacks',
        'marketplace', 'marketplace/*',
        // the 2022 FUB sale page (the Solana FUB pages, when served on this host, are host-bound routes and win) and the
        // Flow transaction history (prices in FLOW)
        'fub', 'transactions', 'transactions/*',
        // Flobit Upgrader (Flow contract FlovatarComponentUpgrader; the Solana host has its own upgrade steps)
        'upgrader',
        // Flobit combos page (previews and links use this host's Flow template ids)
        'flobits/combos',
    ]),
];
