/**
 * Flow resident picker: read every NFT of an account for the island page's collection box (Flow adapter
 * resources/js/app/islands.js walletNfts). Chain-neutral logic, the FCL calls are injected so node tests can drive it.
 *
 * Two steps (scripts in ./cadence.mjs):
 *   1. listCollections(addr)               -> [{path: '/storage/X', type}]   (no collection code runs: can't fail on one)
 *   2. readItems(addr, ids, start, size, display) -> rows of those collections (one FCL script per batch)
 * A batch that fails (one collection's contract panics: Cadence 1.0 "recovered" contracts, a broken view) is split in
 * halves down to single collections; a single one is retried without MetadataViews.Display, and when even that fails
 * it is reported in `notes` (shown under the grid) instead of hiding the whole wallet. Collections with more than
 * `size` NFTs are read page by page.
 */

/** Contract name of a type identifier A.<addr>.<Contract>.<Type> */
export function contractName(type) {
    const p = String(type || '').split('.');
    return p.length >= 3 ? p[2] : String(type || '');
}

/** What the page says for a contract `why` code (WALLET_NFTS_CADENCE). '' = placeable. */
export function whyText(code) {
    if (!code) { return ''; }
    if (code === 'type-not-allowed') { return 'The island rules don\u2019t allow this NFT type.'; }
    if (code === 'not-published') { return 'The island contract can\u2019t verify it as yours: its collection isn\u2019t published the standard way.'; }
    return 'Can\u2019t be placed (' + code + ').';
}

async function pool(tasks, n) {
    const out = [];
    let i = 0;
    const worker = async () => { while (i < tasks.length) { const k = i++; out[k] = await tasks[k](); } };
    await Promise.all(Array.from({length: Math.max(1, Math.min(n, tasks.length))}, worker));
    return out;
}

export async function readWalletNfts({listCollections, readItems, addr, batch = 8, size = 100, concurrency = 4}) {
    const cols = (await listCollections(addr)) || [];
    const ids = cols.map((c) => String(c.path || '').replace(/^\/storage\//, '')).filter(Boolean);
    const typeOf = Object.fromEntries(cols.map((c) => [String(c.path || '').replace(/^\/storage\//, ''), c.type]));
    const rows = [];
    const notes = [];
    const read = async (paths, start, display) => {
        let out;
        try {
            out = (await readItems(addr, paths, start, size, display)) || [];
        } catch (e) {
            if (paths.length > 1) {
                const h = Math.ceil(paths.length / 2);
                await read(paths.slice(0, h), start, display);
                await read(paths.slice(h), start, display);
                return;
            }
            if (display) { await read(paths, start, false); return; }
            notes.push({path: paths[0], contract: contractName(typeOf[paths[0]]), reason: 'unreadable'});
            return;
        }
        for (const r of out) { if (r.type) { rows.push({...r, display}); } }
        const more = [...new Set(out.filter((r) => Number(r.total) > start + size).map((r) => r.path))];
        if (more.length) { await read(more, start + size, display); }
    };
    const groups = [];
    for (let i = 0; i < ids.length; i += batch) { groups.push(ids.slice(i, i + batch)); }
    await pool(groups.map((g) => () => read(g, 0, true)), concurrency);
    const seen = new Set();
    const items = [];
    for (const r of rows) {
        const k = r.type + '|' + r.id;
        if (seen.has(k)) { continue; }
        seen.add(k);
        const why = whyText(r.why);
        items.push({type: r.type, id: Number(r.id), name: r.name || '', thumbnail: r.thumbnail || '', ...(why ? {disabled: why} : {})});
    }
    return {items, notes};
}

/** Text of a note about a collection the page couldn't read. */
export function noteText(n) {
    return n.contract + ': its contract can\u2019t be read on Flow right now (it may be out of service since the Cadence 1.0 upgrade), so these NFTs can\u2019t be shown or placed.';
}
