// node --test tests/js/islands-builder-name.test.mjs — optional island name at terraform (Luca 16 Dec 2026: "when minting
// an asteroid island ask for the name as well (optional) to let people name the island in one shot"). Validation per
// chain (resources/js/islands/island-name.mjs), the builder component (name -> dry run -> ONE terraform transaction,
// invalid name blocks Sign, empty = old path) and the Solana transaction (terraform + set_name, CU, 1,232-byte limit).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {Keypair, PublicKey, VersionedTransaction} from '@solana/web3.js';

globalThis.window = globalThis.window || {location: {hash: '', pathname: '/builder/asteroid', search: ''}};
globalThis.history = globalThis.history || {replaceState() {}};
globalThis.document = globalThis.document || {documentElement: {classList: {add() {}, remove() {}}}, activeElement: null, contains: () => false};

const N = await import('../../resources/js/islands/island-name.mjs');
const {islandsBuilder} = await import('../../resources/js/islands/builder.mjs');
const S = await import('../../resources/js/sol-asteroid/chain.mjs');
const P = await import('../../resources/js/sol-islands/program.mjs');
const {ensurePriorityFee} = await import('../../resources/js/sol-wallet/send.mjs');

const all = ['common', 'epic', 'legendary'];
const CFG = {
    program: 'FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6', cluster: 'devnet', designationPrefix: 'K313/', nameMax: 32,
    pausedFlags: {all: false, terraform: false, residents: false, edit: false, setlayer: false},
    voucherCollection: new PublicKey(Buffer.alloc(32, 7)).toBase58(),
    svgOpen: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3025.27 4033.12"', sceneOrder: ['sky', 'base', 'structure', 'foreground', 'fx'],
    layers: {sky: {allowed: all, required: []}, base: {allowed: all, required: all}, structure: {allowed: all, required: ['epic', 'legendary']},
        foreground: {allowed: all, required: []}, fx: {allowed: all, required: []}},
    sharedLayers: ['sky', 'fx'], mutableLayers: ['sky', 'fx'], tintRarities: ['epic', 'legendary'], budget: {common: 120000, epic: 200000, legendary: 300000},
    templates: [
        {id: 1, layer: 'sky', rarity: 'any', enabled: true, name: 'Teal Nebula', usage: 3, metadata: {}},
        {id: 2, layer: 'base', rarity: 'common', enabled: true, name: 'Grey Kaax', usage: 1, metadata: {}},
        {id: 4, layer: 'fx', rarity: 'any', enabled: true, name: 'Fireflies', usage: 0, metadata: {}},
        {id: 5, layer: 'structure', rarity: 'common', enabled: true, name: 'Hut', usage: 0, metadata: {}},
        {id: 7, layer: 'foreground', rarity: 'common', enabled: true, name: 'Rocks', usage: 0, metadata: {}},
    ],
};

// ------------------------------------------------------------------------------------------------ validation

test('name rules: Flow counts characters, Solana UTF-8 bytes; trim; same messages as the island page rename', () => {
    assert.equal(N.cleanName('  Kaax Haven  '), 'Kaax Haven');
    assert.equal(N.nameError('', 32, 'chars'), '', 'empty = no name, never an error');
    assert.equal(N.nameError('   ', 32, 'bytes'), '');
    assert.equal(N.nameError('Kaax Haven', 32, 'chars'), '');
    assert.equal(N.nameError('x'.repeat(32), 32, 'chars'), '');
    assert.equal(N.nameError('x'.repeat(33), 32, 'chars'), 'At most 32 characters.');
    assert.equal(N.nameError('  ' + 'x'.repeat(32) + '  ', 32, 'bytes'), '', 'measured after trimming');
    // accented letters / emoji: 1 character each on Flow, 2-4 bytes on Solana
    const accented = 'é'.repeat(20);
    assert.equal(N.nameLength(accented, 'chars'), 20);
    assert.equal(N.nameLength(accented, 'bytes'), 40);
    assert.equal(N.nameError(accented, 32, 'chars'), '');
    assert.match(N.nameError(accented, 32, 'bytes'), /^At most 32 characters \(accented letters and emoji count as 2.4\)\.$/);
    assert.equal(N.nameLength('🏝️', 'chars'), 1, 'one grapheme (Cadence String.length counts characters)');
    assert.equal(N.nameLength('🏝️', 'bytes'), 7);
    for (const bad of ['<b>Isle', 'Isle>', 'Tab\there', 'Line\nbreak', 'Del\u007f']) {
        assert.equal(N.nameError(bad, 32, 'chars'), 'No < > or control characters.', bad);
        assert.equal(N.nameError(bad, 32, 'bytes'), 'No < > or control characters.', bad);
    }
    assert.equal(N.nameError('x'.repeat(10), 8, 'chars'), 'At most 8 characters.', 'the chain limit is used');
});

