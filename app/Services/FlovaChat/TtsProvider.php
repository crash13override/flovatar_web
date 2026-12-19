<?php

namespace App\Services\FlovaChat;

interface TtsProvider
{
    /**
     * @return array{audio:string, mime:string, ext:string, model:string, chars:int}
     * @throws ProviderException
     */
    public function speak(string $text, string $voiceId): array;

    public function name(): string;
}
