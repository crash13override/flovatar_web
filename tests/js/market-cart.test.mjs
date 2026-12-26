// Marketplace cart + sweep rules (resources/js/app/market-cart-logic.mjs): `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as C from '../../resources/js/app/market-cart-logic.mjs';
import {missingPlan} from '../../resources/js/app/upgrader-logic.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const ME = '0x27407eda8e2bb47c';
const SELLER = '0xc327c7079fd1b4a3';

// /api/v2/marketplace list row shapes
const flobitRow = (over = {}) => Object.assign({id: 1, item_type: 'App\\Models\\FlovatarComponent', flow_id: 101, flow_address: SELLER, price: 1.5,
    is_dapper: 0, item: {flovatar_template_id: 7, flow_id: 101, mint: 3}}, over);
const flovatarRow = (over = {}) => Object.assign({id: 2, item_type: 'App\\Models\\Flovatar', flow_id: 22, flow_address: SELLER, price: 999, is_dapper: 0}, over);
const item = (id, price, over = {}) => Object.assign(C.fromSale(flobitRow({flow_id: id, price})), over);

test('fromSale maps marketplace rows; other types and bad rows are not cartable', () => {
    assert.deepEqual(C.fromSale(flobitRow(), {name: 'Hat'}).kind, 'flobit');
    assert.equal(C.fromSale(flobitRow()).id, '101');
    assert.equal(C.fromSale(flovatarRow()).kind, 'flovatar');
    assert.equal(C.fromSale({item_type: 'App\\Models\\Flobot', flow_id: 1, flow_address: SELLER, price: 1}), null);
    assert.equal(C.fromSale(flobitRow({price: 0})), null);
    assert.equal(C.fromSale(flobitRow({flow_address: null})), null);
    assert.equal(C.fromSale(flobitRow({flow_address: '0xC327C7079FD1B4A3'})).seller, SELLER);
});

test('cartable: FLOW listings only, never Dapper rows, ĐUST rows, own listings or a Dapper wallet', () => {
    assert.equal(C.cartable(flobitRow(), {addr: ME}), true);
    assert.equal(C.cartable(flovatarRow(), {addr: ME}), true);
    assert.equal(C.cartable(flobitRow({is_dapper: 1}), {addr: ME}), false);
    assert.equal(C.cartable(flobitRow({is_dapper: true}), {addr: ME}), false);
    assert.equal(C.cartable(flobitRow({currency: 'DUST'}), {addr: ME}), false);
    assert.equal(C.cartable(flobitRow({flow_address: ME}), {addr: ME.toUpperCase().replace('0X', '0x')}), false);
    assert.equal(C.cartable(flobitRow(), {addr: ME, dapper: true}), false);
    assert.equal(C.cartable(flobitRow(), {}), true); // logged out: can still fill the cart
});

test('add/remove/has: one entry per item, order kept; parse() survives bad storage data', () => {
    let cart = C.add([], item(1, 1));
    cart = C.add(cart, item(1, 1));
    cart = C.add(cart, item(2, 2));
    assert.deepEqual(cart.map((x) => x.id), ['1', '2']);
    assert.equal(C.has(cart, item(2, 9)), true);
    cart = C.remove(cart, item(1, 1));
    assert.deepEqual(cart.map((x) => x.id), ['2']);
    assert.deepEqual(C.parse('not json'), []);
    assert.deepEqual(C.parse('{"a":1}'), []);
    const round = C.parse(JSON.stringify([...cart, cart[0], {kind: 'flobit', id: 5}]));
    assert.deepEqual(round.map((x) => x.id), ['2']);
    assert.equal(C.total([item(1, 1.1), item(2, 2.2)]), 3.3);
});

test('chunk: measured per-item cost keeps every tx under the budget and MAX_PER_TX', () => {
    const many = Array.from({length: 70}, (_, i) => item(i + 1, 1));
    const chunks = C.chunk(many);
    assert.deepEqual(chunks.map((c) => c.length), [30, 30, 10]);
    for (const c of chunks) {
        assert.ok(C.cost(c) <= C.BUDGET, 'planned ' + C.cost(c));
        assert.ok(C.limitFor(c) <= 9999 && C.limitFor(c) >= 1000);
    }
    const flovs = Array.from({length: 20}, (_, i) => C.fromSale(flovatarRow({flow_id: i + 1})));
    const fc = C.chunk(flovs);
    assert.deepEqual(fc.map((c) => c.length), [13, 7]);
    assert.equal(C.limitFor([item(1, 1)]), 1000);
    assert.equal(C.limitFor(chunks[0]), 9999);
    assert.equal(C.maxFee(9999), 0.40006);
    assert.deepEqual(C.chunk([]), []);
});