// ------------------------------------------------------------------------------------------------ builder component

function fakeChain(over = {}) {
    const calls = [];
    let notify = null;
    return {
        calls,
        login: (addr) => notify(addr ? {addr} : null),
        walletMixin: () => ({
            user: null, wallet: '',
            watchUser(cb) { notify = (u) => { this.user = u; cb(u); }; },
            connect() {}, explorer: (id) => 'x/' + id, short: (a) => a, designation: (n) => 'K313/' + String(n).padStart(4, '0'), dapper: () => false,
        }),
        loadConfig: async () => CFG,
        loadTemplate: async () => ({svg: '<g/>', svgFront: '', svgLength: 4, svgFrontLength: 0}),
        readInventory: async () => ({deeds: [{id: 900000001, asset: 'KitA', templateId: 69, rarity: 'common'}], packs: []}),
        packIds: () => [],
        openPack: async () => {},
        errorText: (e) => 'E: ' + e.message,
        readError: 'cannot read',
        checkScene: async (a) => { calls.push(['check', a.name]); },
        nameRules: (cfg) => ((cfg.pausedFlags || {}).edit ? null : {max: cfg.nameMax, unit: 'bytes', checked: true}),
        signPrompt: 'Approve it',
        terraform: async (a) => { calls.push(['terraform', a]); a.onTx('SIG1'); return 42; },
        ...over,
    };
}

function make(chain) {
    const c = islandsBuilder(chain)();
    const watchers = {};
    c.$watch = (k, f) => { watchers[k] = f; };
    c._fire = (k) => watchers[k] && watchers[k](c[k]);
    c.$nextTick = (f) => f && f();
    c.$refs = {};
    return c;
}
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

async function openDialog(chain) {
    const c = make(chain);
    await c.init();
    chain.login('F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht');
    await tick();
    c.ctaClick();
    await tick();
    assert.equal(c.review, true);
    assert.equal(c.chainCheck, 'ok');
    return c;
}

test('builder: no name = the old path (terraform gets name "", no extra dry run)', async () => {
    const chain = fakeChain();
    const c = await openDialog(chain);
    assert.equal(c.nameOn, true);
    assert.equal(c.nameCount, '0/32');
    assert.equal(c.nameError, '');
    c.understood = true;
    assert.equal(c.canSign, true);
    await c.terraform();
    const [, args] = chain.calls.find((x) => x[0] === 'terraform');
    assert.equal(args.name, '');
    assert.equal(c.step, 'done');
    assert.equal(c.snap.name, '');
});

test('builder: a valid name is trimmed, re-checked with the chain and signed in the terraform; success view keeps it', async () => {
    const chain = fakeChain();
    const c = await openDialog(chain);
    c.islandName = '  Kaax Haven ';
    c._fire('islandName');
    assert.equal(c.nameCount, '10/32');
    assert.equal(c.signName, 'Kaax Haven');
    await tick(500); // debounced dry run with the name (Solana: the simulation includes set_name)
    assert.deepEqual(chain.calls.filter((x) => x[0] === 'check').at(-1), ['check', 'Kaax Haven']);
    c.understood = true;
    await c.terraform();
    const [, args] = chain.calls.find((x) => x[0] === 'terraform');
    assert.equal(args.name, 'Kaax Haven');
    assert.equal(c.islandId, 42);
    assert.equal(c.snap.name, 'Kaax Haven', 'the Congratulations view shows the chosen name');
    c.startOver();
    assert.equal(c.islandName, '', 'the next island starts without a name');
});

