// Desiglicious assistant session for the Solana FUB studio (docs/SOLFUB-ASSISTANT.md). Uses the wallet the studio
// already connected (resources/js/solfub/wallet.mjs: Solana account / Phantom / Solflare / Backpack) and the studio's
// chain reader (../chain.mjs). Secrets live ONLY in this closure: the Desiglicious bearer token and the draft grant are
// never put in returned state, a URL, storage, the DOM or a log. Any wallet/account change clears both.
import * as K from './core.mjs';
import * as C from '../client.mjs';
import {PublicKey} from '@solana/web3.js';

const utf8 = (s) => new TextEncoder().encode(s);
/** Endpoints the studio's vending machine may call with the token (request()). Login, refills and grants have their own methods. */
export const MACHINE_PATHS = [/^\/tank$/, /^\/me$/, /^\/conversations\/[0-9]{1,12}$/, /^\/conversations\/[0-9]{1,12}\/(messages|confirm)$/, /^\/runs\/[0-9]{1,12}$/,
    /^\/admin\/subscription$/]; // admin-only engine switch (the API 404s it for everyone else)

export class Refused extends Error {
    constructor(message, checks = []) { super(message); this.checks = checks; }
}

/**
 * deps = {
 *   boot:      server boot (SolFubAssistant::bootstrap): {apiBase, apiOrigin, allowLoopback, siteHost, cluster}
 *   page:      {origin, host, cluster, programId}  (window.location + window.SOLFUB)
 *   walletFor: (walletId) => studio wallet instance ({address, signMessage, signTransaction})
 *   chain:     () => studio chain (createChain)
 *   fetch?, csrf?: async () => same-origin CSRF token, now?, sleep?, onState?: (publicState) => void
 * }
 */
