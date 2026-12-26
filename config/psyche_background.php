<?php

/*
 * Psyche Likee background (2026-12): a Flovatar background Flobit (FlovatarComponent, category "background") can be
 * equipped on a Psyche Likee (FlovatarDustCollectible.NFT.setBackground / removeBackground, contract update of
 * 2026-12-26). The Flobit is escrowed by the contract under the collectible id and is drawn behind every layer.
 *
 * enabled  = show the Background slot + set/remove txs on the collectible page (owner view). Keep it OFF on hosts
 *            whose Flow network runs a contract without the feature (staging + prod until Luca signs the mainnet
 *            update): the txs would be refused there. testnet = on.
 * The indexer side (background in flow_metadata + composed SVG, held-by state of the Flobit) does not need the flag:
 * it detects the contract feature itself (App\Support\PsycheBackground::chainSupported(), cached).
 */
return [
    'enabled' => (bool) env('PSYCHE_BACKGROUND_ENABLED', false),
    // indexer: read the equipped background on every collectible sync (auto-detects the contract feature)
    'index' => (bool) env('PSYCHE_BACKGROUND_INDEX', true),
    // seconds a "contract has no background feature" answer is cached by the indexer (mainnet before the update)
    'support_ttl' => (int) env('PSYCHE_BACKGROUND_SUPPORT_TTL', 600),
];
