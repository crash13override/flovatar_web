<?php

namespace App\Console\Commands;

use App\Models\Flovatar;
use App\Models\GptAssistant;
use App\Services\FlovaChat\ChainBio;
use Illuminate\Console\Command;

/**
 * Re-reads FlovaChat unlocks ON CHAIN and brings this site's DB rows in line (owner + bio.chat), for sites whose DB is
 * a snapshot without an indexer (staging) or after an indexer gap. Candidates: every Flovatar with a FlovaChat persona
 * (the 2023 personas) + every row already flagged, or --ids. Read-only on chain; writes only this site's DB.
 *   php8.5 artisan flovachat:refresh-unlocks [--ids=3 --ids=6234] [--dry-run] [--sleep=100]
 */
class FlovaChatRefreshUnlocks extends Command
{
    protected $signature = 'flovachat:refresh-unlocks {--ids=* : only these flow ids} {--dry-run : read only, write nothing} {--sleep=100 : ms between chain reads}';

    protected $description = 'FlovaChat: re-read unlocks (bio.chat) on chain and sync this site\'s DB rows';

    public function handle(ChainBio $chain): int
    {
        $ids = array_map('intval', (array) $this->option('ids'));
        if (! $ids) {
            $ids = GptAssistant::query()->pluck('flow_id')->map(fn ($v) => (int) $v)
                ->merge(Flovatar::where('flow_metadata->bio->chat', 'true')->pluck('flow_id')->map(fn ($v) => (int) $v))
                ->unique()->sort()->values()->all();
        }
        $sleep = max(0, (int) $this->option('sleep'));
        $n = ['checked' => 0, 'unlocked' => 0, 'newly_flagged' => 0, 'owner_changed' => 0, 'not_found' => 0];
        foreach ($ids as $id) {
            $f = Flovatar::where('flow_id', $id)->first();
            if (! $f) {
                continue;
            }
            $n['checked']++;
            $wasFlag = ChainBio::indexedUnlocked($f);
            $wasOwner = strtolower((string) $f->flow_address);
            if ($this->option('dry-run')) {
                $state = $chain->cachedState($f);
            } else {
                $state = $chain->refresh($f);
            }
            if ($state === null) {
                $n['not_found']++;
            } else {
                $n['unlocked'] += $state['unlocked'] ? 1 : 0;
                $n['newly_flagged'] += ($state['unlocked'] && ! $wasFlag) ? 1 : 0;
                $n['owner_changed'] += $state['owner'] !== $wasOwner ? 1 : 0;
            }
            if ($sleep) {
                usleep($sleep * 1000);
            }
        }
        $this->line(($this->option('dry-run') ? 'DRY RUN: ' : '').collect($n)->map(fn ($v, $k) => "$k $v")->implode(' · '));

        return self::SUCCESS;
    }
}
