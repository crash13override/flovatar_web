<?php

namespace App\Console\Commands;

use App\Jobs\CollectibleResync;
use App\Jobs\ExportAllImages;
use App\Models\DustCollectible;
use App\Services\Render\ItemRenderer;
use Illuminate\Console\Command;

/**
 * Backfills/refreshes DUST collectibles from mainnet with the indexer's path (on-chain SVG, or the light script +
 * off-chain SVG when FlovatarDustCollectible.getCollectible exceeds the script computation limit, e.g. #822/#825).
 * Dry-run by default; --write updates only the dust_collectibles row of each given id, and only when it differs.
 */
class ResyncCollectibles extends Command
{
    protected $signature = 'collectibles:resync {ids* : collectible flow ids or ranges (822 825 798-826)}
        {--address= : holder address to try first (default: stored owner, latest Deposit, creator)}
        {--write : write the dust_collectibles rows that differ from chain (default: dry-run)}
        {--render : with --write, also queue the image renders of written rows (ExportAllImages, like a new mint)}
        {--thumbnail-svg : with --write, upload images.flovatar.com/collectible/svg/{id}.svg (wallet Display thumbnail) from the row}';

    protected $description = 'Re-read DUST collectibles from chain (off-chain SVG for heavy ones) and backfill dust_collectibles';

    public function handle(): int
    {
        $write = (bool) $this->option('write');
        $ids = [];
        foreach ($this->argument('ids') as $arg) {
            if (preg_match('/^(\d+)-(\d+)$/', $arg, $m) && (int) $m[2] >= (int) $m[1] && (int) $m[2] - (int) $m[1] < 1000) {
                $ids = array_merge($ids, range((int) $m[1], (int) $m[2]));
            } elseif (ctype_digit((string) $arg)) {
                $ids[] = (int) $arg;
            } else {
                $this->error("invalid id: $arg");

                return self::FAILURE;
            }
        }
        $ids = array_values(array_unique($ids));
        $this->line(($write ? 'WRITE' : 'DRY-RUN (pass --write to update)').': collectibles '.implode(', ', $ids));
        info('collectibles:resync '.($write ? 'write' : 'dry-run').' ids='.implode(',', $ids));
        $job = app(CollectibleResync::class);
        $failed = 0;
        foreach ($ids as $id) {
            $r = $job->resync($id, $this->option('address') ?: null, $write);
            if (! $r['ok']) {
                $failed++;
                $this->error("#$id: {$r['message']}");
                info("collectibles:resync #$id failed: {$r['message']}");

                continue;
            }
            $a = $r['after'];
            $this->info("#$id: {$r['message']} | holder {$r['address']} ({$r['address_source']}) | path {$r['path']} | svg {$a['svg_bytes']} bytes sha256 {$a['svg_sha256']} | mint {$a['mint']} series {$a['series']}".($r['written'] ? ' | WRITTEN' : ''));
            if ($r['before'] && $r['before'] !== $a) {
                foreach ($a as $k => $v) {
                    if (($r['before'][$k] ?? null) !== $v) {
                        $this->line("    $k: ".json_encode($r['before'][$k] ?? null).' -> '.json_encode($v));
                    }
                }
            }
            if ($r['written'] && $this->option('render')) {
                ExportAllImages::dispatch($id, 'collectible');
                $this->line('    queued ExportAllImages (renders)');
            }
            if ($write && $this->option('thumbnail-svg')) {
                $svg = (string) DustCollectible::whereFlowId($id)->value('svg');
                if ($svg !== '' && hash('sha256', $svg) === $a['svg_sha256']) {
                    $key = ItemRenderer::putDisplayThumbnail('collectible', $id, $svg);
                    $this->line("    uploaded thumbnail $key");
                    info("collectibles:resync #$id thumbnail $key");
                } else {
                    $this->warn('    thumbnail skipped: stored svg differs from chain');
                }
            }
        }

        return $failed ? self::FAILURE : self::SUCCESS;
    }
}
