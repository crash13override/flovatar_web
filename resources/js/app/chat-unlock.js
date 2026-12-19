import Alpine from "alpinejs";
import {chatError, draftKey, parseDraft, fmtDust, validateUnlock, saveWithRetry, unlockTxError, UNLOCK_PRICE} from './chat-core.mjs';

// FlovaChat unlock popup on the Flovatar page (resources/views/flovatar.blade.php, "Unlock chat" button, owners only).
// Settings first (greeting, character notes, voice + preview, prefilled from the existing persona), then
//   validate (lengths, voice, ĐUST >= 5,000, wallet session) -> Flovatar.unlockChat tx (resources/js/flow/
//   flovatar-unlock-chat.tx.js via window.flovatarUnlockChatSealed) -> sealed -> POST /chat/refresh (server re-reads the
//   Flovatar ON CHAIN and updates this site's DB row: no indexer / queue needed) -> POST /chat/update (retried while the
//   chain read lags) -> "FlovaChat unlocked" + Chat now.
// The typed settings sit in localStorage (draftKey) from the moment the tx starts until they are saved: if saving fails
// the popup offers Retry, and the /chat/{id}#edit editor offers them too. A declined/failed tx saves nothing.
Alpine.data('flovaChatUnlock', (cfg) => ({
    cfg: Object.assign({price: UNLOCK_PRICE, voices: [], descriptionMax: 140, instructionMax: 2000, defaultVoice: ''}, cfg || {}),
    fcShow: false,
    step: 'form', // form | tx | saving | saved | save_failed
    txStage: '', // wallet | sealing
    txId: '',
    flowId: null,
    fcMint: null, // (not `mint` / `name`: the Flovatar page's parent component has mint() / name())
    fcName: '',
    form: {description: '', user_instruction: '', voice_id: ''},
    balance: null,
    balanceLoading: false,
    authed: false,
    authChecked: false,
    verifying: false,
    prefill: '', // '' | 'persona' | 'draft' | 'new'
    loadingPersona: false,
    error: '',
    retryNote: '',
    previewing: false,
    audio: null,
    autoOpened: false,

    init() {
        this.form.voice_id = this.cfg.defaultVoice || '';
        window.addEventListener('server-auth', (e) => { if (this.fcShow) this.applyAuth(e.detail || {}); });
    },

    fmt(n) { return fmtDust(n); },

    wallet() {
        return (window.user && window.user.addr) ? String(window.user.addr).toLowerCase() : null;
    },

    // Called from the page (x-effect) once the Flovatar + the owner are known: reopens the popup after the wallet
    // verification reload, or when the URL asks for it (#unlock-chat, e.g. from the chat page's locked state).
    maybeAutoOpen(detail) {
        if (!detail || this.autoOpened || this.fcShow) return;
        let want = false;
        try { want = window.sessionStorage.getItem('flovachat:unlock-reopen') === String(detail.flowId); } catch (e) { /* private mode */ }
        if (!want && window.location.hash !== '#unlock-chat') return;
        this.autoOpened = true;
        try { window.sessionStorage.removeItem('flovachat:unlock-reopen'); } catch (e) { /* ignore */ }
        this.open(detail);
    },

    async open(detail) {
        const d = detail || {};
        if (this.fcShow && String(this.flowId) === String(d.flowId)) return;
        this.flowId = d.flowId;
        this.fcMint = d.mint || d.flowId;
        this.fcName = d.name || ('Flovatar #' + this.fcMint);
        this.step = 'form';
        this.error = '';
        this.retryNote = '';
        this.txId = '';
        this.fcShow = true;
        const draft = this.readDraft();
        if (draft) {
            this.form = Object.assign({description: '', user_instruction: '', voice_id: this.cfg.defaultVoice}, draft);
            this.prefill = 'draft';
        } else {
            this.form = {description: '', user_instruction: '', voice_id: this.cfg.defaultVoice};
            this.prefill = '';
        }
        this.loadBalance();
        const auth = window.serverAuth && window.serverAuth.authenticated ? window.serverAuth : await Promise.resolve(window.ensureLoginNonce && window.ensureLoginNonce());
        this.applyAuth(auth || {});
    },

    applyAuth(auth) {
        const w = this.wallet();
        this.authed = !!(auth && auth.authenticated && w && String(auth.address || '').toLowerCase() === w);
        this.authChecked = true;
        if (this.authed && this.prefill === '') this.loadPersona();
    },

    async loadPersona() {
        this.loadingPersona = true;
        try {
            const res = await window.axios.post('/chat/persona', {flow_id: this.flowId});
            const d = res.data || {};
            if (this.prefill === '') {
                this.form = {
                    description: d.description || '',
                    user_instruction: d.user_instruction || '',
                    voice_id: (this.cfg.voices || []).some((v) => v.id === d.voice_id) ? d.voice_id : this.cfg.defaultVoice,
                };
                this.prefill = d.existing ? 'persona' : 'new';
            }
        } catch (e) {
            if (this.prefill === '') this.prefill = 'new';
        } finally {
            this.loadingPersona = false;
        }
    },

    async loadBalance() {
        const w = this.wallet();
        if (!w || !window.getDustBalance) { this.balance = null; return; }
        this.balanceLoading = true;
        this.balance = await window.getDustBalance(w);
        this.balanceLoading = false;
    },

    get short() {
        return this.balance !== null && this.balance < this.cfg.price;
    },

    close() {
        if (this.step === 'tx' || this.step === 'saving') return; // the transaction is on its way: keep the popup
        this.fcShow = false;
        this.stopPreview();
        if (this.step === 'saved' && window.location.hash === '#unlock-chat') {
            try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) { /* ignore */ }
        }
    },

    readDraft() {
        try { return parseDraft(window.localStorage.getItem(draftKey(this.flowId))); } catch (e) { return null; }
    },
    writeDraft() {
        try { window.localStorage.setItem(draftKey(this.flowId), JSON.stringify(Object.assign({at: Date.now()}, this.form))); } catch (e) { /* storage off */ }
    },
    clearDraft() {
        try { window.localStorage.removeItem(draftKey(this.flowId)); } catch (e) { /* ignore */ }
    },

    // The settings need the wallet session (free signature, no transaction): the login reloads the page, so the inputs
    // are stashed and the popup reopens by itself afterwards.
    verify() {
        this.writeDraft();
        try { window.sessionStorage.setItem('flovachat:unlock-reopen', String(this.flowId)); } catch (e) { /* ignore */ }
        if (!window.user || !window.user.addr) { if (window.fcl) window.fcl.authenticate(); return; }
        this.verifying = true;
        window.addEventListener('login-failed', () => { this.verifying = false; this.error = 'The wallet signature was not accepted. Please try again.'; }, {once: true});
        Promise.resolve(window.createSignature && window.createSignature(window.loginMessage)).finally(() => { setTimeout(() => { this.verifying = false; }, 20000); });
    },

    async previewVoice() {
        if (!this.form.voice_id || !this.authed) return;
        this.error = '';
        this.previewing = true;
        try {
            const res = await window.axios.post('/chat/voice', {voice_id: this.form.voice_id}, {responseType: 'blob'});
            this.stopPreview();
            this.audio = new Audio(URL.createObjectURL(res.data));
            const p = this.audio.play();
            if (p && p.catch) p.catch(() => {});
        } catch (e) {
            try { if (e && e.response && e.response.data instanceof Blob) e.response.data = JSON.parse(await e.response.data.text()); } catch (x) { /* raw */ }
            this.error = chatError(e).text;
        } finally {
            this.previewing = false;
        }
    },
    stopPreview() {
        if (this.audio) { try { this.audio.pause(); } catch (e) { /* ignore */ } this.audio = null; }
    },

    async submit() {
        this.error = '';
        if (!this.authed) { this.verify(); return; }
        if (this.balance === null) await this.loadBalance();
        const v = validateUnlock(this.form, this.cfg, this.balance);
        if (!v.ok) { this.error = v.error; return; }
        this.stopPreview();
        this.writeDraft(); // from here on the inputs survive a closed tab / a failed save
        this.step = 'tx';
        this.txStage = 'wallet';
        try {
            this.txId = await window.flovatarUnlockChatSealed(this.flowId, (stage, txId) => { this.txStage = stage; if (txId) this.txId = txId; });
        } catch (e) {
            this.step = 'form';
            this.error = unlockTxError(e);
            return;
        }
        await this.save();
    },

    async save() {
        this.step = 'saving';
        this.error = '';
        this.retryNote = '';
        // the server re-reads the Flovatar on chain and updates its own DB row (owner + bio.chat) before the settings go in
        try { await window.axios.post('/chat/refresh', {flow_id: this.flowId}); } catch (e) { /* /chat/update re-reads anyway */ }
        const out = await saveWithRetry((url, body) => window.axios.post(url, body), Object.assign({flow_id: this.flowId}, this.form), {
            delays: this.cfg.retryDelays, // default 0 / 2 / 3 / 5 / 8 s
            onRetry: (n) => { this.retryNote = 'Waiting for the chain to confirm the unlock… (' + n + ')'; },
        });
        if (out.ok) {
            this.clearDraft();
            this.step = 'saved';
            window.dispatch && window.dispatch('flovachat-settings-saved', {flovatarId: this.flowId});
        } else {
            this.step = 'save_failed';
            this.error = out.error;
        }
    },

    chatUrl() {
        return '/chat/' + this.fcMint;
    },
}));
