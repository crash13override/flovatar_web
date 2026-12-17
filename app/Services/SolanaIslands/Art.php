<?php

namespace App\Services\SolanaIslands;

use App\Models\IslandTemplate;
use App\Services\Islands\IslandScene;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;
use Throwable;

/**
 * Island template art for the Solana pages. The program stores only sha256 + size per template (no SVG on chain); the
 * SVG bytes are the Flow-testnet kit, read from the `island_templates` table (filled from the Flow testnet contract on
 * the hosts that share the testnet DB) or, without that table, from SOLANA_ISLANDS_ART_FILE (a JSON export, for local
 * work and CI). A template is used only when its bytes hash to the on-chain sha256 (sha256(svg), or
 * sha256(sha256(svg) ‖ sha256(svgFront)) when it has a front occluder), so the page draws exactly what the chain locked.
 */
class Art
{
    private ?array $file = null;

    /** Raw art row: ['id','name','description','svg','svgFront','metadata'] or null. */
    public function row(int $id): ?array
    {
        return Cache::remember('sol-islands:art:'.$id, 600, function () use ($id) {
            try {
                if (Schema::hasTable('island_templates')) {
                    $t = IslandTemplate::where('flow_id', $id)->first();
                    if ($t && (string) $t->svg !== '') {
                        return ['id' => $id, 'name' => (string) $t->name, 'description' => (string) $t->description, 'svg' => (string) $t->svg,
                            'svgFront' => (string) $t->svg_front, 'metadata' => (array) $t->metadata];
                    }
                }
            } catch (Throwable $e) {
                // no DB on this machine: fall through to the file
            }

            return $this->fromFile($id);
        });
    }

    private function fromFile(int $id): ?array
    {
        if ($this->file === null) {
            $this->file = [];
            $path = (string) config('solana_islands.art_file');
            if ($path !== '' && is_readable($path)) {
                foreach ((array) json_decode((string) file_get_contents($path), true) as $t) {
                    if (isset($t['id'])) {
                        $this->file[(int) $t['id']] = $t;
                    }
                }
            }
        }
        $t = $this->file[$id] ?? null;

        return $t ? ['id' => $id, 'name' => (string) ($t['name'] ?? ''), 'description' => (string) ($t['description'] ?? ''),
            'svg' => (string) ($t['svg'] ?? ''), 'svgFront' => (string) ($t['svgFront'] ?? ''), 'metadata' => (array) ($t['metadata'] ?? [])] : null;
    }

    /** sha256 rule of the devnet templates. */
    public static function chainHash(string $svg, string $front): string
    {
        return $front !== '' ? hash('sha256', hash('sha256', $svg, true).hash('sha256', $front, true)) : hash('sha256', $svg);
    }

    /** Page info of a template whose art matches the chain; null when the art is missing or differs. */
    public function info(int $id, array $chain): ?array
    {
        $row = $this->row($id);
        if (! $row || self::chainHash($row['svg'], $row['svgFront']) !== $chain['sha256']) {
            return null;
        }
        $meta = $row['metadata'];

        return [
            'name' => $row['name'], 'description' => $row['description'],
            'svgLength' => strlen($row['svg']), 'svgFrontLength' => strlen($row['svgFront']),
            'anchors' => IslandScene::parseAnchors($meta),
            'screen' => IslandScene::parseScreen($meta['screen'] ?? null, $meta['quad'] ?? null),
            'animated' => isset($meta['animated']) ? (string) $meta['animated'] : null,
        ];
    }

    /** SVG body + front of a template that matches the chain, else null. */
    public function svg(int $id, array $chain): ?array
    {
        $row = $this->row($id);
        if (! $row || self::chainHash($row['svg'], $row['svgFront']) !== $chain['sha256']) {
            return null;
        }

        return ['svg' => $row['svg'], 'svgFront' => $row['svgFront']];
    }
}
