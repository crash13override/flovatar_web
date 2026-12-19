<?php

namespace App\Services\FlovaChat;

use App\Models\Flovatar;
use App\Services\Flow\FlowRestClient;
use Illuminate\Support\Facades\Cache;
use Throwable;

/**
 * Chat unlock state. Đ5,000 burned through Flovatar.unlockChat(vault) sets bio["chat"] = "true" on chain.
 *
 * Read ON CHAIN (Flow Access REST API of the site's network: mainnet on staging/prod, testnet on testnet), never trusted
 * from a possibly stale DB row (staging has no indexer / no queue worker and a prod snapshot as DB):
 *  - ownerUnlocked() / owns(): fresh read (no cache) = the security gate for persona reads/edits.
 *  - unlocked(): short cache (CACHE_SECONDS) for the access check, caps and page state; refresh() busts it.
 *  - refresh(): after a sealed unlock the client calls POST /chat/refresh: fresh read, then the site's OWN DB row
 *    (flow_address, flow_metadata.bio.chat) is brought in line synchronously (no indexer/queue needed).
 *  - indexedUnlocked(): the DB copy, only for lists (showroom) and as the fallback when the chain can't tell.
 */
class ChainBio
{
    public const CACHE_SECONDS = 60;

    /** Fresh chain read: is $address the current owner AND is FlovaChat unlocked? */
    public function ownerUnlocked(string $address, int $flowId): bool
    {
        $state = $this->fetchState($flowId, [$address]);

        return $state !== null && $state['owner'] === strtolower($address) && $state['unlocked'];
    }

    /** Fresh chain read: is $address the current owner (unlocked or not)? */
    public function owns(string $address, int $flowId): bool
    {
        $state = $this->fetchState($flowId, [$address]);

        return $state !== null && $state['owner'] === strtolower($address);
    }

    /** Unlocked on chain (cached CACHE_SECONDS); falls back to the DB copy when the chain can't tell. */
    public function unlocked(Flovatar $flovatar, ?string $address = null): bool
    {
        $state = $this->cachedState($flovatar, $address);

        return $state !== null ? $state['unlocked'] : self::indexedUnlocked($flovatar);
    }

    /** Cached chain state {owner, unlocked}, or null (in none of the candidate wallets / chain unreachable). */
    public function cachedState(Flovatar $flovatar, ?string $address = null): ?array
    {
        $key = self::cacheKey((int) $flovatar->flow_id);
        $hit = Cache::get($key);
        if (is_array($hit) && array_key_exists('state', $hit)) {
            return $hit['state'];
        }
        $state = $this->fetchState((int) $flovatar->flow_id, self::candidates($flovatar, $address));
        Cache::put($key, ['state' => $state], $state === null ? 15 : self::CACHE_SECONDS);

        return $state;
    }

    /**
     * Fresh chain read (cache busted) and the site's own DB row brought in line: owner + bio.chat. Returns the state;
     * null = not found in the candidate wallets (nothing written).
     */
    public function refresh(Flovatar $flovatar, ?string $address = null): ?array
    {
        $key = self::cacheKey((int) $flovatar->flow_id);
        Cache::forget($key);
        $state = $this->fetchState((int) $flovatar->flow_id, self::candidates($flovatar, $address));
        if ($state === null) {
            return null;
        }
        Cache::put($key, ['state' => $state], self::CACHE_SECONDS);

        $dirty = false;
        if (strtolower((string) $flovatar->flow_address) !== $state['owner']) {
            $flovatar->flow_address = $state['owner'];
            $dirty = true;
        }
        if ($state['unlocked'] && ! self::indexedUnlocked($flovatar)) {
            $meta = $flovatar->flow_metadata;
            $meta = $meta instanceof \Illuminate\Support\Collection ? $meta->toArray() : (array) $meta;
            $bio = isset($meta['bio']) && is_array($meta['bio']) ? $meta['bio'] : [];
            $bio['chat'] = 'true';
            $meta['bio'] = $bio;
            $flovatar->flow_metadata = $meta;
            $dirty = true;
        }
        if ($dirty) {
            $flovatar->save();
            info('FlovaChat: Flovatar '.$flovatar->flow_id.' re-read on chain, owner/bio.chat updated in this site\'s DB');
        }

        return $state;
    }

