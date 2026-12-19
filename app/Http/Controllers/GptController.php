<?php

namespace App\Http\Controllers;

use App\Models\Flovatar;
use App\Models\GptAssistant;
use App\Models\GptMessage;
use App\Models\GptThread;
use App\Services\FlovaChat\Avatar;
use App\Services\FlovaChat\ChainBio;
use App\Services\FlovaChat\FlovaChat;
use App\Services\FlovaChat\Persona;
use App\Services\FlovaChat\Refusal;
use App\Services\FlovaChat\Testers;
use App\Services\FlovaChat\Voices;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

/**
 * FlovaChat (CHAT_ENABLED). Pages are public and side-effect free (no persona/thread is created on a view); every
 * endpoint that can cost money needs the verified wallet session (auth), passes the spend guards in
 * App\Services\FlovaChat\FlovaChat and is throttled (routes/web.php). Persona edits need on-chain ownership + the
 * Đ5,000 unlock (bio.chat == "true"), checked on chain (08e2a2a).
 */
class GptController extends AuthController
{
    public function __construct(private FlovaChat $chat)
    {
    }

    public function index()
    {
        $max = (int) config('flovachat.description_max') + 10;
        if (config('flovachat.access') === 'unlocked') {
            // only Flovatars that can actually talk: FlovaChat unlocked (this site's DB copy of bio.chat, kept in line by
            // the indexer and by POST /chat/refresh right after an unlock), greeting if the owner wrote one
            $flovatars = Flovatar::where('flow_metadata->bio->chat', 'true')->orderByDesc('updated_at')
                ->limit((int) config('flovachat.showroom_limit'))->get(['flow_id', 'name']);
            $greetings = GptAssistant::whereIn('flow_id', $flovatars->pluck('flow_id'))->pluck('description', 'flow_id');
            $cards = $flovatars->shuffle()->map(fn ($f) => [
                'flow_id' => (int) $f->flow_id,
                'name' => (string) $f->name,
                'description' => Persona::clean((string) ($greetings[$f->flow_id] ?? ''), $max) ?: 'Say hi! I have stories to tell.',
            ])->values();
        } else {
            $assistants = GptAssistant::whereNotNull('description')->where('description', '!=', '')
                ->orderBy('updated_at', 'desc')->limit((int) config('flovachat.showroom_limit'))
                ->get(['id', 'flow_id', 'description']);
            $names = Flovatar::whereIn('flow_id', $assistants->pluck('flow_id'))->pluck('name', 'flow_id');
            $cards = $assistants->shuffle()->map(fn ($a) => [
                'flow_id' => (int) $a->flow_id,
                'name' => (string) ($names[$a->flow_id] ?? ''),
                'description' => Persona::clean((string) $a->description, $max),
            ])->filter(fn ($c) => isset($names[$c['flow_id']]))->values();
        }

        return view('chat.index', ['cards' => $cards, 'unlockedOnly' => config('flovachat.access') === 'unlocked', 'testers' => ['gated' => Testers::gated(), 'tester' => Testers::gated() && Testers::isTester(request())]]);
    }

    public function show($id)
    {
        $flovatar = FlovaChat::findFlovatar($id);
        abort_unless($flovatar, 404);
        $persona = FlovaChat::personaFor($flovatar);

        return view('chat.show', [
            'flovatar' => $flovatar,
            'chat' => [
                'flowId' => (int) $flovatar->flow_id,
                'name' => Persona::displayName($flovatar),
                'owner' => strtolower((string) $flovatar->flow_address),
                // chain read (short cache; POST /chat/refresh busts it after an unlock), DB copy only as the fallback
                'unlocked' => app(ChainBio::class)->unlocked($flovatar),
                'chatAllowed' => FlovaChat::chatAllowed($flovatar),
                'unlockedOnly' => config('flovachat.access') === 'unlocked',
                // private testing: the same for every visitor (cache-safe); whether THIS browser is a tester comes
                // from /chat/history
                'testersOnly' => Testers::gated(),
                'description' => (string) ($persona?->description ?? ''),
                'voiceId' => Voices::resolve($persona?->voice_id),
                'voices' => Voices::forEditor(),
                'maxInput' => (int) config('flovachat.max_input_chars'),
                'descriptionMax' => (int) config('flovachat.description_max'),
                'instructionMax' => (int) config('flovachat.instruction_max'),
                'avatar' => Avatar::layers($flovatar),
                'image' => '/api/image/'.$flovatar->flow_id,
            ],
        ]);
    }

