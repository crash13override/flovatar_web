<?php

namespace App\Services\FlovaChat;

/** One model reply with its metered usage (tokensIn includes tokensCached). */
final class ChatReply
{
    public function __construct(
        public readonly string $text,
        public readonly string $provider,
        public readonly string $model,
        public readonly int $tokensIn = 0,
        public readonly int $tokensCached = 0,
        public readonly int $tokensOut = 0,
    ) {
    }
}
