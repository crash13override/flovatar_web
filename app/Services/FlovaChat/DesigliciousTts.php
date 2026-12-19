<?php

namespace App\Services\FlovaChat;

/**
 * Voice through the Desiglicious gateway (FLOVACHAT_TTS_PROVIDER=desiglicious): POST /internal/v1/tts. ElevenLabs is
 * called from the gateway box (the key is IP-allowlisted there); the gateway re-checks the curated voice list.
 * Real money: metered here (tts_usd) like direct ElevenLabs, and on the gateway (its ceiling + spend watchdog).
 */
class DesigliciousTts implements TtsProvider
{
    public function __construct(private DesigliciousGateway $gateway)
    {
    }

    public function name(): string
    {
        return 'desiglicious';
    }

    public function speak(string $text, string $voiceId): array
    {
        $cfg = (array) config('flovachat.elevenlabs');
        if (! preg_match('/^[A-Za-z0-9]{10,40}$/', $voiceId)) {
            throw new ProviderException('bad voice id');
        }
        $res = $this->gateway->post('/internal/v1/tts', [
            'site' => DesigliciousGateway::site(),
            'network' => (string) config('services.flow.network'),
            'voiceId' => $voiceId, 'text' => $text, 'model' => (string) $cfg['model'], 'outputFormat' => (string) $cfg['output_format'],
        ], 'tts');
        if ($res->body() === '' || ! str_starts_with((string) $res->header('Content-Type'), 'audio/')) {
            throw new ProviderException('tts: not audio');
        }

        return ['audio' => $res->body(), 'mime' => 'audio/mpeg', 'ext' => 'mp3', 'model' => (string) ($res->header('X-Gateway-Model') ?: $cfg['model']),
            'chars' => (int) ($res->header('X-Gateway-Chars') ?: mb_strlen($text))];
    }
}
