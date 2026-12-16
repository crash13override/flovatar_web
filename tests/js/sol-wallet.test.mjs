// node --test tests/js/sol-wallet.test.mjs — wallet of the Solana host (resources/js/sol-wallet, docs/SOLANA-SITE.md §Wallet):
// SIWS message checks, Wallet Standard discovery + adapter, the page wallet (connect → SIWS → session, refusal, restore,
// disconnect, signAndSend), the JSON-RPC sender and the auth API client. Signatures are real ed25519 (node:crypto).
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {
    parseSiws, siwsProblem, createStandardRegistry, standardAdapter, isSolanaStandardWallet, createWallet, accountAdapter,
    firstSignature, readCompactU16, wireOf, signatureBytes, standardChain, b58encode, b58decode, utf8, STORAGE_SLOT, TX_MAX_BYTES,
    friendlyError, injectedAdapter, walletId, shortAddress, KNOWN_WALLETS,
} from '../../resources/js/sol-wallet/core.mjs';
import {createRpc, createRelayRpc, createNoSendRpc} from '../../resources/js/sol-wallet/rpc.mjs';
import {createAuthApi} from '../../resources/js/sol-wallet/api.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const HOST = 'solana.flovatar.test';

function keypair() {
    const {publicKey, privateKey} = crypto.generateKeyPairSync('ed25519');
    const raw = publicKey.export({format: 'der', type: 'spki'}).subarray(-32);
    return {address: b58encode(raw), sign: (bytes) => new Uint8Array(crypto.sign(null, Buffer.from(bytes), privateKey)), publicKey};
}
const verify = (kp, message, sig) => crypto.verify(null, Buffer.from(message), kp.publicKey, Buffer.from(sig));

/** same template as App\Support\SolanaLogin::message */
function siws(host, address, nonce, issued, chainId = 'devnet') {
    return host + ' wants you to sign in with your Solana account:\n' + address + '\n\n'
        + 'Sign in to Flovatar. This is free and sends no transaction.\n\n'
        + 'URI: https://' + host + '\nVersion: 1\nChain ID: ' + chainId + '\nNonce: ' + nonce + '\nIssued At: ' + issued;
}
const isoNow = () => new Date().toISOString().replace(/\.\d+Z$/, 'Z');

/** a Wallet Standard wallet backed by a node keypair (like Phantom's) */
function fakeStandardWallet(kp, {name = 'Phantom', reject = false, chains = ['solana:mainnet', 'solana:devnet']} = {}) {
    const listeners = [];
    const account = {address: kp.address, publicKey: b58decode(kp.address), chains, features: []};
    const w = {
        version: '1.0.0', name, icon: 'data:image/svg+xml;base64,AA==', chains, accounts: [],
        calls: [],
        features: {
            'standard:connect': {version: '1.0.0', connect: async (opts) => { w.calls.push(['connect', opts]); w.accounts = [account]; return {accounts: [account]}; }},
            'standard:disconnect': {version: '1.0.0', disconnect: async () => { w.calls.push(['disconnect']); w.accounts = []; }},
            'standard:events': {version: '1.0.0', on: (ev, cb) => { listeners.push(cb); return () => {}; }},
            'solana:signMessage': {version: '1.0.0', signMessage: async ({account: a, message}) => {
                w.calls.push(['signMessage', a.address]);
                if (reject) { throw new Error('User rejected the request.'); }
                return [{signedMessage: message, signature: kp.sign(message)}];
            }},
            'solana:signTransaction': {version: '1.0.0', signTransaction: async ({transaction, chain}) => {
                w.calls.push(['signTransaction', chain]);
                const out = Uint8Array.from(transaction);
                out.set(kp.sign(transaction.subarray(65)), 1);
                return [{signedTransaction: out}];
            }},
        },
        emit: (accounts) => listeners.forEach((cb) => cb({accounts})),
    };
    return w;
}

