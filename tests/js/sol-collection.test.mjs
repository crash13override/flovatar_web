// Collection page of the Solana host (resources/js/sol-collection): API data → the Flow collection component's shapes,
// ĐUST amounts, the drip claim plan + its transaction, and the collectionData mixin (owner vs visitor, claim states).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as A from '../../resources/js/sol-collection/adapter.mjs';
import {collectionMixin, dripIxs} from '../../resources/js/sol-collection/index.js';
import {buildTx} from '../../resources/js/sol-site/tx.mjs';
import {ensurePriorityFee, priorityFeeOf, TX_MAX_BYTES} from '../../resources/js/sol-wallet/send.mjs';
import {CAT} from '../../resources/js/sol-builders/tx.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const fx = JSON.parse(fs.readFileSync(path.join(here, '../Fixtures/sol-collection-devnet.json'), 'utf8'));
const QA = fx.owner;
const OTHER = 'A4K8xriGFToMLSkBq2kYsEriEQX2THzgCzF3SuJYD8Dy';
const BUILDERS = 'M321R6gKLpsyz8Y4YouG4yTSqboYirVH93dwxdcaAja';
const MINT = 'AzTdtcbooaRB7XEQ2HvBQozMo8WRQz6og9H8Ugrtrn9Q';
const BLOCKHASH = 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi';

/** The API answer for the fixture wallet (App\Chain\Solana\CollectionData shape; cards keep what the page reads). */
function apiData() {
    const items = {};
    for (const a of fx.assets) {
        const seg = {flovatar: 'flovatars', flobot: 'flobots', flobit: 'components', collectible: 'collectibles'}[a.kind];
        items[a.kind] = items[a.kind] || [];
        items[a.kind].push({kind: a.kind, address: a.address, flow_id: a.flow_id, program: a.program, name: a.name, template_id: a.template_id,
            attributes: a.attributes, image: a.kind === 'flobit' ? '/api/image/template/' + a.template_id : '/sol/image/' + a.kind + '/' + a.flow_id + '.svg',
            url: seg ? '/' + seg + '/' + a.flow_id : '/market/item/' + a.address, category: a.kind === 'flobit' ? (a.template_id === 1 ? CAT.spark : 9) : undefined});
    }
    return {address: QA, count: fx.assets.length, items, islands: [{id: 2, serial: 2, designation: 'K313/0002', rarity: 'epic', residents: 0, capacity: 25, url: '/islands/2', image: '/islands/2/scene.svg', name: 'Kaax timing'}],
        funs: [{asset: 'AsEgvRnKMvyaU1JosHe1rgenKZDg86ukBDPHquPZD7R5', fub: 'HfijTBkvpkcjsH2Ax2LUwS1QpwV3bMKMamTLxCXEwK7f', fubId: 1, fubName: 'Orbit Critters', serial: 1, name: 'Orbit Critters #1', url: '/fub/1/fun/1', image: null}],
        listed: [{kind: 'flobit', address: 'L1', flow_id: '72110', template_id: 296, attributes: {}, image: '/api/image/template/296', url: '/market/item/L1', price: 0.5, currency: 'SOL'}],
        drip: {claim: true, program: BUILDERS, claimable_e8: 0, per_day_e8: 0, flovatars: {}}, errors: []};
}
const TEMPLATES = [
    {flow_id: 296, name: 'Rock Hat', category: 'hat', rarity: 'common', max_mintable: 250},
    {flow_id: 69, name: 'Asteroid', category: 'land', rarity: 'common', max_mintable: 1000},
    {flow_id: 75, name: 'Booster', category: 'boost', rarity: 'rare', max_mintable: 0},
];

