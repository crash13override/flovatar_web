/**
 * FUB on Solana pages (resources/views/solfub/*, docs/SOLANA-FUB.md). Loaded BEFORE app.js on those pages only; it
 * registers three Alpine components and uses app.js's Alpine.
 *
 *   solfubHome          /fub          FUBs on chain + the signed-in creator's drafts
 *   solfubStudio(id)    /fub/studio   draft editor -> Commit (creator burns vouchers, binds an island) -> operator sync
 *                                     -> Publish (creator checks the manifest rebuilt from the program's events against
 *                                     the draft and signs it with the terms hash) -> manage
 *   solfubShow(ref)     /fub/{id}     the F.U.N. builder: pick one item per layer, pay ĐUST, mint
 *
 * Every chain write is a plain v0 transaction without lookup tables, simulated read-only first, signed by the user's
 * wallet (Solana account made with an email code, Phantom, Solflare, Backpack) and broadcast by this page to the site's cluster (devnet).
 * `?mock=1` = demo: ./mock.mjs replaces the wallet, the chain and the site API; nothing is signed or sent.
 */
import {PublicKey} from '@solana/web3.js';
import {Buffer} from 'buffer';
import * as C from './client.mjs';
import {createChain} from './chain.mjs';
import {attachmentAccounts, readIslandLink} from './attachment.mjs';
import {islandPreference, pickIsland} from './island-pick.mjs';
import {verifyPublish, publishBlockers, opLabel} from './plan.mjs';
import {createApi} from './api.mjs';
import {WALLETS, extensionWallet, faceWallet} from './wallet.mjs';
import {createDemo, createDemoWallet, DEMO_BUYER, DEMO_WALLET} from './mock.mjs';
import {accountErrorMessage, reportAccountError, parseLoginMethods, devicePasskeyCapable, shouldOfferPasskey, passkeyOfferSkipped, skipPasskeyOffer, isEmail, createDemoAccount} from '../sol-account/account.mjs';
import {sha256, hex} from './sha256.mjs';
import {b58encode} from '../portal/core.mjs';
import {machineMixin} from './machine.mjs';
import {precheckSvg, fmtDust as fmtWholeDust, RARITIES} from '../fub/util.mjs';
import party from 'party-js';
import {buildProgress, buildSteps, buildFunLine, fmtElapsed, BUILD_FUN} from './build-wait.mjs';

const BOOT = window.SOLFUB || {};
const QUERY = new URLSearchParams(window.location.search);
const MOCK = QUERY.has('mock') && QUERY.get('mock') !== '0';
const SPEED = Number(QUERY.get('speed')) || 1;
// /builder/fub?island=<asset> (the island page's "Build a FUB here"): that island is preselected at Commit
const ISLAND_PREF = islandPreference(window.location.search, (() => { try { return window.sessionStorage; } catch (e) { return null; } })());
const DEC = BigInt(BOOT.dustDecimals || 8);
let UNIT = 1n;
for (let i = 0n; i < DEC; i++) { UNIT *= 10n; } // (no ** on BigInt: the build transpiles it to Math.pow)
const STORE = MOCK ? 'flovatar.solfub.demo' : 'flovatar.solfub';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const enc = (s) => new TextEncoder().encode(s);

let demo = null;
const getDemo = () => (demo ||= createDemo({speed: SPEED}));
const api = MOCK ? null : createApi();
const backend = () => (MOCK ? getDemo().api : api);
let realChain = null;
const chainOf = () => (MOCK ? getDemo().chain : (realChain ||= createChain({rpc: BOOT.rpc, programId: BOOT.programId, cluster: BOOT.cluster})));

// ------------------------------------------------------------------------------------------------ formatting
export const fmtDust = (units) => {
    const u = BigInt(units || 0);
    const whole = u / UNIT, frac = u % UNIT;
    const f = frac ? '.' + frac.toString().padStart(Number(DEC), '0').replace(/0+$/, '').slice(0, 4) : '';
    return 'Đ' + whole.toLocaleString('en-US') + f;
};
const fmtBytes = (n) => (n >= 1024 ? (n / 1024).toFixed(1) + ' KB' : n + ' B');
const short = (a) => (a ? String(a).slice(0, 4) + '…' + String(a).slice(-4) : '');
const pct = (a, b) => (b ? Math.min(100, Math.round((a / b) * 100)) : 0);
function explorerTx(sig) {
    if (!sig || /^demo/.test(sig)) { return null; }
    const cl = BOOT.cluster === 'localnet' ? 'custom&customUrl=' + encodeURIComponent(BOOT.rpc) : BOOT.cluster;
    return (BOOT.explorer || 'https://explorer.solana.com') + '/tx/' + sig + '?cluster=' + cl;
}
function explorerAddr(a) {
    if (!a || MOCK) { return null; }
    const cl = BOOT.cluster === 'localnet' ? 'custom&customUrl=' + encodeURIComponent(BOOT.rpc) : BOOT.cluster;
    return (BOOT.explorer || 'https://explorer.solana.com') + '/address/' + a + '?cluster=' + cl;
}
const artUrl = (sha) => '/fub-content/sol/item/' + sha + '.svg';
const composeUrl = (hashes) => '/fub-content/sol/compose.svg?h=' + hashes.join(',');
function errText(e) {
    const pe = C.programError(e && (e.logs || e.err || e.message || e));
    if (pe) { return pe.text; }
    const m = String((e && e.message) || e || 'Something went wrong');
    if (/User rejected|rejected the request|cancell?ed|denied/i.test(m)) { return 'You cancelled in your wallet. Nothing was sent.'; }
    if (/insufficient lamports|Attempt to debit an account but found no record of a prior credit|insufficient funds for (fee|rent)/i.test(m)) { return 'Not enough SOL in this wallet for the network fee and storage (rent). Add some devnet SOL and try again.'; }
    if (/Blockhash not found|block height exceeded/i.test(m)) { return 'The transaction expired before it landed. Please try again.'; }
    return m.length > 240 ? m.slice(0, 240) + '…' : m;
}
function store() { try { return JSON.parse(window.localStorage.getItem(STORE) || '{}') || {}; } catch (e) { return {}; } }
function remember(patch) { try { window.localStorage.setItem(STORE, JSON.stringify({...store(), ...patch})); } catch (e) { /* private mode */ } }

// ------------------------------------------------------------------------------------------------ wallet mixin
const faceDef = BOOT.privy && BOOT.privy.appId && BOOT.privy.chunk ? BOOT.privy : null;
const walletInstances = {};

/**
 * On the Solana site host the page has the site's wallet (window.FlovatarWallet, resources/js/sol-wallet,
 * docs/SOLANA-SITE.md §Wallet): FUB uses it as its only wallet (same picker, same connection) and the site sign-in
 * (SIWS) is also the studio session (App\Support\SolanaLogin sets solfub.wallet). Demo pages keep their own wallet.
 */
const useSite = () => !MOCK && !!window.FlovatarWallet;
/**
 * The site session can outlive the wallet connection (a new tab, a locked extension): the address is known but no wallet
 * is connected to sign. Open the site picker and wait until a wallet is connected again (60 s).
 */
async function ensureSiteAdapter() {
    const fw = window.FlovatarWallet;
    if (!fw || (fw.snapshot().wallet && fw.snapshot().address)) { return; }
    window.dispatchEvent(new CustomEvent('sol-wallet-open', {detail: {notice: 'Reconnect your wallet to sign.'}}));
    for (let i = 0; i < 120; i++) {
        await sleep(500);
        if (fw.snapshot().wallet && fw.snapshot().address) { return; }
    }
    throw new Error('Connect your wallet (top right) to sign, then try again.');
}
function siteWallet() {
    const fw = window.FlovatarWallet;
    return {
        id: 'site', kind: 'site',
        get name() { return fw.walletName || 'Solana wallet'; },
        get address() { return fw.address; },
        available: () => true,
        connect: () => fw.connect(),
        signMessage: async (bytes) => { await ensureSiteAdapter(); return fw.signMessage(bytes); },
        signTransaction: async (tx) => { await ensureSiteAdapter(); return fw.signTransaction(tx); },
        onChange(cb) { fw.on('change', (s) => cb(s.address || null)); },
        disconnect: () => fw.disconnect(),
    };
}

