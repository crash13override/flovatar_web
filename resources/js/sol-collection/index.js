/**
 * Collection page of the Solana host (docs/SOLANA-SITE.md §Collection page). The page is testnet's Flow collection page
 * (resources/views/collection.blade.php, Alpine `collectionData` of resources/js/app/collection.js, registered through
 * chainData). This module installs the `collectionData` chain mixin (window.FlovatarChainMixins, read when app.js
 * registers the component): same UI, the data and the actions swapped for Solana —
 *   data      GET /sol/api/collection/{address} (server indexes + server RPC) → the Flow shapes (./adapter.mjs)
 *   ĐUST      balances of the site's mint (+ the devnet test mint) through the site's RPC proxy (POST /sol/rpc), never a
 *             public RPC from the browser; Daily / Earned ĐUST = the builders program's drip for the wallet's Flovatars
 *   claim     Claim ĐUST = claim_drip for up to DRIP_PER_TX Flovatars in ONE transaction (idempotent ĐUST account
 *             first), signed by window.FlovatarWallet (send.mjs: fresh blockhash, our CU price, one wallet request,
 *             /sol/api/send relay); "Paid N of M days" from the DripClaimed events
 *   airdrops  Flow's Inbox airdrops have no Solana counterpart: 0, button disabled, note in the page
 *   send      Send ĐUST = Token-2022 transfer of the site's mint through the wallet relay (/sol/api/wallet/send)
 *   packs     the Flow pack modal; "Open pack" = open_pack (sol-packs) with the Portal's contents
 *   upgrade   the Flow upgrade bar + modal (Flobit tab): Flobit Upgrader program (SOL_SITE.upgrader, ../sol-upgrader/tx.mjs)
 *             in TWO wallet transactions like the Flow Upgrader v2: 1. commit (burn 10 Flobits of one series + rarity and
 *             Đ20, request ORAO randomness) → "Revealing…" while the oracle answers (seconds) → 2. reveal (draw, receive
 *             the Flobit; reveals of earlier upgrades in the same pool first: the program reveals in commit order). A
 *             pending upgrade of this wallet (closed tab, reload) shows in the upgrade bar with a Reveal button.
 * Flow host: nothing here runs (no window.SOL_SITE.collection), the Flow component is unchanged.
 */
import * as web3 from '@solana/web3.js';
import {toFlowShapes, dustNumber, dripPlan, dripUnits, nextDrip, claimError, templateImage, DRIP_PER_TX} from './adapter.mjs';
import * as B from '../sol-builders/tx.mjs';
import {configPda} from '../sol-site/tx.mjs';
import {run, accountData, accountsData, explorer} from '../sol-site/client.mjs';
import {wallet, addressOf, requireWallet} from '../sol-site/wallet.mjs';
import {createProxyRpc, readBalances, formatUnits, parseUnits} from '../sol-wallet/balances.mjs';
import {buildTokenTransfer, createWalletRelay, recipientProblem} from '../sol-wallet/transfer.mjs';
import {buildOpenPackTx} from '../sol-packs/tx.mjs';
import * as U from '../sol-upgrader/tx.mjs';

const ccfg = () => ((window.SOL_SITE || {}).collection) || null;
const ucfg = () => ((window.SOL_SITE || {}).upgrader) || null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fire = (name, detail = {}) => window.dispatchEvent(new CustomEvent(name, {detail}));
const proxy = () => createProxyRpc('/sol/rpc');
const fmtDate = (unix) => new Date(unix * 1000).toLocaleString(undefined, {dateStyle: 'medium', timeStyle: 'short'});

async function getJson(url) {
    const res = await fetch(url, {headers: {Accept: 'application/json'}, credentials: 'same-origin'});
    const body = await res.json().catch(() => null);
    if (!res.ok) { throw new Error((body && (body.message || body.error)) || ('HTTP ' + res.status)); }
    return body;
}

