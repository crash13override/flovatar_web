<?php

/*
 * FlovaChat: chat with a Flovatar (AI persona) + voice on demand. The feature switch is config('flovatar.chatEnabled')
 * (CHAT_ENABLED, default off). KB: notes/flovachat-relaunch-PLAN.md.
 *
 * Text: OpenAI Responses API (POST /v1/responses), history kept in our DB (gpt_messages), lore in the cached system
 * prompt. Voice: ElevenLabs text-to-speech, only when the user presses the play button, cached per message.
 * Stub provider (canned in-character replies + a short beep) whenever FLOVACHAT_PROVIDER=stub or no OpenAI key.
 *
 * Users never see model names or costs; `php artisan flovachat:spend` shows them to ops.
 */

$openAiKey = env('OPENAI_API_KEY');
$elevenKey = env('ELEVENLABS_API_KEY', env('ELEVEN_API_KEY'));

return [

    // openai | desiglicious | stub. Default: openai when OPENAI_API_KEY is set, else stub. desiglicious = the internal
    // AI gateway on the FlovatarDesiglicious server (owner's subscription engine: Codex gpt-6.1-terra, Kimi fallback).
    'provider' => env('FLOVACHAT_PROVIDER', $openAiKey ? 'openai' : 'stub'),
    // elevenlabs | desiglicious | stub. Default: elevenlabs when an ElevenLabs key is set AND the chat provider is not
    // stub. desiglicious = ElevenLabs called from the gateway box (the key is IP-allowlisted there).
    'tts_provider' => env('FLOVACHAT_TTS_PROVIDER', ($elevenKey && env('FLOVACHAT_PROVIDER', $openAiKey ? 'openai' : 'stub') !== 'stub') ? 'elevenlabs' : 'stub'),

    // open = anyone logged in can chat with any Flovatar (original design); unlocked = only Flovatars whose owner
    // unlocked FlovaChat on chain (bio.chat == "true", Đ5,000) can be chatted with; testers = only browsers holding the
    // tester cookie (set by opening /chat/tester/{FLOVACHAT_TESTER_SECRET}) may send / listen; everyone else sees
    // "FlovaChat is in private testing" and nothing reaches a provider.
    'access' => env('FLOVACHAT_ACCESS', 'open'),
    'tester_secret' => (string) env('FLOVACHAT_TESTER_SECRET', ''),
    'tester_cookie' => 'flovachat_tester',
    'tester_days' => (int) env('FLOVACHAT_TESTER_DAYS', 180),

    // The subscription engine (provider desiglicious) is REFUSED on FLOW_NETWORK=mainnet unless this is true (Luca
    // 2026-12-19: on for the staging test, he turns the block back on afterwards). Blocked = FlovaChat "rests" there,
    // no gateway call.
    'subscription_on_mainnet' => (bool) env('FLOVACHAT_SUBSCRIPTION_ON_MAINNET', false),

    // Internal AI gateway (Desiglicious /internal/v1, its docs/GATEWAY.md), reached over the private network:
    // FLOVACHAT_GATEWAY_RESOLVE=desiglicious-testnet.flovatar.com:443:10.1.0.4 + the Cloudflare Origin CA bundle.
    'gateway' => [
        'url' => rtrim((string) env('FLOVACHAT_GATEWAY_URL', 'https://desiglicious-testnet.flovatar.com'), '/'),
        'token' => (string) env('FLOVACHAT_GATEWAY_TOKEN', ''),
        'resolve' => (string) env('FLOVACHAT_GATEWAY_RESOLVE', ''),
        'ca_bundle' => (string) env('FLOVACHAT_GATEWAY_CA_BUNDLE', 'resources/certs/cloudflare-origin-ca.pem'),
        'timeout' => (int) env('FLOVACHAT_GATEWAY_TIMEOUT', 25),
    ],

    // ---- model (OpenAI Responses API) ----
    'model' => env('FLOVACHAT_MODEL', 'gpt-6.1-terra'),
    // reasoning.effort. gpt-6.1-terra accepts none|low|medium|high|xhigh|max (model page, 19 Dec 2026); short in-character
    // replies need no reasoning, so 'none' (lowest latency/cost). 'low' if replies feel flat.
    'effort' => env('FLOVACHAT_EFFORT', 'none'),
    'efforts' => ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'],
    // includes reasoning tokens
    'max_output_tokens' => (int) env('FLOVACHAT_MAX_OUTPUT_TOKENS', 300),
    // previous messages (user + assistant) sent with each request
    'history_messages' => (int) env('FLOVACHAT_HISTORY_MESSAGES', 12),
    // routes requests with the same stable prefix to the same cache (Responses `prompt_cache_key`); '' = not sent
    'prompt_cache_key' => env('FLOVACHAT_PROMPT_CACHE_KEY', 'flovachat-v1'),

    'openai' => [
        'api_key' => $openAiKey,
        'organization' => env('OPENAI_ORGANIZATION'),
        'base_url' => rtrim(env('OPENAI_BASE_URL', 'https://api.openai.com/v1'), '/'),
        'timeout' => (int) env('OPENAI_REQUEST_TIMEOUT', 25),
    ],

    // USD per 1M tokens, keyed by the EXACT model id (read with array access: dotted ids break dot-notation lookups).
    // Source: https://developers.openai.com/api/docs/pricing (Standard, short context; checked 19 Dec 2026).
    'prices' => [
        'gpt-6.1-terra' => ['input' => 1.00, 'cached_input' => 0.05, 'output' => 5.00],
        'gpt-6-luna' => ['input' => 0.10, 'cached_input' => 0.01, 'output' => 0.50],
    ],

    // ---- voice (ElevenLabs) ----
    'elevenlabs' => [
        'api_key' => $elevenKey,
        'base_url' => rtrim(env('ELEVENLABS_BASE_URL', 'https://api.elevenlabs.io/v1'), '/'),
        // Flash v2.5: cheapest + fastest ElevenLabs TTS model (old FlovaChat used eleven_turbo_v2)
        'model' => env('ELEVENLABS_MODEL', 'eleven_flash_v2_5'),
        'output_format' => env('ELEVENLABS_OUTPUT_FORMAT', 'mp3_44100_64'),
        'timeout' => (int) env('ELEVENLABS_TIMEOUT', 25),
    ],
    // USD per character, keyed by exact model id. Source: https://elevenlabs.io/pricing/api (Flash/Turbo $0.04 per
    // 1K characters, Multilingual v2 / v3 $0.08; same on every plan; checked 19 Dec 2026 via the pricing page summary).
    'tts_prices' => [
        'eleven_flash_v2_5' => 0.00004,
        'eleven_flash_v2' => 0.00004,
        'eleven_turbo_v2_5' => 0.00004,
        'eleven_turbo_v2' => 0.00004,
        'eleven_multilingual_v2' => 0.00008,
        'eleven_v3' => 0.00008,
    ],

    // Voices the owner editor offers + the TTS allowlist (no live API call per page view): ElevenLabs "Infinity" voices
    // (long availability promise). The 19 "Default" voices retire on 31 Dec 2026 -> their official replacements (Callum's,
    // fs2OqxduwXgp9foh2xjK, is 404 on our key -> Craig), older premades + dead old-account voices -> matched by style.
    // All 48 answered TTS 200 from the gateway box on 2026-12-19 (resources/flovachat/voice-map.json, Luca verified).
    'voices' => [
        '6WwXjDDEMyNmFG95zycZ' => 'Eldrin · crisp British baritone',
        'gOupLcAkjEnguROwi4oS' => 'Darian · warm storyteller',
        '8dEUmyPMdDdK91vboYih' => 'Sawyer · midnight storyteller',
        '22N9cF8z0o7y23njdyaY' => 'Florence · atmospheric storyteller',
        'OZ0L6eISlOejga3XjDFt' => 'Talia · warm, soft',
        'WQP7cQUF5aAS6Axh5yaa' => 'Elara · crisp narrator',
        'jSuBIjxMKhqIfb0wCK1F' => 'Baxter · dry, calm Aussie',
        'J6QyEgpWnUhfFeU38ghG' => 'Craig · raspy, captivating',
        'dvbL7qkNGZY1IqPGZAjM' => 'Elowen · upbeat narrator',
        '10NkTYmU7tSz3Kkl3Lex' => 'Kaelen · amateur warrior',
        'ktkP7Nsj67dw2zcplQYt' => 'Lawrence · bright, informative',
        'BFd5oBc2DDna33pSi4Gf' => 'Alicia · polished anchor',
        'QtY3JBOUKEB5xzrRfOKc' => 'Maisie · friendly neighbour',
        '7QN34D2r3hCNwbOYIeK0' => 'Warren · effortless, cool',
        'g7LVvkPWALzPxOQbF6OE' => 'Jade · upbeat, natural',
        'l7kNoIfnJKPg7779LI2t' => 'Eddie · natural, helpful',
        'AaOhDHYJ1XLZk74lXhdE' => 'Caleb · trusted guide',
        'fnYMz3F5gMEDGMWcH1ex' => 'Finley · articulate anchor',
        'FrS6cKLB1wg4WYgPa9GW' => 'Wyatt · seasoned mentor',
        '80xg4eYwGZ1sSLTuoJW2' => 'Isla · calm, young',
        'm8AHWg36LJTQWKmfeGVv' => 'Sloane · bold, polished',
        'imUL0PI6vneM0Ei5YNAz' => 'Kira · bright, supportive',
        'jg80CzGPSxCeNz7dJVDZ' => 'Tom · balanced, gentle',
        '6psAnGNeDguzLyTxKYvI' => 'Tim · solid, enthusiastic',
        'gs0tAILXbY5DNrJrsM6F' => 'Jeff · classy, strong',
        'eGSd0uV8dNQnZuEEX9lu' => 'Adam · dominant, firm',
        'cymHWdiF8WjUCg6vvFxx' => 'Vane · rugged, gravelly',
        'wNrcUqZN35sbTl2vAQU2' => 'Callum · conversational, warm',
        'jhBzyKbsdeM6F66SZCaK' => 'Sterling · steady, resonant',
        'XA2bIQ92TabjGbpO2xRr' => 'Jerry · calm narrator',
        'gUU37agQvEpxeWrZUIMk' => 'Alaric · intense, theatrical',
        'MdeqL1TMyZWz86QOELK8' => 'Arthur · distinguished, steady',
        'aUh2Y1PwveGIMtMehG38' => 'Barb · proper, natural',
        'oVXQ3H21hRI9OtM4YH5K' => 'Freya · Swedish',
        'lripbtloD4ja6bwAMrej' => 'Maya · smooth, calm',
        'kF8twSM38uBXVCgMToG0' => 'Geoffrey · classic British',
        'sUzXYdokj3o9QQ91yPRF' => 'Brooks · bright, affable',
        'gcdNeREzHPJpCf9wnB0l' => 'Elias · calm, wise',
        'iKojuowynDxcQKMFfdNK' => 'Nora · warm, clear',
        'Ng8oJ3Hj1kURqJwllJll' => 'Elise · excited',
        'MKHH3pSZhHPPzypDhMoU' => 'Mathis · French',
        'JGzTGubAVbbgG0SsLIlg' => 'Riley · shrill, optimistic',
        'hHJeN9sMjsoS5lyD1gZP' => 'Julian · patient, confident',
        '56AoDkrOh6qfVPDXZ7Pt' => 'Cassidy · crisp, direct',
        'UPh4KsZtOX5QeK2POdYy' => 'Elara · warm intellectual',
        'kWjdIkuzqBCnHbyAOYlF' => 'Dylan · brash New York',
        '1SaGpH4wLZDmppsPYVpx' => 'Sebastian · bold, gravitas',
        'Z750C5Od5qXCE2K3aYgR' => 'Toby · bright, earnest',
    ],
    'default_voice' => env('FLOVACHAT_DEFAULT_VOICE', '6WwXjDDEMyNmFG95zycZ'),
    // Every voice id ever saved on a persona -> its replacement (groups default / legacy / dead of voice-map.json).
    // Used at TTS time as the safety net (unknown id -> default voice) and by `php artisan flovachat:replace-voices`,
    // which rewrites gpt_assistants.voice_id once per environment.
    'voice_map_file' => resource_path('flovachat/voice-map.json'),
    'legacy_voices' => (function () {
        $f = resource_path('flovachat/voice-map.json');
        $d = is_file($f) ? (array) json_decode((string) file_get_contents($f), true) : [];
        $out = [];
        foreach (['default', 'legacy', 'dead'] as $group) {
            foreach ((array) ($d[$group] ?? []) as $from => $row) {
                $out[$from] = is_array($row) ? (string) $row[0] : (string) $row;
            }
        }

        return $out;
    })(),
    // max characters sent to TTS per reply (replies are ~3 sentences; this bounds the cost of one play)
    'tts_max_chars' => (int) env('FLOVACHAT_TTS_MAX_CHARS', 600),

    // ---- spend guards ----
    'max_input_chars' => (int) env('FLOVACHAT_MAX_INPUT', 500),
    'daily_messages' => (int) env('FLOVACHAT_DAILY_MSGS', 30),
    // when chatting with your own Flovatar that has FlovaChat unlocked on chain
    'daily_messages_unlocked' => (int) env('FLOVACHAT_DAILY_MSGS_UNLOCKED', 100),
    'daily_messages_per_ip' => (int) env('FLOVACHAT_DAILY_IP', 60),
    'daily_tts' => (int) env('FLOVACHAT_DAILY_TTS', 15),
    'daily_tts_unlocked' => (int) env('FLOVACHAT_DAILY_TTS_UNLOCKED', 50),
    // global: chat "rests" (clean message, no provider calls) once the month's metered spend reaches it
    'monthly_usd_ceiling' => (float) env('FLOVACHAT_MONTHLY_USD_CEILING', 50),
    // manual pause switch (ops)
    'paused' => (bool) env('FLOVACHAT_PAUSED', false),

    // ---- persona ----
    'description_max' => 140,
    'instruction_max' => (int) env('FLOVACHAT_PERSONA_MAX', 5000),
    'lore_file' => resource_path('flovachat/lore.md'),
    // mouth templates (by NAME: template ids differ between networks) swapped while the voice plays
    'mouths' => array_values(array_filter(array_map('trim', explode(',', env('FLOVACHAT_MOUTHS', 'Open,Kiss,Pucker,Fangs Open,Smile,Full Smile,Fangs Smile'))))),
    // showroom size
    'showroom_limit' => 200,
];
