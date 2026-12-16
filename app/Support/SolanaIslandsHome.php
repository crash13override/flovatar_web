<?php

namespace App\Support;

use App\Services\SolanaIslands\Belt;
use App\Services\SolanaIslands\Chain as IslandsChain;
use Illuminate\Support\Facades\Cache;
use Throwable;

/**
 * The Asteroid Islands promo of the Solana homepage (partials/v2/home-islands, right under the stage: Luca 16 Dec).
 * Live numbers + a few showcase islands from the belt manifest (the island scenes with their residents,
 * /islands/{serial}/scene.svg?v=<art key>). Cached 5 minutes; chain down = the section without the live parts.
 * Static-safe: the same for every visitor.
 */
class SolanaIslandsHome
{
    public const SHOWCASE = 3;

    public static function enabled(): bool
    {
        return Chain::isSolana() && CrossChain::islandsHere();
    }

    /** @return array{count: int, residents: int, showcase: array<int, array{serial: int, designation: string, name: string, residents: int, rarity: string, url: string, img: string}>} */
    public static function data(): array
    {
        $empty = ['count' => 0, 'residents' => 0, 'showcase' => []];
        try {
            $belt = app(Belt::class);

            return Cache::remember('sol-islands:home:v1:'.app(IslandsChain::class)->program(), 300, fn () => self::build($belt->manifest()));
        } catch (Throwable $e) {
            return $empty;
        }
    }

    /** @param array{prefix?: string, islands?: array} $m */
    public static function build(array $m): array
    {
        $rows = (array) ($m['islands'] ?? []);
        $prefix = (string) ($m['prefix'] ?? '');
        $rarity = array_flip(Belt::RARITY_INDEX);
        // the showcase: islands with art, the most residents first, then the rarest, then the newest
        $art = array_values(array_filter($rows, fn ($r) => ! empty($r[6]) && ($r[7] ?? '') !== ''));
        usort($art, fn ($a, $b) => [$b[3], $b[1], $b[5]] <=> [$a[3], $a[1], $a[5]]);
        $show = [];
        foreach (array_slice($art, 0, self::SHOWCASE) as $r) {
            $serial = (int) $r[0];
            $show[] = ['serial' => $serial, 'designation' => IslandsChain::designation($prefix, $serial), 'name' => trim((string) $r[2]),
                'residents' => (int) $r[3], 'rarity' => (string) ($rarity[(int) $r[1]] ?? 'common'), 'url' => '/islands/'.$serial,
                'img' => '/islands/'.$serial.'/scene.svg?v='.$r[7]];
        }

        return ['count' => count($rows), 'residents' => array_sum(array_map(fn ($r) => (int) $r[3], $rows)), 'showcase' => $show];
    }
}
