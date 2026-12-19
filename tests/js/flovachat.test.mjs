// FlovaChat front end (resources/js/app/chat-core.mjs + the Alpine component in chat.js): error codes -> friendly text,
// message merge, input checks, talking-mouth swap, owner check, and the send/play flows against a stubbed axios.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {chatError, mergeMessages, prepareMessage, avatarSvg, nextMouth, canEdit, chainUnlocked, draftKey, parseDraft} from '../../resources/js/app/chat-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('chatError maps server codes and HTTP statuses', () => {
    assert.deepEqual(chatError({response: {status: 401, data: {error: 'login_required', message: 'Connect it'}}}), {code: 'login_required', text: 'Connect it', needsLogin: true});
    assert.equal(chatError({response: {status: 429, data: {error: 'daily_limit'}}}).text, "You've reached today's chat limit. Come back tomorrow!");
    assert.equal(chatError({response: {status: 503, data: {error: 'resting'}}}).code, 'resting');
    assert.equal(chatError({status: 401}).needsLogin, true);
    assert.match(chatError({response: {status: 419}}).text, /session expired/);
    assert.equal(chatError(new Error('offline')).code, 'network');
    // never leaks anything but the message
    assert.deepEqual(Object.keys(chatError({response: {status: 502, data: {error: 'provider_error', usd: 1}}})).sort(), ['code', 'needsLogin', 'text']);
});

test('mergeMessages dedupes by id and normalises roles', () => {
    const a = mergeMessages([], [{id: 1, role: 'user', content: 'hi'}, {id: 2, role: 'assistant', content: 'yo', audio: true}]);
    const b = mergeMessages(a, [{id: 2, role: 'assistant', content: 'dup'}, {id: 3, role: 'weird', content: 'x'}, null]);
    assert.deepEqual(b.map((m) => [m.id, m.role, m.content]), [[1, 'user', 'hi'], [2, 'assistant', 'yo'], [3, 'assistant', 'x']]);
    assert.equal(b[1].audio, true);
});

test('prepareMessage trims, collapses spaces and enforces the max', () => {
    assert.deepEqual(prepareMessage('  hi   there ', 50), {ok: true, text: 'hi there', reason: ''});
    assert.equal(prepareMessage('   ', 50).reason, 'empty');
    assert.equal(prepareMessage('x'.repeat(51), 50).reason, 'too_long');
});

test('avatar mouth swap and nextMouth never repeats', () => {
    const av = {before: 'B', mouth: 'M0', after: 'A', mouths: ['M1', 'M2']};
    assert.equal(avatarSvg(av, 0, '<s>', '</s>'), '<s>BM0A</s>');
    assert.equal(avatarSvg(av, 2, '<s>', '</s>'), '<s>BM2A</s>');
    assert.equal(avatarSvg(av, 9, '', ''), 'BM0A');
    assert.equal(avatarSvg(null, 1), '');
    assert.equal(nextMouth(0, 0), 0);
    for (let i = 0; i < 50; i++) {
        const cur = i % 3;
        const n = nextMouth(cur, 2);
        assert.ok(n >= 0 && n <= 2 && n !== cur);
    }
});

test('owner edit needs owner + unlock; chain bio read', () => {
    assert.equal(canEdit('0xAB', '0xab', true), true);
    assert.equal(canEdit('0xab', '0xab', false), false);
    assert.equal(canEdit('0xcd', '0xab', true), false);
    assert.equal(canEdit(null, '0xab', true), false);
    assert.equal(chainUnlocked({bio: {chat: 'true'}}), true);
    assert.equal(chainUnlocked({bio: {}}), false);
    assert.equal(chainUnlocked(null), null);
});

function component(axiosPost, extraCfg = {}) {
    const src = fs.readFileSync(path.join(root, 'resources/js/app/chat.js'), 'utf8').replace(/^import .*$/gm, '');
    const core = {chatError, mergeMessages, prepareMessage, avatarSvg, nextMouth, canEdit, chainUnlocked, draftKey, parseDraft};
    const found = {};
    const listeners = {};
    const window = {
        axios: {post: axiosPost}, addEventListener: (n, f) => { (listeners[n] = listeners[n] || []).push(f); },
        serverAuth: {authenticated: true, address: '0xaaaa'}, hasServerLoginHint: () => true, ensureLoginNonce: () => {},
        svgOpen: '<svg>', svgClose: '</svg>',
    };
    const ctx = {...core, Alpine: {data: (n, f) => { found[n] = f; }}, window, location: {hash: ''}, Audio: class { play() { return Promise.resolve(); } pause() {} },
        URL: {createObjectURL: () => 'blob:x'}, Blob: class {}, setTimeout, clearInterval, setInterval, console};
    vm.runInNewContext(src, ctx);
    const c = found.flovaChat({flowId: 7, owner: '0xowner', maxInput: 20, avatar: {before: '', after: '', mouth: 'M', mouths: ['N']}, ...extraCfg});
    c.$nextTick = (f) => f();
    c.$refs = {};
    return {c, window, listeners};
}

