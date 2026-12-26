<?php

namespace App\Support;

use App\Models\FlovatarTemplate;
use Closure;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

/**
 * Psyche Likee background: a Flovatar background Flobit equipped on a FlovatarDustCollectible (contract update
 * 2026-12-26, setBackground / removeBackground, escrow = the contract's BackgroundVault keyed by collectible id).
 *
 * - enabled(): the collectible page shows the Background slot and its txs (config psyche_background.enabled).
 * - chainSupported(): the CONNECTED network's contract has the feature (indexer side, no flag needed). A failing read
 *   ("has no member getBackgroundData" on mainnet before the update) is cached for psyche_background.support_ttl s.
 * - normalize(): the BackgroundData struct as stored in dust_collectibles.flow_metadata['background'].
 * - templateSvg(): the background template's raw SVG (flovatar_templates.svg), chain fallback via a loader.
 */
class PsycheBackground
{
    /** FlovatarDustCollectible.getBackgroundLayer(): the series layer a Flovatar background replaces (drawn first). */
    public const LAYER = 1;

    public static function enabled(): bool
    {
        return (bool) config('psyche_background.enabled', false);
    }

    public static function cacheKey(): string
    {
        return 'psyche-background:supported:'.(string) config('services.flow.network', 'mainnet');
    }

    /**
     * @param  Closure(): bool  $probe  runs a read that uses the feature (true = worked, false = the contract has no feature)
     */
    public static function chainSupported(?Closure $probe = null): bool
    {
        $cached = Cache::get(self::cacheKey());
        if ($cached !== null) {
            return (bool) $cached;
        }
        if (! $probe) {
            return false;
        }
        $ok = (bool) $probe();
        Cache::put(self::cacheKey(), $ok, $ok ? now()->addDay() : now()->addSeconds((int) config('psyche_background.support_ttl', 600)));
        if (! $ok) {
            Log::info('Psyche background: the connected FlovatarDustCollectible has no background feature (cached)');
        }

        return $ok;
    }

    /** Script error output that means "the deployed contract has no such member" (feature not deployed). */
    public static function isUnsupportedError(string $error): bool
    {
        return (bool) preg_match('/has no member `?(getBackgroundData|getCollectiblesWithBackground)|cannot find (type|declaration).*BackgroundData|value of type .*FlovatarDustCollectible.* has no member/i', $error);
    }

    /**
     * @param  array<string, mixed>|null  $data  parsed BackgroundData (strings from parseFlowFields)
     * @return array{componentId: int, templateId: int, name: string, rarity: string}|null
     */
    public static function normalize(?array $data): ?array
    {
        if (! $data || ! isset($data['templateId'], $data['componentId'])) {
            return null;
        }

        return [
            'componentId' => (int) $data['componentId'],
            'templateId' => (int) $data['templateId'],
            'name' => (string) ($data['name'] ?? ''),
            'rarity' => (string) ($data['rarity'] ?? ''),
        ];
    }

    /** Background stored on a dust_collectibles.flow_metadata value (array or Collection), null = none. */
    public static function fromMetadata(mixed $flowMetadata): ?array
    {
        if ($flowMetadata instanceof Collection) {
            $flowMetadata = $flowMetadata->toArray();
        }
        $bg = is_array($flowMetadata) ? ($flowMetadata['background'] ?? null) : null;
        if ($bg instanceof Collection) {
            $bg = $bg->toArray();
        }

        return is_array($bg) ? self::normalize($bg) : null;
    }

    /**
     * Raw SVG of a FlovatarComponentTemplate (what getSvg() concatenates: template.svg ?? "").
     *
     * @param  Closure(int): ?string|null  $chain  on-chain loader when the row is missing
     */
    public static function templateSvg(int $templateId, ?Closure $chain = null): ?string
    {
        $svg = FlovatarTemplate::where('flow_id', $templateId)->value('svg');
        if ($svg !== null) {
            return (string) $svg;
        }

        return $chain ? $chain($templateId) : null;
    }
}
