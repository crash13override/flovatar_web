/**
 * /upgrader on the Solana host (resources/views/sol-site/upgrader.blade.php, docs/SOLANA-SITE.md § Flobit Upgrader page).
 * The page is the Flow /upgrader: same markup, same Alpine component `upgraderPage` (resources/js/app/upgrader.js) and
 * the same rules (upgrader-logic.mjs: eligibility, Pick 10, same-slot outcome line, disabled reasons). This module is
 * its chain mixin (window.FlovatarChainMixins, read when app.js registers the component through chainData): the data
 * and the two transactions are swapped for the Solana Flobit Upgrader program (SOL_SITE.upgrader, ./tx.mjs):
 *   pool      GET /sol/api/upgrader/pool (App\Chain\Solana\UpgraderPool: config + pools of the program, cached 60 s)
 *   wallet    the site wallet (window.FlovatarWallet, `sol-wallet-change`); its Flobits = GET /sol/api/collection/{addr}
 *             mapped with the program's rarity / series maps (./page-logic.mjs); ĐUST = the config's mint, read through
 *             the site's RPC proxy (never a public RPC from the browser)
 *   commit    burn 10 Flobits of one series + rarity and Đ20, request ORAO randomness (commitIx) — wallet signs, /sol/api/send
 *   reveal    once the oracle answered (seconds): earlier requests of the same pool first (the program reveals in commit
 *             order), then ours (revealIx) — a second wallet prompt, like Flow's step 2; refused → "Reveal my Flobit"
 *   pending   this wallet's open requests (findPendingUpgrades) → "You have an upgrade waiting to be revealed" + Reveal
 * No restricted-Flobit list on Solana (the program has none) and no Flow marketplace sweep ("Buy the missing N").
 * Flow host: nothing here runs (no window.SOL_SITE.upgraderPage); the Flow component is unchanged.
 */
import * as web3 from '@solana/web3.js';
import * as U from './tx.mjs';
import * as L from '../app/upgrader-logic.mjs';
import * as P from './page-logic.mjs';
import {croppedThumb} from '../app/flobit-thumb.mjs';
import {run, accountsData} from '../sol-site/client.mjs';
import {wallet, addressOf} from '../sol-site/wallet.mjs';
import {findPendingUpgrades, upgradeStatus} from '../sol-collection/index.js';
import {claimError} from '../sol-collection/adapter.mjs';

const pcfg = () => ((window.SOL_SITE || {}).upgraderPage) || null;
const ucfg = () => ((window.SOL_SITE || {}).upgrader) || null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fire = (name, detail = {}) => window.dispatchEvent(new CustomEvent(name, {detail}));
const CROPPED = {}; // template id -> cropped thumbnail promise started (not reactive)

async function getJson(url) {
    const res = await fetch(url, {headers: {Accept: 'application/json'}, credentials: 'same-origin'});
    const body = await res.json().catch(() => null);
    if (!res.ok) { throw new Error((body && (body.message || body.error)) || ('HTTP ' + res.status)); }
    return body;
}

/** The v2 layout's loader around one wallet step (same events as the Flow actions); errors go to the layout's modal. */
async function act(label, fn, {quietCancel = false} = {}) {
    fire('loading-start', {kind: 'work', label});
    try {
        const out = await fn((msg) => fire('loading-progress', {label: msg}));
        fire('loading-completed');
        return {ok: true, out};
    } catch (e) {
        fire('loading-completed');
        if (!(quietCancel && P.cancelled(e))) { fire('transaction-error', {message: claimError(e)}); }
        return {ok: false, error: e};
    }
}

/** Wait until the request's ORAO randomness is there: 'ready' | 'closed' (already revealed) | 'slow' (> maxMs). */
export async function waitRandomness(program, requestKey, {maxMs = 90000, every = 2000, status = upgradeStatus} = {}) {
    const t0 = Date.now();
    for (;;) {
        const st = await status(program, requestKey).catch(() => null);
        if (st && st.closed) { return 'closed'; }
        if (st && st.randomness) { return 'ready'; }
        if (Date.now() - t0 > maxMs) { return 'slow'; }
        await sleep(every);
    }
}

