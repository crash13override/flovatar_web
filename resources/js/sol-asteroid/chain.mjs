/**
 * The Asteroid Islands builder on the Solana host: /builder/asteroid (resources/views/sol-islands/builder.blade.php,
 * docs/SOLANA-ISLANDS.md §Builder). The same component as the Flow testnet builder v2 (../islands/builder.mjs, markup
 * resources/views/islands/partials/builder.blade.php) with the Solana chain adapter below:
 *   - wallet = the site wallet (window.FlovatarWallet, docs/SOLANA-SITE.md §Wallet): "Connect" opens the site picker
 *   - TerraKits = the islands program's voucher assets in that wallet (GET /islands/api/wallet/{address}); unopened
 *     TerraKit packs (only where the Solana pack pages are served) open in place like on the /pack page
 *   - review = a simulation of the real terraform transaction (POST /islands/api/rpc, simulateTransaction)
 *   - terraform = the islands program's `terraform` (../sol-islands/program.mjs: plain v0, no lookup table), signed by the
 *     site wallet and relayed by POST /islands/api/send (islands instructions only), then the new island's serial is
 *     read back from /islands/api/islands → "Congratulations" → /islands/{serial}
 * No FCL here. index.js registers the component on `alpine:init`.
 */
import * as web3 from '@solana/web3.js';
import {createApi} from '../sol-islands/api.mjs';
import * as P from '../sol-islands/program.mjs';
import {shortAddr} from '../sol-islands/wallet.mjs';
import {designation, setDesignationPrefix, friendlyChainError} from '../islands/compose.mjs';
import {buildOpenPackTx} from '../sol-packs/tx.mjs';
import {relayFromApi} from '../sol-wallet/send.mjs';

const BOOT = (typeof window !== 'undefined' && window.SOL_ASTEROID) || {};
const api = createApi(BOOT.api || '/islands/api');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const wallet = () => (typeof window !== 'undefined' && window.FlovatarWallet) || null;

let cfgPromise = null;
export function loadConfig() {
    cfgPromise = cfgPromise || api.config().then((cfg) => { setDesignationPrefix(cfg.designationPrefix); return cfg; }, (e) => { cfgPromise = null; throw e; });
    return cfgPromise;
}

export const explorerTx = (sig) => (BOOT.explorer || 'https://explorer.solana.com') + '/tx/' + sig + (BOOT.explorerSuffix || '');

const b64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i++) { s += String.fromCharCode(bytes[i]); } return btoa(s); };

async function blockhash() {
    const r = await api.rpc('getLatestBlockhash', [{commitment: 'confirmed'}]);
    return r.value.blockhash;
}

const SIGN_PROMPT = 'Approve the transaction in your wallet\u2026';

/**
 * Every transaction here goes through FlovatarWallet.signAndSend (resources/js/sol-wallet/send.mjs): blockhash fetched
 * right before the wallet, our compute-unit price (Phantom opens at once), one wallet request, skipPreflight + re-broadcast
 * until confirmed or provably expired. Terraform relays through the islands relay (/islands/api/rpc + /send, islands
 * instructions only), pack opening through the site relay (/sol/api).
 */
const islandsRelay = relayFromApi(api, b64);

/** Status of a signature (with history), null when unknown or unreadable. */
async function statusOf(sig) {
    try { return (await api.rpc('getSignatureStatuses', [[sig], {searchTransactionHistory: true}])).value[0] || null; } catch (e) { return null; }
}

/**
 * After an error that left a signature behind ("not confirmed in time", a lost answer): did it land anyway? Polls a few
 * times; true when confirmed without error, false otherwise (the caller then reports the error and offers Try again).
 */
async function landedAfterAll(sig, tries = 6) {
    if (!sig) { return false; }
    for (let i = 0; i < tries; i++) {
        const st = await statusOf(sig);
        if (st && st.err) { return false; }
        if (st && (st.confirmationStatus === 'confirmed' || st.confirmationStatus === 'finalized')) { return true; }
        await sleep(1500);
    }
    return false;
}

/**
 * The terraform transaction of this design (unsigned): 1 TerraKit, or 5 of one rarity. `bh` = blockhash (fetched when
 * absent). A non-empty `name` appends the islands program's `set_name` for the new island (its address is known before
 * the transaction: islandPda of the first TerraKit) — one transaction, one signature; CU limit = terraform + setName.
 */