test('applyCheck: ok / cheaper / pricier / gone / blocked / own; float32 list prices match the chain', () => {
    const items = [item(1, 1.5), item(2, 2), item(3, 3), item(4, 4), item(5, 5), item(6, 11.98999977), item(7, 1, {seller: ME})];
    const check = {items: [{price: 1.5, ok: true}, {price: 1.0, ok: true}, {price: 9, ok: true}, {price: null, ok: false},
        {price: 5, ok: false}, {price: 11.99, ok: true}, {price: 1, ok: true}]};
    const out = C.applyCheck(items, check, ME);
    assert.deepEqual(out.map((x) => x.status), ['ok', 'cheaper', 'pricier', 'gone', 'blocked', 'ok', 'own']);
    assert.deepEqual(C.buyable(out).map((x) => x.id), ['1', '2', '6']);
    assert.equal(C.samePrice(696969.6875, 696969.69), true);
    assert.equal(C.samePrice(1.5, 1.51), false);
    // the tx gets the exact chain price as max (11.99, not the float32 list value)
    const a = C.txArgs(C.buyable(out));
    assert.deepEqual(a.maxPrices, ['1.50000000', '1.00000000', '11.99000000']);
    assert.deepEqual(a.kinds, [0, 0, 0]);
    assert.deepEqual(a.ids, ['1', '2', '6']);
});

test('settle: purchase events -> bought (paid price) vs skipped', () => {
    const items = [item(1, 1), item(2, 2), C.fromSale(flovatarRow({flow_id: 1}))];
    const events = [
        {type: 'A.921ea449dffec68a.FlovatarMarketplace.FlovatarComponentPurchased', data: {id: '1', price: '0.90000000'}},
        {type: 'A.921ea449dffec68a.FlovatarMarketplace.FlovatarPurchased', data: {id: '1', price: '999.00000000'}},
        {type: 'A.921ea449dffec68a.FlovatarComponent.Deposit', data: {id: '2'}},
    ];
    const s = C.settle(items, events);
    assert.deepEqual(s.bought.map((x) => x.kind + x.id), ['flobit1', 'flovatar1']);
    assert.deepEqual(s.skipped.map((x) => x.id), ['2']);
    assert.equal(s.spent, 999.9);
});

test('sweepPick: cheapest N at max price, chain prices, no duplicates, short count', () => {
    const cands = [item(1, 3), item(2, 1), item(3, 2), item(4, 1.5), item(5, 9)];
    const checked = C.applyCheck(cands, {items: [{price: 3, ok: true}, {price: 1, ok: true}, {price: null, ok: false}, {price: 1.2, ok: true}, {price: 9, ok: true}]});
    let p = C.sweepPick(checked, 3, 5);
    assert.deepEqual(p.items.map((x) => x.id), ['2', '4', '1']);
    assert.equal(p.items[1].price, 1.2);
    assert.equal(p.short, 0);
    p = C.sweepPick(checked, 10, 2);
    assert.deepEqual(p.items.map((x) => x.id), ['2', '4']);
    assert.equal(p.short, 8);
    assert.equal(C.sweepPick(checked, 500).items.length, 4);
    assert.equal(C.clampCount(500), C.SWEEP_MAX);
    assert.equal(C.clampCount(0), 1);
});

