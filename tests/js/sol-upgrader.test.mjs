// Flobit Upgrader on the Solana site (resources/js/sol-upgrader/tx.mjs) against the program's own vectors
// (flovatar-solana docs/upgrader-vectors.json, written by tests/tests/upgrader.rs) and real devnet account bytes
// (rehearsal instance UPGz…, fixtures/sol-upgrader-devnet.json).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {PublicKey, TransactionMessage, VersionedTransaction, ComputeBudgetProgram} from '@solana/web3.js';
import * as U from '../../resources/js/sol-upgrader/tx.mjs';
import {findPendingUpgrades, upgradeStatus, solUpgradable} from '../../resources/js/sol-collection/index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const V = JSON.parse(fs.readFileSync(path.join(here, 'fixtures/upgrader-vectors.json'), 'utf8'));
const FX = JSON.parse(fs.readFileSync(path.join(here, 'fixtures/sol-upgrader-devnet.json'), 'utf8'));
const bytes = (name) => Uint8Array.from(Buffer.from(FX.accounts[name].data, 'base64'));
const fromHex = (h) => Uint8Array.from(Buffer.from(h, 'hex'));
const BLOCKHASH = 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi';

test('ORAO seed, PDAs and the draw match the program (Rust vectors)', () => {
    const s = V.seed;
    assert.equal(U.poolPda(V.program, 1, 2).toBase58(), s.pool_1_2);
    assert.equal(U.requestPda(V.program, s.pool_1_2, 7).toBase58(), s.request_ticket_7);
    const seed = U.vrfSeed(V.program, s.request_ticket_7, s.attempt, fromHex(s.nonce));
    assert.equal(U.hex(seed), s.seed);
    assert.equal(U.randomnessPda(seed).toBase58(), s.randomness_pda);
    for (const d of V.draws) {
        const r = fromHex(d.randomness);
        assert.equal(U.wideMod(r, d.n).toString(), d.wide_mod);
        const entries = Array.from({length: d.n}, (_, i) => ({id: BigInt(930000000 + i), category: d.categories_cycle[i % 3]}));
        assert.deepEqual(U.drawIndex(entries, d.category, r), {index: d.index, candidates: d.candidates});
    }
    assert.equal(U.POOL_HEADER_LEN, V.layout.pool_header_len);
    assert.equal(U.ENTRY_LEN, V.layout.entry_len);
});

test('every index reachable, including the last', () => {
    const n = 7;
    const seen = new Set();
    for (let k = 0; k < 64 * 4; k++) {
        const r = new Uint8Array(64);
        r[63] = k & 0xff; r[62] = k >> 8;
        seen.add(U.drawIndex(Array.from({length: n}, (_, i) => ({id: BigInt(i), category: 1})), 0, r).index);
    }
    assert.equal(seen.size, n);
    assert.ok(seen.has(n - 1));
});

test('decoders read the live devnet accounts', () => {
    const c = U.decodeConfig(bytes('config'));
    assert.equal(c.dustMint, '5Q2GN8CkjpZQo2nQJ56LRToSiwbogqhYiCf1ND7ibsiR');
    assert.equal(c.flobitCollection, U.flobitCollectionPda(FX.flovatarProgram).toBase58());
    assert.equal(c.catmap, U.catmapPda(FX.flovatarProgram).toBase58());
    assert.equal(c.raritymap, U.raritymapPda(FX.flovatarProgram).toBase58());
    assert.equal(c.dustPrice, 2000000000n);
    assert.equal(c.maxPending, 3);
    assert.equal(c.retryAfter, 900);
    assert.equal(FX.accounts.config.address, U.configPda(FX.program).toBase58());
    const p = U.decodePool(bytes('pool_1_2'));
    assert.equal(FX.accounts.pool_1_2.address, U.poolPda(FX.program, 1, 2).toBase58());
    assert.equal(p.series, 1);
    assert.equal(p.rarity, 2);
    assert.equal(p.len, p.entries.length);
    assert.ok(p.entries.every((e) => e.id >= 930000000n), 'devnet pool = synthetic TEST-band Flobits');
    assert.ok(p.revealed >= 1n);
    assert.ok(p.entries.every((e) => U.isFlobitLayer(e.category)), 'pool = Flobit layers only');
    // devnet upgrade via bin/sol-upgrader-e2e.mjs (5 accessories + 5 backgrounds, mixed → any layer) gave background 930000043
    const a = U.coreAttributes(bytes('flobit_930000043'));
    assert.equal(a.owner, FX.smokeWallet);
    assert.equal(a.attributes.flow_id, '930000043');
    const info = U.templateInfo(bytes('catmap'), bytes('raritymap'), Number(a.attributes.template_id));
    assert.deepEqual(info, {category: 11, series: 1, rarity: 2});
    assert.throws(() => U.decodePool(bytes('config')), /not an upgrader pool/);
});

