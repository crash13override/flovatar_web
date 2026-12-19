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

    // openai | stub. Default: openai when OPENAI_API_KEY is set, else stub.
    'provider' => env('FLOVACHAT_PROVIDER', $openAiKey ? 'openai' : 'stub'),
    // elevenlabs | stub. Default: elevenlabs when an ElevenLabs key is set AND the chat provider is not stub.
    'tts_provider' => env('FLOVACHAT_TTS_PROVIDER', ($elevenKey && env('FLOVACHAT_PROVIDER', $openAiKey ? 'openai' : 'stub') !== 'stub') ? 'elevenlabs' : 'stub'),

    // open = anyone logged in can chat with any Flovatar (original design); unlocked = only Flovatars whose owner
    // unlocked FlovaChat on chain (bio.chat == "true", Đ5,000) can be chatted with.
    'access' => env('FLOVACHAT_ACCESS', 'open'),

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

    // Voices the owner editor offers (no live API call per page view). ElevenLabs retires its "Default" voices on
    // 31 Dec 2026; these are the suggested "Infinity" replacements (ElevenLabs help centre, "What are Default voices?").
    'voices' => [
        '6WwXjDDEMyNmFG95zycZ' => 'Eldrin · crisp British baritone',
        'gOupLcAkjEnguROwi4oS' => 'Darian · warm storyteller',
        '8dEUmyPMdDdK91vboYih' => 'Sawyer · midnight storyteller',
        '22N9cF8z0o7y23njdyaY' => 'Florence · atmospheric storyteller',
        'OZ0L6eISlOejga3XjDFt' => 'Talia · warm, soft',
        'WQP7cQUF5aAS6Axh5yaa' => 'Elara · crisp narrator',
        'jSuBIjxMKhqIfb0wCK1F' => 'Baxter · dry, calm Aussie',
        'fs2OqxduwXgp9foh2xjK' => 'Callum · husky trickster',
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
    ],
    'default_voice' => env('FLOVACHAT_DEFAULT_VOICE', '6WwXjDDEMyNmFG95zycZ'),
    // Old Default voice ids saved on personas (588 of 752 use George) -> their replacement
    'legacy_voices' => [
        'JBFqnCBsd6RMkjVDRZzb' => '6WwXjDDEMyNmFG95zycZ', // George -> Eldrin
        'CwhRBWXzGAHq8TQ4Fs17' => 'gOupLcAkjEnguROwi4oS', // Roger -> Darian
        'EXAVITQu4vr4xnSDxMaL' => 'OZ0L6eISlOejga3XjDFt', // Sarah -> Talia
        'FGY2WhTYpPnrIDTdsKH5' => 'WQP7cQUF5aAS6Axh5yaa', // Laura -> Elara
        'IKne3meq5aSn9XLyUdCD' => 'jSuBIjxMKhqIfb0wCK1F', // Charlie -> Baxter
        'N2lVS1w4EtoT3dr4eOWO' => 'fs2OqxduwXgp9foh2xjK', // Callum -> Callum (Infinity)
        'SAz9YHcvj6GT2YYXdXww' => 'dvbL7qkNGZY1IqPGZAjM', // River -> Elowen
        'SOYHLrjzK2X1ezoPC6cr' => '10NkTYmU7tSz3Kkl3Lex', // Harry -> Kaelen
        'TX3LPaxmHKxFdv7VOQHJ' => 'ktkP7Nsj67dw2zcplQYt', // Liam -> Lawrence
        'Xb7hH8MSUJpSbSDYk0k2' => 'BFd5oBc2DDna33pSi4Gf', // Alice -> Alicia
        'XrExE9yKIg1WjnnlVkGX' => 'QtY3JBOUKEB5xzrRfOKc', // Matilda -> Maisie
        'bIHbv24MWmeRgasZH58o' => '7QN34D2r3hCNwbOYIeK0', // Will -> Warren
        'cgSgspJ2msm6clMCkdW9' => 'g7LVvkPWALzPxOQbF6OE', // Jessica -> Jade
        'cjVigY5qzO86Huf0OWal' => 'l7kNoIfnJKPg7779LI2t', // Eric -> Eddie
        'iP95p4xoKVk53GoZ742B' => 'AaOhDHYJ1XLZk74lXhdE', // Chris -> Caleb
        'nPczCjzI2devNBz1zQrb' => '8dEUmyPMdDdK91vboYih', // Brian -> Sawyer
        'onwK4e9ZLuTAKqWW03F9' => 'fnYMz3F5gMEDGMWcH1ex', // Daniel -> Finley
        'pFZP5JQG7iQjIQuC4Bku' => '22N9cF8z0o7y23njdyaY', // Lily -> Florence
        'pqHfZKP75CvOlQylNhV4' => 'FrS6cKLB1wg4WYgPa9GW', // Bill -> Wyatt
    ],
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
