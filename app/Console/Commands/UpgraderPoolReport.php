<?php

namespace App\Console\Commands;

use App\Support\UpgraderPool;
use Illuminate\Console\Command;

/**
 * Flobit Upgrader pool, read-only. Default: the per-rarity totals the /upgrader page shows. --verify: compares the
 * page's DB template mapping with the contract's own per-category counts (exit 1 on any difference).
 */
class UpgraderPoolReport extends Command
{
    protected $signature = 'flovatar:upgrader-pool {--verify : compare DB-derived counts with the contract counts} {--json : print the page snapshot as JSON}';

    protected $description = 'Flobit Upgrader v2: pool contents per rarity (read-only)';

    public function handle(): int
    {
        if ($this->option('verify')) {
            $v = UpgraderPool::verify();
            $bad = array_filter($v['rows'], fn ($r) => $r[2] !== $r[3]);
            $this->table(['bucket', 'what', 'chain', 'db'], $v['rows']);
            $this->line('block '.$v['height'].' · ids not in the DB: '.count($v['unknown']).($v['unknown'] ? ' ('.implode(',', array_slice($v['unknown'], 0, 20)).')' : ''));
            $this->line($bad ? 'DIFF in '.count($bad).' rows' : 'OK: every count matches');

            return $bad ? self::FAILURE : self::SUCCESS;
        }
        $snap = UpgraderPool::build();
        if ($this->option('json')) {
            $this->line(json_encode($snap, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

            return self::SUCCESS;
        }
        $this->line('enabled '.($snap['enabled'] ? 'yes' : 'no').' · pending '.$snap['pendingTotal'].' · block '.$snap['height'].($snap['stale'] ? ' · STALE' : ''));
        foreach ($snap['rarities'] as $r) {
            $this->line(sprintf('%-10s available %5d  in pool %5d  designs %3d  unknown %d', $r['rarity'], $r['available'], $r['inPool'], count($r['designs']), $r['unknown']));
        }

        return self::SUCCESS;
    }
}