function walletById(id) {
    if (walletInstances[id]) { return walletInstances[id]; }
    if (id === 'site') { return (walletInstances.site = siteWallet()); }
    if (id === 'demo') { return (walletInstances.demo = createDemoWallet({speed: SPEED})); }
    if (id === 'privy') {
        const cluster = BOOT.cluster === 'localnet' ? 'devnet' : BOOT.cluster;
        // ?mock=1: the demo Solana account (never signs), same flow as the real one
        return (walletInstances.privy = MOCK
            ? faceWallet({chunk: 'demo', appId: 'demo'}, cluster, async () => ({createPrivyProvider: () => createDemoAccount({address: DEMO_WALLET, speed: SPEED, storage: (() => { try { return window.sessionStorage; } catch (e) { return null; } })()})}))
            : faceWallet(faceDef, cluster, undefined, parseLoginMethods(faceDef ? faceDef.loginMethods : 'email')));
    }
    const def = WALLETS.find((w) => w.id === id);
    return (walletInstances[id] = extensionWallet(def));
}

/** copy the mixin's property descriptors (getters stay getters) under the component's own keys */
function withWallet(obj) {
    const mix = Object.getOwnPropertyDescriptors(walletMixin());
    for (const k of Object.keys(mix)) { if (!(k in obj)) { Object.defineProperty(obj, k, mix[k]); } }
    return obj;
}

function walletMixin() {
    return {
        MOCK, BOOT, fmtDust, fmtBytes, short, pct, explorerTx, explorerAddr, artUrl,
        wallet: null,          // {id, name, address}
        signedIn: null,        // server session wallet (studio only)
        walletOpen: false, walletBusy: '', walletError: '',
        // the Solana account (Privy). stage: '' (= the email screen) | code. passkey: platform authenticator here.
        face: {can: !!faceDef || MOCK, stage: '', email: '', code: '', sent: '', busy: '', passkey: false, offer: false, offerBusy: false, offerError: '', offerDone: false},
        facePasskeyCheck: devicePasskeyCapable({mock: MOCK, query: new URLSearchParams(window.location.search)}),
        get walletChoices() {
            if (MOCK) { return [{id: 'demo', name: 'Demo wallet', available: true}]; }
            return WALLETS.map((w) => ({id: w.id, name: w.name, available: !!w.provider(), site: w.site, deeplink: w.deeplink ? w.deeplink(window.location.href) : null}));
        },
        openWallets() {
            this.walletError = '';
            if (useSite()) { this.connectWith('site'); return; } // the site picker (window.FlovatarWallet)
            this.walletOpen = true; this.facePasskeyCheck.then((v) => { this.face.passkey = v; });
        },
        async connectWith(id) {
            this.walletError = '';
            this.walletBusy = 'Connecting…';
            try {
                const w = walletById(id);
                const address = await w.connect();
                this.wallet = {id, name: w.name, address};
                remember({wallet: id});
                this.walletOpen = false;
                if (w.onChange && !w.__followed) {
                    w.__followed = true;
                    w.onChange((a) => {
                        if (id === 'site' && !a) { this.wallet = null; this.signedIn = null; this.onWalletChanged && this.onWalletChanged(); return; }
                        if (a && this.wallet && a !== this.wallet.address) { this.wallet = {...this.wallet, address: a}; this.onWalletChanged && this.onWalletChanged(); }
                    });
                }
                this.onWalletChanged && this.onWalletChanged();
                if (id === 'site') { await this.siteSession(); }
            } catch (e) {
                this.walletError = errText(e);
            } finally {
                this.walletBusy = '';
            }
        },
        // Solana account (portal Privy package): email -> code typed here -> account. Done. Face ID / passkey optional:
        // sign-in link on capable devices + "Add Face ID" card after an email sign-in (sol-account/account.mjs).
        faceFail(stage, e) { reportAccountError(stage, e); return accountErrorMessage(e, e && e.load ? 'load' : stage); },
        async faceWarm() { try { await walletById('privy').load(); } catch (e) { this.walletError = this.faceFail('load', e); } },
        async faceSend() {
            const email = String(this.face.email || '').trim();
            if (!isEmail(email)) { this.walletError = 'Type your email address.'; return; }
            this.walletError = '';
            this.face.busy = 'Sending the code…';
            try { await walletById('privy').sendCode(email); this.face.sent = email; this.face.code = ''; this.face.stage = 'code'; } catch (e) { this.walletError = this.faceFail('email', e); } finally { this.face.busy = ''; }
        },
        faceBack() { this.face.stage = ''; this.face.code = ''; this.walletError = ''; },
        async faceVerify() {
            const code = String(this.face.code || '').replace(/\D/g, '');
            if (code.length !== 6) { this.walletError = 'Type the 6 digits from the email.'; return; }
            this.walletError = '';
            this.face.busy = 'Checking…';
            try { await walletById('privy').verifyCode(code); } catch (e) { this.walletError = this.faceFail('code', e); this.face.busy = ''; return; }
            this.face.busy = 'Opening your Solana account…';
            try { await this.faceConnect('email'); } finally { this.face.busy = ''; }
        },
        async facePasskey() {
            if (!this.face.passkey) { return; }
            this.walletError = '';
            this.face.busy = 'Waiting for Face ID…';
            try { await walletById('privy').signInWithPasskey(); } catch (e) { this.walletError = this.faceFail('signin', e); this.face.busy = ''; return; }
            this.face.busy = 'Opening your Solana account…';
            try { await this.faceConnect('passkey'); } finally { this.face.busy = ''; }
        },
        /** Signed in with Privy: ensureWallet + make it the page's wallet; then maybe the optional "Add Face ID" card. */
        async faceConnect(method) {
            const w = walletById('privy');
            try {
                const address = await w.connect();
                this.wallet = {id: 'privy', name: w.name, address};
                remember({wallet: 'privy'});
                this.face.stage = '';
                this.face.code = '';
                const session = w.session();
                const capable = await this.facePasskeyCheck;
                this.face.offer = shouldOfferPasskey({method, passkeys: session ? session.passkeys : 0, capable, skipped: passkeyOfferSkipped()});
                this.face.offerDone = false; this.face.offerError = '';
                this.walletOpen = this.face.offer; // keep the dialog open only for the optional card
                this.onWalletChanged && this.onWalletChanged();
            } catch (e) {
                this.walletError = this.faceFail('wallet', e);
            }
        },
        /** "Add Face ID" (optional, straight from the click); a failure never signs the holder out. */
        async faceSavePasskey() {
            this.face.offerBusy = true; this.face.offerError = '';
            try { await walletById('privy').savePasskey(); this.face.offer = false; this.face.offerDone = true; } catch (e) { this.face.offerError = this.faceFail('passkey', e); } finally { this.face.offerBusy = false; }
        },
        faceSkip() { skipPasskeyOffer(); this.face.offer = false; this.face.offerError = ''; this.walletOpen = false; },
        async restoreWallet() {
            const last = store().wallet;
            if (MOCK) { return; }
            if (useSite()) {
                // the site wallet restores itself (nav component); follow it without opening any picker
                const sync = (s) => {
                    const was = this.wallet && this.wallet.address;
                    this.wallet = s && s.address ? {id: 'site', name: (s.wallet && s.wallet.name) || 'Solana wallet', address: s.address} : null;
                    if (!this.wallet) { this.signedIn = null; }
                    if ((this.wallet && this.wallet.address) !== was) { this.onWalletChanged && this.onWalletChanged(); }
                    if (s && s.signedIn) { this.siteSession(); }
                };
                if (!this.__siteFollow) { this.__siteFollow = true; window.addEventListener('sol-wallet-change', (e) => sync(e.detail)); }
                sync(window.FlovatarWallet.snapshot());
                return;
            }
            if (last === 'privy' && faceDef) { try { const s = await walletById('privy').restore(); if (s && s.address) { await this.connectWith('privy'); } } catch (e) { /* stays signed out */ } return; }
            const def = WALLETS.find((w) => w.id === last);
            if (def && def.provider() && def.provider().isConnected) { await this.connectWith(last); }
        },
        /** Site wallet signed in (SIWS): the server session also holds the FUB studio wallet; read it and load what needs it. */
        async siteSession() {
            if (!api || !window.FlovatarWallet.signedIn) { return; }
            try {
                const me = await api.me();
                if (me.wallet && me.wallet !== this.signedIn) { this.signedIn = me.wallet; if (this.afterSignIn) { await this.afterSignIn(); } }
            } catch (e) { /* signed out */ }
        },
        async disconnectWallet() {
            if (this.wallet) { await walletById(this.wallet.id).disconnect(); }
            this.wallet = null;
            remember({wallet: null});
        },
        /** read-only simulation first, then the wallet signs, then this page broadcasts */
        async signAndSend(tx, what) {
            const chain = chainOf();
            const sim = await chain.simulate(tx);
            if (sim.err) {
                const pe = C.programError(sim.logs) || C.programError(sim.err);
                const raw = JSON.stringify(sim.err);
                if (/AccountNotFound|InsufficientFundsForRent|insufficient/i.test(raw + sim.logs.join(' '))) { throw new Error('Not enough SOL in this wallet for the network fee and storage (rent). Add some devnet SOL and try again.'); }
                throw new Error(pe ? pe.text : (what + ' would fail on chain: ' + raw));
            }
            this.walletBusy = 'Confirm in your wallet…';
            const w = walletById(this.wallet.id);
            if (typeof chain.sendWithWallet !== 'function') {
                // demo chain (?mock=1): signs and "sends" in memory
                const wire = await w.signTransaction(tx);
                this.walletBusy = 'Sending to Solana ' + (BOOT.cluster || '') + '…';
                try { return await chain.sendSigned(wire); } finally { this.walletBusy = ''; }
            }
            // fresh blockhash right before the wallet, our compute-unit price, one wallet request, re-broadcast until confirmed
            try {
                return await chain.sendWithWallet({tx, sign: (t) => w.signTransaction(t), onStatus: (stage, text) => {
                    this.walletBusy = stage === 'sign' ? 'Confirm in your wallet…' : (stage === 'send' ? 'Sending to Solana ' + (BOOT.cluster || '') + '…' : text);
                }});
            } finally { this.walletBusy = ''; }
        },
    };
}

