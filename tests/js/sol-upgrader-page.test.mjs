// /upgrader on the Solana host (resources/js/sol-upgrader/page-logic.mjs + page.js on top of the Flow page's rules in
// resources/js/app/upgrader-logic.mjs): `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as P from '../../resources/js/sol-upgrader/page-logic.mjs';
import * as L from '../../resources/js/app/upgrader-logic.mjs';
import {upgraderPageMixin, waitRandomness} from '../../resources/js/sol-upgrader/page.js';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const FLV = 'DcB6jyRKMmwVqp8Wm8nfFUyhNy9pjYokqxP1NzGa9obz';

// GET /sol/api/upgrader/pool (App\Chain\Solana\UpgraderPool) of the devnet rehearsal (tests/Fixtures/sol-upgrader-devnet.json)
const snapshot = () => ({
    chain: 'solana', network: 'devnet', enabled: true, price: 20, maxPending: 3, pendingTotal: 0, height: 537276635,
    rarities: [
        {rarity: 'legendary', input: 'epic', available: 1, inPool: 1, unknown: 0, categories: {accessory: 0, background: 0, eyeglasses: 0, hat: 1},
            series: {1: {available: 1, inPool: 1, categories: {accessory: 0, background: 0, eyeglasses: 0, hat: 1}}, 2: {available: 0, inPool: 0, categories: {accessory: 0, background: 0, eyeglasses: 0, hat: 0}}},
            designs: [{templateId: 402, name: 'Crown Gold', category: 'hat', series: 1, count: 1}]},
        {rarity: 'epic', input: 'rare', available: 2, inPool: 2, unknown: 0, categories: {accessory: 2, background: 0, eyeglasses: 0, hat: 0},
            series: {1: {available: 2, inPool: 2, categories: {accessory: 2, background: 0, eyeglasses: 0, hat: 0}}},
            designs: [{templateId: 3, name: 'Bomb', category: 'accessory', series: 1, count: 1}, {templateId: 4, name: 'Cane', category: 'accessory', series: 1, count: 1}]},
        {rarity: 'rare', input: 'common', available: 5, inPool: 5, unknown: 0, categories: {accessory: 3, background: 0, eyeglasses: 1, hat: 1},
            series: {1: {available: 5, inPool: 5, categories: {accessory: 3, background: 0, eyeglasses: 1, hat: 1}}},
            designs: [{templateId: 213, name: 'Aviator Red', category: 'eyeglasses', series: 1, count: 1}, {templateId: 388, name: 'Backwards Leopard', category: 'hat', series: 1, count: 1},
                {templateId: 1, name: 'Banana', category: 'accessory', series: 1, count: 1}, {templateId: 2, name: 'Basketball', category: 'accessory', series: 1, count: 1},
                {templateId: 5, name: 'Cuffs', category: 'accessory', series: 1, count: 1}]},
    ],
    // template => series / rarity from the program's catmap + raritymap (layers of rarity common / rare / epic)
    inputTemplates: {100: 1, 101: 1, 110: 1, 120: 1, 3: 1},
    inputRarities: {100: 'common', 101: 'common', 110: 'common', 120: 'common', 3: 'epic'},
});

// GET /sol/api/collection/{address} Flobit cards (App\Chain\Solana\CollectionData::card): catmap category code, art meta
const card = (id, tid, cat, name, program = FLV) => ({kind: 'flobit', flow_id: String(id), template_id: tid, category: cat, program, name: 'Flobit #' + id,
    template: {name, category: 'x', rarity: 'rare'}, attributes: {mint: '1'}});
const hats = (n, from = 930000100) => Array.from({length: n}, (_, i) => card(from + i, i % 2 ? 100 : 101, 9, i % 2 ? 'Cap' : 'Beanie'));

