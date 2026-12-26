// Every wallet tx that creates a FlovatarMarketplace.SaleCollection publishes the capability of the path it saved it to.
// Regression (Luca GO 26 Dec): component-sale-create/update/cancel.tx.js saved the SaleCollection at
// FlovatarMarketplace.CollectionStoragePath but issued the public capability for FlovatarComponent.CollectionStoragePath,
// so a first-time Flow Wallet seller's listing could not be bought and every further listing failed.
// `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const dir = path.join(root, 'resources/js/flow');

test('SaleCollection capability is issued for the storage path it was saved to', () => {
    let checked = 0;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.tx.js'))) {
        const src = fs.readFileSync(path.join(dir, f), 'utf8');
        const saves = [...src.matchAll(/save<@FlovatarMarketplace\.SaleCollection>\([\s\S]*?\bto:\s*([\w.]+)\)/g)].map((m) => m[1]);
        const issues = [...src.matchAll(/issue<&FlovatarMarketplace\.SaleCollection>\(([\w.]+)\)/g)].map((m) => m[1]);
        if (!saves.length && !issues.length) {
            continue;
        }
        checked++;
        for (const p of issues) {
            assert.ok(saves.includes(p), `${f}: capability issued for ${p}, SaleCollection saved to ${saves.join(', ')}`);
        }
    }
    assert.ok(checked >= 6, 'expected the Flovatar + Flobit sale txs, checked ' + checked);
});

test('Flobit list / reprice / cancel txs use FlovatarMarketplace.CollectionStoragePath', () => {
    for (const name of ['create', 'update', 'cancel']) {
        const src = fs.readFileSync(path.join(dir, `component-sale-${name}.tx.js`), 'utf8');
        assert.match(src, /issue<&FlovatarMarketplace\.SaleCollection>\(FlovatarMarketplace\.CollectionStoragePath\)/);
        assert.doesNotMatch(src, /issue<&FlovatarMarketplace\.SaleCollection>\(FlovatarComponent\./);
    }
});
