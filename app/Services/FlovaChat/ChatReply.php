<?php

namespace App\Services\FlovaChat;

/**
 * One model reply with its metered usage (tokensIn includes tokensCached). engine: api = paid per token by us (the
 * metered USD counts toward the monthly ceiling); subscription = the owner's subscription through the Desiglicious
 * gateway (no API money: apiEquivalentUsd is what it would have cost at the API list price); stub = test mode.
 */
final class ChatReply
{
    public function __construct(
        public readonly string $text,
        public readonly string $provider,
        public readonly string $model,
        public readonly int $tokensIn = 0,
        public readonly int $tokensCached = 0,
        public readonly int $tokensOut = 0,
        public readonly string $engine = 'api',
        public readonly ?float $apiEquivalentUsd = null,
    ) {
    }
}
