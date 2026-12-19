<?php

namespace App\Services\FlovaChat;

use App\Models\Flovatar;
use App\Models\GptAssistant;
use App\Models\GptMessage;
use App\Models\GptThread;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

/**
 * FlovaChat core (controller-independent): who may chat, the spend guards, one chat turn, one voice play.
 * Nothing that costs money runs before every guard passed; failed provider calls store nothing.
 */
class FlovaChat
{
    public const TTS_DISK = 'local';

    public function __construct(private ChainBio $chain)
    {
    }

    public static function enabled(): bool
    {
        return (bool) config('flovatar.chatEnabled');
    }

    public function provider(): ChatProvider
    {
        if (config('flovachat.provider') === 'desiglicious') {
            return app(DesigliciousChatProvider::class);
        }
        if (config('flovachat.provider') === 'openai' && config('flovachat.openai.api_key')) {
            return app(OpenAiResponsesProvider::class);
        }

        return app(StubChatProvider::class);
    }

    public function ttsProvider(): TtsProvider
    {
        if (config('flovachat.tts_provider') === 'desiglicious') {
            return app(DesigliciousTts::class);
        }
        if (config('flovachat.tts_provider') === 'elevenlabs' && config('flovachat.elevenlabs.api_key')) {
            return app(ElevenLabsTts::class);
        }

        return app(StubTts::class);
    }

    /**
     * The owner's subscription engine (provider desiglicious) must not serve Flow MAINNET unless
     * FLOVACHAT_SUBSCRIPTION_ON_MAINNET=true (Luca 2026-12-19: on for the staging test only). Blocked = FlovaChat rests
     * on this host (chat + voice through the gateway), nothing is sent.
     */
    public static function subscriptionBlocked(): bool
    {
        $usesGateway = config('flovachat.provider') === 'desiglicious' || config('flovachat.tts_provider') === 'desiglicious';

        return $usesGateway && strtolower((string) config('services.flow.network')) === 'mainnet' && ! config('flovachat.subscription_on_mainnet');
    }

    public static function findFlovatar($idOrName): ?Flovatar
    {
        $idOrName = trim((string) $idOrName);
        if ($idOrName === '') {
            return null;
        }
        if (ctype_digit($idOrName)) {
            $f = Flovatar::where('flow_id', (int) $idOrName)->first();
            if ($f) {
                return $f;
            }
        }

        return Flovatar::where('name', $idOrName)->orderBy('flow_id')->first();
    }

    public static function personaFor(Flovatar $flovatar): ?GptAssistant
    {
        return GptAssistant::where('flow_id', $flovatar->flow_id)->first();
    }

    /** Created lazily on the first message or the first owner edit (never on a page view: crawlers). */
    public static function ensurePersona(Flovatar $flovatar): GptAssistant
    {
        return GptAssistant::firstOrCreate(
            ['flow_id' => $flovatar->flow_id],
            ['gpt_id' => null, 'voice_id' => (string) config('flovachat.default_voice'), 'user_instruction' => '', 'suggestions' => [], 'metadata' => ['created_by' => 'flovachat-'.Persona::VERSION]]
        );
    }

    /** The asking wallet owns this Flovatar AND FlovaChat is unlocked (chain read, short cache; DB copy as fallback). */
    public function isOwnerWithUnlock(Flovatar $flovatar, string $address): bool
    {
        $state = app(ChainBio::class)->cachedState($flovatar, $address);
        if ($state !== null) {
            return $state['owner'] === strtolower($address) && $state['unlocked'];
        }

        return strtolower((string) $flovatar->flow_address) === $address && ChainBio::indexedUnlocked($flovatar);
    }

    public function dailyMessageLimit(Flovatar $flovatar, string $address): int
    {
        return (int) config($this->isOwnerWithUnlock($flovatar, $address) ? 'flovachat.daily_messages_unlocked' : 'flovachat.daily_messages');
    }

