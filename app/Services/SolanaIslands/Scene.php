<?php

namespace App\Services\SolanaIslands;

use App\Services\Islands\IslandScene;
use Throwable;

/**
 * Server-composed scene of a Solana island = what the island page draws in the browser (resources/js/sol-islands/scene.mjs,
 * resources/js/islands/page.mjs): the template layers in scene order, the VALID premium residents (P slots) at the art's
 * anchors inside residents-back / residents-front (sorted by anchor y), and the first valid standard resident (lowest
 * S slot) on the display screen. Residents are nested data: URIs, so the SVG works inside an <img> (the belt's atlas
 * textures, the island card / dialog art). Used by /islands/{serial}/scene.svg and the belt art.
 */
class Scene
{
    /** Placeholders of the scene order that stay empty are dropped (output = the plain scene without residents). */
    private const PLACEHOLDERS = ['residents-back', 'caretaker', 'residents-front', 'display-screen'];

    public function __construct(private Chain $chain, private Art $art, private AssetArt $assetArt) {}

    /**
     * Residents to draw, in drawing order of their slots: [['slot' => 'P1', 'asset' => …, 'premium' => bool]].
     * $residents = Chain::residents() rows (live status), null = read them now.
     */
    public function drawn(array $s, ?array $residents = null): array
    {
        $residents ??= $this->chain->residents($s);
        $out = [];
        foreach ($residents as $r) {
            if (empty($r['valid']) || ! in_array($r['slotKind'] ?? null, [0, 1], true)) {
                continue;
            }
            $out[] = ['slot' => (string) $r['slot'], 'asset' => (string) $r['asset'], 'premium' => $r['slotKind'] === 0, 'index' => (int) $r['slotIndex']];
        }
        usort($out, fn ($a, $b) => [$a['premium'] ? 0 : 1, $a['index']] <=> [$b['premium'] ? 0 : 1, $b['index']]);
        $premium = array_values(array_filter($out, fn ($r) => $r['premium']));
        $screen = array_values(array_filter($out, fn ($r) => ! $r['premium']));

        return array_map(fn ($r) => ['slot' => $r['slot'], 'asset' => $r['asset'], 'premium' => $r['premium']],
            array_merge($premium, array_slice($screen, 0, 1)));
    }

    /**
     * Compose. $skip = layers left out (belt: ['sky']), $size = [w, h] intrinsic size (belt) or null (100%).
     * $drawn = self::drawn() (null = read now; when the chain can't be read the scene comes without residents).
     * Returns ['svg' => string, 'complete' => bool]: complete = every layer and every drawn resident had its art.
     */
    public function compose(array $s, array $skip = [], ?array $size = null, ?array $drawn = null): array
    {
        $templates = $this->chain->templates();
        $open = (string) config('solana_islands.svg_open');
        $complete = true;
        if ($size) {
            $sized = str_replace('width="100%" height="100%"', 'width="'.$size[0].'" height="'.$size[1].'"', $open);
            $open = $sized === $open ? $open.' width="'.$size[0].'" height="'.$size[1].'"' : $sized;
        }
        $parts = [$open];
        if ($s['tint']) {
            $parts[] = ' style="--island-tint:'.$s['tint'].'"';
        }
        $parts[] = ' data-island="'.(int) $s['serial'].'">';
        $layerSvg = [];
        foreach (config('solana_islands.scene_order') as $entry) {
            if ($entry[0] === '@') {
                $parts[] = '<g id="'.substr($entry, 1).'"/>';

                continue;
            }
            $front = str_ends_with($entry, ':front');
            $layer = $front ? substr($entry, 0, -6) : $entry;
            if (in_array($layer, $skip, true)) {
                continue;
            }
            $id = $s['layers'][$layer] ?? null;
            $svg = $id && isset($templates[$id]) ? $this->art->svg($id, $templates[$id]) : null;
            if ($id && ! $svg) {
                $complete = false;
            }
            $layerSvg[$layer] = $svg;
            $body = $svg ? ($front ? $svg['svgFront'] : $svg['svg']) : '';
            if ($body !== '') {
                $parts[] = '<g id="layer-'.$layer.($front ? '-front' : '').'">'.$body.'</g>';
            }
        }
        $parts[] = '</svg>';
        $doc = implode('', $parts);

        if ($drawn === null) {
            try {
                $drawn = $this->drawn($s);
            } catch (Throwable $e) {
                $drawn = [];
                $complete = false;
            }
        }
        $groups = ['back' => [], 'front' => []];
        $anchors = $drawn ? $this->anchors($s, $templates) : [];
        $tier = (float) (config('solana_islands.tier_scale')[$s['rarity']] ?? 0.16);
        foreach ($drawn as $r) {
            if ($r['premium']) {
                $a = $anchors[$r['slot']] ?? null;
                if (! $a) {
                    continue;
                }
                $href = $this->assetArt->dataUri($r['asset']);
                if (! $href) {
                    $complete = $complete && $href === '';

                    continue;
                }
                $groups[($a[3] ?? 'front') === 'back' ? 'back' : 'front'][] = [(float) $a[1], self::residentGroup($r['slot'], $a, $href, $tier)];
            } else {
                $displayId = $s['layers']['display'] ?? null;
                $info = $displayId && isset($templates[$displayId]) && ! in_array('display', $skip, true) ? $this->art->info($displayId, $templates[$displayId]) : null;
                if (! $info || ! $info['screen']) {
                    continue;
                }
                $href = $this->assetArt->dataUri($r['asset']);
                if (! $href) {
                    $complete = $complete && $href === '';

                    continue;
                }
                $doc = IslandScene::insertScreen($doc, IslandScene::screenSvg((int) $s['serial'], $info['screen'], $href, $r['slot']),
                    strlen((string) ($layerSvg['display']['svg'] ?? '')));
            }
        }
        $join = function (array $list) {
            usort($list, fn ($a, $b) => $a[0] <=> $b[0]);

            return implode('', array_column($list, 1));
        };
        $doc = IslandScene::inject($doc, $join($groups['back']), $join($groups['front']));
        foreach (self::PLACEHOLDERS as $ph) {
            $doc = str_replace('<g id="'.$ph.'"/>', '', $doc);
        }

        return ['svg' => $doc, 'complete' => $complete];
    }

