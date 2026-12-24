// Flobit Upgrader page picker rules (resources/js/app/upgrader-logic.mjs): `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {OUTPUTS, INPUT_OF, eligible, bestSeriesCount, selectedCount, room, autoPick, selectionIds, outcomeSlot, blockReason,
    reasonText, takeFromPool, flat, rarityLabel, candidateIds} from '../../resources/js/app/upgrader-logic.mjs';
import {cropViewBox} from '../../resources/js/app/flobit-thumb.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

// pool snapshot shape of GET /api/v2/upgrader/pool
const pool = (over = {}) => ({
    enabled: true, price: 20, maxPending: 3,
    rarities: [
        {rarity: 'legendary', input: 'epic', available: 2, inPool: 3, unknown: 0,
            series: {1: {available: 2, inPool: 3, categories: {hat: 2, background: 1, accessory: 0}}},
            designs: [{templateId: 900, name: 'Crown', category: 'hat', series: 1, count: 2}, {templateId: 901, name: 'Nebula', category: 'background', series: 1, count: 1}]},
        {rarity: 'epic', input: 'rare', available: 0, inPool: 1, unknown: 0, series: {1: {available: 0, inPool: 1, categories: {hat: 1}}}, designs: []},
        {rarity: 'rare', input: 'common', available: 5, inPool: 5, unknown: 0,
            series: {1: {available: 3, inPool: 3, categories: {hat: 3}}, 2: {available: 2, inPool: 2, categories: {hat: 2}}}, designs: []},
    ],
    inputTemplates: {600: 1, 601: 1, 500: 1, 400: 1, 401: 2, 300: 1},
    ...over,
});

// wallet read: FlovatarComponent.ComponentData (+ one collection-page style row with .metadata)
const fb = (id, templateId, rarity, category, name = 'T' + templateId) => ({id: String(id), templateId: String(templateId), mint: 1, name, description: '', category, rarity, color: ''});
const wallet = () => [
    ...Array.from({length: 7}, (_, i) => fb(100 + i, 600, 'epic', 'hat', 'Beanie')),
    ...Array.from({length: 4}, (_, i) => fb(200 + i, 601, 'epic', 'eyeglasses', 'Shades')),
    {id: '299', metadata: fb(299, 601, 'epic', 'eyeglasses', 'Shades')},
    fb(300, 300, 'epic', 'body', 'Body'),          // not a Flobit layer
    fb(301, 302, 'epic', 'hat', 'New'),            // template not indexed yet: series unknown
    fb(302, 800, 'legendary', 'hat', 'Crown'),     // wrong rarity
    fb(303, 77, 'epic', 'spark', 'Spark'),         // spark
];

test('sections and inputs follow the contract (legendary first, one rarity up)', () => {
    assert.deepEqual(OUTPUTS, ['legendary', 'epic', 'rare']);
    assert.deepEqual(INPUT_OF, {legendary: 'epic', epic: 'rare', rare: 'common'});
    assert.equal(rarityLabel('legendary'), 'Legendary');
    assert.deepEqual(flat({id: 5, metadata: {templateId: 7, rarity: 'rare', category: 'hat', name: 'x'}}).templateId, '7');
});

test('eligible = Flobit layers of the rarity below with a known series and stock left, grouped by design', () => {
    const el = eligible(wallet(), pool(), 'legendary');
    assert.equal(el.count, 12);
    assert.deepEqual(el.groups.map((g) => [g.templateId, g.ids.length, g.category, g.series]), [['600', 7, 'hat', 1], ['601', 5, 'eyeglasses', 1]]);
    assert.deepEqual(el.groups[1].ids, ['200', '201', '202', '203', '299'], 'ids sorted, collection rows with .metadata included');
    assert.deepEqual(el.skipped, {unknownSeries: 1, noPool: 0, restricted: 0});
    // nothing of epic left in the pool (available 0): no Rare Flobit is eligible for it
    const rare = [fb(1, 500, 'rare', 'eyeglasses')];
    assert.deepEqual(eligible(rare, pool(), 'epic'), {groups: [], count: 0, skipped: {unknownSeries: 0, noPool: 1, restricted: 0}});
});

test('restricted Flobits never reach the picker (the commit would revert with "Restricted")', () => {
    // the restriction check reads only Flobit layers of the input rarities
    assert.deepEqual(candidateIds(wallet()), [...Array.from({length: 7}, (_, i) => String(100 + i)), '200', '201', '202', '203', '299', '301']);
    const el = eligible(wallet(), pool(), 'legendary', ['101', '102', '299', 777]);
    assert.equal(el.count, 9);
    assert.deepEqual(el.skipped, {unknownSeries: 1, noPool: 0, restricted: 3});
    assert.ok(!selectionIds(el.groups, autoPick(el.groups)).some((id) => ['101', '102', '299'].includes(id)));
    assert.equal(bestSeriesCount(el.groups), 9, '12 owned, 3 restricted: below 10, so the button says why');
    assert.deepEqual(autoPick(el.groups), {});
});

test('thumbnail crop: square box around the drawn art, padded, inside the canvas; full-canvas art is not cropped', () => {
    // a small accessory near the bottom right (canvas 3000)
    assert.deepEqual(cropViewBox({x: 2000, y: 2500, width: 200, height: 100}), [1890, 2340, 420, 420]);
    const [x, y, s] = cropViewBox({x: 1000, y: 800, width: 1000, height: 400});
    assert.deepEqual([x, y, s], [880, 380, 1240]);
    // a box at the very edge stays inside the canvas
    const e = cropViewBox({x: 2900, y: 0, width: 100, height: 100});
    assert.ok(e[0] + e[2] <= 3000 && e[1] >= 0);
    assert.equal(cropViewBox({x: 0, y: 0, width: 3000, height: 3000}), null);
    assert.equal(cropViewBox({x: 10, y: 10, width: 0, height: 5}), null);
    assert.equal(cropViewBox(null), null);
});

