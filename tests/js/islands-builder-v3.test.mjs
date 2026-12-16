// Asteroid builder v3 helpers (resources/js/islands/compose.mjs; KB notes/asteroid-builder-solana.md §v3): options of
// every rarity per layer, the island rarity derived from the parts, re-aligning a scene to a rarity, and the TerraKits
// that can pay for an island (1 of its rarity, or 5 of the tier below). `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import {allLayerOptions, sceneRarity, boundRarities, alignScene, payOptions, validateScene} from '../../resources/js/islands/compose.mjs';

const all = ['common', 'epic', 'legendary'];
// the live layer rules of both chains (Flow testnet get_layer_rules / Solana devnet config, 16 Dec 2026)
const cfg = {
    sharedLayers: ['sky', 'fx', 'display'], mutableLayers: ['sky', 'fx'],
    sceneOrder: ['sky', 'base', 'structure', '@residents-back', 'structure:front', 'fub', '@caretaker', '@residents-front', 'display', '@display-screen', 'display:front', 'foreground', 'fx'],
    layers: {sky: {required: [], allowed: all}, base: {required: all, allowed: all}, structure: {required: ['epic', 'legendary'], allowed: all},
        fub: {required: [], allowed: all}, foreground: {required: [], allowed: all}, fx: {required: [], allowed: all}, display: {required: all, allowed: all}},
    templates: [
        {id: 1, layer: 'sky', rarity: 'any', enabled: true}, {id: 2, layer: 'fx', rarity: 'any', enabled: true}, {id: 3, layer: 'display', rarity: 'any', enabled: true},
        {id: 10, layer: 'base', rarity: 'common', enabled: true}, {id: 11, layer: 'base', rarity: 'epic', enabled: true}, {id: 12, layer: 'base', rarity: 'legendary', enabled: true},
        {id: 13, layer: 'base', rarity: 'epic', enabled: false},
        {id: 20, layer: 'structure', rarity: 'common', enabled: true}, {id: 21, layer: 'structure', rarity: 'epic', enabled: true}, {id: 22, layer: 'structure', rarity: 'legendary', enabled: true},
        {id: 30, layer: 'fub', rarity: 'common', enabled: true}, {id: 31, layer: 'fub', rarity: 'epic', enabled: true},
        {id: 32, layer: 'fub', rarity: 'legendary', enabled: true, metadata: {builder: false}},
        {id: 40, layer: 'foreground', rarity: 'epic', enabled: true},
    ],
};
const infos = Object.fromEntries(cfg.templates.map((t) => [t.id, t]));

test('every layer offers the options of all rarities (enabled, builder-visible), sorted any / common / epic / legendary', () => {
    assert.deepEqual(allLayerOptions(cfg, 'base').map((t) => t.id), [10, 11, 12]);
    assert.deepEqual(allLayerOptions(cfg, 'fub').map((t) => t.id), [30, 31]);
    assert.deepEqual(allLayerOptions(cfg, 'sky').map((t) => t.id), [1]);
    // a rarity the layer doesn't allow is not offered
    const narrow = {...cfg, layers: {...cfg.layers, base: {required: all, allowed: ['common', 'epic']}}};
    assert.deepEqual(allLayerOptions(narrow, 'base').map((t) => t.id), [10, 11]);
});

test('island rarity = rarity of the rarity-bound parts; shared parts never count; mixes are visible', () => {
    assert.equal(sceneRarity(cfg, {sky: 1, base: 11, structure: 21, fx: 2, display: 3}, infos), 'epic');
    assert.equal(sceneRarity(cfg, {sky: 1, fx: 2, display: 3}, infos), null);
    assert.equal(sceneRarity(cfg, {base: 10, structure: 22}, infos), 'legendary', 'highest of a mix');
    assert.deepEqual(boundRarities(cfg, {base: 10, structure: 22, sky: 1}, infos), ['common', 'legendary']);
    // the chain refuses the mix (rarity lock), validateScene says so too
    assert.ok(validateScene(cfg, 'legendary', {base: 10, structure: 22, display: 3}, null, infos).some((p) => /rarity doesn/.test(p)));
});

test('alignScene moves a scene to a rarity: bound parts switch to its first option, None stays None unless required, shared stay', () => {
    const {layers, switched} = alignScene(cfg, {sky: 1, base: 10, fub: 30, display: 3, fx: 2}, 'epic', infos);
    assert.deepEqual(layers, {sky: 1, base: 11, structure: 21, fub: 31, display: 3, fx: 2});
    assert.deepEqual(switched, ['base', 'structure', 'fub']);
    // legendary: the fub option is post-mint only -> the optional layer is left empty
    const leg = alignScene(cfg, layers, 'legendary', infos);
    assert.deepEqual(leg.layers, {sky: 1, base: 12, structure: 22, display: 3, fx: 2});
    assert.deepEqual(validateScene(cfg, 'legendary', leg.layers, null, infos), []);
    // parts that already fit are kept (no switch)
    assert.deepEqual(alignScene(cfg, leg.layers, 'legendary', infos).switched, []);
    // common: structure isn't required -> kept as a common one (it had a part), foreground none
    const com = alignScene(cfg, {...layers, foreground: 40}, 'common', infos);
    assert.deepEqual(com.layers, {sky: 1, base: 10, structure: 20, fub: 30, display: 3, fx: 2});
});

test('payOptions: 1 TerraKit of the island rarity, or 5 of the tier below (legendary kits never fuse; common islands only from 1 common)', () => {
    const deeds = [{id: 1, rarity: 'epic'}, ...[2, 3, 4, 5, 6].map((id) => ({id, rarity: 'common'})), {id: 7, rarity: 'legendary'}];
    const epic = payOptions(deeds, 'epic');
    assert.deepEqual(epic.single.map((d) => d.id), [1]);
    assert.equal(epic.lower, 'common');
    assert.equal(epic.canFuse, true);
    assert.deepEqual(epic.pool.map((d) => d.id), [2, 3, 4, 5, 6]);
    const leg = payOptions(deeds, 'legendary');
    assert.deepEqual([leg.single.map((d) => d.id), leg.lower, leg.canFuse], [[7], 'epic', false]);
    const com = payOptions(deeds, 'common');
    assert.deepEqual([com.single.length, com.lower, com.canFuse], [5, null, false]);
    assert.deepEqual(payOptions(null, 'epic'), {single: [], lower: 'common', pool: [], canFuse: false});
});
