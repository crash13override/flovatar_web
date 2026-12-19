// FlovaChat unlock popup (Flovatar page): pure checks in chat-core.mjs + the Alpine component in chat-unlock.js run
// against stubbed window/axios/wallet: validation before any tx, prefill, tx declined -> nothing saved, sealed -> refresh
// + save with retries, save failure -> draft kept + Retry, and the chat page editor offering that draft.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import * as core from '../../resources/js/app/chat-core.mjs';

const {validateUnlock, saveWithRetry, unlockTxError, parseDraft, draftKey, fmtDust, UNLOCK_PRICE} = core;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CFG = {price: 5000, descriptionMax: 140, instructionMax: 2000, defaultVoice: 'eldrin', voices: [{id: 'eldrin', name: 'Eldrin'}, {id: 'craig', name: 'Craig'}]};
const err = (status, data) => { const e = new Error('x'); e.response = {status, data}; return e; };

test('validateUnlock refuses before any transaction', () => {
    const form = {description: 'Hi', user_instruction: 'Kind', voice_id: 'craig'};
    assert.equal(UNLOCK_PRICE, 5000);
    assert.deepEqual(validateUnlock(form, CFG, 6251.17), {ok: true, field: '', error: ''});
    assert.equal(validateUnlock(form, CFG, 5000).ok, true);
    const poor = validateUnlock(form, CFG, 4999.99);
    assert.equal(poor.field, 'balance');
    assert.match(poor.error, /has Đ4,999\.99 but unlocking needs Đ5,000\. Nothing was charged/);
    assert.equal(validateUnlock(form, CFG, null).field, 'balance');
    assert.equal(validateUnlock({...form, voice_id: 'fs2OqxduwXgp9foh2xjK'}, CFG, 9999).field, 'voice_id');
    assert.equal(validateUnlock({...form, description: 'x'.repeat(141)}, CFG, 9999).field, 'description');
    assert.equal(validateUnlock({...form, user_instruction: 'x'.repeat(2001)}, CFG, 9999).field, 'user_instruction');
    assert.equal(fmtDust(10913789.83305437), 'Đ10,913,789.83');
});

test('saveWithRetry retries while the chain read lags, stops on real errors', async () => {
    const slept = [];
    const sleep = async (ms) => { slept.push(ms); };
    let n = 0;
    const lagging = async () => { n++; if (n < 3) throw err(403, {error: 'forbidden', message: 'Only the owner…'}); return {data: {ok: true}}; };
    const ok = await saveWithRetry(lagging, {flow_id: 22}, {sleep});
    assert.deepEqual([ok.ok, ok.attempts], [true, 3]);
    assert.deepEqual(slept, [2000, 3000]);

    n = 0;
    const bad = await saveWithRetry(async () => { n++; throw err(422, {error: 'bad_voice', message: 'Pick one of the listed voices.'}); }, {}, {sleep});
    assert.deepEqual([bad.ok, n, bad.error], [false, 1, 'Pick one of the listed voices.']);

    n = 0;
    const down = await saveWithRetry(async () => { n++; throw err(502, {}); }, {}, {sleep, delays: [0, 1, 1]});
    assert.deepEqual([down.ok, n], [false, 3]);
});

test('unlockTxError and drafts', () => {
    assert.match(unlockTxError(new Error('User rejected the request')), /cancelled in the wallet\. Nothing was burned/);
    assert.match(unlockTxError(new Error('pre-condition failed: The Chat has been already unlocked')), /already unlocked/);
    assert.match(unlockTxError(new Error("Could not borrow owner's Vault reference")), /could not cover/);
    assert.match(unlockTxError(new Error('boom')), /did not go through \(boom\)\. Nothing was saved/);
    assert.equal(draftKey(22), 'flovachat:unlock-draft:22');
    assert.deepEqual(parseDraft('{"description":"a","user_instruction":"b","voice_id":"craig","at":1}'), {description: 'a', user_instruction: 'b', voice_id: 'craig'});
    assert.equal(parseDraft('{}'), null);
    assert.equal(parseDraft('nope'), null);
    assert.equal(parseDraft(null), null);
});

function popup({post, balance = 6251.17, tx, authed = true, storage = {}}) {
    const src = fs.readFileSync(path.join(root, 'resources/js/app/chat-unlock.js'), 'utf8').replace(/^import .*$/gm, '');
    const found = {};
    const store = (m) => ({getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: (k) => { delete m[k]; }});
    const events = [];
    const window = {
        user: {addr: '0x27407eda8e2bb47c'},
        serverAuth: {authenticated: authed, address: authed ? '0x27407eda8e2bb47c' : null},
        ensureLoginNonce: async () => ({authenticated: authed, address: '0x27407eda8e2bb47c'}),
        getDustBalance: async () => balance,
        flovatarUnlockChatSealed: tx,
        axios: {post},
        addEventListener: () => {},
        localStorage: store(storage), sessionStorage: store({}),
        location: {hash: '', pathname: '/flovatars/22/0x27407eda8e2bb47c', search: ''},
        history: {replaceState: () => {}},
        dispatch: (n, d) => events.push([n, d]),
    };
    const ctx = {...core, Alpine: {data: (n, f) => { found[n] = f; }}, window, Audio: class { play() { return Promise.resolve(); } pause() {} },
        URL: {createObjectURL: () => 'blob:x'}, Blob: class {}, setTimeout: (f) => f(), console};
    vm.runInNewContext(src, ctx);
    const c = found.flovaChatUnlock({...CFG, retryDelays: [0, 1, 1]});
    c.init();
    return {c, window, storage, events};
}

