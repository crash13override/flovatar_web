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
    svgOpen: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3025.27 4033.12"', sceneOrder: ['sky', 'base', 'structure', 'foreground', 'fx'],
    layers: {sky: {allowed: all, required: []}, base: {allowed: all, required: all}, structure: {allowed: all, required: ['epic', 'legendary']},
        foreground: {allowed: all, required: []}, fx: {allowed: all, required: []}},
    sharedLayers: ['sky', 'fx'], mutableLayers: ['sky', 'fx'], tintRarities: ['epic', 'legendary'], budget: {common: 120000, epic: 200000, legendary: 300000},
    templates: [
        {id: 1, layer: 'sky', rarity: 'any', enabled: true, name: 'Teal Nebula', usage: 3, metadata: {}},
        {id: 2, layer: 'base', rarity: 'common', enabled: true, name: 'Grey Kaax', usage: 1, metadata: {}, svgLength: 10, svgFrontLength: 0},
        {id: 3, layer: 'base', rarity: 'epic', enabled: true, name: 'Crystal', usage: 0, metadata: {}, svgLength: 10, svgFrontLength: 0},
        {id: 4, layer: 'fx', rarity: 'any', enabled: true, name: 'Fireflies', usage: 0, metadata: {animated: true}},
        {id: 5, layer: 'structure', rarity: 'common', enabled: true, name: 'Hut', usage: 0, metadata: {}},
        {id: 6, layer: 'structure', rarity: 'epic', enabled: true, name: 'Tower', usage: 0, metadata: {}},
        {id: 7, layer: 'foreground', rarity: 'common', enabled: true, name: 'Rocks', usage: 0, metadata: {}},
        {id: 8, layer: 'foreground', rarity: 'epic', enabled: true, name: 'Crystals', usage: 0, metadata: {}},
        {id: 9, layer: 'base', rarity: 'legendary', enabled: true, name: 'Gold', usage: 0, metadata: {}},
        {id: 10, layer: 'structure', rarity: 'legendary', enabled: true, name: 'Palace', usage: 0, metadata: {}},
        {id: 11, layer: 'structure', rarity: 'epic', enabled: true, name: 'FUB-only', usage: 0, metadata: {builder: false}},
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
        readInventory: async (addr) => { calls.push(['inventory', addr]); return {deeds: (over.deeds || [{id: 900000001, asset: 'KitA', templateId: 69, rarity: 'common', name: 'TerraKit'}]).map((d) => ({...d})), packs: over.packs || []}; },
        packIds: (inv) => inv.packs || [],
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

test('v3 design without a wallet: every layer pre-selected, rail coloured by part rarity, island rarity derived, connect CTA', async () => {
    const chain = fakeChain();
    const c = make(chain);
    await c.init();
    assert.deepEqual(c.tabs.map((t) => t.key), ['sky', 'base', 'structure', 'foreground', 'fx'], 'only the layers (no TerraKits tab); no tint on common');
    assert.deepEqual(c.layers, {sky: 1, base: 2, structure: 5, foreground: 7, fx: 4}, 'every layer has a part, optional ones too');
    assert.equal(c.rarity, 'common');
    assert.deepEqual(['sky', 'base', 'structure', 'fx'].map((k) => c.catClass(k)), ['isb-cat-r-any', 'isb-cat-r-common', 'isb-cat-r-common', 'isb-cat-r-any']);
    assert.deepEqual(c.optionsFor('base').map((t) => t.id), [2, 3, 9], 'all rarities offered');
    assert.deepEqual(c.optionsFor('structure').map((t) => t.id), [5, 6, 10], 'post-mint-only parts never offered');
    assert.equal(c.cta.label, 'Connect to terraform');
    c.ctaClick();
    assert.deepEqual(chain.calls.at(-1), ['connect']);
    assert.equal(c.sizeMeter, false);
    assert.doesNotMatch(JSON.stringify(c.cta) + c.burnText, /\bKB\b|bytes/i);
    assert.equal(c.burnText, 'Burns 1 common TerraKit \u2022 ');
});

test('v3 picking a part of another rarity moves the whole island: other rarity-bound parts switch, shared parts stay', async () => {
    const c = make(fakeChain());
    await c.init();
    c.pick('base', 3);
    assert.equal(c.rarity, 'epic');
    assert.deepEqual(c.layers, {sky: 1, base: 3, structure: 6, foreground: 8, fx: 4});
    assert.match(c.notice, /now epic: Structure and Foreground switched to epic parts too\. An island\u2019s parts share its rarity\./);
    assert.deepEqual(c.problems, []);
    assert.equal(c.catClass('base'), 'isb-cat-r-epic');
    assert.ok(c.tabs.some((t) => t.key === 'tint'), 'epic takes a tint');
    c.setTint('#EF2AC1');
    assert.equal(c.tintValue, '#ef2ac1');
    // a legendary structure: legendary island; base follows; foreground has no legendary art -> left empty (optional)
    c.pick('structure', 10);
    assert.equal(c.rarity, 'legendary');
    assert.deepEqual(c.layers, {sky: 1, base: 9, structure: 10, fx: 4});
    assert.equal(c.catClass('foreground'), 'isb-cat-r-none');
    assert.deepEqual(c.problems, []);
    // back to common through a common part: tint dropped (common takes none)
    c.pick('base', 2);
    assert.equal(c.rarity, 'common');
    assert.equal(c.tintValue, null);
    assert.deepEqual(c.layers, {sky: 1, base: 2, structure: 5, fx: 4});
    // optional layer can be emptied, required can't; shared parts never change the rarity
    c.pick('structure', null);
    assert.equal(c.layers.structure, undefined);
    c.pick('base', null);
    assert.equal(c.layers.base, 2);
    c.pick('fx', 4);
    assert.equal(c.rarity, 'common');
    // a hand-made mixed scene (old link) is flagged, never signable
    c.layers = {sky: 1, base: 2, structure: 6};
    assert.equal(c.mixed, true);
    assert.equal(c.cta.disabled, true);
    assert.match(c.cta.hint, /different rarities/);
});

test('v3 permalink: the rarity comes from the base; mismatched parts are aligned to it', async () => {
    window.location.hash = '#r=common&base=3&structure=5&sky=1';
    const c = make(fakeChain());
    await c.init();
    window.location.hash = '';
    assert.equal(c.rarity, 'epic');
    assert.deepEqual(c.layers, {sky: 1, base: 3, structure: 6});
});

test('v3 mint: the review dialog picks WHICH TerraKit to burn (1 of the island rarity or fuse 5 below) -> dry run -> terraform', async () => {
    const deeds = [
        {id: 11, asset: 'E1', templateId: 70, rarity: 'epic'}, {id: 12, asset: 'E2', templateId: 70, rarity: 'epic'},
        ...[21, 22, 23, 24, 25, 26].map((id) => ({id, asset: 'C' + id, templateId: 69, rarity: 'common'})),
    ];
    const chain = fakeChain({deeds});
    const c = make(chain);
    await c.init();
    chain.login('F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht');
    await tick();
    assert.equal(c.status, 'ready');
    c.pick('base', 3);
    assert.equal(c.cta.label, 'Terraform island');
    assert.equal(c.burnReady, true);
    assert.equal(c.burnText, 'Burns 1 epic TerraKit \u2022 or fuse 5 common \u2022 ');
    c.ctaClick();
    assert.equal(c.review, true);
    assert.deepEqual(c.pay.single.map((d) => d.id), [11, 12]);
    assert.equal(c.pay.canFuse, true);
    assert.deepEqual(c.selected, [11], 'first epic TerraKit pre-picked');
    await tick();
    assert.equal(c.chainCheck, 'ok');
    c.paySingle(c.inv.deeds[1]);
    assert.deepEqual(c.selected, [12]);
    assert.equal(c.understood, false, 'a new burn choice needs the confirmation again');
    c.payFuse();
    assert.equal(c.mode, 'fuse');
    assert.deepEqual(c.selected, [21, 22, 23, 24, 25]);
    assert.equal(c.deedsReady, true);
    c.toggleDeed(c.inv.deeds.find((d) => d.id === 21));
    assert.equal(c.deedsReady, false);
    c.toggleDeed(c.inv.deeds.find((d) => d.id === 26));
    assert.equal(c.deedsReady, true);
    c.toggleDeed(c.inv.deeds[0]); // an epic kit isn't part of the fuse pool
    assert.deepEqual(c.selected, [22, 23, 24, 25, 26]);
    await tick();
    const check = chain.calls.filter((x) => x[0] === 'check').at(-1)[1];
    assert.equal(check.rarity, 'epic');
    assert.deepEqual(check.deeds.map((d) => d.asset), ['C22', 'C23', 'C24', 'C25', 'C26'], 'the dry run gets the inventory objects to burn');
    assert.equal(c.canSign, false, 'needs the burn confirmation');
    c.understood = true;
    assert.equal(c.canSign, true);
    await c.terraform();
    const t = chain.calls.find((x) => x[0] === 'terraform')[1];
    assert.deepEqual(t.ids, [22, 23, 24, 25, 26]);
    assert.equal(t.layers.base, 3);
    assert.equal(c.step, 'done');
    assert.equal(c.islandId, 42);
    assert.equal(c.txId, 'SIG1');
    assert.equal(c.designation(c.islandId), 'K313/0042');
    // the burned TerraKits leave the inventory at once, also when the next chain read is still the old one
    assert.deepEqual(c.inv.deeds.map((d) => d.id), [11, 12, 21]);
    await tick();
    assert.deepEqual(c.inv.deeds.map((d) => d.id), [11, 12, 21]);
});

test('v3 mint without a matching TerraKit: the dialog says what is needed and offers the rarities the wallet can pay', async () => {
    const chain = fakeChain({packs: [31000047]});
    const c = make(chain);
    await c.init();
    chain.login('Addr1');
    await tick();
    c.pick('base', 9); // legendary
    assert.equal(c.canPay, false);
    assert.equal(c.cta.label, 'Terraform island');
    assert.equal(c.cta.hint, '', 'no standing tooltip over the preview: the dialog explains');
    assert.equal(c.needText, '1 legendary TerraKit, or 5 epic TerraKits to fuse');
    c.ctaClick();
    assert.equal(c.review, true);
    assert.deepEqual(c.selected, []);
    assert.equal(c.payHint, 'A legendary island needs 1 legendary TerraKit, or 5 epic TerraKits to fuse. This wallet has 1 common.');
    assert.deepEqual(c.payableRarities, ['common']);
    assert.deepEqual(c.packs, [31000047], 'unopened packs are offered in the dialog');
    assert.equal(c.canSign, false);
    c.designAs('common');
    assert.equal(c.review, false);
    assert.equal(c.rarity, 'common');
    c.ctaClick();
    assert.deepEqual(c.selected, [900000001]);
    // a common island can't be fused (no tier below)
    assert.equal(c.pay.lower, null);
});

test('a refused terraform goes back to the review with the adapter text; blocked() disables the CTA', async () => {
    const chain = fakeChain({terraform: async () => { throw new Error('User rejected the request.'); }, blocked: (cfg) => (cfg.paused ? 'paused' : '')});
    const c = make(chain);
    await c.init();
    chain.login('Addr1');
    await tick();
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