// ------------------------------------------------------------------------------------------------ home
function solfubHome() {
    return withWallet({
        loading: true, error: '', fubs: [], drafts: null, newName: '', config: null,
        async init() {
            try {
                if (MOCK) {
                    await seedPublishedDemo();
                    this.fubs = [{id: 1, address: getDemo().db.chain.fub, name: 'Orbit Pets', status: 'open', tier: 'common', minted: getDemo().db.chain.f.minted, maxSupply: 300, items: 6, layers: 3}];
                } else {
                    this.config = await chainOf().config();
                    this.fubs = await chainOf().listFubs();
                }
            } catch (e) { this.error = 'Could not read the FUB program on Solana ' + (BOOT.cluster || '') + ': ' + errText(e); }
            this.loading = false;
            if (!MOCK) {
                try { const me = await api.me(); this.signedIn = me.wallet; if (me.wallet) { this.drafts = (await api.drafts()).drafts; } } catch (e) { /* signed out */ }
            }
        },
        statusLabel: (s) => ({building: 'Under construction', open: 'Open', paused: 'Paused', closed: 'Closed'})[s] || s,
    });
}

// ------------------------------------------------------------------------------------------------ studio
function solfubStudio(draftId) {
    return withWallet({
        id: Number(draftId) || 0, lastSig: null, d: null, loading: false, error: '', notice: '', busy: '', tab: 'layers', drafts: [], newName: '',
        newLayer: {name: '', required: true}, formOpen: false, form: {}, formFile: null, picks: {}, dlg: null,
        assets: null, selVouchers: [], island: '', config: null,
        check: null, terms: false, termsOk: false, poll: null, ops: [],

        async init() {
            this.termsOk = BOOT.terms && hex(sha256(enc(BOOT.terms.text))) === BOOT.terms.hash;
            if (MOCK) {
                await this.connectWith('demo');
                return;
            }
            try { const me = await api.me(); this.signedIn = me.wallet; } catch (e) { this.signedIn = null; }
            await this.restoreWallet();
            if (this.signedIn) { await this.afterSignIn(); }
        },
        onWalletChanged() {
            if (MOCK) { this.signedIn = this.wallet.address; this.afterSignIn(); return; }
            if (this.signedIn && this.wallet && this.signedIn !== this.wallet.address) { this.signedIn = null; this.d = null; }
        },
        get needsSignIn() { return !MOCK && this.wallet && this.signedIn !== this.wallet.address; },
        async signIn() {
            this.error = '';
            this.walletBusy = 'Sign the message in your wallet (free, no transaction)…';
            try {
                if (this.wallet.id === 'site') {
                    // the site sign-in (SIWS) also opens the studio session (one signature for the whole site)
                    if (!window.FlovatarWallet.signedIn) { await window.FlovatarWallet.signIn(); }
                    const me = await api.me();
                    if (me.wallet !== this.wallet.address) { throw new Error('The sign-in did not reach the studio. Reload the page and try again.'); }
                    this.signedIn = me.wallet;
                    await this.afterSignIn();
                    return;
                }
                const c = await api.challenge(this.wallet.address);
                const sig = await walletById(this.wallet.id).signMessage(enc(c.message));
                await api.verify(this.wallet.address, b58encode(sig));
                this.signedIn = this.wallet.address;
                await this.afterSignIn();
            } catch (e) { this.error = errText(e); } finally { this.walletBusy = ''; }
        },
        async signOut() { if (!MOCK) { await api.logout().catch(() => {}); } this.signedIn = null; this.d = null; await this.disconnectWallet(); },
        async afterSignIn() {
            if (this.id) { await this.load(); return; }
            try { this.drafts = (await backend().drafts()).drafts; } catch (e) { this.error = errText(e); }
        },
        async createDraft() {
            const name = (this.newName || '').trim() || 'My FUB';
            await this.run('Creating your draft…', async () => {
                const d = await backend().create(name);
                if (MOCK) { this.id = d.id; this.setDraft(d); return; }
                window.location.href = '/fub/studio/' + d.id;
            });
        },
        async load() {
            this.loading = true;
            try { this.setDraft(await backend().show(this.id)); } catch (e) { this.error = errText(e); }
            this.loading = false;
        },
        setDraft(d) {
            this.d = d;
            for (const l of d.layers) {
                if (!d.items.some((i) => i.id === this.picks[l.key] && i.layer === l.key)) {
                    const first = d.items.find((i) => i.layer === l.key);
                    this.picks[l.key] = first ? first.id : null;
                }
            }
            if (d.fub && (d.syncState === 'pending' || d.syncState === 'running')) { this.startPoll(); }
        },
        startPoll() {
            if (this.poll || MOCK) { return; }
            this.poll = setInterval(async () => {
                try {
                    const d = await backend().show(this.id);
                    this.setDraft(d);
                    if (d.syncState === 'idle' || d.syncState === 'error') { clearInterval(this.poll); this.poll = null; }
                } catch (e) { /* keep polling */ }
            }, 5000);
        },
        async run(label, fn) {
            this.error = ''; this.notice = ''; this.busy = label;
            try { return await fn(); } catch (e) { this.error = errText(e); return null; } finally { this.busy = ''; }
        },
        // ---- state
        get committed() { return !!(this.d && this.d.fub); },
        get published() { return !!(this.d && this.d.status === 'published'); },
        get budget() { return this.d ? this.d.budget : {}; },
        itemsOf(key) { return this.d ? this.d.items.filter((i) => i.layer === key) : []; },
        itemImg(it) { return MOCK ? it.img : artUrl(it.sha256); },
        get previewUrl() {
            if (!this.d) { return ''; }
            const hs = this.d.layers.map((l) => this.d.items.find((i) => i.id === this.picks[l.key])).filter(Boolean);
            if (MOCK) { return hs.length ? hs[hs.length - 1].img : ''; }
            return hs.length ? composeUrl(hs.map((i) => i.sha256)) : '';
        },
        get previewLayers() { return this.d ? this.d.layers.map((l) => this.d.items.find((i) => i.id === this.picks[l.key])).filter(Boolean) : []; },
        pick(l, it) { this.picks[l.key] = this.picks[l.key] === it.id && !l.required ? null : it.id; },
        shuffle() { for (const l of this.d.layers) { const xs = this.itemsOf(l.key); this.picks[l.key] = xs.length ? xs[Math.floor(Math.random() * xs.length)].id : null; } },
        // ---- in-page confirm
        ask(o) { return new Promise((resolve) => { this.dlg = {...o, resolve}; }); },
        dlgClose(v) { const r = this.dlg && this.dlg.resolve; this.dlg = null; if (r) { r(v); } },
        // ---- editing
        async saveSettings(patch) { await this.run('Saving…', async () => this.setDraft(await backend().patch(this.id, patch))); },
        async addLayer() {
            if (!this.newLayer.name.trim()) { return; }
            await this.run('Adding layer…', async () => { this.setDraft(await backend().addLayer(this.id, {name: this.newLayer.name.trim(), required: this.newLayer.required})); this.newLayer.name = ''; });
        },
        async moveLayer(i, dir) {
            const keys = this.d.layers.map((l) => l.key);
            const j = i + dir;
            if (j < 0 || j >= keys.length) { return; }
            [keys[i], keys[j]] = [keys[j], keys[i]];
            await this.run('Reordering…', async () => this.setDraft(MOCK ? await backend().moveLayer(this.id, this.d.layers[i].key, dir) : await api.reorder(this.id, keys)));
        },
        async toggleRequired(l) { if (MOCK) { l.required = !l.required; return; } await this.run('Saving…', async () => this.setDraft(await api.updateLayer(this.id, l.key, {required: !l.required}))); },
        async deleteLayer(l) {
            if (!(await this.ask({title: 'Delete layer?', body: 'Delete “' + l.name + '” and its ' + this.itemsOf(l.key).length + ' item(s)?', ok: 'Delete', danger: true}))) { return; }
            await this.run('Deleting…', async () => this.setDraft(await backend().deleteLayer(this.id, l.key)));
        },
        openItem(it, layerKey) {
            this.formFile = null;
            this.form = it ? {id: it.id, layer: it.layer, name: it.name, description: it.description, rarity: it.rarity, price: it.price, max_mint: it.maxMint || '', curve_bps: it.curveBps || 0,
                price_cap: it.priceCap || '', large: it.large, supply: it.curveBps ? 'curve' : (it.maxMint ? 'capped' : 'unlimited')}
                : {id: null, layer: layerKey, name: '', description: '', rarity: 'common', price: 5, max_mint: '', curve_bps: 0, price_cap: '', large: false, supply: 'unlimited'};
            this.formOpen = true;
        },
        pickFile(ev) { this.formFile = ev.target.files && ev.target.files[0] ? ev.target.files[0] : null; },
        async saveItem() {
            const f = {...this.form};
            if (f.supply === 'unlimited') { f.max_mint = 0; f.curve_bps = 0; f.price_cap = 0; }
            if (f.supply === 'capped') { f.curve_bps = 0; f.price_cap = 0; }
            if (!f.id && !this.formFile && !MOCK) { this.error = 'Pick an SVG file for the new item.'; return; }
            await this.run('Saving item…', async () => { this.setDraft(await backend().saveItem(this.id, f, this.formFile)); this.formOpen = false; });
        },
        async deleteItem(it) {
            if (!(await this.ask({title: 'Delete item?', body: 'Delete “' + it.name + '”?', ok: 'Delete', danger: true}))) { return; }
            await this.run('Deleting…', async () => this.setDraft(await backend().deleteItem(this.id, it.id)));
        },
        // ---- commit
        async openCommit() {
            this.tab = 'commit';
            if (this.assets || !this.wallet) { return; }
            await this.run('Reading your vouchers and islands on Solana…', async () => {
                this.config = await chainOf().config();
                this.assets = await chainOf().walletAssets(this.wallet.address);
                this.island = pickIsland(this.assets.islands, ISLAND_PREF.take(), '');
            });
        },
        toggleVoucher(a) {
            const i = this.selVouchers.indexOf(a);
            if (i >= 0) { this.selVouchers.splice(i, 1); } else if (this.selVouchers.length < C.LIMITS.maxVouchers) { this.selVouchers.push(a); }
        },
        get capacity() {
            const vs = (this.assets ? this.assets.vouchers : []).filter((v) => this.selVouchers.includes(v.address));
            const counts = [0, 1, 2].map((t) => vs.filter((v) => C.TIER.indexOf(v.rarity) === t).length);
            const slots = counts.reduce((s, n, t) => s + n * C.LIMITS.slotsPerVoucher[t], 0);
            const mints = counts.reduce((s, n, t) => s + n * C.LIMITS.mintsPerVoucher[t], 0);
            const tier = slots < 125 ? 0 : slots < 625 ? 1 : 2;
            return {slots, mints, tier: C.TIER[tier], layers: C.LIMITS.maxLayers[tier], txs: vs.length > C.LIMITS.commitVouchersPerTx ? 2 : 1};
        },
        async commit() {
            const isl = this.assets.islands.find((i) => i.address === this.island);
            if (!isl || !this.selVouchers.length) { return; }
            const ok = await this.ask({title: 'Commit and burn?', body: 'Burn ' + this.selVouchers.length + ' voucher(s) and put your FUB building on ' + isl.name + '.',
                warn: 'This is permanent: the vouchers are burned and the building stays on this island for good, even if you sell it. One FUB per island.', ok: 'Commit and burn', danger: true});
            if (!ok) { return; }
            await this.run('Committing…', async () => {
                let fub, signature;
                if (MOCK) {
                    ({fub, signature} = await getDemo().chain.commit({creator: this.wallet.address, islandAddr: isl.address, voucherAddrs: this.selVouchers, name: this.d.name}));
                } else {
                    const cfg = this.config = await chainOf().config(true);
                    if (cfg.paused & C.PAUSE.COMMIT) { throw new Error('Commits are paused on chain right now.'); }
                    const requireLink = BOOT.cluster === 'devnet' || cfg.islandLayout.attachCpi;
                    let attach;
                    if (requireLink) {
                        if (!cfg.islandLayout.attachCpi) { throw new Error('Permanent Island linking is not enabled. No vouchers were burned.'); }
                        if (!cfg.operators.some(k => !k.equals(PublicKey.default))) { throw new Error('No draft operator is registered. No vouchers were burned.'); }
                        const stateKey = C.islandStatePda(isl.address, cfg.islandProgram);
                        const [ic, state] = await Promise.all([chainOf().islandsConfig(true), chainOf().conn.getAccountInfo(stateKey)]);
                        attach = attachmentAccounts(BOOT.programId, cfg, ic, isl.address, state);
                    }
                    const txCfg = chainOf().txCfg(cfg);
                    const first = this.selVouchers.slice(0, C.LIMITS.commitVouchersPerTx).map((a) => new PublicKey(a));
                    const rest = this.selVouchers.slice(C.LIMITS.commitVouchersPerTx).map((a) => new PublicKey(a));
                    const tx = C.buildV0NoAlt(this.wallet.address, await chainOf().blockhash(), [C.fubCommitIx(txCfg, this.wallet.address, isl.address, isl.state, first, this.d.name, attach)], C.CU.commit(first.length));
                    C.assertFits(tx);
                    signature = await this.signAndSend(tx, 'The commit');
                    fub = C.fubPda(isl.address, BOOT.programId).toBase58();
                    if (requireLink) {
                        this.lastSig = signature;
                        const s = await chainOf().conn.getAccountInfo(C.islandStatePda(isl.address, cfg.islandProgram));
                        const link = readIslandLink(cfg.islandProgram, isl.address, s);
                        if (link.fub.toBase58() !== fub) { throw new Error('Commit submitted. Island link not verified yet; keep the signature and do not burn again.'); }
                    }
                    if (rest.length) {
                        // Persist the successful permanent commit before a second, separately rejectable wallet prompt.
                        this.setDraft(await backend().linkCommit(this.id, {fub, signature, island: isl.address}));
                        this.busy = 'Absorbing the other ' + rest.length + ' voucher(s)…';
                        const tx2 = C.buildV0NoAlt(this.wallet.address, await chainOf().blockhash(), [C.fubAbsorbIx(txCfg, this.wallet.address, fub, rest)], C.CU.absorb(rest.length));
                        C.assertFits(tx2);
                        await this.signAndSend(tx2, 'The absorb');
                    }
                }
                this.notice = 'Committed on chain. Your FUB building now stands on ' + isl.name + '.';
                this.lastSig = signature;
                let d = null;
                for (let i = 0; i < 6 && !d; i++) {
                    try { d = await backend().linkCommit(this.id, {fub, signature, island: isl.address}); } catch (e) { if (i === 5) { throw e; } await sleep(2500); }
                }
                this.setDraft(d);
                this.tab = 'sync';
                if (MOCK) { await this.requestSync(); }
            });
        },
        // ---- operator sync
        async requestSync() {
            await this.run('Asking the operator to write your draft…', async () => {
                if (MOCK) {
                    this.ops = [];
                    this.setDraft({...this.d, syncState: 'running'});
                    this.setDraft(await getDemo().api.requestSync(this.id, (op) => { this.ops.unshift({label: opLabel(op), ok: true, signature: 'demo'}); }));
                    return;
                }
                this.setDraft(await api.requestSync(this.id));
                this.startPoll();
            });
            if (!MOCK) { try { this.config = this.config || await chainOf().config(); } catch (e) { /* shown elsewhere */ } }
        },
        get operatorCount() { return this.config ? (MOCK ? 1 : this.config.operators.length) : null; },
        get syncLog() { return MOCK ? this.ops : (this.d ? this.d.log || [] : []); },
        // ---- publish: rebuild the manifest from the program's events, compare with the draft, sign it with the terms hash
        async preflight() {
            this.tab = 'publish';
            this.check = null;
            await this.run('Checking your FUB on chain…', async () => {
                const d = await backend().show(this.id);
                this.setDraft(d);
                const chain = chainOf();
                const st = MOCK ? await chain.fub() : await chain.fub(d.fub);
                if (!st) { throw new Error('The FUB account was not found on chain.'); }
                const events = MOCK ? st.events : await chain.manifestEvents(d.fub);
                const v = verifyPublish(d.operatorDoc, st, events);
                const blockers = [...publishBlockers(st.f)];
                if (d.syncState !== 'idle') { blockers.unshift('Your latest changes are not on chain yet (' + d.syncState + ').'); }
                if (!this.termsOk) { blockers.push('The creator terms on this page do not match their hash. Reload the page.'); }
                this.check = {...v, blockers, manifestOnChain: Buffer.from(st.f.manifest).toString('hex'), items: st.f.items, layers: st.f.layers.length,
                    heaviest: C.heaviest(st.f), cap: C.composedCap(st.f), tier: st.f.tier,
                    opsText: v.ops.map((o) => describe(o, d))};
            });
        },
        get canPublish() { return this.check && this.check.ok && !this.check.blockers.length && this.terms && this.check.manifest === this.check.manifestOnChain; },
        async publish() {
            if (!this.canPublish) { return; }
            const ok = await this.ask({title: 'Publish for good?', body: 'You sign manifest ' + this.check.manifest.slice(0, 16) + '… and the creator terms. Minting opens right after.',
                warn: 'Publishing is final: published items, prices, supply rules and the layer order can never change.', ok: 'Sign and publish'});
            if (!ok) { return; }
            await this.run('Publishing…', async () => {
                let signature;
                if (MOCK) {
                    ({signature} = await getDemo().chain.publish({expectedManifest: this.check.manifest}));
                } else {
                    const cfg = await chainOf().config(true);
                    const tx = C.buildV0NoAlt(this.wallet.address, await chainOf().blockhash(),
                        [C.fubPublishIx(chainOf().txCfg(cfg), this.wallet.address, this.d.fub, Buffer.from(this.check.manifest, 'hex'), Buffer.from(BOOT.terms.hash, 'hex'))], C.CU.publish);
                    C.assertFits(tx);
                    signature = await this.signAndSend(tx, 'Publishing');
                }
                this.lastSig = signature;
                let d = null;
                for (let i = 0; i < 6 && !d; i++) {
                    try { d = await backend().linkPublish(this.id, {signature}); } catch (e) { if (i === 5) { throw e; } await sleep(2500); }
                }
                this.setDraft(d);
                this.notice = 'Published! Minting is open.';
                this.tab = 'manage';
            });
        },
        // ---- manage (creator powers that need only the creator's signature)
        async creatorAction(kind) {
            const labels = {pause: 'Pause minting', resume: 'Resume minting', close: 'Close for good'};
            if (kind === 'close' && !(await this.ask({title: 'Close for good?', body: 'No more F.U.N.s can be minted, ever.', ok: 'Close', danger: true}))) { return; }
            await this.run(labels[kind] + '…', async () => {
                if (MOCK) { this.notice = labels[kind] + ' (demo).'; return; }
                const cfg = await chainOf().config();
                const ix = {pause: C.fubPauseIx, resume: C.fubResumeIx, close: C.fubCloseIx}[kind](chainOf().txCfg(cfg), this.wallet.address, this.d.fub);
                const sig = await this.signAndSend(C.buildV0NoAlt(this.wallet.address, await chainOf().blockhash(), [ix]), labels[kind]);
                this.lastSig = sig;
                this.notice = labels[kind] + ': done.';
            });
        },
        async commitAdditions() {
            await this.run('Checking the new items on chain…', async () => {
                const d = await backend().show(this.id);
                const st = await chainOf().fub(d.fub);
                if (!st.f.staged) { throw new Error('There are no new items on chain to make live.'); }
                const v = verifyPublish(d.operatorDoc, st, await chainOf().manifestEvents(d.fub));
                if (!v.ok) { throw new Error(v.problems.join(' ')); }
                const chunks = [...new Set(st.records.map((r, i) => (r.state === 2 ? Math.floor(i / C.ITEMS_PER_CHUNK) : -1)).filter((c) => c >= 0))];
                const cfg = await chainOf().config();
                const tx = C.buildV0NoAlt(this.wallet.address, await chainOf().blockhash(), [C.fubCommitAdditionsIx(chainOf().txCfg(cfg), this.wallet.address, d.fub, Buffer.from(v.pending, 'hex'), chunks)]);
                C.assertFits(tx);
                this.lastSig = await this.signAndSend(tx, 'Making the new items live');
                this.setDraft(await api.linkAdditions(this.id));
                this.notice = 'The new items are live.';
            });
        },
    });
}

