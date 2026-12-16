/**
 * Wallet of the Solana host (docs/SOLANA-SITE.md §Wallet): pure logic, no DOM. The browser entry (./index.js) wires it to
 * the page as `window.FlovatarWallet` and the v2 navigation (partials/v2/sol-wallet.blade.php).
 *
 *   wallets     MetaMask / Phantom / Solflare / Backpack (and any other Solana wallet) found through the Wallet Standard
 *               (`wallet-standard:register-wallet` / `wallet-standard:app-ready` events), the old injected providers
 *               (window.phantom.solana, window.solflare, window.backpack) as a fallback, and the Solana account made
 *               with an email code (Privy embedded wallet, the portal's own package, resources/portal-privy).
 *   sign-in     Sign In With Solana against /api/v2/auth/* (App\Support\SolanaLogin): nonce -> the wallet signs the
 *               message (free, no transaction) -> POST login -> Laravel session.
 *   send        signAndSend(tx): the wallet signs, the site's server relay broadcasts (rpc.mjs createRelayRpc:
 *               /sol/api/send through the server's RPC, so every wallet lands on the site's cluster and no public RPC
 *               rate limit can report a landed transaction as failed) and the page waits for confirmation. Plain v0
 *               transactions without lookup tables (Privy/Phantom social wallets refuse ALTs), at most 1232 bytes.
 *
 * Unit tests: tests/js/sol-wallet.test.mjs.
 */
import {b58encode, b58decode, isSolanaAddress} from '../portal/core.mjs';
import {signSendConfirm} from './send.mjs';

export {b58encode, b58decode, isSolanaAddress};

export const TX_MAX_BYTES = 1232;
// localStorage slot of the wallet choice + session address (a storage name, not a secret)
export const STORAGE_SLOT = 'flovatar.sol-wallet.v1';

