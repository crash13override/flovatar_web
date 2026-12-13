// The Portal, devnet rehearsal: pure helpers (resources/js/portal/rehearsal.mjs) + the rehearsal mock service.
// node --test tests/js/portal-rehearsal.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    fclSettings, prefixedStorage, accountProofOf, proofValid, nonceUsable, needsNewProof, proofErrorMessage, claimErrorMessage,
    rehearsalQuoteError, rehearsalDust, REHEARSAL_STATE_LABEL,
} from '../../resources/js/portal/rehearsal.mjs';
import {createMockApi, MOCK_CONFIG, MOCK_REHEARSAL_CONFIG, MOCK_TX_CODE, DEMO_FLOBITS} from '../../resources/js/portal/mock.mjs';

const NOW = 1765200000000;
const MAINNET_FCL = {
    network: 'mainnet', accessNode: 'https://rest-mainnet.onflow.org', discoveryWallet: 'https://fcl-discovery.onflow.org/authn',
    discoveryAuthnEndpoint: 'https://fcl-discovery.onflow.org/api/authn', include: ['0x33f75ff0b830dcec', '0xead892083b3e2c6c'],
    exclude: ['0x55ad22f01ef568a1'], contracts: {'0xFlovatar': '0x921ea449dffec68a', '0xNonFungible': '0x1d7e57aa55817448'},
};

test('FCL settings: Flow mainnet, Flow Wallet + Dapper, Blocto excluded, contract aliases, resolver', () => {
    const resolver = async () => null;
    const m = new Map(fclSettings(MAINNET_FCL, resolver));
    assert.equal(m.get('accessNode.api'), 'https://rest-mainnet.onflow.org');
    assert.equal(m.get('discovery.wallet'), 'https://fcl-discovery.onflow.org/authn');
    assert.equal(m.get('flow.network'), 'mainnet');
    assert.deepEqual(m.get('discovery.authn.include'), ['0x33f75ff0b830dcec', '0xead892083b3e2c6c']);
    assert.deepEqual(m.get('discovery.authn.exclude'), ['0x55ad22f01ef568a1']);
    assert.equal(m.get('0xFlovatar'), '0x921ea449dffec68a');
    assert.equal(m.get('fcl.accountProof.resolver'), resolver);
    assert.ok(![...m.values()].some((v) => typeof v === 'string' && /testnet/.test(v)), 'no testnet value');
    assert.deepEqual(fclSettings(null), [], 'no boot.fcl = keep the site FCL');
});

test('prefixed FCL storage keeps the rehearsal session apart from the site session', async () => {
    const mem = new Map();
    const ls = {getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k)};
    ls.setItem('CURRENT_USER', JSON.stringify({addr: '0x0000000000000001'}));
    const st = prefixedStorage('flovatar.portal.rehearsal:', ls);
    assert.equal(st.can, true);
    assert.equal(await st.get('CURRENT_USER'), null, 'the site (testnet) session is not visible');
    await st.put('CURRENT_USER', {addr: '0xabcdefabcdefabcd'});
    assert.deepEqual(await st.get('CURRENT_USER'), {addr: '0xabcdefabcdefabcd'});
    assert.equal(JSON.parse(mem.get('CURRENT_USER')).addr, '0x0000000000000001', 'site session untouched');
    await st.removeItem('CURRENT_USER');
    assert.equal(await st.get('CURRENT_USER'), null);
    assert.equal(prefixedStorage('x:', null).can, false);
});

test('account-proof is read from the FCL user services', () => {
    const user = {addr: '0xABCDEFABCDEFABCD', services: [
        {type: 'authn', uid: 'fcl-wallet#authn'},
        {type: 'account-proof', data: {address: '0xABCDEFABCDEFABCD', nonce: 'a'.repeat(64), signatures: [{f_type: 'CompositeSignature', f_vsn: '1.0.0', addr: '0xABCDEFABCDEFABCD', keyId: 1, signature: 'beef'}]}},
    ]};
    const p = accountProofOf(user);
    assert.deepEqual(p, {address: '0xabcdefabcdefabcd', nonce: 'a'.repeat(64), signatures: [{f_type: 'CompositeSignature', f_vsn: '1.0.0', addr: '0xabcdefabcdefabcd', keyId: 1, signature: 'beef'}]});
    assert.equal(accountProofOf({addr: '0x1', services: [{type: 'authn'}]}), null, 'no proof service');
    assert.equal(accountProofOf({services: [{type: 'account-proof', data: {address: '0x12', nonce: 'x', signatures: []}}]}), null, 'malformed');
    assert.equal(accountProofOf(null), null);
});

test('nonce and proof token validity', () => {
    assert.equal(nonceUsable({nonce: 'f'.repeat(64), expiresAt: NOW + 600000}, NOW), true);
    assert.equal(nonceUsable({nonce: 'f'.repeat(64), expiresAt: NOW + 10000}, NOW), false, 'about to expire');
    assert.equal(nonceUsable({nonce: 'xyz', expiresAt: NOW + 600000}, NOW), false);
    const t = {proof: '0123456789abcdef0123456789abcdef', flowAddress: '0xabcdefabcdefabcd', expiresAt: NOW + 1800000};
    assert.equal(proofValid(t, '0xABCDEFABCDEFABCD', NOW), true);
    assert.equal(proofValid(t, '0x0000000000000001', NOW), false, 'other Flow address');
    assert.equal(proofValid(t, '0xabcdefabcdefabcd', NOW + 1800000), false, 'expired');
    assert.equal(proofValid(null, '0xabcdefabcdefabcd', NOW), false);
});

