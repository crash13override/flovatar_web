// Pure helpers of the takeover layer (resources/js/standalone/takeover.js). No DOM, no network: unit-tested by
// tests/js/takeover.test.mjs.

/** Shortest time any burst frame stays on screen. 340 ms → at most 3 changes / 1.5 flashes per second (WCAG 2.3.1). */
export const MIN_FRAME_MS = 340;

/** Flovan time: FT = 5000 + (decimal Earth year − 2000) × 2.5 (UTC), 4 decimals. */
export function flovanTime(date) {
    const t = date instanceof Date ? date.getTime() : Number(date);
    const y = new Date(t).getUTCFullYear();
    const start = Date.UTC(y, 0, 1);
    const end = Date.UTC(y + 1, 0, 1);
    return 5000 + (y + (t - start) / (end - start) - 2000) * 2.5;
}

export function formatFt(date) {
    return flovanTime(date).toFixed(4);
}

/** "2d 04:12:33" / "04:12:33" (never negative). */
export function formatCountdown(ms) {
    let s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400);
    s -= d * 86400;
    const h = Math.floor(s / 3600);
    s -= h * 3600;
    const m = Math.floor(s / 60);
    s -= m * 60;
    const pad = (n) => String(n).padStart(2, '0');
    return (d > 0 ? d + 'd ' : '') + pad(h) + ':' + pad(m) + ':' + pad(s);
}

/**
 * Frames of one glitch burst: [{bands: [{top, height, shift, hue}], ms}], each frame ≥ MIN_FRAME_MS, at most 2 frames
 * (= one burst never exceeds 2 changes + the final "off"). `rand` is injectable for tests.
 */
export function burstFrames(intensity = 0.6, rand = Math.random) {
    const k = Math.max(0, Math.min(1, Number(intensity) || 0));
    const frames = [];
    const n = k > 0.4 ? 2 : 1;
    for (let f = 0; f < n; f++) {
        const bands = [];
        const count = 2 + Math.round(k * 4 * rand());
        for (let i = 0; i < count; i++) {
            bands.push({
                top: Math.round(rand() * 96),            // % of the viewport
                height: Math.round(1 + rand() * (2 + 10 * k)), // % of the viewport
                shift: Math.round((rand() - 0.5) * 40 * k),    // px
                hue: Math.round(60 + rand() * 240),            // deg (hue-rotate: keeps luminance)
            });
        }
        frames.push({ bands, ms: MIN_FRAME_MS + Math.round(rand() * 120) });
    }
    return frames;
}

/** Seconds until the next burst: uniform in [min, max] (min clamped to ≥ 8 s). */
export function nextBurstDelay(min = 25, max = 70, rand = Math.random) {
    const lo = Math.max(8, Number(min) || 25);
    const hi = Math.max(lo, Number(max) || lo);
    return lo + (hi - lo) * rand();
}

/** Same-site path or https URL (everything else — javascript:, data:, … — is dropped). */
export function safeHref(url) {
    if (typeof url !== 'string') return null;
    if (/^\/(?!\/)[A-Za-z0-9/_\-.?=&%]*$/.test(url)) return url;
    if (/^https:\/\/[A-Za-z0-9.-]+(\/[A-Za-z0-9/_\-.?=&%]*)?$/.test(url)) return url;
    return null;
}
