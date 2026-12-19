<?php

namespace App\Console\Commands;

use App\Models\GptMessage;
use App\Services\FlovaChat\FlovaChat;
use App\Services\FlovaChat\Spend;
use Illuminate\Console\Command;

/** Ops view of FlovaChat spend (never shown to users): month/today USD, messages, voice plays, pause state. */
class FlovaChatSpend extends Command
{
    protected $signature = 'flovachat:spend {--json : one JSON line}';

    protected $description = 'FlovaChat spend: month/today USD, messages, voice plays, ceiling and pause state';

    public function handle(): int
    {
        $now = now()->utc();
        $month = $now->copy()->startOfMonth();
        $today = $now->copy()->startOfDay();
        $row = function ($from) {
            $q = GptMessage::where('created_at', '>=', $from);

            return [
                'usd' => Spend::usdSince($from),
                'chat_usd' => round((float) (clone $q)->sum('usd'), 6),
                // subscription-engine replies: no API money, API-list-price equivalent only
                'chat_usd_equiv' => round((float) (clone $q)->sum('usd_equiv'), 6),
                'subscription_replies' => (clone $q)->where('role', 'assistant')->where('engine', 'subscription')->count(),
                'tts_usd' => round((float) GptMessage::where('tts_at', '>=', $from)->sum('tts_usd'), 6),
                'messages' => (clone $q)->where('role', 'user')->count(),
                'stub_messages' => (clone $q)->where('role', 'user')->where('provider', 'stub')->count(),
                'voice_plays' => GptMessage::where('tts_at', '>=', $from)->count(),
                'tokens_in' => (int) (clone $q)->sum('tokens_in'),
                'tokens_cached' => (int) (clone $q)->sum('tokens_cached'),
                'tokens_out' => (int) (clone $q)->sum('tokens_out'),
                'addresses' => (clone $q)->where('role', 'user')->distinct()->count('flow_address'),
            ];
        };
        $out = [
            'enabled' => FlovaChat::enabled(),
            'provider' => app(FlovaChat::class)->provider()->name(),
            'model' => (string) config('flovachat.model'),
            'effort' => (string) config('flovachat.effort'),
            'tts_provider' => app(FlovaChat::class)->ttsProvider()->name(),
            'tts_model' => (string) config('flovachat.elevenlabs.model'),
            'access' => (string) config('flovachat.access'),
            'subscription_on_mainnet' => (bool) config('flovachat.subscription_on_mainnet'),
            'ceiling_usd' => (float) config('flovachat.monthly_usd_ceiling'),
            'resting' => Spend::restingReason(),
            'month' => $row($month),
            'today' => $row($today),
        ];
        $msgs = $out['month']['messages'] - $out['month']['stub_messages'];
        $out['month']['usd_per_message'] = $msgs > 0 ? round($out['month']['chat_usd'] / $msgs, 6) : null;

        if ($this->option('json')) {
            $this->line(json_encode($out));

            return self::SUCCESS;
        }

        $this->line(sprintf('FlovaChat %s · provider %s (%s, effort %s) · voice %s (%s) · access %s',
            $out['enabled'] ? 'ON' : 'off', $out['provider'], $out['model'], $out['effort'], $out['tts_provider'], $out['tts_model'], $out['access']));
        $this->line(sprintf('Ceiling $%.2f/month · %s', $out['ceiling_usd'], $out['resting'] ? 'RESTING ('.$out['resting'].')' : 'active'));
        foreach (['month' => 'This month', 'today' => 'Today'] as $k => $label) {
            $r = $out[$k];
            $this->line(sprintf('%-10s $%.4f real (chat $%.4f + voice $%.4f) · subscription replies %d (API-equivalent $%.4f) · %d messages (%d stub) from %d wallets · %d voice plays · tokens in %d (cached %d) out %d',
                $label, $r['usd'], $r['chat_usd'], $r['tts_usd'], $r['subscription_replies'], $r['chat_usd_equiv'], $r['messages'], $r['stub_messages'], $r['addresses'], $r['voice_plays'], $r['tokens_in'], $r['tokens_cached'], $r['tokens_out']));
        }

        return self::SUCCESS;
    }
}