test('API data → the Flow component shapes (every kind, ids as strings, both instances)', () => {
    const s = A.toFlowShapes(apiData(), TEMPLATES);
    assert.equal(s.flovatars.length, 8);
    const f24 = s.flovatars.find((f) => f.id === '24');
    assert.deepEqual(f24.metadata, {mint: '24', name: '', rareCount: 1, epicCount: 1, legendaryCount: 1, combination: 'B18H22FxE23N30M15C68'});
    assert.equal(f24.program, BUILDERS);
    assert.equal(f24.url, '/flovatars/24');
    assert.equal(f24.image, '/sol/image/flovatar/24.svg');
    assert.equal(s.flobots.length, 3);
    assert.deepEqual(s.flobots.find((b) => b.id === '1').metadata, {mint: '1', rarity: 'common', components: {body: '300', head: '301', arms: '303', legs: '304', face: '305'}});
    const likee = s.collectibles.find((c) => c.id === '5');
    assert.deepEqual(likee.layers, {2: '1', 3: '2', 4: '3', 5: '5', 6: '8'});
    assert.equal(s.components.length, 21);
    const big = s.components.find((c) => c.id === '4611686018427388929');
    assert.equal(big.templateId, 272);
    assert.equal(big.url, '/components/4611686018427388929');
    const hat = s.components.find((c) => c.id === '72005');
    assert.deepEqual([hat.name, hat.category, hat.rarity], ['Rock Hat', 'hat', 'common']);
    // category by the catmap number when the template list lacks it (Sparks land in the Sparks & Boosters tab)
    assert.equal(s.components.find((c) => c.id === '31000041').category, 'spark');
    assert.deepEqual(s.packs, ['31000050']);
    assert.equal(s.packInfo['31000050'].type, 'deluxe');
    assert.equal(s.islands[0].designation, 'K313/0002');
    assert.equal(s.funs[0].url, '/fub/1/fun/1');
    // listed Flobit = a Flow sale object {id, price, metadata}
    assert.deepEqual([s.componentSales[0].price, s.componentSales[0].currency, s.componentSales[0].metadata.templateId], [0.5, 'SOL', 296]);
});

test('TerraKits and boosts follow the Flow template categories; names and pack types', () => {
    const tpl = A.templateIndex(TEMPLATES);
    assert.equal(A.toComponent({flow_id: '910000007', template_id: 69, attributes: {}}, tpl).category, 'land');
    assert.equal(A.toComponent({flow_id: '9', template_id: 75, attributes: {}}, tpl).rarity, 'rare');
    assert.ok(A.TERRAKIT_CATEGORIES.includes('land'));
    assert.equal(A.itemName({name: 'Flovatar #6722 · Luca Builder Test', attributes: {}}), 'Luca Builder Test');
    assert.equal(A.itemName({name: 'Flovatar #1', attributes: {}}), '');
    assert.equal(A.packType({name: 'Genesis Standard Pack #1', attributes: {}}), 'standard');
    assert.equal(A.packType({name: 'TerraKit Pack', attributes: {}}), 'terrakit');
    assert.equal(A.packType({name: 'x', attributes: {type: 'dust-flobit'}}), 'dustpack');
});

