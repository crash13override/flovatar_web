// FlovaChat pure helpers (no DOM, no axios): used by resources/js/app/chat.js and tested in tests/js/flovachat.test.mjs.

export const ERROR_TEXT = {
    login_required: 'Connect and verify your wallet (a free signature) to chat.',
    resting: 'FlovaChat is resting for a while. Please come back later!',
    daily_limit: "You've reached today's chat limit. Come back tomorrow!",
    ip_limit: 'Too many chats from this network today. Come back tomorrow!',
    tts_limit: "That's all the voice for today. Reading works too!",
    busy: 'Your Flovatar is still answering your last message.',
    locked: "This Flovatar's FlovaChat isn't unlocked yet.",
    too_long: 'That message is too long.',
    provider_error: 'Your Flovatar lost the signal for a moment. Please try again.',
    forbidden: 'Only the owner can edit this Flovatar, after unlocking FlovaChat.',
    bad_voice: 'Pick one of the listed voices.',
    private_testing: 'FlovaChat is in private testing right now. It opens for everyone soon!',
};

/** {code, text, needsLogin} from an axios error (or a plain {status, data}). */
export function chatError(e) {
    const res = (e && e.response) || e || {};
    const data = res.data || {};
    const status = res.status || 0;
    let code = typeof data.error === 'string' ? data.error : '';
    if (!code) {
        if (status === 401) code = 'login_required';
        else if (status === 419) code = 'session';
        else if (status === 429) code = 'busy';
        else if (status === 422) code = 'invalid';
        else code = 'network';
    }
    let text = (typeof data.message === 'string' && data.message) || ERROR_TEXT[code] || '';
    if (!text) {
        text = code === 'session' ? 'Your session expired. Reload the page and try again.'
            : code === 'invalid' ? 'Please check your message and try again.'
            : 'Something went wrong. Please try again.';
    }
    return {code, text, needsLogin: code === 'login_required'};
}

/** Appends messages by id (no duplicates), keeps server order. */
export function mergeMessages(list, incoming) {
    const out = Array.isArray(list) ? list.slice() : [];
    const seen = new Set(out.map((m) => m.id));
    for (const m of incoming || []) {
        if (!m || m.id == null || seen.has(m.id)) continue;
        seen.add(m.id);
        out.push({id: m.id, role: m.role === 'user' ? 'user' : 'assistant', content: String(m.content || ''), audio: !!m.audio});
    }
    return out;
}

/** Trims and checks a message before sending: {ok, text, reason}. */
export function prepareMessage(raw, max) {
    const text = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!text) return {ok: false, text, reason: 'empty'};
    if (max && text.length > max) return {ok: false, text, reason: 'too_long'};
    return {ok: true, text, reason: ''};
}

/** Composes the avatar SVG markup with the given mouth (layers from App\Services\FlovaChat\Avatar). */
export function avatarSvg(avatar, mouthIndex, open, close) {
    if (!avatar) return '';
    const mouths = avatar.mouths || [];
    const mouth = mouthIndex > 0 && mouths[mouthIndex - 1] ? mouths[mouthIndex - 1] : avatar.mouth;
    return (open || '') + avatar.before + mouth + avatar.after + (close || '');
}

/** Next mouth index while talking: random among 0..mouths.length, never the same twice in a row. */
export function nextMouth(current, count, rnd = Math.random) {
    const n = (count || 0) + 1;
    if (n <= 1) return 0;
    let i = Math.floor(rnd() * n);
    if (i === current) i = (i + 1) % n;
    return i;
}

/** Owner can edit = connected address is the owner AND FlovaChat is unlocked (chain read, else the indexed copy). */
export function canEdit(address, owner, unlocked) {
    return !!address && !!owner && String(address).toLowerCase() === String(owner).toLowerCase() && !!unlocked;
}

/** bio.chat from an FCL Flovatar read (FlovatarData) */
export function chainUnlocked(flovatar) {
    if (!flovatar) return null;
    const bio = flovatar.bio || (flovatar.metadata && flovatar.metadata.bio) || null;
    return !!(bio && bio.chat === 'true');
}

// ---- unlock popup (Flovatar page, resources/js/app/chat-unlock.js) ----

/** Đ burned by Flovatar.unlockChat (the contract's pre-condition: exactly 5000.0). */
export const UNLOCK_PRICE = 5000;