/** one manifest op in words for the publish review */
function describe(o, d) {
    const item = (id) => (d.operatorDoc.items.find((i) => Number(i.chainItemId) === Number(id)) || {}).name || ('item #' + id);
    switch (o.op) {
    case 'commit': return 'Commit: ' + o.vouchers + ' voucher(s), ' + o.slots + ' slots, ' + o.mintCap + ' mints, name “' + o.name + '”';
    case 'island': return 'Island ' + short(o.island);
    case 'absorb': return 'Absorb ' + o.added + ' voucher(s): ' + o.slots + ' slots';
    case 'info': return 'Name “' + o.name + '” + description ' + o.infoHash.slice(0, 8) + '…';
    case 'layers': return 'Layers: ' + o.layers.map((l) => l.key + (l.required ? '' : ' (optional)')).join(', ');
    case 'options': return 'Royalty ' + o.royaltyBps / 100 + ' %, ' + (o.unique ? 'every F.U.N. unique' : 'repeats allowed') + ', max ' + o.maxSupply + ', licence ' + o.license;
    case 'put': case 'replace': return (o.op === 'put' ? 'Item ' : 'Update ') + '#' + o.item + ' ' + item(o.item) + ': ' + fmtDust(o.price) + ', ' + fmtBytes(o.size) + ', art ' + o.sha256.slice(0, 8) + '…' + (o.pending ? ' (new, not live yet)' : '');
    case 'remove': return 'Remove #' + o.item;
    case 'royalty': return 'Royalty lowered to ' + o.royaltyBps / 100 + ' %';
    default: return o.op;
    }
}

