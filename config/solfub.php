<?php

/*
 * FUB on Solana (docs/SOLANA-FUB.md): /fub (directory), /fub/studio (creator) and /fub/{id} (builder + ĐUST mint) on ONE
 * host only, the Solana site (e.g. solana.flovatar.com). Every other host keeps the Flow FUB pages exactly as they are.
 *
 * Off by default. All of these must hold, otherwise no route, markup or script of it exists:
 *   SOLANA_FUB=true
 *   SOLANA_FUB_HOST       the host that serves it (required: there is no "everywhere" mode)
 *   SOLANA_FUB_CLUSTER    devnet | localnet (mainnet is refused in this build)
 *   SOLANA_FUB_PROGRAM_ID the FUB program (defaults to the devnet instance on devnet)
 *
 * The BROWSER reads and sends through the site's JSON-RPC proxy (POST /sol/rpc, config/solana_rpc_proxy.php: the server's
 * keyed RPC behind a method/program allowlist) on devnet: public RPCs answer 429 to home IPs. SOLANA_FUB_RPC_PROXY=false
 * (or a localnet cluster) hands the browser SOLANA_FUB_RPC instead, which must then be PUBLIC (never a keyed URL).
 * SOLANA_FUB_SERVER_RPC (optional) is used by the server
 * only, never sent to the browser. SOLANA_FUB_OPERATOR_TOKEN (>= 32 chars) authenticates the operator CLI on
 * /api/solfub/operator/*; empty = those endpoints don't exist. The operator KEY never comes near this site.
 *
 * The Solana account reuses the portal's Privy package (PORTAL_PRIVY_APP_ID, npm run portal:privy).
 */
$cluster = strtolower(trim((string) env('SOLANA_FUB_CLUSTER', 'devnet')));

return [
    'enabled' => (bool) env('SOLANA_FUB', false),
    'host' => strtolower(trim((string) env('SOLANA_FUB_HOST', ''))),
    // Listed on the site (nav, footer, island page FUB panel / Add FUB, collection F.U.N.s tab, sitemap, homepage copy).
    // Off until the announcement (Luca 16 Dec: announced 17 Dec): the pages still answer at their URLs, nothing links them.
    'listed' => (bool) env('SOLANA_FUB_LISTED', false),
    'cluster' => $cluster,
    // devnet default = the rehearsal instance (8 Dec 2026); the first devnet instance 83hJbmm6…EXHz is closed
    'program_id' => trim((string) env('SOLANA_FUB_PROGRAM_ID', $cluster === 'devnet' ? 'HbqHtr3PByc2PhFfT4GHpwQZc521RghtwKFCvPS9iaEW' : '')),
    'rpc' => trim((string) env('SOLANA_FUB_RPC', $cluster === 'devnet' ? '/sol/rpc' : 'http://127.0.0.1:8899')),
    'rpc_proxy' => (bool) env('SOLANA_FUB_RPC_PROXY', true),
    'server_rpc' => trim((string) env('SOLANA_FUB_SERVER_RPC', '')),
    'dust_decimals' => 8,
    'operator_token' => (string) env('SOLANA_FUB_OPERATOR_TOKEN', ''),
    'explorer' => 'https://explorer.solana.com',

    // creator terms (the sha256 of this exact text is the ToS hash the creator signs with publish)
    'terms_version' => 'fub-sol-terms-1',

    // studio input caps (the program enforces its own)
    'max_upload_bytes' => 524288,
    'max_open_drafts' => 20,
    'login_ttl_seconds' => 600,
];
