// node --test tests/js/island-page.test.mjs — the island page component (resources/js/islands/page.mjs), chain-neutral:
// Flow's /islands/{id} and the Solana site host's /islands/{serial} run the same component with their own adapter.
// Drives it with a fake adapter (load → pick & place → Save = the adapter's saveResidents), checks the Solana adapter's
// mapping to the Flow page shape (resources/js/sol-island/chain.mjs), planOps with asset ids, the creator view of a FUB
// under construction (sol-island/fub.mjs) and the studio's ?island= preselection (solfub/island-pick.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';

const listeners = [];
globalThis.window = globalThis.window || {location: {search: '', pathname: '/islands/7'}, addEventListener: (...a) => listeners.push(a), matchMedia: () => ({matches: false})};
globalThis.document = globalThis.document || {addEventListener() {}, documentElement: {classList: {add() {}, remove() {}}}, activeElement: null, contains: () => false};

const {islandPage} = await import('../../resources/js/islands/page.mjs');
const {planOps, templateScreen} = await import('../../resources/js/islands/compose.mjs');
const S = await import('../../resources/js/sol-island/chain.mjs');
const {fubCreatorView} = await import('../../resources/js/sol-island/fub.mjs');
const {wantedIsland, pickIsland, islandPreference} = await import('../../resources/js/solfub/island-pick.mjs');

const all = ['common', 'epic', 'legendary'];
const CFG = S.pageConfig({
    program: 'FH1QbyfWsJkmamkuTx9iYRyAKaWn6qnYhRDEvZwcvJv6', cluster: 'devnet', designationPrefix: 'K313/', nameMax: 32,
    svgOpen: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3025.27 4033.12"', sceneOrder: ['sky', 'base', 'structure', 'fub', 'foreground', 'fx', '@residents'],
    layers: {sky: {allowed: all, required: []}, base: {allowed: all, required: all}, structure: {allowed: all, required: []}, fub: {allowed: all, required: []},
        display: {allowed: all, required: []}, fx: {allowed: ['epic', 'legendary'], required: []}},
    mutableLayers: ['sky', 'fx'], pausedFlags: {}, premium: {common: 3, epic: 6, legendary: 10}, capacity: {common: 5, epic: 25, legendary: 125},
    tierScale: {common: 0.2, epic: 0.16, legendary: 0.12},
    templates: [
        {id: 1, layer: 'sky', rarity: 'any', enabled: true, name: 'Teal Nebula', anchors: {}, screen: null, metadata: {}},
        {id: 2, layer: 'base', rarity: 'common', enabled: true, name: 'Dune Rock', anchors: {P1: [1500, 2600, 0.2, 'front', 0]}, screen: null, metadata: {}},
        {id: 3, layer: 'display', rarity: 'any', enabled: true, name: 'Giant Billboard', anchors: {}, screen: {x: 100, y: 100, w: 400, h: 300}, metadata: {}},
    ],
});
const ASSET = 'FXYiJeYfhfZK8oZyt9651GewN99mjTXPKTLJKpanAftg';
const OWNER = 'F2XD8qRCD7eEwqU5du6184hPdCCycuE4BD9dSrbwt3Ht';
const FLOV = 'bb7wta8Ni95cscpd3Ymew1MQqUXVSavaRpBbF9WYmJF';
const RAW = {serial: 4, designation: 'K313/0004', name: '', rarity: 'common', asset: ASSET, owner: OWNER, layers: {sky: 1, base: 2, display: 3, fub: 43},
    tint: null, residents: 1, fused: false, terraformedAt: 1796658958, deedRarity: 'common', fub: null,
    residentsList: [{slot: 'S1', asset: 'Other111111111111111111111111111111111111111', valid: false, status: 'not-owned', name: 'Badge', family: null, flowId: null}]};

test('planOps keeps Solana asset ids (Flow numeric ids unchanged)', () => {
    assert.deepEqual(planOps({P1: null, S1: {type: 'nft', id: 'AAA'}}, {P1: {type: 'flovatar', id: FLOV}, S1: {type: 'nft', id: 'BBB'}}),
        {clears: ['S1'], sets: [{slot: 'P1', type: 'flovatar', id: FLOV}, {slot: 'S1', type: 'nft', id: 'BBB'}]});
    assert.deepEqual(planOps({S1: {type: 'nft', id: 'AAA'}}, {S1: {type: 'nft', id: 'AAA'}}), {clears: [], sets: []}, 'same asset = no change');
    assert.deepEqual(planOps({A1: {type: 'T', id: '7'}}, {A1: {type: 'T', id: 7}, A2: {type: 'T', id: '8'}}), {clears: [], sets: [{slot: 'A2', type: 'T', id: 8}]});
});