/** Wallets the picker always lists (install links when missing); others found through the standard are added after. */
export const KNOWN_WALLETS = [
    // MetaMask (Luca 16 Dec: first in the list): Solana through the Wallet Standard only (registered as "MetaMask"; its
    // window.ethereum is EVM, never used here). Mobile: open this page in the MetaMask app's browser.
    {id: 'metamask', name: 'MetaMask', site: 'https://metamask.io/download/',
        deeplink: (url) => 'https://metamask.app.link/dapp/' + String(url).replace(/^https?:\/\//, ''),
        injected: () => null},
    {id: 'phantom', name: 'Phantom', site: 'https://phantom.com/download',
        deeplink: (url, origin) => 'https://phantom.app/ul/browse/' + encodeURIComponent(url) + '?ref=' + encodeURIComponent(origin),
        injected: (w) => (w.phantom && w.phantom.solana && w.phantom.solana.isPhantom ? w.phantom.solana : null)},
    {id: 'solflare', name: 'Solflare', site: 'https://solflare.com/download',
        deeplink: (url, origin) => 'https://solflare.com/ul/v1/browse/' + encodeURIComponent(url) + '?ref=' + encodeURIComponent(origin),
        injected: (w) => (w.solflare && w.solflare.isSolflare ? w.solflare : null)},
    {id: 'backpack', name: 'Backpack', site: 'https://backpack.app/download', deeplink: null,
        injected: (w) => (w.backpack ? (w.backpack.solana || w.backpack) : null)},
];

export const walletId = (name) => String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'wallet';
export const shortAddress = (a, head = 4, tail = 4) => (a ? (String(a).length > head + tail + 1 ? String(a).slice(0, head) + '…' + String(a).slice(-tail) : String(a)) : '');

/** SIWS chain for the Wallet Standard (`solana:devnet` …) from the site cluster. */
export function standardChain(cluster) {
    const c = String(cluster || 'devnet').toLowerCase();
    if (c === 'mainnet' || c === 'mainnet-beta') { return 'solana:mainnet'; }
    if (c === 'testnet') { return 'solana:testnet'; }
    if (c === 'localnet' || c === 'localhost') { return 'solana:localnet'; }
    return 'solana:devnet';
}

// ------------------------------------------------------------------------------------------------ SIWS message

const SIWS_HEAD = / wants you to sign in with your Solana account:$/;
const SIWS_FIELDS = ['URI', 'Version', 'Chain ID', 'Nonce', 'Issued At'];

/** Parses a SIWS message (ABNF of the Sign In With Solana spec, the fields this site uses). Null when malformed. */
export function parseSiws(message) {
    const lines = String(message || '').split('\n');
    if (lines.length < 4 || !SIWS_HEAD.test(lines[0])) { return null; }
    const out = {domain: lines[0].replace(SIWS_HEAD, ''), address: lines[1], statement: null, fields: {}};
    let i = 2;
    if (lines[i] !== '') { return null; }
    i++;
    if (lines[i] !== undefined && !/^[A-Za-z ]+: /.test(lines[i])) {
        out.statement = lines[i];
        i++;
        if (lines[i] !== '') { return null; }
        i++;
    }
    for (; i < lines.length; i++) {
        const m = /^([A-Za-z ]+): (.*)$/.exec(lines[i]);
        if (!m) { return null; }
        out.fields[m[1]] = m[2];
    }
    return out;
}

/**
 * Checks a server challenge before the wallet signs it: right domain (this page's host[:port]), right origin, right
 * address, the cluster's Chain ID, version 1, only spec fields, issued recently. Returns '' when fine, else the reason.
 */
export function siwsProblem(message, {host, origin = null, address, chainId, now = Date.now(), maxAgeMs = 10 * 60 * 1000}) {
    const p = parseSiws(message);
    if (!p) { return 'malformed sign-in message'; }
    if (p.domain !== host) { return 'sign-in message for another site (' + p.domain + ')'; }
    if (p.address !== address) { return 'sign-in message for another address'; }
    const extra = Object.keys(p.fields).filter((k) => !SIWS_FIELDS.includes(k));
    if (extra.length) { return 'unexpected field in the sign-in message: ' + extra.join(', '); }
    if (p.fields.URI !== (origin || 'https://' + host)) { return 'sign-in message URI does not match this site'; }
    if (p.fields.Version !== '1') { return 'sign-in message version is not 1'; }
    if (chainId && p.fields['Chain ID'] !== chainId) { return 'sign-in message for another cluster (' + p.fields['Chain ID'] + ')'; }
    if (!p.fields.Nonce || p.fields.Nonce.length < 8) { return 'sign-in message without a nonce'; }
    const issued = Date.parse(p.fields['Issued At'] || '');
    if (!Number.isFinite(issued) || Math.abs(now - issued) > maxAgeMs) { return 'sign-in message is too old'; }
    return '';
}

// ------------------------------------------------------------------------------------------------ bytes

export const utf8 = (s) => new TextEncoder().encode(String(s));

export function toBase64(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i++) { s += String.fromCharCode(bytes[i]); }
    return typeof btoa === 'function' ? btoa(s) : Buffer.from(bytes).toString('base64');
}

export function fromBase64(str) {
    if (typeof atob !== 'function') { return Uint8Array.from(Buffer.from(String(str), 'base64')); }
    const bin = atob(String(str));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) { out[i] = bin.charCodeAt(i); }
    return out;
}

/** Signature bytes from the shapes wallets return ({signature}, Uint8Array, number[], Buffer-like {data}). */
export function signatureBytes(r) {
    const s = r && r.signature !== undefined ? r.signature : r;
    let out = null;
    if (s instanceof Uint8Array) { out = s; } else if (Array.isArray(s)) { out = Uint8Array.from(s); } else if (s && Array.isArray(s.data)) { out = Uint8Array.from(s.data); }
    if (!out || out.length !== 64) { throw new Error('The wallet did not return a signature.'); }
    return out;
}

/** compact-u16 at `offset` -> [value, bytesRead] (Solana wire format). */
export function readCompactU16(bytes, offset = 0) {
    let value = 0;
    for (let i = 0; i < 3; i++) {
        const b = bytes[offset + i];
        if (b === undefined) { throw new Error('truncated transaction'); }
        value |= (b & 0x7f) << (7 * i);
        if ((b & 0x80) === 0) { return [value, i + 1]; }
    }
    throw new Error('bad compact-u16');
}