/** fake /api/v2/auth that issues SIWS challenges and verifies them like the server */
function fakeApi(kps, {chainId = 'devnet'} = {}) {
    const st = {pending: null, session: null, calls: []};
    return {
        st,
        async nonce(address) { st.calls.push('nonce'); st.pending = {address, message: siws(HOST, address, 'n' + crypto.randomBytes(8).toString('hex'), isoNow(), chainId)}; return {chain: 'solana', authenticated: !!st.session, address: st.session, ...st.pending}; },
        async login(address, signature) {
            st.calls.push('login');
            const p = st.pending; st.pending = null;
            const kp = kps.find((k) => k.address === address);
            const ok = !!p && p.address === address && !!kp && verify(kp, utf8(p.message), b58decode(signature));
            if (ok) { st.session = address; }
            return {result: ok, address: ok ? address : null, chain: 'solana'};
        },
        async me() { st.calls.push('me'); return {chain: 'solana', authenticated: !!st.session, address: st.session}; },
        async logout() { st.calls.push('logout'); st.session = null; return {result: true}; },
    };
}
const memory = () => { const d = {}; return {getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, removeItem: (k) => { delete d[k]; }, d}; };

/** an unsigned "transaction": compact-u16 1 + 64 zero bytes + message bytes */
const unsignedTx = (msgLen = 40) => { const t = new Uint8Array(1 + 64 + msgLen); t[0] = 1; for (let i = 65; i < t.length; i++) { t[i] = i & 0xff; } return t; };
/** a well-formed unsigned v0 transaction (1 signer = `payer`, one instruction): its blockhash can be refreshed */
const realTx = (payer) => Uint8Array.from([1, ...new Array(64).fill(0), 0x80, 1, 0, 1, 2, ...b58decode(payer), ...crypto.randomBytes(32),
    ...crypto.randomBytes(32), 1, 1, 1, 0, 1, 7, 0]);

// ------------------------------------------------------------------------------------------------ SIWS

test('SIWS: parses the server message; only spec fields; right host/address/cluster/version/age', () => {
    const kp = keypair();
    const m = siws(HOST, kp.address, 'abcdefgh12345678', isoNow());
    const p = parseSiws(m);
    assert.equal(p.domain, HOST);
    assert.equal(p.address, kp.address);
    assert.equal(p.statement, 'Sign in to Flovatar. This is free and sends no transaction.');
    assert.deepEqual(Object.keys(p.fields), ['URI', 'Version', 'Chain ID', 'Nonce', 'Issued At']);
    const opts = {host: HOST, address: kp.address, chainId: 'devnet'};
    assert.equal(siwsProblem(m, opts), '');
    assert.match(siwsProblem(m, {...opts, host: 'evil.example'}), /another site/);
    assert.match(siwsProblem(m, {...opts, address: keypair().address}), /another address/);
    assert.match(siwsProblem(m, {...opts, chainId: 'mainnet'}), /another cluster/);
    assert.match(siwsProblem(m.replace('Version: 1', 'Version: 2'), opts), /version/);
    assert.match(siwsProblem(m + '\nCluster: devnet', opts), /unexpected field.*Cluster/);
    assert.match(siwsProblem(m.replace('URI: https://' + HOST, 'URI: https://other'), opts), /URI/);
    assert.match(siwsProblem(siws(HOST, kp.address, 'abcdefgh12345678', '2020-01-01T00:00:00Z'), opts), /too old/);
    assert.match(siwsProblem('hello', opts), /malformed/);
    assert.equal(parseSiws(''), null);
    // local serve with a port: domain = host:port, URI = the page origin
    const local = siws('127.0.0.1:8941', kp.address, 'abcdefgh12345678', isoNow()).replace('URI: https://127.0.0.1:8941', 'URI: http://127.0.0.1:8941');
    assert.equal(siwsProblem(local, {host: '127.0.0.1:8941', origin: 'http://127.0.0.1:8941', address: kp.address, chainId: 'devnet'}), '');
    assert.match(siwsProblem(local, {host: '127.0.0.1:8941', origin: 'https://127.0.0.1:8941', address: kp.address, chainId: 'devnet'}), /URI/);
});

