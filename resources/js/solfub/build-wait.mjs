/**
 * The FUB studio's "building on chain" wait (Luca 16 Dec): after Commit (and after every edit) the FUB operator writes
 * the draft to Solana in its own runs (cron every 2 minutes), so the page says it takes 2-5 minutes, shows a fun,
 * detailed loader with the real progress and checks by itself; the studio fires confetti + a popup when it is done.
 * Pure helpers (tests/js/solfub-build-wait.test.mjs).
 */

/** Rotating lines of the loader, one every few seconds (tone of the site: playful, never technical). */
export const BUILD_FUN = [
    'Waking up the FUB operator…',
    'Pouring the foundations on your asteroid…',
    'Bolting your layers together…',
    'Teaching the conveyor belt some manners…',
    'Polishing every pixel of your items…',
    'Counting ĐUST twice, just in case…',
    'Asking Solana nicely to write it all down…',
    'Making sure nothing floats off into space…',
    'Feeding the Desiglicious 3000 a snack…',
    'Tightening the last bolts…',
];

export const FUN_EVERY = 5; // seconds per line

export function buildFunLine(secs) {
    const i = Math.floor(Math.max(0, Number(secs) || 0) / FUN_EVERY) % BUILD_FUN.length;
    return BUILD_FUN[i];
}

export function fmtElapsed(secs) {
    const s = Math.max(0, Math.floor(Number(secs) || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

/**
 * Items written so far: an item counts once the chain has it with its current text and price (`synced`).
 * pct never shows 100 before the operator says it is done (the last check still runs), never 0 once it started.
 */
export function buildProgress(d) {
    const items = (d && d.items) || [];
    const total = items.length;
    const done = items.filter((i) => i.synced).length;
    const running = !!(d && d.syncState === 'running');
    let pct = total ? Math.round((done / total) * 100) : 0;
    if (d && (d.syncState === 'pending' || d.syncState === 'running')) { pct = Math.min(96, Math.max(running || done ? 8 : 4, pct)); }
    return {done, total, pct};
}

/** The detailed checklist under the loader: [{label, state: 'done' | 'now' | 'todo'}]. */
export function buildSteps(d) {
    const p = buildProgress(d);
    const st = d ? d.syncState : '';
    const started = st === 'running' || p.done > 0;
    const allItems = p.total > 0 && p.done === p.total;
    const finished = st === 'idle';
    const steps = [
        {label: 'Vouchers burned, your FUB reserved on Solana', state: 'done'},
        {label: 'FUB building placed on your island', state: 'done'},
        {label: 'The operator picks up your draft', state: started || finished ? 'done' : 'now'},
        {label: p.total ? 'Writing your layers and items (' + p.done + ' of ' + p.total + ')' : 'Writing your layers', state: allItems || finished ? 'done' : (started ? 'now' : 'todo')},
        {label: 'Final check against your draft', state: finished ? 'done' : (allItems ? 'now' : 'todo')},
    ];
    return steps;
}
