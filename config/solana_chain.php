<?php

/*
 * Solana read layer + indexer + item pages of the Solana host (app/Chain/Solana/*, docs/SOLANA-SITE.md §F2/F4).
 *
 * Off by default: without SOLANA_SITE_DATA=true the Solana host keeps the Flow showroom/collection/item routes (and the
 * Flow host never changes: every route here is registered on the Solana host(s) of config/solana_site.php only).
 *
 *   SOLANA_SITE_DATA            true = /showroom, /collection/{base58}, /flovatars/{id}, /flobits… on the Solana host
 *                               read Solana (indexer tables sol_* + Helius DAS), with chain badges and owner actions
 *   SOLANA_CHAIN_CLUSTER        devnet (default) | mainnet-beta
 *   SOLANA_CHAIN_RPC_URL        server-side keyed RPC with DAS (Helius). Never sent to the browser or logged.
 *   SOLANA_CHAIN_HELIUS_KEY_FILE  alternative to the URL: a file that contains a Helius URL with ?api-key=… (e.g.
 *                               ~/secure/solana-mainnet/helius-rpc.url). The key is read at runtime and the URL is built
 *                               for the cluster (devnet.helius-rpc.com / mainnet.helius-rpc.com). Never committed.
 *                               Neither set → the public RPC of the cluster (no DAS: item pages fall back to raw reads).
 *   SOLANA_CHAIN_FLOVATAR_PROGRAM  flovatar program (equip / unequip / asset PDAs). Devnet default = the PORTAL instance
 *                               5x55… : it holds the crossed devnet assets and the typed-slot category map. (The default
 *                               devnet id xKLZ… has a config but NO category map, so equip there fails with
 *                               AccountNotInitialized: docs/EQUIP-SLOTS.md "Instances without a map".)
 *   SOLANA_CHAIN_COLLECTIONS    optional JSON {"<collection>": "<kind>"} (mainnet: the wave-1 collections)
 *   SOLANA_CHAIN_EXTRA_PROGRAMS comma list of OTHER deployments of the flovatar program to index too (devnet: the builders
 *                               instance BuwUz…); each brings its 5 collections (PDAs ["collection", kind]). Items carry
 *                               their program; equip / gift / market txs target it. The builders program (SOLANA_BUILDERS
 *                               on) is added automatically when it differs from SOLANA_CHAIN_FLOVATAR_PROGRAM.
 *   SOLANA_CHAIN_ART_HOST       origin of the Flow-side art for crossed items (/api/image/template/{id}, /api/image/{id});
 *                               '' = this site. Devnet crossings come from Flow TESTNET → https://testnet.flovatar.com
 *   SOLANA_CHAIN_WEBHOOK_SECRET Helius webhook "authHeader" value; empty = the webhook endpoint answers 404
 *   SOLANA_CHAIN_FLOW_URL_ITEMS true (default) = items that live on Flow link to the Flow host's item page
 */
$collections = json_decode((string) env('SOLANA_CHAIN_COLLECTIONS', ''), true);
$cluster = (string) env('SOLANA_CHAIN_CLUSTER', 'devnet');

return [
    'enabled' => (bool) env('SOLANA_SITE_DATA', false),
    'cluster' => $cluster,
    'rpc_url' => (string) env('SOLANA_CHAIN_RPC_URL', ''),
    'helius_key_file' => (string) env('SOLANA_CHAIN_HELIUS_KEY_FILE', ''),
    // DAS API on the RPC (getAsset, getAssetsByOwner …): null = auto (Helius URL), true / false = force
    'das' => env('SOLANA_CHAIN_DAS') === null ? null : filter_var(env('SOLANA_CHAIN_DAS'), FILTER_VALIDATE_BOOLEAN),
    'public_rpc' => $cluster === 'mainnet-beta' ? 'https://api.mainnet-beta.solana.com' : 'https://api.devnet.solana.com',

    'flovatar_program' => (string) env('SOLANA_CHAIN_FLOVATAR_PROGRAM', '5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K'),
    'mpl_core' => 'CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d',
    'extra_programs' => array_values(array_filter(array_map('trim', explode(',', (string) env('SOLANA_CHAIN_EXTRA_PROGRAMS', ''))))),

    // collection address => kind. Kind numbers = the program's asset kinds (PDA ["asset", kind u8, flow_id u64 LE]).
    'collections' => is_array($collections) && $collections ? $collections : [
        'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg' => 'flovatar',
        '3HpAwe1LEVgExEi9W6DrUcxVxAUjgdvCSSuGBMGrRbeh' => 'flobit',
        'BX2RrKkyCwoceobyTzyK2UXGtYbyqKysY3sMgzdcS3PL' => 'flobot',
        '6avCnDHrsd84LqdRfngtR8hniCpx7Wo6CVm2SrrmkdeG' => 'collectible',
        '8kzYkPtQhi6DXCQx86GKiztAnAPYSG7UwgL5uaE2FXLF' => 'pack',
    ],
    'kind_ids' => ['flovatar' => 1, 'flobit' => 2, 'flobot' => 3, 'collectible' => 4, 'pack' => 5],
    'kind_labels' => ['flovatar' => 'Flovatars', 'flobit' => 'Flobits', 'flobot' => 'Flobots', 'collectible' => 'Stardust Collectibles', 'pack' => 'Packs'],

    // typed equip slots (docs/EQUIP-SLOTS.md): category code => slot, and which slots each host kind has
    'slots' => [8 => 'accessory', 9 => 'hat', 10 => 'eyeglasses', 11 => 'background'],
    'host_slots' => ['flovatar' => [8, 9, 10, 11], 'flobot' => [11]]
        // Psyche Likee background (flovatar program equip_host kind 4, branch feat/likee-background): on only where the
        // instance runs a program with it (devnet rehearsal); a Likee wears one background, drawn behind every layer
        + (env('SOLANA_LIKEE_BACKGROUND', false) ? ['collectible' => [11]] : []),

    'art_host' => rtrim((string) env('SOLANA_CHAIN_ART_HOST', ''), '/'),
    // SOLANA_CHAIN_FLOW_SCHEMA: MySQL schema (same server, read-only grant) holding the Flow side of the collection
    // (flovatars, flobots, dust_collectibles, flovatar_components) shown by the Solana pages; '' = this site's DB.
    // Devnet rehearsal: the mainnet site's schema, so the showroom/items show the real Flow collection (App\Chain\FlowCatalog).
    'flow_schema' => (string) env('SOLANA_CHAIN_FLOW_SCHEMA', ''),
    'webhook_secret' => (string) env('SOLANA_CHAIN_WEBHOOK_SECRET', ''),
    'flow_item_links' => (bool) env('SOLANA_CHAIN_FLOW_URL_ITEMS', true),

    // short caches: the chain is the source of truth, the tables are a read model
    'asset_ttl' => (int) env('SOLANA_CHAIN_ASSET_TTL', 15),
    'wallet_ttl' => (int) env('SOLANA_CHAIN_WALLET_TTL', 15),
    'showroom_page_size' => 24,
];