    public function dailyTtsLimit(Flovatar $flovatar, string $address): int
    {
        return (int) config($this->isOwnerWithUnlock($flovatar, $address) ? 'flovachat.daily_tts_unlocked' : 'flovachat.daily_tts');
    }

    /**
     * Access mode: 'unlocked' = only Flovatars with FlovaChat unlocked ON CHAIN can be chatted with (ChainBio::unlocked:
     * chain read with a short cache that POST /chat/refresh busts right after an unlock; never only the DB row).
     */
    public static function chatAllowed(Flovatar $flovatar, ?string $address = null): bool
    {
        return config('flovachat.access') !== 'unlocked' || app(ChainBio::class)->unlocked($flovatar, $address);
    }

    public static function assertAwake(): void
    {
        if (Spend::restingReason() !== null) {
            throw new Refusal('resting', 503, 'FlovaChat is resting for a while. Please come back later!');
        }
    }

    /**
     * One chat turn. Returns ['user' => GptMessage, 'reply' => GptMessage, 'remaining' => int].
     * @throws Refusal
     */
    public function send(Flovatar $flovatar, string $address, string $text, ?string $ip): array
    {
        $text = trim(Persona::clean($text, PHP_INT_MAX));
        $max = (int) config('flovachat.max_input_chars');
        if ($text === '') {
            throw new Refusal('empty', 422, 'Type a message first.');
        }
        if (mb_strlen($text) > $max) {
            throw new Refusal('too_long', 422, "Please keep your message under {$max} characters.");
        }
        if (! self::chatAllowed($flovatar, $address)) {
            throw new Refusal('locked', 403, "This Flovatar's FlovaChat isn't unlocked yet. Its owner can unlock it for Đ5,000.");
        }
        self::assertAwake();

        $limit = $this->dailyMessageLimit($flovatar, $address);
        $used = Spend::messagesToday($address);
        if ($used >= $limit) {
            throw new Refusal('daily_limit', 429, "You've reached today's chat limit ({$limit} messages). Come back tomorrow!", ['limit' => $limit]);
        }
        $ipHash = Spend::ipHash($ip);
        $ipLimit = (int) config('flovachat.daily_messages_per_ip');
        if ($ipHash && $ipLimit > 0 && Spend::ipMessagesToday($ipHash) >= $ipLimit) {
            throw new Refusal('ip_limit', 429, "Too many chats from this network today. Come back tomorrow!");
        }

        $lock = Cache::lock('flovachat:send:'.$address, 60);
        if (! $lock->get()) {
            throw new Refusal('busy', 429, 'Your Flovatar is still answering your last message.');
        }

        try {
            $persona = self::ensurePersona($flovatar);
            $thread = GptThread::firstOrCreate(
                ['gpt_assistant_id' => $persona->id, 'flow_address' => $address],
                ['gpt_id' => null, 'metadata' => ['created_by' => 'flovachat-'.Persona::VERSION]]
            );

            $provider = $this->provider();
            // test-mode (stub) turns never reach the real model: it would parrot the sample replies
            $history = GptMessage::where('gpt_thread_id', $thread->id)
                ->when($provider->name() !== 'stub', fn ($q) => $q->where(fn ($w) => $w->whereNull('provider')->orWhere('provider', '!=', 'stub')))
                ->orderByDesc('id')->limit(max(0, (int) config('flovachat.history_messages')))->get()->reverse()
                ->map(fn ($m) => ['role' => $m->role === 'assistant' ? 'assistant' : 'user', 'content' => $m->content])
                ->values()->all();
            // never start the history with an orphan assistant turn
            while ($history && $history[0]['role'] === 'assistant') {
                array_shift($history);
            }
            $input = array_merge($history, [['role' => 'user', 'content' => $text]]);

            $reply = $provider->reply(Persona::instructions($flovatar, $persona), $input, ['name' => Persona::displayName($flovatar), 'address' => $address]);
            // real money only counts toward the ceiling: subscription replies cost no API money (usd 0), their
            // API-list-price equivalent is kept in usd_equiv for the report
            $engine = $reply->provider === 'stub' ? 'stub' : $reply->engine;
            $equiv = $engine === 'stub' ? 0.0 : ($reply->apiEquivalentUsd ?? Spend::usdForTokens($reply->model, $reply->tokensIn, $reply->tokensCached, $reply->tokensOut));
            $usd = $engine === 'api' ? Spend::usdForTokens($reply->model, $reply->tokensIn, $reply->tokensCached, $reply->tokensOut) : 0.0;

            [$userMsg, $replyMsg] = DB::transaction(function () use ($thread, $persona, $address, $text, $ipHash, $reply, $usd, $equiv, $engine) {
                $u = GptMessage::create([
                    'gpt_thread_id' => $thread->id, 'gpt_assistant_id' => $persona->id, 'flow_address' => $address,
                    'role' => 'user', 'content' => $text, 'ip_hash' => $ipHash, 'provider' => $reply->provider,
                ]);
                $r = GptMessage::create([
                    'gpt_thread_id' => $thread->id, 'gpt_assistant_id' => $persona->id, 'flow_address' => $address,
                    'role' => 'assistant', 'content' => Persona::clean($reply->text, 4000), 'provider' => $reply->provider,
                    'model' => $reply->model, 'tokens_in' => $reply->tokensIn, 'tokens_cached' => $reply->tokensCached,
                    'tokens_out' => $reply->tokensOut, 'usd' => $usd, 'engine' => $engine, 'usd_equiv' => round($equiv, 6),
                ]);
                $thread->touch();

                return [$u, $r];
            });
        } catch (ProviderUnavailable $e) {
            throw new Refusal('resting', 503, 'FlovaChat is resting for a while. Please come back later!');
        } catch (ProviderException $e) {
            throw new Refusal('provider_error', 502, 'Your Flovatar lost the signal for a moment. Please try again.');
        } finally {
            $lock->release();
        }

        return ['user' => $userMsg, 'reply' => $replyMsg, 'remaining' => max(0, $limit - $used - 1)];
    }

