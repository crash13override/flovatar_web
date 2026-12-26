import {chainData} from './chain-data';
import * as U from './upgrader-logic.mjs';
import {croppedThumb} from './flobit-thumb.mjs';
import {sweepHash, fmtFlow} from './market-cart-logic.mjs';

/**
 * Flobit Upgrader page (/upgrader, resources/views/upgrader.blade.php). Pool availability per rarity (snapshot from the
 * page, refreshed from GET /api/v2/upgrader/pool) + a picker per rarity that commits 10 Flobits of the rarity below and
 * 20 ĐUST, then reveals. The transactions and the status read are the collection page's (resources/js/actions.js:
 * upgradeFlobits, revealFlobitUpgrades, upgraderStatus); their window events drive the steps here.
 * chainData: the Solana host's /upgrader adds its chain mixin (resources/js/sol-upgrader/page.js: the Solana program's
 * pools, wallet, commit + reveal); Flow = this object as is.
 */
const POOL_URL = '/api/v2/upgrader/pool';
const REQUESTED = new Set(); // template ids whose cropped thumbnail was asked for (not reactive: written outside renders)
const ESTIMATES = new Set(); // sweep estimates already asked for (key = rarity|series|count)

chainData('upgraderPage', (snapshot) => ({
    pool: snapshot || {rarities: [], enabled: false},
    wallet: null,          // address whose Flobits are loaded
    components: null,      // wallet Flobits (null = not loaded yet)
    restricted: null,      // restricted ids among them (null = not checked yet), FlovatarComponentTemplate.isIDRestricted
    restrictedWallet: false,
    checkFailed: false,
    checkSeq: 0,
    thumbs: {},            // templateId -> cropped image URL (flobit-thumb.mjs)
    pending: [],           // this wallet's pending upgrades (on chain)
    statusEnabled: null,   // enabled flag from the wallet's live status read (null = not read; wins over the cached pool)
    modal: {open: false, output: null, groups: [], sel: {}, skipped: ''},
    flow: {state: '', request: null, result: null, polls: 0, polling: false},
    buyEst: {},            // "Buy the missing N": key -> {total, found} from GET /api/v2/marketplace/sweep

    init(){
        this.refreshPool();
        window.addEventListener('user-loaded', (e) => this.onUser(e.detail && e.detail.user));
        window.addEventListener('logged-out', () => { this.wallet = null; this.components = null; this.restricted = null; this.pending = []; });
        window.addEventListener('collections-component-loaded', (e) => this.onComponents(e.detail && e.detail.collections));
        window.addEventListener('flobits-upgrade-committed', (e) => this.onCommitted(e.detail || {}));
        window.addEventListener('flobits-upgrade-revealed', (e) => this.onRevealed(e.detail || {}));
        window.addEventListener('flobits-upgrade-reveal-failed', () => { if(this.flow.state == 'revealing'){ this.flow.state = 'ready'; } });
        window.addEventListener('transaction-error', () => { if(this.flow.state == 'committing'){ this.flow.state = ''; } });
        if(window.user && window.user.addr){
            this.onUser(window.user);
        }
        setInterval(() => { if(!document.hidden && !this.modal.open){ this.refreshPool(); } }, 60000);
    },

    // ---------------------------------------------------------------- data
    async refreshPool(minHeight){
        try {
            const res = await window.axios.get(POOL_URL + (minHeight ? '?minHeight=' + minHeight : ''));
            if(res && res.data && res.data.rarities){
                this.pool = res.data;
            }
        } catch(e){ /* keep the page snapshot */ }
    },
    onUser(user){
        if(!user || !user.addr || user.addr == this.wallet){
            return;
        }
        this.wallet = user.addr;
        this.components = null;
        this.restricted = null;
        this.loadWallet();
        this.refreshStatus();
    },
    loadWallet(){
        if(this.wallet && typeof window.getCollectionsComponent === 'function'){
            window.getCollectionsComponent(this.wallet);
        }
    },
    onComponents(data){
        if(!data || (data.address && this.wallet && ('' + data.address).toLowerCase() != this.wallet.toLowerCase())){
            return;
        }
        this.components = data.components || [];
        this.checkRestricted();
    },
    // restricted Flobits can't be committed (the contract reverts with "Restricted"): read them before the picker opens;
    // if the read fails twice the buttons stay off (fail closed)
    async checkRestricted(){
        const seq = ++this.checkSeq;
        const ids = U.candidateIds(this.components);
        this.checkFailed = false;
        for(let attempt = 0; attempt < 2; attempt++){
            try {
                const r = await window.upgraderRestricted(this.wallet, ids);
                if(seq != this.checkSeq){ return; }
                this.restricted = (r.ids || []).map(String);
                this.restrictedWallet = !!r.address;
                return;
            } catch(e){
                await new Promise((res) => setTimeout(res, 2500));
            }
        }
        if(seq == this.checkSeq){
            this.checkFailed = true;
        }
    },
    async refreshStatus(){
        if(!this.wallet || typeof window.upgraderStatus !== 'function'){
            return null;
        }
        try {
            const st = await window.upgraderStatus(this.wallet);
            this.statusEnabled = !!st.enabled;
            this.pending = st.pending || [];
            const mine = this.flow.request ? '' + this.flow.request.requestId : null;
            Object.keys(st.results || {}).forEach((id) => {
                if(mine && id == mine){
                    this.showResult(st.results[id], st.height);
                } else {
                    window.upgraderForget(this.wallet, id);
                }
            });
            return st;
        } catch(e){
            // status unreadable (e.g. the contract on this network is not Upgrader v2): never offer a commit
            this.statusEnabled = false;
            return null;
        }
    },

    // ---------------------------------------------------------------- view helpers
    isOn(){
        return this.statusEnabled !== null ? this.statusEnabled : !!this.pool.enabled;
    },
    rar(r){
        return U.poolOf(this.pool, r) || {available: 0, designs: [], unknown: 0, inPool: 0};
    },
    label: U.rarityLabel,
    slot: U.slotLabel,
    inputOf(r){ return U.INPUT_OF[r]; },
    fmt(n){ return U.fmtDust(n); },
    // card/row image: the art cropped to its drawn bounds for layer Flobits (backgrounds fill the canvas: original)
    thumb(templateId, category){
        const id = String(templateId);
        const src = '/api/image/template/' + id;
        if(category == 'background'){
            return src;
        }
        if(!REQUESTED.has(id)){
            REQUESTED.add(id);
            croppedThumb(id).then((url) => { if(url){ this.thumbs[id] = url; } });
        }
        return this.thumbs[id] || src;
    },
    walletReady(){
        return this.components !== null && this.restricted !== null;
    },
    eligibleFor(r){
        return U.eligible(this.components || [], this.pool, r, this.restricted);
    },
    state(r){
        const el = this.walletReady() ? this.eligibleFor(r) : {groups: []};
        return {pool: Object.assign({}, this.pool, {enabled: this.isOn()}), output: r, loggedIn: this.loggedIn() && !!this.wallet, walletLoaded: this.walletReady(),
            checkFailed: this.checkFailed, restrictedWallet: this.restrictedWallet,
            eligibleCount: U.bestSeriesCount(el.groups), pending: this.pending.length, dust: this.dustBalance(),
            maxPending: this.pool.maxPending || 3};
    },
    reason(r){
        return U.blockReason(this.state(r));
    },
    reasonText(r){
        return U.reasonText(this.reason(r), r, this.state(r));
    },
    walletLine(){
        if(!this.walletReady()){
            return 'Loading your Flobits…';
        }
        const n = (r) => U.bestSeriesCount(this.eligibleFor(r).groups);
        return 'You have ' + n('legendary') + ' Epic, ' + n('epic') + ' Rare and ' + n('rare') + ' Common Flobits to upgrade · ' + U.fmtDust(this.dustBalance()) + ' ĐUST';
    },

    // ---------------------------------------------------------------- "Buy the missing N" (marketplace sweep)
    // Fewer than 10 eligible Flobits: a link to the marketplace sweep pre-filled with the missing count, the input
    // rarity, Flobit layers and the series to complete (resources/js/app/market-cart.js). Flow Wallet only.
    missing(r){
        if(this.reason(r) != 'few' || !this.walletReady() || (this.$store.cart && this.$store.cart.dapper)){
            return null;
        }
        return U.missingPlan(this.eligibleFor(r).groups, this.pool, r);
    },
    missingKey(m){ return m.input + '|' + m.series + '|' + m.need; },
    buyMissingUrl(r){
        const m = this.missing(r);
        if(!m){
            return '/marketplace';
        }
        return sweepHash({kind: 'flobit', rarity: m.input, layers: true, series: m.series, count: m.need,
            label: U.rarityLabel(m.input) + ' Flobit layers of series ' + m.series + ' (for the Upgrader)'});
    },
    buyMissingText(r){
        const m = this.missing(r);
        if(!m){
            return '';
        }
        const key = this.missingKey(m);
        if(!ESTIMATES.has(key)){
            ESTIMATES.add(key);
            this.loadEstimate(m, key);
        }
        const est = this.buyEst[key];
        const base = 'Buy the missing ' + m.need;
        if(est && est.found >= m.need){
            return base + ' (cheapest ~' + fmtFlow(est.total) + ' FLOW)';
        }
        if(est && est.found < m.need){
            return est.found ? base + ' (' + est.found + ' listed now)' : '';
        }
        return base;
    },
    async loadEstimate(m, key){
        try {
            const q = new URLSearchParams({kind: 'flobit', rarity: m.input, layers: '1', series: String(m.series), count: String(m.need)});
            const res = await fetch('/api/v2/marketplace/sweep?' + q.toString(), {headers: {Accept: 'application/json'}});
            const data = await res.json();
            const me = this.wallet ? String(this.wallet).toLowerCase() : '';
            const items = (data.items || []).filter((it) => it.seller !== me).slice(0, m.need);
            this.buyEst = Object.assign({}, this.buyEst, {[key]: {total: items.reduce((s, it) => s + Number(it.price || 0), 0), found: items.length}});
        } catch (e) {
            ESTIMATES.delete(key);
        }
    },

    // ---------------------------------------------------------------- picker
    openPicker(r){
        if(this.reason(r)){
            return;
        }
        const el = this.eligibleFor(r);
        this.modal.output = r;
        this.modal.groups = el.groups;
        this.modal.sel = {};
        const skip = el.skipped.unknownSeries + el.skipped.noPool;
        const notes = [];
        if(el.skipped.restricted){
            notes.push(el.skipped.restricted + (el.skipped.restricted == 1 ? ' restricted Flobit is' : ' restricted Flobits are') + ' not shown.');
        }
        if(skip){
            notes.push(skip + (skip == 1 ? ' Flobit can' : ' Flobits can') + '\'t be used right now (still being listed, or nothing of this rarity left for its series).');
        }
        this.modal.skipped = notes.join(' ');
        this.flow = {state: '', request: null, result: null, polls: 0, polling: false};
        this.modal.open = true;
    },
    picked(){ return U.selectedCount(this.modal.sel); },
    roomFor(g){ return U.room(this.modal.groups, this.modal.sel, g); },
    inc(g){
        if(this.roomFor(g) > 0){
            this.modal.sel = Object.assign({}, this.modal.sel, {[g.templateId]: (this.modal.sel[g.templateId] || 0) + 1});
        }
    },
    dec(g){
        const q = (this.modal.sel[g.templateId] || 0) - 1;
        const sel = Object.assign({}, this.modal.sel);
        if(q > 0){ sel[g.templateId] = q; } else { delete sel[g.templateId]; }
        this.modal.sel = sel;
    },
    autoPick(){ this.modal.sel = U.autoPick(this.modal.groups); },
    // same-slot rule: per-slot counts of a rarity section + the picker's live 'What you can get' line
    slotN(r, cat){ return U.slotCounts(this.pool, r)[cat] || 0; },
    canGet(){ return U.outcome(this.pool, this.modal.output, this.modal.groups, this.modal.sel); },
    outcomeText(){
        const out = U.rarityLabel(this.modal.output);
        const slot = U.outcomeSlot(this.pool, this.modal.output, this.modal.groups, this.modal.sel);
        return slot ? '1 random ' + out + ' ' + U.slotLabel(slot) : '1 random ' + out + ' Flobit (any slot)';
    },
    canConfirm(){
        return this.picked() == U.NEEDED && !this.reason(this.modal.output);
    },
    commit(){
        if(!this.canConfirm()){
            return;
        }
        const ids = U.selectionIds(this.modal.groups, this.modal.sel);
        if(ids.length != U.NEEDED){
            return;
        }
        this.flow.state = 'committing';
        window.upgradeFlobits(ids);
    },

    // ---------------------------------------------------------------- commit / reveal (collection page flow)
    onCommitted(detail){
        if(!this.modal.open){
            return;
        }
        this.modal.sel = {};
        this.flow.request = detail.request;
        this.flow.result = null;
        this.flow.state = 'revealing';
        this.loadWallet();
        if(typeof window.refreshProfile === 'function'){ window.refreshProfile(); }
        this.afterReveal(); // the commit reserved one Flobit: the "left" counts drop by one
        // step 2 right away (a second wallet prompt): if it is refused, "Reveal my Flobit" or anyone's reveal finishes it
        window.revealFlobitUpgrades();
        this.poll(true);
    },
    onRevealed(detail){
        const mine = this.flow.request ? '' + this.flow.request.requestId : null;
        const hit = (detail.revealed || []).find((r) => '' + r.requestId == mine);
        const refund = (detail.refunded || []).find((r) => '' + r.requestId == mine);
        if(hit){
            this.showResult({newId: hit.newId, rarity: hit.rarity, refunded: false});
        } else if(refund){
            this.showResult({newId: null, refunded: true});
        } else if(mine){
            // earlier upgrades in the queue were revealed first: ours is next
            this.flow.state = 'ready';
            this.poll(true);
        }
        this.afterReveal();
    },
    async afterReveal(){
        const st = await this.refreshStatus();
        this.refreshPool(st && st.height ? st.height : null);
    },
    poll(reset){
        if(reset){ this.flow.polls = 0; }
        if(this.flow.polling){ return; }
        this.flow.polling = true;
        const tick = async () => {
            this.flow.polls++;
            await this.refreshStatus();
            if(this.flow.state == 'done' || this.flow.state == 'refunded' || !this.flow.request || this.flow.polls > 60){
                this.flow.polling = false;
                return;
            }
            setTimeout(tick, 4000);
        };
        setTimeout(tick, 3000);
    },
    async showResult(r, height){
        if(this.flow.state == 'done' || this.flow.state == 'refunded'){
            return;
        }
        if(this.flow.request){ window.upgraderForget(this.wallet, '' + this.flow.request.requestId); }
        if(r.refunded){
            this.flow.state = 'refunded';
            return;
        }
        const result = {id: '' + r.newId, rarity: r.rarity || '', templateId: null, name: '', category: ''};
        try {
            const res = await window.axios.get('/api/v2/components/' + r.newId + '/data');
            const item = res && res.data ? (res.data.item || res.data) : null;
            if(item){
                result.templateId = item.templateId || null;
                result.name = item.name || '';
                result.category = item.category || '';
                result.rarity = item.rarity || result.rarity;
            }
        } catch(e){ /* not indexed yet: show the id and rarity */ }
        if(result.templateId){ U.takeFromPool(this.pool, result.rarity, result.templateId); }
        this.flow.result = result;
        this.flow.state = 'done';
        this.refreshPool(height || null);
    },
    reveal(){
        this.flow.state = 'revealing';
        window.revealFlobitUpgrades();
        this.poll(true);
    },
    resume(){
        const p = this.pending[0];
        if(!p){ return; }
        window.upgraderRemember(this.wallet, '' + p.requestId);
        this.modal.output = p.outputRarity;
        this.modal.open = true;
        this.flow = {state: 'ready', request: p, result: null, polls: 0, polling: false};
        this.poll(true);
    },
    stepTitle(){
        switch(this.flow.state){
            case 'committing': return 'Step 1 of 2: commit';
            case 'done': return 'Flobit upgraded!';
            case 'refunded': return 'Upgrade refunded';
            default: return 'Step 2 of 2: reveal';
        }
    },
    closeModal(){
        if(this.flow.state == 'committing'){
            return; // the wallet prompt is open: the commit may still go through
        }
        this.modal.open = false;
        this.flow = {state: '', request: null, result: null, polls: 0, polling: false};
        this.refreshStatus();
    },
}));
