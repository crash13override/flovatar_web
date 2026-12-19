{{-- FlovaChat unlock popup (Flovatar page; included inside the flovatarData component, CHAT_ENABLED only).
     Opened by the row's "Unlock chat" button (owner, not unlocked yet) or by #unlock-chat / the reopen after the wallet
     verification. Logic: resources/js/app/chat-unlock.js + chat-core.mjs; server: GptController persona/refresh/update. --}}
@php($fcUnlockCfg = [
    'price' => 5000,
    'voices' => \App\Services\FlovaChat\Voices::forEditor(),
    'defaultVoice' => (string) config('flovachat.default_voice'),
    'descriptionMax' => (int) config('flovachat.description_max'),
    'instructionMax' => (int) config('flovachat.instruction_max'),
])
<script>window.__flovachatUnlock = @json($fcUnlockCfg);</script>
<div x-data="flovaChatUnlock(window.__flovachatUnlock)"
     x-effect="maybeAutoOpen(flovatar && isFlovatar() && isOwned() && !chatUnlocked() ? {flowId: flovatar.id, mint: mint(), name: name() ? name() : 'Flovatar #'+mint()} : null)"
     @flovachat-unlock-open.window="open($event.detail)" @keydown.escape.window="close()">
    <div class="fc-modal" x-show="fcShow" x-cloak @click.self="close()" role="dialog" aria-modal="true" aria-labelledby="fc-unlock-title" data-flovachat="unlock-popup">
        <div class="fc-dialog fc-unlock">
            <h2 id="fc-unlock-title" x-text="step === 'saved' ? 'FlovaChat unlocked' : 'Unlock FlovaChat for ' + fcName"></h2>

            {{-- 1. settings + price --}}
            <div x-show="step === 'form'">
                <p class="fc-sub">Give <b x-text="fcName"></b> its own personality and voice. Anyone can then chat with it; you can change these settings any time.</p>
                <p class="fc-note" x-show="prefill === 'persona'" x-cloak>Loaded from this Flovatar's existing FlovaChat persona.</p>
                <p class="fc-note" x-show="prefill === 'draft'" x-cloak>Restored the settings you typed earlier.</p>
                <div class="fc-note" x-show="authChecked && !authed" x-cloak data-flovachat="unlock-verify">
                    Verify your wallet once with a free signature (no transaction) so the settings can be saved after the unlock.
                </div>
                <label for="fc-u-desc">Greeting <small>(public, shown on the chat page)</small></label>
                <textarea id="fc-u-desc" rows="2" x-model="form.description" x-bind:maxlength="cfg.descriptionMax" x-bind:disabled="loadingPersona" placeholder="Ciao! Ask me about the pyramids of Giza!" data-flovachat="unlock-description"></textarea>
                <div class="fc-count" x-text="(form.description || '').length + ' / ' + cfg.descriptionMax"></div>
                <label for="fc-u-notes">Character notes <small>(private: personality, backstory, how it talks)</small></label>
                <textarea id="fc-u-notes" rows="5" x-model="form.user_instruction" x-bind:maxlength="cfg.instructionMax" x-bind:disabled="loadingPersona" placeholder="A shy explorer who loves riddles and speaks in short sentences." data-flovachat="unlock-notes"></textarea>
                <div class="fc-count" x-text="(form.user_instruction || '').length + ' / ' + cfg.instructionMax"></div>
                <label for="fc-u-voice">Voice</label>
                <div class="fc-row">
                    <select id="fc-u-voice" x-model="form.voice_id" data-flovachat="unlock-voice">
                        <template x-for="v in cfg.voices" :key="v.id"><option x-bind:value="v.id" x-text="v.name" x-bind:selected="v.id === form.voice_id"></option></template>
                    </select>
                    <button type="button" class="fc-btn ghost small" @click.prevent="previewVoice()" x-bind:disabled="!authed || previewing" x-text="previewing ? '…' : 'Preview'" data-flovachat="unlock-preview"></button>
                </div>
                <div class="fc-pay" data-flovachat="unlock-price">
                    <span>Price <span class="fc-price">Đ5,000</span> <small>burned on chain, the unlock stays with this Flovatar</small></span>
                    <span class="fc-bal" x-bind:class="short ? 'short' : ''" x-text="balanceLoading ? 'Your ĐUST: …' : (balance === null ? 'Your ĐUST: unknown' : 'Your ĐUST: ' + fmt(balance))" data-flovachat="unlock-balance"></span>
                </div>
                <p class="fc-note err" x-show="error" x-cloak x-text="error" data-flovachat="unlock-error"></p>
                <div class="fc-dialog-actions">
                    <button type="button" class="fc-btn ghost" @click.prevent="close()">Cancel</button>
                    <button type="button" class="fc-btn" x-show="authChecked && !authed" x-cloak @click.prevent="verify()" x-bind:disabled="verifying" x-text="verifying ? 'Check your wallet…' : 'Verify wallet (free signature)'" data-flovachat="unlock-verify-button"></button>
                    <button type="button" class="fc-btn" x-show="authed" x-cloak @click.prevent="submit()" x-bind:disabled="loadingPersona || short" data-flovachat="unlock-confirm">Burn Đ5,000 and unlock</button>
                </div>
            </div>

            {{-- 2. transaction / saving --}}
            <div x-show="step === 'tx' || step === 'saving'" x-cloak data-flovachat="unlock-progress">
                <p class="fc-step" x-bind:class="step === 'tx' && txStage === 'wallet' ? 'now' : 'done'">1. Approve the transaction in your wallet</p>
                <p class="fc-step" x-bind:class="step === 'tx' && txStage === 'sealing' ? 'now' : (step === 'saving' ? 'done' : '')">2. Burning Đ5,000 on chain…</p>
                <p class="fc-step" x-bind:class="step === 'saving' ? 'now' : ''">3. Saving the settings</p>
                <p class="fc-note" x-show="retryNote" x-text="retryNote"></p>
                <p class="fc-tx" x-show="txId" x-text="'Transaction ' + txId.slice(0, 10) + '…'"></p>
            </div>

            {{-- 3a. saving failed after a successful unlock: keep the inputs, retry --}}
            <div x-show="step === 'save_failed'" x-cloak data-flovachat="unlock-save-failed">
                <p class="fc-note warn">FlovaChat is unlocked on chain, but the settings could not be saved yet. They are kept in this browser: press Retry, or open the editor on the chat page later.</p>
                <p class="fc-note err" x-show="error" x-text="error"></p>
                <div class="fc-dialog-actions">
                    <a class="fc-btn ghost" x-bind:href="chatUrl() + '#edit'">Open the editor</a>
                    <button type="button" class="fc-btn" @click.prevent="save()" data-flovachat="unlock-retry">Retry</button>
                </div>
            </div>

            {{-- 3b. done --}}
            <div x-show="step === 'saved'" x-cloak data-flovachat="unlock-done">
                <p class="fc-sub"><b x-text="fcName"></b> can talk now: its greeting, character and voice are saved.</p>
                <div class="fc-dialog-actions">
                    <button type="button" class="fc-btn ghost" @click.prevent="close()">Close</button>
                    <a class="fc-btn" x-bind:href="chatUrl()" data-flovachat="unlock-chat-now">Chat now</a>
                </div>
            </div>
        </div>
    </div>
</div>