    /** The caller's own conversation with this Flovatar (empty for anonymous visitors). */
    public function history(Request $request)
    {
        $request->validate(['flow_id' => 'required|integer|min:0']);
        $address = $this->authenticatedFlowAddress();
        $flovatar = Flovatar::where('flow_id', (int) $request->input('flow_id'))->first();
        if (! $flovatar) {
            return response()->json(['error' => 'not_found', 'message' => 'Flovatar not found.'], 404);
        }
        $gate = ['access' => Testers::gated() ? 'testers' : 'public', 'tester' => Testers::gated() && Testers::isTester($request)];
        $unlocked = app(ChainBio::class)->unlocked($flovatar, $address);
        $gate += ['unlocked' => $unlocked, 'chatAllowed' => config('flovachat.access') !== 'unlocked' || $unlocked];
        if (! $address) {
            return ['authenticated' => false, 'messages' => []] + $gate;
        }
        $persona = FlovaChat::personaFor($flovatar);
        $thread = $persona ? GptThread::where('gpt_assistant_id', $persona->id)->where('flow_address', $address)->first() : null;
        $messages = $thread ? GptMessage::where('gpt_thread_id', $thread->id)->orderByDesc('id')->limit(40)->get()->reverse()->values() : collect();
        $limit = $this->chat->dailyMessageLimit($flovatar, $address);

        return [
            'authenticated' => true,
            'address' => $address,
            'messages' => $messages->map(fn ($m) => self::messageJson($m))->all(),
            'remaining' => max(0, $limit - \App\Services\FlovaChat\Spend::messagesToday($address)),
            'resting' => \App\Services\FlovaChat\Spend::restingReason() !== null,
        ] + $gate;
    }

    /**
     * Private testing (FLOVACHAT_ACCESS=testers): /chat/tester/{secret} sets the long-lived tester cookie in this browser
     * (survives wallet switches) and goes to the showroom. Wrong secret or not in testers mode: a plain 404.
     */
    public function tester(Request $request, string $secret)
    {
        abort_unless(Testers::gated() && Testers::secretMatches($secret), 404);

        return redirect('/chat?tester=1')
            ->withCookie(cookie((string) config('flovachat.tester_cookie'), Testers::cookieValue(), 60 * 24 * (int) config('flovachat.tester_days'),
                '/', null, $request->isSecure(), true, false, 'lax'))
            ->header('Cache-Control', 'private, no-store')
            ->header('Referrer-Policy', 'no-referrer');
    }

    public function sendMessage(Request $request)
    {
        $address = $this->authenticatedFlowAddress();
        if (! $address) {
            return response()->json(['error' => 'login_required', 'message' => 'Connect and verify your wallet to chat.'], 401);
        }
        $request->validate([
            'flow_id' => 'required|integer|min:0',
            'message' => 'required|string|max:'.((int) config('flovachat.max_input_chars') * 4),
        ]);
        $flovatar = Flovatar::where('flow_id', (int) $request->input('flow_id'))->first();
        if (! $flovatar) {
            return response()->json(['error' => 'not_found', 'message' => 'Flovatar not found.'], 404);
        }

        if (! Testers::allows($request)) {
            return Testers::refusal()->toResponse();  // private testing: nothing reaches a provider
        }
        try {
            $turn = $this->chat->send($flovatar, $address, (string) $request->input('message'), $request->ip());
        } catch (Refusal $r) {
            return $r->toResponse();
        }

        return [
            'user' => self::messageJson($turn['user']),
            'reply' => self::messageJson($turn['reply']),
            'remaining' => $turn['remaining'],
        ];
    }

