<?php

namespace App\Services\FlovaChat;

use Illuminate\Http\Request;

/**
 * FlovaChat private testing (FLOVACHAT_ACCESS=testers): only browsers holding the tester cookie may send / listen.
 * The cookie is set by opening /chat/tester/{FLOVACHAT_TESTER_SECRET} (secret compared in constant time); its value
 * is an HMAC of the secret (so rotating the secret revokes every cookie) and Laravel encrypts it. It is not tied to
 * the wallet session: it survives wallet switches and logouts, so the owner can test with many wallets.
 */
class Testers
{
    public static function gated(): bool
    {
        return config('flovachat.access') === 'testers';
    }

    public static function secret(): string
    {
        return (string) config('flovachat.tester_secret');
    }

    public static function secretMatches(string $given): bool
    {
        $secret = self::secret();

        return strlen($secret) >= 24 && hash_equals($secret, $given);
    }

    public static function cookieValue(): string
    {
        return hash_hmac('sha256', 'flovachat-tester-v1', self::secret());
    }

    public static function isTester(Request $request): bool
    {
        if (strlen(self::secret()) < 24) {
            return false;
        }
        $v = $request->cookie((string) config('flovachat.tester_cookie'));

        return is_string($v) && hash_equals(self::cookieValue(), $v);
    }

    /** May this request use the paid endpoints (send / tts / voice preview)? */
    public static function allows(Request $request): bool
    {
        return ! self::gated() || self::isTester($request);
    }

    public static function refusal(): Refusal
    {
        return new Refusal('private_testing', 403, 'FlovaChat is in private testing right now. It opens for everyone soon!');
    }
}