/** The transaction id (base58 of the first signature) of serialized wire bytes; null while unsigned. */
export function firstSignature(wire) {
    const [n, len] = readCompactU16(wire, 0);
    if (n < 1 || wire.length < len + 64) { return null; }
    const sig = wire.slice(len, len + 64);
    return sig.every((b) => b === 0) ? null : b58encode(sig);
}

/** Serialized bytes of whatever the caller passed: wire bytes, a web3.js (Versioned)Transaction, base64 text. */
export function wireOf(tx) {
    if (tx instanceof Uint8Array) { return tx; }
    if (tx && typeof tx.serialize === 'function') {
        const out = tx.version !== undefined ? tx.serialize() : tx.serialize({requireAllSignatures: false, verifySignatures: false});
        return out instanceof Uint8Array ? out : Uint8Array.from(out);
    }
    if (Array.isArray(tx)) { return Uint8Array.from(tx); }
    if (typeof tx === 'string') { return fromBase64(tx); }
    throw new Error('signAndSend needs a transaction (wire bytes or a web3.js transaction).');
}

// ------------------------------------------------------------------------------------------------ Wallet Standard

/** Is this Wallet Standard wallet a Solana wallet we can use (connect + sign messages or transactions)? */
export function isSolanaStandardWallet(w) {
    if (!w || !w.features || !Array.isArray(w.chains)) { return false; }
    return w.chains.some((c) => String(c).startsWith('solana:')) && !!w.features['standard:connect']
        && !!(w.features['solana:signMessage'] || w.features['solana:signTransaction']);
}

/**
 * Wallet Standard app side: answers wallets that register before or after us. `onChange` runs on every new wallet.
 * (The protocol: wallets dispatch `wallet-standard:register-wallet` with a callback; the app dispatches
 * `wallet-standard:app-ready` with {register}. Both orders work.)
 */
export function createStandardRegistry(win, onChange = () => {}) {
    const wallets = [];
    const api = {
        register(...list) {
            for (const w of list) { if (w && !wallets.includes(w)) { wallets.push(w); } }
            onChange();
            return () => { for (const w of list) { const i = wallets.indexOf(w); if (i >= 0) { wallets.splice(i, 1); } } onChange(); };
        },
    };
    if (win && win.addEventListener) {
        win.addEventListener('wallet-standard:register-wallet', (e) => { try { e.detail(api); } catch (err) { /* a broken wallet must not break the page */ } });
        try {
            const Ev = win.CustomEvent || CustomEvent;
            win.dispatchEvent(new Ev('wallet-standard:app-ready', {detail: api}));
        } catch (err) { /* no events */ }
    }
    return {api, list: () => wallets.filter(isSolanaStandardWallet)};
}

/** Adapter for a Wallet Standard wallet. All adapters: {id, name, icon, kind, connect, signMessage, signTransaction, disconnect, onChange}. */
export function standardAdapter(w, cluster) {
    let account = null;
    const chain = standardChain(cluster);
    const pick = (accounts) => (accounts || []).find((a) => isSolanaAddress(a.address)) || null;
    return {
        id: walletId(w.name), name: w.name, icon: w.icon || null, kind: 'standard',
        async connect({silent = false} = {}) {
            const r = await w.features['standard:connect'].connect(silent ? {silent: true} : undefined);
            account = pick((r && r.accounts) || w.accounts);
            if (!account) { throw new Error(w.name + ' did not share a Solana account.'); }
            return account.address;
        },
        async signMessage(bytes) {
            const f = w.features['solana:signMessage'];
            if (!f) { throw new Error(w.name + ' cannot sign messages.'); }
            const out = await f.signMessage({account, message: bytes});
            return signatureBytes(Array.isArray(out) ? out[0] : out);
        },
        async signTransaction(wire) {
            const f = w.features['solana:signTransaction'];
            if (!f) { throw new Error(w.name + ' cannot sign this transaction.'); }
            const out = await f.signTransaction({account, transaction: wire, chain});
            const r = Array.isArray(out) ? out[0] : out;
            if (!r || !(r.signedTransaction instanceof Uint8Array)) { throw new Error(w.name + ' did not return the signed transaction.'); }
            return r.signedTransaction;
        },
        onChange(cb) {
            const ev = w.features['standard:events'];
            if (!ev) { return () => {}; }
            return ev.on('change', (props) => { if (props && props.accounts) { const a = pick(props.accounts); account = a; cb(a ? a.address : null); } });
        },
        async disconnect() { const f = w.features['standard:disconnect']; account = null; if (f) { try { await f.disconnect(); } catch (e) { /* ignore */ } } },
    };
}

