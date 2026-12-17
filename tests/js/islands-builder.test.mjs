// node --test tests/js/islands-builder.test.mjs — the Islands builder v2 component (resources/js/islands/builder.mjs),
// chain-neutral: Flow's /islands/build and the Solana host's /builder/asteroid run the same component with their own
// adapter. Drives it with a fake adapter (wallet → TerraKits → review dry run → terraform → island id) and checks the
// Solana adapter (resources/js/sol-asteroid/chain.mjs): inventory mapping, the terraform transaction, error texts.
import test from 'node:test';
import assert from 'node:assert/strict';
import {PublicKey, VersionedTransaction} from '@solana/web3.js';

// browser globals the component touches (permalink hash, modal class, focus)
globalThis.window = globalThis.window || {location: {hash: '', pathname: '/builder/asteroid', search: ''}};
globalThis.history = globalThis.history || {replaceState() {}};
globalThis.document = globalThis.document || {documentElement: {classList: {add() {}, remove() {}}}, activeElement: null, contains: () => false};

const {islandsBuilder} = await import('../../resources/js/islands/builder.mjs');
const S = await import('../../resources/js/sol-asteroid/chain.mjs');
const P = await import('../../resources/js/sol-islands/program.mjs');

const all = ['common', 'epic', 'legendary'];
const CFG = {
    program: 'FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6', cluster: 'devnet', designationPrefix: 'K313/',
    voucherCollection: new PublicKey(Buffer.alloc(32, 7)).toBase58(),
    svgOpen: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3025.27 4033.12"', sceneOrder: ['sky', 'base', 'fx'],
    layers: {sky: {allowed: all, required: []}, base: {allowed: all, required: all}, fx: {allowed: all, required: []}},
    sharedLayers: ['sky', 'fx'], mutableLayers: ['sky', 'fx'], tintRarities: ['epic', 'legendary'], budget: {common: 120000, epic: 200000, legendary: 300000},
    templates: [
        {id: 1, layer: 'sky', rarity: 'any', enabled: true, name: 'Teal Nebula', usage: 3, metadata: {}},
        {id: 2, layer: 'base', rarity: 'common', enabled: true, name: 'Grey Kaax', usage: 1, metadata: {}, svgLength: 10, svgFrontLength: 0},
        {id: 3, layer: 'base', rarity: 'epic', enabled: true, name: 'Crystal', usage: 0, metadata: {}, svgLength: 10, svgFrontLength: 0},
        {id: 4, layer: 'fx', rarity: 'any', enabled: true, name: 'Fireflies', usage: 0, metadata: {animated: true}},
    ],
};
const ART = {svg: '<g/>', svgFront: '', svgLength: 4, svgFrontLength: 0};

function fakeChain(over = {}) {
    const calls = [];
    let notify = null;
    const chain = {
        calls,
        login: (addr) => notify(addr ? {addr} : null),
        walletMixin: () => ({
            user: null, wallet: '',
            watchUser(cb) { notify = (u) => { this.user = u; cb(u); }; },
            connect() { calls.push(['connect']); },
            explorer: (id) => 'https://explorer.test/tx/' + id, short: (a) => a, designation: (n) => 'K313/' + String(n).padStart(4, '0'), dapper: () => false,
        }),
        loadConfig: async () => CFG,
        loadTemplate: async () => ART,
        sizeMeter: false,
        readInventory: async (addr) => { calls.push(['inventory', addr]); return {deeds: [{id: 900000001, asset: 'KitA', templateId: 69, rarity: 'common', name: 'TerraKit'}], packs: []}; },
        packIds: () => [],
        openPack: async () => {},
        errorText: (e) => 'E: ' + e.message,
        readError: 'cannot read',
        checkScene: async (a) => { calls.push(['check', a]); },
        signPrompt: 'Approve it',
        terraform: async (a) => { calls.push(['terraform', a]); a.onTx('SIG1'); a.onStatus('waiting'); return 42; },
        ...over,
    };
    return chain;
}

function make(chain) {
    const c = islandsBuilder(chain)();
    c.$watch = () => {};
    c.$nextTick = (f) => f && f();
    c.$refs = {};
    return c;
}

const tick = () => new Promise((r) => setTimeout(r, 0));

test('design without a wallet: preview rarity, default scene, connect CTA, no size figures', async () => {
    const chain = fakeChain();
    const c = make(chain);
    await c.init();
    assert.equal(c.rarity, 'common');
    assert.equal(c.layers.base, 2, 'required base filled with the common option');
    assert.equal(c.cta.label, 'Connect to terraform');
    c.ctaClick();
    assert.deepEqual(chain.calls.at(-1), ['connect']);
    c.setPreviewRarity('epic');
    assert.equal(c.rarity, 'epic');
    assert.equal(c.sizeMeter, false);
    assert.doesNotMatch(JSON.stringify(c.cta) + c.burnText + c.selectionHint, /\bKB\b|bytes/i);
});

