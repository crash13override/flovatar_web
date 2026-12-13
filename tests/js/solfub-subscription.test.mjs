// Admin-only Desiglicious subscription-engine switch in the Solana studio machine (desiglicious docs/SUBSCRIPTIONS.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import {subLine, subVendor, engineTag} from '../../resources/js/solfub/machine.mjs';
import {MACHINE_PATHS} from '../../resources/js/solfub/assistant/session.mjs';

const sub = {available: true, charge: 'metered', dailyCap: 30, bridge: {online: true}, pref: {engine: 'subscription', vendor: 'kimi', mode: 'direct'},
    vendors: [
        {key: 'claude', label: 'Claude', modes: ['cli'], runsToday: 0, levels: {sip: {model: 'claude-haiku-5-5', effort: '', directModel: 'claude-haiku-5-5'}}},
        {key: 'kimi', label: 'Kimi', modes: ['cli', 'direct'], runsToday: 2, levels: {sloooosh: {model: 'kimi-code/k3.1-pro', effort: 'high', directModel: 'k3.1-pro'}}},
    ]};

test('the machine may call the admin switch endpoint (the API 404s it for non-admins)', () => {
    assert.ok(MACHINE_PATHS.some((re) => re.test('/admin/subscription')));
    assert.ok(!MACHINE_PATHS.some((re) => re.test('/admin/settings')));
    assert.ok(!MACHINE_PATHS.some((re) => re.test('/admin/subscription/x')));
});

test('mapping line for the chosen vendor, mode and level', () => {
    assert.equal(subVendor(sub).label, 'Kimi');
    assert.equal(subLine(sub, 'sloooosh', 'Sloooosh'), 'Kimi \u00b7 DIRECT \u00b7 Sloooosh \u2192 k3.1-pro (effort high)');
    assert.equal(subLine({...sub, pref: {engine: 'subscription', vendor: 'kimi', mode: 'cli'}}, 'sloooosh', 'Sloooosh'), 'Kimi \u00b7 CLI \u00b7 Sloooosh \u2192 kimi-code/k3.1-pro (effort high)');
    assert.equal(subLine({...sub, pref: {engine: 'subscription', vendor: 'claude', mode: 'cli'}}, 'sip', 'Sip'), 'Claude \u00b7 CLI \u00b7 Sip \u2192 claude-haiku-5-5 (effort default)');
    assert.equal(subLine(sub, 'gulp', 'Gulp'), '');
    assert.equal(subLine(null, 'sip'), '');
});

test('receipts name the subscription engine; API runs have no tag', () => {
    assert.equal(engineTag({engine: {kind: 'subscription', vendor: 'codex', mode: 'cli', model: 'gpt-6.3-astra', effort: 'high', charge: 'metered'}}),
        'subscription: codex CLI \u00b7 gpt-6.3-astra high');
    assert.equal(engineTag({engine: {kind: 'subscription', vendor: 'claude', mode: 'cli', model: 'claude-haiku-5-5', effort: '', charge: 'free'}}),
        'subscription: claude CLI \u00b7 claude-haiku-5-5 \u00b7 free');
    assert.equal(engineTag({status: 'done'}), '');
    assert.equal(engineTag(null), '');
});
