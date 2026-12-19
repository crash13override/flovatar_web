<?php

namespace App\Services\FlovaChat;

use App\Models\Flovatar;
use Flow;
use Symfony\Component\Process\Exception\ProcessFailedException;
use Throwable;

/**
 * Chat unlock state. Đ5,000 burned through Flovatar.unlockChat(vault) sets bio["chat"] = "true" on chain.
 *  - ownerUnlocked(): authoritative ON-CHAIN read (owner + bio.chat) for persona edits (security gate, 08e2a2a).
 *  - indexedUnlocked(): the indexed DB copy, used for cheap gating (access mode, higher caps, UI hints).
 */
class ChainBio
{
    public function ownerUnlocked(string $address, int $flowId): bool
    {
        try {
            $results = Flow::script('./scripts/get_flovatar.cdc')->argAddress($address)->argInt($flowId)->run();
        } catch (ProcessFailedException|Throwable $e) {
            info('FlovaChat: failed checking Flovatar ownership for a persona edit');

            return false;
        }

        return self::parseUnlocked($results);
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
