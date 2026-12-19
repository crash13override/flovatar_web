<?php

namespace App\Services\FlovaChat;

interface ChatProvider
{
    /**
     * @param string $instructions system prompt (stable part first, for prompt caching)
     * @param array<int,array{role:string,content:string}> $input previous turns + the new user message (last)
     * @param array{name?:string} $context
     * @throws ProviderException
     */
    public function reply(string $instructions, array $input, array $context = []): ChatReply;

    public function name(): string;
}