    public function tts(Request $request)
    {
        $address = $this->authenticatedFlowAddress();
        if (! $address) {
            return response()->json(['error' => 'login_required', 'message' => 'Connect and verify your wallet to listen.'], 401);
        }
        if (! Testers::allows($request)) {
            return Testers::refusal()->toResponse();
        }
        $request->validate(['message_id' => 'required|integer|min:1']);
        $message = GptMessage::where('id', (int) $request->input('message_id'))->where('role', 'assistant')->where('flow_address', $address)->first();
        if (! $message) {
            return response()->json(['error' => 'not_found', 'message' => 'Message not found.'], 404);
        }
        $persona = GptAssistant::find($message->gpt_assistant_id);
        $flovatar = $persona ? Flovatar::where('flow_id', $persona->flow_id)->first() : null;
        if (! $flovatar) {
            return response()->json(['error' => 'not_found', 'message' => 'Flovatar not found.'], 404);
        }

        try {
            $out = $this->chat->speak($message, $flovatar, $persona, $address);
        } catch (Refusal $r) {
            return $r->toResponse();
        }

        return response($out['audio'], 200, ['Content-Type' => $out['mime'], 'Cache-Control' => 'private, no-store']);
    }

    /**
     * Persona fields for the owner's editor and the unlock popup on the Flovatar page (prefill BEFORE the unlock, e.g.
     * the 752 legacy personas). The instructions are private: only the current on-chain owner gets them.
     */
    public function persona(Request $request)
    {
        [$flovatar, $error] = $this->ownerFlovatar($request, false);
        if ($error) {
            return $error;
        }
        $persona = FlovaChat::personaFor($flovatar);

        return [
            'description' => (string) ($persona?->description ?? ''),
            'user_instruction' => (string) ($persona?->user_instruction ?? ''),
            'voice_id' => Voices::resolve($persona?->voice_id),
            'existing' => (bool) $persona,
        ];
    }

    /**
     * Re-read one Flovatar ON CHAIN right now (after a sealed unlock, or when a page wants the truth): busts the short
     * cache and brings THIS site's DB row in line (owner, bio.chat) synchronously, so nothing waits for an indexer or a
     * queue worker (staging has neither). Public (it only writes chain truth), throttled.
     */
    public function refresh(Request $request)
    {
        $request->validate(['flow_id' => 'required|integer|min:0']);
        $flovatar = Flovatar::where('flow_id', (int) $request->input('flow_id'))->first();
        if (! $flovatar) {
            return response()->json(['error' => 'not_found', 'message' => 'Flovatar not found.'], 404);
        }
        $state = app(ChainBio::class)->refresh($flovatar, $this->authenticatedFlowAddress());

        return response()->json([
            'found' => $state !== null,
            'owner' => $state['owner'] ?? null,
            'unlocked' => $state !== null ? $state['unlocked'] : ChainBio::indexedUnlocked($flovatar),
        ])->header('Cache-Control', 'private, no-store');
    }

    public function update(Request $request)
    {
        $request->validate([
            'flow_id' => 'required|integer|min:0',
            'description' => 'nullable|string|max:'.(int) config('flovachat.description_max'),
            'user_instruction' => 'nullable|string|max:'.(int) config('flovachat.instruction_max'),
            'voice_id' => 'required|string|max:64',
        ]);
        if (! Voices::allowed($request->input('voice_id'))) {
            return response()->json(['error' => 'bad_voice', 'message' => 'Pick one of the listed voices.'], 422);
        }
        [$flovatar, $error] = $this->ownerFlovatar($request);
        if ($error) {
            return $error;
        }

        $persona = FlovaChat::ensurePersona($flovatar);
        $persona->update([
            'description' => Persona::clean((string) $request->input('description', ''), (int) config('flovachat.description_max')),
            'user_instruction' => Persona::clean((string) $request->input('user_instruction', ''), (int) config('flovachat.instruction_max')),
            'voice_id' => (string) $request->input('voice_id'),
        ]);

        return ['ok' => true, 'description' => $persona->description, 'voice_id' => $persona->voice_id];
    }

