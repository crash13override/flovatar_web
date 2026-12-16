// Solana /islands belt page logic (resources/js/sol-belt, docs/SOLANA-ISLANDS.md § Belt): the Solana manifest goes
// through the Flow belt's orbit/manifest code unchanged, demo placeholders reuse the real art keys, and the page component
// filters / searches / links on Solana data. `node --test tests/js/sol-belt.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import {islandsFromManifest, demoIslands} from '../../resources/js/islands/belt/orbits.mjs';

const OWNER_A = 'H5aGBsaJn4pR5igvBddRKvfd4sktRpQHCZgAvtFNwF1C';
const OWNER_B = 'A4K8xriGFToMLSkBq2kYsEriEQX2THzgCzF3SuJYD8Dy';

// the shape of GET /islands/api/belt (App\Services\SolanaIslands\Belt::manifest), devnet 7 Dec 2026
const MANIFEST = {
    v: 1, chain: 'solana', prefix: 'K313/', count: 3, counts: {common: 2, epic: 1, legendary: 0},
    capacity: {common: 5, epic: 25, legendary: 125},
    cell: {w: 96, h: 128, cols: 21, rows: 16, per: 336, size: 2048, pad: 2},
    atlases: {}, art: '/islands/api/belt/art/{id}-{key}.svg', sprite: '/islands/api/belt/art/{id}-{key}.svg',
    owners: [OWNER_A, OWNER_B],
    islands: [[1, 0, 'E2E Outpost', 2, 0, 1796524369, 1, '68cd78fcfdb8'], [2, 1, '', 0, 0, 1796524553, 1, 'c0dc7c2eb28d'], [3, 0, '', 0, 1, 1796592125, 1, 'b5f91e8a8d66']],
};

test('Solana manifest rows → belt islands (pages, slots, owners, links to the Solana island pages)', () => {
    const items = islandsFromManifest(MANIFEST);
    assert.equal(items.length, 3);
    assert.deepEqual(items.map((i) => [i.id, i.rarity, i.designation, i.url, i.owner, i.capacity, i.page, i.slot, i.hasCell]), [
        [1, 'common', 'K313/0001', '/islands/1', OWNER_A, 5, '0', 0, true],
        [2, 'epic', 'K313/0002', '/islands/2', OWNER_A, 25, '0', 1, true],
        [3, 'common', 'K313/0003', '/islands/3', OWNER_B, 5, '0', 2, true],
    ]);
    // the art URL template the scene fills for atlas cells and close-up sprites
    const url = (it) => MANIFEST.art.replace('{id}', it.demo ? it.src : it.id).replace('{key}', it.key);
    assert.equal(url(items[0]), '/islands/api/belt/art/1-68cd78fcfdb8.svg');
    // ?demo placeholders reuse real art keys, on their own demo pages, linked to the real island they borrow from
    const demo = demoIslands(items, 500, MANIFEST.cell.per, MANIFEST.prefix);
    assert.equal(demo.length, 500);
    for (const d of demo.slice(0, 50)) {
        assert.ok(d.demo && d.hasCell && /^d\d+$/.test(d.page));
        const src = items.find((i) => i.id === d.src);
        assert.ok(src);
        assert.equal(d.key, src.key);
        assert.equal(d.url, src.url);
        assert.equal(url(d), '/islands/api/belt/art/' + src.id + '-' + src.key + '.svg');
    }
});

test('page component: filters, My islands, search, links (no DOM)', async () => {
    globalThis.window = {SOL_BELT: {manifest: '/islands/api/belt', api: '/islands/api', explorer: 'https://explorer.solana.com', explorerSuffix: '?cluster=devnet', collection: false, center: 'Nova City'}};
    const {solBelt} = await import('../../resources/js/sol-belt/index.js');
    const c = solBelt();
    c.$nextTick = (f) => f && f();
    c.$root = {querySelector: () => null};
    c.setItems(islandsFromManifest(MANIFEST));
    assert.equal(c.total, 3);
    assert.deepEqual(c.counts, {common: 2, epic: 1, legendary: 0});
    assert.equal(c.center, 'Nova City');

    c.rarity = 'epic';
    assert.equal(c.shown(), 1);
    assert.ok(c.filtering());
    c.rarity = 'all';
    c.address = OWNER_B;
    c.mineOnly = true;
    assert.deepEqual(c.filtered().map((i) => i.id), [3]);
    assert.equal(c.mineCount(), 1);
    c.mineOnly = false;

    // search: designation, number, name; misses say so
    c.view = 'list';
    c.query = 'k313/0002'; c.search();
    assert.equal(c.listFocus, 2);
    c.query = '#3'; c.search();
    assert.equal(c.listFocus, 3);
    c.query = 'outpost'; c.onQuery();
    assert.deepEqual(c.suggestions.map((i) => i.id), [1]);
    c.query = '42'; c.search();
    assert.equal(c.searchMsg, 'No island K313/0042 in the belt yet.');

    // links: full scene for cards, owner → explorer (no Solana collection pages here) or /collection/{address}
    const one = c.find(1);
    assert.equal(c.image(one), '/islands/1/scene.svg' + (one.key ? '?v=' + one.key : ''), 'versioned by the art key (residents)');
    assert.equal(c.image({...one, key: 'abc123abc123'}), '/islands/1/scene.svg?v=abc123abc123');
    assert.equal(c.image({...one, key: ''}), '/islands/1/scene.svg');
    assert.equal(c.title(c.find(2)), 'Unnamed island');
    assert.equal(c.ownerUrl(OWNER_A), 'https://explorer.solana.com/address/' + OWNER_A + '?cluster=devnet');
    window.SOL_BELT.collection = true; // the host serves Solana collection pages (route sol.collection)
    assert.equal(c.ownerUrl(OWNER_A), '/collection/' + OWNER_A);
    assert.equal(c.residentThumb({asset: OWNER_B}), '/islands/api/art/' + OWNER_B);
    c.modal = one; c.detail = {terraformedAt: 1796524369, residentsList: [{slot: 'P1', valid: true, asset: 'x'}, {slot: 'S1', valid: false, asset: 'y'}]};
    assert.equal(c.validResidents().length, 1);
    assert.match(c.terraformed(), /2026/);
    delete globalThis.window;
});