test('an island keeps templates that were disabled after it was terraformed (name, anchors, display screen)', async () => {
    const {layerOptions} = await import('../../resources/js/islands/compose.mjs');
    const cfg = {...CFG, templates: CFG.templates.filter((t) => t.id !== 3)};   // display 3 retired / superseded
    const old = {id: 3, layer: 'display', rarity: 'any', enabled: false, name: 'Giant Billboard', anchors: {}, screen: {x: 100, y: 100, w: 400, h: 300}, metadata: {}};
    const oldBase = {id: 9, layer: 'base', rarity: 'common', enabled: false, name: 'Old Rock', anchors: {P1: [1200, 2500, 0.25, 'back', false]}, screen: null, metadata: {}};
    const i = S.pageIsland({...RAW, layers: {sky: 1, base: 9, display: 3}, templates: [CFG.templates[0], oldBase, old]}, cfg);
    assert.equal(i.layerNames.display, 'Giant Billboard', 'not "#3"');
    assert.equal(i.layerNames.base, 'Old Rock');
    assert.deepEqual(i.display, {screen: templateScreen(old)});
    assert.deepEqual(i.anchors.P1, [1200, 2500, 0.25, 'back', false]);
    assert.equal(cfg.templates.filter((t) => t.id === 1).length, 1, 'templates already listed are not duplicated');
    assert.deepEqual(layerOptions(cfg, 'display', 'common').map((t) => t.id), [], 'a disabled template is never offered again');
});

test('Solana island → the Flow page shape', () => {
    const i = S.pageIsland(RAW, CFG);
    assert.equal(i.id, 4);
    assert.equal(i.rawName, '');
    assert.equal(i.capacity, 5);
    assert.deepEqual(i.slots.map((s) => s.slot + (s.premium ? '*' : '')), ['P1*', 'P2*', 'P3*', 'S1', 'S2']);
    assert.deepEqual(i.slots[0], {slot: 'P1', chain: 'P1', premium: true});
    assert.deepEqual(i.residentsList[0], {slot: 'S1', chainSlot: 'S1', premium: false, type: 'nft', id: 'Other111111111111111111111111111111111111111', family: null,
        valid: false, reason: 'not-owned', name: 'Badge', thumbnail: '', flowId: null});
    assert.equal(i.residents, 0, 'valid residents only');
    // layer rows in scene order (display before foreground), the FUB building named although not in the page config
    assert.deepEqual(Object.entries(i.layerNames), [['sky', 'Teal Nebula'], ['base', 'Dune Rock'], ['fub', 'FUB Building'], ['display', 'Giant Billboard']]);
    assert.deepEqual(i.settableLayers, ['sky'], 'effects only for epic+ here');
    assert.deepEqual(i.display, {screen: templateScreen(CFG.templates[2])});
    assert.ok(i.display.screen);
    assert.deepEqual(i.anchors.P1, [1500, 2600, 0.2, 'front', 0], 'base anchors win over defaults');
    assert.equal(Object.keys(i.anchors).length, 3);
    assert.equal(i.terraformedAt, new Date(1796658958 * 1000).toISOString());
    assert.equal(i.full, '/islands/4/scene.svg');
    assert.equal(i.canChooseDisplay, false);
    assert.deepEqual(S.pageIsland({...RAW, rarity: 'epic'}, {...CFG, pausedFlags: {setlayer: true}}).settableLayers, [], 'paused set_layer: no layer tools');
});

