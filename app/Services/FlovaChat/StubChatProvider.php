<?php

namespace App\Services\FlovaChat;

/**
 * Canned in-character replies (no API key, tests, testnet QA). Costs nothing; replies are marked provider=stub and
 * never sent to the real model as history.
 */
class StubChatProvider implements ChatProvider
{
    private const LINES = [
        'Greetings from Flova! I crash-landed here in spark form back in 2021 and Earth still surprises me every day.',
        'Ah, a fine question! On Flova we would ask Assisted Thought, but here on Earth I prefer to think for myself.',
        'I just came back through a porthole from 1988 Kyoto, and my Game Boy still smells of Dust!',
        'Creativity is where Dust comes from, so tell me: what did you make today?',
        'Flork! You remind me of the crew of Group Zero, always curious and a little bit reckless.',
        'Back home we drink Sloosh in the domes of Flova; here I found something called coffee and I am never going back.',
    ];

    public function name(): string
    {
        return 'stub';
    }

    public function reply(string $instructions, array $input, array $context = []): ChatReply
    {
        $last = (string) (end($input)['content'] ?? '');
        $name = (string) ($context['name'] ?? 'a Flovatar');
        $line = self::LINES[abs(crc32($last.'|'.count($input))) % count(self::LINES)];

        return new ChatReply(
            text: "I'm {$name}. ".$line.' (Test mode: this is a sample reply, the real chat is not switched on yet.)',
            provider: 'stub',
            model: 'stub',
        );
    }
}