export function upgraderPageMixin(base) {
    return {
        ...base,
        solMe: null,
        solDust: 0,
        cards: null,           // the wallet's Flobit cards (collection API), re-mapped when the pool snapshot changes
        userCheckLoading: false,
        init() {
            const sync = (s) => {
                const a = (s && s.address) || addressOf(wallet()) || null;
                if (a === this.solMe) { return; }
                this.solMe = a;
                this.wallet = null; this.components = null; this.restricted = null; this.pending = []; this.solDust = 0;
                if (a) { this.onUser({addr: a}); }
            };
            window.addEventListener('sol-wallet-change', (e) => sync(e.detail));
            window.addEventListener('sol-wallet-balances-stale', () => this.loadDust());
            sync(null);
            this.refreshPool();
            setInterval(() => { if (!document.hidden && !this.modal.open) { this.refreshPool(); } }, 60000);
        },

        // ---------------------------------------------------------------------------------------- Flow hooks, Solana side
        loggedIn() { return !!this.solMe; },
        address() { return this.solMe; },
        dustBalance() { return this.solDust; },
        connect() { const w = wallet(); if (w) { w.connect().catch(() => null); } },
        async refreshPool(minHeight) {
            const c = pcfg();
            if (!c) { return; }
            try {
                const data = await getJson(c.pool + (minHeight ? '?minHeight=' + minHeight : ''));
                if (data && data.rarities) { this.pool = data; if (this.wallet && this.cards) { this.components = P.walletRows(this.cards, this.pool, (ucfg() || {}).flovatarProgram); } }
            } catch (e) { /* keep the page snapshot */ }
        },
        onUser(user) {
            if (!user || !user.addr) { return; }
            this.wallet = user.addr;
            this.components = null;
            this.restricted = [];  // no restriction list on Solana
            this.loadWallet();
            this.refreshStatus();
            this.loadDust();
        },
        async loadWallet() {
            const me = this.wallet;
            if (!me) { return; }
            try {
                const data = await getJson('/sol/api/collection/' + encodeURIComponent(me) + '?fresh=1');
                if (me !== this.wallet) { return; }
                this.cards = (data && data.items && data.items.flobit) || [];
                this.components = P.walletRows(this.cards, this.pool, (ucfg() || {}).flovatarProgram);
                this.checkFailed = (data.errors || []).includes('items');
            } catch (e) {
                if (me === this.wallet) { this.checkFailed = true; }
            }
        },
        checkRestricted() { this.restricted = []; },
        async loadDust() {
            const u = ucfg(), me = this.wallet;
            if (!u || !me) { return; }
            try {
                const [c] = await accountsData([U.configPda(u.program).toBase58()]);
                const cfg = U.decodeConfig(c);
                const [d] = await accountsData([U.ataOf(me, cfg.dustMint).toBase58()]);
                if (me === this.wallet) { this.solDust = P.dustOf(d); }
            } catch (e) { /* keeps the last balance */ }
        },
        async refreshStatus() {
            const u = ucfg(), me = this.wallet;
            if (!u || !me) { return null; }
            try {
                const [c] = await accountsData([U.configPda(u.program).toBase58()]);
                const cfg = U.decodeConfig(c);
                this.statusEnabled = !cfg.commitPaused;
                const pending = (await findPendingUpgrades(u.program, me)).map(P.pendingRow);
                if (me === this.wallet) { this.pending = pending; }
                return {enabled: !cfg.commitPaused, pending};
            } catch (e) {
                // status unreadable: never offer a commit (fail closed, as on Flow)
                this.statusEnabled = false;
                return null;
            }
        },
        // art = the instance's art source (its template ids); layers cropped from a same-origin copy of the same SVG
        thumb(templateId, category) {
            const id = String(templateId);
            const src = P.artUrl((window.SOL_SITE || {}).artHost, id);
            if (category == 'background') { return src; }
            if (!CROPPED[id]) {
                CROPPED[id] = true;
                croppedThumb(id, P.cropUrl(id)).then((url) => { if (url) { this.thumbs[id] = url; } });
            }
            return this.thumbs[id] || src;
        },
        missing() { return null; },
        buyMissingText() { return ''; },

        // ---------------------------------------------------------------------------------------- step 1: commit
        async commit() {
            const u = ucfg();
            if (!u || !this.canConfirm()) { return; }
            const ids = L.selectionIds(this.modal.groups, this.modal.sel);
            const where = P.commitPool(this.modal.groups, this.modal.sel, this.modal.output);
            if (ids.length != L.NEEDED || !where) { return; }
            const me = this.wallet;
            const output = this.modal.output;
            this.flow.state = 'committing';
            let out = null, ticket = null;
            const res = await act('Upgrading your Flobits (1 of 2)', async (say) => {
                const [cd, pd, ns] = await accountsData([U.configPda(u.program).toBase58(), U.poolPda(u.program, where.series, where.outRarity).toBase58(), U.ORAO_NETWORK_STATE]);
                if (!cd || !pd || !ns) { throw new Error(U.UPGRADER_ERRORS[6015]); }
                const cfg = U.decodeConfig(cd);
                if (cfg.commitPaused) { throw new Error(U.UPGRADER_ERRORS[6005]); }
                const pool = U.decodePool(pd);
                if (pool.len <= pool.reserved) { throw new Error(U.UPGRADER_ERRORS[6015]); }
                ticket = pool.nextTicket;
                const nonce = window.crypto.getRandomValues(new Uint8Array(32));
                out = U.commitIx({program: u.program, flovatarProgram: u.flovatarProgram, owner: me, series: where.series, outRarity: where.outRarity,
                    ids, ticket, nonce, dustMint: cfg.dustMint, treasury: new web3.PublicKey(ns.slice(40, 72))});
                return run([out.ix], U.CU.commit, say, U.UPGRADER_ERRORS);
            });
            if (!res.ok) { if (this.flow.state == 'committing') { this.flow.state = ''; } return; }
            window.__solUpgraderTxs = (window.__solUpgraderTxs || []).concat([{step: 'commit', sig: res.out, request: out.request}]);
            fire('sol-wallet-balances-stale');
            this.onCommitted({request: {requestId: String(ticket), requestKey: out.request, inputRarity: L.INPUT_OF[output], outputRarity: output, series: where.series}, sig: res.out});
        },
        onCommitted(detail) {
            if (!this.modal.open) { return; }
            this.modal.sel = {};
            this.flow.request = detail.request;
            this.flow.result = null;
            this.flow.state = 'revealing';
            this.loadWallet();
            this.loadDust();
            this.afterReveal(); // the commit reserved one Flobit: the "left" counts drop by one
            // step 2 right away (a second wallet prompt) once the oracle answered; refused → "Reveal my Flobit"
            this.reveal();
        },
        async afterReveal() {
            await this.refreshStatus();
            let slot = null;
            try { const r = await fetch('/sol/api/rpc', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, credentials: 'same-origin', body: JSON.stringify({method: 'getSlot', params: [{commitment: 'confirmed'}]})}); const j = await r.json(); slot = j && j.result ? Number(j.result) : null; } catch (e) { /* the cached snapshot is refreshed within 60 s */ }
            this.refreshPool(slot);
        },

        // ---------------------------------------------------------------------------------------- step 2: reveal
        async reveal() {
            const u = ucfg();
            const req = this.flow.request;
            if (!u || !req) { return; }
            const mine = () => this.modal.open && this.flow.request === req;
            this.flow.state = 'revealing';
            const wait = await waitRandomness(u.program, req.requestKey);
            if (!mine()) { return; }
            if (wait === 'closed') { await this.revealedElsewhere(req); return; }
            if (wait === 'slow') { this.flow.state = 'ready'; return; }
            const me = this.wallet;
            let got = null;
            const res = await act('Revealing your Flobit (2 of 2)', async (say) => {
                for (let guard = 0; guard < 8; guard++) {
                    const st = await upgradeStatus(u.program, req.requestKey);
                    if (st.closed) { return null; }
                    const [pd] = await accountsData([st.request.pool]);
                    const pool = U.decodePool(pd);
                    const headKey = U.requestPda(u.program, st.request.pool, pool.head).toBase58();
                    const [hd] = await accountsData([headKey]);
                    const head = U.decodeRequest(hd);
                    const [rd] = await accountsData([head.randomnessAccount]);
                    const draw = U.nextDraw(pool, head, rd ? U.decodeRandomness(rd, head.seed) : null);
                    if (!draw) { throw new Error('An earlier upgrade in this pool is still waiting for its randomness. Try again in a minute.'); }
                    if (headKey !== req.requestKey) { say('Revealing an earlier upgrade in the queue first…'); }
                    const sig = await run([U.revealIx({program: u.program, flovatarProgram: u.flovatarProgram, payer: me, requestKey: headKey, request: head, assetId: draw.id})], U.CU.reveal, say, U.UPGRADER_ERRORS);
                    window.__solUpgraderTxs = (window.__solUpgraderTxs || []).concat([{step: headKey === req.requestKey ? 'reveal' : 'reveal-earlier', sig, request: headKey, flobit: String(draw.id)}]);
                    if (headKey === req.requestKey) { got = String(draw.id); return sig; }
                }
                throw new Error('Too many upgrades ahead in the queue. Try again in a minute.');
            }, {quietCancel: true});
            if (!res.ok) {
                // refused or failed: nothing is lost, the result was fixed at commit — "Reveal my Flobit" retries
                const st = await upgradeStatus(u.program, req.requestKey).catch(() => null);
                if (!mine()) { return; }
                if (st && st.closed) { await this.revealedElsewhere(req); } else { this.flow.state = 'ready'; }
                return;
            }
            if (!mine()) { this.refreshStatus(); this.loadWallet(); return; }
            if (got === null) { await this.revealedElsewhere(req); return; }
            await this.showResult({newId: got, rarity: req.outputRarity});
            this.afterReveal();
            this.loadWallet();
        },
        // someone (the site's revealer, another tab) revealed it first: the Flobit is in the wallet already
        async revealedElsewhere(req) {
            this.flow.state = 'done';
            this.flow.result = {id: '', rarity: req.outputRarity, templateId: null, name: 'Your new ' + L.rarityLabel(req.outputRarity) + ' Flobit', category: ''};
            this.afterReveal();
            this.loadWallet();
        },
        async showResult(r) {
            if (this.flow.state == 'done') { return; }
            const u = ucfg();
            const result = {id: String(r.newId), rarity: r.rarity || '', templateId: null, name: '', category: ''};
            try {
                const [d] = await accountsData([U.flobitPda(u.flovatarProgram, r.newId).toBase58()]);
                const a = U.coreAttributes(d);
                const tid = a && a.attributes.template_id ? String(a.attributes.template_id) : null;
                if (tid) {
                    const des = P.designOf(this.pool, result.rarity, tid);
                    result.templateId = tid;
                    result.name = des ? des.name : '';
                    result.category = des ? des.category : '';
                    L.takeFromPool(this.pool, result.rarity, tid);
                }
            } catch (e) { /* show the id and rarity */ }
            this.flow.result = result;
            this.flow.state = 'done';
        },
        resume() {
            const p = this.pending[0];
            if (!p) { return; }
            this.modal.output = p.outputRarity;
            this.modal.open = true;
            this.flow = {state: 'ready', request: p, result: null, polls: 0, polling: false};
        },
        closeModal() {
            if (this.flow.state == 'committing') {
                return; // the wallet prompt is open: the commit may still go through
            }
            this.modal.open = false;
            this.flow = {state: '', request: null, result: null, polls: 0, polling: false};
            this.refreshStatus();
        },
    };
}

if (typeof window !== 'undefined' && pcfg()) {
    window.FlovatarChainMixins = Object.assign(window.FlovatarChainMixins || {}, {upgraderPage: upgraderPageMixin});
}
