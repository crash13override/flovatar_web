// Solana site owner tools (resources/js/sol-site/tx.mjs): builders checked against the REAL devnet transactions the
// page produced on 7 Dec 2026 (tests/Fixtures/sol-site-devnet.json: unsigned captures + the confirmed signed wires).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {VersionedTransaction, PublicKey} from '@solana/web3.js';
import {assetPda, collectionPda, equipPda, catmapPda, equipHostIx, transferIx, buildTx, planEquip, errorMessage, u64le, CU} from '../../resources/js/sol-site/tx.mjs';

const fx = JSON.parse(fs.readFileSync(new URL('../Fixtures/sol-site-devnet.json', import.meta.url)));
const PROGRAM = fx.program;
const OWNER = fx.owner;
const tx = (b64) => VersionedTransaction.deserialize(Buffer.from(b64, 'base64'));
const hex = (u8) => Buffer.from(u8).toString('hex');

test('PDAs match the devnet portal instance', () => {
    assert.equal(assetPda(PROGRAM, 'flovatar', 15).toBase58(), fx.accounts.flovatar15.address);
    assert.equal(assetPda(PROGRAM, 2, 72084).toBase58(), fx.accounts.flobit72084.address);
    assert.equal(catmapPda(PROGRAM).toBase58(), fx.accounts.catmap.address);
    assert.equal(collectionPda(PROGRAM, 'flovatar').toBase58(), 'GrrGfMfdi73js8m5xzKymEK78GUp1ndzMmGka4X4SUmg');
    assert.equal(collectionPda(PROGRAM, 'flobit').toBase58(), '3HpAwe1LEVgExEi9W6DrUcxVxAUjgdvCSSuGBMGrRbeh');
    assert.ok(equipPda(PROGRAM, assetPda(PROGRAM, 1, 15)) instanceof PublicKey);
    assert.equal(hex(u64le('4611686018427388865')), 'c103000000000040');
});

const rebuild = (capture, instructions, units) => {
    const t = tx(capture);
    return buildTx({payer: OWNER, blockhash: t.message.recentBlockhash, instructions, units});
};

test('equip / swap / unequip rebuild byte-for-byte the transactions the page captured', () => {
    const cases = {
        equip: [equipHostIx({program: PROGRAM, owner: OWNER, hostKind: 'flovatar', hostId: 12, flobitId: 72084, equip: true}), CU.equip],
        swap: [equipHostIx({program: PROGRAM, owner: OWNER, hostKind: 'flovatar', hostId: 15, flobitId: '4611686018427388865', equip: true, prevFlobitId: '72005'}), CU.swap],
        unequip: [equipHostIx({program: PROGRAM, owner: OWNER, hostKind: 'flovatar', hostId: 12, flobitId: 72084, equip: false}), CU.unequip],
    };
    for (const [name, [ix, units]] of Object.entries(cases)) {
        const built = rebuild(fx.captures[name], [ix], units);
        assert.equal(hex(built.message.serialize()), hex(tx(fx.captures[name]).message.serialize()), name);
        assert.equal(built.version, 0);
        assert.equal(built.message.addressTableLookups.length, 0, name + ': no lookup table');
    }
    assert.equal(tx(fx.captures.equip).serialize().length, 569);
    assert.equal(tx(fx.captures.swap).serialize().length, 601);
});

test('the confirmed signed wires carry the same messages (what devnet executed)', () => {
    for (const n of ['equip', 'swap', 'unequip', 'gift']) {
        assert.equal(hex(tx(fx.transactions[n].wire).message.serialize()), hex(tx(fx.captures[n]).message.serialize()), n);
        assert.equal(fx.transactions[n].raw.meta.err, null, n + ' succeeded on devnet');
    }
});

test('gift = mpl-core TransferV1, rebuilt byte-for-byte', () => {
    const ix = transferIx({asset: assetPda(PROGRAM, 2, 14), collection: '3HpAwe1LEVgExEi9W6DrUcxVxAUjgdvCSSuGBMGrRbeh', owner: OWNER, newOwner: 'H5aGBsaJn4pR5igvBddRKvfd4sktRpQHCZgAvtFNwF1C'});
    assert.deepEqual(Array.from(ix.data), [14, 0]);
    const built = rebuild(fx.captures.gift, [ix], CU.transfer);
    assert.equal(hex(built.message.serialize()), hex(tx(fx.captures.gift).message.serialize()));
    assert.equal(built.serialize().length, 316);
});

