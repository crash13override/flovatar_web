/**
 * The site's wallet on the Solana host: `window.FlovatarWallet` (track W1, resources/js/sol-wallet, built to
 * public/js/sol-wallet.js and loaded by the layout on the Solana host before app.js). Used here:
 *   await w.connect()            opens the picker (MetaMask / Phantom / Solflare / Backpack / email account) and signs in (SIWS)
 *   w.address                    base58 | null (getter)
 *   await w.signAndSend(tx)      wallet signs, the page broadcasts to the site's cluster and waits for confirmation
 *                                → signature (base58)
 *   window event 'sol-wallet-change' (detail = snapshot {address, signedIn, …}) on every change
 * No stand-in: without W1's script (other host, missing build) the owner tools say the wallet is not available.
 */
export function wallet() {
    return window.FlovatarWallet || null;
}

export function addressOf(w) {
    if (!w) { return null; }
    const a = typeof w.address === 'function' ? w.address() : w.address;
    return a ? String(a) : null;
}

export function signatureOf(out) {
    if (!out) { return null; }
    if (typeof out === 'string') { return out; }
    return out.signature ? String(out.signature) : null;
}

export function requireWallet() {
    const w = wallet();
    if (!w) { throw new Error('The Solana wallet is not available on this page. Reload, or open the page on the Solana site.'); }
    return w;
}