test('helpers: standardChain, compact-u16, firstSignature, wireOf, signatureBytes, ids', () => {
    assert.equal(standardChain('devnet'), 'solana:devnet');
    assert.equal(standardChain('mainnet-beta'), 'solana:mainnet');
    assert.equal(standardChain('localnet'), 'solana:localnet');
    assert.deepEqual(readCompactU16(Uint8Array.from([0x7f]), 0), [127, 1]);
    assert.deepEqual(readCompactU16(Uint8Array.from([0x80, 0x01]), 0), [128, 2]);
    assert.deepEqual(readCompactU16(Uint8Array.from([0xff, 0xff, 0x03]), 0), [65535, 3]);
    const tx = unsignedTx();
    assert.equal(firstSignature(tx), null);
    tx.set(new Uint8Array(64).fill(7), 1);
    assert.equal(firstSignature(tx), b58encode(new Uint8Array(64).fill(7)));
    assert.equal(wireOf(tx), tx);
    assert.deepEqual(wireOf({version: 0, serialize: () => Uint8Array.from([1, 2])}), Uint8Array.from([1, 2]));
    let legacyOpts = null;
    assert.deepEqual(wireOf({serialize: (o) => { legacyOpts = o; return [3]; }}), Uint8Array.from([3]));
    assert.deepEqual(legacyOpts, {requireAllSignatures: false, verifySignatures: false});
    assert.deepEqual(wireOf('AQI='), Uint8Array.from([1, 2]));
    assert.throws(() => wireOf(42), /needs a transaction/);
    assert.equal(signatureBytes({signature: new Uint8Array(64)}).length, 64);
    assert.equal(signatureBytes({data: new Array(64).fill(1)}).length, 64);
    assert.throws(() => signatureBytes({signature: new Uint8Array(10)}), /did not return a signature/);
    assert.equal(walletId('Backpack Wallet'), 'backpack-wallet');
    assert.equal(shortAddress('So11111111111111111111111111111111111111112'), 'So11…1112');
    assert.equal(friendlyError(new Error('User rejected the request.')), 'You cancelled in your wallet. Nothing was sent.');
});

// ------------------------------------------------------------------------------------------------ Wallet Standard

test('Wallet Standard registry: wallets registering before and after the app; only Solana wallets with connect + sign', () => {
    const win = new EventTarget();
    win.CustomEvent = CustomEvent;
    const kp = keypair();
    const early = fakeStandardWallet(kp, {name: 'Phantom'});
    // a wallet loaded before us listens for app-ready (what @wallet-standard/wallet does)
    win.addEventListener('wallet-standard:app-ready', (e) => e.detail.register(early));
    let changes = 0;
    const reg = createStandardRegistry(win, () => { changes++; });
    assert.deepEqual(reg.list().map((w) => w.name), ['Phantom']);
    // a wallet loaded after us dispatches register-wallet with a callback
    const late = fakeStandardWallet(keypair(), {name: 'Solflare'});
    win.dispatchEvent(new CustomEvent('wallet-standard:register-wallet', {detail: (api) => api.register(late)}));
    const evm = fakeStandardWallet(keypair(), {name: 'EVM only', chains: ['eip155:1']});
    win.dispatchEvent(new CustomEvent('wallet-standard:register-wallet', {detail: (api) => api.register(evm)}));
    // a broken wallet must not break the page
    win.dispatchEvent(new CustomEvent('wallet-standard:register-wallet', {detail: () => { throw new Error('boom'); }}));
    assert.deepEqual(reg.list().map((w) => w.name), ['Phantom', 'Solflare']);
    assert.equal(changes, 3);
    assert.equal(isSolanaStandardWallet(evm), false);
    assert.equal(isSolanaStandardWallet({chains: ['solana:devnet'], features: {'standard:connect': {}}}), false);
});