test('send: optimistic bubble, merged reply, remaining; errors restore the text', async () => {
    const calls = [];
    let mode = 'ok';
    const {c} = component(async (url, body) => {
        calls.push([url, body]);
        if (url === '/chat/history') return {data: {authenticated: true, messages: [], remaining: 30}};
        if (mode === 'limit') { const e = new Error('x'); e.response = {status: 429, data: {error: 'daily_limit', message: 'limit hit'}}; throw e; }
        return {data: {user: {id: 1, role: 'user', content: body.message}, reply: {id: 2, role: 'assistant', content: 'Hi from Flova'}, remaining: 29}};
    });
    c.init();
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(c.remaining, 30);
    c.message = '  hello  ';
    await c.send();
    const plain = (v) => JSON.parse(JSON.stringify(v)); // values from the vm realm
    assert.deepEqual(plain(calls.at(-1)), ['/chat/send', {flow_id: 7, message: 'hello'}]);
    assert.deepEqual(plain(c.messages.map((m) => m.id)), [1, 2]);
    assert.equal(c.remaining, 29);
    assert.equal(c.message, '');

    mode = 'limit';
    c.message = 'again';
    await c.send();
    assert.equal(c.error, 'limit hit');
    assert.equal(c.message, 'again', 'text restored for a retry');
    assert.equal(c.remaining, 0);
    assert.deepEqual(plain(c.messages.map((m) => m.id)), [1, 2], 'optimistic bubble removed');

    c.message = 'x'.repeat(21);
    const n = calls.length;
    await c.send();
    assert.equal(calls.length, n, 'too long: not sent');
});

test('send while logged out asks for the wallet signature instead of calling the server', async () => {
    const calls = [];
    const {c, window} = component(async (url) => { calls.push(url); return {data: {}}; });
    window.serverAuth = {authenticated: false};
    window.hasServerLoginHint = () => false;
    c.init();
    c.message = 'hi';
    await c.send();
    assert.equal(c.needsLogin, true);
    assert.equal(calls.length, 0);
});

test('play: TTS fetched once per message, mouth animates, replay uses the cached blob', async () => {
    const calls = [];
    const {c} = component(async (url, body) => { calls.push([url, body]); return {data: url === '/chat/history' ? {authenticated: true, messages: []} : {}}; });
    c.init();
    const m = {id: 5, role: 'assistant', content: 'x'};
    await c.play(m);
    assert.equal(c.playingId, 5);
    assert.ok(c.mouthTimer);
    assert.equal(m.audio, true);
    c.stopAudio();
    assert.equal(c.playingId, null);
    assert.equal(c.mouth, 0);
    await c.play(m);
    assert.equal(calls.filter(([u]) => u === '/chat/tts').length, 1);
    c.stopAudio();
});

test('private testing: non-testers see the notice and are locked out, testers chat', async () => {
    assert.equal(chatError({response: {status: 403, data: {error: 'private_testing'}}}).text, 'FlovaChat is in private testing right now. It opens for everyone soon!');
    let tester = false;
    const {c} = component(async (url, body) => {
        if (url === '/chat/history') return {data: {authenticated: true, messages: [], remaining: 30, access: 'testers', tester}};
        const e = new Error('x'); e.response = {status: 403, data: {error: 'private_testing', message: 'FlovaChat is in private testing right now.'}}; throw e;
    }, {testersOnly: true});
    assert.equal(c.privateTesting, true);   // unknown yet: notice shown, but login stays possible
    assert.equal(c.lockedOut, false);
    c.init();
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(c.tester, false);
    assert.equal(c.lockedOut, true);
    tester = true;
    await c.loadHistory();
    assert.equal(c.privateTesting, false);
    assert.equal(c.lockedOut, false);
    // the server still has the last word: a refused send flips the state back
    c.message = 'hi';
    await c.send();
    assert.equal(c.tester, false);
    assert.match(c.error, /private testing/);
    // public mode: no notice at all
    const pub = component(async () => ({data: {authenticated: true, messages: []}})).c;
    assert.equal(pub.privateTesting, false);
});

test('editor offers settings left over from the unlock popup; locked Flovatar -> unlock link', async () => {
    const {c, window} = component(async (url) => (url === '/chat/persona'
        ? {data: {description: 'server', user_instruction: '', voice_id: 'eldrin'}} : {data: {authenticated: true, messages: [], chatAllowed: true, unlocked: true}}),
    {owner: '0xaaaa', unlocked: true, voices: [{id: 'eldrin'}, {id: 'craig'}]});
    const store = {[draftKey(7)]: JSON.stringify({description: 'from popup', user_instruction: 'notes', voice_id: 'craig'})};
    window.localStorage = {getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; }};
    c.init();
    await new Promise((r) => setTimeout(r, 0));
    await c.openEditor();
    assert.equal(c.draft.description, 'from popup');
    c.useDraft();
    assert.deepEqual([c.form.description, c.form.voice_id, c.draft], ['from popup', 'craig', null]);
    c.forgetDraft();
    assert.equal(store[draftKey(7)], undefined);

    const locked = component(async () => ({data: {authenticated: true, messages: [], chatAllowed: false, unlocked: false}}), {owner: '0xaaaa', unlocked: false, chatAllowed: false, unlockedOnly: true}).c;
    locked.init();
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(locked.chatAllowed, false);
    assert.equal(locked.unlockUrl(), '/flovatars/7#unlock-chat');
});