/** The v2 layout's loader + error modal around one wallet action (same events as the Flow actions). */
async function act(label, fn) {
    fire('loading-start', {kind: 'work', label});
    try {
        const out = await fn((msg) => fire('loading-progress', {label: msg}));
        fire('loading-completed');
        return out;
    } catch (e) {
        fire('loading-completed');
        fire('transaction-error', {message: claimError(e)});
        return null;
    }
}

/** [idempotent ĐUST account of the owner, claim_drip × ids]: one transaction claims several Flovatars (payer = owner). */
export function dripIxs({program, owner, ids, dustMint}) {
    return [B.createAtaIdempotentIx({payer: owner, owner, mint: dustMint}),
        ...ids.map((id) => B.claimDripIx({program, payer: owner, owner, flovatarId: id, dustMint}))];
}

/** Flow v2 rules: a Flobit layer (accessory / hat / eyeglasses / background), same rarity + series, common/rare/epic; our flovatar instance. */
export function solUpgradable(self, base, component) {
    const u = ucfg(), s = self.solUpg;
    if (!u || !s || !s.cfg || !s.maps || s.cfg.commitPaused || !self.isCollectionOwner()) { return false; }
    if (component.program && component.program !== u.flovatarProgram) { return false; }
    // no Flow-side template lookup (base.isComponentUpgradableFlobit): the on-chain category map decides (layers only
    // excludes Sparks / boosts / kits), so a template the site's table lacks still works
    void base;
    const tid = (c) => (c.metadata ? c.metadata.templateId : c.templateId);
    const info = U.templateInfo(s.maps.cm, s.maps.rm, tid(component));
    if (!info || !U.isFlobitLayer(info.category) || info.rarity < 1 || info.rarity > 3) { return false; }
    const first = self.burnList && self.burnList[0] ? U.templateInfo(s.maps.cm, s.maps.rm, tid(self.burnList[0])) : null;
    return !first || first.series === info.series;
}

/** Pending upgrades of `owner`: every pool's tickets head..next (≤ 20 per pool) whose request belongs to it. */
export async function findPendingUpgrades(program, owner, read = accountsData) {
    const pools = U.POOLS.map(([s, r]) => U.poolPda(program, s, r).toBase58());
    const pd = await read(pools);
    const keys = [];
    pd.forEach((d, i) => {
        if (!d) { return; }
        const p = U.decodePool(d);
        for (let t = p.head; t < p.nextTicket && t < p.head + 20n; t++) { keys.push(U.requestPda(program, pools[i], t).toBase58()); }
    });
    if (!keys.length) { return []; }
    const rd = await read(keys);
    const out = [];
    rd.forEach((d, i) => { if (d) { const q = U.decodeRequest(d); if (q.owner === String(owner)) { out.push({requestKey: keys[i], request: q}); } } });
    return out;
}

/** {closed} once revealed / cancelled, else {request, randomness (null while the oracle works)}. */
export async function upgradeStatus(program, requestKey, read = accountsData) {
    const [d] = await read([requestKey]);
    if (!d) { return {closed: true}; }
    const request = U.decodeRequest(d);
    const [r] = await read([request.randomnessAccount]);
    return {closed: false, request, randomness: r ? U.decodeRandomness(r, request.seed) : null};
}