const tick = () => new Promise((r) => setImmediate(r));

test('popup: prefill from the existing persona, then tx -> refresh -> save -> done', async () => {
    const calls = [];
    let txs = 0;
    const {c, storage, events} = popup({
        post: async (url, body) => {
            calls.push([url, body]);
            if (url === '/chat/persona') return {data: {description: 'Old hi', user_instruction: 'Old notes', voice_id: 'craig', existing: true}};
            return {data: {ok: true}};
        },
        tx: async (id, onStage) => { txs++; onStage('wallet'); onStage('sealing', 'abc123'); return 'abc123'; },
    });
    await c.open({flowId: 22, mint: 22, name: 'Nova'});
    await tick();
    assert.equal(c.fcShow, true);
    assert.equal(c.prefill, 'persona');
    assert.deepEqual({...c.form}, {description: 'Old hi', user_instruction: 'Old notes', voice_id: 'craig'});
    assert.equal(c.balance, 6251.17);
    c.form.description = 'Ciao!';
    await c.submit();
    assert.equal(txs, 1);
    assert.equal(c.step, 'saved');
    assert.deepEqual(calls.map((x) => x[0]), ['/chat/persona', '/chat/refresh', '/chat/update']);
    assert.deepEqual(JSON.parse(JSON.stringify(calls[2][1])), {flow_id: 22, description: 'Ciao!', user_instruction: 'Old notes', voice_id: 'craig'});
    assert.equal(storage[draftKey(22)], undefined, 'draft cleared once saved');
    assert.equal(c.chatUrl(), '/chat/22');
    assert.equal(events[0][0], 'flovachat-settings-saved');
});

test('popup: not enough ĐUST or a declined tx changes nothing', async () => {
    let txs = 0;
    const posts = [];
    const poor = popup({balance: 251.17, post: async (url) => { posts.push(url); return {data: {}}; }, tx: async () => { txs++; return 'x'; }});
    await poor.c.open({flowId: 22, mint: 22, name: 'Nova'});
    await tick();
    assert.equal(poor.c.short, true);
    await poor.c.submit();
    assert.equal(txs, 0);
    assert.match(poor.c.error, /has Đ251\.17 but unlocking needs Đ5,000/);

    const declined = popup({post: async (url) => { posts.push(url); return {data: {}}; }, tx: async () => { throw new Error('Declined: User rejected'); }});
    await declined.c.open({flowId: 22, mint: 22, name: 'Nova'});
    await tick();
    declined.c.form.description = 'Keep me';
    await declined.c.submit();
    assert.equal(declined.c.step, 'form');
    assert.match(declined.c.error, /cancelled in the wallet/);
    assert.equal(declined.c.form.description, 'Keep me');
    assert.ok(!posts.includes('/chat/update'));
});

test('popup: tx sealed but saving fails -> draft kept, Retry works; wallet session first', async () => {
    let fail = true;
    const storage = {};
    const {c} = popup({
        storage,
        post: async (url) => {
            if (url === '/chat/persona') return {data: {existing: false, voice_id: 'eldrin'}};
            if (url === '/chat/update' && fail) throw err(500, {});
            return {data: {ok: true}};
        },
        tx: async () => 'tx1',
    });
    await c.open({flowId: 22, mint: 22, name: 'Nova'});
    await tick();
    assert.equal(c.prefill, 'new');
    c.form = {description: 'Hello', user_instruction: 'Brave', voice_id: 'craig'};
    await c.submit();
    assert.equal(c.step, 'save_failed');
    assert.deepEqual(parseDraft(storage[draftKey(22)]), {description: 'Hello', user_instruction: 'Brave', voice_id: 'craig'});
    fail = false;
    await c.save();
    assert.equal(c.step, 'saved');
    assert.equal(storage[draftKey(22)], undefined);

    // no wallet session yet: the submit button asks for the free signature and stashes the inputs (the login reloads)
    const anon = popup({authed: false, post: async () => ({data: {}}), tx: async () => { throw new Error('must not run'); }});
    let signed = 0;
    anon.window.createSignature = () => { signed++; return Promise.resolve(); };
    await anon.c.open({flowId: 22, mint: 22, name: 'Nova'});
    await tick();
    assert.equal(anon.c.authed, false);
    anon.c.form.description = 'Before login';
    await anon.c.submit();
    assert.equal(signed, 1);
    assert.equal(parseDraft(anon.storage[draftKey(22)]).description, 'Before login');
    assert.equal(anon.window.sessionStorage.getItem('flovachat:unlock-reopen'), '22');
});

test('popup reopens by itself after the login reload or with #unlock-chat, once', async () => {
    const {c, window} = popup({post: async () => ({data: {}}), tx: async () => 'x'});
    c.maybeAutoOpen({flowId: 22, mint: 22, name: 'Nova'});
    assert.equal(c.fcShow, false);
    window.location.hash = '#unlock-chat';
    c.maybeAutoOpen(null);
    assert.equal(c.fcShow, false);
    c.maybeAutoOpen({flowId: 22, mint: 22, name: 'Nova'});
    await tick();
    assert.equal(c.fcShow, true);
    c.close();
    c.maybeAutoOpen({flowId: 22, mint: 22, name: 'Nova'});
    assert.equal(c.fcShow, false);
});
