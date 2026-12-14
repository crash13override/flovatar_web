<?php

/*
| Site v2 homepage (SITE_V2_MODE, App\Support\SiteV2): the Flovatars shown on the stage and the community wall.
| Lists are Flovatar flow ids, comma separated in the env. Ids that don't exist in this environment are skipped and the
| page falls back to existing Flovatars (testnet only has ids 1-10).
*/

$ids = static function ($raw, array $default): array {
    if ($raw === null || trim((string) $raw) === '') {
        return $default;
    }

    return array_values(array_unique(array_filter(array_map('intval', explode(',', (string) $raw)), static fn ($n) => $n > 0)));
};

// "flowId:Discord name" pairs, comma separated (the name may not contain a comma or a colon)
$legends = static function ($raw, array $default): array {
    if ($raw === null || trim((string) $raw) === '') {
        return $default;
    }
    $out = [];
    foreach (explode(',', (string) $raw) as $pair) {
        [$id, $name] = array_pad(explode(':', $pair, 2), 2, '');
        if ((int) $id > 0 && trim($name) !== '') {
            $out[(int) $id] = trim($name);
        }
    }

    return $out;
};

return [
    // Discord legends (Luca, 14 Dec 2026): the ten most present members of #general while he was away (Feb 2025 -
    // Dec 2026, ranked by active days; notes/discord-legends-2026-12.md). First on the stage and on the wall, tagged
    // "Discord legend" with their Discord name as the owner. Flow id => Discord name; SITE_V2_LEGENDS="id:name,...".
    'legends' => $legends(env('SITE_V2_LEGENDS'), [
        6206 => 'Chickism',            // "Hambergers King" = his Discord avatar; Emerald ID Flow Wallet 0xdc8bac4a9e1f2d35
        3980 => 'WildTurkey008',       // "PennyTar" (Luca; Emerald ID 0x5f662af6efe4a273), also a past Flovatar of the Week
        5218 => 'chaosmanis',          // "KID CHAOS"; Emerald ID 0x832fd1359b50835f
        5448 => 'Marlin',              // "Darth Sithbot" (Luca); Emerald ID 0x188048722b3c358f
        854 => 'chiefkc',              // "Bad Advice Devil" (pick); Emerald ID 0x0cd3d21c68e64c7e (avatar Flovatar not found there)
        5883 => 'Pauly',               // "Pauly" (0xcdb6…; his Emerald ID wallets hold no Flovatar)
        3730 => 'Ricky Spanish',       // "Ricky Spanich" = his Discord avatar; Emerald ID 0x337bf11954a327d1
        481 => 'CAVSTHEBLOCKFAN2016',  // "Cavstheblockfan2016" = his Discord avatar; wallet 0xd2fc… he posted in 2026
        6713 => 'throop',              // 9th by Luca's choice (14 Dec); his Discord avatar; Emerald ID wallet 0x55334d046a09f2c1
        6377 => 'notserp66',           // pick among the 5 in his Emerald ID wallet 0xc3bb99535266cc2c
    ]),

    // Flovatars of the Week: the real past picks, in line-up order (the list HomeController always carried).
    'fotw' => $ids(env('SITE_V2_FOTW'), [3980, 629, 4927, 5020, 4666, 638, 4332, 5518, 5370, 741, 4552, 927]),

    // Extra community picks: on the wall, can be beamed to the stage as a guest.
    'community' => $ids(env('SITE_V2_COMMUNITY'), [1100, 1401, 2240, 298, 3405, 3703, 3754, 3939, 694, 823, 91, 943]),

    // Line-up size and total wall size.
    'lineup' => 22,
    'wall' => 24,

    // Where "Submit yours for Flovatar of the Week" goes (the community picks happen on Discord).
    'fotw_submit_url' => env('SITE_V2_FOTW_SUBMIT_URL', env('DISCORD_URL', 'https://discord.gg/JTCRXpCyx5')),

    // "A Dust Odyssey" block: the official trailer on YouTube (Luca, 14 Dec 2026) + its poster (YouTube thumbnail, local copy).
    'series_url' => env('SITE_V2_SERIES_URL', 'https://youtu.be/t6_TK5gPuJU'),
    'series_poster' => env('SITE_V2_SERIES_POSTER', '/images/ado/trailer-poster.jpg'),

    // "A Dust Odyssey" block: the release line under the title, small kicker + big headline. Date-free by default so the
    // home never shows a stale premiere date; set per beat without a deploy (.env + config:cache + shells), e.g.
    // SITE_V2_SERIES_KICKER="Episode 1 · Part 1" SITE_V2_SERIES_HEADLINE="Out now". Empty headline = no release line.
    'series_kicker' => trim((string) env('SITE_V2_SERIES_KICKER', 'A Dust Odyssey')),
    'series_headline' => trim((string) env('SITE_V2_SERIES_HEADLINE', 'Season 1')),
];