test('standard adapter: connect, signMessage (verifiable), signTransaction on the site cluster, events, disconnect', async () => {
    const kp = keypair();
    const w = fakeStandardWallet(kp);
    const a = standardAdapter(w, 'devnet');
    assert.equal(a.id, 'phantom');
    assert.equal(await a.connect(), kp.address);
    await a.connect({silent: true});
    assert.deepEqual(w.calls[1], ['connect', {silent: true}]);
    const sig = await a.signMessage(utf8('hello'));
    assert.equal(verify(kp, utf8('hello'), sig), true);
    const signed = await a.signTransaction(unsignedTx());
    assert.ok(firstSignature(signed));
    assert.deepEqual(w.calls.find((c) => c[0] === 'signTransaction'), ['signTransaction', 'solana:devnet']);
    let seen = 'x';
    a.onChange((addr) => { seen = addr; });
    w.emit([]);
    assert.equal(seen, null);
    await a.disconnect();
    assert.deepEqual(w.calls.at(-1), ['disconnect']);
});

test('injected adapter (old providers): connect + signMessage + signTransaction through toTx', async () => {
    const kp = keypair();
    const provider = {
        publicKey: null,
        async connect() { this.publicKey = {toBase58: () => kp.address}; return {publicKey: this.publicKey}; },
        async signMessage(bytes) { return {signature: kp.sign(bytes)}; },
        async signTransaction(tx) { return {serialize: () => Uint8Array.from([9, ...tx.raw])}; },
    };
    const a = injectedAdapter({id: 'solflare', name: 'Solflare'}, provider, async (wire) => ({raw: wire}));
    assert.equal(await a.connect(), kp.address);
    assert.equal(verify(kp, utf8('x'), await a.signMessage(utf8('x'))), true);
    assert.deepEqual(await a.signTransaction(Uint8Array.from([1, 2])), Uint8Array.from([9, 1, 2]));
});

// ------------------------------------------------------------------------------------------------ page wallet

function setup({reject = false, chainId = 'devnet', storage = memory()} = {}) {
    const kp = keypair();
    const w = fakeStandardWallet(kp, {reject});
    const adapter = standardAdapter(w, 'devnet');
    const api = fakeApi([kp], {chainId});
    const sent = [];
    // the relay of ./send.mjs: {call (read RPC), broadcast}; every status read = confirmed
    const rpc = {
        async call(method, params) {
            if (method === 'getLatestBlockhash') { return {value: {blockhash: b58encode(crypto.randomBytes(32)), lastValidBlockHeight: 2000}}; }
            if (method === 'getBlockHeight') { return 1000; }
            if (method === 'getSignatureStatuses') { sent.push('confirm:' + params[0][0]); return {value: [{confirmationStatus: 'confirmed', err: null}]}; }
            throw new Error('unexpected ' + method);
        },
        async broadcast(wire) { sent.push(wire); return firstSignature(wire); },
    };
    const wallet = createWallet({adapters: () => [adapter], api, rpc, host: HOST, chainId: 'devnet', storage, sendTimers: {sleep: async () => {}}});
    return {kp, w, adapter, api, rpc, sent, wallet, storage};
}

test('connect → SIWS → server session; snapshot + change events; remembered in storage', async () => {
    const {kp, api, wallet, storage} = setup();
    const snaps = [];
    wallet.on('change', (s) => snaps.push(s));
    assert.equal(await wallet.connect('phantom'), kp.address);
    assert.equal(wallet.address, kp.address);
    assert.equal(wallet.signedIn, true);
    assert.equal(api.st.session, kp.address);
    assert.deepEqual(api.st.calls, ['nonce', 'login']);
    const last = snaps.at(-1);
    assert.deepEqual(last.wallet, {id: 'phantom', name: 'Phantom', kind: 'standard'});
    assert.equal(last.signedIn, true);
    assert.ok(snaps.some((s) => s.status === 'signing'));
    assert.deepEqual(JSON.parse(storage.getItem(STORAGE_SLOT)), {wallet: 'phantom', session: kp.address});
});

