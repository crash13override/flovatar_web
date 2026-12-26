/**
 * /upgrader on the Solana host, pure part (no window, no DOM): node tests import it (tests/js/sol-upgrader-page.test.mjs).
 * The page is the Flow page (resources/views/sol-site/upgrader.blade.php = resources/views/upgrader.blade.php's markup,
 * Alpine `upgraderPage` of resources/js/app/upgrader.js + upgrader-logic.mjs) with the chain mixin of ./page.js. These
 * helpers turn the Solana reads into the shapes upgrader-logic.mjs expects:
 *   wallet     GET /sol/api/collection/{address} (App\Chain\Solana\CollectionData) Flobit cards → {id, metadata:{…}},
 *              rarity + series from the flovatar program's maps (snapshot.inputRarities / inputTemplates, the program's
 *              own check), slot from the catmap category; only the upgrader's flovatar instance
 *   pending    findPendingUpgrades (../sol-collection/index.js) → Flow's pending rows {requestId, inputRarity, outputRarity}
 *   ĐUST       Token-2022 account bytes of the upgrader's ĐUST mint → whole ĐUST (8 decimals)
 */
import {CAT_NAME} from '../sol-collection/adapter.mjs';

export const RARITY_CODE = {common: 1, rare: 2, epic: 3, legendary: 4};
export const RARITY_NAME = {1: 'common', 2: 'rare', 3: 'epic', 4: 'legendary'};
export const LAYERS = ['accessory', 'hat', 'eyeglasses', 'background'];
export const DUST_DECIMALS = 8;

/**
 * Wallet Flobit cards (the collection API's `items.flobit`) → the Flow page's wallet rows ({id, metadata: {templateId,
 * name, category, rarity, mint}}). Rarity = the program's rarity map (snapshot.inputRarities); a card whose template is
 * not an upgrade input there keeps its own rarity (it never matches an input rarity then: listed as not eligible).
 * Cards of another flovatar instance than the upgrader's are left out (the program would refuse them).
 */
export function walletRows(cards, snapshot, flovatarProgram) {
    const rar = (snapshot && snapshot.inputRarities) || {};
    const out = [];
    for (const c of cards || []) {
        if (!c || c.kind !== 'flobit') { continue; }
        if (flovatarProgram && c.program && c.program !== flovatarProgram) { continue; }
        const tid = String(c.template_id);
        const meta = c.template || {};
        const category = CAT_NAME[c.category] || (typeof c.category === 'string' ? c.category : '') || meta.category || '';
        const rarity = rar[tid] || 'other';
        out.push({id: String(c.flow_id), metadata: {id: String(c.flow_id), templateId: tid, name: meta.name || c.name || ('Flobit #' + c.flow_id),
            category, rarity, mint: c.attributes && c.attributes.mint != null ? Number(c.attributes.mint) : null}});
    }
    return out;
}

/** A pending upgrade ({requestKey, request} of findPendingUpgrades) → the Flow page's pending row. */
export function pendingRow(p) {
    const r = p.request;
    return {requestId: String(r.ticket), requestKey: p.requestKey, inputRarity: RARITY_NAME[r.rarity - 1] || '', outputRarity: RARITY_NAME[r.rarity] || '',
        series: r.series, category: r.category, pool: r.pool};
}

/** Token account (spl-token / Token-2022 layout: amount u64 LE at 64) → whole ĐUST (8 decimals); null data = 0. */
export function dustOf(data) {
    if (!data || data.length < 72) { return 0; }
    let n = 0n;
    for (let i = 7; i >= 0; i--) { n = (n << 8n) | BigInt(data[64 + i]); }
    const whole = n / 100000000n;
    const frac = Number(n % 100000000n) / 1e8;
    return Number(whole) + frac;
}

/** Template art from the art source (the instance's ids, App\Chain\Solana\Art), and its same-origin copy for cropping. */
export function artUrl(artHost, templateId) {
    return String(artHost || '').replace(/\/+$/, '') + '/api/image/template/' + parseInt(templateId, 10);
}
export function cropUrl(templateId) {
    return '/sol/image/template/' + parseInt(templateId, 10) + '.svg';
}

/** The selection's (series, output rarity code) for the commit (all picked groups share one series: upgrader-logic room()). */
export function commitPool(groups, sel, output) {
    let series = null;
    for (const g of groups || []) {
        if (((sel || {})[g.templateId] || 0) > 0) {
            if (series !== null && series !== Number(g.series)) { return null; }
            series = Number(g.series);
        }
    }
    return series === null || !RARITY_CODE[output] ? null : {series, outRarity: RARITY_CODE[output]};
}

/** The design a drawn Flobit's template belongs to (the page's pool snapshot of that rarity), for the result card. */
export function designOf(pool, rarity, templateId) {
    const p = pool && pool.rarities ? pool.rarities.find((r) => r.rarity === rarity) : null;
    return p ? (p.designs || []).find((d) => String(d.templateId) === String(templateId)) || null : null;
}

/** The confirmed slot of an RPC answer with a context ({context: {slot}, value}); null when absent. */
export function slotOf(result) {
    const s = result && result.context ? Number(result.context.slot) : NaN;
    return Number.isFinite(s) && s > 0 ? s : null;
}

/** User-facing text of a failed wallet / chain step. */
export function cancelled(e) {
    return /reject|cancel|denied|closed/i.test(String((e && e.message) || e));
}
