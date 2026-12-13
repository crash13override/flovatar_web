/**
 * The Portal, devnet rehearsal (docs/PORTAL.md § Rehearsal; service API in the rehearsal STATE note, "A → B interface").
 *
 * Instead of a lock transaction the holder proves ownership on Flow MAINNET with a wallet signature (FCL account-proof:
 * no transaction, nothing leaves the wallet, nothing is locked) and receives devnet copies. Pure helpers only (node tests
 * in tests/js/portal-rehearsal.test.mjs); the page wiring is in ./index.js.
 *
 * Service calls of the rehearsal (same origin, PORTAL_API_BASE):
 *   GET  /proof/nonce          {nonce: 64 hex, appIdentifier, expiresAt}   single use, prefetched (Dapper popup)
 *   POST /proof                FCL account-proof data -> {proof: 32 hex token, flowAddress, expiresAt, allowed}
 *   POST /quote                as always + proof
 *   POST /claim {job, proof}   replaces POST /lock -> {job, txId (synthetic), state}
 */

export const NONCE_RE = /^[0-9a-f]{64}$/;
export const PROOF_RE = /^[0-9a-f]{32}$/;
export const FLOW_ADDR_RE = /^0x[0-9a-f]{16}$/;

/** A nonce answer we can hand to the wallet: well formed and not about to expire (30 s margin). */
export function nonceUsable(n, now = Date.now()) {
    return !!(n && typeof n.nonce === 'string' && NONCE_RE.test(n.nonce) && Number(n.expiresAt) > now + 30000);
}

/**
 * The FCL settings for the page (boot.fcl from App\Support\PortalMode::fcl()), as [key, value] pairs for
 * fcl.config().put(). Includes the account-proof resolver when one is given.
 */
export function fclSettings(fcl, resolver) {
    if (!fcl || !fcl.accessNode) { return []; }
    const pairs = [
        ['flow.network', fcl.network || 'mainnet'],
        ['env', fcl.network || 'mainnet'],
        ['accessNode.api', fcl.accessNode],
        ['discovery.wallet', fcl.discoveryWallet],
        ['discovery.authn.endpoint', fcl.discoveryAuthnEndpoint],
        ['discovery.authn.include', Array.isArray(fcl.include) ? fcl.include : []],
        ['discovery.authn.exclude', Array.isArray(fcl.exclude) ? fcl.exclude : []],
    ];
    Object.keys(fcl.contracts || {}).forEach((alias) => pairs.push([alias, fcl.contracts[alias]]));
    if (resolver) { pairs.push(['fcl.accountProof.resolver', resolver]); }
    return pairs.filter(([, v]) => v !== undefined && v !== null && v !== '');
}

/**
 * FCL keeps the connected user in localStorage (CURRENT_USER). On this page FCL talks to another Flow network than the
 * rest of the site, so it gets its own keys: a stored Flow testnet session is never shown as a mainnet one.
 */