test('service refusals become sentences; proof codes ask for a new signature', () => {
    const e = (m) => new Error(m);
    for (const c of ['proof_required', 'proof_expired', 'proof_mismatch', 'nonce_unknown', 'nonce_expired']) { assert.equal(needsNewProof(e(c)), true, c); }
    assert.equal(needsNewProof(e('not_owned')), false);
    assert.match(proofErrorMessage(e('bad_proof')), /Blocto/);
    assert.match(proofErrorMessage(e('nonce_expired')), /expired/);
    assert.match(claimErrorMessage(e('proof_expired')), /Sign again/);
    assert.match(claimErrorMessage(e('not_owned')), /no longer in this Flow wallet/);
    assert.match(rehearsalQuoteError(e('portal_closed')), /not open to everyone/);
    assert.match(rehearsalQuoteError(e('dust_already_claimed')), /already used.*renews at 00:00 UTC/);
    assert.match(rehearsalQuoteError(e('already_on_solana')), /one copy per item/);
    assert.equal(rehearsalQuoteError(e('kind_not_open')), '', 'left to the shared messages');
    assert.equal(REHEARSAL_STATE_LABEL.funded, 'Paid, not proved yet');
});

test('rehearsal ĐUST = balance at the epoch block, once per account', () => {
    assert.deepEqual(rehearsalDust({dust: '9.0', dustEpoch: {block: 5, amount: '12.5', claimed: false}}), {amount: '12.5', claimed: false, block: 5, daily: false, resetsAt: null});
    assert.deepEqual(rehearsalDust({dust: '9.0', dustEpoch: {block: 5, amount: '12.5', claimed: true}}), {amount: '', claimed: true, block: 5, daily: false, resetsAt: null});
    // devnet daily test allowance (service PORTAL_REHEARSAL_DUST_DAILY)
    assert.deepEqual(rehearsalDust({dust: '0', dustEpoch: {block: 5, amount: '50000.00000000', claimed: false, daily: true, dailyMax: '50000.00000000', resetsAt: '2026-12-14T00:00:00.000Z'}}),
        {amount: '50000.00000000', claimed: false, block: 5, daily: true, resetsAt: '2026-12-14T00:00:00.000Z'});
    assert.deepEqual(rehearsalDust({dust: '9.0'}), {amount: '9.0', claimed: false, block: null}, 'older service: live balance');
});

test('mock data carries no Flow testnet values', () => {
    const blob = JSON.stringify(MOCK_CONFIG) + JSON.stringify(MOCK_REHEARSAL_CONFIG) + MOCK_TX_CODE + JSON.stringify(DEMO_FLOBITS);
    assert.equal(/testnet|0x631e88ae7f1d7c20|0x2c6a4c4342aeca55|0x3faaefee0a8ab9b0|0xdbcd56331b70b96f/.test(blob), false);
    assert.equal(MOCK_REHEARSAL_CONFIG.flow.network, 'rehearsal');
    assert.equal(MOCK_REHEARSAL_CONFIG.flow.txCode, undefined, 'no Flow transaction in the rehearsal');
    assert.equal(MOCK_REHEARSAL_CONFIG.flow.proof.appIdentifier, 'https://solana.flovatar.com');
});

test('mock rehearsal service: nonce -> proof -> quote -> fund -> claim -> done', async () => {
    let clock = NOW;
    const api = createMockApi({latency: 0, now: () => clock, rehearsal: true});
    const cfg = await api.config();
    assert.equal(cfg.flow.network, 'rehearsal');
    const n = await api.proofNonce();
    assert.equal(nonceUsable(n, clock), true);
    const flow = '0xabcdefabcdefabcd';
    const tok = await api.proof({address: flow, nonce: n.nonce, signatures: [{addr: flow, keyId: 0, signature: 'x'}]});
    assert.equal(proofValid({...tok}, flow, clock), true);
    assert.equal(tok.allowed, true);
    await assert.rejects(api.proof({address: 'nope', nonce: n.nonce, signatures: []}), /bad_proof/);
    const q = await api.quote({flowAddress: flow, solanaAddress: '11111111111111111111111111111112', flovatarIds: ['1'], flobitIds: [], proof: tok.proof});
    await api.fund({job: q.job, signature: 'sig'});
    await assert.rejects(api.claim({job: q.job}), /proof_required/);
    const c = await api.claim({job: q.job, proof: tok.proof});
    assert.match(c.txId, /^[0-9a-f]{64}$/);
    assert.deepEqual(await api.claim({job: q.job, proof: tok.proof}), {...c, state: (await api.job(q.job)).state}, 'idempotent');
    clock += 60000;
    assert.equal((await api.job(q.job)).state, 'done');
});