export async function terraformTx({owner, deeds, layers, tint, name}, bh = null) {
    const cfg = await loadConfig();
    const vouchers = deeds.map((d) => d.asset);
    return {cfg, vouchers, ...buildTerraformTx({cfg, owner, vouchers, layers, tint, name, blockhash: bh || await blockhash()})};
}

/** Pure builder of terraformTx (tests): instructions [CU limit, terraform, set_name?]. Throws `tooBig` over 1,232 bytes. */
export function buildTerraformTx({cfg, owner, vouchers, layers, tint, name, blockhash: bh}) {
    const ixs = [P.terraformIx({program: cfg.program, owner, vouchers, layers, tint: tint || null, voucherCollection: cfg.voucherCollection})];
    const n = String(name || '').trim();
    if (n) { ixs.push(P.setNameIx({program: cfg.program, owner, island: P.islandPda(vouchers[0], cfg.program), name: n})); }
    return P.ownerTx({payer: owner, blockhash: bh, ixs, cuLimit: P.CU.terraform(vouchers.length) + (n ? P.CU.setName : 0)});
}

/** Dry run with the program (no signature needed). Throws with the program's reason. */
async function simulate(tx) {
    const sim = await api.rpc('simulateTransaction', [b64(tx.serialize())]);
    if (sim && sim.value && sim.value.err) {
        const err = new Error(P.programErrorMessage(sim.value.err, sim.value.logs) || 'Solana would refuse this transaction.');
        err.logs = sim.value.logs;
        throw err;
    }
}

/** User-facing text of a wallet / program / relay error (no size figures: friendlyChainError). */
export function errorText(e) {
    const s = String((e && (e.message || e)) || '');
    if (/User rejected|rejected the request|cancell?ed|denied/i.test(s)) { return 'You cancelled the transaction in your wallet.'; }
    return friendlyChainError(P.programErrorMessage(s, e && e.logs) || s) || 'The transaction failed.';
}

/** Wallet state for the builder: the site wallet's address (window.FlovatarWallet), no Flow user. (Also the island page's.) */
export function walletMixin() {
    return {
        user: null,
        wallet: '',
        watchUser(cb) {
            const W = wallet();
            if (!W) { return; }
            const sync = (snap) => {
                const a = (snap && snap.address) || '';
                if (a && (!this.user || this.user.addr !== a)) {
                    this.user = {addr: a, authType: 'solana'};
                    this.wallet = 'solana';
                    cb && cb(this.user);
                } else if (!a && this.user) {
                    this.user = null;
                    this.wallet = '';
                    cb && cb(null);
                }
            };
            W.on('change', sync);
            sync(W.snapshot());
            if (W.ready && typeof W.ready.then === 'function') { W.ready.then(() => sync(W.snapshot()), () => null); }
        },
        connect() { const W = wallet(); if (W) { W.connect().catch(() => null); } },
        explorer: explorerTx,
        short: shortAddr,
        designation,
        dapper() { return false; },
    };
}

async function getJson(url) {
    const r = await fetch(url, {headers: {Accept: 'application/json'}, credentials: 'same-origin'});
    const d = await r.json().catch(() => null);
    if (!r.ok || !d) { throw new Error((d && (d.message || d.error)) || 'HTTP ' + r.status); }
    return d;
}

