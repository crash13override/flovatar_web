import Alpine from "alpinejs";
import {chatError, mergeMessages, prepareMessage, avatarSvg, nextMouth, canEdit, chainUnlocked, draftKey, parseDraft} from './chat-core.mjs';

// FlovaChat page (/chat/{id}; resources/views/chat/show.blade.php). Server: App\Http\Controllers\GptController.
// The HTML is the same for every visitor; the conversation loads from /chat/history with the wallet session.
Alpine.data('flovaChat', (cfg) => ({
    cfg: cfg || {},
    messages: [],
    message: '',
    sending: false,
    authed: false,
    address: null,
    remaining: null,
    resting: false,
    tester: null, // private testing: null = unknown (not logged in yet), then true/false from /chat/history
    error: '',
    needsLogin: false,
    verifying: false,
    loaded: false,
    wallet: null,
    // voice
    playingId: null,
    loadingAudioId: null,
    audioUrls: {},
    audio: null,
    mouth: 0,
    mouthTimer: null,
    // owner tools
    unlockedChain: null,
    showEditor: false,
    editorBusy: false,
    editorError: '',
    editorSaved: false,
    form: {description: '', user_instruction: '', voice_id: ''},
    draft: null, // settings typed in the Flovatar page's unlock popup that were not saved yet (localStorage)
    chatAllowedNow: null, // fresh from /chat/history (chain read); null = use the page's value

    init() {
        this.audio = new Audio();
        this.form.voice_id = this.cfg.voiceId || '';
        window.addEventListener('server-auth', (e) => this.onServerAuth(e.detail || {}));
        if (window.serverAuth && window.serverAuth.authenticated) {
            this.onServerAuth(window.serverAuth);
        } else if (window.hasServerLoginHint && window.hasServerLoginHint()) {
            window.ensureLoginNonce();
        } else {
            this.loaded = true;
        }
        window.addEventListener('flovatar-loaded', (e) => {
            const d = e.detail || {};
            if (d.flovatar && !d.fromIndex && String(d.flovatar.id) === String(this.cfg.flowId)) {
                this.unlockedChain = chainUnlocked(d.flovatar);
            }
        });
        window.addEventListener('flovatar-chat-unlocked', (e) => {
            if (e.detail && String(e.detail.flovatarId) === String(this.cfg.flowId)) {
                this.unlockedChain = true;
                this.openEditor();
            }
        });
        // owner tools: read the unlock state from chain once the wallet shows the owner is here
        const ownerCheck = (u) => {
            const user = u || window.user;
            this.wallet = (user && user.addr) ? String(user.addr).toLowerCase() : null;
            if (this.wallet && this.wallet === this.cfg.owner && window.getFlovatar) {
                window.getFlovatar(this.cfg.owner, this.cfg.flowId);
            }
        };
        window.addEventListener('user-loaded', (e) => setTimeout(() => ownerCheck(e.detail && e.detail.user), 0));
        window.addEventListener('logged-out', () => { this.wallet = null; });
        ownerCheck();
        if (location.hash === '#edit') {
            setTimeout(() => this.openEditor(), 600);
        }
    },

    onServerAuth(auth) {
        const was = this.authed;
        this.authed = !!auth.authenticated;
        this.address = auth.address || null;
        if (this.authed) {
            this.needsLogin = false;
            if (!was || !this.loaded) this.loadHistory();
        } else {
            this.loaded = true;
        }
    },

    async loadHistory() {
        try {
            const res = await window.axios.post('/chat/history', {flow_id: this.cfg.flowId});
            const d = res.data || {};
            this.authed = !!d.authenticated;
            this.messages = mergeMessages([], d.messages || []);
            if (typeof d.remaining === 'number') this.remaining = d.remaining;
            this.resting = !!d.resting;
            if (d.access === 'testers') this.tester = !!d.tester;
            if (typeof d.chatAllowed === 'boolean') this.chatAllowedNow = d.chatAllowed;
            if (typeof d.unlocked === 'boolean') this.unlockedChain = d.unlocked;
            this.loaded = true;
            this.scrollDown();
        } catch (e) {
            this.loaded = true;
        }
    },

    get privateTesting() {
        return !!this.cfg.testersOnly && this.tester !== true;
    },
    get lockedOut() {
        return !!this.cfg.testersOnly && this.tester === false;
    },

    // FLOVACHAT_ACCESS=unlocked: only Flovatars with FlovaChat unlocked on chain can talk
    get chatAllowed() {
        if (this.chatAllowedNow !== null) return this.chatAllowedNow;
        if (this.cfg.unlockedOnly && this.unlockedChain !== null) return this.unlockedChain;
        return this.cfg.chatAllowed !== false;
    },
    // the unlock lives on the Flovatar page (popup with the settings + Đ5,000 burn)
    unlockUrl() {
        return '/flovatars/' + this.cfg.flowId + '#unlock-chat';
    },

    get unlocked() {
        return this.unlockedChain === null ? !!this.cfg.unlocked : this.unlockedChain;
    },
    walletAddress() {
        return this.wallet || this.address || null;
    },
    isOwner() {
        const a = this.walletAddress();
        return !!a && a === this.cfg.owner;
    },
    canEdit() {
        return canEdit(this.walletAddress(), this.cfg.owner, this.unlocked);
    },
    avatarHtml() {
        return avatarSvg(this.cfg.avatar, this.mouth, window.svgOpen, window.svgClose);
    },

    async send() {
        if (this.sending) return;
        this.error = '';
        const p = prepareMessage(this.message, this.cfg.maxInput);
        if (!p.ok) {
            this.error = p.reason === 'too_long' ? 'Please keep your message under ' + this.cfg.maxInput + ' characters.' : '';
            return;
        }
        if (!this.authed) {
            this.needsLogin = true;
            this.error = chatError({status: 401}).text;
            return;
        }
        this.sending = true;
        const pendingId = 'p' + Date.now();
        this.messages.push({id: pendingId, role: 'user', content: p.text, audio: false, pending: true});
        this.message = '';
        this.scrollDown();
        try {
            const res = await window.axios.post('/chat/send', {flow_id: this.cfg.flowId, message: p.text});
            const d = res.data || {};
            this.messages = mergeMessages(this.messages.filter((m) => m.id !== pendingId), [d.user, d.reply]);
            if (typeof d.remaining === 'number') this.remaining = d.remaining;
        } catch (e) {
            this.messages = this.messages.filter((m) => m.id !== pendingId);
            this.message = p.text;
            const err = chatError(e);
            this.error = err.text;
            this.needsLogin = err.needsLogin;
            if (err.needsLogin) this.authed = false;
            if (err.code === 'resting') this.resting = true;
            if (err.code === 'daily_limit') this.remaining = 0;
            if (err.code === 'private_testing') this.tester = false;
        } finally {
            this.sending = false;
            this.scrollDown();
        }
    },

    verifyWallet() {
        if (!window.user || !window.user.addr) {
            if (window.fcl) window.fcl.authenticate();
            return;
        }
        this.verifying = true;
        window.addEventListener('login-failed', () => { this.verifying = false; this.error = 'The wallet signature was not accepted. Please try again.'; }, {once: true});
        // success: handleLoginResponse reloads the page with the server session
        Promise.resolve(window.createSignature(window.loginMessage)).finally(() => { setTimeout(() => { this.verifying = false; }, 20000); });
    },

    async blobError(e) {
        // responseType blob: the JSON error body arrives as a Blob
        try {
            if (e && e.response && e.response.data instanceof Blob) {
                e.response.data = JSON.parse(await e.response.data.text());
            }
        } catch (x) { /* keep the raw error */ }
        return chatError(e);
    },

    async play(m) {
        if (!m || this.loadingAudioId) return;
        this.error = '';
        if (this.playingId === m.id) { this.stopAudio(); return; }
        let url = this.audioUrls[m.id];
        if (!url) {
            this.loadingAudioId = m.id;
            try {
                const res = await window.axios.post('/chat/tts', {message_id: m.id}, {responseType: 'blob'});
                url = URL.createObjectURL(res.data);
                this.audioUrls[m.id] = url;
                m.audio = true;
            } catch (e) {
                const err = await this.blobError(e);
                this.error = err.text;
                this.needsLogin = err.needsLogin;
                return;
            } finally {
                this.loadingAudioId = null;
            }
        }
        this.startAudio(m.id, url);
    },

    startAudio(id, url) {
        this.stopAudio();
        this.audio.src = url;
        this.playingId = id;
        const count = this.cfg.avatar && this.cfg.avatar.mouths ? this.cfg.avatar.mouths.length : 0;
        this.mouthTimer = setInterval(() => { this.mouth = nextMouth(this.mouth, count); }, 140);
        this.audio.onended = () => this.stopAudio();
        this.audio.onpause = () => this.stopAudio();
        const p = this.audio.play();
        if (p && p.catch) p.catch(() => this.stopAudio());
    },

    stopAudio() {
        if (this.mouthTimer) { clearInterval(this.mouthTimer); this.mouthTimer = null; }
        this.mouth = 0;
        this.playingId = null;
        if (this.audio && !this.audio.paused) { try { this.audio.pause(); } catch (e) { /* ignore */ } }
    },

    // ---- owner tools ----
    async openEditor() {
        this.editorError = '';
        this.editorSaved = false;
        if (!this.isOwner()) return;
        if (!this.unlocked) { window.location.href = this.unlockUrl(); return; }
        this.showEditor = true;
        if (!this.authed) { this.editorError = chatError({status: 401}).text; this.needsLogin = true; return; }
        this.editorBusy = true;
        try {
            const res = await window.axios.post('/chat/persona', {flow_id: this.cfg.flowId});
            this.form = {description: res.data.description || '', user_instruction: res.data.user_instruction || '', voice_id: res.data.voice_id || this.cfg.voiceId};
            try { this.draft = parseDraft(window.localStorage.getItem(draftKey(this.cfg.flowId))); } catch (x) { this.draft = null; }
        } catch (e) {
            this.editorError = chatError(e).text;
        } finally {
            this.editorBusy = false;
        }
    },

    async saveEditor() {
        this.editorBusy = true;
        this.editorError = '';
        try {
            const res = await window.axios.post('/chat/update', {flow_id: this.cfg.flowId, ...this.form});
            this.cfg.description = res.data.description || '';
            this.cfg.voiceId = res.data.voice_id || this.cfg.voiceId;
            this.audioUrls = {};
            this.editorSaved = true;
            this.forgetDraft();
            setTimeout(() => { this.showEditor = false; this.editorSaved = false; }, 900);
        } catch (e) {
            this.editorError = chatError(e).text;
        } finally {
            this.editorBusy = false;
        }
    },

    async previewVoice() {
        if (!this.form.voice_id) return;
        this.editorError = '';
        try {
            const res = await window.axios.post('/chat/voice', {voice_id: this.form.voice_id}, {responseType: 'blob'});
            this.startAudio('preview', URL.createObjectURL(res.data));
        } catch (e) {
            this.editorError = (await this.blobError(e)).text;
        }
    },

    // settings from the unlock popup that could not be saved there: fill the editor with them (saved on Save)
    useDraft() {
        if (!this.draft) return;
        const ok = (this.cfg.voices || []).some((v) => v.id === this.draft.voice_id);
        this.form = {description: this.draft.description, user_instruction: this.draft.user_instruction, voice_id: ok ? this.draft.voice_id : this.form.voice_id};
        this.draft = null;
    },
    forgetDraft() {
        this.draft = null;
        try { window.localStorage.removeItem(draftKey(this.cfg.flowId)); } catch (x) { /* ignore */ }
    },

    scrollDown() {
        this.$nextTick(() => { const el = this.$refs.list; if (el) el.scrollTop = el.scrollHeight; });
    },
}));