test('sweep query + hash round trip (Upgrader shortcut pre-fill)', () => {
    const f = {kind: 'flobit', rarity: 'common', layers: true, series: 1, count: 4, label: 'Common Flobit layers of series 1'};
    const q = C.sweepQuery(Object.assign({category: 'all', templateid: 'all', maxPrice: ''}, f));
    assert.deepEqual(q, {kind: 'flobit', count: 4, rarity: 'common', series: '1', layers: '1'});
    const url = C.sweepHash(f);
    assert.ok(url.startsWith('/marketplace#sweep=1&'));
    const back = C.sweepFromHash(url.split('#')[1]);
    assert.deepEqual(back, {kind: 'flobit', count: 4, rarity: 'common', series: '1', layers: true, label: 'Common Flobit layers of series 1'});
    assert.equal(C.sweepFromHash('#templatecat=flobits&rarity=rare'), null);
});

test('summary + affordable: total + fee reserve of the biggest tx', () => {
    const list = Array.from({length: 31}, (_, i) => item(i + 1, 1));
    const s = C.summary(list);
    assert.equal(s.count, 31);
    assert.equal(s.total, 31);
    assert.equal(s.txs, 2);
    assert.equal(s.maxFee, C.maxFee(9999));
    assert.equal(C.affordable(list, 31.402), true);
    assert.equal(C.affordable(list, 31.4), false);
});

test('Upgrader missingPlan: series with most eligible, else the pool series with most left', () => {
    const pool = {rarities: [{rarity: 'rare', input: 'common', series: {1: {available: 5}, 2: {available: 9}}}]};
    assert.deepEqual(missingPlan([{series: 1, ids: ['1', '2', '3']}, {series: 2, ids: ['4']}], pool, 'rare'), {need: 7, series: 1, input: 'common'});
    assert.deepEqual(missingPlan([], pool, 'rare'), {need: 10, series: 2, input: 'common'});
    assert.equal(missingPlan([{series: 1, ids: Array.from({length: 10}, (_, i) => String(i))}], pool, 'rare'), null);
    const dry = {rarities: [{rarity: 'rare', input: 'common', series: {1: {available: 0}}}]};
    assert.equal(missingPlan([], dry, 'rare'), null);
});

test('bulk-buy Cadence: same purchase calls as the single buy, skip checks, no overpay; Dapper txs untouched', () => {
    const tx = fs.readFileSync(path.join(root, 'resources/js/flow/marketplace-bulk-buy.tx.js'), 'utf8');
    assert.match(tx, /market!\.purchaseFlovatarComponent\(tokenId: id, recipientCap: self\.flobitCap!, buyTokens: <- self\.vault\.withdraw\(amount: price!\)\)/);
    assert.match(tx, /market!\.purchaseFlovatar\(tokenId: id, recipientCap: self\.flovatarCap!, buyTokens: <- self\.vault\.withdraw\(amount: price!\)\)/);
    assert.match(tx, /price == nil \|\| price! > maxPrice/);
    assert.match(tx, /if seller == self\.buyer/);
    assert.match(tx, /FlovatarComponentTemplate\.isRestricted/);
    assert.match(tx, /Not enough FLOW in your wallet for this cart/);
    assert.doesNotMatch(tx, /DapperUtilityCoin|TokenForwarding/);
    const pins = fs.readFileSync(path.join(root, 'config/passkey-templates.php'), 'utf8');
    assert.match(pins, /'marketplace-bulk-buy' =>/);
    assert.doesNotMatch(pins, /bulk-buy-dapper/);
});

test('sweep slots are the Flobit layers only (no Flovatar/Flobot traits)', () => {
    assert.deepEqual([...C.FLOBIT_SLOTS], ['accessory', 'background', 'eyeglasses', 'hat']);
});

test('sweep default count is 10 everywhere (Luca 26 Dec)', () => {
    assert.equal(C.SWEEP_DEFAULT, 10);
    const js = fs.readFileSync(path.join(root, 'resources/js/app/market-cart.js'), 'utf8');
    assert.match(js, /function blankSweep\(\) \{\s*return \{[^}]*count: C\.SWEEP_DEFAULT,/);
    // "Sweep this design" (Flobit type page) takes the default too: no count of its own
    const blade = fs.readFileSync(path.join(root, 'resources/views/flobit-type.blade.php'), 'utf8');
    const call = blade.split('\n').find((l) => l.includes('$store.cart.sweepWith('));
    assert.ok(call);
    assert.doesNotMatch(call, /count:/);
    assert.equal(C.sweepQuery({kind: 'flobit', count: C.SWEEP_DEFAULT}).count, 10);
});