/** Adapter for an old injected provider (no Wallet Standard). `toTx(wire)` builds the provider's transaction object. */
export function injectedAdapter(def, provider, toTx) {
    let address = null;
    const asAddress = (pk) => (pk ? (pk.toBase58 ? pk.toBase58() : String(pk)) : null);
    return {
        id: def.id, name: def.name, icon: null, kind: 'injected',
        async connect({silent = false} = {}) {
            const r = await provider.connect(silent ? {onlyIfTrusted: true} : undefined);
            address = asAddress((r && r.publicKey) || provider.publicKey);
            if (!address) { throw new Error(def.name + ' did not share an account.'); }
            return address;
        },
        async signMessage(bytes) {
            if (typeof provider.signMessage !== 'function') { throw new Error(def.name + ' cannot sign messages.'); }
            return signatureBytes(await provider.signMessage(bytes, 'utf8'));
        },
        async signTransaction(wire) {
            if (typeof provider.signTransaction !== 'function') { throw new Error(def.name + ' cannot sign this transaction.'); }
            const signed = await provider.signTransaction(await toTx(wire));
            return wireOf(signed);
        },
        onChange(cb) { if (provider.on) { provider.on('accountChanged', (pk) => { address = asAddress(pk); cb(address); }); } return () => {}; },
        async disconnect() { try { if (provider.disconnect) { await provider.disconnect(); } } catch (e) { /* ignore */ } address = null; },
    };
}

/**
 * Adapter for the Solana account (email code; Privy embedded wallet). `loader(chunkUrl)` imports the portal-privy package
 * (window.SOL_WALLET.privy.chunk); in QA a demo provider can be passed instead. `share(cfg, create)` may hand back a
 * provider the page already has for the same account (default: always its own).
 */
export function accountAdapter(boot, cluster, loader, share = (cfg, create) => create()) {
    let provider = null;
    let loading = null;
    const cfg = {appId: boot.appId, clientId: boot.clientId || '', cluster: cluster === 'localnet' ? 'devnet' : cluster, loginMethods: boot.loginMethods || ['email']};
    const load = () => {
        if (provider) { return Promise.resolve(provider); }
        if (!loading) {
            loading = (async () => {
                try {
                    // `share` (sol-account sharedAccountProvider): a page with another user of the same account (the
                    // Portal's step 1) gets ONE provider for both
                    const p = await share(cfg, async () => {
                        const mod = await loader(boot.chunk);
                        const made = mod.createPrivyProvider(cfg);
                        await made.init();
                        return made;
                    });
                    provider = p;
                    return p;
                } catch (e) {
                    loading = null;
                    const err = new Error('The sign-in script did not load');
                    err.load = true;
                    err.cause = e;
                    throw err;
                }
            })();
        }
        return loading;
    };
    return {
        id: 'email', name: 'Email (Solana account)', icon: null, kind: 'account',
        load,
        async restore() { const p = await load(); return p.restore(); },
        async sendCode(email) { const p = await load(); await p.sendCode(email); },
        async verifyCode(code) { const p = await load(); return p.verifyCode(code); },
        session: () => (provider && provider.session ? provider.session() : null),
        async connect() { const p = await load(); return p.ensureWallet(); },
        async signMessage(bytes) { const p = await load(); return signatureBytes(await p.signMessage(bytes)); },
        async signTransaction(wire) { const p = await load(); const out = await p.signTransaction(wire); return out instanceof Uint8Array ? out : Uint8Array.from(out); },
        onChange() { return () => {}; },
        async disconnect() { if (provider) { try { await provider.logout(); } catch (e) { /* ignore */ } } },
    };
}

// ------------------------------------------------------------------------------------------------ the wallet

