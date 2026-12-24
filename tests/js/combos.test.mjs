// Flobit combos page (resources/js/app/combos-logic.mjs): previews drawn in the site order. `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {ORDER, layers, compose, previewKeys} from '../../resources/js/app/combos-logic.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

// payload shape of App\Support\FlobitCombos::payload()
const data = {
    sample: {id: 256, svg: '<g id="core"/>'},
    order: ['background', 'core', 'accessory', 'eyeglasses', 'hat'],
    pieces: {
        hood: {id: 910, category: 'hat', svg: '<g id="anon26b-hood"/>'},
        mask: {id: 908, category: 'eyeglasses', svg: '<g id="anon26-mask"/>'},
        radio: {id: 917, category: 'accessory', svg: '<g id="anon26i-radio"/>'},
        transmission: {id: 909, category: 'background', svg: '<g id="anon26a-transmission"/>'},
        tinfoil: {id: 914, category: 'hat', svg: '<g id="anon26f-tinfoil"/>'},
    },
    combos: [
        {key: 'hood-mask', pieces: ['hood', 'mask'], without: ['hood'], stack: false},
        {key: 'tinfoil-radio', pieces: ['tinfoil', 'radio'], without: ['tinfoil'], stack: false},
        {key: 'signal-stack', pieces: ['transmission', 'radio', 'tinfoil'], without: [], stack: true},
    ],
};
const idx = (s, id) => s.indexOf('id="' + id + '"');

test('site order: background, core, accessory, eyeglasses, hat (whatever order the pieces are listed in)', () => {
    assert.deepEqual(ORDER, ['background', 'core', 'accessory', 'eyeglasses', 'hat']);
    const s = compose(data, ['hood', 'mask', 'radio', 'transmission']);
    assert.ok(idx(s, 'anon26a-transmission') < idx(s, 'core'));
    assert.ok(idx(s, 'core') < idx(s, 'anon26i-radio'));
    assert.ok(idx(s, 'anon26i-radio') < idx(s, 'anon26-mask'));
    assert.ok(idx(s, 'anon26-mask') < idx(s, 'anon26b-hood'));
});

test('the radio is drawn before the tinfoil hat, so the sparks fire (contract getSvg order would not)', () => {
    const s = compose(data, previewKeys(data.combos[1], 'with'));
    assert.ok(idx(s, 'anon26i-radio') < idx(s, 'anon26f-tinfoil'));
});

test('without = the reacting piece alone on the sample; with = every piece; stack has no without', () => {
    assert.deepEqual(layers(data, previewKeys(data.combos[0], 'without')), ['<g id="core"/>', '<g id="anon26b-hood"/>']);
    assert.equal(layers(data, previewKeys(data.combos[0], 'with')).length, 3);
    assert.deepEqual(previewKeys(data.combos[2], 'without'), []);
    assert.deepEqual(layers(data, []), ['<g id="core"/>'], 'no pieces: just the Flovatar');
    assert.deepEqual(previewKeys(null, 'with'), []);
});

test('wrap: the site wrapper gets the flat layer string (window.wrapSvg)', () => {
    const wrap = (inner) => '<svg viewBox="0 0 3000 3000">' + inner + '</svg>';
    const s = compose(data, ['mask'], wrap);
    assert.equal(s, '<svg viewBox="0 0 3000 3000"><g id="core"/><g id="anon26-mask"/></svg>');
});

test('unknown piece keys are skipped, one layer per slot', () => {
    assert.deepEqual(layers(data, ['nope', 'tinfoil']), ['<g id="core"/>', '<g id="anon26f-tinfoil"/>']);
});

test('the page component is registered and loaded by app.js', () => {
    const js = fs.readFileSync(path.join(root, 'resources/js/app/combos.js'), 'utf8');
    assert.match(js, /Alpine\.data\('flobitCombos'/);
    assert.match(js, /window\.wrapSvg/);
    assert.match(fs.readFileSync(path.join(root, 'resources/js/app.js'), 'utf8'), /require\('\.\/app\/combos'\)/);
});
