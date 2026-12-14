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

return [
    // Flovatars of the Week: the real past picks, in line-up order (the list HomeController always carried).
    'fotw' => $ids(env('SITE_V2_FOTW'), [3980, 629, 4927, 5020, 4666, 638, 4332, 5518, 5370, 741, 4552, 927]),

    // Extra community picks: on the wall, can be beamed to the stage as a guest.
    'community' => $ids(env('SITE_V2_COMMUNITY'), [1100, 1401, 2240, 298, 3405, 3703, 3754, 3939, 694, 823, 91, 943]),

    // Line-up size and total wall size.
    'lineup' => 12,
    'wall' => 24,

    // Where "Submit yours for Flovatar of the Week" goes (the community picks happen on Discord).
    'fotw_submit_url' => env('SITE_V2_FOTW_SUBMIT_URL', env('DISCORD_URL', 'https://discord.gg/JTCRXpCyx5')),

    // "A Dust Odyssey" block: where "Watch on YouTube" goes.
    'series_url' => env('SITE_V2_SERIES_URL', 'https://www.youtube.com/@flovatar_live'),

    // "A Dust Odyssey" block: the release line under the title, small kicker + big headline. Date-free by default so the
    // home never shows a stale premiere date; set per beat without a deploy (.env + config:cache + shells), e.g.
    // SITE_V2_SERIES_KICKER="Episode 1 · Part 1" SITE_V2_SERIES_HEADLINE="Out now". Empty headline = no release line.
    'series_kicker' => trim((string) env('SITE_V2_SERIES_KICKER', 'A Dust Odyssey')),
    'series_headline' => trim((string) env('SITE_V2_SERIES_HEADLINE', 'Season 1')),
];
