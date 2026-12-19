<?php

namespace App\Services\FlovaChat;

/** Test voice: a short two-tone beep (WAV, ~6 KB) so the play button and mouth animation can be tested without keys. */
class StubTts implements TtsProvider
{
    public function name(): string
    {
        return 'stub';
    }

    public function speak(string $text, string $voiceId): array
    {
        return ['audio' => self::beep(), 'mime' => 'audio/wav', 'ext' => 'wav', 'model' => 'stub', 'chars' => mb_strlen($text)];
    }

    public static function beep(float $seconds = 0.7, int $rate = 8000): string
    {
        $n = (int) ($seconds * $rate);
        $data = '';
        for ($i = 0; $i < $n; $i++) {
            $t = $i / $rate;
            $freq = $t < $seconds / 2 ? 523.25 : 659.25; // C5 then E5
            $env = min(1.0, $i / 200, ($n - $i) / 200);  // tiny fade in/out, no clicks
            $data .= chr((int) round(128 + 40 * $env * sin(2 * M_PI * $freq * $t)));
        }

        return 'RIFF'.pack('V', 36 + strlen($data)).'WAVE'
            .'fmt '.pack('VvvVVvv', 16, 1, 1, $rate, $rate, 1, 8)
            .'data'.pack('V', strlen($data)).$data;
    }
}
