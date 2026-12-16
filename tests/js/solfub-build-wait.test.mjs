// The FUB studio's "building on chain" wait (resources/js/solfub/build-wait.mjs, Luca 16 Dec).
import test from 'node:test';
import assert from 'node:assert/strict';
import {buildProgress, buildSteps, buildFunLine, fmtElapsed, BUILD_FUN, FUN_EVERY} from '../../resources/js/solfub/build-wait.mjs';

const items = (n, synced) => [...Array(n)].map((_, i) => ({id: i + 1, synced: i < synced}));

test('progress counts the items the chain has, never 100 % before the operator is done', () => {
    assert.deepEqual(buildProgress({syncState: 'pending', items: items(20, 0)}), {done: 0, total: 20, pct: 4});
    assert.deepEqual(buildProgress({syncState: 'running', items: items(20, 0)}), {done: 0, total: 20, pct: 8});
    assert.deepEqual(buildProgress({syncState: 'running', items: items(20, 10)}), {done: 10, total: 20, pct: 50});
    assert.equal(buildProgress({syncState: 'pending', items: items(20, 20)}).pct, 96, 'the final check still runs');
    assert.equal(buildProgress({syncState: 'idle', items: items(20, 20)}).pct, 100);
    assert.deepEqual(buildProgress(null), {done: 0, total: 0, pct: 0});
});

test('steps follow the operator: pick-up, items, final check', () => {
    const states = (d) => buildSteps(d).map((s) => s.state);
    assert.deepEqual(states({syncState: 'pending', items: items(3, 0)}), ['done', 'done', 'now', 'todo', 'todo']);
    assert.deepEqual(states({syncState: 'running', items: items(3, 1)}), ['done', 'done', 'done', 'now', 'todo']);
    assert.deepEqual(states({syncState: 'pending', items: items(3, 2)}), ['done', 'done', 'done', 'now', 'todo'], 'between two operator runs');
    assert.deepEqual(states({syncState: 'running', items: items(3, 3)}), ['done', 'done', 'done', 'done', 'now']);
    assert.deepEqual(states({syncState: 'idle', items: items(3, 3)}), ['done', 'done', 'done', 'done', 'done']);
    assert.equal(buildSteps({syncState: 'running', items: items(21, 7)})[3].label, 'Writing your layers and items (7 of 21)');
});

test('fun lines rotate every few seconds and the clock reads m:ss', () => {
    assert.equal(buildFunLine(0), BUILD_FUN[0]);
    assert.equal(buildFunLine(FUN_EVERY), BUILD_FUN[1]);
    assert.equal(buildFunLine(FUN_EVERY * BUILD_FUN.length), BUILD_FUN[0], 'wraps');
    assert.equal(fmtElapsed(0), '0:00');
    assert.equal(fmtElapsed(83), '1:23');
    assert.equal(fmtElapsed(-5), '0:00');
});