test('wallet cards become the Flow page rows with the program maps deciding rarity + slot', () => {
    const rows = P.walletRows([...hats(3), card(5, 110, 8, 'Pipe'), card(6, 3, 8, 'Bomb'), card(7, 999, 9, 'Unknown'),
        card(8, 100, 9, 'Other instance', 'M321R6gKLpsyz8Y4YouG4yTSqboYirVH93dwxdcaAja'), {kind: 'flovatar', flow_id: '9'}], snapshot(), FLV);
    assert.equal(rows.length, 6, 'other instance + non-Flobits left out');
    assert.deepEqual(rows[0], {id: '930000100', metadata: {id: '930000100', templateId: '101', name: 'Beanie', category: 'hat', rarity: 'common', mint: 1}});
    assert.equal(rows[3].metadata.category, 'accessory');
    assert.equal(rows[4].metadata.rarity, 'epic', 'raritymap, not the art meta');
    assert.equal(rows[5].metadata.rarity, 'other', 'not an upgrade input in the program maps');
    // ids stay strings (Solana Flobit ids pass 2^53)
    assert.equal(P.walletRows([card('4611686018427388929', 100, 9, 'Big')], snapshot(), FLV)[0].id, '4611686018427388929');
});

test('the Flow rules run unchanged on Solana data: eligibility, Pick 10, same-slot line, disabled reasons', () => {
    const pool = snapshot();
    const rows = P.walletRows([...hats(10), card(5, 110, 8, 'Pipe')], pool, FLV);
    const el = L.eligible(rows, pool, 'rare', []);
    assert.equal(el.count, 11);
    assert.equal(L.bestSeriesCount(el.groups), 11);
    const st = (over) => ({pool, output: 'rare', loggedIn: true, walletLoaded: true, checkFailed: false, restrictedWallet: false,
        eligibleCount: L.bestSeriesCount(el.groups), pending: 0, dust: 25, maxPending: 3, ...over});
    assert.equal(L.blockReason(st({})), null);
    assert.equal(L.blockReason(st({loggedIn: false})), 'login');
    assert.equal(L.blockReason(st({dust: 19})), 'dust');
    assert.equal(L.blockReason(st({pending: 3})), 'pending');
    assert.equal(L.blockReason(st({eligibleCount: 9})), 'few');
    assert.equal(L.blockReason(st({pool: {...pool, enabled: false}})), 'paused');
    assert.equal(L.blockReason({...st({}), pool: {...pool, rarities: pool.rarities.map((r) => (r.rarity === 'rare' ? {...r, available: 0} : r))}}), 'soldout');
    // 10 hats: the draw stays in hats (1 rare hat left)
    const sel = {101: 5, 100: 5};
    assert.equal(L.selectedCount(sel), 10);
    const o = L.outcome(pool, 'rare', el.groups, sel);
    assert.equal(o.kind, 'slot');
    assert.equal(o.text, 'All hats → you\'ll get a Rare hat: Backwards Leopard (1 left, the only Rare hat)');
    assert.deepEqual(P.commitPool(el.groups, sel, 'rare'), {series: 1, outRarity: 2});
    assert.equal(L.selectionIds(el.groups, sel).length, 10);
    // mixed slots → any slot; one slot the pool lacks → fallback
    assert.equal(L.outcome(pool, 'rare', el.groups, {101: 5, 100: 4, 110: 1}).kind, 'mixed');
    const noHats = {...pool, rarities: pool.rarities.map((r) => (r.rarity === 'rare' ? {...r, series: {1: {...r.series[1], categories: {...r.series[1].categories, hat: 0}}}} : r))};
    assert.equal(L.outcome(noHats, 'rare', el.groups, sel).kind, 'fallback');
    // auto pick takes 10 of one series
    assert.equal(L.selectedCount(L.autoPick(el.groups)), 10);
    // epic Flobits feed legendary: one Bomb is not enough
    const one = L.eligible(P.walletRows([card(6, 3, 8, 'Bomb')], pool, FLV), pool, 'legendary', []);
    assert.equal(L.reasonText(L.blockReason(st({output: 'legendary', eligibleCount: one.count})), 'legendary', {eligibleCount: one.count}), 'You need 10 Epic Flobits (you have 1).');
});