test('builder: an invalid name blocks Sign with the reason; clearing it unblocks', async () => {
    const chain = fakeChain();
    const c = await openDialog(chain);
    c.understood = true;
    c.islandName = 'é'.repeat(17); // 17 chars, 34 bytes
    assert.match(c.nameError, /^At most 32 characters/);
    assert.equal(c.nameCount, '34/32');
    assert.equal(c.signName, '', 'never sent to the chain');
    assert.equal(c.canSign, false);
    await c.terraform();
    assert.equal(chain.calls.some((x) => x[0] === 'terraform'), false, 'Sign does nothing');
    c.islandName = '<script>';
    assert.equal(c.nameError, 'No < > or control characters.');
    assert.equal(c.canSign, false);
    c.islandName = '';
    assert.equal(c.canSign, true);
});

test('builder: naming impossible right now (edit paused / name fee) -> field hidden, name never sent', async () => {
    const chain = fakeChain({loadConfig: async () => ({...CFG, pausedFlags: {...CFG.pausedFlags, edit: true}})});
    const c = await openDialog(chain);
    assert.equal(c.nameOn, false);
    c.islandName = 'Typed before';
    assert.equal(c.signName, '');
    assert.equal(c.nameError, '');
    c.understood = true;
    await c.terraform();
    assert.equal(chain.calls.find((x) => x[0] === 'terraform')[1].name, '');
    // an adapter without nameRules (older chain): no field
    const c2 = make(fakeChain({nameRules: undefined}));
    await c2.init();
    assert.equal(c2.nameOn, false);
});

// ------------------------------------------------------------------------------------------------ Solana adapter

test('Solana nameRules: bytes up to config nameMax; hidden while edits (or everything) are paused', () => {
    assert.deepEqual(S.solanaChain.nameRules(CFG), {max: 32, unit: 'bytes', checked: true});
    assert.deepEqual(S.solanaChain.nameRules({...CFG, nameMax: 24}), {max: 24, unit: 'bytes', checked: true});
    assert.equal(S.solanaChain.nameRules({...CFG, pausedFlags: {edit: true}}), null);
    assert.equal(S.solanaChain.nameRules({...CFG, pausedFlags: {all: true}}), null);
});

const keysOf = (tx) => tx.message.staticAccountKeys.map((k) => k.toBase58());
const progIxs = (tx) => { const k = keysOf(tx); return tx.message.compiledInstructions.map((i) => ({program: k[i.programIdIndex], data: Buffer.from(i.data), accounts: i.accountKeyIndexes.map((x) => k[x])})); };
const cuLimitOf = (tx) => { const cb = progIxs(tx).find((i) => i.program === 'ComputeBudget111111111111111111111111111111' && i.data[0] === 2); return cb.data.readUInt32LE(1); };

test('Solana tx: no name = [CU, terraform] exactly as before; a name appends set_name for the new island (one tx, one signer)', () => {
    const owner = Keypair.generate().publicKey.toBase58();
    const kit = Keypair.generate().publicKey.toBase58();
    const bh = Keypair.generate().publicKey.toBase58();
    const base = {cfg: CFG, owner, vouchers: [kit], layers: {sky: 1, base: 2}, tint: null, blockhash: bh};
    const plain = S.buildTerraformTx({...base, name: ''}).tx;
    const old = P.ownerTx({payer: owner, blockhash: bh, cuLimit: P.CU.terraform(1),
        ixs: [P.terraformIx({program: CFG.program, owner, vouchers: [kit], layers: {sky: 1, base: 2}, tint: null, voucherCollection: CFG.voucherCollection})]}).tx;
    assert.equal(Buffer.from(plain.message.serialize()).toString('hex'), Buffer.from(old.message.serialize()).toString('hex'), 'empty name: byte-identical to the old terraform');
    assert.deepEqual(S.buildTerraformTx({...base, name: '   '}).tx.message.serialize(), plain.message.serialize(), 'blank = no name');

    const {tx} = S.buildTerraformTx({...base, name: ' Kaax Haven '});
    const ixs = progIxs(tx);
    assert.deepEqual(ixs.map((i) => i.program), ['ComputeBudget111111111111111111111111111111', CFG.program, CFG.program]);
    const island = P.islandPda(kit, CFG.program).toBase58();
    const want = P.setNameIx({program: CFG.program, owner, island, name: 'Kaax Haven'});
    assert.equal(ixs[2].data.toString('hex'), Buffer.from(want.data).toString('hex'), 'set_name with the trimmed name');
    assert.deepEqual(ixs[2].data.subarray(0, 8), Buffer.from([78, 194, 111, 229, 198, 169, 162, 106]));
    assert.ok(ixs[2].accounts.includes(island), 'names the island the terraform creates (PDA of the first TerraKit)');
    assert.ok(ixs[1].accounts.includes(island));
    assert.equal(cuLimitOf(tx), P.CU.terraform(1) + P.CU.setName);
    assert.equal(cuLimitOf(plain), P.CU.terraform(1));
    assert.equal(tx.message.header.numRequiredSignatures, 1, 'one signature');
    assert.equal(keysOf(tx)[0], owner);
    assert.equal(tx.message.addressTableLookups.length, 0);
});

