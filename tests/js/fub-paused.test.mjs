// node --test tests/js/fub-paused.test.mjs — Desiglicious work budget (Luca 2026-12-13): a message that did one block of
// a bigger request ends with receipt.stopReason "budget" + the plan left; both FUB studios show "Paused to keep it
// short" with a Continue button that sends "continue" at the same level.
import test from 'node:test';
import assert from 'node:assert/strict';
import {pausedState, lastPaused, receiptText, receiptShort} from '../../resources/js/fub/util.mjs';
import {machineMixin} from '../../resources/js/solfub/machine.mjs';

const paused = {run: 9, level: 'sloooosh', status: 'done', stopReason: 'budget', paused: true, remaining: ['Finish: Hats', 'Glasses: 3 items', ''], steps: 7, seconds: 301};

test('pausedState / lastPaused read the budget stop from the receipt', () => {
    assert.deepEqual(pausedState(paused), {level: 'sloooosh', remaining: ['Finish: Hats', 'Glasses: 3 items'],
        line: 'Paused to keep it short: say \u201ccontinue\u201d for the next part.'});
    assert.equal(pausedState({...paused, stopReason: undefined}), null);
    assert.equal(pausedState({...paused, status: 'running'}), null);
    assert.equal(pausedState({...paused, stopReason: 'tank', status: 'stopped'}), null);
    assert.deepEqual(pausedState({...paused, remaining: undefined}).remaining, []);
    assert.equal(pausedState(null), null);
    const msgs = [{role: 'user', content: 'big request'}, {role: 'assistant', content: 'block 1 done', receipt: paused}];
    assert.equal(lastPaused(msgs).level, 'sloooosh');
    // the user already moved on (a newer message without a reply yet / a finished reply): no Continue
    assert.equal(lastPaused([...msgs, {role: 'user', content: 'continue'}]), null);
    assert.equal(lastPaused([...msgs, {role: 'user', content: 'continue'}, {role: 'assistant', content: 'all done', receipt: {status: 'done'}}]), null);
    assert.equal(lastPaused([]), null);
    assert.equal(lastPaused(undefined), null);
});

test('receipts say the message paused with more to do', () => {
    assert.equal(receiptShort(paused), 'paused, more to do \u00b7 7 steps \u00b7 301 s');
    assert.match(receiptText({...paused, charged: 10, balanceAfter: 5}, 'Sloooosh'), /paused, more to do/);
});

test('Solana studio machine: a paused reply shows Continue, one click sends "continue" at the same level', async () => {
    const m = machineMixin({boot: null});
    m.assistant = {messages: [{role: 'user', content: 'Create 4 layers x 3 detailed items'}], level: 'sip', busy: '', input: '', dry: false, paused: null,
        meta: {levels: [{key: 'sip'}, {key: 'gulp'}, {key: 'sloooosh'}]}};
    m.aTank = async () => {};
    m.load = async () => {};
    await m.aFinish({message: {role: 'assistant', content: 'Block 1 done. Say continue.', receipt: paused}}, false);
    assert.equal(m.assistant.paused.level, 'sloooosh');
    assert.deepEqual(m.assistant.paused.remaining, ['Finish: Hats', 'Glasses: 3 items']);
    let sent = null;
    m.aSend = async function () { sent = {input: this.assistant.input, level: this.assistant.level}; };
    await m.aContinue();
    assert.deepEqual(sent, {input: 'continue', level: 'sloooosh'});
    // busy: no double send
    sent = null;
    m.assistant.busy = 'Thinking';
    await m.aContinue();
    assert.equal(sent, null);
    // a normal reply clears it
    m.assistant.busy = '';
    await m.aFinish({message: {role: 'assistant', content: 'All done.', receipt: {status: 'done', level: 'sloooosh'}}}, false);
    assert.equal(m.assistant.paused, null);
});