test('refused signature: wallet stays connected, not signed in; signIn() later works', async () => {
    const s = setup({reject: true});
    await assert.rejects(s.wallet.connect('phantom'), /User rejected/);
    assert.equal(s.wallet.address, s.kp.address);
    assert.equal(s.wallet.signedIn, false);
    assert.equal(s.api.st.session, null);
    s.w.features['solana:signMessage'].signMessage = async ({message}) => [{signature: s.kp.sign(message)}];
    await s.wallet.signIn();
    assert.equal(s.wallet.signedIn, true);
});

test('a challenge for another host or cluster is never signed', async () => {
    const s = setup({chainId: 'mainnet'});
    await assert.rejects(s.wallet.connect('phantom'), /another cluster/);
    assert.equal(s.w.calls.some((c) => c[0] === 'signMessage'), false);
    assert.equal(s.api.st.session, null);
});

test('restore: no saved state = no request; saved session + trusted wallet = quiet reconnect, no new signature', async () => {
    const fresh = setup();
    await fresh.wallet.restore();
    assert.deepEqual(fresh.api.st.calls, []);

    const s = setup();
    await s.wallet.connect('phantom');
    // next page load: same storage + server session, new wallet object
    const adapter2 = standardAdapter(s.w, 'devnet');
    const wallet2 = createWallet({adapters: () => [adapter2], api: s.api, rpc: s.rpc, host: HOST, chainId: 'devnet', storage: s.storage});
    s.api.st.calls.length = 0;
    const snap = await wallet2.restore();
    assert.equal(snap.signedIn, true);
    assert.deepEqual(s.api.st.calls, ['me']);
    assert.deepEqual(s.w.calls.filter((c) => c[0] === 'connect').at(-1), ['connect', {silent: true}]);
    assert.equal(s.w.calls.filter((c) => c[0] === 'signMessage').length, 1);

    // server session gone (expired): the wallet reconnects but is not signed in
    s.api.st.session = null;
    const wallet3 = createWallet({adapters: () => [standardAdapter(s.w, 'devnet')], api: s.api, rpc: s.rpc, host: HOST, chainId: 'devnet', storage: s.storage});
    const snap3 = await wallet3.restore();
    assert.equal(snap3.address, s.kp.address);
    assert.equal(snap3.signedIn, false);
});

test('disconnect: server logout + wallet disconnect + storage cleared; account switch drops the session', async () => {
    const s = setup();
    await s.wallet.connect('phantom');
    const other = keypair();
    s.w.emit([{address: other.address}]);
    assert.equal(s.wallet.address, other.address);
    assert.equal(s.wallet.signedIn, false, 'another account in the wallet is not the signed-in one');
    await s.wallet.disconnect();
    assert.equal(s.wallet.address, null);
    assert.equal(s.api.st.session, null);
    assert.ok(s.api.st.calls.includes('logout'));
    assert.deepEqual(s.w.calls.at(-1), ['disconnect']);
    assert.deepEqual(JSON.parse(s.storage.getItem(STORAGE_SLOT)), {wallet: null, session: null});
});

test('signMessage / signAndSend: wallet signs, page sends to the site RPC and confirms; size limit 1232 B', async () => {
    const s = setup();
    await assert.rejects(s.wallet.signAndSend(unsignedTx()), /Connect a wallet first/);
    await s.wallet.connect('phantom');
    const sig = await s.wallet.signMessage('free text');
    assert.equal(verify(s.kp, utf8('free text'), sig), true);
    const stale = realTx(s.kp.address);
    const txid = await s.wallet.signAndSend(stale);
    assert.ok(txid);
    assert.equal(s.sent.length, 2);
    assert.equal(s.sent[1], 'confirm:' + txid);
    assert.notDeepEqual(s.sent[0].subarray(1 + 64 + 1 + 3 + 1 + 64, 1 + 64 + 1 + 3 + 1 + 96), stale.subarray(1 + 64 + 1 + 3 + 1 + 64, 1 + 64 + 1 + 3 + 1 + 96), 'fresh blockhash');
    assert.equal(verify(s.kp, s.sent[0].subarray(65), s.sent[0].subarray(1, 65)), true);
    await assert.rejects(s.wallet.signAndSend(unsignedTx(TX_MAX_BYTES)), /too large/);
    assert.equal(s.wallet.snapshot().status, 'idle');
});