test('planEquip follows the Flow slot rules', () => {
    const slots = {hat: {flobit_id: '72005'}};
    assert.deepEqual(planEquip('flovatar', 1, slots, {flow_id: '9', slot: 'hat', templateSeries: 1}), {slot: 'hat', prev: '72005'});
    assert.deepEqual(planEquip('flovatar', 1, slots, {flow_id: '9', slot: 'eyeglasses', templateSeries: 1}), {slot: 'eyeglasses', prev: null});
    assert.throws(() => planEquip('flovatar', 1, slots, {flow_id: '9', slot: null}), /NotWearable/);
    assert.throws(() => planEquip('flobot', 1, {}, {flow_id: '9', slot: 'hat', templateSeries: 1}), /NotWearable/);
    assert.deepEqual(planEquip('flobot', 1, {}, {flow_id: '9', slot: 'background', templateSeries: 1}), {slot: 'background', prev: null});
    assert.throws(() => planEquip('flovatar', 1, {}, {flow_id: '9', slot: 'hat', templateSeries: 2}), /WrongSeries/);
    assert.throws(() => planEquip('flovatar', 1, slots, {flow_id: '72005', slot: 'hat', templateSeries: 1}), /AlreadyWorn/);
    assert.throws(() => equipHostIx({program: PROGRAM, owner: OWNER, hostKind: 'flovatar', hostId: 1, flobitId: 2, equip: false, prevFlobitId: 3}), /no prev/);
    assert.throws(() => equipHostIx({program: PROGRAM, owner: OWNER, hostKind: 'flobit', hostId: 1, flobitId: 2, equip: true}), /host/);
});

test('Psyche Likee background: kind 4 host, background only, any series', () => {
    assert.deepEqual(planEquip('collectible', 1, {}, {flow_id: '9', slot: 'background', templateSeries: 2}), {slot: 'background', prev: null});
    assert.deepEqual(planEquip('collectible', 1, {background: {flobit_id: '7'}}, {flow_id: '9', slot: 'background', templateSeries: 1}), {slot: 'background', prev: '7'});
    for (const slot of ['hat', 'accessory', 'eyeglasses']) {
        assert.throws(() => planEquip('collectible', 1, {}, {flow_id: '9', slot, templateSeries: 1}), /NotWearable/);
    }
    const ix = equipHostIx({program: PROGRAM, owner: OWNER, hostKind: 'collectible', hostId: 300, flobitId: 72084, equip: true, prevFlobitId: '72005'});
    assert.equal(ix.data[8], 4, 'host_kind byte');
    assert.equal(ix.keys[4].pubkey.toBase58(), assetPda(PROGRAM, 4, 300).toBase58(), 'host = ["asset", 4, id]');
    assert.equal(ix.keys[6].pubkey.toBase58(), equipPda(PROGRAM, assetPda(PROGRAM, 4, 300)).toBase58());
    assert.equal(ix.keys[7].pubkey.toBase58(), collectionPda(PROGRAM, 4).toBase58(), 'host collection = Likees');
    assert.equal(ix.keys[12].pubkey.toBase58(), assetPda(PROGRAM, 2, 72005).toBase58(), 'prev = swapped-out background');
    assert.equal(hex(ix.data.slice(9, 17)), hex(u64le(300)));
});

test('program errors read as plain sentences', () => {
    assert.match(errorMessage('custom program error: 0x179f'), /can’t be worn/); // 6047 NotWearable (devnet DcB6, 26 Dec)
    assert.match(errorMessage('custom program error: 0x17cd'), /background layer/); // 6093 LikeeBackgroundLayerTaken
    assert.match(errorMessage('Program log: AnchorError … custom program error: 0x17a1'), /taken: swap/); // 6049 SlotOccupied
    assert.match(errorMessage(new Error('User rejected the request.')), /cancelled/);
    assert.match(errorMessage({message: '{"InstructionError":[1,{"Custom":6048}]}'}), /another series/); // 6048 WrongSeries
});

test('no BigInt ** in the page code (Babel turns ** into Math.pow)', () => {
    for (const f of ['tx.mjs', 'wallet.mjs', 'index.js']) {
        const src = fs.readFileSync(new URL('../../resources/js/sol-site/' + f, import.meta.url), 'utf8');
        assert.ok(!/\*\*/.test(src.replace(/\/\*\*[\s\S]*?\*\//g, '')), f);
    }
});
