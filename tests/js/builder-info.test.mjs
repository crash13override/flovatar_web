// "How this builder works" box helpers (resources/js/app/builder-info-logic.mjs): `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {likeeFacts, rarityLine, shouldAutoOpen, markSeen, SEEN_PREFIX, fmt} from '../../resources/js/app/builder-info-logic.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

// window.series as the Likee builder gets it (DustSeries rows: layers keyed by id, isAccessory per layer)
const series = (over = {}) => [{
    id: 1, flow_id: 1, name: 'Psyche Likee', max_mintable: 50000, minted: 836, price_increase: 0.05,
    layers: {
        1: {id: '1', name: 'Background', isAccessory: true},
        2: {id: '2', name: 'Legs', isAccessory: false},
        3: {id: '3', name: 'Body', isAccessory: false},
        4: {id: '4', name: 'Arms', isAccessory: false},
        7: {id: '7', name: 'Accessory Left', isAccessory: true},
    },
    ...over,
}];
const tpl = (id, layer, rarity, max, minted, base, s = 1) => ({id, flow_id: id, layer, rarity, max_mintable: max, minted, base_price: base, dust_series_id: s});
const templates = () => [
    tpl(1, 2, 'common', 1000, 43, 50), tpl(2, 2, 'rare', 250, 13, 250), tpl(3, 2, 'legendary', 10, 10, 6250), // sold out
    tpl(4, 3, 'common', 1000, 30, 50), tpl(5, 3, 'epic', 50, 15, 1250),
    tpl(6, 4, 'common', 1000, 990, 50), tpl(7, 4, 'rare', 250, 249, 250),                                   // Arms: 11 left
    tpl(8, 2, 'common', 1000, 0, 50, 2),                                                                     // other series
];

test('Likee facts: the fewest uses left on a core layer is the real limit', () => {
    const f = likeeFacts(templates(), series());
    assert.equal(f.name, 'Psyche Likee');
    assert.equal(f.cap, 50000);
    assert.equal(f.minted, 836);
    assert.equal(f.pct, 5);
    assert.equal(f.left, 11);
    assert.equal(f.layer, 'Arms');
    assert.deepEqual(f.rarities.map((r) => r.rarity), ['common', 'rare', 'epic', 'legendary']);
    assert.equal(rarityLine(f.rarities, 'max'), 'common 1,000, rare 250, epic 50, legendary 10');
    assert.equal(rarityLine(f.rarities, 'base'), 'common 50, rare 250, epic 1,250, legendary 6,250');
});

test('Likee facts: accessory layers and other series never count', () => {
    // no template on accessory layers 1/7 (as on mainnet): they would give 0 left if they counted
    const f = likeeFacts(templates().concat([tpl(9, 1, 'common', 5, 5, 50)]), series());
    assert.equal(f.left, 11);
    assert.equal(f.layer, 'Arms');
});

test('Likee facts: the series cap wins when it is the smaller one, and no layer is named then', () => {
    const f = likeeFacts(templates(), series({max_mintable: 840}));
    assert.equal(f.left, 4);
    assert.equal(f.layer, '');
});

test('Likee facts: no series / no templates = nothing to show (the /builder/dust/{series} page)', () => {
    assert.equal(likeeFacts(templates(), []), null);
    assert.equal(likeeFacts([], series()), null);
    assert.equal(likeeFacts(undefined, undefined), null);
});

test('Likee facts: price increase as a percent (0 on a fixed-price series)', () => {
    assert.equal(likeeFacts(templates(), series({price_increase: 0})).pct, 0);
    assert.equal(likeeFacts(templates(), series({price_increase: 0.025})).pct, 2.5);
    assert.equal(fmt(9394), '9,394');
});

test('auto-open once per builder; blocked storage never pops up', () => {
    const mem = {};
    const storage = {getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }};
    assert.equal(shouldAutoOpen(storage, 'likee'), true);
    markSeen(storage, 'likee');
    assert.equal(mem[SEEN_PREFIX + 'likee'], '1');
    assert.equal(shouldAutoOpen(storage, 'likee'), false);
    assert.equal(shouldAutoOpen(storage, 'flovatar'), true, 'each builder has its own flag');
    const blocked = {getItem: () => { throw new Error('SecurityError'); }, setItem: () => { throw new Error('SecurityError'); }};
    assert.equal(shouldAutoOpen(blocked, 'flobot'), false);
    assert.doesNotThrow(() => markSeen(blocked, 'flobot'));
    assert.equal(shouldAutoOpen(null, 'flobot'), false);
});

test('the component is registered and every Flow builder includes the box and its button', () => {
    assert.match(fs.readFileSync(path.join(root, 'resources/js/app.js'), 'utf8'), /require\('\.\/app\/builder-info'\);/);
    const js = fs.readFileSync(path.join(root, 'resources/js/app/builder-info.js'), 'utf8');
    assert.match(js, /Alpine\.data\('builderInfo'/);
    assert.doesNotMatch(js, /this\.storage\s*=/, 'Storage must not live on the Alpine proxy');
    for (const [view, kind] of [['builder', "'flovatar'"], ['flobot-builder', "'flobot'"], ['builder-dust', "'likee'"], ['builder-asteroid', "'asteroid'"]]) {
        const src = fs.readFileSync(path.join(root, `resources/views/${view}.blade.php`), 'utf8');
        assert.ok(src.includes("@include('partials.builder-info-button')"), view + ' button');
        assert.ok(src.includes("@include('partials.builder-info', ['kind' => ") && src.includes(kind), view + ' box');
    }
});