test('Solana Flobit categories: catmap code first, then the server meta (art source); never the page list of another id space', () => {
    // Pauly's wallet (23 Dec): the builders instance holds MAINNET template ids, the page list is this site's TESTNET DB
    const SITE = A.templateIndex([
        {flow_id: 458, name: 'Double Overtime', category: 'eyeglasses', rarity: 'epic', max_mintable: 100},
        {flow_id: 73, name: 'FUB', category: 'fub', rarity: 'epic', max_mintable: 1000},
        {flow_id: 75, name: 'Flobot Kit', category: 'flobotkit', rarity: 'common', max_mintable: 1000},
        {flow_id: 12, name: 'Testnet Thing', category: 'clothing', rarity: 'common', max_mintable: 50},
    ]);
    const meta = (name, category, rarity, max) => ({name, category, rarity, max_mintable: max});
    const card = (id, tid, cat, template, extra = {}) => ({flow_id: id, template_id: tid, category: cat, template, attributes: {}, image: 'https://flovatar.com/api/image/template/' + tid, ...extra});
    const cases = [
        [card('101', 458, 12, meta('Spark', 'spark', 'common', 0)), 'spark', 'Spark'],
        [card('102', 73, 13, meta('Epic', 'boost', 'epic', 0), {rarity: 'epic'}), 'boost', 'Epic'],
        [card('103', 75, 13, meta('Rare', 'boost', 'rare', 0), {rarity: 'rare'}), 'boost', 'Rare'],
        [card('104', 586, 14, meta('Flobot Kit', 'flobotkit', 'common', 0)), 'flobotkit', 'Flobot Kit'],
        [card('105', 589, 15, meta('FUB', 'fub', 'common', 0)), 'fub', 'FUB'],
        [card('106', 592, 16, meta('Asteroid', 'land', 'common', 0)), 'land', 'Asteroid'],
        [card('107', 12, 9, meta('Cowboy Hat', 'hat', 'rare', 250)), 'hat', 'Cowboy Hat'], // a normal hat
    ];
    const tabOf = (x) => (['spark', 'boost'].includes(x.category) ? 'spark' : (A.TERRAKIT_CATEGORIES.includes(x.category) ? 'terrakit' : 'flobit'));
    for (const [c, category, name] of cases) {
        const x = A.toComponent(c, SITE);
        assert.deepEqual([x.category, x.name], [category, name], c.flow_id);
    }
    const all = cases.map(([c]) => A.toComponent(c, SITE));
    assert.deepEqual(all.filter((x) => tabOf(x) === 'terrakit').map((x) => x.id), ['104', '105', '106']);
    assert.deepEqual(all.filter((x) => tabOf(x) === 'spark').map((x) => x.id), ['101', '102', '103']);
    assert.deepEqual(all.filter((x) => tabOf(x) === 'flobit').map((x) => x.id), ['107']);
    assert.deepEqual([all[1].rarity, all[6].rarity, all[6].maxMintable], ['epic', 'rare', 250]);
    // catmap code wins over a disagreeing meta; no catmap (RPC down) → the meta; meta key null = unknown there: never the
    // page list of the same id (it is another template), the catmap still sorts the tab
    assert.equal(A.toComponent(card('108', 458, 12, meta('X', 'hat', 'common', 1)), SITE).category, 'spark');
    assert.deepEqual(((x) => [x.category, x.name])(A.toComponent(card('109', 73, undefined, meta('Epic', 'boost', 'epic', 0)), SITE)), ['boost', 'Epic']);
    const unknown = A.toComponent(card('110', 458, 12, null), SITE);
    assert.deepEqual([unknown.category, unknown.name, unknown.rarity, unknown.maxMintable], ['spark', 'Flobit #110', 'common', undefined]);
    assert.equal(A.toComponent(card('111', 12, undefined, null), SITE).category, 'flobit');
    // no meta key at all = this site's DB is the instance's table (testnet-native instance): the page list as before
    const local = A.toComponent({flow_id: '112', template_id: 12, attributes: {}}, SITE);
    assert.deepEqual([local.category, local.name, local.maxMintable], ['clothing', 'Testnet Thing', 50]);
    // a listed Flobit keeps the same fields in its Flow sale object
    const s = A.toFlowShapes({items: {}, listed: [{...card('113', 589, 15, meta('FUB', 'fub', 'epic', 0)), kind: 'flobit', price: 1}]}, []);
    assert.deepEqual([s.componentSales[0].metadata.category, s.componentSales[0].metadata.name], ['fub', 'FUB']);
});

test('catmap names = sol-builders CAT (both ways) and cover every Flow Flobit tab category', async () => {
    const {CAT_NAME} = await import('../../resources/js/sol-builders/tx.mjs');
    assert.deepEqual(A.CAT_NAME, Object.fromEntries(Object.entries(CAT_NAME).map(([k, v]) => [Number(k), v])));
    for (const c of ['spark', 'boost', ...A.TERRAKIT_CATEGORIES]) { assert.ok(Object.values(A.CAT_NAME).includes(c), c); }
    assert.deepEqual([CAT.fub, CAT.land], [15, 16]); // flovatar-solana templates/build_catmap.py CATEGORY_CODES
});