test('pending requests, ĐUST bytes, art URLs, result design', () => {
    assert.deepEqual(P.pendingRow({requestKey: 'Req1', request: {ticket: 7n, rarity: 2, series: 1, category: 9, pool: 'Pool1'}}),
        {requestId: '7', requestKey: 'Req1', inputRarity: 'common', outputRarity: 'rare', series: 1, category: 9, pool: 'Pool1'});
    assert.equal(P.pendingRow({requestKey: 'R', request: {ticket: 0n, rarity: 4, series: 1, category: 0, pool: 'P'}}).inputRarity, 'epic');
    const acc = new Uint8Array(165);
    new DataView(acc.buffer).setBigUint64(64, 2512345678n, true); // 25.12345678 ĐUST
    assert.equal(P.dustOf(acc), 25.12345678);
    assert.equal(P.dustOf(null), 0);
    assert.equal(P.artUrl('https://flovatar.com/', 402), 'https://flovatar.com/api/image/template/402');
    assert.equal(P.cropUrl('402'), '/sol/image/template/402.svg');
    assert.equal(P.designOf(snapshot(), 'legendary', '402').name, 'Crown Gold');
    assert.equal(P.designOf(snapshot(), 'epic', '402'), null);
    assert.equal(P.commitPool([{templateId: '1', series: 1}, {templateId: '2', series: 2}], {1: 5, 2: 5}, 'rare'), null, 'two series: no pool');
    // the pool refresh after a commit / reveal asks for the slot of getLatestBlockhash's context (the proxy has no getSlot)
    assert.equal(P.slotOf({context: {slot: 537281949}, value: {blockhash: 'x'}}), 537281949);
    assert.equal(P.slotOf(null), null);
    const page = fs.readFileSync(path.join(root, 'resources/js/sol-upgrader/page.js'), 'utf8');
    assert.ok(!page.includes("'getSlot'"), 'getSlot is not on the RPC proxy allow-list');
});

test('the chain mixin: Solana wallet hooks, no Flow sweep, art from the art source', () => {
    globalThis.window = {SOL_SITE: {artHost: 'https://flovatar.com'}};
    const base = {pool: snapshot(), thumbs: {}, modal: {open: false}, flow: {state: ''}, init() { throw new Error('Flow init must not run'); },
        missing() { return {need: 1}; }, buyMissingText() { return 'Buy the missing 1'; }};
    const c = upgraderPageMixin(base);
    assert.equal(c.loggedIn(), false);
    c.solMe = 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht';
    assert.equal(c.loggedIn(), true);
    assert.equal(c.address(), 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht');
    assert.equal(c.missing(), null);
    assert.equal(c.buyMissingText(), '');
    assert.equal(c.thumb(901, 'background'), 'https://flovatar.com/api/image/template/901');
    c.checkRestricted();
    assert.deepEqual(c.restricted, [], 'no restriction list on Solana');
    delete globalThis.window;
});

test('waiting for the oracle: ready / closed / slow', async () => {
    const seq = (list) => { let i = 0; return async () => list[Math.min(i++, list.length - 1)]; };
    assert.equal(await waitRandomness('P', 'R', {every: 1, status: seq([{closed: false, randomness: null}, {closed: false, randomness: new Uint8Array(64)}])}), 'ready');
    assert.equal(await waitRandomness('P', 'R', {every: 1, status: seq([{closed: true}])}), 'closed');
    assert.equal(await waitRandomness('P', 'R', {every: 1, maxMs: 5, status: seq([{closed: false, randomness: null}])}), 'slow');
});

test('the Solana view keeps the Flow page markup (same hooks, same sections)', () => {
    const flow = fs.readFileSync(path.join(root, 'resources/views/upgrader.blade.php'), 'utf8');
    const sol = fs.readFileSync(path.join(root, 'resources/views/sol-site/upgrader.blade.php'), 'utf8');
    const markers = (s) => new Set([...s.matchAll(/data-upgrader(?:-rarity)?="([^"]+)"/g)].map((m) => m[1]));
    const missing = [...markers(flow)].filter((m) => !markers(sol).has(m) && !m.startsWith('buy-missing'));
    assert.deepEqual(missing, [], 'every Flow page marker is on the Solana page');
    const calls = (s) => new Set([...s.matchAll(/(?:x-text|x-show|x-bind:[a-z-]+|@click(?:\.[a-z]+)*)="([^"]+)"/g)].map((m) => m[1]));
    const solCalls = calls(sol);
    const flowOnly = [...calls(flow)].filter((c) => !solCalls.has(c) && !/fcl\.|missing|buyMissing|refunded|'\/components\/'|flow.state != 'ready' && address|flow.state == 'done' \|\| flow.state == 'refunded'|#' \+ flow\.result\.id/.test(c));
    assert.deepEqual(flowOnly, [], 'every other Flow binding is on the Solana page');
    for (const s of ['class="upg-rule"', 'class="upg-rarity__slots"', 'class="upg-grid"', 'class="upg-pick__tools"', 'class="upg-get"', 'class="upg-sum"']) {
        assert.ok(sol.includes(s), s);
    }
});
