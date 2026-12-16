// Flow island page collection box: the two-step wallet read (resources/js/islands/wallet-read.mjs) must list every
// readable collection even when one collection's contract panics, page big collections, and grey out what the island
// contract would refuse.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readWalletNfts, whyText, noteText, contractName} from '../../resources/js/islands/wallet-read.mjs';

const T = (c) => 'A.0123456789abcdef.' + c + '.NFT';

function fakeAccount(cols) {
    // cols: {Path: {type, n, broken?: 'all' | 'display', why?}}
    const calls = [];
    return {
        calls,
        listCollections: async () => Object.entries(cols).map(([p, c]) => ({path: '/storage/' + p, type: c.type.replace(/NFT$/, 'Collection')})),
        readItems: async (addr, paths, start, size, display) => {
            calls.push({paths: paths.slice(), start, size, display});
            const out = [];
            for (const p of paths) {
                const c = cols[p];
                if (c.broken === 'all' || (c.broken === 'display' && display)) { throw new Error('panic: ' + p); }
                let k = 0;
                for (let i = start; i < Math.min(c.n, start + size); i++, k++) {
                    out.push({type: c.type, id: String(i + 1), name: display ? contractName(c.type) + ' #' + (i + 1) : '', thumbnail: display ? 'https://x/' + i : '', total: String(c.n), path: p, why: c.why || ''});
                }
                if (!k) { out.push({path: p, total: String(c.n)}); }
            }
            return out;
        },
    };
}

test('one broken collection never hides the others; views that panic fall back to bare ids', async () => {
    const acc = fakeAccount({
        A: {type: T('Alpha'), n: 3}, Broken: {type: T('DarkCountry'), n: 6, broken: 'all'}, B: {type: T('Beta'), n: 2},
        NoViews: {type: T('FlowRewards'), n: 1, broken: 'display'}, Empty: {type: T('Gamma'), n: 0},
    });
    const {items, notes} = await readWalletNfts({...acc, addr: '0x1', batch: 8, size: 100});
    assert.equal(items.length, 3 + 2 + 1);
    assert.deepEqual(notes, [{path: 'Broken', contract: 'DarkCountry', reason: 'unreadable'}]);
    const bare = items.find((n) => n.type === T('FlowRewards'));
    assert.deepEqual(bare, {type: T('FlowRewards'), id: 1, name: '', thumbnail: ''}, 'listed without Display');
    assert.ok(acc.calls.length <= 12, 'split in halves: ' + acc.calls.length);
    assert.match(noteText(notes[0]), /^DarkCountry: its contract can.t be read on Flow/);
});

test('big collections are read page by page; batches stay small', async () => {
    const acc = fakeAccount({Big: {type: T('FlovatarComponent'), n: 376}, S1: {type: T('S1'), n: 1}, S2: {type: T('S2'), n: 1}});
    const {items} = await readWalletNfts({...acc, addr: '0x1', batch: 2, size: 100});
    assert.equal(items.filter((n) => n.type === T('FlovatarComponent')).length, 376);
    assert.deepEqual(new Set(items.map((n) => n.id)).size >= 376, true);
    const big = acc.calls.filter((c) => c.paths.includes('Big')).map((c) => c.start);
    assert.deepEqual(big, [0, 100, 200, 300]);
    assert.ok(acc.calls.every((c) => c.paths.length <= 2));
});

test('contract refusals are listed greyed out with the reason', async () => {
    const acc = fakeAccount({Ok: {type: T('Ok'), n: 1}, Bad: {type: T('Bad'), n: 1, why: 'not-published'}, Deny: {type: T('Deny'), n: 1, why: 'type-not-allowed'}});
    const {items} = await readWalletNfts({...acc, addr: '0x1'});
    const by = Object.fromEntries(items.map((n) => [contractName(n.type), n.disabled || '']));
    assert.equal(by.Ok, '');
    assert.equal(by.Bad, whyText('not-published'));
    assert.equal(by.Deny, whyText('type-not-allowed'));
    assert.match(whyText('not-published'), /isn.t published the standard way/);
});