    public static function cacheKey(int $flowId): string
    {
        return 'flovachat:chain:'.$flowId;
    }

    /** @return string[] lowercase 0x addresses to look in: the asking wallet first, then the indexed owner. */
    public static function candidates(Flovatar $flovatar, ?string $address = null): array
    {
        $out = [];
        foreach ([$address, $flovatar->flow_address] as $a) {
            $a = strtolower(trim((string) $a));
            if (preg_match('/^0x[0-9a-f]{1,16}$/', $a) && ! in_array($a, $out, true)) {
                $out[] = $a;
            }
        }

        return $out;
    }

    /** The one chain read: {owner, unlocked} of the first candidate holding the Flovatar, or null. Never throws. */
    protected function fetchState(int $flowId, array $candidates): ?array
    {
        $candidates = array_values(array_filter(array_map(fn ($a) => strtolower((string) $a), $candidates),
            fn ($a) => (bool) preg_match('/^0x[0-9a-f]{1,16}$/', $a)));
        if (! $candidates) {
            return null;
        }
        try {
            $res = (new FlowRestClient())->script(self::script(), [
                ['type' => 'Array', 'value' => array_map(fn ($a) => ['type' => 'Address', 'value' => $a], $candidates)],
                ['type' => 'UInt64', 'value' => (string) $flowId],
            ]);
        } catch (Throwable $e) {
            info('FlovaChat: chain read of Flovatar '.$flowId.' failed: '.mb_substr($e->getMessage(), 0, 160));

            return null;
        }

        return self::parseState($res);
    }

    /** Decoded script result {owner: "0x…", chat: "true"|""} (or null) -> {owner, unlocked}. */
    public static function parseState($res): ?array
    {
        if (! is_array($res) || empty($res['owner'])) {
            return null;
        }
        $owner = strtolower((string) $res['owner']);
        if (! str_starts_with($owner, '0x')) {
            $owner = '0x'.$owner;
        }

        return ['owner' => $owner, 'unlocked' => ($res['chat'] ?? '') === 'true'];
    }

    public static function contractAddress(): string
    {
        $a = (string) config('services.flow.address');
        if ($a !== '') {
            return $a;
        }

        return config('services.flow.network') === 'mainnet' ? '0x921ea449dffec68a' : '0x2c6a4c4342aeca55';
    }

    public static function script(): string
    {
        return 'import Flovatar from '.self::contractAddress()."\n\n"
            ."// FlovaChat: owner (first candidate holding the Flovatar) + bio.chat\n"
            ."access(all) fun main(candidates: [Address], flovatarId: UInt64): {String: String}? {\n"
            ."    for a in candidates {\n"
            ."        if let d = Flovatar.getFlovatar(address: a, flovatarId: flovatarId) {\n"
            ."            return {\"owner\": a.toString(), \"chat\": d.bio[\"chat\"] ?? \"\"}\n"
            ."        }\n"
            ."    }\n"
            ."    return nil\n"
            ."}\n";
    }

    /** get_flovatar.cdc JSON-Cadence result: Optional(FlovatarData{ bio: {String: String} }) -> bio.chat == "true". */
    public static function parseUnlocked($results): bool
    {
        $data = is_array($results) ? $results : json_decode((string) $results, true);
        if (! $data || ($data['type'] ?? null) !== 'Optional' || empty($data['value']['value']['fields'])) {
            return false;
        }
        foreach ($data['value']['value']['fields'] as $field) {
            if (($field['name'] ?? null) === 'bio' && isset($field['value']['value']) && is_array($field['value']['value'])) {
                foreach ($field['value']['value'] as $entry) {
                    if (($entry['key']['value'] ?? null) === 'chat' && ($entry['value']['value'] ?? null) === 'true') {
                        return true;
                    }
                }
            }
        }

        return false;
    }

    public static function indexedUnlocked(Flovatar $flovatar): bool
    {
        $bio = $flovatar->flow_metadata['bio'] ?? null;

        return (is_array($bio) || $bio instanceof \ArrayAccess) && (($bio['chat'] ?? null) === 'true');
    }
}
