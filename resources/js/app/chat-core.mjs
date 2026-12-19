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