test('wallet items: every NFT of the wallet, what can\u2019t be placed greyed out with the reason', () => {
    const ISL = 'IslandSelf1111111111111111111111111111111';
    const items = S.walletItems({flovatars: [{asset: FLOV, name: 'Flovatar #1', premium: true, flowId: '1'}, {asset: 'Test1', name: 'TEST #9', premium: false}],
        others: [{asset: 'Badge1', name: 'Badge', standard: true}, {asset: 'Nope1', name: 'Nope', standard: false}],
        terrakits: [{asset: 'Kit1', name: 'Flobit #106106', rarity: 'common', standard: true}],
        islands: [{asset: ISL, serial: 2, designation: 'K313/0002', name: ''}, {asset: 'Isl1', serial: 1, designation: 'K313/0001', name: 'My Little Rock', standard: true}],
        nonCore: [{asset: 'Spl1', name: 'Legacy', kind: 'spl', image: 'ipfs://QmPgRxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'}, {asset: 'Cnft1', name: 'Tiny', kind: 'compressed', image: ''}]}, ISL);
    assert.deepEqual(items.map((n) => n.type + ':' + n.id), ['flovatar:' + FLOV, 'nft:Test1', 'nft:Badge1', 'nft:Nope1', 'nft:Kit1', 'nft:Isl1', 'nft:Spl1', 'nft:Cnft1'],
        'TerraKits, the other islands and non-Core NFTs too; never this island');
    assert.equal(items[0].thumbnail, '/islands/api/art/' + FLOV);
    assert.equal(items.find((n) => n.id === 'Isl1').name, 'Asteroid K313/0001 \u00b7 My Little Rock');
    assert.deepEqual(items.filter((n) => n.disabled).map((n) => [n.id, n.disabled]),
        [['Nope1', S.BLOCKED.rules], ['Spl1', S.BLOCKED.spl], ['Cnft1', S.BLOCKED.compressed]]);
    assert.equal(items.find((n) => n.id === 'Spl1').thumbnail, 'https://ipfs.io/ipfs/QmPgRxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'DAS image, ipfs mapped');
    assert.equal(S.solanaIslandChain.nftThumb(items.find((n) => n.id === 'Cnft1')), '/islands/api/art/Cnft1', 'no image: the art endpoint');
    assert.equal(S.solanaIslandChain.familyOf('flovatar'), 'Flovatar');
    assert.equal(S.solanaIslandChain.familyOf('nft'), null);
    assert.equal(S.solanaIslandChain.idOf(FLOV), FLOV);
});

function fakeChain(over = {}) {
    const calls = [];
    let notify = null;
    return {
        calls,
        login: (addr) => notify(addr ? {addr} : null),
        walletMixin: () => ({
            user: null, wallet: '',
            watchUser(cb) { notify = (u) => { this.user = u; cb(u); }; },
            connect() {}, explorer: (id) => id, short: (a) => a, designation: (n) => 'K313/' + n, dapper: () => false,
        }),
        loadConfig: async () => CFG,
        loadTemplate: async () => ({svg: '<g/>', svgFront: '', svgLength: 4, svgFrontLength: 0}),
        loadIsland: async () => S.pageIsland(RAW, CFG),
        refreshIsland: async () => { calls.push(['refresh']); return S.pageIsland({...RAW, residentsList: [{slot: 'P1', asset: FLOV, valid: true, status: 'valid', name: 'Flovatar #1', family: 'Flovatar', flowId: '1'}]}, CFG); },
        familyOf: S.solanaIslandChain.familyOf,
        idOf: S.solanaIslandChain.idOf,
        typeLabel: S.solanaIslandChain.typeLabel,
        thumb: (r) => '/art/' + r.id,
        nftThumb: (n) => '/art/' + n.id,
        artUrl: () => '',
        nftLink: (r, f) => (f === 'Flovatar' ? '/flovatars/' + r.flowId : '/collection/x'),
        walletNfts: async () => [{type: 'nft', id: 'Badge1', name: 'Badge'}, {type: 'flovatar', id: FLOV, name: 'Flovatar #1', flowId: '1'}],
        saveResidents: async (a) => { calls.push(['save', a]); return 'SIG1'; },
        setLayer: async (a) => { calls.push(['layer', a]); return 'SIG2'; },
        setText: async (a) => { calls.push(['text', a]); return 'SIG3'; },
        sealed: async (id) => { calls.push(['sealed', id]); },
        errorText: (e) => 'E: ' + e.message,
        chainName: 'Solana',
        premiumHint: 'Scene slots are for Flovatars.',
        composeAlways: true,
        ...over,
    };
}

async function page(chain) {
    const c = islandPage(chain)(4);
    c.$nextTick = (f) => f && f();
    c.$refs = {};
    await c.init();
    return c;
}

test('island page component on the Solana adapter: owner, pick & place, Save = one saveResidents', async () => {
    const chain = fakeChain();
    const c = await page(chain);
    assert.equal(c.status, 'ready');
    assert.equal(c.isOwner, false);
    assert.equal(c.premiumSlots.length, 3);
    assert.equal(c.invalidCount, 1);
    assert.equal(c.reasonText(c.residents[0]), 'Moved out: the owner no longer holds this NFT');
    chain.login(OWNER);
    assert.equal(c.isOwner, true);
    await new Promise((r) => setTimeout(r, 0));
    assert.deepEqual(c.walletNfts.map((n) => n.id), [FLOV, 'Badge1'], 'scene-capable first');
    assert.equal(c.typeLabel('nft'), 'NFT');
    // a display NFT can't go in a scene slot; a Flovatar can
    assert.equal(c.place('nft|Badge1', 'P1'), false);
    assert.equal(c.notice, 'Scene slots are for Flovatars.');
    assert.equal(c.place('flovatar|' + FLOV, 'P1'), true);
    assert.equal(c.placedAt({type: 'flovatar', id: FLOV}), 'P1');
    c.clearInvalidPlan();
    assert.deepEqual(c.ops, {clears: ['S1'], sets: [{slot: 'P1', type: 'flovatar', id: FLOV}]});
    assert.equal(c.nftLink({type: 'flovatar', id: FLOV, family: 'Flovatar', flowId: '1'}), '/flovatars/1');
    assert.equal(c.ownerLink(), '/collection/' + OWNER, 'default owner link (adapter has none here)');
    await c.save();
    const save = chain.calls.find((x) => x[0] === 'save')[1];
    assert.deepEqual(save.clears, ['S1']);
    assert.deepEqual(save.batches, [[{slot: 'P1', type: 'flovatar', id: FLOV}]]);
    assert.equal(save.island.asset, ASSET);
    assert.ok(chain.calls.some((x) => x[0] === 'sealed' && x[1] === 'SIG1'));
    assert.equal(c.notice, 'Save: done.');
    assert.equal(c.residents[0].id, FLOV, 'reloaded from the chain (asset id kept as a string)');
    assert.equal(c.dirty, false);
});

test('island page: greyed-out NFTs can\u2019t be picked or placed, notes and natural order', async () => {
    const chain = fakeChain({walletNfts: async () => ({
        items: [{type: 'nft', id: 'Flobit10', name: 'Flobit #10'}, {type: 'nft', id: 'Cnft1', name: 'Tiny', disabled: 'Compressed: no.'},
            {type: 'nft', id: 'Flobit9', name: 'Flobit #9'}, {type: 'flovatar', id: FLOV, name: 'Flovatar #1', flowId: '1'}],
        notes: ['GoatedGoats: unreadable'],
    })});
    const c = await page(chain);
    chain.login(OWNER);
    await new Promise((r) => setTimeout(r, 0));
    assert.deepEqual(c.walletNfts.map((n) => n.id), [FLOV, 'Flobit9', 'Flobit10', 'Cnft1'], 'family, then placeable (natural #9 < #10), then greyed out');
    assert.deepEqual(c.walletNotes, ['GoatedGoats: unreadable']);
    assert.equal(c.blockedWhy(c.walletNfts[3]), 'Compressed: no.');
    c.selectNft(c.walletNfts[3]);
    assert.equal(c.selected, null);
    assert.equal(c.notice, 'Compressed: no.');
    assert.equal(c.canDrop('nft|Cnft1', 'display'), false);
    assert.equal(c.place('nft|Cnft1', 'display'), false);
    assert.equal(c.dirty, false);
    assert.equal(c.place('nft|Flobit9', 'display'), true, 'the others still place');
    c.colTab = 'all';
    c.colQuery = 'tiny';
    assert.deepEqual(c.colItems.map((n) => n.id), ['Cnft1'], 'greyed-out NFTs are searchable');
});

test('island page: layer change + name go through the adapter, errors through errorText', async () => {
    const chain = fakeChain();
    const c = await page(chain);
    chain.login(OWNER);
    assert.deepEqual(c.changeLayers, ['sky']);
    c.openLayer('sky');
    c.chooseLayer(null);
    chain.refreshIsland = async () => S.pageIsland({...RAW, layers: {base: 2, display: 3, fub: 43}}, CFG);
    await c.applyLayer();
    const l = chain.calls.find((x) => x[0] === 'layer')[1];
    assert.equal(l.layer, 'sky');
    assert.equal(l.templateId, null);
    assert.equal(c.layerPick, null);
    c.nameInput = 'Kaax Outpost';
    chain.setText = async () => { throw new Error('nope'); };
    await c.saveText();
    assert.equal(c.notice, 'Save name failed: E: nope');
});

test('island page: composeAlways shows the browser scene, otherwise the server scene', async () => {
    const c = await page(fakeChain());
    assert.ok(c.liveUrl.startsWith('blob:'), 'residents composed in the browser');
    assert.equal(c.sceneSrc, c.liveUrl);
    const f = await page(fakeChain({composeAlways: false}));
    assert.equal(f.liveUrl, '');
    assert.equal(f.sceneSrc, '/islands/4/scene.svg');
});

test('FUB under construction: only its creator gets the studio link', () => {
    const handlers = [];
    let snap = {address: ''};
    const W = {on: (e, cb) => handlers.push(cb), snapshot: () => snap};
    const v = fubCreatorView({creator: OWNER, draftId: 12}, () => W);
    v.init();
    assert.equal(v.isCreator, false);
    snap = {address: 'Someone1111111111111111111111111111111111111'};
    handlers.forEach((h) => h(snap));
    assert.equal(v.isCreator, false);
    handlers.forEach((h) => h({address: OWNER}));
    assert.equal(v.isCreator, true);
    assert.equal(v.studioUrl, '/builder/fub/12');
    assert.equal(fubCreatorView({creator: OWNER}, () => null).studioUrl, '/builder/fub');
});

test('studio ?island=<asset>: preselected once when free, kept for the visit', () => {
    const store = new Map();
    const storage = {getItem: (k) => store.get(k) || null, setItem: (k, v) => store.set(k, v)};
    assert.equal(wantedIsland('?island=' + ASSET, storage), ASSET);
    assert.equal(wantedIsland('', storage), ASSET, 'after New draft → /builder/fub/{id} (no query)');
    assert.equal(wantedIsland('?island=<script>', {getItem: () => null, setItem() {}}), '');
    const islands = [{address: '7gkN', free: false}, {address: '8iUa', free: true}, {address: ASSET, free: true}];
    assert.equal(pickIsland(islands, ASSET, ''), ASSET);
    assert.equal(pickIsland(islands, '7gkN', ''), '8iUa', 'an island with a FUB is never preselected');
    assert.equal(pickIsland(islands, '', '8iUa'), '8iUa', 'the current pick stays');
    assert.equal(pickIsland([], ASSET, ''), '');
    const pref = islandPreference('?island=' + ASSET, storage);
    assert.equal(pref.take(), ASSET);
    assert.equal(pref.take(), '', 'one shot: a later pick by hand is never overridden');
});

test('display carousel: arrows / keys / swipe step one slide, wrapping (Luca 16 Dec: slides 1 and 2 were the same)', () => {
    const p = islandPage({walletMixin: () => ({})})(1);
    Object.defineProperty(p, 'carousel', {get: () => [{}, {}, {}]});
    const seen = [];
    for (const i of [1, 2, 3, -1]) { p.zoomGo(i); seen.push(p.zoomIdx); }
    assert.deepEqual(seen, [1, 2, 0, 2]);
    p.zoomGo(0);
    p.zoomSwipeStart({clientX: 300, clientY: 100}); p.zoomSwipeEnd({clientX: 200, clientY: 110});
    assert.equal(p.zoomIdx, 1, 'swipe left = next');
    p.zoomSwipeStart({clientX: 200, clientY: 100}); p.zoomSwipeEnd({clientX: 230, clientY: 100});
    assert.equal(p.zoomIdx, 1, 'a tap / short move does nothing');
    p.zoomSwipeStart({clientX: 100, clientY: 100}); p.zoomSwipeEnd({clientX: 220, clientY: 100});
    assert.equal(p.zoomIdx, 0, 'swipe right = previous');
    assert.equal(p.zoomInfo, false);
});
