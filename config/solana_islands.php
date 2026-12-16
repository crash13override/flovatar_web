<?php

/*
 * Asteroid Islands on Solana (devnet now): the /islands pages of the Solana host (docs/SOLANA-ISLANDS.md,
 * App\Http\Controllers\SolanaIslandsController). The islands program is the native Solana port of the Flow islands
 * contract; TerraKit vouchers and Flovatars arrive on Solana through the Portal.
 *
 * Off by default: without SOLANA_ISLANDS=true no route, markup or script of these pages exists.
 *   SOLANA_ISLANDS          true = /islands on SOLANA_ISLANDS_HOST is the Solana version (registered before the Flow
 *                           islands routes, so the Flow pages stay as they are on every other host)
 *   SOLANA_ISLANDS_HOST     host that serves them; default PORTAL_HOST (solana.flovatar.com). Required.
 *   SOLANA_ISLANDS_RPC_URL  Solana JSON-RPC used by the SERVER (keyed provider, e.g. Helius devnet). Never sent to the
 *                           browser: the page reads through /islands/api/* and broadcasts through /islands/api/send.
 *   SOLANA_ISLANDS_CLUSTER  devnet (default) | mainnet-beta. Explorer links + the Solana account's chain.
 *   SOLANA_ISLANDS_PROGRAM  islands program id (devnet FH1Q…)
 *   SOLANA_ISLANDS_ART_FILE JSON export (or .json.gz) of island templates (id, svg, svgFront, metadata): the art of the
 *                           Solana-only templates (devnet ids 1001+) and the source for machines without the testnet DB
 *                           (local work, CI). Default resources/islands/solana-devnet-art.json.gz. The server reads
 *                           `island_templates` first and falls back to the file when that row doesn't match the chain.
 *   SOLANA_ISLANDS_TESTNET_ART  origin for the art of Flovatars that crossed from Flow testnet (/api/image/nobg/{id});
 *                           empty = this site (the solana host shares the testnet DB).
 *   SOLANA_ISLANDS_MAINNET_FLOVATAR_COLLECTIONS  comma list of Flovatar collections whose items are copies of Flow
 *                           MAINNET Flovatars (devnet rehearsal): labelled "Flovatar", art from flovatar.com.
 * The Solana account reuses the Portal's Privy settings (PORTAL_PRIVY_APP_ID + the built js/portal-privy script).
 */
$mainnetCopies = array_values(array_filter(array_map('trim', explode(',', (string) env('SOLANA_ISLANDS_MAINNET_FLOVATAR_COLLECTIONS', '')))));

return [
    'enabled' => (bool) env('SOLANA_ISLANDS', false),
    'host' => strtolower(trim((string) env('SOLANA_ISLANDS_HOST', env('PORTAL_HOST', '')))),
    'rpc_url' => (string) env('SOLANA_ISLANDS_RPC_URL', ''),
    'cluster' => (string) env('SOLANA_ISLANDS_CLUSTER', 'devnet'),
    'program' => (string) env('SOLANA_ISLANDS_PROGRAM', 'FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6'),
    // default = the art of the Solana-only templates (devnet ids 1001+, release of 15 Dec 2026; docs/SOLANA-ISLANDS.md)
    'art_file' => (string) env('SOLANA_ISLANDS_ART_FILE', resource_path('islands/solana-devnet-art.json.gz')),

    // Flovatar collections on Solana that may stand in PREMIUM slots (the on-chain premium allowlist decides; this list
    // only says how to label and draw them). `art` = URL of the no-background SVG by Flow id.
    'flovatar_collections' => [
        // the Portal instance (crossed from Flow testnet; TEST Flovatars 9,200,001+ borrow the art of testnet #(id-9,200,000))
        'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg' => ['label' => 'Flovatar', 'art' => 'testnet'],
        // the devnet migration rehearsal (copies of mainnet Flovatars held by test wallets)
        'DdbMS4xS8fE5wyjjn7BtV11n3kA2A7ck4RG9dZR7pWoe' => ['label' => 'Flovatar (rehearsal copy)', 'art' => 'https://flovatar.com/api/image/nobg/{id}'],
    ] + array_fill_keys($mainnetCopies, ['label' => 'Flovatar', 'art' => 'https://flovatar.com/api/image/nobg/{id}']),
    'testnet_art' => rtrim((string) env('SOLANA_ISLANDS_TESTNET_ART', ''), '/'),

    // TEST supply bands (flovatar-solana clients/islands/scripts/devnet-test-supply.mjs): never real Flow ids
    'test_voucher_min' => 900_000_000,
    'test_flovatar_band' => [9_200_000, 9_300_000],

    // the Flow islands scene constants (renderer, not on chain): same as the Flow testnet build
    'svg_open' => '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3025.27 4033.12" width="100%" height="100%"',
    'scene_order' => ['sky', 'base', 'structure', '@residents-back', 'structure:front', 'fub', '@caretaker', '@residents-front', 'display', '@display-screen', 'display:front', 'foreground', 'fx'],
    'tier_scale' => ['common' => 0.16, 'epic' => 0.11, 'legendary' => 0.075],
];
