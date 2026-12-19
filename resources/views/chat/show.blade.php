<x-guest-layout>
<x-slot name="title">FlovaChat · {{ $chat['name'] }}</x-slot>
<x-slot name="description">Talk with {{ $chat['name'] }} on FlovaChat.{{ $chat['description'] !== '' ? ' '.$chat['description'] : '' }}</x-slot>
@push('og')
    <meta property="og:title" content="FlovaChat · {{ $chat['name'] }}" />
    <meta property="og:description" content="Talk with {{ $chat['name'] }} about anything!{{ $chat['description'] !== '' ? ' '.$chat['description'] : '' }}" />
    <meta property="og:url" content="{{ url('/chat/'.$chat['flowId']) }}" />
    <meta property="og:site_name" content="Flovatar" />
    <meta property="og:image" content="{{ url('/api/image/r/flovatar/'.$chat['flowId'].'/og.jpg') }}" />
    <meta name="twitter:card" content="summary_large_image" />
@endpush
@php($fcAvatar = $chat['avatar'])
@php($fcCfg = array_merge($chat, ['avatar' => $fcAvatar ? ['mouth' => $fcAvatar['mouth'], 'mouths' => $fcAvatar['mouths'], 'before' => '', 'after' => ''] : null]))
<script>window.__flovachat = @json($fcCfg);</script>
<section class="fc fc-chat" x-data="flovaChat(window.__flovachat)" data-flovachat="chat" @keydown.escape.window="showEditor = false">
    <div class="container">
        <p class="fc-eyebrow"><a href="/chat" style="color: inherit">FlovaChat</a></p>
        <div class="fc-layout">
            <div>
                <div class="fc-device">
                    <div class="fc-ctl l"><img src="/images/controls-left.svg" alt=""></div>
                    <div class="fc-screen" x-bind:class="playingId !== null ? 'talking' : ''" data-flovachat="avatar">
@if($fcAvatar)
@if($fcAvatar['background'] !== '')
                        <div class="fc-bg">{!! config('flovatar.svgOpen').$fcAvatar['background'].config('flovatar.svgClose') !!}</div>
@endif
                        <div>{!! config('flovatar.svgOpen').$fcAvatar['before'].config('flovatar.svgClose') !!}</div>
                        <div x-html="avatarHtml()">{!! config('flovatar.svgOpen').$fcAvatar['mouth'].config('flovatar.svgClose') !!}</div>
                        <div>{!! config('flovatar.svgOpen').$fcAvatar['after'].config('flovatar.svgClose') !!}</div>
@else
                        <img src="{{ $chat['image'] }}" alt="{{ $chat['name'] }}">