export const solanaChain = {
    walletMixin,
    loadConfig,
    loadTemplate: (id) => api.template(id),
    sizeMeter: false, // never on the Solana host
    async readInventory(address) {
        const h = await api.wallet(address);
        // deed id = the TerraKit's number (its Flow id: shown as "TerraKit #N", unique), the asset is what gets burned
        const deeds = (h.terrakits || []).map((k) => ({id: Number(k.flowId) > 0 ? Number(k.flowId) : k.asset, asset: k.asset, templateId: Number(k.templateId) || 0,
            rarity: k.rarity, name: k.name || 'TerraKit', test: !!k.test}));
        let packs = [];
        if (BOOT.packs) {
            try { packs = ((await getJson('/sol/api/packs/' + encodeURIComponent(address))).packs || []).filter((p) => /terrakit/i.test(p.type + ' ' + p.name)); } catch (e) { packs = []; }
        }
        return {deeds, packs, balance: h.balance};
    },
    packIds: (inv) => (inv.packs || []).map((p) => Number(p.flow_id)).filter((n) => n > 0).sort((a, b) => a - b),
    /** TerraKit art: the voucher's Flow template image (this site shares the testnet DB; SOLANA_CHAIN_ART_HOST if set). */
    deedImage: (d) => (BOOT.artHost || '') + '/api/image/template/' + Number(d.templateId || 0),
    /** Same path as the /pack page: contents from the Portal (checked by the server), open_pack, signed by the wallet. */
    async openPack(id, onSent) {
        const W = wallet();
        const owner = W && W.snapshot().address;
        if (!owner) { throw new Error('Connect your wallet first.'); }
        const d = await getJson('/sol/api/pack-open/' + encodeURIComponent(id));
        const make = ({blockhash: bh}) => buildOpenPackTx(web3, {program: BOOT.packsProgram, owner, packId: d.pack_id, items: d.items, salt: d.salt, blockhash: bh});
        let sig = null;
        try {
            await W.signAndSend(make, {onSent: (s) => { sig = s; onSent(); }});
        } catch (e) {
            if (e && (e.unknown || e.transient) && await landedAfterAll(e.signature || sig)) { return; }
            throw e;
        }
    },
    errorText,
    readError: 'We couldn\u2019t read your account on Solana. Try again.',
    async checkScene({layers, tint, deeds, user, name}) {
        if (!user || !deeds.length) { throw new Error('Connect your wallet and pick your TerraKit.'); }
        const {tx} = await terraformTx({owner: user.addr, deeds, layers, tint, name});
        await simulate(tx);
    },
    /** Optional name at terraform: program set_name (1..config name_max UTF-8 bytes), hidden while edits are paused. */
    nameRules(cfg) {
        const f = (cfg && cfg.pausedFlags) || {};
        if (f.all || f.edit) { return null; }
        return {max: Number(cfg.nameMax) || 32, unit: 'bytes', checked: true};
    },
    signPrompt: SIGN_PROMPT,
    async terraform({deeds, layers, tint, name, user, onTx, onStatus}) {
        const W = wallet();
        if (!W || !user) { throw new Error('Connect your wallet first.'); }
        const {cfg, vouchers, tx} = await terraformTx({owner: user.addr, deeds, layers, tint, name});
        await simulate(tx);
        // ONE wallet request with a blockhash fetched right then (send.mjs: our compute-unit price, no re-ask)
        const make = async ({blockhash: bh}) => (await terraformTx({owner: user.addr, deeds, layers, tint, name}, bh)).tx;
        const island = P.islandPda(vouchers[0], cfg.program).toBase58();
        let sig = null;
        try {
            sig = await W.signAndSend(make, {relay: islandsRelay,
                onStatus: (stage, text) => { if (stage === 'expired') { onStatus(text); } else if (stage === 'sign') { onStatus(SIGN_PROMPT); } },
                onSent: (s) => { sig = s; onTx(s); onStatus('Terraforming\u2026 waiting for Solana to confirm the transaction.'); }});
        } catch (e) {
            // "not confirmed in time" / lost answers: it may have landed after all — never report a landed terraform as failed
            const left = e && e.signature ? e.signature : sig;
            const maybe = e && !e.chainError && !e.refused && !e.expired && left;
            if (!(maybe && await landedAfterAll(left))) {
                if (e && e.expired) { e.message = e.message + ' Your TerraKits are still in your wallet.'; }
                throw e;
            }
            sig = left;
            onTx(sig);
        }
        onStatus('Your island is ready\u2026');
        // the serial is read back from the program (the island's address = PDA of the first TerraKit)
        for (let i = 0; i < 20; i++) {
            const list = (await api.islands().catch(() => ({islands: []}))).islands || [];
            const hit = list.find((x) => x.asset === island);
            if (hit) { return hit.serial; }
            await sleep(1500);
        }
        return null;
    },
    blocked(cfg) {
        const f = (cfg && cfg.pausedFlags) || {};
        if (f.all || f.terraform) { return 'Terraforming is paused on Solana right now. Try again later.'; }
        const W = wallet();
        if (W && W.cluster && cfg && cfg.cluster && W.cluster !== cfg.cluster) { return 'Your wallet is on another Solana network than the islands (' + cfg.cluster + ').'; }
        return '';
    },
};
