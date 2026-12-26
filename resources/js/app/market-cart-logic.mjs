// Marketplace cart + sweep (Flow Wallet): pure helpers (no DOM, no FCL) shared by resources/js/app/market-cart.js and
// the node tests (tests/js/market-cart.test.mjs). One bulk-buy transaction (resources/js/flow/marketplace-bulk-buy.tx.js)
// calls the SAME FlovatarMarketplace purchase per item as the single Buy; an item sold, delisted, restricted or more
// expensive by the time the transaction runs is skipped inside it and nothing is withdrawn for it.

export const STORAGE_KEY = 'flovatar.cart.v1';
export const KIND_CODE = {flobit: 0, flovatar: 1};

// Computation per transaction, measured on a mainnet fork (25 Dec 2026, real listings + a buyer with a big collection):
// Flobits 1 → 428, 5 → 984–1,137, 10 → 2,046, 20 → 4,149, 30 → 6,006 (30 different sellers: 6,537), 40 → 7,460;
// Flovatars 2 → 988, 10 → 4,788, 15 → 7,632; 3 Flobits + 1 Flovatar → 1,198; 29 skipped + 1 bought → 1,056.
// Planned cost = base + per item (rounded up from the worst runs) stays under BUDGET (~72 % of the 9,999 limit) and a
// transaction holds at most MAX_PER_TX items: 30 Flobits or 13 Flovatars; bigger carts and sweeps are split into
// several signatures, sent one after the other. The Cadence itself refuses more than 40.
export const COST = {base: 150, flobit: 230, flovatar: 520};
export const BUDGET = 7200;
export const MAX_PER_TX = 30;
export const TX_LIMIT = 9999;
export const SWEEP_MAX = 100;
/** Default "How many" of every sweep form (marketplace Sweep, Flobit type page "Sweep this design"; Luca 26 Dec: 10). */
export const SWEEP_DEFAULT = 10;
/** Sweep "Slot" choices: the Flobit layers only (= App\\Support\\MarketSweep::LAYERS). */
export const FLOBIT_SLOTS = Object.freeze(['accessory', 'background', 'eyeglasses', 'hat']);

const RARITY = {common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary'};

/** Marketplace row (/api/v2/marketplace, /search, sweep API) or item-page data -> cart item, or null if not cartable. */
export function fromSale(sale, extra = {}) {
    if (!sale) {
        return null;
    }
    const type = String(sale.item_type || sale.type || '');
    let kind = sale.kind || null;
    if (!kind) {
        if (/FlovatarComponent$/.test(type)) {
            kind = 'flobit';
        } else if (/Flovatar$/.test(type)) {
            kind = 'flovatar';
        }
    }
    if (!kind || !(kind in KIND_CODE)) {
        return null;
    }
    const id = sale.flow_id != null ? sale.flow_id : sale.id;
    const seller = sale.flow_address || sale.seller;
    const price = Number(sale.price);
    if (id == null || !seller || !(price > 0)) {
        return null;
    }
    return Object.assign({
        kind, id: String(id), seller: String(seller).toLowerCase(), price,
        name: sale.name || '', thumb: sale.thumb || '', rarity: sale.rarity || '', category: sale.category || '',
        templateId: sale.templateId != null ? String(sale.templateId) : '', mint: sale.mint != null ? Number(sale.mint) : null,
    }, extra);
}

export function key(it) {
    return it.kind + ':' + it.id;
}

/**
 * Can this marketplace row go into the cart? FLOW listings of Flobits/Flovatars only (Dapper listings, ĐUST rows and
 * other item types keep their own Buy), never the visitor's own listing, never with a Dapper wallet.
 */
export function cartable(sale, user = {}) {
    if (!sale || user.dapper) {
        return false;
    }
    if (sale.is_dapper === true || sale.is_dapper === 1 || sale.is_dapper === '1') {
        return false;
    }
    const cur = sale.currency || 'FLOW';
    if (cur !== 'FLOW') {
        return false;
    }
    const it = fromSale(sale);
    if (!it) {
        return false;
    }
    return !(user.addr && it.seller === String(user.addr).toLowerCase());
}

export function has(items, it) {
    const k = key(it);
    return (items || []).some((x) => key(x) === k);
}

export function add(items, it) {
    if (!it || has(items, it)) {
        return items || [];
    }
    return [...(items || []), Object.assign({}, it, {addedAt: it.addedAt || Date.now()})];
}

export function remove(items, it) {
    const k = typeof it === 'string' ? it : key(it);
    return (items || []).filter((x) => key(x) !== k);
}

/** Cart from localStorage text (bad/old data -> empty cart; drops malformed rows and duplicates). */
export function parse(text) {
    let raw;
    try {
        raw = JSON.parse(text || '[]');
    } catch (e) {
        return [];
    }
    if (!Array.isArray(raw)) {
        return [];
    }
    let out = [];
    for (const r of raw) {
        const it = r && r.kind ? fromSale(r, {addedAt: r.addedAt || 0}) : null;
        if (it) {
            out = add(out, it);
        }
    }
    return out;
}

export function total(items) {
    return round8((items || []).reduce((s, it) => s + (Number(it.price) || 0), 0));
}

export function round8(n) {
    return Math.round(n * 1e8) / 1e8;
}

/** UFix64 argument text (8 decimals, no grouping). */
export function ufix(n) {
    return (Math.round(Number(n) * 1e8) / 1e8).toFixed(8);
}

export function fmtFlow(n) {
    const v = Number(n) || 0;
    return v.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: v < 10 ? 4 : 2});
}