    /** Short sample of a listed voice for the editor; generated once per voice + model, then served from disk. */
    public function voicePreview(Request $request)
    {
        if (! $this->authenticatedFlowAddress()) {
            return response()->json(['error' => 'login_required', 'message' => 'Connect and verify your wallet.'], 401);
        }
        if (! Testers::allows($request)) {
            return Testers::refusal()->toResponse();
        }
        $voice = (string) $request->input('voice_id');
        if (! Voices::allowed($voice)) {
            return response()->json(['error' => 'bad_voice', 'message' => 'Unknown voice.'], 422);
        }
        $tts = $this->chat->ttsProvider();
        $disk = Storage::disk(FlovaChat::TTS_DISK);
        $base = 'flovachat/voices/'.$tts->name().'-'.preg_replace('/[^a-z0-9_]/i', '', (string) config('flovachat.elevenlabs.model')).'-'.$voice;
        foreach (['mp3' => 'audio/mpeg', 'wav' => 'audio/wav'] as $ext => $mime) {
            if ($disk->exists("$base.$ext")) {
                return response($disk->get("$base.$ext"), 200, ['Content-Type' => $mime, 'Cache-Control' => 'private, max-age=86400']);
            }
        }
        try {
            FlovaChat::assertAwake();
            $out = $tts->speak('Greetings from planet Flova! This is how I sound.', $voice);
        } catch (Refusal $r) {
            return $r->toResponse();
        } catch (\App\Services\FlovaChat\ProviderException $e) {
            return response()->json(['error' => 'provider_error', 'message' => 'The voice module crackled. Please try again.'], 502);
        }
        $disk->put("$base.{$out['ext']}", $out['audio']);

        return response($out['audio'], 200, ['Content-Type' => $out['mime'], 'Cache-Control' => 'private, max-age=86400']);
    }

    /**
     * Current on-chain owner (fresh chain read). $requireUnlock: also FlovaChat unlocked on chain (persona edits); the
     * edit path re-reads through ChainBio::refresh(), which also brings this site's DB row in line.
     *
     * @return array{0:?Flovatar,1:?\Illuminate\Http\JsonResponse}
     */
    private function ownerFlovatar(Request $request, bool $requireUnlock = true): array
    {
        $address = $this->authenticatedFlowAddress();
        if (! $address) {
            return [null, response()->json(['error' => 'login_required', 'message' => 'Connect and verify your wallet.'], 401)];
        }
        $flowId = (int) $request->input('flow_id');
        $flovatar = Flovatar::where('flow_id', $flowId)->first();
        if (! $flovatar) {
            return [null, response()->json(['error' => 'not_found', 'message' => 'Flovatar not found.'], 404)];
        }
        // Only the current on-chain owner, with FlovaChat unlocked on chain (Đ5,000), may edit the persona.
        if ($requireUnlock) {
            $state = app(ChainBio::class)->refresh($flovatar, $address);
            $ok = $state !== null && $state['owner'] === strtolower($address) && $state['unlocked'];
        } else {
            $ok = app(ChainBio::class)->owns($address, $flowId);
        }
        if (! $ok) {
            return [null, response()->json(['error' => 'forbidden', 'message' => $requireUnlock
                ? 'Only the owner can edit this Flovatar, after unlocking FlovaChat.' : 'Only the owner can do this.'], 403)];
        }

        return [$flovatar, null];
    }

    private static function messageJson(GptMessage $m): array
    {
        return ['id' => $m->id, 'role' => $m->role, 'content' => $m->content, 'audio' => (bool) $m->tts_path];
    }
}
