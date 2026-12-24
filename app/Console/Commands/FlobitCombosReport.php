<?php

namespace App\Console\Commands;

use App\Support\FlobitCombos;
use Illuminate\Console\Command;

/**
 * Flobit combos (/flobits/combos), read-only proof: which pieces resolve on this host, and a scan of the Flobit layer
 * templates in a flow id range for combo selectors (`#<root of another Flobit> ~ …`). Exit 1 when the scan finds a
 * pair the page doesn't show or the page shows a pair the templates don't have.
 */
class FlobitCombosReport extends Command
{
    protected $signature = 'flovatar:combos {--from= : first reacting template flow id (default: lowest piece id)} {--to= : last reacting template flow id (default: highest template id)}';

    protected $description = 'Flobit combos page: resolved pieces + combo scan of the templates (read-only)';

    public function handle(): int
    {
        $pieces = FlobitCombos::pieces();
        foreach (FlobitCombos::PIECES as $key => $p) {
            $r = $pieces[$key] ?? null;
            $this->line(sprintf('%-13s %-15s %-11s %s', $key, $p['name'], $p['category'], $r ? '#'.$r['id'].' '.$r['rarity'] : 'MISSING (no template with this name, slot and root #'.$p['root'].')'));
        }
        $combos = FlobitCombos::combos();
        $this->line(count($combos).' of '.count(FlobitCombos::COMBOS).' combos shown: '.implode(', ', array_column($combos, 'key')));

        $ids = array_column($pieces, 'id');
        $from = $this->option('from') !== null ? (int) $this->option('from') : ($ids ? min($ids) : 0);
        $to = $this->option('to') !== null ? (int) $this->option('to') : PHP_INT_MAX;
        $scan = FlobitCombos::scan($from, $to);
        $page = FlobitCombos::pagePairs();
        $this->line('scan '.$from.'-'.($to === PHP_INT_MAX ? 'end' : $to).': '.(implode(' ', $scan['pairs']) ?: 'no combo selectors'));
        $this->line('page: '.(implode(' ', $page) ?: '-'));
        if ($scan['classTriggers']) {
            $this->line('not combos (hair/facial-hair class triggers, e.g. clipping under a hood): '.implode(', ', array_map(fn ($id, $n) => "#$id ($n)", array_keys($scan['classTriggers']), $scan['classTriggers'])));
        }
        $missing = array_values(array_diff($scan['pairs'], $page));
        $extra = array_values(array_diff($page, $scan['pairs']));
        if ($missing || $extra) {
            $this->line('DIFF: in the templates but not on the page: '.(implode(' ', $missing) ?: '-').' · on the page but not in the templates: '.(implode(' ', $extra) ?: '-'));

            return self::FAILURE;
        }
        $this->line('OK: the page shows every combo the templates have');

        return self::SUCCESS;
    }
}