/** localStorage key of the settings typed in the unlock popup (kept until saved, offered by the /chat/{id}#edit editor). */
export function draftKey(flowId) {
    return 'flovachat:unlock-draft:' + flowId;
}

/** A stored draft -> {description, user_instruction, voice_id} or null. */
export function parseDraft(raw) {
    if (!raw) return null;
    try {
        const d = JSON.parse(raw);
        if (!d || typeof d !== 'object') return null;
        const out = {description: String(d.description || ''), user_instruction: String(d.user_instruction || ''), voice_id: String(d.voice_id || '')};
        return (out.description || out.user_instruction || out.voice_id) ? out : null;
    } catch (e) {
        return null;
    }
}

/** Đ5,000 / Đ6,251.17 style. */
export function fmtDust(n) {
    const v = Number(n) || 0;
    return 'Đ' + v.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 2});
}

/**
 * Checks before ANY transaction: lengths, a listed voice, a known ĐUST balance >= the price.
 * cfg: {descriptionMax, instructionMax, voices: [{id}], price}. Returns {ok, error, field}.
 */
export function validateUnlock(form, cfg, balance) {
    const f = form || {};
    const c = cfg || {};
    const price = Number(c.price || UNLOCK_PRICE);
    if (String(f.description || '').length > Number(c.descriptionMax || 0)) {
        return {ok: false, field: 'description', error: 'The greeting is too long (max ' + c.descriptionMax + ' characters).'};
    }
    if (String(f.user_instruction || '').length > Number(c.instructionMax || 0)) {
        return {ok: false, field: 'user_instruction', error: 'The character notes are too long (max ' + c.instructionMax + ' characters).'};
    }
    if (!(c.voices || []).some((v) => v && v.id === f.voice_id)) {
        return {ok: false, field: 'voice_id', error: 'Pick one of the listed voices.'};
    }
    if (balance === null || balance === undefined || Number.isNaN(Number(balance))) {
        return {ok: false, field: 'balance', error: 'Your ĐUST balance could not be read yet. Please try again in a moment.'};
    }
    if (Number(balance) < price) {
        return {ok: false, field: 'balance', error: 'This wallet has ' + fmtDust(balance) + ' but unlocking needs ' + fmtDust(price) + '. Nothing was charged.'};
    }
    return {ok: true, field: '', error: ''};
}

/** Retry? 403 forbidden (the server's chain read doesn't see bio.chat yet), network errors, 5xx, 429. */
export function saveRetryable(e) {
    const err = chatError(e);
    const status = ((e && e.response) || e || {}).status || 0;
    return err.code === 'forbidden' || err.code === 'network' || status >= 500 || status === 429;
}

/**
 * POST the settings right after the unlock sealed; retries while the chain read lags.
 * post(url, body) like axios.post; opts {delays: ms before each attempt, sleep(ms)}. -> {ok, data, error, attempts}
 */
export async function saveWithRetry(post, body, opts = {}) {
    const delays = opts.delays || [0, 2000, 3000, 5000, 8000];
    const sleep = opts.sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
    let last = null;
    for (let i = 0; i < delays.length; i++) {
        if (delays[i] > 0) await sleep(delays[i]);
        try {
            const res = await post('/chat/update', body);
            return {ok: true, data: (res && res.data) || {}, error: '', attempts: i + 1};
        } catch (e) {
            last = e;
            if (!saveRetryable(e)) break;
            if (opts.onRetry) opts.onRetry(i + 1);
        }
    }
    return {ok: false, data: null, error: chatError(last).text, code: chatError(last).code, attempts: delays.length};
}

/** Friendly text for a declined / failed unlock transaction (nothing was burned or saved). */
export function unlockTxError(e) {
    const msg = String((e && (e.message || e)) || '');
    if (/declined|reject|cancel|denied|abort/i.test(msg)) return 'The transaction was cancelled in the wallet. Nothing was burned; your settings are still here.';
    if (/already been unlocked|already unlocked/i.test(msg)) return 'FlovaChat is already unlocked for this Flovatar.';
    if (/amount of \$?DUST|Could not borrow owner's Vault|insufficient|balance/i.test(msg)) return "The wallet's ĐUST could not cover the Đ5,000. Nothing was burned.";
    return 'The unlock transaction did not go through' + (msg ? ' (' + msg.slice(0, 140) + ')' : '') + '. Nothing was saved; you can try again.';
}

