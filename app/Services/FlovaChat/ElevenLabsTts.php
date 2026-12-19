<?php

namespace App\Services\FlovaChat;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/** ElevenLabs text-to-speech (POST /v1/text-to-speech/{voice_id}), MP3. Called only when a user presses play. */
class ElevenLabsTts implements TtsProvider
{
    public function name(): string
    {
        return 'elevenlabs';
    }

    public function speak(string $text, string $voiceId): array
    {
        $cfg = config('flovachat.elevenlabs');
        $model = (string) $cfg['model'];
        if (! preg_match('/^[A-Za-z0-9]{10,40}$/', $voiceId)) {
            throw new ProviderException('bad voice id');
        }

        try {
            $res = Http::withHeaders(['xi-api-key' => (string) $cfg['api_key'], 'Accept' => 'audio/mpeg'])
                ->timeout((int) $cfg['timeout'])
                ->post($cfg['base_url'].'/text-to-speech/'.$voiceId.'?output_format='.urlencode((string) $cfg['output_format']), [
                    'text' => $text,
                    'model_id' => $model,
                ]);
        } catch (Throwable $e) {
            Log::warning('flovachat: elevenlabs request failed', ['error' => class_basename($e)]);
            throw new ProviderException('tts unreachable', 0, $e);
        }

        if (! $res->successful() || $res->body() === '') {
            Log::warning('flovachat: elevenlabs error', ['status' => $res->status(), 'detail' => data_get($res->json(), 'detail.status')]);
            throw new ProviderException('tts error '.$res->status());
        }

        return ['audio' => $res->body(), 'mime' => 'audio/mpeg', 'ext' => 'mp3', 'model' => $model, 'chars' => mb_strlen($text)];
    }
}
