<?php

namespace App\Console\Commands;

use App\Chain\Solana\UpgraderPool;
use Illuminate\Console\Command;

/**
 * Solana Flobit Upgrader pool (the /upgrader page on the Solana host), read-only. Default: the per-rarity totals the
 * page shows. --verify: the snapshot the page serves against a fresh, uncached read of the program's config, pools and
 * every pool Flobit's asset (exit 1 on any difference). --fresh: rebuild the snapshot first (no 60 s cache).
 */
class SolUpgraderPool extends Command
{
    protected $signature = 'sol:upgrader-pool {--verify : compare the page snapshot with a fresh on-chain read} {--fresh : rebuild the page snapshot first} {--json : print the page snapshot as JSON}';

    protected $description = 'Solana Flobit Upgrader: pool contents per rarity (read-only)';

    public function handle(): int
    {
        if (! UpgraderPool::enabled()) {
            $this->error('SOLANA_UPGRADER is off (or no program configured).');

            return self::FAILURE;
        }
        $snap = $this->option('fresh') ? UpgraderPool::build() : UpgraderPool::snapshot();
        if ($this->option('verify')) {
            $v = UpgraderPool::verify(null, $snap);
            $rows = array_map(fn ($r) => [$r[0], json_encode($r[1]), json_encode($r[2]), $r[1] == $r[2] ? 'ok' : 'DIFF'], $v['rows']);
            $this->line('program '.$v['program'].' · flovatar '.$v['flovatarProgram'].' · page slot '.$v['pageSlot'].' · chain slot '.$v['chainSlot']);
            $this->table(['check', 'page', 'chain', ''], $rows);
            foreach ($v['problems'] as $p) {
                $this->warn($p);
            }
            $bad = count(array_filter($rows, fn ($r) => $r[3] !== 'ok'));
            $this->line($v['ok'] ? 'OK: every number on the page matches the chain' : 'DIFF in '.$bad.' rows, '.count($v['problems']).' problems');

            return $v['ok'] ? self::SUCCESS : self::FAILURE;
        }
        if ($this->option('json')) {
            $this->line(json_encode($snap, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));

            return self::SUCCESS;
        }
        $this->line('enabled '.($snap['enabled'] ? 'yes' : 'no').' · pending '.$snap['pendingTotal'].' · slot '.$snap['height'].($snap['stale'] ? ' · STALE' : ''));
        foreach ($snap['rarities'] as $r) {
            $this->line(sprintf('%-10s available %5d  in pool %5d  designs %3d  unknown %d  (hat %d · accessory %d · eyeglasses %d · background %d)', $r['rarity'], $r['available'], $r['inPool'],
                count($r['designs']), $r['unknown'], $r['categories']['hat'], $r['categories']['accessory'], $r['categories']['eyeglasses'], $r['categories']['background']));
        }

        return self::SUCCESS;
    }
}