/** ?mock=1 on /fub/<id> and /fub: a demo FUB that is already published */
async function seedPublishedDemo() {
    const dm = getDemo();
    if (dm.db.chain) { return; }
    const d = dm.seedDraft('Orbit Pets');
    const isl = (await dm.chain.walletAssets()).islands[0];
    const {fub, signature} = await dm.chain.commit({islandAddr: isl.address, voucherAddrs: [(await dm.chain.walletAssets()).vouchers[0].address], name: d.name});
    await dm.api.linkCommit(d.id, {fub, signature});
    await dm.api.requestSync(d.id);
    await dm.chain.publish({expectedManifest: Buffer.from(dm.db.chain.f.manifest).toString('hex')});
    await dm.api.linkPublish(d.id);
}

// ------------------------------------------------------------------------------------------------ builder + mint
/** plain (non-reactive) copy of the FUB header for the template */
function plainFub(f) {
    return {id: Number(f.id), status: f.status, statusCode: f.statusCode, suspended: f.suspended, tier: f.tier, unique: f.unique, minted: f.minted, maxSupply: f.maxSupply,
        royaltyBps: f.royaltyBps, creator: f.creator.toBase58(), payout: f.payout.toBase58(), layerCount: f.layerCount,
        island: f.island && f.island.toBase58 ? f.island.toBase58() : ''};
}

