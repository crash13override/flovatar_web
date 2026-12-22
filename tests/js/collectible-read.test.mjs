// Collectible page read: heavy collectibles (on-chain SVG over the script computation limit) stay owner-usable.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readDustCollectible } from '../../resources/js/app/collectible-read.mjs';

const LIMIT = new Error('[Error Code: 1110] computation limit exceeded (used: 115546, limit: 100000)');
const chain = { id: '822', series: '1', svg: null, layers: { 2: '10' }, creatorAddress: '0x337bf11954a327d1' };

test('chain data with svg is used as is', async () => {
    const r = await readDustCollectible({ heavy: async () => ({ id: '823', svg: '<svg/>' }), light: async () => assert.fail('no light read'), index: async () => assert.fail('no index read') });
    assert.deepEqual(r, { collectible: { id: '823', svg: '<svg/>' } });
});

test('computation limit: light chain data (holder proven) + SVG from the index, not read-only', async () => {
    const r = await readDustCollectible({ heavy: async () => { throw LIMIT; }, light: async () => chain, index: async () => ({ id: '822', svg: '<svg>indexed</svg>' }) });
    assert.equal(r.fromIndex, undefined);
    assert.equal(r.collectible.svg, '<svg>indexed</svg>');
    assert.equal(r.collectible.creatorAddress, '0x337bf11954a327d1');
});

test('computation limit before the backfill: still owner-usable, no SVG yet', async () => {
    const r = await readDustCollectible({ heavy: async () => { throw LIMIT; }, light: async () => chain, index: async () => { throw new Error('404'); } });
    assert.equal(r.fromIndex, undefined);
    assert.equal(r.collectible.svg, null);
});

test('not held at this address (Flow EVM / sold): indexed copy, read-only', async () => {
    const r = await readDustCollectible({ heavy: async () => null, light: async () => null, index: async () => ({ id: '5', svg: '<svg/>' }) });
    assert.deepEqual(r, { collectible: { id: '5', svg: '<svg/>' }, fromIndex: true });
});

test('nothing anywhere: null', async () => {
    const r = await readDustCollectible({ heavy: async () => null, light: async () => { throw LIMIT; }, index: async () => null });
    assert.deepEqual(r, { collectible: null });
});

test('the FCL light script is the repo light script and never builds the SVG', () => {
    const js = readFileSync(new URL('../../resources/js/flow/get-dust-collectible.script.js', import.meta.url), 'utf8');
    const cdc = readFileSync(new URL('../../cadence/scripts/get_collectible_light.cdc', import.meta.url), 'utf8');
    const light = js.slice(js.indexOf('getDustCollectibleLightScript'));
    const body = (s) => s.slice(s.indexOf('access(all) fun main'), s.lastIndexOf('}') + 1).replace(/\s+/g, ' ');
    const jsMain = light.slice(light.indexOf('access(all) fun main'), light.indexOf('`', light.indexOf('access(all) fun main')));
    assert.equal(body(jsMain), body(cdc));
    assert.ok(!/getSvg|getCollectible\(/.test(jsMain));
    assert.match(jsMain, /svg: nil/);
});
