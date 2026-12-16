/**
 * Island names at terraform (builder review dialog, Luca 16 Dec 2026: "ask for the name as well (optional) to let people
 * name the island in one shot when they mint it"). Same rules as the island page rename (../islands/page.mjs nameError)
 * and the chains:
 *   Flow   FlovatarAsteroidIsland.setName: 1..nameMaxLength CHARACTERS (Cadence String.length = grapheme clusters),
 *          no < > or control characters (validateText strict)
 *   Solana islands program set_name: 1..config.name_max UTF-8 BYTES, no < >, every byte >= 32 and != 127
 * The name is trimmed; an empty name means "no name" (the terraform goes out exactly as before).
 */

const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, {granularity: 'grapheme'}) : null;
const encoder = new TextEncoder();

/** Length of `name` in the chain's unit: 'bytes' (UTF-8, Solana) or 'chars' (user-perceived characters, Flow). */
export function nameLength(name, unit) {
    const s = String(name || '');
    if (unit === 'bytes') { return encoder.encode(s).length; }
    if (segmenter) { let n = 0; for (const _ of segmenter.segment(s)) { n++; } return n; }
    return Array.from(s).length;
}

/** The name that is signed: trimmed; '' = no name. */
export function cleanName(name) { return String(name || '').trim(); }

/**
 * Why `name` can't be used ('' when fine or empty). Messages match the island page's rename (page.mjs nameError).
 * @param {string} name   what the user typed (trimmed here)
 * @param {number} max    chain limit (Flow nameMaxLength, Solana config nameMax)
 * @param {string} unit   'chars' | 'bytes'
 */
export function nameError(name, max, unit) {
    const s = cleanName(name);
    if (!s) { return ''; }
    const limit = Number(max) || 32;
    if (nameLength(s, unit) > limit) {
        return unit === 'bytes'
            ? 'At most ' + limit + ' characters (accented letters and emoji count as 2\u20134).'
            : 'At most ' + limit + ' characters.';
    }
    if (/[<>\u0000-\u001f\u007f]/.test(s)) { return 'No < > or control characters.'; }
    return '';
}