    /**
     * Voice for one assistant message of the caller's own thread; generated once, then served from the cache file.
     * @return array{audio:string, mime:string}
     * @throws Refusal
     */
    public function speak(GptMessage $message, Flovatar $flovatar, ?GptAssistant $persona, string $address): array
    {
        $disk = Storage::disk(self::TTS_DISK);
        if ($message->tts_path && $disk->exists($message->tts_path)) {
            return ['audio' => $disk->get($message->tts_path), 'mime' => str_ends_with($message->tts_path, '.wav') ? 'audio/wav' : 'audio/mpeg'];
        }

        self::assertAwake();
        $limit = $this->dailyTtsLimit($flovatar, $address);
        if (Spend::ttsToday($address) >= $limit) {
            throw new Refusal('tts_limit', 429, "That's all the voice I have for today ({$limit} plays). Reading works too!", ['limit' => $limit]);
        }

        $text = Persona::clean($message->content, (int) config('flovachat.tts_max_chars'));
        $tts = $this->ttsProvider();
        try {
            $out = $tts->speak($text, Voices::resolve($persona?->voice_id));
        } catch (ProviderUnavailable $e) {
            throw new Refusal('resting', 503, 'FlovaChat is resting for a while. Please come back later!');
        } catch (ProviderException $e) {
            throw new Refusal('provider_error', 502, 'The voice module crackled. Please try again.');
        }

        $path = 'flovachat/tts/'.$message->id.'.'.$out['ext'];
        $disk->put($path, $out['audio']);
        $message->update([
            'tts_path' => $path, 'tts_model' => $out['model'], 'tts_chars' => $out['chars'],
            'tts_usd' => Spend::usdForTts($out['model'], $out['chars']), 'tts_at' => now(),
        ]);

        return ['audio' => $out['audio'], 'mime' => $out['mime']];
    }
}