test('email account adapter: loads the Privy package once, signs through it; load failure is tagged', async () => {
    const kp = keypair();
    let loads = 0;
    const provider = {
        async init() {}, async restore() { return null; }, async sendCode() {}, async verifyCode() { return {}; },
        async ensureWallet() { return kp.address; }, session: () => ({address: kp.address}),
        async signMessage(bytes) { return kp.sign(bytes); }, async signTransaction(wire) { return wire; }, async logout() {},
    };
    let cfg = null;
    const a = accountAdapter({appId: 'app', chunk: '/x.js', loginMethods: ['email']}, 'localnet', async () => { loads++; return {createPrivyProvider: (c) => { cfg = c; return provider; }}; });
    assert.equal(await a.connect(), kp.address);
    await a.connect();
    assert.equal(loads, 1);
    assert.equal(cfg.cluster, 'devnet', 'Privy has no localnet: devnet');
    assert.equal(verify(kp, utf8('m'), await a.signMessage(utf8('m'))), true);
    const broken = accountAdapter({appId: 'app', chunk: '/x.js'}, 'devnet', async () => { throw new Error('404'); });
    await assert.rejects(broken.connect(), (e) => e.load === true && /did not load/.test(e.message));
});

// ------------------------------------------------------------------------------------------------ RPC + API

test('rpc: sendTransaction base64 + preflight, confirm polls until confirmed, chain error and timeout', async () => {
    const calls = [];
    let polls = 0;
    const fetchImpl = async (url, opts) => {
        const body = JSON.parse(opts.body);
        calls.push(body.method);
        let result = null;
        if (body.method === 'sendTransaction') { assert.equal(body.params[1].encoding, 'base64'); result = 'SIG'; }
        if (body.method === 'getSignatureStatuses') { polls++; result = {value: [polls < 3 ? null : {confirmationStatus: 'confirmed', err: null}]}; }
        return {status: 200, json: async () => ({jsonrpc: '2.0', id: body.id, result})};
    };
    const rpc = createRpc('https://api.devnet.solana.com', {fetchImpl, sleep: async () => {}});
    assert.equal(await rpc.send(Uint8Array.from([1, 2, 3])), 'SIG');
    await rpc.confirm('SIG');
    assert.equal(polls, 3);
    const failing = createRpc('x', {fetchImpl: async () => ({json: async () => ({result: {value: [{err: {InstructionError: [0, 'Custom']}}]}})}), sleep: async () => {}});
    await assert.rejects(failing.confirm('S'), /failed on chain/);
    const slow = createRpc('x', {fetchImpl: async () => ({json: async () => ({result: {value: [null]}})}), sleep: async () => {}, timeoutMs: -1});
    await assert.rejects(slow.confirm('S'), /not confirmed in time/);
    const rpcErr = createRpc('x', {fetchImpl: async () => ({json: async () => ({error: {code: -32002, message: 'Transaction simulation failed', data: {logs: ['log1']}}})})});
    await assert.rejects(rpcErr.send(Uint8Array.from([1])), (e) => e.code === -32002 && e.logs[0] === 'log1');
});

/** wire bytes with one non-zero signature (compact-u16 count = 1, 64 B signature, then a dummy message) */
const signedWire = (fill = 7) => Uint8Array.from([1, ...new Array(64).fill(fill), 0x80, 1, 2, 3]);