    /** Premium anchors: structure metadata wins over base, defaults fill the rest (sol-islands/scene.mjs anchorsFor). */
    public function anchors(array $s, ?array $templates = null): array
    {
        $templates ??= $this->chain->templates();
        $cfg = $this->chain->rawConfig();
        $i = array_search($s['rarity'], Decoder::RARITIES, true);
        $n = $i === false ? 0 : min((int) ($cfg['premiumSlots'][$i] ?? 0), Decoder::CAPACITY[$i]);
        $found = [];
        foreach (['base', 'structure'] as $layer) {
            $id = $s['layers'][$layer] ?? null;
            $info = $id && isset($templates[$id]) ? $this->art->info($id, $templates[$id]) : null;
            foreach (($info['anchors'] ?? []) as $slot => $a) {
                $found[$slot] = $a;
            }
        }
        $defs = IslandScene::defaultAnchors($s['rarity'], $n);
        $out = [];
        for ($k = 1; $k <= $n; $k++) {
            $out['P'.$k] = $found['P'.$k] ?? $defs['P'.$k];
        }

        return $out;
    }

    /** One premium resident (shadow + nested image) = compose.mjs residentGroupSvg with family scale 1. */
    public static function residentGroup(string $slot, array $anchor, string $href, float $tierScale): string
    {
        [$ax, $ay, $scale] = $anchor;
        $flip = ! empty($anchor[4]);
        $k = round(($scale > 0 ? (float) $scale : $tierScale), 5);
        $tx = round($ax - IslandScene::FOOT[0] * $k, 2);
        $ty = round($ay - IslandScene::FOOT[1] * $k, 2);
        $c = IslandScene::RESIDENT_CANVAS;
        $flipT = $flip ? ' translate('.$c.',0) scale(-1,1)' : '';

        return '<g class="island-resident" data-slot="'.$slot.'"><ellipse cx="'.$ax.'" cy="'.$ay.'" rx="'.round(560 * $k, 2).'" ry="'.round(58 * $k, 2).'" fill="#000" opacity=".27"/>'
            .'<g transform="translate('.$tx.' '.$ty.') scale('.$k.')'.$flipT.'"><image width="'.$c.'" height="'.$c.'" href="'.htmlspecialchars($href, ENT_QUOTES | ENT_XML1).'"/></g></g>';
    }
}
