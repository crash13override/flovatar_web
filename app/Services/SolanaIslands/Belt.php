<?php

namespace App\Services\SolanaIslands;

use Illuminate\Support\Facades\Cache;

/**
 * The WebGL belt of /islands on the Solana host (resources/js/islands/belt/*, resources/js/sol-belt): the same compact
 * manifest as the Flow belt (App\Services\Islands\IslandBelt), built from the islands program instead of the indexer.
 *
 * Art: there is no static renderer on this side, so the server hands out each island's scene WITHOUT its sky (the cut-out
 * that floats in space) as a same-origin SVG with a content key (layers + tint + rarity), and the page draws the atlas
 * cells and the near sprites from it in the browser (`art` in the manifest, scene.js "vector" textures). The key changes
 * whenever the scene changes, so an art URL is immutable.
 */
class Belt
{
    public const VERSION = 1;

    public const RARITY_INDEX = ['common' => 0, 'epic' => 1, 'legendary' => 2];

    /** Layers left out of the belt art (the sky is the background of the island card, not part of the island). */
    public const SKIP = ['sky'];

    /** Intrinsic size of the belt SVG (3:4 like the island art): browsers rasterise <img> of it at this size. */
    public const ART_W = 384;

    public const ART_H = 512;

    public function __construct(private Chain $chain, private Art $art) {}

    /** Atlas grid: the Flow belt's (config islands.belt.*), so the shaders and orbits.mjs stay the same. */
    public static function grid(): array
    {
        $w = max(16, (int) config('islands.belt.cell.0', 96));
        $h = max(16, (int) config('islands.belt.cell.1', 128));
        $size = max(256, (int) config('islands.belt.atlas_size', 2048));
        $cols = intdiv($size, $w);
        $rows = intdiv($size, $h);

        return ['w' => $w, 'h' => $h, 'cols' => $cols, 'rows' => $rows, 'per' => $cols * $rows, 'size' => $size, 'pad' => 2];
    }

    /** Content key of an island's belt art: changes with every layer / tint / rarity change (never with the name). */
    public static function key(array $s): string
    {
        $layers = (array) ($s['layers'] ?? []);
        ksort($layers);

        return substr(sha1(json_encode([self::VERSION, $s['rarity'] ?? '', $layers, (string) ($s['tint'] ?? '')])), 0, 12);
    }

    /** Compact manifest (cached 10 s, like the island list it is read from). */
    public function manifest(): array
    {
        return Cache::remember('sol-islands:belt:'.$this->chain->program(), 10, fn () => $this->build());
    }

    protected function build(): array
    {
        $prefix = $this->chain->rawConfig()['designationPrefix'];
        $g = self::grid();
        $owners = [];
        $rows = [];
        $counts = ['common' => 0, 'epic' => 0, 'legendary' => 0];
        foreach ($this->chain->islands() as $s) {
            if (! $s['owner']) {
                continue; // burned
            }
            $o = $owners[$s['owner']] ??= count($owners);
            $counts[$s['rarity']] = ($counts[$s['rarity']] ?? 0) + 1;
            $rows[] = [(int) $s['serial'], self::RARITY_INDEX[$s['rarity']] ?? 0, trim((string) $s['name']), count($s['residents']), $o,
                (int) $s['terraformedAt'], $s['layers'] ? 1 : 0, $s['layers'] ? self::key($s) : ''];
        }

        return [
            'v' => self::VERSION,
            'chain' => 'solana',
            'prefix' => $prefix,
            'count' => count($rows),
            'counts' => $counts,
            'capacity' => array_combine(array_keys(self::RARITY_INDEX), Decoder::CAPACITY),
            'cell' => ['w' => $g['w'], 'h' => $g['h'], 'cols' => $g['cols'], 'rows' => $g['rows'], 'per' => $g['per'], 'size' => $g['size'], 'pad' => $g['pad']],
            // no server-made atlas pages here: the page draws them from `art` (scene.js, vector textures)
            'atlases' => (object) [],
            'art' => '/islands/api/belt/art/{id}-{key}.svg',
            'sprite' => '/islands/api/belt/art/{id}-{key}.svg',
            'owners' => array_keys($owners),
            // [serial, rarity (0 common, 1 epic, 2 legendary), name ('' = unnamed), residents, owner index,
            //  terraformed (unix), 1 = has art, art key]
            'islands' => $rows,
        ];
    }

    /**
     * The island scene without its sky (and without residents), sized ART_W x ART_H.
     * Returns ['svg' => string, 'complete' => bool]; complete = every layer's art was available (then it is cached by
     * content key for a day and browsers may keep it; otherwise it is retried after a minute).
     */
    public function art(array $s): array
    {
        $cacheKey = 'sol-islands:belt-art:'.$this->chain->program().':'.$s['serial'].':'.self::key($s);
        $hit = Cache::get($cacheKey);
        if (is_array($hit) && isset($hit['svg'])) {
            return $hit;
        }
        $templates = $this->chain->templates();
        $open = (string) config('solana_islands.svg_open');
        $sized = str_replace('width="100%" height="100%"', 'width="'.self::ART_W.'" height="'.self::ART_H.'"', $open);
        if ($sized === $open) {
            $sized .= ' width="'.self::ART_W.'" height="'.self::ART_H.'"';
        }
        $parts = [$sized];
        if ($s['tint']) {
            $parts[] = ' style="--island-tint:'.$s['tint'].'"';
        }
        $parts[] = ' data-island="'.(int) $s['serial'].'">';
        $missing = 0;
        foreach (config('solana_islands.scene_order') as $entry) {
            if ($entry[0] === '@') {
                continue;
            }
            $front = str_ends_with($entry, ':front');
            $layer = $front ? substr($entry, 0, -6) : $entry;
            if (in_array($layer, self::SKIP, true)) {
                continue;
            }
            $id = $s['layers'][$layer] ?? null;
            $svg = $id && isset($templates[$id]) ? $this->art->svg($id, $templates[$id]) : null;
            if ($id && ! $svg) {
                $missing++;
            }
            $body = $svg ? ($front ? $svg['svgFront'] : $svg['svg']) : '';
            if ($body !== '') {
                $parts[] = '<g id="layer-'.$layer.($front ? '-front' : '').'">'.$body.'</g>';
            }
        }
        $parts[] = '</svg>';
        $doc = ['svg' => implode('', $parts), 'complete' => $missing === 0];
        Cache::put($cacheKey, $doc, $missing ? 60 : 86400);

        return $doc;
    }
}