export function createAssistant(deps) {
    const now = deps.now || Date.now;
    const sleep = deps.sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
    const sameOriginFetch = deps.fetch || ((...a) => fetch(...a));
    const api = K.approvedApi(deps.boot || {});
    const call = api.ok ? K.createDesigApi(api.base, deps.fetch) : null;

    // ---- secrets (closure only)
    let token = null;
    let grant = null;
    // ---- binding + in-flight guard
    let bound = {walletId: null, address: null, signedIn: null, draftId: 0};
    let epoch = 0;
    let meta = null;
    let plan = null;
    let preBalance = null;

    const blank = () => ({ready: false, bootChecks: [], metaChecks: [], refusal: '', authed: false, address: null, balance: null, levels: [], refill: K.refillBounds(null),
        grantActive: false, grantExpires: null, runUsed: false, run: null, plan: null, planChecks: [], simulated: false, signature: null, refillStatus: '', credit: null});
    const state = blank();
    const emit = () => { if (deps.onState) { deps.onState({...state, plan: state.plan ? {...state.plan} : null}); } };
    const set = (patch) => { Object.assign(state, patch); emit(); };

    const guard = (e0) => { if (e0 !== epoch) { throw new Refused('Your wallet changed: the assistant signed out. Sign in again.'); } };
    const need = (cond, msg) => { if (!cond) { throw new Refused(msg); } };
    const refuseUnless = (checks, what) => { if (!K.allPass(checks)) { throw new Refused(what + ': ' + K.failed(checks).join('; '), checks); } };

    function wallet() {
        need(bound.walletId && bound.address, 'Connect your wallet first.');
        const w = deps.walletFor(bound.walletId);
        need(w && w.address === bound.address, 'The connected wallet is not the account this panel is bound to.');
        return w;
    }

    /** Forget everything secret (best effort: kill the old Desiglicious session and our grant server-side too). */
    function clear(reason = '') {
        const oldToken = token, oldGrant = grant, draftId = bound.draftId;
        token = null; grant = null; plan = null; preBalance = null;
        epoch++;
        const keep = {ready: state.ready, bootChecks: state.bootChecks, metaChecks: state.metaChecks, levels: state.levels, refill: state.refill, refusal: state.refusal};
        Object.assign(state, blank(), keep, {address: bound.address});
        emit();
        if (oldToken && call) { call('POST', '/auth/logout', {body: {}, token: oldToken}).catch(() => {}); }
        if (oldGrant && draftId) { sameOrigin('DELETE', '/api/solfub/tool-grant/' + draftId).catch(() => {}); }
        return reason;
    }

    function clearGrant() {
        grant = null;
        set({grantActive: false, grantExpires: null, runUsed: false, run: null});
    }

    async function sameOrigin(method, path) {
        const headers = {Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest'};
        if (method !== 'GET' && deps.csrf) { headers['X-CSRF-TOKEN'] = await deps.csrf(); }
        const r = await sameOriginFetch(path, {method, headers, credentials: 'same-origin', cache: 'no-store', referrerPolicy: 'no-referrer', redirect: 'error'});
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { throw new Refused(j.message || ('Refused (' + r.status + ')')); }
        return j;
    }

    async function loadTank() {
        if (!token) { return; }
        const e0 = epoch;
        const t = (await call('GET', '/tank', {token})).json;
        guard(e0);
        set({balance: typeof t.balance === 'number' ? t.balance : null});
    }

    return {
        get state() { return state; },
        hasToken: () => token !== null,
        hasGrant: () => grant !== null,
        /** the assistant's public /meta (name, sizes, refill range, voice): a copy, after start() passed */
        publicMeta: () => (meta && state.ready ? JSON.parse(JSON.stringify(meta)) : null),

        /** Boot + /meta checks. Nothing else works until these pass. */
        async start() {
            const bootChecks = K.checkBoot(deps.boot, deps.page);
            set({bootChecks});
            if (!K.allPass(bootChecks)) { set({refusal: 'Assistant off: ' + K.failed(bootChecks).join('; ')}); return false; }
            try {
                meta = (await call('GET', '/meta')).json;
            } catch (e) {
                set({refusal: 'Desiglicious is not reachable: ' + e.message}); return false;
            }
            const metaChecks = K.checkMeta(meta, deps.page, K.pinned(deps.boot));
            const levels = Array.isArray(meta.levels) ? meta.levels.filter((l) => l && typeof l.key === 'string').map((l) => ({key: l.key, name: String(l.name || l.key)})) : [];
            set({metaChecks, levels, refill: K.refillBounds(meta)});
            if (!K.allPass(metaChecks)) { set({refusal: 'Refusing this Desiglicious API: ' + K.failed(metaChecks).join('; ')}); return false; }
            set({ready: true, refusal: ''});
            return true;
        },

        /**
         * Called whenever the studio's wallet / FUB session / draft may have changed. A different wallet or account
         * clears the Desiglicious session and the grant; another draft clears the grant.
         */
        bind({walletId = null, address = null, signedIn = null, draftId = 0} = {}) {
            const next = {walletId, address, signedIn, draftId: Number(draftId) || 0};
            const walletChanged = next.walletId !== bound.walletId || next.address !== bound.address;
            const sessionChanged = next.signedIn !== bound.signedIn;
            const draftChanged = next.draftId !== bound.draftId;
            const hadSecrets = token !== null || grant !== null;
            if (walletChanged || (sessionChanged && grant !== null)) {
                clear();
                bound = next;
                set({address: next.address});
                return hadSecrets ? 'cleared' : 'bound';
            }
            const oldDraft = bound.draftId;
            bound = next;
            if (draftChanged && grant !== null) {
                const g = grant; grant = null;
                if (g && oldDraft) { sameOrigin('DELETE', '/api/solfub/tool-grant/' + oldDraft).catch(() => {}); }
                clearGrant();
                return 'grant-cleared';
            }
            return 'same';
        },

        /** SIWS: real server nonce -> every check -> THEN the wallet signs -> verify -> /me must be this wallet. */
        async signIn() {
            need(state.ready, state.refusal || 'The assistant is not ready.');
            const e0 = epoch;
            const address = bound.address;
            const w = wallet();
            const n = (await call('POST', '/auth/nonce', {body: {chain: 'solana', address}})).json;
            guard(e0);
            const checks = K.checkSiws(n, {address, origin: deps.page.origin, host: deps.page.host, siwsDomain: meta.login.solana.siwsDomain, now: now()});
            refuseUnless(checks, 'Not asking your wallet to sign this message');
            const message = utf8(n.message);
            const sig = await w.signMessage(message);
            guard(e0);
            need(sig instanceof Uint8Array && sig.length === 64, 'The wallet did not return a 64-byte signature.');
            const v = (await call('POST', '/auth/verify', {body: {chain: 'solana', address, nonce: n.nonce, signature: K.toBase64(sig), signatureEncoding: 'base64', signedMessage: K.toBase64(message)}})).json;
            guard(e0);
            let me = null;
            try { me = (await call('GET', '/me', {token: v.token})).json; } catch (e) { me = null; }
            guard(e0);
            const s = K.checkSession(v, me, address);
            if (!K.allPass(s)) {
                if (v && v.token) { call('POST', '/auth/logout', {body: {}, token: v.token}).catch(() => {}); }
                throw new Refused('Desiglicious signed in another account: ' + K.failed(s).join('; '), s);
            }
            token = v.token;
            set({authed: true, balance: typeof me.balance === 'number' ? me.balance : null});
            return true;
        },

        async signOut() { clear(); },

        /** New grant for THIS draft from the site (owner session + CSRF). Any earlier grant of the draft stops working. */
        async allowDraft() {
            need(token, 'Sign in to Desiglicious first.');
            need(bound.draftId > 0, 'Open a draft first.');
            need(bound.signedIn && bound.signedIn === bound.address, 'Sign in to the studio with this wallet first.');
            const e0 = epoch;
            const g = await sameOrigin('POST', '/api/solfub/tool-grant/' + bound.draftId);
            guard(e0);
            const checks = K.checkGrant(g, {address: bound.address, draftId: bound.draftId, now: now()});
            refuseUnless(checks, 'Refusing the grant');
            grant = g.grant;
            set({grantActive: true, grantExpires: g.expires, runUsed: false, run: null});
            return true;
        },

        async revokeDraft() {
            const g = grant;
            clearGrant();
            if (g && bound.draftId) { await sameOrigin('DELETE', '/api/solfub/tool-grant/' + bound.draftId); }
        },

        /** ONE assistant run per grant: conversation for this draft + one message, polled until done. */
        async runOnce(content, level) {
            need(token, 'Sign in to Desiglicious first.');
            need(grant, 'Allow the assistant on this draft first.');
            need(!state.runUsed, 'This grant already had its run. Allow again for another one.');
            const text = String(content || '').trim();
            need(text.length > 0 && text.length <= 2000, 'Write what the assistant should do (up to 2,000 characters).');
            need(state.levels.some((l) => l.key === level), 'Pick a level.');
            const e0 = epoch;
            set({runUsed: true, run: {status: 'starting'}});
            let c;
            try {
                c = (await call('POST', '/conversations', {body: {draft_id: bound.draftId, grant}, token})).json;
            } catch (e) {
                if (e instanceof K.ApiError && e.body && e.body.errors && e.body.errors.grant) { clearGrant(); }
                set({run: {status: 'refused', note: e.message}});
                throw e;
            }
            guard(e0);
            set({run: {status: 'running', conversation: c.id}});
            let r = await call('POST', '/conversations/' + Number(c.id) + '/messages', {body: {content: text, level}, token});
            for (let i = 0; r.status === 202 && r.json && r.json.run && r.json.run.id && i < 150; i++) {
                await sleep(2000);
                guard(e0);
                r = await call('GET', '/runs/' + Number(r.json.run.id), {token});
            }
            guard(e0);
            const m = (r.json && r.json.message) || {};
            const receipt = m.receipt || {};
            set({run: {status: r.status === 202 ? 'still running' : (receipt.status || 'done'), conversation: c.id, charged: receipt.charged ?? 0, reply: String(m.content || '').slice(0, 800)}});
            await loadTank().catch(() => {});
            return state.run;
        },

        /**
         * Refill step 1: intent -> plan checks -> pin -> devnet + on-chain config + token account -> simulation.
         * Nothing is signed; the pinned plan is what the confirmation shows.
         */
        async prepareRefill(amount) {
            need(token, 'Sign in to Desiglicious first.');
            const owner = bound.address;
            const e0 = epoch;
            set({plan: null, planChecks: [], simulated: false, refillStatus: 'Checking…', credit: null});
            plan = null;
            const chain = deps.chain();
            await chain.assert();
            guard(e0);
            const intent = (await call('POST', '/tank/refills/intent', {body: {amount}, token})).json;
            guard(e0);
            const checks = K.checkPlan(intent, amount, {meta, now: now(), pin: K.pinned(deps.boot)});
            set({planChecks: checks});
            refuseUnless(checks, 'Refusing this refill plan');
            const p = K.pinPlan(intent, amount, owner);
            const cfgChecks = K.checkChainConfig(await chain.config(true), p);
            guard(e0);
            const ta = await chain.conn.getAccountInfo(new PublicKey(p.tokenAccount));
            guard(e0);
            const have = ta && ta.data && ta.data.length >= 72 ? ta.data.readBigUInt64LE(64) : 0n;
            const acct = [
                {name: 'your ĐUST account is a Token-2022 account', ok: !!ta && ta.owner.toBase58() === p.tokenProgram, detail: p.tokenAccount},
                {name: 'it holds at least ' + K.formatDust(p.baseUnits), ok: have >= BigInt(p.baseUnits), detail: K.formatDust(have.toString())},
            ];
            const all = [...checks, ...cfgChecks, ...acct];
            set({planChecks: all});
            refuseUnless(all, 'Refusing this refill');
            const tx = K.buildRefillTx(p, await chain.blockhash());
            const sim = await chain.simulate(tx);
            guard(e0);
            if (sim.err) {
                const pe = C.programError(sim.logs) || C.programError(sim.err);
                throw new Refused('The refill would fail on chain: ' + (pe ? pe.text : JSON.stringify(sim.err)));
            }
            plan = p; preBalance = have;
            set({plan: p, simulated: true, refillStatus: 'Simulated. Check the details and confirm.'});
            return p;
        },

        cancelRefill() { plan = null; preBalance = null; set({plan: null, simulated: false, refillStatus: 'Cancelled before signing.'}); },

        /** Refill step 2 (after the explicit tick): re-simulate, wallet signs, exact bytes check, send, finalized, account check, credit. */
        async approveRefill(confirmed) {
            need(confirmed === true, 'Tick the confirmation first.');
            need(plan && state.simulated, 'Prepare the refill first.');
            need(plan.owner === bound.address, 'The wallet changed since the refill was prepared.');
            need(Date.parse(plan.expiresAt) - now() >= 30000, 'The refill intent expired: prepare it again.');
            const p = plan;
            const e0 = epoch;
            const w = wallet();
            const chain = deps.chain();
            await chain.assert();
            const sim = await chain.simulate(K.buildRefillTx(p, await chain.blockhash()));
            guard(e0);
            if (sim.err) { throw new Refused('The refill would fail on chain now: ' + JSON.stringify(sim.err)); }
            set({refillStatus: 'Confirm in your wallet…', signature: null});
            // ../../sol-wallet/send.mjs via chain.sendWithWallet: blockhash fetched right before the wallet, the exact
            // bytes check on what it signed (our price is in the built tx, so Phantom adds nothing), ONE wallet request,
            // skipPreflight + re-broadcast of the same signed bytes until confirmed or provably expired
            let sent;
            try {
                sent = await chain.sendWithWallet({
                    build: ({blockhash}) => K.buildRefillTx(p, blockhash),
                    sign: async (t) => { const wire = await w.signTransaction(t); guard(e0); return wire; },
                    check: (wire, unsigned, built) => {
                        const signed = K.checkSignedWire(wire, built);
                        refuseUnless(signed.checks, 'Not sending: the wallet changed the transaction');
                    },
                    onStatus: (stage, text) => {
                        if (e0 !== epoch) { return; }
                        set({refillStatus: stage === 'sign' ? 'Confirm in your wallet…' : (stage === 'send' ? 'Sending to Solana devnet…' : text)});
                    },
                    onSent: (sig) => { plan = null; set({signature: sig, plan: null, simulated: false}); },
                    timers: {sleep},
                });
            } catch (e) {
                if (e && e.expired) {
                    // never landed: nothing was burned. The same pinned plan can be paid again (intent permitting).
                    if (e0 === epoch) { plan = p; set({plan: p, simulated: true, signature: null, refillStatus: e.message}); }
                }
                throw e;
            }
            guard(e0);
            await K.waitFinalized(chain.conn, sent, {sleep, now, onStatus: (s) => { if (e0 === epoch) { set({refillStatus: 'On chain: ' + s + ' (waiting for finalized)…'}); } }});
            guard(e0);
            const ta = await chain.conn.getAccountInfo(new PublicKey(p.tokenAccount), 'finalized');
            const after = ta && ta.data && ta.data.length >= 72 ? ta.data.readBigUInt64LE(64) : 0n;
            need(preBalance !== null && after <= preBalance - BigInt(p.baseUnits), 'Your ĐUST account did not go down by ' + K.formatDust(p.baseUnits) + ' (try “Credit again” later).');
            guard(e0);
            set({refillStatus: 'Finalized; Desiglicious is crediting…'});
            const r = await K.creditRefill(call, token, sent, {sleep});
            guard(e0);
            set({credit: r, balance: typeof r.balance === 'number' ? r.balance : state.balance, refillStatus: r.already ? 'Already credited (same signature).' : 'Credited ' + r.credited + ' Đ.'});
            return r;
        },

        // ---- conversation mode (the studio's Desiglicious vending machine, resources/js/solfub/machine.mjs): a grant for
        // THIS draft, one Desiglicious conversation that carries it, then any number of messages while the tank pays.
        // The bearer token and the grant still never leave this closure.

        /** Grant (minted here if none) + the draft's conversation (Desiglicious reuses it and stores the fresh grant). */
        async openConversation() {
            need(token, 'Sign in to the assistant first.');
            if (!grant) { await this.allowDraft(); }
            const e0 = epoch;
            let c;
            try {
                c = (await call('POST', '/conversations', {body: {draft_id: bound.draftId, grant}, token})).json;
            } catch (e) {
                if (e instanceof K.ApiError && e.body && e.body.errors && e.body.errors.grant) { clearGrant(); }
                throw e;
            }
            guard(e0);
            return c;
        },

        /** Authenticated call to one of the machine's endpoints only (path allowlist). Returns {status, json}. */
        async request(method, path, body) {
            need(token, 'Sign in to the assistant first.');
            need(['GET', 'POST'].includes(method) && MACHINE_PATHS.some((re) => re.test(path)), 'Refusing this assistant request.');
            const e0 = epoch;
            const r = await call(method, path, body === undefined ? {token} : {body, token});
            guard(e0);
            if (path === '/tank' && r.json && typeof r.json.balance === 'number') { set({balance: r.json.balance}); }
            return r;
        },

        /** Voice message -> text (multipart, same fetch rules as the JSON calls). */
        async transcribe(form) {
            need(token, 'Sign in to the assistant first.');
            need(api.ok, 'The assistant is off.');
            const e0 = epoch;
            const url = api.base + '/transcriptions';
            const res = await (deps.fetch || ((...a) => fetch(...a)))(url, {method: 'POST', body: form, headers: {Accept: 'application/json', Authorization: 'Bearer ' + token},
                credentials: 'omit', mode: 'cors', redirect: 'error', referrerPolicy: 'no-referrer', cache: 'no-store'});
            if (res.url && res.url !== url) { throw new Error('refusing: the API answered from another URL'); }
            const j = await res.json().catch(() => ({}));
            guard(e0);
            if (!res.ok) { throw new K.ApiError(res.status, j, String(j.message || (res.status === 413 ? 'This recording is too large to upload.' : 'Transcription failed')).slice(0, 300)); }
            return j;
        },

        /** Same signature again: the server is idempotent (already: true, never a double credit). */
        async creditAgain() {
            need(token && state.signature, 'Nothing to credit.');
            const e0 = epoch;
            const r = await K.creditRefill(call, token, state.signature, {attempts: 1, sleep});
            guard(e0);
            set({credit: r, balance: typeof r.balance === 'number' ? r.balance : state.balance, refillStatus: r.already ? 'Already credited (same signature).' : 'Credited ' + r.credited + ' Đ.'});
            return r;
        },
    };
}
