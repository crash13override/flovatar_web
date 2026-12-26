// Flobit thumbnails cropped to the drawn art (the /upgrader grids and picker). Layer templates are drawn on a
// 3000x3000 canvas where a small accessory or a pair of glasses covers a few percent of it, so at card/row size the
// plain /api/image/template image reads as an empty square. The browser draws the same SVG once, off screen, measures
// its drawn bounds (getBBox) and serves a copy with a tighter, square viewBox (same approach as the v2 home stage).
// Backgrounds (full canvas) keep the original image.

export const CANVAS = 3000;

/**
 * Square viewBox [x, y, side, side] around a drawn box, padded, at least `min` wide, kept inside the canvas.
 * null when the drawing already fills most of the canvas (nothing to gain) or the box is unusable.
 */
export function cropViewBox(b, {pad = 0.12, min = 420, canvas = CANVAS, full = 0.8} = {}) {
    if (!b || !(b.width > 2) || !(b.height > 2)) {
        return null;
    }
    const x1 = Math.max(0, b.x);
    const y1 = Math.max(0, b.y);
    const x2 = Math.min(canvas, b.x + b.width);
    const y2 = Math.min(canvas, b.y + b.height);
    const w = x2 - x1;
    const h = y2 - y1;
    if (w <= 0 || h <= 0 || Math.max(w, h) >= canvas * full) {
        return null;
    }
    let side = Math.max(w, h);
    side = Math.min(canvas, Math.max(min, Math.round(side * (1 + 2 * pad))));
    const cx = x1 + w / 2;
    const cy = y1 + h / 2;
    const x = Math.round(Math.min(Math.max(0, cx - side / 2), canvas - side));
    const y = Math.round(Math.min(Math.max(0, cy - side / 2), canvas - side));
    return [x, y, side, side];
}

const cache = new Map();
let queue = Promise.resolve();
let host = null;

function offscreen() {
    if (!host) {
        host = document.createElement('div');
        host.setAttribute('aria-hidden', 'true');
        host.style.cssText = 'position:fixed;left:-10000px;top:0;width:300px;height:300px;visibility:hidden;pointer-events:none;overflow:hidden';
        document.body.appendChild(host);
    }
    return host;
}

async function crop(src) {
    const res = await fetch(src);
    if (!res.ok) {
        return null;
    }
    const text = await res.text();
    const h = offscreen();
    h.innerHTML = text;
    try {
        const svg = h.querySelector('svg');
        if (!svg || typeof svg.getBBox !== 'function') {
            return null;
        }
        const vb = cropViewBox(svg.getBBox());
        if (!vb) {
            return null;
        }
        svg.setAttribute('viewBox', vb.join(' '));
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        const out = new XMLSerializer().serializeToString(svg);
        return URL.createObjectURL(new Blob([out], {type: 'image/svg+xml'}));
    } finally {
        h.innerHTML = '';
    }
}

/**
 * Promise of the cropped image URL for a template (null = use the original). One SVG in the document at a time: the
 * templates' <style> blocks are global while attached.
 */
export function croppedThumb(templateId, src = null) {
    // src: another same-origin URL of the same SVG (the Solana host's art-source proxy, sol/image/template/{id}.svg)
    const key = src ? String(src) : String(templateId);
    if (!cache.has(key)) {
        const p = queue.then(() => crop(src || '/api/image/template/' + key)).catch(() => null);
        queue = p.then(() => null, () => null);
        cache.set(key, p);
    }
    return cache.get(key);
}
