// Item pages (Flovatar, Flobit/component): a marketplace listing holds the NFT in the seller's sale collection, so
// the owner read is empty and the page falls back to the indexed copy (fromIndex). That copy must not hide the sale:
// buyers need "Buy Now", the seller needs "Cancel Sale" (flovatar.com 17 Dec 2026: listed items couldn't be bought).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function factory(file, name) {
    const src = fs.readFileSync(path.join(root, 'resources/js/app', file), 'utf8')
        .replace(/^import .*$/gm, '');
    const found = {};
    const ctx = {Alpine: {data: (n, f) => { found[n] = f; }}, window: {}, geoEditor: () => ({}), console};
    vm.runInNewContext(src, ctx);
    return found[name];
}

const SELLER = '0x9e29b71cdd38bd43';
const BUYER = '0x1111111111111111';
const sale = {id: '7186', price: '1.50000000', metadata: {id: '7186'}};

function state(d, extra) {
    Object.assign(d, {currentWallet: 'flow', user: null}, extra);
    d.isDapperWallet = function () { return this.currentWallet === 'dapper'; };
    return d;
}

for (const [file, name, key, make] of [
    ['component.js', 'componentData', 'component', (f) => f(SELLER, [], null)],
    ['flovatar.js', 'flovatarData', 'flovatar', (f) => f(SELLER, 2111, [], [], null, 0)],
]) {
    test(`${name}: listed item shown from the index is still on sale`, () => {
        const d = state(make(factory(file, name)), {[key]: {id: 1}, fromIndex: true, sale});
        assert.equal(!!d.isSale(), true);
        d.user = {addr: BUYER};
        assert.equal(!!d.showSaleBtn(), true, 'buyer sees Buy Now');
        assert.equal(d.isOwned(), false);
        d.user = {addr: SELLER};
        assert.equal(d.isOwned(), true, 'seller can cancel / change price');
        assert.equal(!!d.showSaleBtn(), false);
    });

    test(`${name}: indexed copy without a sale (e.g. on Flow EVM) stays read-only`, () => {
        const d = state(make(factory(file, name)), {[key]: {id: 1}, fromIndex: true, sale: null, user: {addr: SELLER}});
        assert.equal(!!d.isSale(), false);
        assert.equal(d.isOwned(), false);
    });

    test(`${name}: item read from the owner's collection is not a sale`, () => {
        const d = state(make(factory(file, name)), {[key]: {id: 1}, fromIndex: false, sale: null, user: {addr: SELLER}});
        assert.equal(!!d.isSale(), false);
        assert.equal(d.isOwned(), true);
    });
}
