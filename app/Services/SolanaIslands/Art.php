<?php

namespace App\Services\SolanaIslands;

use App\Models\IslandTemplate;
use App\Services\Islands\IslandScene;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;
use Throwable;

/**
 * Island template art for the Solana pages. The program stores only sha256 + size per template (no SVG on chain); the
 * SVG bytes come from two sources:
 *  - the `island_templates` table (the Flow-testnet kit, filled from the Flow testnet contract on the hosts that share
 *    the testnet DB): devnet ids 1–196 mirror the Flow testnet ids;
 *  - SOLANA_ISLANDS_ART_FILE (default: the release export in resources/islands/, gzip or plain JSON): templates that
 *    exist only on the Solana side (devnet ids 1001+, the 245-option release of 15 Dec 2026), and the source for
 *    machines without the testnet DB (local work, CI).
 * A template is used only when its bytes hash to the on-chain sha256 (sha256(svg), or sha256(sha256(svg) ‖
 * sha256(svgFront)) when it has a front occluder), so the page draws exactly what the chain locked. When the DB row of an
 * id doesn't match the chain, the file row of that id is tried.
 */
class Art
{
    private ?array $file = null;

    /** Raw art row: ['id','name','description','svg','svgFront','metadata'] or null (DB first, then the file). */
    public function row(int $id): ?array
    {
        return Cache::remember('sol-islands:art:'.$id, 600, function () use ($id) {
            return $this->dbRow($id) ?? $this->fileRow($id);
        });
    }

    private function dbRow(int $id): ?array
    {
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

        return null;
    }

    /** Art row of `id` from SOLANA_ISLANDS_ART_FILE (JSON list, or gzip of it when the path ends in .gz), or null. */
    public function fileRow(int $id): ?array
    {
        if ($this->file === null) {
            $this->file = [];
            $path = (string) config('solana_islands.art_file');
            if ($path !== '' && is_readable($path)) {
                $raw = (string) file_get_contents($path);
                if (str_ends_with($path, '.gz')) {
                    $raw = (string) @gzdecode($raw);
                }
                foreach ((array) json_decode($raw, true) as $t) {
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

    /** The art row of `id` whose bytes match the on-chain sha256 (DB row first, else the file row), or null. */
    private function matching(int $id, array $chain): ?array
    {
        $row = $this->row($id);
        if ($row && self::chainHash($row['svg'], $row['svgFront']) === $chain['sha256']) {
            return $row;
        }
        $file = $this->fileRow($id);

        return $file && self::chainHash($file['svg'], $file['svgFront']) === $chain['sha256'] ? $file : null;
    }

    /** Page info of a template whose art matches the chain; null when the art is missing or differs. */
    public function info(int $id, array $chain): ?array
    {
        $row = $this->matching($id, $chain);
        if (! $row) {
            return null;
        }
        $meta = $row['metadata'];

        return [
            'name' => $row['name'], 'description' => $row['description'],
            'svgLength' => strlen($row['svg']), 'svgFrontLength' => strlen($row['svgFront']),
            'anchors' => IslandScene::parseAnchors($meta),
            'screen' => IslandScene::parseScreen($meta['screen'] ?? null, $meta['quad'] ?? null),
            'animated' => isset($meta['animated']) ? (string) $meta['animated'] : null,
            // false = post-mint only (FUB buildings): listed, but never offered in the builder pickers
            'builder' => isset($meta['builder']) ? filter_var($meta['builder'], FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE) : null,
        ];
    }

    /** SVG body + front of a template that matches the chain, else null. */
    public function svg(int $id, array $chain): ?array
    {
        $row = $this->matching($id, $chain);

        return $row ? ['svg' => $row['svg'], 'svgFront' => $row['svgFront']] : null;
    }
}
