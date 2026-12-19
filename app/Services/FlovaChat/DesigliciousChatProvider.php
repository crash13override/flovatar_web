<?php

namespace App\Services\FlovaChat;

/**
 * FlovaChat on the Desiglicious internal gateway (FLOVACHAT_PROVIDER=desiglicious): POST /internal/v1/chat/reply.
 * The gateway answers with the owner's subscription (Codex gpt-6.1-terra, Kimi fallback) through its bridge, or an
 * API-key engine; we send the SAME instructions (rules + lore first = the cached prefix) and history as the OpenAI
 * provider. Replies on the subscription engine cost no API money: usd 0 here, apiEquivalentUsd kept for the meter.
 */
class DesigliciousChatProvider implements ChatProvider
{
    public function __construct(private DesigliciousGateway $gateway)
    {
    }

    public function name(): string
    {
        return 'desiglicious';
    }

    public function reply(string $instructions, array $input, array $context = []): ChatReply
    {
        $last = array_pop($input);
        if (! $last || ($last['role'] ?? '') !== 'user') {
            throw new ProviderException('the last turn must be the user message');
        }
        $history = array_values(array_map(fn ($m) => ['role' => $m['role'] === 'assistant' ? 'assistant' : 'user', 'content' => (string) $m['content']], $input));

        $res = $this->gateway->post('/internal/v1/chat/reply', [
            'site' => DesigliciousGateway::site(),
            'network' => (string) config('services.flow.network'),
            'userRef' => DesigliciousGateway::userRef($context['address'] ?? null),
            'instructions' => $instructions,
            'history' => $history,
            'message' => (string) $last['content'],
            'maxOutputTokens' => (int) config('flovachat.max_output_tokens'),
        ], 'chat');

        $d = (array) $res->json();
        $text = trim((string) ($d['text'] ?? ''));
        if ($text === '') {
            throw new ProviderException('empty reply');
        }
        $engine = (string) ($d['engine'] ?? 'subscription');

        return new ChatReply(
            text: $text,
            provider: 'desiglicious',
            model: mb_substr((string) ($d['model'] ?? 'unknown'), 0, 64),
            tokensIn: (int) data_get($d, 'usage.in', 0),
            tokensCached: (int) data_get($d, 'usage.cached', 0),
            tokensOut: (int) data_get($d, 'usage.out', 0),
            engine: $engine === 'api' ? 'api' : 'subscription',
            apiEquivalentUsd: isset($d['apiEquivalentUsd']) ? (float) $d['apiEquivalentUsd'] : null,
        );
    }
}
