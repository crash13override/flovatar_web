<?php

namespace App\Services\FlovaChat;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * OpenAI Responses API (POST /v1/responses). Stateless: store=false, our DB keeps the history and sends the last turns
 * as `input`; the lore/rules prefix of `instructions` is identical for every Flovatar so it hits the prompt cache.
 */
class OpenAiResponsesProvider implements ChatProvider
{
    public function name(): string
    {
        return 'openai';
    }

    public function reply(string $instructions, array $input, array $context = []): ChatReply
    {
        $cfg = config('flovachat');
        $model = (string) $cfg['model'];
        $effort = (string) $cfg['effort'];

        $body = [
            'model' => $model,
            'instructions' => $instructions,
            'input' => array_values(array_map(fn ($m) => ['role' => $m['role'], 'content' => (string) $m['content']], $input)),
            'max_output_tokens' => (int) $cfg['max_output_tokens'],
            'store' => false,
        ];
        if ($effort !== '' && in_array($effort, $cfg['efforts'], true)) {
            $body['reasoning'] = ['effort' => $effort];
        }
        if ((string) $cfg['prompt_cache_key'] !== '') {
            $body['prompt_cache_key'] = (string) $cfg['prompt_cache_key'];
        }

        $headers = [];
        if (! empty($cfg['openai']['organization'])) {
            $headers['OpenAI-Organization'] = $cfg['openai']['organization'];
        }

        try {
            $res = Http::withToken((string) $cfg['openai']['api_key'])
                ->withHeaders($headers)
                ->acceptJson()
                ->timeout((int) $cfg['openai']['timeout'])
                ->post($cfg['openai']['base_url'].'/responses', $body);
        } catch (Throwable $e) {
            Log::warning('flovachat: openai request failed', ['error' => class_basename($e)]);
            throw new ProviderException('provider unreachable', 0, $e);
        }

        if (! $res->successful()) {
            Log::warning('flovachat: openai error', ['status' => $res->status(), 'error' => data_get($res->json(), 'error.code') ?: data_get($res->json(), 'error.type')]);
            throw new ProviderException('provider error '.$res->status());
        }

        $data = $res->json() ?: [];
        $text = self::outputText($data);
        if ($text === '') {
            Log::warning('flovachat: openai empty reply', ['status' => $data['status'] ?? null, 'reason' => data_get($data, 'incomplete_details.reason')]);
            throw new ProviderException('empty reply');
        }

        return new ChatReply(
            text: $text,
            provider: 'openai',
            // meter with the configured id: the response may name a dated snapshot that has no price key
            model: $model,
            tokensIn: (int) data_get($data, 'usage.input_tokens', 0),
            tokensCached: (int) data_get($data, 'usage.input_tokens_details.cached_tokens', 0),
            tokensOut: (int) data_get($data, 'usage.output_tokens', 0),
        );
    }

    /** Joins the output_text parts of the message items (the raw API has no `output_text` convenience field). */
    public static function outputText(array $data): string
    {
        if (isset($data['output_text']) && is_string($data['output_text'])) {
            return trim($data['output_text']);
        }
        $parts = [];
        foreach ((array) ($data['output'] ?? []) as $item) {
            if (($item['type'] ?? null) !== 'message') {
                continue;
            }
            foreach ((array) ($item['content'] ?? []) as $c) {
                if (($c['type'] ?? null) === 'output_text' && isset($c['text'])) {
                    $parts[] = (string) $c['text'];
                }
            }
        }

        return trim(implode("\n", $parts));
    }
}
