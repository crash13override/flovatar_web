<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Http;
use Tests\TestCase;

/** Flobit Upgrader v2 backend revealer (flovatar:reveal-upgrades): reads the queue, never sends on --dry. */
class FlowUpgraderRevealerTest extends TestCase
{
    private function fakeQueue(int $pending, int $revealable): void
    {
        $v = ['type' => 'Array', 'value' => [
            ['type' => 'UInt64', 'value' => (string) $pending],
            ['type' => 'Int', 'value' => (string) $revealable],
        ]];
        Http::fake(['*/v1/scripts*' => Http::response('"'.base64_encode(json_encode($v)).'"', 200)]);
    }

    public function test_dry_run_reports_the_queue_and_resolves_the_contract_address(): void
    {
        config(['flovatar.contractAddress' => '0x2c6a4c4342aeca55', 'services.flow.rest' => 'https://rest-testnet.onflow.org']);
        $this->fakeQueue(3, 2);

        $this->artisan('flovatar:reveal-upgrades', ['--dry' => true])
            ->expectsOutput('pending=3 revealable=2')
            ->assertExitCode(0);

        Http::assertSent(function ($req) {
            $code = base64_decode($req->data()['script'] ?? '');

            return str_contains($code, 'import FlovatarComponentUpgrader from 0x2c6a4c4342aeca55')
                && ! str_contains($code, '0xFLOVATAR');
        });
    }

    public function test_nothing_revealable_sends_nothing(): void
    {
        config(['flovatar.contractAddress' => '0x2c6a4c4342aeca55', 'flow.path' => '/nonexistent']);
        $this->fakeQueue(1, 0);

        $this->artisan('flovatar:reveal-upgrades')->expectsOutput('pending=1 revealable=0')->assertExitCode(0);
    }

    public function test_v1_contract_is_a_quiet_no_op(): void
    {
        config(['flovatar.contractAddress' => '0x921ea449dffec68a']);
        Http::fake(['*/v1/scripts*' => Http::response('{"code":400,"message":"cannot find declaration getQueueInfo"}', 400)]);

        $this->artisan('flovatar:reveal-upgrades')->assertExitCode(0);
    }

    public function test_revealer_is_not_scheduled_by_default(): void
    {
        $this->assertFalse((bool) config('flovatar.upgraderRevealer'));
    }

    public function test_reveal_template_has_the_placeholder_only(): void
    {
        $tx = file_get_contents(base_path('cadence/transactions/act/upgrader_reveal.cdc'));
        $this->assertStringContainsString('import FlovatarComponentUpgrader from 0xFLOVATAR', $tx);
        $this->assertStringContainsString('FlovatarComponentUpgrader.revealUpgrades(max: max)', $tx);
    }
}