export function cost(items) {
    return COST.base + (items || []).reduce((s, it) => s + (COST[it.kind] || COST.flovatar), 0);
}

/** Split into transactions: each one under BUDGET planned computation and MAX_PER_TX items, order kept. */
export function chunk(items, budget = BUDGET, maxPer = MAX_PER_TX) {
    const out = [];
    let cur = [];
    for (const it of items || []) {
        const next = [...cur, it];
        if (cur.length && (next.length > maxPer || cost(next) > budget)) {
            out.push(cur);
            cur = [it];
        } else {
            cur = next;
        }
    }
    if (cur.length) {
        out.push(cur);
    }
    return out;
}

/** Computation limit for one bulk transaction: planned x 1.5, at least 1,000, at most 9,999. */
export function limitFor(items) {
    return Math.min(TX_LIMIT, Math.max(1000, Math.ceil(cost(items) * 1.5)));
}

/** Most FLOW the network can charge as fee for a transaction with this computation limit (storage reserve check). */
export function maxFee(limit) {
    return round8(0.0001 + 0.00004 * limit);
}

/**
 * Apply the on-chain check (marketplace-cart-check.script.js) to the items, in the same order.
 * Each item gets {status, now}: ok (listed at <= the cart price), cheaper (listed lower now: bought at the lower price),
 * pricier (now costs more than the cart price: the tx would skip it), gone (not listed by that seller any more),
 * blocked (restricted, or a Flovatar whose creator can't receive the royalty), own (the buyer's own listing).
 */
export function applyCheck(items, check, buyer = null) {
    const rows = (check && check.items) || [];
    const me = buyer ? String(buyer).toLowerCase() : null;
    return (items || []).map((it, i) => {
        const r = rows[i] || {};
        const now = r.price != null ? Number(r.price) : null;
        const was = Number(it.price);
        let status;
        if (me && it.seller === me) {
            status = 'own';
        } else if (now === null) {
            status = 'gone';
        } else if (!r.ok) {
            status = 'blocked';
        } else if (samePrice(now, was)) {
            status = 'ok';
        } else if (now > was) {
            status = 'pricier';
        } else {
            status = 'cheaper';
        }
        return Object.assign({}, it, {status, now});
    });
}

/**
 * Indexer prices are stored as single-precision floats (11.99 -> 11.98999977, 696969.69 -> 696969.6875): a price
 * from the list and the chain's UFix64 are "the same" within 1e-6 relative (+1e-6 absolute).
 */
export function samePrice(a, b) {
    return Math.abs(Number(a) - Number(b)) <= 1e-6 + 1e-6 * Math.max(Math.abs(Number(a)), Math.abs(Number(b)));
}

export function buyable(checked) {
    return (checked || []).filter((it) => it.status === 'ok' || it.status === 'cheaper');
}

export const STATUS_TEXT = {
    ok: '',
    cheaper: 'Cheaper now',
    pricier: 'Price went up',
    gone: 'Sold or delisted',
    blocked: 'Can\'t be bought',
    own: 'Your own listing',
};

/**
 * Transaction arguments. maxPrices = the exact on-chain price of the last check (what the review showed and the buyer
 * signs for); without a check the cart price. The transaction skips an item that costs more by then.
 */
export function txArgs(items) {
    return {
        sellers: items.map((it) => it.seller),
        ids: items.map((it) => String(it.id)),
        kinds: items.map((it) => KIND_CODE[it.kind]),
        maxPrices: items.map((it) => ufix(it.now != null ? Number(it.now) : Number(it.price))),
    };
}

