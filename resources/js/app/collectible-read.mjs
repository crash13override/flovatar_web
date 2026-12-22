// Collectible page read (resources/js/actions.js window.getDustCollectible).
// FlovatarDustCollectible.getCollectible builds the SVG on chain and exceeds the access-node script computation
// limit for heavy collectibles (e.g. #822, #825, every one with the 257 KB legs template). Then:
//   1. the light script (same data, svg = nil) still proves that `address` holds it -> normal page (owner actions)
//      with the SVG from our index;
//   2. no light data either -> indexed copy, read-only (fromIndex), as before.

/**
 * @param {{heavy: () => Promise<object|null>, light: () => Promise<object|null>, index: () => Promise<object|null>, log?: (m: string, e: unknown) => void}} io
 * @returns {Promise<{collectible: object|null, fromIndex?: boolean}>}
 */
export async function readDustCollectible(io) {
    const log = io.log || (() => {});
    let data = null;
    try { data = await io.heavy(); } catch (e) { log('collectible read failed', e); }
    if (data) {
        return { collectible: data };
    }
    let light = null;
    try { light = await io.light(); } catch (e) { log('collectible light read failed', e); }
    let idx = null;
    try { idx = await io.index(); } catch (e) { idx = null; }
    if (light) {
        return { collectible: Object.assign({}, light, { svg: idx && idx.svg ? idx.svg : null }) };
    }
    if (idx) {
        return { collectible: idx, fromIndex: true };
    }
    return { collectible: null };
}
