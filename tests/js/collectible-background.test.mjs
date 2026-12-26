// Psyche background slot logic (resources/js/app/collectible-background-logic.mjs)
import test from 'node:test';
import assert from 'node:assert/strict';
import {backgroundOptions, backgroundIds, normalizeBackground, stageState, slotAction, slotAvailable} from '../../resources/js/app/collectible-background-logic.mjs';

const comps = [
    {id: '72066', templateId: '298', name: 'Seized', mint: '12', category: 'background'},
    {id: '72046', templateId: '298', name: 'Seized', mint: '3', category: 'background'},
    {id: '72050', templateId: '300', name: 'Neon Beach Strip', mint: '7', category: 'background'},
    {id: '131108', templateId: '50', name: 'Crown', mint: '1', category: 'hat'},
];

test('options = background Flobits only, restricted ones hidden, sorted by name then mint', () => {
    const opts = backgroundOptions(comps, ['72050']);
    assert.deepEqual(opts.map((c) => c.id), ['72046', '72066']);
    assert.deepEqual(backgroundOptions(comps, []).map((c) => c.id), ['72050', '72046', '72066']);
    assert.deepEqual(backgroundOptions(null, null), []);
    assert.deepEqual(backgroundIds(comps), ['72066', '72046', '72050']);
});

test('BackgroundData from the chain script is normalised to numbers', () => {
    assert.deepEqual(normalizeBackground({collectibleId: '2', componentId: '72066', templateId: '298', name: 'Seized', rarity: 'common'}),
        {componentId: 72066, templateId: 298, name: 'Seized', rarity: 'common'});
    assert.equal(normalizeBackground(null), null);
    assert.equal(normalizeBackground({name: 'x'}), null);
});

test('stage: on-chain SVG until a Flobit is picked, then a preview over the collectible without its background', () => {
    const equipped = {componentId: 72066, templateId: 298};
    assert.deepEqual(stageState({selectedId: '', components: comps, equipped}), {mode: 'chain', templateId: 298, needsNobg: false});
    assert.deepEqual(stageState({selectedId: '72050', components: comps, equipped}), {mode: 'preview', templateId: 300, needsNobg: true, componentId: 72050});
    assert.deepEqual(stageState({selectedId: '72050', components: comps, equipped: null}), {mode: 'preview', templateId: 300, needsNobg: false, componentId: 72050});
    assert.equal(stageState({selectedId: '999', components: comps, equipped: null}).mode, 'chain', 'unknown id = no preview');
});

test('action button: set (equip or swap), remove, or nothing', () => {
    const equipped = {componentId: 72066, templateId: 298};
    assert.equal(slotAction({selectedId: '72050', equipped}), 'set');
    assert.equal(slotAction({selectedId: '72050', equipped: null}), 'set');
    assert.equal(slotAction({selectedId: '72066', equipped}), null, 'already equipped');
    assert.equal(slotAction({selectedId: '', equipped}), 'remove');
    assert.equal(slotAction({selectedId: '', equipped: null}), null);
});

test('slot only for the owner, flag on, contract with the feature, not restricted, not listed, not from the index', () => {
    const ok = {enabled: true, owned: true, fromIndex: false, isSale: false, state: {restricted: [], collectibleRestricted: false, addressRestricted: false}};
    assert.equal(slotAvailable(ok), true);
    assert.equal(slotAvailable({...ok, enabled: false}), false);
    assert.equal(slotAvailable({...ok, owned: false}), false);
    assert.equal(slotAvailable({...ok, owned: null}), false);
    assert.equal(slotAvailable({...ok, fromIndex: true}), false);
    assert.equal(slotAvailable({...ok, isSale: true}), false, 'listed: cancel the listing first');
    assert.equal(slotAvailable({...ok, state: null}), false, 'not read yet');
    assert.equal(slotAvailable({...ok, state: {error: true}}), false, 'contract without the feature: fail closed');
    assert.equal(slotAvailable({...ok, state: {...ok.state, collectibleRestricted: true}}), false);
    assert.equal(slotAvailable({...ok, state: {...ok.state, addressRestricted: true}}), false);
});