@endif
                        <button type="button" class="fc-gear" x-show="isOwner()" x-cloak @click.prevent="openEditor()" title="Edit persona and voice" aria-label="Edit persona and voice" data-flovachat="edit">
                            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        </button>
                    </div>
                    <div class="fc-ctl r"><img src="/images/controls-right.svg" alt=""></div>
                </div>
                <div class="fc-id">
                    <h1>{{ $chat['name'] }}</h1>
                    <p class="fc-desc" x-text="cfg.description || 'Say hi! I crash-landed on Earth in 2021 and I have stories to tell.'">{{ $chat['description'] !== '' ? $chat['description'] : 'Say hi! I crash-landed on Earth in 2021 and I have stories to tell.' }}</p>
                    <div class="fc-actions">
                        <a class="fc-btn ghost small" href="/flovatars/{{ $chat['flowId'] }}">Flovatar page</a>
                        <a class="fc-btn small" x-show="isOwner() && !unlocked" x-cloak x-bind:href="unlockUrl()" data-flovachat="unlock-open">Unlock FlovaChat · Đ5,000</a>
                        <button type="button" class="fc-btn small" x-show="canEdit()" x-cloak @click.prevent="openEditor()">Edit persona &amp; voice</button>
                    </div>
                </div>
            </div>

            <div class="fc-panel">
                <div class="fc-list" x-ref="list" data-flovachat="messages">
                    <template x-for="m in messages" :key="m.id">
                        <div class="fc-msg" x-bind:class="m.role" x-bind:data-role="m.role">
                            <span x-text="m.content"></span>
                            <template x-if="m.role === 'assistant' && typeof m.id === 'number'">
                                <div>
                                    <button type="button" class="fc-play" @click.prevent="play(m)" x-bind:disabled="loadingAudioId === m.id" data-flovachat="play">
                                        <svg x-show="playingId !== m.id" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>
                                        <svg x-show="playingId === m.id" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 6h4v12H7zM13 6h4v12h-4z"/></svg>
                                        <span x-text="loadingAudioId === m.id ? 'Tuning in…' : (playingId === m.id ? 'Stop' : 'Listen')"></span>
                                    </button>
                                </div>
                            </template>
                        </div>
                    </template>
                    <div class="fc-typing" x-show="sending" x-cloak aria-label="Typing"><i></i><i></i><i></i></div>
                    <div class="fc-empty" x-show="messages.length === 0 && !sending && chatAllowed"{!! $chat['chatAllowed'] ? '' : ' x-cloak' !!}>
                        <p x-show="!resting">Say hi to {{ $chat['name'] }}! Ask about Flova, Dust, or where the last porthole took them.</p>
                        <p x-show="resting" x-cloak>FlovaChat is resting for a while. Please come back later!</p>
                    </div>
                    {{-- FLOVACHAT_ACCESS=unlocked and this Flovatar has not unlocked FlovaChat (chain read) --}}
                    <div class="fc-locked" x-show="!chatAllowed"{!! $chat['chatAllowed'] ? ' x-cloak' : '' !!} data-flovachat="locked">
                        <p>{{ $chat['name'] }} can't talk yet: its FlovaChat isn't unlocked.</p>
                        <p x-show="isOwner()" x-cloak data-flovachat="locked-owner">It's yours! Unlock it on its Flovatar page: pick its greeting, character and voice, then burn Đ5,000.</p>
                        <p x-show="!isOwner()">Its owner can unlock it for Đ5,000. Meanwhile, plenty of Flovatars are ready to chat.</p>
                        <div class="fc-actions">
                            <a class="fc-btn" x-show="isOwner()" x-cloak x-bind:href="unlockUrl()" data-flovachat="locked-unlock">Unlock chat</a>
                            <a class="fc-btn" x-show="!isOwner()" href="/chat" data-flovachat="locked-showroom">Flovatars that can talk</a>
                            <a class="fc-btn ghost" href="/flovatars/{{ $chat['flowId'] }}">Flovatar page</a>
                        </div>
                    </div>
                </div>

                <p class="fc-note warn" x-show="privateTesting && !error" x-cloak data-flovachat="private-testing">FlovaChat is in private testing right now. It opens for everyone soon!</p>
                <p class="fc-note err" x-show="error" x-cloak x-text="error" data-flovachat="error"></p>
                <div class="fc-note" x-show="chatAllowed && (needsLogin || (!authed && loaded))" x-cloak data-flovachat="login">
                    <span x-text="wallet ? 'Your wallet is connected. Verify it once with a free signature (no transaction) to chat.' : 'Connect your wallet to chat. Anyone with a Flow wallet can talk with any Flovatar.'"></span>
                    <button type="button" class="fc-btn small" style="margin-left: 8px" @click.prevent="verifyWallet()" x-bind:disabled="verifying" data-flovachat="verify"
                            x-text="verifying ? 'Check your wallet…' : (wallet ? 'Verify wallet (free signature)' : 'Connect wallet')"></button>
                </div>
                <form class="fc-form" @submit.prevent="send()" x-show="chatAllowed"{!! $chat['chatAllowed'] ? '' : ' x-cloak' !!}>
                    <input class="fc-input" type="text" x-model="message" x-bind:maxlength="cfg.maxInput" x-bind:disabled="lockedOut" placeholder="Type a message…" aria-label="Message" autocomplete="off" data-flovachat="input">
                    <button type="submit" class="fc-btn" x-bind:disabled="sending || lockedOut || !message.trim()" data-flovachat="send">Send</button>
                </form>
                <div class="fc-meta">
                    <span x-show="remaining !== null" x-cloak x-text="remaining + ' messages left today'"></span>
                    <span>Replies are made up by your Flovatar: fun, not facts.</span>
                </div>
            </div>
        </div>
    </div>

    {{-- owner: persona editor (needs the unlock; server re-checks ownership + bio.chat on chain) --}}
    <div class="fc-modal" x-show="showEditor" x-cloak @click.self="showEditor = false" role="dialog" aria-modal="true" data-flovachat="editor">
        <div class="fc-dialog">
            <h2>Edit {{ $chat['name'] }}</h2>
            <div class="fc-note warn" x-show="draft" x-cloak data-flovachat="editor-draft">
                You have settings from the unlock that were not saved yet.
                <button type="button" class="fc-btn small" style="margin-left: 6px" @click.prevent="useDraft()">Use them</button>
                <button type="button" class="fc-btn ghost small" @click.prevent="forgetDraft()">Discard</button>
            </div>
            <label for="fc-desc">Greeting <small>(public, shown on the chat page)</small></label>
            <textarea id="fc-desc" rows="2" x-model="form.description" x-bind:maxlength="cfg.descriptionMax" x-bind:disabled="editorBusy"></textarea>
            <div class="fc-count" x-text="(form.description || '').length + ' / ' + cfg.descriptionMax"></div>
            <label for="fc-notes">Character notes <small>(private: personality, backstory, how it talks)</small></label>
            <textarea id="fc-notes" rows="6" x-model="form.user_instruction" x-bind:maxlength="cfg.instructionMax" x-bind:disabled="editorBusy"></textarea>
            <div class="fc-count" x-text="(form.user_instruction || '').length + ' / ' + cfg.instructionMax"></div>
            <label for="fc-voice">Voice</label>
            <div class="fc-row">
                <select id="fc-voice" x-model="form.voice_id" x-bind:disabled="editorBusy" data-flovachat="voice">
                    <template x-for="v in cfg.voices" :key="v.id"><option x-bind:value="v.id" x-text="v.name" x-bind:selected="v.id === form.voice_id"></option></template>
                </select>
                <button type="button" class="fc-btn ghost small" @click.prevent="previewVoice()">Preview</button>
            </div>
            <p class="fc-note err" x-show="editorError" x-text="editorError"></p>
            <p class="fc-note" x-show="editorSaved">Saved!</p>
            <div class="fc-dialog-actions">
                <button type="button" class="fc-btn ghost" @click.prevent="showEditor = false">Cancel</button>
                <button type="button" class="fc-btn" @click.prevent="saveEditor()" x-bind:disabled="editorBusy" data-flovachat="save">Save</button>
            </div>
        </div>
    </div>
</section>
</x-guest-layout>