test('wallet → TerraKit → review dry run → terraform → island id (Solana-shaped deeds)', async () => {
    const chain = fakeChain();
    const c = make(chain);
    await c.init();
    chain.login('F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht');
    await tick();
    assert.equal(c.status, 'ready');
    assert.equal(c.deedCount, 1);
    assert.equal(c.cta.label, 'Pick your TerraKit');
    c.toggleDeed(c.inv.deeds[0]);
    assert.equal(c.burnText, 'You will burn a common TerraKit \u2022 ');
    assert.equal(c.cta.label, 'Terraform island');
    c.ctaClick();
    assert.equal(c.review, true);
    await tick();
    const check = chain.calls.find((x) => x[0] === 'check')[1];
    assert.equal(check.deeds[0].asset, 'KitA', 'the dry run gets the inventory objects (asset to burn)');
    assert.equal(check.rarity, 'common');
    assert.equal(c.chainCheck, 'ok');
    assert.equal(c.canSign, false, 'needs the burn confirmation');
    c.understood = true;
    await c.terraform();
    const t = chain.calls.find((x) => x[0] === 'terraform')[1];
    assert.deepEqual(t.ids, [900000001]);
    assert.equal(t.deeds[0].asset, 'KitA');
    assert.equal(t.layers.base, 2);
    assert.equal(c.step, 'done');
    assert.equal(c.islandId, 42);
    assert.equal(c.txId, 'SIG1');
    assert.equal(c.designation(c.islandId), 'K313/0042');
});

test('a refused terraform goes back to the review with the adapter text; blocked() disables the CTA', async () => {
    const chain = fakeChain({terraform: async () => { throw new Error('User rejected the request.'); }, blocked: (cfg) => (cfg.paused ? 'paused' : '')});
    const c = make(chain);
    await c.init();
    chain.login('Addr1');
    await tick();
    c.toggleDeed(c.inv.deeds[0]);
    c.openReview();
    await tick();
    c.understood = true;
    await c.terraform();
    assert.equal(c.step, 'review');
    assert.equal(c.txError, 'E: User rejected the request.');
    CFG.paused = 1;
    assert.deepEqual([c.cta.label, c.cta.disabled, c.cta.hint], ['Terraform', true, 'paused']);
    delete CFG.paused;
});

test('Solana adapter: error texts never show sizes, cancel is plain', () => {
    assert.equal(S.errorText(new Error('User rejected the request.')), 'You cancelled the transaction in your wallet.');
    assert.equal(S.errorText(new Error('custom program error: 0x1783')), 'This combination can\u2019t be terraformed. Try a different part.');
    assert.doesNotMatch(S.errorText(new Error('scene exceeds the size budget: 130,000 bytes')), /\d|bytes/);
    assert.equal(S.solanaChain.sizeMeter, false);
    assert.equal(S.solanaChain.blocked({pausedFlags: {terraform: true}}), 'Terraforming is paused on Solana right now. Try again later.');
    assert.equal(S.solanaChain.blocked({pausedFlags: {}}), '');
});

test('Solana adapter: inventory = islands-program TerraKits (deed id = TerraKit number, asset kept for the burn)', async () => {
    const realFetch = globalThis.fetch;
    globalThis.fetch = async (url) => ({ok: true, status: 200, json: async () => (String(url).includes('/wallet/')
        ? {address: 'Owner1', balance: 5, terrakits: [{asset: 'KitAsset1', flowId: '900000003', rarity: 'epic', templateId: 70, test: true, name: 'TerraKit'}, {asset: 'KitAsset2', flowId: '', rarity: 'common', templateId: 69}]}
        : {})});
    try {
        const inv = await S.solanaChain.readInventory('Owner1');
        assert.deepEqual(inv.deeds.map((d) => [d.id, d.asset, d.rarity, d.templateId]), [[900000003, 'KitAsset1', 'epic', 70], ['KitAsset2', 'KitAsset2', 'common', 69]]);
        assert.deepEqual(inv.packs, [], 'no pack pages served → no packs');
        assert.deepEqual(S.solanaChain.packIds({packs: [{flow_id: '31000047'}, {flow_id: '5'}]}), [5, 31000047]);
    } finally {
        globalThis.fetch = realFetch;
    }
});

test('Solana adapter: the terraform transaction is the program client\u2019s (plain v0, burns the picked assets)', async () => {
    const owner = new PublicKey(Buffer.alloc(32, 9)).toBase58();
    const kit = new PublicKey(Buffer.alloc(32, 3)).toBase58();
    const realFetch = globalThis.fetch;
    globalThis.fetch = async (url, init) => ({ok: true, status: 200, json: async () => (String(url).endsWith('/config') ? CFG
        : {result: {value: {blockhash: 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi'}}})});
    try {
        const {tx, vouchers} = await S.terraformTx({owner, deeds: [{asset: kit}], layers: {sky: 1, base: 2}, tint: null});
        assert.ok(tx instanceof VersionedTransaction);
        assert.equal(tx.message.version, 0);
        assert.equal(tx.message.addressTableLookups.length, 0);
        assert.deepEqual(vouchers, [kit]);
        const want = P.terraformIx({program: CFG.program, owner, vouchers: [kit], layers: {sky: 1, base: 2}, tint: null, voucherCollection: CFG.voucherCollection});
        const keys = tx.message.staticAccountKeys.map((k) => k.toBase58());
        const ix = tx.message.compiledInstructions.find((i) => keys[i.programIdIndex] === CFG.program);
        assert.equal(Buffer.from(ix.data).toString('hex'), Buffer.from(want.data).toString('hex'));
        assert.equal(keys[0], owner, 'the holder pays');
    } finally {
        globalThis.fetch = realFetch;
    }
});
