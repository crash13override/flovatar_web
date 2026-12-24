/**
 * Solana collection page adapter, pure part (docs/SOLANA-SITE.md §Collection page; tests/js/sol-collection.test.mjs).
 * The page is testnet's Flow collection page: its Alpine component (resources/js/app/collection.js `collectionData`)
 * expects the Flow wallet objects (FCL script shapes). These helpers turn GET /sol/api/collection/{address}
 * (App\Chain\Solana\CollectionData) into exactly those shapes, plus the drip-claim plan and ĐUST amounts.
 *
 * Ids stay strings: Solana Flobit ids reach 4,611,686,018,427,388,929 (> 2^53).
 * No `**` with BigInt (the site's Babel turns it into Math.pow, which throws).
 */

/** catmap category numbers (programs/flovatar builders.rs CAT_*, flovatar-solana templates/build_catmap.py CATEGORY_CODES,
 * resources/js/sol-builders/tx.mjs CAT — a test keeps them equal) → Flow names */
export const CAT_NAME = {1: 'body', 2: 'hair', 3: 'facialHair', 4: 'eyes', 5: 'nose', 6: 'mouth', 7: 'clothing', 8: 'accessory', 9: 'hat',
    10: 'eyeglasses', 11: 'background', 12: 'spark', 13: 'boost', 14: 'flobotkit', 15: 'fub', 16: 'land', 17: 'arms', 18: 'legs', 19: 'head', 20: 'face'};
export const TERRAKIT_CATEGORIES = ['land', 'fub', 'flobotkit'];
export const DUST_DECIMALS = 8;
/** claim_drip instructions per transaction: ~103–158k CU each (P1 measurements) and ~70 bytes each fit 1,232 B / 1.4M CU */
export const DRIP_PER_TX = 6;
export const DRIP_CU_EACH = 170000;
export const DRIP_CU_BASE = 40000;
export const MAX_CU = 1400000;

const int = (v, d = 0) => { const n = parseInt(v, 10); return Number.isFinite(n) ? n : d; };

/** Flow template list (window.templates: {flow_id, name, category, rarity, max_mintable}) → Map by template id. */
export function templateIndex(templates) {
    const m = new Map();
    for (const t of templates || []) { m.set(int(t.flow_id), t); }
    return m;
}

/** "Flovatar #6722 · Luca Builder Test" → "Luca Builder Test"; plain "Flovatar #1" → '' (the card then shows the mint). */
export function itemName(card) {
    const a = (card && card.attributes) || {};
    if (a.name) { return String(a.name); }
    const n = String((card && card.name) || '');
    const i = n.indexOf(' · ');
    return i >= 0 ? n.slice(i + 3).trim() : '';
}

/** Flow's combination signature B…H…F…E…N…M…C… (window.signatureToArray) from the Solana trait attributes. */
export function combination(a) {
    if (!a || a.body === undefined) { return ''; }
    const f = a.facial_hair && a.facial_hair !== '0' ? a.facial_hair : 'x';
    return 'B' + a.body + 'H' + a.hair + 'F' + f + 'E' + a.eyes + 'N' + a.nose + 'M' + a.mouth + 'C' + a.clothing;
}

const sale = (c) => (c.price ? {price: c.price, currency: c.currency || 'SOL'} : {});

export function toFlovatar(c) {
    const a = c.attributes || {};
    const name = itemName(c);
    return {id: String(c.flow_id), name, url: c.url, image: c.image, asset: c.address, program: c.program, ...sale(c),
        metadata: {mint: String(c.flow_id), name, rareCount: int(a.rare), epicCount: int(a.epic), legendaryCount: int(a.legendary), combination: combination(a)}};
}

export function toFlobot(c) {
    const a = c.attributes || {};
    return {id: String(c.flow_id), url: c.url, image: c.image, asset: c.address, program: c.program, ...sale(c),
        metadata: {mint: a.mint || String(c.flow_id), rarity: a.rarity || 'common', components: {body: a.body, head: a.head, arms: a.arms, legs: a.legs, face: a.face}}};
}

export function toCollectible(c) {
    const a = c.attributes || {};
    const layers = {};
    for (const [k, v] of Object.entries(a)) { const m = /^layer_(\d+)$/.exec(k); if (m) { layers[m[1]] = String(v); } }
    return {id: String(c.flow_id), mint: a.mint || String(c.flow_id), name: itemName(c), url: c.url, image: c.image, asset: c.address, program: c.program, layers, ...sale(c)};
}

/**
 * A Flobit (Spark, boost and TerraKit included: the category decides the tab, as on Flow). Its template id is an id of
 * its program's template table, which need not be this site's (solana.flovatar.com: mainnet ids, testnet DB):
 *   category  the program's catmap code (c.category) → the server's template meta (c.template, same source as the art)
 *             → the page's template list, only when the server sent no meta key (= this site's DB is that table)
 *   name / rarity / max mintable  the program's rarity map (c.rarity) / the server's meta first, the page list as above
 */
export function toComponent(c, tpl) {
    const remote = Object.prototype.hasOwnProperty.call(c, 'template');
    const m = remote ? (c.template || {}) : null;
    const t = remote ? null : (tpl.get(int(c.template_id)) || null);
    const pick = (k) => (m && m[k]) || (t && t[k]) || null;
    const category = CAT_NAME[c.category] || pick('category') || (typeof c.category === 'string' && c.category ? c.category : 'flobit');
    const max = m ? m.max_mintable : (t ? t.max_mintable : undefined);
    return {id: String(c.flow_id), templateId: int(c.template_id), category, rarity: c.rarity || pick('rarity') || 'common',
        name: pick('name') || ('Flobit #' + c.flow_id), mint: (c.attributes && c.attributes.mint) || null, url: c.url, image: c.image,
        ...(max !== undefined && max !== null ? {maxMintable: max} : {}), asset: c.address, program: c.program, ...sale(c)};
}