test('ĐUST amounts: exact base units, no BigInt power', () => {
    assert.equal(A.dustNumber('2676123689934'), 26761.23689934);
    assert.equal(A.dustNumber(0), 0);
    assert.equal(A.dustNumber(null), 0);
    assert.equal(A.dustNumber('100000000'), 1);
    const src = fs.readFileSync(path.join(here, '../../resources/js/sol-collection/adapter.mjs'), 'utf8')
        + fs.readFileSync(path.join(here, '../../resources/js/sol-collection/index.js'), 'utf8');
    assert.ok(!/\d+n\s*\*\*|\*\*\s*\d+n/.test(src), 'no ** on BigInt (Babel → Math.pow)');
});

test('drip plan: claimable Flovatars only, largest first, batches of DRIP_PER_TX', () => {
    const fl = {};
    for (let i = 1; i <= 8; i++) { fl[String(100 + i)] = {known: true, days: i, amount_e8: String(i * 1000)}; }
    fl['200'] = {known: true, days: 0, amount_e8: 0, next: 1797000000};
    fl['201'] = {known: false, days: 0, amount_e8: 0};
    const plan = A.dripPlan({flovatars: fl});
    assert.equal(plan.length, 2);
    assert.deepEqual(plan[0].ids, ['108', '107', '106', '105', '104', '103']);
    assert.equal(plan[0].amount_e8, String((8 + 7 + 6 + 5 + 4 + 3) * 1000));
    assert.deepEqual(plan[1].ids, ['102', '101']);
    assert.deepEqual(A.dripPlan({flovatars: {}}), []);
    assert.equal(A.nextDrip({flovatars: {a: {known: true, days: 0, next: 5}, b: {known: true, days: 0, next: 3}}}), 3);
    assert.equal(A.dripUnits(1), 210000);
    assert.equal(A.dripUnits(6), 1060000);
    assert.equal(A.dripUnits(20), 1400000);
});

test('one claim transaction holds DRIP_PER_TX Flovatars (with our CU price) under 1,232 bytes', () => {
    const ids = ['24', '25', '26', '27', '2501', '5002'].slice(0, A.DRIP_PER_TX); // ids across 3 drip-start chunks
    const ixs = dripIxs({program: BUILDERS, owner: QA, ids, dustMint: MINT});
    assert.equal(ixs.length, 1 + ids.length);
    assert.equal(ixs[1].programId.toBase58(), BUILDERS);
    assert.equal(ixs[0].programId.toBase58(), 'ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL');
    const tx = buildTx({payer: QA, blockhash: BLOCKHASH, instructions: ixs, units: A.dripUnits(ids.length)});
    const withFee = ensurePriorityFee(tx.serialize());
    assert.ok(priorityFeeOf(withFee) > 0, 'send.mjs adds our compute-unit price');
    assert.ok(withFee.length <= TX_MAX_BYTES, 'size ' + withFee.length);
    assert.equal(tx.message.addressTableLookups.length, 0);
});

test('claim errors read as sentences', () => {
    assert.match(A.claimError(new Error('User rejected the request')), /cancelled/);
    assert.match(A.claimError(new Error('custom program error: 0x17c3')), /cap/);
    assert.match(A.claimError(new Error('NothingToClaim')), /Nothing to claim/);
});

// ------------------------------------------------------------------------------------------------ mixin

function setup({claim = true, me = QA} = {}) {
    const events = [];
    globalThis.window = {
        SOL_SITE: {collection: {address: QA, api: '/sol/api/collection/' + QA, claim, dripProgram: claim ? BUILDERS : null, dust: [], send: null}},
        FlovatarWallet: {address: me},
        addEventListener() {},
        dispatchEvent(e) { events.push(e.type); },
        formatPrice: (v) => Number(v).toFixed(2),
    };
    globalThis.CustomEvent = class { constructor(type, o) { this.type = type; this.detail = o && o.detail; } };
    const base = {address: QA, init() {}, airdropFlobits() { return 7; }, isCollectionOwner() { return false; },
        componentsStackedTerraKit() { return [{templateId: '589', count: 3, name: 'FUB'}]; }, componentsStackedFlobit() { return [{templateId: '12', count: 2}]; }};
    const c = collectionMixin(base);
    c.init();
    return {c, events};
}

