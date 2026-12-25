// "How this builder works" box on the Flow builders (resources/views/partials/builder-info.blade.php): pure helpers,
// tested in node (tests/js/builder-info.test.mjs).

/** localStorage key: the box opens by itself once per builder and browser, then only from its "?" button. */
export const SEEN_PREFIX = 'flovatar.builderInfo.seen.';

export function shouldAutoOpen(storage, kind) {
    try {
        return !!storage && !storage.getItem(SEEN_PREFIX + kind);
    } catch (e) {
        return false; // storage blocked (private mode, cookies off): never pop up on every visit
    }
}

export function markSeen(storage, kind) {
    try {
        if (storage) {
            storage.setItem(SEEN_PREFIX + kind, '1');
        }
    } catch (e) {
        // storage blocked: nothing to remember
    }
}

export function fmt(n) {
    return Number(n || 0).toLocaleString('en-US', {maximumFractionDigits: 2});
}

const RARITIES = ['common', 'rare', 'epic', 'legendary'];

/** The value most templates of a rarity share (they are uniform on mainnet; robust to one odd template). */
function commonValue(values) {
    const counts = new Map();
    values.forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
    let best = null;
    counts.forEach((c, v) => {
        if (best === null || c > counts.get(best)) {
            best = v;
        }
    });
    return best;
}

/**
 * Likee (ĐUST collectible) facts from the builder's own data: window.series (DustSeries rows: layers {id, name,
 * isAccessory}, max_mintable, minted, price_increase) and window.templates (DustTemplate rows: layer, rarity,
 * max_mintable, minted, base_price, dust_series_id). Mirrors FlovatarDustCollectible.createDustCollectible: every core
 * (non-accessory) layer needs one trait, each trait counts against its own maxMintableComponents, so the Likees that
 * can still be made = the fewest uses left on any core layer (and never more than the series cap allows).
 */
export function likeeFacts(templates, series) {
    const s = Array.isArray(series) ? series[0] : null;
    if (!s || !Array.isArray(templates)) {
        return null;
    }
    const layers = Object.values(s.layers || {}).filter((l) => l && !l.isAccessory && l.isAccessory !== 'true');
    const mine = templates.filter((t) => t && (t.dust_series_id == null || Number(t.dust_series_id) === Number(s.id)));
    if (!layers.length || !mine.length) {
        return null;
    }
    let bottleneck = null;
    layers.forEach((l) => {
        const list = mine.filter((t) => Number(t.layer) === Number(l.id));
        const left = list.reduce((sum, t) => sum + Math.max(0, Number(t.max_mintable || 0) - Number(t.minted || 0)), 0);
        if (bottleneck === null || left < bottleneck.left) {
            bottleneck = {name: l.name, left};
        }
    });
    const cap = Number(s.max_mintable || 0);
    const minted = Number(s.minted || 0);
    const seriesLeft = Math.max(0, cap - minted);
    const coreIds = layers.map((l) => Number(l.id));
    const core = mine.filter((t) => coreIds.includes(Number(t.layer)));
    const rarities = RARITIES.map((r) => {
        const list = core.filter((t) => t.rarity === r);
        return list.length ? {rarity: r, max: commonValue(list.map((t) => Number(t.max_mintable))), base: commonValue(list.map((t) => Number(t.base_price)))} : null;
    }).filter(Boolean);
    return {
        name: s.name || '',
        cap,
        minted,
        pct: Math.round(Number(s.price_increase || 0) * 10000) / 100,
        left: Math.min(bottleneck.left, seriesLeft),
        layer: bottleneck.left <= seriesLeft ? bottleneck.name : '',
        rarities,
    };
}

/** "common 1,000, rare 250, epic 50, legendary 10" (field = max | base). */
export function rarityLine(rarities, field) {
    return (rarities || []).map((r) => r.rarity + ' ' + fmt(r[field])).join(', ');
}
