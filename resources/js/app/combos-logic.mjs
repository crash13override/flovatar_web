// Flobit combos page (/flobits/combos) — pure helpers, tested in tests/js/combos.test.mjs.
// A combo is CSS in one Flobit (`#<trigger root> ~ #<own root> …`), so a preview must draw the layers flat, in the
// site order the Flovatar page uses (Flovatar::getFullSvgAttribute, window.flovatarSvg): background, core (body …
// facial hair), accessory, eyeglasses, hat. A layer only reacts to layers drawn before it.

export const ORDER = ['background', 'core', 'accessory', 'eyeglasses', 'hat'];

/** Layer SVG strings for a preview of `keys` (piece keys) on the sample core, in the site order. */
export function layers(data, keys) {
    const bySlot = {};
    for (const k of keys || []) {
        const p = data && data.pieces ? data.pieces[k] : null;
        if (p && p.svg) {
            bySlot[p.category] = p.svg;
        }
    }
    const order = (data && data.order) || ORDER;
    return order.map((slot) => (slot === 'core' ? (data.sample && data.sample.svg) || '' : bySlot[slot] || '')).filter((s) => s !== '');
}

/** The full preview SVG: `wrap` is the site's window.wrapSvg (svgOpen + layers + svgClose). */
export function compose(data, keys, wrap) {
    const inner = layers(data, keys).join('');
    return wrap ? wrap(inner) : inner;
}

/** Piece keys of one preview of a combo: 'with' = every piece, 'without' = the reacting piece alone. */
export function previewKeys(combo, which) {
    if (!combo) {
        return [];
    }
    return which === 'without' ? (combo.without || []) : (combo.pieces || []);
}