test('mixin: owner vs another wallet, Flow-only parts off', () => {
    let {c} = setup({me: QA});
    assert.equal(c.isCollectionOwner(), true);
    assert.equal(c.isDapperWallet(), false);
    assert.equal(c.hasChildAccounts(), false);
    assert.equal(c.airdropFlobits(), 0, 'no Flow Inbox airdrops on Solana');
    assert.equal(c.isComponentUpgradableFlobit({}), false);
    ({c} = setup({me: OTHER}));
    assert.equal(c.isCollectionOwner(), false);
    ({c} = setup({me: null}));
    assert.equal(c.isCollectionOwner(), false);
    assert.equal(c.loggedIn(), false);
});

test('mixin: ĐUST box values and the claim states', async () => {
    let {c, events} = setup();
    c.solDust = [{mint: MINT, primary: true, amount: '4989400000000', decimals: 8}];
    c.solDrip = {claim: true, claimable_e8: 2676123689934, per_day_e8: 2142613042, flovatars: {24: {known: true, days: 0, amount_e8: 0, next: 1797000000}}};
    assert.equal(c.dustBalance(), 49894);
    assert.equal(c.totalDust(), 26761.23689934);
    assert.equal(c.dailyDust(), 21.42613042);
    assert.match(c.solClaimText(), /next ĐUST can be claimed from/);
    await c.claimAllDustWithIds(); // nothing claimable: no wallet request, a sentence
    assert.match(c.solClaim.text, /next ĐUST|Nothing to claim/);
    assert.deepEqual(events, []);
    ({c, events} = setup({claim: false}));
    c.solDrip = {flovatars: {24: {known: true, days: 3, amount_e8: 5}}};
    assert.match(c.solClaimText(), /once the builders program is live/);
    await c.claimAllDustWithIds();
    assert.deepEqual(events, [], 'claims off: nothing sent');
    // a visitor never gets a claim hint
    ({c} = setup({me: OTHER}));
    c.solDrip = {flovatars: {24: {known: true, days: 0, next: 1797000000}}};
    assert.equal(c.solClaimText(), '');
});

test('mixin: Flobit mint label and pack type', () => {
    const {c} = setup();
    c.getMaxMintable = () => 250;
    assert.equal(c.getComponentMint({id: '72005', mint: null, templateId: 296}), '#72005');
    assert.equal(c.getComponentMint({id: '1', mint: '7', templateId: 296}), '# 7 / 250');
    assert.equal(c.getComponentMint({id: '2', mint: '7', templateId: 296, maxMintable: 1000}), '# 7 / 1000', 'the card meta (art source) first');
    c.solPackInfo = {31000050: {type: 'deluxe'}};
    assert.equal(c.packType('31000050'), 'deluxe');
    assert.equal(c.packType('1'), 'standard');
});

test('stack + Sparks/booster tile art = the cards\' own art (art source), never this host\'s template ids', () => {
    const {c} = setup();
    window.SOL_SITE.artHost = 'https://flovatar.com';
    c.components = [{id: '1', templateId: 589, image: 'https://flovatar.com/api/image/template/589'},
        {id: '2', price: 1, metadata: {templateId: 75, image: 'https://flovatar.com/api/image/template/75'}}];
    c.boostTpl = {rare: 75};
    assert.equal(c.componentsStackedTerraKit()[0].image, 'https://flovatar.com/api/image/template/589');
    assert.equal(c.componentsStackedTerraKit()[0].name, 'FUB');
    assert.equal(c.componentsStackedFlobit()[0].image, 'https://flovatar.com/api/image/template/12', 'no card of it: the art host');
    assert.equal(c.tplImg('rare', 75), 'https://flovatar.com/api/image/template/75');
    assert.equal(c.tplImg('spark', 458), 'https://flovatar.com/api/image/template/458');
    assert.equal(A.templateImage([], 458, ''), '/api/image/template/458', 'no art host = this site (its DB is the table)');
});
