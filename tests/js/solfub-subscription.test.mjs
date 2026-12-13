// Admin-only Desiglicious subscription-engine switch in the Solana studio machine (desiglicious docs/SUBSCRIPTIONS.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import {subLine, subVendor, engineTag, subBridgeTitle, subVendorOption, subVendorNote} from '../../resources/js/solfub/machine.mjs';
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

test('bridge wording is host-agnostic and a not-logged-in vendor says why', () => {
    assert.equal(subBridgeTitle({bridge: {online: false}}), 'subscription bridge offline');
    assert.equal(subBridgeTitle(null), 'subscription bridge offline');
    assert.equal(subBridgeTitle({bridge: {online: true, bridges: [{id: 'mac', host: 'mac-mini', online: false}, {id: 'srv', host: 'FlovatarDesiglicious', online: true}]}}),
        'subscription bridge online (FlovatarDesiglicious)');
    assert.equal(subBridgeTitle({bridge: {online: true, host: 'mac-mini'}}), 'subscription bridge online (mac-mini)');
    assert.ok(!/mac/i.test(subBridgeTitle({bridge: {online: false}})));
    const claude = {key: 'claude', label: 'Claude', modes: ['cli'], runsToday: 1, ready: false, status: 'not logged in on FlovatarDesiglicious', levels: {}};
    assert.equal(subVendorOption(claude, 30), 'Claude \u2014 not logged in on FlovatarDesiglicious (1/30 today)');
    assert.equal(subVendorOption({...claude, ready: true, status: 'ready on FlovatarDesiglicious'}, 30), 'Claude (1/30 today)');
    assert.equal(subVendorOption({key: 'kimi', label: 'Kimi', runsToday: 0}, 30), 'Kimi (0/30 today)'); // older API without ready/status
    const s = {available: true, bridge: {online: true}, pref: {engine: 'subscription', vendor: 'claude', mode: 'cli'}, vendors: [claude]};
    assert.equal(subVendorNote(s), 'Claude can\u2019t run right now: not logged in on FlovatarDesiglicious. Messages on \u201cSubscription\u201d are refused and nothing is charged.');
    assert.equal(subVendorNote({...s, bridge: {online: false}}), ''); // the offline line covers it
    assert.equal(subVendorNote({...s, vendors: [{...claude, ready: true}]}), '');
    assert.equal(subVendorNote(sub), ''); // no ready flag (older API): nothing to say
});

test('receipts name the subscription engine; API runs have no tag', () => {
    assert.equal(engineTag({engine: {kind: 'subscription', vendor: 'codex', mode: 'cli', model: 'gpt-6.3-astra', effort: 'high', charge: 'metered'}}),
        'subscription: codex CLI \u00b7 gpt-6.3-astra high');
    assert.equal(engineTag({engine: {kind: 'subscription', vendor: 'claude', mode: 'cli', model: 'claude-haiku-5-5', effort: '', charge: 'free'}}),
        'subscription: claude CLI \u00b7 claude-haiku-5-5 \u00b7 free');
    assert.equal(engineTag({status: 'done'}), '');
    assert.equal(engineTag(null), '');
});