export function collectionMixin(base) {
    return {
        ...base,
        solMe: null,
        solLoaded: false,
        solError: '',
        solIslands: [],
        solFuns: [],
        solDrip: null,
        solDust: [],
        solDustExtra: [],
        solPackInfo: {},
        solClaim: {busy: false, text: '', sig: ''},
        // Flobit Upgrader: cfg/maps from chain; state '' | commit | revealing | ready | slow | done | error
        solUpg: {cfg: null, maps: null, pending: [], state: '', text: '', request: null, result: null, sig: ''},
        init() {
            base.init.call(this);
            const sync = (s) => { this.solMe = (s && s.address) || addressOf(wallet()); };
            window.addEventListener('sol-wallet-change', (e) => { sync(e.detail); this.solUpgLoad(); });
            sync(null);
            // the Flow pack modal's "Open pack" button calls window.openPack(id)
            window.openPack = (id) => this.solOpenPack(id);
        },
        // x-init of the Flow view: initCollection($dispatch, address, name, dustEnabled) — this one reads Solana
        initCollection(dispatch) {
            window.dispatch = dispatch;
            this.solLoad(false);
            this.solBalances();
            this.solUpgLoad();
        },
        async solLoad(fresh) {
            const c = ccfg();
            if (!c) { return; }
            try {
                const data = await getJson(c.api + (fresh ? '?fresh=1' : ''));
                const s = toFlowShapes(data, window.templates || this.templates);
                this.solPackInfo = s.packInfo;
                this.solIslands = s.islands;
                this.solFuns = s.funs;
                this.solDrip = data.drip || null;
                this.loadCollectionsFlovatar({flovatars: s.flovatars});
                this.loadCollectionsFlovatarSale({flovatarSales: s.flovatarSales});
                this.loadCollectionsFlobot({flobots: s.flobots});
                this.loadCollectionsFlobotSale({flobotSales: s.flobotSales});
                this.loadCollectionsCollectible({collectibles: s.collectibles});
                this.componentSalesTemp = s.componentSales;
                this.loadCollectionsComponent({components: s.components});
                this.loadCollectionsPack({packs: s.packs});
                this.solError = (data.errors || []).length ? 'Part of this wallet could not be read right now. Reload in a moment.' : '';
            } catch (e) {
                this.solError = 'Solana is not answering right now. Try again in a moment.';
            }
            this.solLoaded = true;
        },
        async solBalances() {
            const c = ccfg();
            if (!c || !c.dust || !c.dust.length) { return; }
            try {
                const b = await readBalances(proxy(), this.address, c.dust, {withOthers: false});
                this.solDust = b.dust.map((t) => ({...t, text: formatUnits(t.amount, t.decimals, {maxFrac: 2})}));
                this.solDustExtra = this.solDust.filter((t) => !t.primary);
            } catch (e) { /* the box keeps Đ 0.00 */ }
        },

        // ---------------------------------------------------------------------------------------- Flow hooks, Solana side
        isCollectionOwner() { return !!this.solMe && this.solMe === this.address; },
        currentAddressCollection() { return this.solMe; },
        isDapperWallet() { return false; },
        loggedIn() { return !!this.solMe; },
        hasParentAccount() { return false; },
        hasChildAccounts() { return false; },
        refreshFlowWallet() { return Promise.resolve(null); },
        refreshClaimables() { return this.solLoad(true); },
        loadRewindPacks() {},
        getSportvatarCodes() {},
        dustBalance() {
            const p = this.solDust.find((t) => t.primary);
            return p ? dustNumber(p.amount) : 0;
        },
        dailyDust() { return this.solDrip ? dustNumber(this.solDrip.per_day_e8) : 0; },
        totalDust() { return this.solDrip ? dustNumber(this.solDrip.claimable_e8) : 0; },
        airdropFlobits() { return 0; },
        isComponentUpgradableFlobit(component) { return solUpgradable(this, base, component); },
        getComponentMint(component) {
            const m = component.metadata ? component.metadata.mint : component.mint;
            const own = component.metadata ? component.metadata.maxMintable : component.maxMintable;
            const max = own !== undefined && own !== null ? own : this.getMaxMintable(component.metadata ? component.metadata.templateId : component.templateId);
            return m ? '# ' + m + ' / ' + max : '#' + component.id;
        },
        // stacks + Sparks/booster tiles: the cards' own art (their art source), not this host's template ids
        componentsStackedFlobit() { return base.componentsStackedFlobit.call(this).map((s) => ({...s, image: templateImage(this.components, s.templateId, (window.SOL_SITE || {}).artHost)})); },
        componentsStackedTerraKit() { return base.componentsStackedTerraKit.call(this).map((s) => ({...s, image: templateImage(this.components, s.templateId, (window.SOL_SITE || {}).artHost)})); },
        tplImg(kind, fallback) { return templateImage(this.components, (this.boostTpl || {})[kind] || fallback, (window.SOL_SITE || {}).artHost); },
        packType(pack) { const i = this.solPackInfo[String(pack)]; return i ? i.type : 'standard'; },
        solExplorer(sig) { return explorer('tx', sig); },
        solClaimText() {
            if (this.solClaim.text) { return this.solClaim.text; }
            if (!this.isCollectionOwner() || !this.solDrip) { return ''; }
            const c = ccfg();
            if (!c || !c.claim) { return Object.keys(this.solDrip.flovatars || {}).length ? 'ĐUST claims open on this network once the builders program is live.' : ''; }
            if (!dripPlan(this.solDrip).length) {
                const next = nextDrip(this.solDrip);
                return next ? 'Your next ĐUST can be claimed from ' + fmtDate(next) + '.' : '';
            }
            return '';
        },

        // ---------------------------------------------------------------------------------------- Claim ĐUST (drip)
        claimAllDustWithIds() { return this.solClaimDrip(); },
        async solClaimDrip() {
            const c = ccfg();
            if (this.solClaim.busy || !this.isCollectionOwner()) { return; }
            if (!c || !c.claim || !c.dripProgram) { this.solClaim = {busy: false, sig: '', text: 'ĐUST claims open on this network once the builders program is live.'}; return; }
            const plan = dripPlan(this.solDrip);
            if (!plan.length) { this.solClaim = {busy: false, sig: '', text: this.solClaimText() || 'Nothing to claim yet: the drip pays once more than a day has passed.'}; return; }
            const batch = plan[0];
            const me = this.solMe;
            const program = c.dripProgram;
            this.solClaim = {busy: true, sig: '', text: ''};
            const sig = await act('Claiming ĐUST', async (say) => {
                const cfgBytes = await accountData(configPda(program).toBase58());
                if (!cfgBytes) { throw new Error('The ĐUST drip is not open on this network yet.'); }
                const dustMint = B.decodeConfig(cfgBytes).dustMint;
                return run(dripIxs({program, owner: me, ids: batch.ids, dustMint}), dripUnits(batch.ids.length), say, B.BUILDER_ERRORS);
            });
            if (!sig) { this.solClaim = {busy: false, sig: '', text: ''}; return; }
            const rest = plan.slice(1).reduce((n, p) => n + p.ids.length, 0);
            const n = batch.ids.length;
            this.solClaim = {busy: false, sig, text: 'Claimed Đ ' + window.formatPrice(dustNumber(batch.amount_e8)) + ' for ' + n + (n === 1 ? ' Flovatar.' : ' Flovatars.')
                + (rest ? ' ' + rest + ' more ' + (rest === 1 ? 'Flovatar has' : 'Flovatars have') + ' ĐUST waiting: press Claim again (up to ' + DRIP_PER_TX + ' per transaction).' : '')};
            this.solPaidNote(sig, batch);
            fire('sol-wallet-balances-stale');
            setTimeout(() => { this.solLoad(true); this.solBalances(); }, 2500);
        },
        /** Spec v1.2: a claim bigger than what's left of the day's cap pays the whole days that fit: say so. */
        async solPaidNote(sig, batch) {
            const want = {};
            const rows = (this.solDrip && this.solDrip.flovatars) || {};
            for (const id of batch.ids) { want[id] = Number((rows[id] && rows[id].days) || 0); }
            for (let i = 0; i < 4; i++) {
                try {
                    const d = await getJson('/sol/api/drip-claimed/' + encodeURIComponent(sig));
                    const ev = (d.events || []).filter((e) => want[String(e.flow_id)] !== undefined);
                    if (ev.length) {
                        const short = ev.filter((e) => e.days < want[String(e.flow_id)]);
                        if (short.length && this.solClaim.sig === sig) {
                            this.solClaim = {...this.solClaim, text: this.solClaim.text + ' Today\u2019s ĐUST cap was reached: ' + short.map((e) => '#' + e.flow_id + ' got ' + e.days + ' of ' + want[String(e.flow_id)] + ' days').join(', ') + '; claim the rest tomorrow.'};
                        }
                        return;
                    }
                } catch (e) { /* the transaction link stays */ }
                await new Promise((r) => setTimeout(r, 1500));
            }
        },

        // ---------------------------------------------------------------------------------------- Send ĐUST
        async sendDust() {
            const c = ccfg();
            const t = this.solDust.find((x) => x.primary) || (c && c.dust && c.dust[0]);
            const to = String(this.sendDustAddress || '').trim();
            const problem = !this.isCollectionOwner() ? 'Connect this wallet to send its ĐUST.'
                : (!c || !c.send ? 'Sending ĐUST is not available on this site.' : (!t ? 'No ĐUST mint on this network.' : recipientProblem(web3, this.solMe, to, {token: true})));
            const amount = t ? parseUnits(String(this.sendDustAmount), t.decimals) : null;
            if (problem || amount === null || (t.amount !== undefined && BigInt(t.amount) < amount)) {
                fire('transaction-error', {message: problem || (amount === null ? 'Type an amount above 0.' : 'This wallet holds only ' + t.text + ' ' + t.label + '.')});
                return;
            }
            const me = this.solMe;
            const relay = createWalletRelay({rpc: proxy(), sendUrl: c.send.send, simulateUrl: c.send.simulate});
            const sig = await act('Sending ĐUST', (say) => requireWallet().signAndSend(({blockhash}) => buildTokenTransfer(web3, {from: me, to, mint: t.mint, amount, decimals: t.decimals, blockhash}),
                {relay, onStatus: (stage, text) => say(text)}));
            if (sig) { this.sendDustAmount = 0; this.sendDustAddress = ''; fire('sol-wallet-balances-stale'); setTimeout(() => this.solBalances(), 2000); }
        },

        // ---------------------------------------------------------------------------------------- Flobit Upgrader
        /** Upgrader config + the flovatar maps (series / rarity of each template) + this wallet's pending upgrades. */
        async solUpgLoad() {
            const u = ucfg();
            if (!u) { return; }
            try {
                const [c] = await accountsData([U.configPda(u.program).toBase58()]);
                if (!c) { return; }
                const cfg = U.decodeConfig(c);
                const [cm, rm] = await accountsData([cfg.catmap, cfg.raritymap]);
                this.solUpg = {...this.solUpg, cfg, maps: {cm, rm}};
                if (this.isCollectionOwner()) { this.solUpg = {...this.solUpg, pending: await findPendingUpgrades(u.program, this.solMe)}; }
            } catch (e) { /* the upgrade bar keeps its note */ }
        },
        /** The note under the upgrade button on Solana. */
        solUpgNote() {
            const u = ucfg(), s = this.solUpg;
            if (!u) { return 'Flobit upgrades are not on Solana yet.'; }
            if (!s.cfg) { return ''; }
            if (s.cfg.commitPaused) { return 'The Flobit Upgrader is paused right now.'; }
            return '10 accessory / hat / eyeglasses / background Flobits, same series and rarity, + Đ' + window.formatPrice(Number(s.cfg.dustPrice) / 1e8) + ' → 1 of the next rarity. Two signatures: burn, then reveal.';
        },
        /** Button of the upgrade bar / modal for a pending upgrade (after a reload or a closed tab). */
        solUpgResume() {
            const p = this.solUpg.pending[0];
            if (!p) { return; }
            this.showUpgradeFlobitModal = true;
            this.upgradeFlobitsStarted = true;
            this.solUpgWait(p.requestKey);
        },
        // the Flow modal's "Burn 10 Flobits + 20Ð to Upgrade" button
        async upgradeFlobits() {
            const u = ucfg(), s = this.solUpg;
            if (!u || !s.cfg) { fire('transaction-error', {message: 'Flobit upgrades are not on Solana yet.'}); return; }
            const plan = U.planUpgrade(this.burnList.map((c) => ({id: c.id, templateId: c.metadata ? c.metadata.templateId : c.templateId})), s.maps.cm, s.maps.rm);
            if (plan.error) { fire('transaction-error', {message: plan.error}); return; }
            const me = this.solMe;
            this.upgradeFlobitsStarted = true;
            this.solUpg = {...this.solUpg, state: 'commit', text: 'Step 1 of 2: burn 10 Flobits + Đ' + window.formatPrice(Number(s.cfg.dustPrice) / 1e8) + '.', result: null, sig: ''};
            let out = null;
            const sig = await act('Upgrading your Flobits (1 of 2)', async (say) => {
                const [pd, ns] = await accountsData([U.poolPda(u.program, plan.series, plan.outRarity).toBase58(), U.ORAO_NETWORK_STATE]);
                if (!pd || !ns) { throw new Error(U.UPGRADER_ERRORS[6015]); }
                const pool = U.decodePool(pd);
                if (pool.len <= pool.reserved) { throw new Error(U.UPGRADER_ERRORS[6015]); }
                const nonce = window.crypto.getRandomValues(new Uint8Array(32));
                out = U.commitIx({program: u.program, flovatarProgram: u.flovatarProgram, owner: me, series: plan.series, outRarity: plan.outRarity,
                    ids: this.burnList.map((c) => c.id), ticket: pool.nextTicket, nonce, dustMint: s.cfg.dustMint, treasury: new web3.PublicKey(ns.slice(40, 72))});
                return run([out.ix], U.CU.commit, say, U.UPGRADER_ERRORS);
            });
            if (!sig) { this.upgradeFlobitsStarted = false; this.solUpg = {...this.solUpg, state: '', text: ''}; return; }
            this.burnList = [];
            this.burnRarity = null;
            fire('sol-wallet-balances-stale');
            this.solUpg = {...this.solUpg, sig};
            await this.solUpgWait(out.request);
        },
        /** "Revealing…": wait for the oracle (seconds), then offer step 2. */
        async solUpgWait(requestKey) {
            const t0 = Date.now();
            this.upgradeFlobitsStarted = true;
            this.solUpg = {...this.solUpg, state: 'revealing', request: requestKey, text: 'Revealing… the randomness oracle answers in a few seconds. Your Flobits are burned: the upgrade can only end with your new Flobit.'};
            for (;;) {
                const st = await upgradeStatus(ucfg().program, requestKey).catch(() => null);
                if (st && st.closed) { this.solUpg = {...this.solUpg, state: 'done', text: 'Your upgrade was revealed. Your new Flobit is in your collection.', result: null}; this.solLoad(true); return; }
                if (st && st.randomness) { break; }
                if (Date.now() - t0 > 90000) {
                    this.solUpg = {...this.solUpg, state: 'slow', text: 'The randomness oracle is slow right now. Nothing is lost: come back later and press Reveal (this page finds your upgrade).'};
                    return;
                }
                await sleep(2000);
            }
            this.solUpg = {...this.solUpg, state: 'ready', text: 'Step 2 of 2: the draw is ready. Reveal it to receive your Flobit.'};
        },
        /** Step 2: reveal every earlier request of this pool still waiting (commit order), then ours; show the Flobit. */
        async solUpgReveal() {
            const u = ucfg();
            const requestKey = this.solUpg.request;
            const me = this.solMe;
            const got = await act('Revealing your Flobit (2 of 2)', async (say) => {
                for (let guard = 0; guard < 8; guard++) {
                    const st = await upgradeStatus(u.program, requestKey);
                    if (st.closed) { return null; }
                    const [pd] = await accountsData([st.request.pool]);
                    const pool = U.decodePool(pd);
                    const headKey = U.requestPda(u.program, st.request.pool, pool.head).toBase58();
                    const [hd] = await accountsData([headKey]);
                    const head = U.decodeRequest(hd);
                    const [rd] = await accountsData([head.randomnessAccount]);
                    const draw = U.nextDraw(pool, head, U.decodeRandomness(rd, head.seed));
                    if (!draw) { throw new Error('An earlier upgrade in this pool is still waiting for its randomness. Try again in a minute.'); }
                    if (headKey !== requestKey) { say('Revealing an earlier upgrade in the queue first…'); }
                    await run([U.revealIx({program: u.program, flovatarProgram: u.flovatarProgram, payer: me, requestKey: headKey, request: head, assetId: draw.id})], U.CU.reveal, say, U.UPGRADER_ERRORS);
                    if (headKey === requestKey) { return draw.id; }
                }
                throw new Error('Too many upgrades ahead in the queue. Try again in a minute.');
            });
            const st = await upgradeStatus(u.program, requestKey).catch(() => null);
            if (!st || !st.closed) { return; } // error shown by act(); the Reveal button stays
            this.upgradeFlobitsStarted = true;
            this.solUpg = {...this.solUpg, state: 'done', text: 'Upgrade complete! Your new Flobit is in your wallet.', result: got !== null ? await this.solUpgResult(got) : null,
                pending: this.solUpg.pending.filter((p) => p.requestKey !== requestKey)};
            // the collection's read layer gives the card its name + image: reload, then show the same card
            setTimeout(async () => {
                try { await this.solLoad(true); } catch (e) { /* the card keeps the on-chain data */ }
                const c = got !== null ? (this.components || []).find((x) => String(x.id) === String(got)) : null;
                if (c && this.solUpg.result && this.solUpg.result.id === String(got)) {
                    this.solUpg = {...this.solUpg, result: {...this.solUpg.result, name: c.name || this.solUpg.result.name, image: c.image || this.solUpg.result.image}};
                }
            }, 2500);
        },
        async solUpgResult(id) {
            const u = ucfg();
            const [d] = await accountsData([U.flobitPda(u.flovatarProgram, id).toBase58()]);
            const a = U.coreAttributes(d);
            const templateId = a && a.attributes.template_id ? Number(a.attributes.template_id) : null;
            const tpl = (window.templates || this.templates || []).find((t) => Number(t.flow_id) === templateId) || null;
            const info = templateId ? U.templateInfo(this.solUpg.maps.cm, this.solUpg.maps.rm, templateId) : null;
            return {id: String(id), templateId, name: (tpl && tpl.name) || ('Flobit #' + id), rarity: info ? U.rarityName(info.rarity) : '', image: templateId ? 'https://flovatar.com/api/image/template/' + templateId : null}; // = the read layer's card image
        },
        solUpgClose() {
            this.showUpgradeFlobitModal = false;
            this.upgradeFlobitsStarted = false;
            if (['done', 'error', ''].includes(this.solUpg.state)) { this.solUpg = {...this.solUpg, state: '', text: '', result: null, request: null}; }
        },

        // ---------------------------------------------------------------------------------------- packs
        async solOpenPack(packId) {
            const info = this.solPackInfo[String(packId)];
            const me = this.solMe;
            const ok = await act('Opening your pack', async () => {
                if (!info || !this.isCollectionOwner()) { throw new Error('Connect the wallet that holds this pack.'); }
                const d = await getJson('/sol/api/pack-open/' + encodeURIComponent(packId));
                if (d.owner && d.owner !== me) { throw new Error('This pack belongs to another wallet.'); }
                fire('pack-opening-started');
                return requireWallet().signAndSend(({blockhash}) => buildOpenPackTx(web3, {program: info.program, owner: me, packId: d.pack_id, items: d.items, salt: d.salt, blockhash}));
            });
            if (!ok) { this.hidePackOpenBtn = false; this.showPackAnimation = false; return; }
            fire('pack-opened');
            await this.solLoad(true);
        },
    };
}

if (typeof window !== 'undefined' && ccfg()) {
    window.FlovatarChainMixins = Object.assign(window.FlovatarChainMixins || {}, {collectionData: collectionMixin});
}