test('relay rpc: send POSTs {tx} to the server relay, confirm polls the server RPC; never a public RPC', async () => {
    const seen = [];
    let polls = 0;
    const fetchImpl = async (url, opts) => {
        const body = JSON.parse(opts.body);
        seen.push(url);
        if (url === '/sol/api/send') { assert.ok(typeof body.tx === 'string' && body.tx.length > 80); return {status: 200, json: async () => ({signature: 'SIG'})}; }
        assert.equal(url, '/sol/api/rpc');
        assert.equal(body.method, 'getSignatureStatuses');
        polls++;
        return {status: 200, json: async () => ({result: {value: [polls < 2 ? null : {confirmationStatus: 'confirmed', err: null}]}})};
    };
    const rpc = createRelayRpc({send: '/sol/api/send', rpc: '/sol/api/rpc'}, {fetchImpl, sleep: async () => {}});
    assert.equal(await rpc.send(signedWire()), 'SIG');
    await rpc.confirm('SIG');
    assert.deepEqual([...new Set(seen)], ['/sol/api/send', '/sol/api/rpc']);
    assert.ok(seen.every((u) => !/^https?:/.test(u)), 'same-origin relay only');

    // refused by the guard / preflight (422): an error with the logs, no lookup
    const refused = createRelayRpc({send: '/s', rpc: '/r'}, {fetchImpl: async (url) => {
        assert.equal(url, '/s');
        return {status: 422, json: async () => ({error: 'Transaction simulation failed', data: {logs: ['l1']}})};
    }, sleep: async () => {}});
    await assert.rejects(refused.send(signedWire()), (e) => /simulation failed/.test(e.message) && e.logs[0] === 'l1');
});

test('relay rpc broadcast (send.mjs): {tx, skipPreflight: true}; 422 = refused (nothing sent), 429/5xx = transient', async () => {
    const bodies = [];
    const answer = (status, json) => async (url, opts) => { bodies.push([url, JSON.parse(opts.body)]); return {status, json: async () => json}; };
    const ok = createRelayRpc({send: '/sol/api/send', rpc: '/sol/api/rpc'}, {fetchImpl: answer(200, {signature: 'SIG'})});
    assert.equal(await ok.broadcast(signedWire()), 'SIG');
    assert.equal(bodies[0][0], '/sol/api/send');
    assert.equal(bodies[0][1].skipPreflight, true);
    await assert.rejects(createRelayRpc({send: '/s', rpc: '/r'}, {fetchImpl: answer(422, {error: 'refused: instruction outside the allowed programs'})}).broadcast(signedWire()),
        (e) => e.refused === true && /refused/.test(e.message));
    for (const st of [429, 503]) {
        await assert.rejects(createRelayRpc({send: '/s', rpc: '/r'}, {fetchImpl: answer(st, {error: 'x'})}).broadcast(signedWire()), (e) => e.transient === true && !e.refused);
    }
});

test('relay rpc: a lost answer (429 / 5xx / network) is checked against the chain before failing', async () => {
    const wire = signedWire(9);
    const expected = firstSignature(wire);
    // 429 from the relay, but the transaction is on chain: success with its own signature
    let landed = createRelayRpc({send: '/s', rpc: '/r'}, {fetchImpl: async (url) => (url === '/s'
        ? {status: 429, json: async () => ({message: 'Too Many Attempts.'})}
        : {status: 200, json: async () => ({result: {value: [{confirmationStatus: 'processed', err: null}]}})}), sleep: async () => {}});
    assert.equal(await landed.send(wire), expected);
    // network error on send, found on the second look
    let looks = 0;
    landed = createRelayRpc({send: '/s', rpc: '/r'}, {fetchImpl: async (url) => {
        if (url === '/s') { throw new TypeError('Failed to fetch'); }
        looks++;
        return {status: 200, json: async () => ({result: {value: [looks < 2 ? null : {confirmationStatus: 'confirmed', err: null}]}})};
    }, sleep: async () => {}});
    assert.equal(await landed.send(wire), expected);
    // 429 and really not on chain: a clear "wait a minute" error
    const lost = createRelayRpc({send: '/s', rpc: '/r'}, {fetchImpl: async (url) => (url === '/s'
        ? {status: 429, json: async () => ({})}
        : {status: 200, json: async () => ({result: {value: [null]}})}), sleep: async () => {}, lostMs: -1});
    await assert.rejects(lost.send(wire), (e) => e.transient && /wait a minute/.test(e.message));
    // confirm rides over a transient relay error (429 on the RPC proxy)
    let n = 0;
    const bumpy = createRelayRpc({send: '/s', rpc: '/r'}, {fetchImpl: async () => (++n === 1
        ? {status: 429, json: async () => ({error: {code: 429, message: 'Too Many Attempts.'}})}
        : {status: 200, json: async () => ({result: {value: [{confirmationStatus: 'finalized', err: null}]}})}), sleep: async () => {}});
    assert.equal((await bumpy.confirm('S')).confirmationStatus, 'finalized');
    // no relay on the page: sending is refused
    await assert.rejects(createNoSendRpc().send(wire), /not available on this page/);
});

