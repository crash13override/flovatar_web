import Alpine from 'alpinejs';
import party from 'party-js';
import * as C from './market-cart-logic.mjs';
import {croppedThumb} from './flobit-thumb.mjs';

/**
 * Marketplace cart + sweep (Flow Wallet). Alpine store `cart`, markup in resources/views/partials/v2/market-cart.blade.php
 * (marketplace, item pages, Flobit type pages, /upgrader). The cart lives in localStorage (per network), so it survives
 * page changes and reloads and follows other tabs. "Review" re-reads every item on chain (marketplace-cart-check),
 * "Buy" sends one bulk-buy transaction per chunk (resources/js/flow/marketplace-bulk-buy.tx.js, measured size), one
 * after the other; an item sold, delisted or more expensive by then is skipped inside the transaction, never charged.
 * Dapper wallets keep the one-by-one Buy: cart and sweep stay off for them (short note instead).
 */
const NET = process.env.MIX_FLOW_NETWORK || 'testnet';
const KEY = C.STORAGE_KEY + ':' + NET;
const EXPLORER = NET === 'mainnet' ? 'https://www.flowscan.io/tx/' : 'https://testnet.flowscan.io/tx/';
const SWEEP_URL = '/api/v2/marketplace/sweep';
// the marketplace page rewrites its hash on load: keep the sweep pre-fill (Upgrader shortcut) from the first URL
const FIRST_HASH = typeof window !== 'undefined' ? window.location.hash : '';
const CROPS = new Set(); // template ids whose cropped thumbnail was asked for (flobit-thumb.mjs, as on /upgrader)

function load() {
    try {
        return C.parse(window.localStorage.getItem(KEY));
    } catch (e) {
        return [];
    }
}

function blankSweep() {
    return {kind: 'flobit', rarity: 'all', category: 'all', templateid: 'all', series: '', layers: false, count: 10, maxPrice: '', label: ''};
}