test('Solana tx: worst case (5 TerraKits fused, every layer, tint, a 32-byte name) fits 1,232 bytes with our priority-fee ix', () => {
    const owner = Keypair.generate().publicKey.toBase58();
    const vouchers = Array.from({length: 5}, () => Keypair.generate().publicKey.toBase58());
    const layers = {sky: 101, base: 102, structure: 103, fub: 104, foreground: 105, fx: 106, display: 107, reserved: 108};
    for (const name of ['x'.repeat(32), 'é'.repeat(16), '🏝'.repeat(8)]) {
        assert.equal(new TextEncoder().encode(name).length, 32);
        const {tx, size} = S.buildTerraformTx({cfg: CFG, owner, vouchers, layers, tint: '#ef2ac1', name, blockhash: Keypair.generate().publicKey.toBase58()});
        assert.equal(cuLimitOf(tx), P.CU.terraform(5) + P.CU.setName);
        // the wallet path (send.mjs ensurePriorityFee) adds a SetComputeUnitPrice ix before signing: that must fit too
        const wire = ensurePriorityFee(tx.serialize(), 1000);
        assert.ok(wire.length > size, 'price ix added');
        assert.ok(wire.length <= P.TX_LIMIT, 'signed size ' + wire.length + ' <= 1232');
        const back = VersionedTransaction.deserialize(wire);
        assert.equal(back.message.compiledInstructions.length, 4);
    }
});

// ------------------------------------------------------------------------------------------------ Flow transaction

test('Flow: the named terraform is its own template; the pinned island-terraform (no-name path) is unchanged', () => {
    const manifest = JSON.parse(fs.readFileSync(new URL('../../resources/passkey/templates.json', import.meta.url), 'utf8')).templates;
    const plain = manifest['island-terraform'];
    assert.equal(plain.sha256, '416b426583bbb8779b75d4d38c78b24a69d0427c121a65ca17ea68a0b7629885', 'no-name template byte-identical');
    const named = manifest['island-terraform-named'];
    assert.ok(named, 'registered in the passkey manifest');
    assert.equal(named.sha256, crypto.createHash('sha256').update(named.cadence, 'utf8').digest('hex'));
    assert.deepEqual(named.argTypes, ['Array(UInt64)', 'Dictionary(String,UInt64)', 'Optional(String)', 'String']);
    assert.match(named.cadence, /let islandId = FlovatarAsteroidIsland\.terraform\(deeds: <-self\.deeds, layers: layers, tint: tint, collection: self\.collection, payment: nil\)/);
    assert.match(named.cadence, /self\.collection\.borrowIslandForEdit\(id: islandId\)/);
    assert.match(named.cadence, /island\.setName\(name, payment: nil\)/);
    assert.match(named.cadence, /auth\(FlovatarAsteroidIsland\.Edit\) &FlovatarAsteroidIsland\.Collection/);
    const pins = fs.readFileSync(new URL('../../config/passkey-templates.php', import.meta.url), 'utf8');
    assert.match(pins, new RegExp("'island-terraform-named' => \\['sha256' => '" + named.sha256 + "'"));
});
