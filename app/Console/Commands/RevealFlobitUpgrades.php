<?php

namespace App\Console\Commands;

use App\Services\Flow\FlowRestClient;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Symfony\Component\Process\Process;

/**
 * Flobit Upgrader v2 backend revealer: when the head of the upgrade queue is revealable (committed in an earlier
 * block), send one `revealUpgrades(max)` transaction. The outcome of every upgrade was fixed at commit time, so the
 * revealer only finishes upgrades whose owner closed the page; it can't choose or change a result.
 *
 * Off unless FLOVATAR_UPGRADER_REVEALER=true (needs a funded FLOW_SIGNER; ~0.5–1.2k computation per reveal).
 */
class RevealFlobitUpgrades extends Command
{
    protected $signature = 'flovatar:reveal-upgrades {--max=5} {--dry : Only report the queue}';

    protected $description = 'Flobit Upgrader v2: reveal pending upgrades (oldest first)';

    const STATUS = <<<'CDC'
import FlovatarComponentUpgrader from 0xFLOVATAR

access(all) fun main(): [AnyStruct] {
    let q = FlovatarComponentUpgrader.getQueueInfo()
    let pend = FlovatarComponentUpgrader.getPendingRequests(address: nil)
    var revealable = 0
    for p in pend {
        if p.revealable { revealable = revealable + 1 }
    }
    return [q.pending, revealable]
}
CDC;

    public function handle(): int
    {
        $addr = (string) config('flovatar.contractAddress');
        if (! preg_match('/^0x[0-9a-f]{16}$/', $addr)) {
            $this->error('MIX_CONTRACT_FLOW is not set');

            return self::FAILURE;
        }
        try {
            [$pending, $revealable] = (new FlowRestClient())->script(str_replace('0xFLOVATAR', $addr, self::STATUS));
        } catch (\Throwable $e) {
            // e.g. the network still runs Upgrader v1 (no queue): nothing to reveal
            $this->warn('queue not readable: '.substr($e->getMessage(), 0, 160));

            return self::SUCCESS;
        }
        $this->info("pending={$pending} revealable={$revealable}");
        if ($this->option('dry') || (int) $revealable < 1) {
            return self::SUCCESS;
        }
        $max = max(1, min(20, (int) $this->option('max')));

        // the template stays in the repo with a placeholder; the resolved copy lives in storage (one per address)
        $tx = storage_path('app/upgrader/reveal-'.substr($addr, 2).'.cdc');
        if (! is_dir(dirname($tx))) {
            mkdir(dirname($tx), 0755, true);
        }
        file_put_contents($tx, str_replace('0xFLOVATAR', $addr, (string) file_get_contents(base_path('cadence/transactions/act/upgrader_reveal.cdc'))));

        $lock = Cache::lock('flovatar:reveal-upgrades', 120);
        if (! $lock->get()) {
            $this->warn('another reveal is running');

            return self::SUCCESS;
        }
        try {
            $cmd = [rtrim((string) config('flow.path'), '/').'/flow', 'transactions', 'send', $tx,
                '--args-json', json_encode([['type' => 'Int', 'value' => (string) $max]]),
                '--network', (string) config('flow.network'), '--signer', (string) config('flovatar.signer'),
                '--gas-limit', '7500', '-o', 'json', '-y'];
            $p = new Process($cmd, base_path('cadence'));
            $p->setTimeout(120);
            $p->run();
            $out = json_decode($p->getOutput(), true) ?: [];
            $revealed = collect($out['events'] ?? [])->filter(fn ($e) => str_ends_with($e['type'] ?? '', '.FlovatarComponentUpgrader.UpgradeRevealed'))->count();
            $line = 'reveal tx '.($out['id'] ?? '?').' status '.($out['status'] ?? '?').' revealed '.$revealed
                .(! empty($out['error']) ? ' error '.substr((string) $out['error'], -300) : '');
            info('[upgrader] '.$line);
            $this->info($line);

            return $p->isSuccessful() && empty($out['error']) ? self::SUCCESS : self::FAILURE;
        } finally {
            $lock->release();
        }
    }
}