Alpine.store('cart', {
    items: [],
    open: false,
    tab: 'cart',                 // cart | sweep
    phase: 'idle',               // idle | checking | review | buying | done | error
    checked: [],                 // items + {status, now} after the on-chain check
    wallet: null,                // {balance, available, restricted}
    progress: {i: 0, n: 0, step: ''},
    result: null,                // {bought, skipped, spent, txIds}
    error: '',
    addr: null,
    dapper: false,
    sweep: blankSweep(),
    sweepState: 'idle',          // idle | finding | preview | error
    sweepFound: null,            // {items, short, matching}
    sweepError: '',
    source: 'cart',              // what the review/buy works on: cart | sweep
    thumbs: {},                  // templateId -> Flobit layer art cropped to its drawn bounds
    bought: {},                  // kind:id bought in this page view (the list refreshes after the indexer catches up)

    init() {
        this.items = load();
        this.syncUser();
        window.addEventListener('storage', (e) => { if (e.key === KEY) { this.items = load(); } });
        window.addEventListener('user-loaded', () => this.syncUser());
        window.addEventListener('logged-out', () => this.syncUser());
        const pre = C.sweepFromHash(FIRST_HASH);
        if (pre) {
            this.sweep = Object.assign(blankSweep(), pre);
            this.tab = 'sweep';
            this.open = true;
        }
    },
    syncUser() {
        this.addr = window.user && window.user.addr ? String(window.user.addr).toLowerCase() : null;
        this.dapper = window.currentWallet === 'dapper';
    },
    save() {
        try {
            window.localStorage.setItem(KEY, JSON.stringify(this.items));
        } catch (e) { /* private mode: the cart lasts for this page */ }
    },

    // ------------------------------------------------------------ cart
    canAdd(sale) {
        const it = C.fromSale(sale);
        return C.cartable(sale, {addr: this.addr, dapper: this.dapper}) && !(it && this.bought[C.key(it)]);
    },
    has(sale) {
        const it = C.fromSale(sale);
        return !!it && C.has(this.items, it);
    },
    toggle(sale, extra = {}) {
        const it = C.fromSale(sale, extra);
        if (!it) {
            return;
        }
        if (C.has(this.items, it)) {
            this.items = C.remove(this.items, it);
        } else if (this.canAdd(sale)) {
            this.items = C.add(this.items, it);
        }
        this.save();
        this.resetReview();
    },
    remove(it) {
        this.items = C.remove(this.items, it);
        this.checked = C.remove(this.checked, it);
        this.save();
        if (!this.items.length) {
            this.resetReview();
        }
    },
    clear() {
        this.items = [];
        this.save();
        this.resetReview();
    },
    count() { return this.items.length; },
    total() { return C.total(this.items); },
    txCount(list) { return C.chunk(list || this.items).length; },
    show(tab = 'cart') {
        this.tab = tab;
        this.open = true;
    },
    hide() {
        if (this.phase === 'buying') {
            return;
        }
        this.open = false;
        if (this.phase === 'done' || this.phase === 'error') {
            this.resetReview();
        }
    },
    resetReview() {
        if (this.phase !== 'buying') {
            this.phase = 'idle';
            this.checked = [];
            this.result = null;
            this.error = '';
        }
    },

    // ------------------------------------------------------------ helpers for the markup
    fmt(n) { return C.fmtFlow(n); },
    statusText(it) { return C.STATUS_TEXT[it.status] || ''; },
    kindLabel(it) { return it.kind === 'flovatar' ? 'Flovatar' : (C.rarityLabel(it.rarity) + ' Flobit').trim(); },
    url(it) { return it.kind === 'flovatar' ? '/flovatars/' + it.id : '/components/' + it.id + '/' + it.seller; },
    img(it) {
        if (it.kind === 'flobit' && it.templateId && it.category !== 'background') {
            const id = String(it.templateId);
            if (!CROPS.has(id)) {
                CROPS.add(id);
                croppedThumb(id).then((url) => { if (url) { this.thumbs = Object.assign({}, this.thumbs, {[id]: url}); } });
            }
            if (this.thumbs[id]) {
                return this.thumbs[id];
            }
        }
        return it.thumb || (it.kind === 'flovatar' ? '/api/image/' + it.id : (it.templateId ? '/api/image/template/' + it.templateId : ''));
    },
    explorer(txId) { return EXPLORER + txId; },
    rows() { return this.phase === 'idle' ? this.items : this.checked; },
    buyList() { return C.buyable(this.checked); },
    summary(list) { return C.summary(list); },
    canPay(list) {
        return !this.wallet || C.affordable(list, this.wallet.available);
    },
    needLine(list) {
        const s = C.summary(list);
        const have = this.wallet ? Number(this.wallet.available) : 0;
        return 'You need ' + C.fmtFlow(s.total + s.maxFee + 0.001) + ' FLOW available (fees included), you have ' + C.fmtFlow(have) + '.';
    },
    sigLine(list) {
        const n = C.chunk(list).length;
        return n > 1 ? n + ' signatures, one after the other' : '1 signature';
    },

    // ------------------------------------------------------------ check + buy
    async check(list) {
        const r = await window.marketCartCheck(this.addr, list);
        this.wallet = {balance: r.balance, available: r.available, restricted: r.restricted};
        return C.applyCheck(list, r, this.addr);
    },
    async review() {
        if (!this.addr) {
            window.fcl && window.fcl.authenticate ? window.fcl.authenticate() : null;
            return;
        }
        if (this.dapper || !this.items.length) {
            return;
        }
        this.source = 'cart';
        this.phase = 'checking';
        this.error = '';
        try {
            this.checked = await this.check(this.items);
            this.phase = 'review';
        } catch (e) {
            this.phase = 'error';
            this.error = 'Could not read the listings on chain right now. Please try again.';
        }
    },
    // the seller raised the price since it went into the cart: take the new price (the transaction max = the new price)
    acceptPrice(it) {
        if (it.status !== 'pricier' || it.now == null) {
            return;
        }
        const k = C.key(it);
        this.items = this.items.map((x) => (C.key(x) === k ? Object.assign({}, x, {price: it.now}) : x));
        this.checked = this.checked.map((x) => (C.key(x) === k ? Object.assign({}, x, {price: it.now, status: 'ok'}) : x));
        this.save();
    },
    // drop sold/delisted/blocked items from the cart after a review (the visitor asked for it)
    dropUnavailable() {
        const bad = this.checked.filter((it) => !['ok', 'cheaper'].includes(it.status));
        for (const it of bad) {
            this.items = C.remove(this.items, it);
        }
        this.checked = this.checked.filter((it) => ['ok', 'cheaper'].includes(it.status));
        this.save();
    },
    async buy(list) {
        const todo = (list || []).filter((it) => ['ok', 'cheaper'].includes(it.status));
        if (!todo.length || this.phase === 'buying' || this.dapper) {
            return;
        }
        if (this.wallet && this.wallet.restricted) {
            this.phase = 'error';
            this.error = 'This wallet is restricted and can\'t buy on the marketplace.';
            return;
        }
        if (!this.canPay(todo)) {
            return;
        }
        const chunks = C.chunk(todo);
        this.phase = 'buying';
        this.result = {bought: [], skipped: [], spent: 0, txIds: [], notSent: []};
        this.progress = {i: 0, n: chunks.length, step: 'sign'};
        for (let i = 0; i < chunks.length; i++) {
            this.progress = {i: i + 1, n: chunks.length, step: 'sign'};
            // the v2 transaction loader shows which signature this is (fcl-tx.js keeps a started 'sign' state)
            try {
                const label = chunks.length > 1 ? 'Cart · transaction ' + (i + 1) + ' of ' + chunks.length : 'Cart · ' + chunks[i].length + (chunks[i].length === 1 ? ' item' : ' items');
                window.dispatchEvent(new CustomEvent('loading-start', {detail: {label}}));
            } catch (e) { /* loader is optional */ }
            let out;
            try {
                out = await window.marketBulkBuy(chunks[i], () => { this.progress = {i: i + 1, n: chunks.length, step: 'seal'}; });
            } catch (e) {
                // declined in the wallet (or the wallet failed before sending): stop here, nothing of this chunk was sent
                this.result.notSent = chunks.slice(i).flat();
                this.error = i === 0 ? 'The purchase was cancelled in the wallet. Nothing was bought.'
                    : 'Stopped after ' + i + ' of ' + chunks.length + ' transactions: the rest was cancelled in the wallet.';
                break;
            }
            this.result.txIds.push(out.txId);
            if (out.error) {
                this.result.notSent = this.result.notSent.concat(chunks[i]);
                this.error = this.chainError(out.error);
                if (/Nothing bought/.test(out.error)) {
                    this.result.skipped = this.result.skipped.concat(chunks[i]);
                    this.result.notSent = this.result.notSent.filter((x) => !chunks[i].includes(x));
                    continue;
                }
                this.result.notSent = this.result.notSent.concat(chunks.slice(i + 1).flat());
                break;
            }
            const s = C.settle(chunks[i], out.events);
            this.result.bought = this.result.bought.concat(s.bought);
            this.result.skipped = this.result.skipped.concat(s.skipped);
            this.result.spent = C.round8(this.result.spent + s.spent);
        }
        for (const it of this.result.bought) {
            this.bought = Object.assign({}, this.bought, {[C.key(it)]: true});
        }
        // the cart keeps only what was neither bought nor found gone
        const done = this.result.bought.concat(this.result.skipped);
        for (const it of done) {
            this.items = C.remove(this.items, it);
        }
        this.save();
        this.phase = this.result.bought.length ? 'done' : 'error';
        if (!this.result.bought.length && !this.error) {
            this.error = 'Nothing was bought: the items were sold or changed price while you were signing. You were not charged for them.';
        }
        if (this.result.bought.length) {
            try {
                window.txLoader && window.txLoader.success('Bought ' + this.result.bought.length + (this.result.bought.length === 1 ? ' item' : ' items'));
            } catch (e) { /* loader is optional */ }
            this.celebrate();
            window.dispatchEvent(new CustomEvent('market-cart-bought', {detail: {bought: this.result.bought}}));
        }
    },
    chainError(msg) {
        const m = String(msg || '');
        if (/Not enough FLOW/.test(m)) {
            return 'Not enough FLOW in your wallet for this purchase. Nothing was bought in that transaction.';
        }
        if (/Restricted/.test(m)) {
            return 'This wallet is restricted and can\'t buy on the marketplace.';
        }
        if (/Nothing bought/.test(m)) {
            return 'Those items were sold or changed price while you were signing. You were not charged for them.';
        }
        if (/storage/i.test(m)) {
            return 'Your wallet needs a bit more FLOW for storage. Add some FLOW and try again.';
        }
        const line = m.split('\n').filter((l) => /error|panic|failed/i.test(l)).slice(-1)[0];
        return 'The transaction failed: ' + (line ? line.trim().slice(0, 200) : 'please try again.');
    },
    celebrate() {
        setTimeout(() => {
            const el = document.querySelector('[data-cart="done"]');
            if (!el) {
                return;
            }
            try {
                party.confetti(el, {count: party.variation.range(50, 80), size: party.variation.range(0.6, 1.2)});
            } catch (e) { /* decoration only */ }
        }, 50);
    },

    // ------------------------------------------------------------ sweep
    sweepKinds() { return [{v: 'flobit', t: 'Flobits'}, {v: 'flovatar', t: 'Flovatars'}]; },
    sweepCategories() {
        const cats = new Set();
        for (const t of window.templates || []) {
            if (t && t.category && !['boost', 'spark', 'land', 'flobotkit', 'fub'].includes(t.category)) {
                cats.add(t.category);
            }
        }
        const list = cats.size ? [...cats] : ['accessory', 'background', 'body', 'eyeglasses', 'eyes', 'hair', 'hat', 'mouth', 'nose'];
        return list.sort();
    },
    sweepDesigns() {
        const f = this.sweep;
        if (f.kind !== 'flobit' || f.category === 'all') {
            return [];
        }
        return (window.templates || []).filter((t) => t && t.category === f.category && (f.rarity === 'all' || t.rarity === f.rarity))
            .sort((a, b) => String(a.name).localeCompare(String(b.name)));
    },
    sweepDesignName() {
        const t = (window.templates || []).find((x) => x && String(x.flow_id) === String(this.sweep.templateid));
        return t ? t.name : '';
    },
    sweepTitle() {
        const f = this.sweep;
        const parts = [];
        if (f.rarity && f.rarity !== 'all') {
            parts.push(C.rarityLabel(f.rarity));
        }
        if (f.kind === 'flobit' && f.category && f.category !== 'all') {
            parts.push(f.category);
        }
        if (f.layers) {
            parts.push('Flobit layer');
        }
        parts.push(f.kind === 'flovatar' ? 'Flovatars' : 'Flobits');
        if (f.series) {
            parts.push('of series ' + f.series);
        }
        if (f.templateid && f.templateid !== 'all') {
            const name = this.sweepDesignName();
            parts.push(name ? '(' + name + ')' : '(design #' + f.templateid + ')');
        }
        return parts.join(' ');
    },
    // a fixed filter set from elsewhere (Upgrader shortcut, Flobit type page) the form can't show: one chip + Clear
    sweepFixed() {
        const f = this.sweep;
        return !!(f.label || f.layers || f.series || (f.templateid && f.templateid !== 'all' && !this.sweepDesigns().length));
    },
    sweepFixedText() {
        return this.sweep.label || ('Only ' + this.sweepTitle());
    },
    clearFixed() {
        Object.assign(this.sweep, {label: '', layers: false, series: '', templateid: 'all'});
        this.sweepChanged();
    },
    // open the sweep with these filters (Flobit type page "Sweep this design")
    sweepWith(f) {
        this.sweep = Object.assign(blankSweep(), f || {});
        this.sweepChanged();
        this.show('sweep');
    },
    sweepChanged() {
        if (this.sweepState === 'preview' || this.sweepState === 'error') {
            this.sweepState = 'idle';
            this.sweepFound = null;
        }
    },
    async findSweep() {
        if (this.dapper) {
            return;
        }
        this.sweepState = 'finding';
        this.sweepError = '';
        this.sweepFound = null;
        const q = C.sweepQuery(this.sweep);
        try {
            const res = await fetch(SWEEP_URL + '?' + new URLSearchParams(q).toString(), {headers: {Accept: 'application/json'}});
            if (!res.ok) {
                throw new Error('HTTP ' + res.status);
            }
            const data = await res.json();
            const cands = (data.items || []).map((r) => C.fromSale(r)).filter((it) => it && it.seller !== this.addr && !C.has(this.items, it));
            let checked = [];
            if (cands.length) {
                checked = await this.check(cands);
            }
            const pick = C.sweepPick(checked, q.count, this.sweep.maxPrice);
            this.sweepFound = {items: pick.items, short: pick.short, matching: data.matching || 0};
            this.sweepState = 'preview';
        } catch (e) {
            this.sweepState = 'error';
            this.sweepError = 'Could not load the listings right now. Please try again.';
        }
    },
    sweepToCart() {
        for (const it of (this.sweepFound && this.sweepFound.items) || []) {
            this.items = C.add(this.items, Object.assign({}, it, {price: it.now != null ? it.now : it.price}));
        }
        this.save();
        this.sweepState = 'idle';
        this.sweepFound = null;
        this.tab = 'cart';
        this.resetReview();
    },
    async buySweep() {
        if (!this.addr) {
            window.fcl && window.fcl.authenticate ? window.fcl.authenticate() : null;
            return;
        }
        const list = (this.sweepFound && this.sweepFound.items) || [];
        this.source = 'sweep';
        this.checked = list;
        await this.buy(list);
    },
});