function solfubShow(ref) {
    let raw = null; // chain state (Buffers, PublicKeys) stays outside Alpine's reactive proxies
    return withWallet({
        ref: String(ref), address: null, st: null, layers: [], meta: null, config: null, loading: true, error: '', notice: '', picks: {}, busy: '',
        dust: null, lamports: null, minted: null, lastSig: null, payoutReady: true,
        async init() {
            await this.load();
            if (MOCK) { await this.connectWith('demo'); } else { await this.restoreWallet(); }
        },
        async load() {
            this.loading = true; this.error = '';
            try {
                if (MOCK) {
                    await seedPublishedDemo();
                    raw = await getDemo().chain.fub();
                    this.address = raw.fub;
                    const d = getDemo().db.drafts[0];
                    this.meta = {known: true, name: d.name, description: d.description, layers: d.layers, items: Object.fromEntries(d.items.filter((i) => i.chainItemId !== null).map((i) => [String(i.chainItemId), {name: i.name, img: i.img}]))};
                    this.config = await getDemo().chain.config();
                } else {
                    const chain = chainOf();
                    this.config = await chain.config();
                    this.address = /^[0-9]+$/.test(this.ref) ? await chain.fubAddressById(this.ref) : this.ref;
                    if (!this.address) { throw new Error('There is no FUB #' + this.ref + ' on Solana ' + BOOT.cluster + ' yet.'); }
                    raw = await chain.fub(this.address);
                    if (!raw) { throw new Error('FUB not found on chain.'); }
                    this.meta = await api.meta(this.address);
                    this.payoutReady = (await chain.dustOf(raw.f.payout)).exists;
                }
                this.layers = this.buildLayers();
                this.st = plainFub(raw.f);
                for (const l of this.layers) {
                    if (this.picks[l.key] === undefined || !l.items.some((i) => i.id === this.picks[l.key])) { this.picks[l.key] = l.required && l.items.length ? l.items[0].id : null; }
                }
            } catch (e) { this.error = errText(e); }
            this.loading = false;
        },
        onWalletChanged() { this.refreshBalance(); },
        async refreshBalance() {
            if (!this.wallet) { return; }
            if (MOCK) { this.dust = BigInt(getDemo().db.dust) * UNIT; this.lamports = 5e8; return; }
            try {
                const [d, l] = await Promise.all([chainOf().dustOf(this.wallet.address), chainOf().conn.getBalance(new PublicKey(this.wallet.address))]);
                this.dust = d.amount; this.lamports = l;
            } catch (e) { /* shown on mint */ }
        },
        get f() { return this.st; },
        get name() { return (this.meta && this.meta.known && this.meta.name) || (this.f ? this.f.name : ''); },
        buildLayers() {
            const names = {};
            ((this.meta && this.meta.layers) || []).forEach((l) => { names[l.key] = l.name; });
            return raw.f.layers.map((l) => ({
                key: l.key, name: names[l.key] || l.key, required: l.required, z: l.z,
                items: raw.records.map((r, id) => ({r, id})).filter(({r}) => r.layer === l.slot && C.isLive(raw.f, r) && r.state !== 3).map(({r, id}) => {
                    const m = (this.meta && this.meta.items && this.meta.items[String(id)]) || {};
                    return {id, name: m.name || ('Item #' + id), price: r.price.toString(), minted: r.minted, cap: r.cap, soldOut: r.cap > 0 && r.minted >= r.cap,
                        suspended: !!(r.flags & 4), ai: !!(r.flags & 2), sha: Buffer.from(r.sha256).toString('hex'), img: m.img || artUrl(Buffer.from(r.sha256).toString('hex'))};
                }),
            }));
        },
        pick(l, it) { if (it.soldOut || it.suspended) { return; } this.picks[l.key] = this.picks[l.key] === it.id && !l.required ? null : it.id; },
        shuffle() { for (const l of this.layers) { const xs = l.items.filter((i) => !i.soldOut && !i.suspended); this.picks[l.key] = xs.length && (l.required || Math.random() < 0.7) ? xs[Math.floor(Math.random() * xs.length)].id : null; } },
        get chosen() { return this.layers.map((l) => l.items.find((i) => i.id === this.picks[l.key])).filter(Boolean); },
        get pickIds() { return this.chosen.map((i) => i.id); },
        get quote() { return this.chosen.reduce((s, i) => s + BigInt(i.price), 0n); },
        get previewUrl() {
            if (!this.chosen.length) { return ''; }
            if (MOCK) { return this.chosen[this.chosen.length - 1].img; }
            return composeUrl(this.chosen.map((i) => i.sha));
        },
        get problems() {
            const out = [];
            if (!this.f) { return out; }
            if (this.f.status === 'building') { out.push('This FUB is under construction: minting opens when its creator publishes it.'); }
            if (this.f.status === 'paused') { out.push('Minting is paused by the creator.'); }
            if (this.f.status === 'closed') { out.push('This FUB is closed: no more F.U.N.s.'); }
            if (this.f.suspended) { out.push('This FUB is suspended.'); }
            if (this.f.minted >= this.f.maxSupply && this.f.status !== 'building') { out.push('Sold out.'); }
            if (this.config && (this.config.paused & C.PAUSE.MINT)) { out.push('Minting is paused on chain right now.'); }
            if (!this.payoutReady) { out.push('The creator’s payout wallet has no ĐUST account yet, so mints are not possible right now.'); }
            for (const l of this.layers) { if (l.required && (this.picks[l.key] === null || this.picks[l.key] === undefined)) { out.push('Pick an item for “' + l.name + '”.'); } } // chain item ids start at 0
            return out;
        },
        /** the connected wallet is this FUB's payout wallet (its creator): the program keeps the creator share in place */
        get selfMint() { return !!(this.f && this.wallet && this.wallet.address && this.wallet.address === this.f.payout); },
        /** program split of the current quote (fun_mint: 2.5% treasury + 2.5% burn, rounded down; the creator gets the rest) */
        get split() { return C.mintSplit(this.quote); },
        /** ĐUST that actually leaves the wallet: the full price, or only the 5% fee on a creator self-mint */
        get payNow() { return this.selfMint ? this.split.fee : this.quote; },
        get balanceProblem() {
            if (!this.wallet || this.dust === null) { return ''; }
            if (this.dust < this.payNow) { return 'You have ' + fmtDust(this.dust) + ': not enough ĐUST for ' + fmtDust(this.payNow) + (this.selfMint ? ' (the 5% fee of your self-mint)' : '') + '.'; }
            if (this.lamports !== null && this.lamports < 6000000) { return 'You need about 0.006 SOL for the network fee and the new F.U.N.’s storage.'; }
            return '';
        },
        async mint() {
            if (this.problems.length) { return; }
            if (!this.wallet) { this.openWallets(); return; }
            this.error = ''; this.notice = ''; this.busy = 'Preparing your F.U.N.…';
            try {
                await this.refreshBalance();
                if (this.balanceProblem) { throw new Error(this.balanceProblem); }
                const picks = this.pickIds;
                const quote = this.quote;
                let signature, serial;
                if (MOCK) {
                    ({signature, serial} = await getDemo().chain.mint({buyer: DEMO_BUYER, picks, maxPrice: quote}));
                } else {
                    const chain = chainOf();
                    raw = await chain.fub(this.address); // fresh counters (serial, curve prices)
                    this.layers = this.buildLayers();
                    this.st = plainFub(raw.f);
                    if (this.quote !== quote) { throw new Error('The price changed to ' + fmtDust(this.quote) + '. Check and mint again.'); }
                    if (this.f.unique && await chain.conn.getAccountInfo(C.comboPda(this.address, picks, BOOT.programId))) { throw new Error('Someone already minted this exact combination. Change one item.'); }
                    const cfg = await chain.config(true);
                    const tx = C.buildV0NoAlt(this.wallet.address, await chain.blockhash(), [C.funMintIx(chain.txCfg(cfg), this.wallet.address, this.address, raw.f, picks, quote)], C.CU.mint(picks.length));
                    C.assertFits(tx);
                    serial = this.f.minted + 1;
                    signature = await this.signAndSend(tx, 'The mint');
                }
                this.lastSig = signature;
                this.minted = {serial, signature, asset: MOCK ? null : C.funPda(this.address, serial, BOOT.programId).toBase58(), price: quote, picks: this.chosen.map((i) => i.name)};
                this.notice = 'F.U.N. #' + serial + ' is yours.';
                await this.load();
                await this.refreshBalance();
            } catch (e) {
                this.error = errText(e);
            } finally {
                this.busy = '';
            }
        },
    });
}

// ------------------------------------------------------------------------------------------------ the testnet FUB v1 UI on Solana
// /builder/fub (resources/views/solfub/v1/*): the Flow FUB v1 studio, F.U.N. builder and F.U.N. page (same markup and UX
// as testnet: .fub-shell, Desiglicious 3000 vending machine, in-page dialogs) on the Solana chain logic above.
const STUDIO = '/builder/fub';
const ASSIST = window.SOLFUB_ASSISTANT && window.SOLFUB_ASSISTANT.apiBase ? window.SOLFUB_ASSISTANT : null;
let assistCsrf = null;
const assistantCsrf = async () => assistCsrf || (assistCsrf = (await (await fetch('/csrf-token?t=' + Date.now(), {credentials: 'same-origin', cache: 'no-store', headers: {Accept: 'application/json'}})).json()).token);
/** copy property descriptors (getters stay getters) from src onto target, overriding */
function mix(target, src) {
    for (const [k, d] of Object.entries(Object.getOwnPropertyDescriptors(src))) { Object.defineProperty(target, k, d); }
    return target;
}
const studioHref = (id) => STUDIO + (id ? '/' + id : '') + (MOCK ? '?mock=1' : '');
// voucher art = its TerraKit template (SOLANA_CHAIN_ART_HOST: the Flow-side art origin, '' = this site)
const TPL_IMG = (t) => (t ? (BOOT.artHost || '') + '/api/image/template/' + Number(t) : '');