/**
 * Art of a template as the wallet's own card of it draws it (CollectionData::card image = the item's art source), else
 * the default instance's art host — never this host's bare /api/image/template/{id} while an art host is set: this
 * site's DB is another id space (testnet's 75 / 458 are other templates; 586+ are missing → broken stack images).
 */
export function templateImage(components, id, artHost = '') {
    for (const c of components || []) {
        const m = (c && c.metadata) || c || {};
        if (String(m.templateId) === String(id) && m.image) { return m.image; }
    }
    return String(artHost || '').replace(/\/+$/, '') + '/api/image/template/' + int(id);
}

/** Pack type of the Flow pack art (collection.js packType): from the pack's own type / series / name. */
export function packType(c) {
    const s = String(((c.attributes && (c.attributes.type || c.attributes.series)) || '') + ' ' + (c.name || '')).toLowerCase();
    if (s.includes('deluxe')) { return 'deluxe'; }
    if (s.includes('terrakit')) { return 'terrakit'; }
    if (s.includes('dust')) { return 'dustpack'; }
    if (s.includes('flobit')) { return 'flobits'; }
    return 'standard';
}

/**
 * The whole API answer → the Flow component's data: {flovatars, flovatarSales, flobots, flobotSales, collectibles,
 * components, componentSales, packs (ids), packInfo (id → {type, asset, program, url}), islands, funs, count}.
 */
export function toFlowShapes(data, templates) {
    const tpl = templateIndex(templates);
    const items = (data && data.items) || {};
    const list = (k) => (Array.isArray(items[k]) ? items[k] : []);
    const listed = Array.isArray(data && data.listed) ? data.listed : [];
    const listedOf = (k) => listed.filter((c) => c.kind === k);
    const packInfo = {};
    for (const p of list('pack')) { packInfo[String(p.flow_id)] = {type: packType(p), asset: p.address, program: p.program, url: p.url, name: p.name}; }
    return {
        flovatars: list('flovatar').map(toFlovatar),
        flovatarSales: listedOf('flovatar').map(toFlovatar),
        flobots: list('flobot').map(toFlobot),
        flobotSales: listedOf('flobot').map(toFlobot),
        collectibles: list('collectible').map(toCollectible).concat(listedOf('collectible').map(toCollectible)),
        components: list('flobit').map((c) => toComponent(c, tpl)),
        // Flow's sale objects: {id, price, metadata}
        componentSales: listedOf('flobit').map((c) => { const x = toComponent(c, tpl); return {...x, metadata: {...x}}; }),
        packs: list('pack').map((p) => String(p.flow_id)),
        packInfo,
        islands: Array.isArray(data && data.islands) ? data.islands : [],
        funs: Array.isArray(data && data.funs) ? data.funs : [],
        count: int(data && data.count),
    };
}

// ------------------------------------------------------------------------------------------------ ĐUST + drip

/** base units (integer, string | number | BigInt) → Number of ĐUST, for the Flow page's formatPrice() */
export function dustNumber(e8) {
    let v;
    try { v = BigInt(String(e8 === undefined || e8 === null || e8 === '' ? '0' : e8).split('.')[0]); } catch (e) { return 0; }
    const base = 100000000n;
    return Number(v / base) + Number(v % base) / 1e8;
}

/**
 * Flovatars whose drip can be claimed now (known start, at least one whole day), largest first, in batches of
 * DRIP_PER_TX: [{ids: [flow_id…], amount_e8}] — the page claims the first batch per press (Flow claims 30 per press).
 */
export function dripPlan(drip, {perTx = DRIP_PER_TX} = {}) {
    const rows = Object.entries((drip && drip.flovatars) || {})
        .filter(([, d]) => d && d.known && int(d.days) > 0 && BigInt(String(d.amount_e8 || 0)) > 0n)
        .map(([id, d]) => ({id: String(id), amount: BigInt(String(d.amount_e8))}))
        .sort((a, b) => (a.amount === b.amount ? (a.id < b.id ? -1 : 1) : (a.amount > b.amount ? -1 : 1)));
    const out = [];
    for (let i = 0; i < rows.length; i += perTx) {
        const part = rows.slice(i, i + perTx);
        out.push({ids: part.map((r) => r.id), amount_e8: part.reduce((s, r) => s + r.amount, 0n).toString()});
    }
    return out;
}

export function dripUnits(n) {
    return Math.min(MAX_CU, DRIP_CU_BASE + DRIP_CU_EACH * Math.max(1, n));
}

/** Next time a Flovatar's drip opens (Unix s) when nothing is claimable yet, else null. */
export function nextDrip(drip) {
    let next = null;
    for (const d of Object.values((drip && drip.flovatars) || {})) {
        if (d && d.known && int(d.days) === 0 && d.next && (next === null || d.next < next)) { next = d.next; }
    }
    return next;
}

/** Program error → sentence for the claim status (builders IDL codes; DripClaimed partial pay is read after the tx). */
export function claimError(e) {
    const m = String((e && e.message) || e || '');
    if (/reject|cancel|denied/i.test(m)) { return 'You cancelled in your wallet. Nothing was sent.'; }
    if (/DripCapReached|0x17c3/.test(m)) { return 'Today\u2019s ĐUST drip cap is used up. Try again tomorrow (UTC); nothing was charged.'; }
    if (/NothingToClaim|0x17c0/.test(m)) { return 'Nothing to claim yet: the drip pays once more than a day has passed.'; }
    if (/DripVaultEmpty|0x17c2/.test(m)) { return 'The ĐUST drip vault is empty right now. Try again later; nothing was charged.'; }
    return m;
}