export function friendlyError(e) {
    const m = String((e && e.message) || e || 'Something went wrong');
    if (/User rejected|rejected the request|declined|cancell?ed|denied|closed/i.test(m)) { return 'You cancelled in your wallet. Nothing was sent.'; }
    if (/insufficient lamports|no record of a prior credit|insufficient funds/i.test(m)) { return 'Not enough SOL in this wallet for the network fee and storage (rent).'; }
    if (/Blockhash not found|block height exceeded/i.test(m)) { return 'The transaction expired before it landed. Please try again.'; }
    return m.length > 240 ? m.slice(0, 240) + '…' : m;
}

/**
 * The page wallet behind window.FlovatarWallet.
 *   adapters()     -> current adapters (standard + injected + account), each {id, name, …}
 *   api            {nonce(address), login(address, signature), me(), logout()}  (/api/v2/auth on the Solana host)
 *   rpc            {send(wire), confirm(signature)}  (./rpc.mjs)
 *   host, origin, chainId  for the SIWS check (origin defaults to https://host); storage = localStorage-like
 */
export function createWallet({adapters, api, rpc, host, origin = null, chainId, storage = null, now = () => Date.now(), sendTimers = {}}) {
    const listeners = new Set();
    const state = {adapter: null, address: null, session: null, status: 'idle'};
    let unwatch = () => {};
    const read = () => { try { return JSON.parse((storage && storage.getItem(STORAGE_SLOT)) || '{}') || {}; } catch (e) { return {}; } };
    const write = (patch) => { try { if (storage) { storage.setItem(STORAGE_SLOT, JSON.stringify({...read(), ...patch})); } } catch (e) { /* private mode */ } };
    const emit = () => { const snap = wallet.snapshot(); for (const f of [...listeners]) { try { f(snap); } catch (e) { /* listener */ } } };
    const find = (id) => adapters().find((a) => a.id === id) || null;
    const setStatus = (s) => { state.status = s; emit(); };

    const wallet = {
        get address() { return state.address; },
        get session() { return state.session; },
        get walletName() { return state.adapter ? state.adapter.name : null; },
        get walletId() { return state.adapter ? state.adapter.id : null; },
        get signedIn() { return !!state.address && state.session === state.address; },
        snapshot() {
            return {address: state.address, session: state.session, signedIn: wallet.signedIn, status: state.status,
                wallet: state.adapter ? {id: state.adapter.id, name: state.adapter.name, kind: state.adapter.kind} : null};
        },
        on(event, cb) { if (event === 'change') { listeners.add(cb); return () => listeners.delete(cb); } return () => {}; },

        /** Connects the wallet `id` (and signs in unless {signIn: false}). Resolves with the address. */
        async connect(id, {signIn = true, silent = false} = {}) {
            const a = find(id);
            if (!a) { throw new Error('This wallet is not available in this browser.'); }
            setStatus('connecting');
            try {
                const address = await a.connect({silent});
                if (!isSolanaAddress(address)) { throw new Error('The wallet returned an invalid address.'); }
                if (state.adapter && state.adapter !== a) { unwatch(); }
                state.adapter = a;
                state.address = address;
                if (state.session && state.session !== address) { state.session = null; }
                write({wallet: a.id});
                unwatch = a.onChange((next) => {
                    if (!next) { wallet.disconnect({keepSession: true}); return; }
                    if (next !== state.address) { state.address = next; emit(); }
                }) || (() => {});
            } finally {
                state.status = 'idle';
            }
            emit();
            if (signIn && !wallet.signedIn) { await wallet.signIn(); }
            return state.address;
        },

        /** SIWS: server nonce -> the wallet signs (free) -> server session. */
        async signIn() {
            if (!state.adapter || !state.address) { throw new Error('Connect a wallet first.'); }
            setStatus('signing');
            try {
                const c = await api.nonce(state.address);
                const problem = siwsProblem(c.message, {host, origin, address: state.address, chainId, now: now()});
                if (problem) { throw new Error('Sign-in refused: ' + problem + '.'); }
                const sig = await state.adapter.signMessage(utf8(c.message));
                const r = await api.login(state.address, b58encode(sig));
                if (!r || !r.result) { throw new Error((r && r.message) || 'The signature was not accepted.'); }
                state.session = r.address;
                write({session: r.address});
            } finally {
                state.status = 'idle';
            }
            emit();
            return state.session;
        },

        /** Back from an earlier visit: the server session (if any) and, quietly, the wallet that made it. */
        async restore() {
            const saved = read();
            if (!saved.wallet && !saved.session) { return wallet.snapshot(); }
            try {
                const me = await api.me();
                state.session = me && me.authenticated ? me.address : null;
            } catch (e) { state.session = null; }
            write({session: state.session});
            const a = saved.wallet ? find(saved.wallet) : null;
            if (a) {
                try {
                    if (a.kind === 'account') {
                        const s = await a.restore();
                        if (s && s.address) { await wallet.connect(a.id, {signIn: false}); }
                    } else {
                        await wallet.connect(a.id, {signIn: false, silent: true});
                    }
                } catch (e) { /* stays disconnected; the server session (if any) is still shown */ }
            }
            if (!state.address && state.session) { state.address = state.session; }
            emit();
            return wallet.snapshot();
        },

        async disconnect({keepSession = false} = {}) {
            unwatch();
            unwatch = () => {};
            const a = state.adapter;
            state.adapter = null;
            state.address = null;
            if (!keepSession) {
                try { await api.logout(); } catch (e) { /* signed out locally anyway */ }
                state.session = null;
                write({wallet: null, session: null});
            }
            if (a) { await a.disconnect(); }
            emit();
        },

        /** Signs any message (string or bytes) with the connected wallet: Uint8Array(64). */
        async signMessage(message) {
            if (!state.adapter) { throw new Error('Connect a wallet first.'); }
            return state.adapter.signMessage(typeof message === 'string' ? utf8(message) : message);
        },

        /** The connected wallet signs `tx`; nothing is sent. Signed wire bytes. */
        async signTransaction(tx) {
            if (!state.adapter) { throw new Error('Connect a wallet first.'); }
            const wire = wireOf(tx);
            if (wire.length > TX_MAX_BYTES) { throw new Error('This transaction is too large (' + wire.length + ' bytes, max ' + TX_MAX_BYTES + ').'); }
            return state.adapter.signTransaction(wire);
        },

        /**
         * Sign with the wallet, broadcast to the site's cluster, wait for confirmation. Resolves with the signature.
         * ./send.mjs signSendConfirm: fresh blockhash right before the wallet, our own compute-unit price (Phantom then
         * opens at once instead of estimating a fee on the public devnet RPC), ONE wallet request (a wallet that
         * answers after expiry gets one clear "took longer than the network allows… nothing was charged"),
         * skipPreflight + re-broadcast of the same bytes until confirmed or provably expired (TxExpiredError).
         *   tx       a transaction (wire bytes / web3.js; single signer: its blockhash is refreshed) or a builder
         *            async ({blockhash, lastValidBlockHeight}) => transaction
         *   opts     {confirm = true, relay = this site's /sol/api relay ({call, broadcast}), onStatus(stage, text),
         *            onSent(signature), check(signedWire, unsignedWire)}
         */
        async signAndSend(tx, {confirm = true, relay = null, onStatus = null, onSent = null, check = null} = {}) {
            if (!state.adapter) { throw new Error('Connect a wallet first.'); }
            if (typeof tx !== 'function') {
                const size = wireOf(tx).length;
                if (size > TX_MAX_BYTES) { throw new Error('This transaction is too large (' + size + ' bytes, max ' + TX_MAX_BYTES + ').'); }
            }
            const via = relay || rpc;
            setStatus('signing');
            try {
                const out = await signSendConfirm({
                    rpc: via, broadcast: (wire) => via.broadcast(wire),
                    sign: (wire) => wallet.signTransaction(wire),
                    ...(typeof tx === 'function' ? {build: tx} : {tx}),
                    check, confirm, walletName: (state.adapter && state.adapter.name) || '', ...sendTimers,
                    onStatus: (stage, text) => { if (onStatus) { onStatus(stage, text); } },
                    onSent: (sig) => { if (onSent) { onSent(sig); } },
                });
                return out.signature;
            } finally {
                setStatus('idle');
            }
        },
    };
    return wallet;
}
