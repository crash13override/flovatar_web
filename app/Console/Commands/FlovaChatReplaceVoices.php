<?php

namespace App\Console\Commands;

use App\Models\GptAssistant;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

/**
 * Rewrites gpt_assistants.voice_id per resources/flovachat/voice-map.json (ElevenLabs retires its Default voices on
 * 31 Dec 2026; older premades and old-account voices are mapped too, Luca 2026-12-19). One transaction, after writing a
 * backup JSON (id, flow_id, old voice_id, new voice_id) to storage/app/flovachat/voice-backup-<UTC timestamp>.json.
 * Idempotent: ids already on a curated voice are left alone. Rollback: the backup file holds every old id.
 */
class FlovaChatReplaceVoices extends Command
{
    protected $signature = 'flovachat:replace-voices {--dry-run : count only, change nothing}';

    protected $description = 'FlovaChat: move persona voices off retiring/dead ElevenLabs voices (voice-map.json), with a backup';

    public function handle(): int
    {
        $file = (string) config('flovachat.voice_map_file');
        $map = is_file($file) ? (array) json_decode((string) file_get_contents($file), true) : [];
        $groups = [];
        foreach (['default', 'legacy', 'dead'] as $g) {
            foreach ((array) ($map[$g] ?? []) as $from => $row) {
                $groups[$from] = [$g, is_array($row) ? (string) $row[0] : (string) $row];
            }
        }
        if (! $groups) {
            $this->error('voice map missing or empty: '.$file);

            return self::FAILURE;
        }
        $curated = array_keys((array) config('flovachat.voices'));
        $default = (string) config('flovachat.default_voice');

        $changes = [];
        $counts = ['default' => 0, 'legacy' => 0, 'dead' => 0, 'unknown' => 0, 'kept' => 0, 'empty' => 0];
        $pairs = [];
        foreach (GptAssistant::query()->orderBy('id')->get(['id', 'flow_id', 'voice_id']) as $a) {
            $old = (string) $a->voice_id;
            if ($old === '') {
                $counts['empty']++;
                continue;
            }
            if (in_array($old, $curated, true)) {
                $counts['kept']++;
                continue;
            }
            [$group, $new] = $groups[$old] ?? ['unknown', $default];
            $counts[$group]++;
            $changes[] = ['id' => $a->id, 'flow_id' => $a->flow_id, 'old' => $old, 'new' => $new, 'group' => $group];
            $pairs[$old.' -> '.$new] = ($pairs[$old.' -> '.$new] ?? 0) + 1;
        }

        $this->line(sprintf('%s: %d personas · to change %d (default %d, legacy %d, dead %d, unknown->default %d) · already curated %d · no voice %d',
            $this->option('dry-run') ? 'DRY RUN' : 'APPLY', GptAssistant::query()->count(), count($changes),
            $counts['default'], $counts['legacy'], $counts['dead'], $counts['unknown'], $counts['kept'], $counts['empty']));
        arsort($pairs);
        foreach (array_slice($pairs, 0, 12, true) as $pair => $n) {
            $this->line(sprintf('  %4d  %s', $n, $pair));
        }
        if ($this->option('dry-run') || ! $changes) {
            return self::SUCCESS;
        }

        $path = 'flovachat/voice-backup-'.now()->utc()->format('Ymd\THis\Z').'.json';
        Storage::disk('local')->put($path, json_encode(['at' => now()->utc()->toIso8601String(), 'changes' => $changes], JSON_PRETTY_PRINT));
        DB::transaction(function () use ($changes) {
            foreach ($changes as $c) {
                GptAssistant::query()->whereKey($c['id'])->where('voice_id', $c['old'])->update(['voice_id' => $c['new']]);
            }
        });
        $this->line('backup: storage/app/'.$path);
        $this->info('updated '.count($changes).' personas');

        return self::SUCCESS;
    }
}
