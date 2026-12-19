<?php

namespace App\Services\FlovaChat;

use App\Models\GptMessage;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Log;

/**
 * Metering + spend guards. USD per call from the token usage at the configured per-model prices (exact model id as
 * ARRAY KEY: dotted ids like gpt-6.1-terra break dot-notation lookups); monthly ceiling auto-pause; daily caps.
 * Days and months are UTC.
 */
class Spend
{
    public static function usdForTokens(string $model, int $in, int $cached, int $out): float
    {
        if ($model === 'stub') {
            return 0.0;
        }
        $prices = (array) config('flovachat.prices');
        $p = $prices[$model] ?? null;
        if (! is_array($p)) {
            // unknown model id: meter at the most expensive configured rate rather than $0 (keeps the ceiling honest)
            Log::warning('flovachat: no price for model, metering at the highest configured rate', ['model' => $model]);
            $p = ['input' => 0, 'cached_input' => 0, 'output' => 0];
            foreach ($prices as $row) {
                foreach ($p as $k => $v) {
                    $p[$k] = max($v, (float) ($row[$k] ?? 0));
                }
            }
        }
        $cached = min($cached, $in);

        return round((($in - $cached) * (float) $p['input'] + $cached * (float) $p['cached_input'] + $out * (float) $p['output']) / 1_000_000, 6);
    }

    public static function usdForTts(string $model, int $chars): float
    {
        if ($model === 'stub') {
            return 0.0;
        }
        $prices = (array) config('flovachat.tts_prices');
        $per = $prices[$model] ?? (count($prices) ? max($prices) : 0);

        return round($chars * (float) $per, 6);
    }

    public static function monthUsd(?Carbon $now = null): float
    {
        $from = ($now ?? now())->copy()->utc()->startOfMonth();

        return self::usdSince($from);
    }

    public static function todayUsd(?Carbon $now = null): float
    {
        return self::usdSince(($now ?? now())->copy()->utc()->startOfDay());
    }

    public static function usdSince(Carbon $from): float
    {
        $chat = (float) GptMessage::where('created_at', '>=', $from)->sum('usd');
        $tts = (float) GptMessage::where('tts_at', '>=', $from)->sum('tts_usd');

        return round($chat + $tts, 6);
    }

    /**
     * null = chat available; otherwise 'paused' (manual switch), 'mainnet_block' (subscription engine on a mainnet host
     * without FLOVACHAT_SUBSCRIPTION_ON_MAINNET) or 'ceiling' (monthly REAL USD reached: API-engine chat + voice; the
     * subscription engine's replies count 0, their API-equivalent sits in usd_equiv).
     */
    public static function restingReason(): ?string
    {
        if (config('flovachat.paused')) {
            return 'paused';
        }
        if (FlovaChat::subscriptionBlocked()) {
            return 'mainnet_block';
        }
        $ceiling = (float) config('flovachat.monthly_usd_ceiling');
        if ($ceiling > 0 && self::monthUsd() >= $ceiling) {
            return 'ceiling';
        }

        return null;
    }

    public static function messagesToday(string $address): int
    {
        return GptMessage::where('flow_address', $address)->where('role', 'user')
            ->where('created_at', '>=', now()->utc()->startOfDay())->count();
    }

    public static function ipMessagesToday(string $ipHash): int
    {
        return GptMessage::where('ip_hash', $ipHash)->where('created_at', '>=', now()->utc()->startOfDay())->count();
    }

    public static function ttsToday(string $address): int
    {
        return GptMessage::where('flow_address', $address)->where('tts_at', '>=', now()->utc()->startOfDay())->count();
    }

    public static function ipHash(?string $ip): ?string
    {
        return $ip ? substr(hash_hmac('sha256', $ip, (string) config('app.key')), 0, 40) : null;
    }
}