/** three bursts of confetti (party-js) from a popup once it is on screen (body when it is not) */
function celebrate(selector) {
    const fire = () => {
        const el = document.querySelector(selector) || document.body;
        try { party.confetti(el, {count: party.variation.range(60, 90), size: party.variation.range(0.7, 1.4), spread: party.variation.range(20, 60)}); } catch (e) { /* decoration */ }
    };
    setTimeout(fire, 60); setTimeout(fire, 600); setTimeout(fire, 1400);
}

function solfubFubStudio(draftId) {
    const s = solfubStudio(draftId);
    const base = {init: s.init, afterSignIn: s.afterSignIn, commit: s.commit, openCommit: s.openCommit, setDraft: s.setDraft};
    mix(s, machineMixin({
        boot: ASSIST, walletFor: walletById, chain: chainOf, mock: MOCK, csrf: assistantCsrf,
        dustOf: async (a) => (await chainOf().dustOf(a)).amount,
        solOf: (a) => chainOf().conn.getBalance(new PublicKey(a)),
    }));
    return mix(s, {
        RARITIES, STUDIO, fmtDust: fmtWholeDust, fmtUnits: fmtDust, studioHref,
        assetsLoading: false, assetsError: '', previewRev: 0, creating: false,
        async init() {
            await base.init.call(this);
            this.aPeek();
        },
        async afterSignIn() {
            await base.afterSignIn.call(this);
            if (!this.id && this.wallet) { this.loadAssets(); }
        },
        /** vouchers + islands + balances of the wallet (Core assets on Solana) */
        async loadAssets(force = false) {
            if (!this.wallet || (this.assets && !force) || this.assetsLoading) { return; }
            this.assetsLoading = true; this.assetsError = '';
            try {
                if (!this.config) { this.config = await chainOf().config(); }
                this.assets = await chainOf().walletAssets(this.wallet.address);
                this.island = pickIsland(this.assets.islands, ISLAND_PREF.take(), this.island);
            } catch (e) { this.assetsError = 'Could not read your vouchers and islands on Solana: ' + errText(e); }
            this.assetsLoading = false;
        },
        async openCommit() {
            this.tab = 'commit';
            if (this.assets || !this.wallet) { return; }
            this.busy = 'Reading your vouchers and islands on Solana\u2026';
            await this.loadAssets();
            this.busy = '';
            if (this.assetsError) { this.error = this.assetsError; }
        },
        get needsVerify() { return this.needsSignIn; },
        get verifying() { return !!this.walletBusy; },
        verifyWallet() { return this.signIn(); },
        connect() { this.openWallets(); },
        get voucherCount() { return this.assets ? this.assets.vouchers.length : 0; },
        get freeIslands() { return this.assets ? this.assets.islands.filter((i) => i.free) : []; },
        get voucherCards() {
            // this site's template art first (devnet vouchers carry the testnet TerraKit ids, which mean other art on the
            // Flow art host), the art host when this site has none (mainnet ids)
            return this.assets ? this.assets.vouchers.map((v) => ({id: v.address, rarity: v.rarity, img: v.templateId ? '/api/image/template/' + Number(v.templateId) : '',
                alt: BOOT.artHost ? TPL_IMG(v.templateId) : '', label: v.flowId ? '#' + v.flowId : short(v.address)})) : [];
        },
        // studio home (Luca 16 Dec): the builder layout, your drafts / live FUBs on the left, the new-FUB form on the right
        homeTab: '',
        get homeTabNow() { return this.homeTab || (this.myDrafts.length || !this.myFubs.length ? 'drafts' : 'live'); },
        get homeList() { return this.homeTabNow === 'live' ? this.myFubs : this.myDrafts; },
        draftCover(x) { return MOCK ? (x.coverImg || '') : (x.cover && x.cover.length ? composeUrl(x.cover) : ''); },
        draftHref(x) { return x.status === 'published' && x.chainId ? '/fub/' + x.chainId + (MOCK ? '?mock=1' : '') : this.studioHref(x.id); },
        draftMeta(x) {
            if (x.status === 'published') { return 'FUB #' + x.chainId + ' · live · ' + x.items + (x.items === 1 ? ' item' : ' items'); }
            const st = x.fub ? (x.syncState === 'pending' || x.syncState === 'running' ? 'building on chain' : 'committed') : 'draft';
            return st + ' · ' + x.items + (x.items === 1 ? ' item' : ' items') + (x.layers ? ' · ' + x.layers + (x.layers === 1 ? ' layer' : ' layers') : '');
        },
        get myDrafts() { return (this.drafts || []).filter((x) => x.status !== 'published'); },
        get myFubs() { return (this.drafts || []).filter((x) => x.status === 'published' && x.chainId); },
        voucherChips() {
            const c = {};
            for (const v of (this.assets ? this.assets.vouchers : [])) { c[v.rarity] = (c[v.rarity] || 0) + 1; }
            return Object.entries(c).map(([r, n]) => ({r, n}));
        },
        async createDraft() {
            const name = (this.newName || '').trim();
            if (!name) { this.error = 'Give your FUB a name.'; return; }
            this.creating = true;
            await this.run('Creating your draft\u2026', async () => {
                const d = await backend().create(name);
                if (MOCK) { this.id = d.id; this.setDraft(d); return; }
                window.location.href = studioHref(d.id);
            });
            this.creating = false;
        },
        setDraft(d) { base.setDraft.call(this, d); this.previewRev++; this.trackBuild(); },
        draftItemImg(it) { return this.itemImg(it); },
        // an island asset of the islands program -> its scene with residents (the art route redirects to scene.svg)
        islandImg(i) { return i && BOOT.islandsArt ? '/islands/api/art/' + i.address : ''; },
        voucherImg(v) { return v ? v.img : ''; },
        /** voucher art: this site first (its Flow DB has the cluster's TerraKit templates), the art host when missing */
        voucherImgError(ev, v) { const el = ev.target; if (v && v.alt && el.dataset.alt !== '1') { el.dataset.alt = '1'; el.src = v.alt; } },

        // ---- the operator build (Luca 16 Dec): a friendly 2-5 minute wait with a fun loader while the page checks by
        // itself (startPoll), then confetti and a "go see it on your island" popup when the chain has everything
        buildSince: 0, buildNow: 0, buildTimer: null, buildDone: null, homeIsland: null, wasSyncing: false, BUILD_FUN,
        get syncing() { return !!(this.d && this.d.fub && (this.d.syncState === 'pending' || this.d.syncState === 'running')); },
        get buildFailed() { return !!(this.d && this.d.fub && this.d.syncState === 'error'); },
        get buildSecs() { return this.buildSince ? Math.max(0, Math.floor((this.buildNow - this.buildSince) / 1000)) : 0; },
        get buildElapsed() { return fmtElapsed(this.buildSecs); },
        get buildProg() { return buildProgress(this.d); },
        get buildSteps() { return buildSteps(this.d); },
        get buildFun() { return buildFunLine(this.buildSecs); },
        get buildLast() {
            const e = this.d && (this.d.log || []).find((x) => x.ok && x.label);
            return e ? String(e.label).replace(/^add item #\d+ \((.*)\)$/, '$1').replace(/^add item /, '') : '';
        },
        trackBuild() {
            const on = this.syncing;
            if (on && !this.buildTimer) {
                this.buildSince = this.buildSince || Date.now();
                this.buildNow = Date.now();
                this.buildTimer = setInterval(() => { this.buildNow = Date.now(); }, 1000);
            }
            if (!on && this.buildTimer) { clearInterval(this.buildTimer); this.buildTimer = null; }
            if (on || this.buildFailed) { this.check = null; }
            if (this.wasSyncing && !on && this.d && this.d.syncState === 'idle') { this.buildSince = 0; this.celebrateBuild(); }
            this.wasSyncing = on;
            if (this.d && this.d.island) { this.loadHomeIsland(); }
        },
        async loadHomeIsland() {
            if (MOCK || !BOOT.islandsArt || !this.d || !this.d.island || (this.homeIsland && this.homeIsland.address === this.d.island)) { return; }
            const address = this.d.island;
            this.homeIsland = {address, serial: null, designation: '', url: '', img: '/islands/api/art/' + address};
            try {
                const r = await fetch('/islands/api/asset/' + encodeURIComponent(address), {headers: {Accept: 'application/json'}, credentials: 'same-origin'});
                const j = r.ok ? await r.json() : null;
                if (j && j.serial) {
                    this.homeIsland = {address, serial: Number(j.serial), designation: String(j.designation || ''), name: String(j.name || ''),
                        url: '/islands/' + Number(j.serial), img: '/islands/api/art/' + address};
                }
            } catch (e) { /* the link is optional */ }
        },
        get homeIslandLabel() {
            const h = this.homeIsland;
            if (!h) { return this.d && this.d.island ? short(this.d.island) : 'your island'; }
            return h.name && h.name !== h.designation ? h.name + ' (' + h.designation + ')' : (h.designation || short(h.address));
        },
        celebrateBuild() {
            this.buildDone = {published: !!(this.d && this.d.status === 'published')};
            celebrate('[data-fub="build-done"] .fub-modal_box');
            // the publish review is ready behind the popup (the chain now matches the draft)
            if (!this.buildDone.published && this.tab === 'publish') { this.preflight(); }
        },
        /** close the popup; "Publish next" (next = true) opens the publish review */
        closeBuildDone(next = false) {
            const pub = this.buildDone && !this.buildDone.published;
            this.buildDone = null;
            if (next && pub && this.tab !== 'publish') { this.preflight(); }
        },
        islandBlockReason(i) { return (i && i.reason) || 'Not available for a FUB.'; },
        pickCommitIsland(i) { if (i && i.free && !this.busy) { this.island = i.address; } },
        get commitIsland() { return this.island; },
        get islandObj() { return this.assets ? this.assets.islands.find((i) => i.address === this.island) || null : null; },
        async renameLayer(l) {
            const n = window.prompt('Layer name', l.name);
            if (!n || !n.trim() || MOCK) { return; }
            await this.run('Saving\u2026', async () => this.setDraft(await api.updateLayer(this.id, l.key, {name: n.trim()})));
        },
        async deleteDraft() {
            if (!(await this.ask({title: 'Delete this draft?', body: 'Delete \u201c' + this.d.name + '\u201d, its layers, items and uploaded art?', ok: 'Delete', danger: true}))) { return; }
            await this.run('Deleting\u2026', async () => { if (!MOCK) { await api.destroy(this.id); } window.location.href = studioHref(0); });
        },
        // item dialog: the same checks as testnet (browser precheck, then the server's sanitiser), the file goes up on Save
        async pickFile(ev) {
            const f = ev.target.files && ev.target.files[0];
            this.formFile = f || null;
            this.form = {...this.form, check: null};
            if (!f) { return; }
            const text = await f.text();
            const check = precheckSvg(text);
            if (check.ok && !MOCK) {
                try { check.server = await api.validateSvg(text, !!this.form.large); } catch (e) { check.server = {ok: false, errors: [errText(e)], removed: [], size: 0}; }
            }
            this.form = {...this.form, check, name: this.form.name || f.name.replace(/\.svg$/i, '').replace(/[-_]+/g, ' ').slice(0, 40)};
        },
        resync() { return this.requestSync(); },
        async commit() {
            await base.commit.call(this);
            if (this.committed && this.tab === 'sync') { this.tab = 'publish'; this.check = null; }
        },
        get syncLabel() {
            if (!this.d) { return ''; }
            return ({idle: 'on chain', pending: 'waiting for the operator\u2026', running: 'writing to chain\u2026', error: 'sync error'})[this.d.syncState] || this.d.syncState;
        },
        get tierLayers() { return ({common: 8, epic: 12, legendary: 16})[this.capacity.tier] || 8; },
    });
}

/** /fub/{id|address}: the testnet F.U.N. builder (one tab per layer, big preview, Mint button) on the Solana program */
function solfubBuilder(ref) {
    const s = solfubShow(ref);
    const base = {load: s.load, mint: s.mint};
    return mix(s, {
        layer: '',
        mintDone: null, // the "it's yours" popup after a mint (Luca 16 Dec): {serial, signature, img, name, picks}
        async mint() {
            const img = this.previewUrl;
            const before = this.minted;
            await base.mint.call(this);
            if (this.minted && this.minted !== before) {
                this.mintDone = {...this.minted, img, name: (this.f && this.f.name) || ''};
                celebrate('[data-fub="mint-done"] .fub-modal_box');
            }
        },
        closeMintDone() { this.mintDone = null; },
        island: null, // {serial, designation, url} of the island this FUB stands on (when the island pages run here)
        async load() {
            await base.load.call(this);
            if (this.layers.length && !this.layers.some((l) => l.key === this.layer)) { this.layer = this.layers[0].key; }
            this.loadIsland();
        },
        async loadIsland() {
            if (MOCK || !BOOT.islandsArt || !this.st || !this.st.island || this.island) { return; }
            try {
                const r = await fetch('/islands/api/asset/' + encodeURIComponent(this.st.island), {headers: {Accept: 'application/json'}, credentials: 'same-origin'});
                const d = r.ok ? await r.json() : null;
                if (d && d.serial) { this.island = {serial: Number(d.serial), designation: String(d.designation || ''), url: '/islands/' + Number(d.serial)}; }
            } catch (e) { /* the link is optional */ }
        },
        layerOf(key) { return this.layers.find((l) => l.key === key) || null; },
        dice() { this.shuffle(); },
        get total() { return this.payNow; },
        get pubRef() { return this.f ? String(this.f.id) : this.ref; },
        funUrl(serial) { return '/fub/' + this.pubRef + '/fun/' + Number(serial) + (MOCK ? '?mock=1' : ''); },
        /** price line under the picker: normal split, or the creator self-mint breakdown */
        get quoteLine() {
            const sp = this.split;
            if (this.selfMint) {
                return 'You are the creator: you pay only the 5% fee, ' + fmtDust(sp.fee) + ' (' + fmtDust(sp.treasury) + ' treasury + ' + fmtDust(sp.burned) + ' burned). The creator share of ' + fmtDust(sp.creator) + ' stays in your wallet.';
            }
            return 'Creator gets ' + fmtDust(sp.creator) + ' · ' + fmtDust(sp.burned) + ' burned';
        },
    });
}

/** /fub/{id|address}/fun/{serial}: one F.U.N. (Core asset ["fun", fub, serial]) read from the chain */
function solfubFun(ref, serial) {
    return withWallet({
        ref: String(ref), serial: Number(serial), loading: true, error: '', fub: null, fubName: '', address: null, asset: null, owner: null, name: '', traits: [], img: '', ai: false, license: '',
        async init() {
            try {
                if (MOCK) { throw new Error('The F.U.N. page is not part of the demo.'); }
                const chain = chainOf();
                this.address = /^[0-9]+$/.test(this.ref) ? await chain.fubAddressById(this.ref) : this.ref;
                if (!this.address) { throw new Error('There is no FUB #' + this.ref + ' on Solana ' + BOOT.cluster + '.'); }
                const raw = await chain.fub(this.address);
                if (!raw) { throw new Error('FUB not found on chain.'); }
                this.fub = plainFub(raw.f);
                const meta = await api.meta(this.address);
                this.fubName = (meta && meta.known && meta.name) || ('FUB #' + this.fub.id);
                this.asset = C.funPda(this.address, this.serial, BOOT.programId).toBase58();
                const acc = await chain.conn.getAccountInfo(new PublicKey(this.asset));
                const a = acc ? C.decodeCoreAsset(acc.data) : null;
                if (!a) { throw new Error('F.U.N. #' + this.serial + ' of this FUB was not minted yet.'); }
                this.owner = a.owner.toBase58();
                this.name = a.name;
                const names = {};
                ((meta && meta.layers) || []).forEach((l) => { names[l.key] = l.name; });
                const shas = [];
                for (const l of raw.f.layers) {
                    const v = a.attributes[l.key];
                    if (v === undefined || !/^[0-9]+$/.test(v)) { continue; }
                    const id = Number(v);
                    const r = raw.records[id];
                    const m = (meta && meta.items && meta.items[String(id)]) || {};
                    this.traits.push({layer: names[l.key] || l.key, name: m.name || ('Item #' + id), rarity: m.rarity || ''});
                    if (r) { shas.push(Buffer.from(r.sha256).toString('hex')); }
                }
                this.ai = a.attributes.ai_assisted === 'true';
                this.license = a.attributes.license || '';
                this.img = shas.length ? composeUrl(shas) : '';
            } catch (e) { this.error = errText(e); }
            this.loading = false;
        },
    });
}

document.addEventListener('alpine:init', () => {
    window.Alpine.data('solfubHome', solfubHome);
    window.Alpine.data('solfubStudio', solfubStudio);
    window.Alpine.data('solfubShow', solfubShow);
    window.Alpine.data('solfubFubStudio', solfubFubStudio); // /builder/fub[/{draft}]: the testnet FUB v1 studio on Solana
    window.Alpine.data('solfubBuilder', solfubBuilder);     // /fub/{id|address}: the testnet F.U.N. builder on Solana
    window.Alpine.data('solfubFun', solfubFun);             // /fub/{id|address}/fun/{serial}
});
