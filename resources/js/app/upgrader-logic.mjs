// Flobit Upgrader page (/upgrader): pure helpers (no DOM, no FCL) shared by resources/js/app/upgrader.js and the node
// tests (tests/js/upgrader.test.mjs). Rules = FlovatarComponentUpgrader v2: exactly 10 Flobits of ONE rarity and ONE
// series, Flobit layers only (accessory, background, eyeglasses, hat), common -> rare -> epic -> legendary, 20 ĐUST,
// at most 3 pending upgrades per wallet, and the pool must still have one of the next rarity for that series.

export const CATEGORIES = ['accessory', 'background', 'eyeglasses', 'hat'];
export const OUTPUTS = ['legendary', 'epic', 'rare'];
export const INPUT_OF = {legendary: 'epic', epic: 'rare', rare: 'common'};
export const NEEDED = 10;

const LABEL = {common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary'};
const SLOT = {accessory: 'Accessory', background: 'Background', eyeglasses: 'Eyeglasses', hat: 'Hat'};

export function rarityLabel(r) {
    return LABEL[r] || (r ? r.charAt(0).toUpperCase() + r.slice(1) : '');
}

export function slotLabel(c) {
    return SLOT[c] || c || '';
}

/** One wallet Flobit (FlovatarComponent.ComponentData, or a collection-page row with .metadata) -> flat shape. */
export function flat(c) {
    const m = c && c.metadata ? c.metadata : (c || {});
    return {id: String(c && c.id != null ? c.id : m.id), templateId: String(m.templateId), name: m.name || '', category: m.category || '',
        rarity: m.rarity || '', mint: m.mint != null ? Number(m.mint) : null};
}

/** Pool entry of one output rarity (snapshot.rarities[]). */
export function poolOf(pool, output) {
    return pool && pool.rarities ? pool.rarities.find((r) => r.rarity === output) || null : null;
}

/** Can a commit of this series still get a Flobit of `output`? (pool minus pending reservations, per series) */
export function seriesAvailable(pool, output, series) {
    const p = poolOf(pool, output);
    const s = p && p.series ? p.series[String(series)] : null;
    return s ? Number(s.available) || 0 : 0;
}

/** Flobit-layer ids of the input rarities (common, rare, epic): the ones the restriction check has to read. */
export function candidateIds(components) {
    const inputs = Object.values(INPUT_OF);
    return (components || []).map(flat).filter((c) => inputs.includes(c.rarity) && CATEGORIES.includes(c.category)).map((c) => c.id);
}

/**
 * The wallet's Flobits that can go into an upgrade to `output`, grouped by design (most copies first).
 * Returns {groups: [{templateId, name, category, series, ids: [..]}], count, skipped: {unknownSeries, noPool, restricted}}.
 * Listed Flobits sit in the marketplace and equipped ones inside their Flovatar, so neither is in the wallet read;
 * restricted ids (FlovatarComponentTemplate.isIDRestricted, `restricted` = list of ids) would make the commit fail.
 */
export function eligible(components, pool, output, restricted = null) {
    const input = INPUT_OF[output];
    const seriesOf = (pool && pool.inputTemplates) || {};
    const blocked = new Set((restricted || []).map(String));
    const byTpl = new Map();
    const skipped = {unknownSeries: 0, noPool: 0, restricted: 0};
    for (const raw of components || []) {
        const c = flat(raw);
        if (c.rarity !== input || !CATEGORIES.includes(c.category)) {
            continue;
        }
        if (blocked.has(c.id)) {
            skipped.restricted++;
            continue;
        }
        const series = seriesOf[c.templateId];
        if (series === undefined || series === null) {
            skipped.unknownSeries++;
            continue;
        }
        if (seriesAvailable(pool, output, series) < 1) {
            skipped.noPool++;
            continue;
        }
        let g = byTpl.get(c.templateId);
        if (!g) {
            g = {templateId: c.templateId, name: c.name, category: c.category, series: Number(series), ids: []};
            byTpl.set(c.templateId, g);
        }
        g.ids.push(c.id);
    }
    const groups = [...byTpl.values()];
    groups.forEach((g) => g.ids.sort((a, b) => Number(a) - Number(b)));
    groups.sort((a, b) => b.ids.length - a.ids.length || a.name.localeCompare(b.name) || Number(a.templateId) - Number(b.templateId));
    return {groups, count: groups.reduce((n, g) => n + g.ids.length, 0), skipped};
}

/** Most Flobits of one series (the contract needs all 10 in one series). */
export function bestSeriesCount(groups) {
    const per = {};
    for (const g of groups || []) {
        per[g.series] = (per[g.series] || 0) + g.ids.length;
    }
    return Object.values(per).reduce((m, n) => Math.max(m, n), 0);
}

/**
 * "Buy the missing N" (marketplace sweep shortcut, < 10 eligible): how many Flobits of the input rarity are missing and
 * in which series to buy them — the series where the wallet already has the most, else the one with the most of the
 * output rarity left in the pool. null when nothing is missing or no series can be upgraded.
 */
export function missingPlan(groups, pool, output) {
    const per = {};
    for (const g of groups || []) {
        per[g.series] = (per[g.series] || 0) + g.ids.length;
    }
    let series = null;
    let have = 0;
    for (const [s, n] of Object.entries(per)) {
        if (n > have && seriesAvailable(pool, output, s) > 0) {
            series = s;
            have = n;
        }
    }
    if (series === null) {
        const p = poolOf(pool, output);
        const all = p && p.series ? Object.entries(p.series) : [];
        let best = 0;
        for (const [s, v] of all) {
            const a = Number(v && v.available) || 0;
            if (a > best) {
                best = a;
                series = s;
            }
        }
    }
    if (series === null || have >= NEEDED) {
        return null;
    }
    return {need: NEEDED - have, series: Number(series), input: INPUT_OF[output]};
}

/** sel = {templateId: qty}. Total selected. */
export function selectedCount(sel) {
    return Object.values(sel || {}).reduce((n, q) => n + (Number(q) || 0), 0);
}

/** Series of the current selection (null = nothing picked). */
export function selectedSeries(groups, sel) {
    for (const g of groups || []) {
        if ((sel[g.templateId] || 0) > 0) {
            return g.series;
        }
    }
    return null;
}

/** How many more of this design can be added now (copies owned, 10 in total, same series as the selection). */
export function room(groups, sel, g) {
    const series = selectedSeries(groups, sel);
    if (series !== null && series !== g.series) {
        return 0;
    }
    const have = sel[g.templateId] || 0;
    return Math.max(0, Math.min(g.ids.length - have, NEEDED - selectedCount(sel)));
}

/** Pick 10 automatically: one series (the one with most Flobits), designs with the most copies first. */
export function autoPick(groups) {
    const per = {};
    for (const g of groups || []) {
        per[g.series] = (per[g.series] || 0) + g.ids.length;
    }
    const series = Object.keys(per).sort((a, b) => per[b] - per[a])[0];
    const sel = {};
    let left = NEEDED;
    for (const g of groups || []) {
        if (left <= 0) {
            break;
        }
        if (String(g.series) !== String(series)) {
            continue;
        }
        const n = Math.min(left, g.ids.length);
        sel[g.templateId] = n;
        left -= n;
    }
    return left > 0 ? {} : sel;
}

/** The ids the commit sends (lowest ids of each picked design). */
export function selectionIds(groups, sel) {
    const ids = [];
    for (const g of groups || []) {
        const q = Math.min(sel[g.templateId] || 0, g.ids.length);
        ids.push(...g.ids.slice(0, q));
    }
    return ids;
}

/**
 * Slot of the result: when all 10 share one slot and the pool still has that slot for this series, the draw stays in
 * that slot (getCandidateIDs); otherwise any slot of the rarity. Returns the slot name or null (any slot).
 */
export function outcomeSlot(pool, output, groups, sel) {
    const cats = new Set();
    let series = null;
    for (const g of groups || []) {
        if ((sel[g.templateId] || 0) > 0) {
            cats.add(g.category);
            series = g.series;
        }
    }
    if (cats.size !== 1 || series === null) {
        return null;
    }
    const cat = [...cats][0];
    const p = poolOf(pool, output);
    const s = p && p.series ? p.series[String(series)] : null;
    return s && s.categories && Number(s.categories[cat]) > 0 ? cat : null;
}

// ---------------------------------------------------------------- same-slot rule, in words
// Contract (commitUpgrade + Collection.getCandidateIDs): all 10 inputs of ONE category -> the draw is from that
// category's bucket of the output rarity (same series) while it holds at least one Flobit; mixed categories, or an
// empty bucket -> uniform over the whole series + rarity pool. Every Flobit in a bucket is equally likely, so a design's
// copies left = its share of the draw.

/** Slot order of the per-slot count lines (top of the head down, background last). */
export const SLOT_ORDER = ['hat', 'accessory', 'eyeglasses', 'background'];
const PLURAL = {hat: 'hats', accessory: 'accessories', eyeglasses: 'eyeglasses', background: 'backgrounds'};
const MAX_LISTED = 6; // designs named in the 'What you can get' line before "+N more designs"

/** Flobits of `output` in the pool per slot (all series): {hat: n, accessory: n, eyeglasses: n, background: n}. */
export function slotCounts(pool, output) {
    const p = poolOf(pool, output);
    const c = (p && p.categories) || {};
    const out = {};
    SLOT_ORDER.forEach((k) => { out[k] = Number(c[k]) || 0; });
    return out;
}

/** "Hat 13 · Accessory 3 · Eyeglasses 0 · Background 0" */
export function slotLine(pool, output) {
    const c = slotCounts(pool, output);
    return SLOT_ORDER.map((k) => slotLabel(k) + ' ' + fmtDust(c[k])).join(' · ');
}

/** "a Legendary hat" / "an Epic accessory" / "Legendary eyeglasses" (plural noun: no article). */
function aSlot(output, cat) {
    const r = rarityLabel(output);
    const noun = cat === 'eyeglasses' ? 'eyeglasses' : String(slotLabel(cat)).toLowerCase();
    if (cat === 'eyeglasses') {
        return r + ' ' + noun;
    }
    return (/^[AEIOU]/.test(r) ? 'an ' : 'a ') + r + ' ' + noun;
}

/** "Kraken Captain 8, Spine Crest Helmet 5 +2 more designs" (designs = [{name, count}], most copies first). */
function designList(designs, extra) {
    const shown = designs.slice(0, MAX_LISTED).map((d) => d.name + ' ' + fmtDust(d.count));
    const rest = designs.length - shown.length;
    let s = shown.join(', ');
    if (rest > 0) {
        s += ' +' + rest + (rest === 1 ? ' more design' : ' more designs');
    }
    if (extra > 0) {
        s += (s ? ' +' : '') + fmtDust(extra) + ' still being listed';
    }
    return s;
}

/**
 * What the current selection can turn into ("What you can get" line in the picker), per the same-slot rule.
 * Returns {kind, slot, series, total, designs: [{templateId, name, category, count}], extra, text}:
 *   kind 'none'     nothing picked yet (text = the rule)
 *        'slot'     every pick is of one slot and the pool has that slot for the series: the draw stays in it
 *        'fallback' one slot, but none of it left at this rarity: random from any slot
 *        'mixed'    more than one slot: random from any slot
 * total = Flobits the draw picks from, extra = those of them whose design the site doesn't know yet.
 */
export function outcome(pool, output, groups, sel) {
    const cats = new Set();
    let series = null;
    for (const g of groups || []) {
        if (((sel || {})[g.templateId] || 0) > 0) {
            cats.add(g.category);
            series = g.series;
        }
    }
    const out = rarityLabel(output);
    if (series === null) {
        return {kind: 'none', slot: null, series: null, total: 0, designs: [], extra: 0,
            text: 'All 10 from one slot → ' + (/^[AEIOU]/.test(out) ? 'an ' : 'a ') + out + ' Flobit of that slot. Mixed slots → a random ' + out + ' Flobit from any slot.'};
    }
    const p = poolOf(pool, output);
    const bucket = (p && p.series && p.series[String(series)]) || {};
    const counts = bucket.categories || {};
    const inSeries = ((p && p.designs) || []).filter((d) => d.series === undefined || d.series === null || Number(d.series) === Number(series));
    const known = (list) => list.reduce((n, d) => n + (Number(d.count) || 0), 0);
    const cat = cats.size === 1 ? [...cats][0] : null;
    if (cat && Number(counts[cat]) > 0) {
        const designs = inSeries.filter((d) => d.category === cat);
        const total = Number(counts[cat]);
        const extra = Math.max(0, total - known(designs));
        const head = 'All ' + PLURAL[cat] + ' → you\'ll get ' + aSlot(output, cat);
        let text;
        if (designs.length === 1 && !extra) {
            text = head + ': ' + designs[0].name + ' (' + fmtDust(designs[0].count) + ' left, the only ' + out + ' ' + (cat === 'eyeglasses' ? 'eyeglasses' : String(slotLabel(cat)).toLowerCase()) + ')';
        } else {
            text = head + ', one of ' + fmtDust(total) + ': ' + designList(designs, extra);
        }
        return {kind: 'slot', slot: cat, series, total, designs, extra, text};
    }
    const total = Number(bucket.inPool) || Object.entries(counts).reduce((n, [k, v]) => n + (CATEGORIES.includes(k) ? Number(v) || 0 : 0), 0);
    const extra = Math.max(0, total - known(inSeries));
    const list = designList(inSeries, extra);
    const any = 'random from all ' + fmtDust(total) + (list ? ': ' + list : '');
    if (cat) {
        return {kind: 'fallback', slot: cat, series, total, designs: inSeries, extra,
            text: 'All ' + PLURAL[cat] + ', but no ' + out + ' ' + PLURAL[cat] + ' left → any slot instead, ' + any};
    }
    return {kind: 'mixed', slot: null, series, total, designs: inSeries, extra, text: 'Mixed slots → ' + any};
}

/**
 * Why the "Upgrade to <rarity>" button is off (null = on). Order = what the visitor can act on last.
 * st: {pool, output, loggedIn, walletLoaded, checkFailed, restrictedWallet, eligibleCount (best series), pending, dust}
 */
export function blockReason(st) {
    const p = poolOf(st.pool, st.output);
    const price = st.pool && st.pool.price ? Number(st.pool.price) : 20;
    const max = st.pool && st.pool.maxPending ? Number(st.pool.maxPending) : 3;
    if (!st.pool || !st.pool.enabled) {
        return 'paused';
    }
    if (!p || p.available < 1) {
        return 'soldout';
    }
    if (!st.loggedIn) {
        return 'login';
    }
    if (st.checkFailed) {
        return 'check';
    }
    if (!st.walletLoaded) {
        return 'loading';
    }
    if (st.restrictedWallet) {
        return 'restricted';
    }
    if ((st.pending || 0) >= max) {
        return 'pending';
    }
    if ((st.eligibleCount || 0) < NEEDED) {
        return 'few';
    }
    if ((Number(st.dust) || 0) < price) {
        return 'dust';
    }
    return null;
}

export function reasonText(reason, output, st = {}) {
    const input = rarityLabel(INPUT_OF[output]);
    switch (reason) {
        case 'paused': return 'Upgrades are paused right now.';
        case 'soldout': return 'No ' + rarityLabel(output) + ' Flobits left in the Upgrader right now.';
        case 'login': return 'Connect your wallet to upgrade.';
        case 'loading': return 'Loading your Flobits…';
        case 'check': return 'Could not check your Flobits right now. Reload the page to try again.';
        case 'restricted': return 'This wallet is restricted and can\'t upgrade Flobits.';
        case 'pending': return 'You have ' + (st.maxPending || 3) + ' upgrades waiting: reveal them first.';
        case 'few': return 'You need 10 ' + input + ' Flobits (you have ' + (st.eligibleCount || 0) + ').';
        case 'dust': return 'You need 20 ĐUST (you have ' + fmtDust(st.dust) + ').';
        default: return '';
    }
}

export function fmtDust(v) {
    const n = Number(v) || 0;
    return n.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 2});
}

/** After a reveal: take the new Flobit out of the local snapshot so the counts move at once (the API confirms later). */
export function takeFromPool(pool, rarity, templateId) {
    const p = poolOf(pool, rarity);
    if (!p) {
        return false;
    }
    const d = (p.designs || []).find((x) => String(x.templateId) === String(templateId));
    if (!d || d.count < 1) {
        return false;
    }
    d.count--;
    p.inPool = Math.max(0, (p.inPool || 0) - 1);
    if (d.count === 0) {
        p.designs = p.designs.filter((x) => x !== d);
    }
    return true;
}