export function prefixedStorage(prefix, store) {
    const s = store || null;
    return {
        can: !!s,
        get: async (key) => {
            try { const raw = s.getItem(prefix + key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
        },
        put: async (key, value) => {
            try { s.setItem(prefix + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
        },
        removeItem: async (key) => {
            try { s.removeItem(prefix + key); } catch (e) { /* private mode */ }
        },
    };
}

/** The account-proof the wallet signed during authenticate (FCL user.services), or null. */
export function accountProofOf(user) {
    const services = (user && Array.isArray(user.services)) ? user.services : [];
    const svc = services.find((s) => s && s.type === 'account-proof' && s.data);
    if (!svc) { return null; }
    const d = svc.data;
    const address = String(d.address || '').toLowerCase();
    if (!FLOW_ADDR_RE.test(address) || typeof d.nonce !== 'string' || !Array.isArray(d.signatures) || !d.signatures.length) { return null; }
    return {
        address,
        nonce: d.nonce,
        signatures: d.signatures.map((s) => ({
            ...(s.f_type ? {f_type: s.f_type} : {}), ...(s.f_vsn ? {f_vsn: s.f_vsn} : {}),
            addr: String(s.addr || address).toLowerCase(), keyId: Number(s.keyId), signature: String(s.signature || ''),
        })),
    };
}

/** A proof token of the service, still good for `margin` ms, for this Flow address. */
export function proofValid(p, flowAddress, now = Date.now(), margin = 60000) {
    return !!(p && typeof p.proof === 'string' && PROOF_RE.test(p.proof) && p.flowAddress
        && String(p.flowAddress).toLowerCase() === String(flowAddress || '').toLowerCase() && Number(p.expiresAt) > now + margin);
}

/** Service error codes that mean "sign again in your Flow wallet". */
export function needsNewProof(error) {
    return /proof_required|proof_expired|proof_mismatch|nonce_unknown|nonce_expired/.test(String((error && error.message) || ''));
}

/** POST /proof refusal -> a short sentence. */
export function proofErrorMessage(error) {
    const code = String((error && error.message) || '');
    if (/nonce_unknown|nonce_expired/.test(code)) { return 'The sign-in took too long and expired. Sign again in your Flow wallet.'; }
    if (/bad_proof/.test(code)) { return 'Flow mainnet did not accept this signature for this account. If you used Blocto, move your account to Flow Wallet first, then sign again.'; }
    if (/flow_unavailable/.test(code)) { return 'Flow mainnet cannot be reached right now. Try again in a moment.'; }
    if (/rate limited/.test(code)) { return 'Too many tries. Wait a minute, then try again.'; }
    return 'We could not check your signature right now. Try again in a moment.';
}

/** POST /claim refusal -> a short sentence. */
export function claimErrorMessage(error) {
    const code = String((error && error.message) || '');
    if (needsNewProof(error)) { return 'Your signature has expired. Sign again in your Flow wallet: nothing moves, it is only a signature.'; }
    if (/not_owned/.test(code)) { return 'One of these items is no longer in this Flow wallet, so it cannot be copied. Go back to step 2 and pick again. Your payment is kept.'; }
    if (/unknown_job|job_not_claimable/.test(code)) { return 'This crossing cannot be completed any more. Start a new one.'; }
    if (/flow_unavailable/.test(code)) { return 'Flow mainnet cannot be reached right now. Your payment is kept: try again in a moment.'; }
    if (/portal_closed/.test(code)) { return 'The rehearsal is not open to everyone yet. Your payment is kept.'; }
    return 'The portal could not check your items right now. Your payment is kept: try again.';
}

/** Rehearsal-only refusals of POST /quote (the others: core.mjs quoteErrorMessage). '' = not one of them. */
export function rehearsalQuoteError(error) {
    const code = String((error && error.message) || '');
    if (needsNewProof(error)) { return 'Your Flow signature has expired. Sign again in step 2 (it is only a signature).'; }
    if (/portal_closed/.test(code)) { return 'The rehearsal is not open to everyone yet: only invited Flow accounts can try it for now.'; }
    if (/already_on_solana/.test(code)) { return 'One of these items already has its copy on Solana devnet (one copy per item). Leave it out.'; }
    if (/dust_already_claimed/.test(code)) { return 'The ĐUST allowance of this Flow account was already used (the daily test allowance renews at 00:00 UTC). Leave the ĐUST out.'; }
    if (/dust_too_large/.test(code)) { return 'That is more ĐUST than this account held when the rehearsal started. Lower the amount.'; }
    return '';
}

/** ĐUST the rehearsal copies: the balance at the epoch block H, once per Flow address (holdings.dustEpoch). */
export function rehearsalDust(holdings) {
    const e = holdings && holdings.dustEpoch;
    if (!e) { return {amount: holdings && holdings.dust ? String(holdings.dust) : '', claimed: false, block: null}; }
    return {amount: e.claimed ? '' : String(e.amount || ''), claimed: !!e.claimed, block: e.block === undefined ? null : e.block, daily: !!e.daily, resetsAt: e.resetsAt || null};
}

/** Job state labels where the rehearsal differs (no Flow transaction: the service checks ownership instead). */
export const REHEARSAL_STATE_LABEL = {
    funded: 'Paid, not proved yet',
    waiting_seal: 'Checking your items',
    verifying: 'Checking your items on Flow',
    minting: 'Copies arriving on Solana devnet',
    refunding: 'Copies arriving on Solana devnet',
    expired: 'Expired and refunded',
    failed: 'Not copied',
};