test('planUpgrade applies the program rules', () => {
    const cm = bytes('catmap'), rm = bytes('raritymap');
    const tpl = (cat, series, rarity, nth = 0) => {
        let n = 0;
        for (let t = 1; t <= 917; t++) {
            const i = U.templateInfo(cm, rm, t);
            if (i && i.category === cat && i.series === series && i.rarity === rarity && n++ === nth) { return t; }
        }
        throw new Error('no template');
    };
    const hats = Array.from({length: 10}, (_, i) => ({id: String(100 + i), templateId: tpl(9, 1, 1, i % 3)}));
    assert.deepEqual(U.planUpgrade(hats, cm, rm), {series: 1, inRarity: 1, outRarity: 2, category: 9});
    const mixedCat = [...hats.slice(0, 9), {id: '200', templateId: tpl(8, 1, 1)}];
    assert.equal(U.planUpgrade(mixedCat, cm, rm).category, 0);
    assert.match(U.planUpgrade(hats.slice(0, 9), cm, rm).error, /exactly 10/);
    assert.match(U.planUpgrade([...hats.slice(0, 9), {id: '201', templateId: tpl(9, 1, 2)}], cm, rm).error, /same Rarity/);
    // Flow v2: Flobit layers only (hair component / series-2 body refused)
    assert.match(U.planUpgrade([...hats.slice(0, 9), {id: '202', templateId: tpl(2, 1, 1)}], cm, rm).error, /accessory, hat, eyeglasses and background/);
    assert.match(U.planUpgrade([...hats.slice(0, 9), {id: '203', templateId: tpl(1, 2, 1)}], cm, rm).error, /accessory, hat, eyeglasses and background/);
    assert.match(U.planUpgrade([...hats.slice(0, 9), hats[0]], cm, rm).error, /twice/);
    const legs = Array.from({length: 10}, (_, i) => ({id: String(300 + i), templateId: tpl(9, 1, 4)}));
    assert.match(U.planUpgrade(legs, cm, rm).error, /Common, Rare or Epic/);
});

test('commit = plain v0, no lookup table, ≤ 1,232 B, the program account order', () => {
    const owner = new PublicKey(FX.smokeWallet);
    const ids = Array.from({length: 10}, (_, i) => 930000019 + i);
    const nonce = new Uint8Array(32).fill(7);
    const c = U.commitIx({program: FX.program, flovatarProgram: FX.flovatarProgram, owner, series: 1, outRarity: 2, ids, ticket: 1, nonce,
        dustMint: '5Q2GN8CkjpZQo2nQJ56LRToSiwbogqhYiCf1ND7ibsiR', treasury: '9ZTHWWZDpB36UFe1vszf2KEpt83vwi27jDqtHQ7NSXyR'});
    assert.equal(c.ix.keys.length, 17 + 10);
    assert.equal(c.ix.keys[3].pubkey.toBase58(), c.request);
    assert.equal(c.ix.keys[12].pubkey.toBase58(), c.randomness);
    assert.deepEqual(Array.from(c.ix.data.slice(0, 8)), Array.from(U.disc('commit')));
    assert.deepEqual(Array.from(c.ix.data.slice(8, 10)), [1, 2]);
    const msg = new TransactionMessage({payerKey: owner, recentBlockhash: BLOCKHASH,
        instructions: [ComputeBudgetProgram.setComputeUnitLimit({units: U.CU.commit}), ComputeBudgetProgram.setComputeUnitPrice({microLamports: 10000}), c.ix]}).compileToV0Message([]);
    const size = new VersionedTransaction(msg).serialize().length;
    assert.equal(msg.addressTableLookups.length, 0);
    assert.ok(size <= 1232, 'commit tx ' + size + ' B');
    assert.equal(msg.header.numRequiredSignatures, 1);
});

test('reveal accounts follow the request', () => {
    const q = {owner: FX.smokeWallet, pool: U.poolPda(FX.program, 1, 2).toBase58(), randomnessAccount: '7pLzWSkCM3Z5TjeZWy75voYJH5UuAr1dVBTjhEv4faES', attempt: 0};
    const ix = U.revealIx({program: FX.program, flovatarProgram: FX.flovatarProgram, payer: FX.smokeWallet, requestKey: U.requestPda(FX.program, q.pool, 0), request: q, assetId: 930000000n});
    assert.equal(ix.keys[8].pubkey.toBase58(), U.flobitPda(FX.flovatarProgram, 930000000n).toBase58());
    assert.equal(ix.keys[4].pubkey.toBase58(), FX.smokeWallet);
    assert.ok(ix.keys[4].isWritable && !ix.keys[4].isSigner);
    assert.deepEqual(Array.from(ix.data), Array.from(U.disc('reveal')));
});

// ---------------------------------------------------------------- collection page (Solana mixin helpers)

