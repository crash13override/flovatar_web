<?php

/*
 * Flobit Upgrader on the Solana site (flovatar-solana docs/UPGRADER-SOLANA.md, program `flovatar_upgrader`). Off by
 * default. Needs the Solana data pages (SOLANA_SITE_DATA=true): the collection page's Flobit tab gets the Flow upgrade bar
 * with the Solana 2-step flow (commit: burn 10 Flobits + ĐUST and request ORAO randomness → reveal: draw + receive).
 *
 *   SOLANA_UPGRADER          false (default) | true
 *   SOLANA_UPGRADER_PROGRAM  the upgrader program. Devnet rehearsal: UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT
 *                            (reads the rehearsal flovatar instance DcB6…). Mainnet: not deployed.
 *   SOLANA_UPGRADER_FLOVATAR_PROGRAM  the flovatar instance whose Flobits it burns and gives (empty = the site's
 *                            flovatar program, solana_chain.flovatar_program)
 */

$flovatar = trim((string) env('SOLANA_UPGRADER_FLOVATAR_PROGRAM', ''));

return [
    'enabled' => (bool) env('SOLANA_UPGRADER', false),
    'program' => trim((string) env('SOLANA_UPGRADER_PROGRAM', 'UPGzFuZTEbwMA77nfd1LZUd2tZpTih1179bvUzri1QT')),
    'flovatar_program' => $flovatar !== '' ? $flovatar : (string) env('SOLANA_CHAIN_FLOVATAR_PROGRAM', '5x55XNDyeCaLyjyU8Snb3Amk5m8go6dEewsi7K5Roi5K'),
];