test('one series per upgrade: series 2 Flobits only when its own pool has stock', () => {
    const commons = [...Array.from({length: 6}, (_, i) => fb(10 + i, 400, 'common', 'hat')), ...Array.from({length: 6}, (_, i) => fb(20 + i, 401, 'common', 'hat'))];
    const el = eligible(commons, pool(), 'rare');
    assert.equal(el.count, 12);
    assert.equal(bestSeriesCount(el.groups), 6, 'never 10 of one series');
    const sel = {400: 6};
    assert.equal(room(el.groups, sel, el.groups.find((g) => g.templateId === '401')), 0, 'other series locked once one is picked');
    assert.deepEqual(autoPick(el.groups), {}, 'auto-pick refuses a mixed-series 10');
});

test('picking: at most 10, copies owned, auto-pick takes the biggest stacks, ids are the lowest of each design', () => {
    const {groups} = eligible(wallet(), pool(), 'legendary');
    const g600 = groups[0];
    const g601 = groups[1];
    assert.equal(room(groups, {}, g600), 7);
    assert.equal(room(groups, {600: 7}, g601), 3);
    assert.equal(room(groups, {600: 7, 601: 3}, g601), 0);
    const sel = autoPick(groups);
    assert.deepEqual(sel, {600: 7, 601: 3});
    assert.equal(selectedCount(sel), 10);
    assert.deepEqual(selectionIds(groups, sel), ['100', '101', '102', '103', '104', '105', '106', '200', '201', '202']);
});

test('result slot: same slot for all 10 keeps the slot while the pool has it, else any slot', () => {
    const groups = [{templateId: '600', category: 'hat', series: 1, ids: Array.from({length: 10}, (_, i) => String(i))},
        {templateId: '601', category: 'eyeglasses', series: 1, ids: ['50']}];
    assert.equal(outcomeSlot(pool(), 'legendary', groups, {600: 10}), 'hat');
    assert.equal(outcomeSlot(pool(), 'legendary', groups, {600: 9, 601: 1}), null);
    const noHat = pool();
    noHat.rarities[0].series[1].categories.hat = 0;
    assert.equal(outcomeSlot(noHat, 'legendary', groups, {600: 10}), null);
});

test('button reasons: paused, sold out, login, loading, 3 pending, fewer than 10, not enough ĐUST', () => {
    const st = (over) => ({pool: pool(), output: 'legendary', loggedIn: true, walletLoaded: true, eligibleCount: 12, pending: 0, dust: 25, ...over});
    assert.equal(blockReason(st({})), null);
    assert.equal(blockReason(st({pool: pool({enabled: false})})), 'paused');
    assert.equal(blockReason(st({output: 'epic'})), 'soldout');
    assert.equal(blockReason(st({loggedIn: false})), 'login');
    assert.equal(blockReason(st({walletLoaded: false})), 'loading');
    assert.equal(blockReason(st({checkFailed: true, walletLoaded: false})), 'check', 'restriction read failed: off');
    assert.equal(blockReason(st({restrictedWallet: true})), 'restricted');
    assert.equal(reasonText('restricted', 'rare'), 'This wallet is restricted and can\'t upgrade Flobits.');
    assert.equal(blockReason(st({pending: 3})), 'pending');
    assert.equal(blockReason(st({eligibleCount: 9})), 'few');
    assert.equal(blockReason(st({dust: 19.99})), 'dust');
    assert.equal(blockReason({...st({}), pool: null}), 'paused', 'no pool read = off');
    assert.equal(reasonText('few', 'legendary', {eligibleCount: 9}), 'You need 10 Epic Flobits (you have 9).');
    assert.equal(reasonText('dust', 'rare', {dust: 12.5}), 'You need 20 ĐUST (you have 12.5).');
    assert.equal(reasonText('pending', 'rare', {maxPending: 3}), 'You have 3 upgrades waiting: reveal them first.');
});

test('a revealed Flobit leaves the local snapshot at once', () => {
    const p = pool();
    assert.equal(takeFromPool(p, 'legendary', 901), true);
    assert.deepEqual(p.rarities[0].designs.map((d) => d.templateId), [900]);
    assert.equal(p.rarities[0].inPool, 2);
    assert.equal(takeFromPool(p, 'legendary', 999), false);
});

test('the page reuses the collection page transactions (no new Cadence)', () => {
    const src = fs.readFileSync(path.join(root, 'resources/js/app/upgrader.js'), 'utf8');
    assert.match(src, /window\.upgradeFlobits\(ids\)/);
    assert.match(src, /window\.revealFlobitUpgrades\(\)/);
    assert.match(src, /window\.upgraderStatus\(this\.wallet\)/);
    assert.match(src, /window\.upgraderRestricted\(this\.wallet, ids\)/);
    assert.doesNotMatch(src, /cadence:|fcl\.mutate|fcl\.query/);
    const restricted = fs.readFileSync(path.join(root, 'resources/js/flow/upgrader-restricted.script.js'), 'utf8');
    assert.match(restricted, /FlovatarComponentTemplate\.isIDRestricted\(nftType: nftType, id: id\)/);
    assert.match(restricted, /FlovatarComponentTemplate\.isAddressRestricted\(address\)/);
    assert.doesNotMatch(restricted, /mutate/);
    const view = fs.readFileSync(path.join(root, 'resources/views/upgrader.blade.php'), 'utf8');
    assert.doesNotMatch(view, /migrat/i);
});