const W = FX.smokeWallet;
const OTHER = 'A4K8xriGFToMLSkBq2kYsEriEQX2THzgCzF3SuJYD8Dy';
function poolBytes({head, next, entries = []}) {
    const d = new Uint8Array(U.POOL_HEADER_LEN + entries.length * 9);
    d.set(U.accountDisc('Pool'), 0);
    const v = new DataView(d.buffer);
    d[8] = 1; d[9] = 2;
    v.setUint32(11, entries.length, true);
    v.setBigUint64(19, BigInt(next), true);
    v.setBigUint64(27, BigInt(head), true);
    entries.forEach((e, i) => { v.setBigUint64(U.POOL_HEADER_LEN + i * 9, BigInt(e.id), true); d[U.POOL_HEADER_LEN + i * 9 + 8] = e.category; });
    return d;
}
function requestBytes({owner, pool, ticket, randomness}) {
    const d = new Uint8Array(261);
    d.set(U.accountDisc('UpgradeRequest'), 0);
    d.set(new PublicKey(owner).toBytes(), 8);
    d.set(new PublicKey(pool).toBytes(), 40);
    d[72] = 1; d[73] = 2; d[74] = 2;
    new DataView(d.buffer).setBigUint64(77, BigInt(ticket), true);
    d.set(new Uint8Array(32).fill(9), 109);
    d.set(new PublicKey(randomness).toBytes(), 141);
    return d;
}

test('pending upgrades of a wallet are found in the pools\' queues (resume after reload)', async () => {
    const P = FX.program;
    const pool = U.poolPda(P, 1, 2).toBase58();
    const rnd = U.randomnessPda(new Uint8Array(32).fill(9)).toBase58();
    const store = {
        [pool]: poolBytes({head: 4, next: 6}),
        [U.requestPda(P, pool, 4).toBase58()]: requestBytes({owner: OTHER, pool, ticket: 4, randomness: rnd}),
        [U.requestPda(P, pool, 5).toBase58()]: requestBytes({owner: W, pool, ticket: 5, randomness: rnd}),
    };
    const read = async (keys) => keys.map((k) => store[k] || null);
    const mine = await findPendingUpgrades(P, W, read);
    assert.equal(mine.length, 1);
    assert.equal(mine[0].request.ticket, 5n);
    assert.equal(mine[0].requestKey, U.requestPda(P, pool, 5).toBase58());
    // status: pending randomness, then fulfilled, then closed
    const rk = mine[0].requestKey;
    const pending = new Uint8Array(137); pending.set(U.ORAO_RANDOMNESS_V2_DISC, 0); pending[8] = 0; pending.set(new Uint8Array(32).fill(9), 41);
    store[rnd] = pending;
    assert.equal((await upgradeStatus(P, rk, read)).randomness, null);
    const done = pending.slice(); done[8] = 1; done.fill(7, 73, 137);
    store[rnd] = done;
    assert.equal((await upgradeStatus(P, rk, read)).randomness.length, 64);
    delete store[rk];
    assert.deepEqual(await upgradeStatus(P, rk, read), {closed: true});
});

test('the upgrade bar only offers Flobits the program will accept', () => {
    globalThis.window = globalThis.window || {};
    window.SOL_SITE = {upgrader: {program: FX.program, flovatarProgram: FX.flovatarProgram}};
    const cm = bytes('catmap'), rm = bytes('raritymap');
    const find = (cat, series, rarity) => { for (let t = 1; t <= 917; t++) { const i = U.templateInfo(cm, rm, t); if (i && i.category === cat && i.series === series && i.rarity === rarity) { return t; } } return null; };
    const self = {solUpg: {cfg: {commitPaused: false}, maps: {cm, rm}}, burnList: [], isCollectionOwner: () => true};
    const base = {isComponentUpgradableFlobit: () => false}; // the Flow-side table is not consulted on Solana
    const c = (templateId, program = FX.flovatarProgram) => ({id: '1', templateId, program});
    assert.equal(solUpgradable(self, base, c(find(9, 1, 1))), true);
    assert.equal(solUpgradable(self, base, c(find(9, 1, 4))), false, 'legendary has no next tier');
    assert.equal(solUpgradable(self, base, c(find(2, 1, 1))), false, 'hair component: not a Flobit layer');
    assert.equal(solUpgradable(self, base, c(find(9, 1, 1), 'M321R6gKLpsyz8Y4YouG4yTSqboYirVH93dwxdcaAja')), false, 'another flovatar instance');
    self.burnList = [c(find(9, 1, 1))];
    assert.equal(solUpgradable(self, base, c(find(8, 1, 1))), true, 'other layer, same series: allowed (draw over all)');
    self.solUpg.cfg.commitPaused = true;
    assert.equal(solUpgradable(self, base, c(find(8, 1, 1))), false, 'paused');
    self.solUpg.cfg.commitPaused = false;
    self.isCollectionOwner = () => false;
    assert.equal(solUpgradable(self, base, c(find(8, 1, 1))), false, 'visitor');
    delete window.SOL_SITE;
});