test('auth api: GET nonce with the address; POST with a CSRF token from /csrf-token, one retry on 419', async () => {
    const seen = [];
    let tokens = 0;
    let first = true;
    const fetchImpl = async (url, opts) => {
        seen.push([opts.method || 'GET', url.replace(/\?t=\d+/, '?t='), opts.headers && opts.headers['X-CSRF-TOKEN']]);
        if (url.startsWith('/csrf-token')) { tokens++; return {ok: true, status: 200, json: async () => ({token: 'tok' + tokens})}; }
        if (url.endsWith('/login') && first) { first = false; return {ok: false, status: 419, json: async () => ({message: 'CSRF token mismatch.'})}; }
        if (url.includes('/nonce')) { return {ok: true, status: 200, json: async () => ({nonce: 'n'})}; }
        if (url.endsWith('/me')) { return {ok: false, status: 500, json: async () => ({message: 'Server Error'})}; }
        return {ok: true, status: 200, json: async () => ({result: true})};
    };
    const api = createAuthApi('/api/v2/auth', {fetchImpl});
    await api.nonce('Addr+1');
    assert.deepEqual(seen[0], ['GET', '/api/v2/auth/nonce?address=Addr%2B1', undefined]);
    assert.deepEqual(await api.login('A', 'S'), {result: true});
    assert.deepEqual(seen.filter((s) => s[1] === '/api/v2/auth/login').map((s) => s[2]), ['tok1', 'tok2']);
    await assert.rejects(api.me(), (e) => e.status === 500 && e.message === 'Server Error');
});

test('bundle hygiene: no static web3.js import in the wallet bundle, no BigInt **, FlovatarWallet API complete', () => {
    const src = ['index.js', 'core.mjs', 'rpc.mjs', 'api.mjs'].map((f) => fs.readFileSync(path.join(root, 'resources/js/sol-wallet', f), 'utf8')).join('\n');
    assert.equal(/^import[^;]*from\s+['"]@solana\/web3\.js['"]/m.test(src), false, 'web3.js only through the lazy import (old injected wallets)');
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    assert.equal(/\S\s*\*\*\s*\S/.test(code), false);
    const index = fs.readFileSync(path.join(root, 'resources/js/sol-wallet/index.js'), 'utf8');
    for (const k of ['connect(', 'disconnect:', 'get address()', 'signMessage:', 'signAndSend:', 'signTransaction:', 'signIn:', 'wallets:', 'on:']) {
        assert.ok(index.includes(k), 'FlovatarWallet.' + k);
    }
    assert.ok(index.includes("window.Alpine.data('solWallet'"));
    const mix = fs.readFileSync(path.join(root, 'webpack.mix.js'), 'utf8');
    assert.ok(mix.includes("mix.js('resources/js/sol-wallet/index.js', 'js/sol-wallet.js')"));
});

test('MetaMask leads the picker (Luca 16 Dec): standard wallet only, opens in the MetaMask app on phones', () => {
    assert.deepEqual(KNOWN_WALLETS.map((w) => w.id), ['metamask', 'phantom', 'solflare', 'backpack']);
    const mm = KNOWN_WALLETS[0];
    assert.equal(walletId('MetaMask'), 'metamask', 'the id of its Wallet Standard registration');
    assert.equal(mm.injected({ethereum: {isMetaMask: true}}), null, 'never the EVM provider');
    assert.equal(mm.deeplink('https://solana.flovatar.com/portal?x=1'), 'https://metamask.app.link/dapp/solana.flovatar.com/portal?x=1');
});