/** What a sealed bulk transaction bought: FlovatarMarketplace purchase events (ids) matched against the chunk. */
export function settle(items, events) {
    const got = {flobit: new Set(), flovatar: new Set()};
    const paid = {};
    for (const e of events || []) {
        const t = String(e.type || '');
        const d = e.data || {};
        let kind = null;
        if (/\.FlovatarMarketplace\.FlovatarComponentPurchased$/.test(t)) {
            kind = 'flobit';
        } else if (/\.FlovatarMarketplace\.FlovatarPurchased$/.test(t)) {
            kind = 'flovatar';
        }
        if (kind) {
            got[kind].add(String(d.id));
            paid[kind + ':' + d.id] = Number(d.price);
        }
    }
    const bought = [];
    const skipped = [];
    for (const it of items || []) {
        if (got[it.kind].has(String(it.id))) {
            bought.push(Object.assign({}, it, {paid: paid[key(it)]}));
        } else {
            skipped.push(it);
        }
    }
    return {bought, skipped, spent: round8(bought.reduce((s, it) => s + (Number(it.paid) || 0), 0))};
}

// ---------------------------------------------------------------- sweep

/** Sweep form -> /api/v2/marketplace/sweep query (only set filters). */
export function sweepQuery(f) {
    const q = {kind: f.kind === 'flovatar' ? 'flovatar' : 'flobit', count: clampCount(f.count)};
    if (f.maxPrice != null && f.maxPrice !== '' && Number(f.maxPrice) > 0) {
        q.maxprice = String(Number(f.maxPrice));
    }
    for (const k of ['rarity', 'category', 'templateid', 'series']) {
        if (f[k] != null && f[k] !== '' && f[k] !== 'all') {
            q[k] = String(f[k]);
        }
    }
    if (f.layers) {
        q.layers = '1';
    }
    return q;
}

export function clampCount(n) {
    const v = Math.floor(Number(n) || 0);
    return Math.max(1, Math.min(SWEEP_MAX, v));
}

/**
 * Cheapest `count` buyable listings from the checked candidates (sorted by the price now), at most maxPrice each,
 * never the buyer's own, one per item. Returns {items, short} (short = how many are missing to reach count).
 */
export function sweepPick(checked, count, maxPrice = null) {
    const n = clampCount(count);
    const cap = maxPrice != null && maxPrice !== '' && Number(maxPrice) > 0 ? Number(maxPrice) : Infinity;
    const seen = new Set();
    const ok = buyable(checked)
        .map((it) => Object.assign({}, it, {price: it.now != null ? Number(it.now) : Number(it.price), now: it.now}))
        .filter((it) => it.price <= cap + 1e-9)
        .sort((a, b) => a.price - b.price || Number(a.id) - Number(b.id))
        .filter((it) => (seen.has(key(it)) ? false : (seen.add(key(it)), true)));
    const items = ok.slice(0, n).map((it) => Object.assign({}, it, {status: 'ok'}));
    return {items, short: Math.max(0, n - items.length)};
}

export function rarityLabel(r) {
    return RARITY[r] || (r ? r.charAt(0).toUpperCase() + r.slice(1) : '');
}

/** "Buy 12 Flobits · 3 signatures" style summary of a set of items. */
export function summary(items) {
    const list = items || [];
    const prices = list.map((it) => Number(it.now != null ? it.now : it.price) || 0);
    const sum = round8(prices.reduce((s, p) => s + p, 0));
    const txs = chunk(list).length;
    return {count: list.length, total: sum, min: prices.length ? Math.min(...prices) : 0, max: prices.length ? Math.max(...prices) : 0,
        txs, maxFee: round8(chunk(list).reduce((s, c) => Math.max(s, maxFee(limitFor(c))), 0))};
}

/** Can the wallet pay? available = Account.availableBalance (balance minus the storage reserve). */
export function affordable(items, available) {
    const s = summary(items);
    return Number(available) >= s.total + s.maxFee + 0.001;
}

/** Upgrader shortcut: marketplace URL that opens the sweep pre-filled (hash params, read by the marketplace page). */
export function sweepHash(f) {
    const q = sweepQuery(f);
    const parts = ['sweep=1'];
    for (const [k, v] of Object.entries(q)) {
        parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
    }
    if (f.label) {
        parts.push('label=' + encodeURIComponent(String(f.label).slice(0, 80)));
    }
    return '/marketplace#' + parts.join('&');
}

/** Hash params -> sweep form (marketplace page). Unknown keys are ignored. */
export function sweepFromHash(hash) {
    const out = {};
    const h = String(hash || '').replace(/^#/, '');
    let on = false;
    for (const part of h.split('&')) {
        const [k, v] = part.split('=').map((x) => decodeURIComponent(x || ''));
        if (k === 'sweep' && v === '1') {
            on = true;
        } else if (['kind', 'rarity', 'category', 'templateid', 'series'].includes(k)) {
            out[k] = v;
        } else if (k === 'count') {
            out.count = clampCount(v);
        } else if (k === 'maxprice') {
            out.maxPrice = Number(v) > 0 ? Number(v) : '';
        } else if (k === 'layers') {
            out.layers = v === '1';
        } else if (k === 'label') {
            out.label = String(v).slice(0, 80);
        }
    }
    return on ? out : null;
}
