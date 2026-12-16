/**
 * The island page on the Solana site host: /islands/{serial} (resources/views/sol-islands/page.blade.php,
 * docs/SOLANA-ISLANDS.md §Island page). The same component as the Flow testnet island page (../islands/page.mjs, markup
 * resources/views/islands/partials/page.blade.php) with the Solana chain adapter below:
 *   - island = GET /islands/api/islands/{serial} (the islands program, residents re-checked by the server) mapped to the
 *     page shape of the Flow API (slots, residentsList with chain slots, anchors, display screen, layer names)
 *   - the scene: /islands/{serial}/scene.svg has no residents, so the browser always composes them (composeAlways) with
 *     the same renderer as the Flow page (../islands/compose.mjs), resident art from /islands/api/art/{asset}
 *   - wallet = the site wallet (window.FlovatarWallet); the owner's NFTs = GET /islands/api/wallet/{address}
 *   - residents / Change sky / Name = the islands program (../sol-islands/program.mjs: plain v0, no lookup table),
 *     simulated first, signed by the site wallet and relayed by POST /islands/api/send (islands instructions only)
 * No FCL here. index.js registers the component on `alpine:init`.
 */
import {createApi} from '../sol-islands/api.mjs';
import * as P from '../sol-islands/program.mjs';
import {anchorsFor} from '../sol-islands/scene.mjs';
import {templateScreen, setDesignationPrefix, httpUrl} from '../islands/compose.mjs';
import {walletMixin, errorText} from '../sol-asteroid/chain.mjs';
import {relayFromApi} from '../sol-wallet/send.mjs';

const BOOT = (typeof window !== 'undefined' && window.SOL_ISLAND) || {};
const api = createApi(BOOT.api || '/islands/api');
const wallet = () => (typeof window !== 'undefined' && window.FlovatarWallet) || null;
const b64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i++) { s += String.fromCharCode(bytes[i]); } return btoa(s); };
const islandsRelay = relayFromApi(api, b64);

export const FLOVATAR = 'flovatar';   // NFT type of a Flovatar that may live in the scene (premium collection)
export const NFT = 'nft';             // any other NFT (display / standard slots)

/** The Flow island config shape + what the page component reads (families, premium types, name limits). */
export function pageConfig(cfg) {
    return {...cfg, families: {Flovatar: {label: 'Flovatar', scale: 1}}, premiumTypes: {[FLOVATAR]: 'Flovatar'},
        maxName: Number(cfg.nameMax) || 32, maxDescription: 0, displayMigration: false};
}

let cfgPromise = null;
export function loadConfig() {
    cfgPromise = cfgPromise || api.config().then((cfg) => { setDesignationPrefix(cfg.designationPrefix); return pageConfig(cfg); }, (e) => { cfgPromise = null; throw e; });
    return cfgPromise;
}

/** Layer rows in the contract's scene order (sceneOrder without @markers / :front parts; display before foreground). */
export function layerOrder(cfg) {
    const order = (cfg.sceneOrder || []).filter((e) => typeof e === 'string' && e !== '' && e[0] !== '@' && !e.endsWith(':front'));
    if (!order.length) { return ['sky', 'base', 'structure', 'fub', 'display', 'foreground', 'fx']; }
    if (!order.includes('display')) { const i = order.indexOf('foreground'); order.splice(i < 0 ? order.length : i, 0, 'display'); }
    return order;
}

/** Slots of an island: P1..Pn (premium, in the scene) then S1..Sm (the display), chain slot = the label on Solana. */
export function slotsOf(cfg, rarity) {
    const n = Number((cfg.premium || {})[rarity]) || 0;
    const cap = Number((cfg.capacity || {})[rarity]) || n;
    const out = [];
    for (let i = 1; i <= n; i++) { out.push({slot: 'P' + i, chain: 'P' + i, premium: true}); }
    for (let i = 1; i <= cap - n; i++) { out.push({slot: 'S' + i, chain: 'S' + i, premium: false}); }
    return out;
}

/**
 * /islands/api/islands/{serial} → the Flow page shape (IslandsController::detail): what islands/partials/page.blade.php
 * and ../islands/page.mjs read. Residents keep their asset as id and their Flow id (flowId) for the Flovatar page link.
 */
export function pageIsland(raw, cfg) {
    const rarity = raw.rarity;
    const layers = {...(raw.layers || {})};
    // templates of this island that the config no longer lists (disabled after it was terraformed: retired or superseded
    // art) join the config as enabled:false, so name, anchors and display screen still resolve but no picker offers them
    const have = new Set((cfg.templates || []).map((t) => Number(t.id)));
    const extra = (raw.templates || []).filter((t) => !have.has(Number(t.id))).map((t) => ({...t, enabled: false}));
    if (extra.length) { cfg.templates = [...(cfg.templates || []), ...extra]; }
    const byId = Object.fromEntries((cfg.templates || []).map((t) => [Number(t.id), t]));
    const residentsList = (raw.residentsList || []).map((r) => ({
        slot: r.slot, chainSlot: r.slot, premium: String(r.slot).startsWith('P'),
        type: r.family === 'Flovatar' ? FLOVATAR : NFT, id: String(r.asset), family: r.family || null,
        valid: !!r.valid, reason: r.valid ? '' : String(r.status || ''), name: r.name || '', thumbnail: '', flowId: r.flowId || null,
    }));
    const layerNames = {};
    // a template the page config doesn't list (e.g. the FUB building the FUB program places, not offered at terraform)
    const tName = (l, id) => (byId[Number(id)] ? byId[Number(id)].name : (l === 'fub' ? 'FUB Building' : '#' + id));
    for (const l of layerOrder(cfg)) {
        if (layers[l]) { layerNames[l] = tName(l, layers[l]); }
    }
    for (const l of Object.keys(layers)) { if (!(l in layerNames)) { layerNames[l] = tName(l, layers[l]); } }
    const disp = layers.display ? byId[Number(layers.display)] : null;
    const screen = disp ? templateScreen(disp) : null;
    const paused = cfg.pausedFlags || {};
    const settable = paused.all || paused.setlayer ? [] : (cfg.mutableLayers || []).filter((l) => ((cfg.layers || {})[l] || {allowed: []}).allowed.includes(rarity));
    const slots = slotsOf(cfg, rarity);
    return {
        id: Number(raw.serial), serial: Number(raw.serial), asset: raw.asset, designation: raw.designation, name: raw.name || raw.designation,
        rawName: raw.name || '', description: '', rarity, owner: raw.owner || null,
        residents: residentsList.filter((r) => r.valid).length, capacity: slots.length, fused: !!raw.fused,
        deedRarity: raw.deedRarity || rarity, layers, tint: raw.tint || null, layerNames,
        terraformedAt: raw.terraformedAt ? new Date(Number(raw.terraformedAt) * 1000).toISOString() : null,
        premiumSlots: slots.filter((s) => s.premium).length, slots, residentsList,
        anchors: anchorsFor(cfg, rarity, layers), display: screen ? {screen} : null, canChooseDisplay: false, settableLayers: settable,
        full: '/islands/' + Number(raw.serial) + '/scene.svg', png: null, fub: raw.fub || null,
    };
}

/** Reasons shown on collection items that can't be placed (greyed out, never hidden). */
export const BLOCKED = {
    rules: 'The island rules don\u2019t allow this collection.',
    spl: 'Token Metadata NFTs can\u2019t be placed from this page yet: Solana islands take Metaplex Core NFTs.',
    compressed: 'Compressed NFTs can\u2019t live on islands: the islands program can only verify NFTs that have their own account.',
};

/**
 * The owner's NFTs (GET /islands/api/wallet?all=1) as collection items: every NFT the wallet holds. Scene-capable
 * Flovatars, then what the display takes (other Core NFTs, TerraKits, the wallet's other islands); what the program
 * would refuse (collection rules) and what the page can't place (non-Core NFTs) stays in the list, greyed out with
 * the reason (`disabled`). This island itself is left out (it can't live on itself).
 */
export function walletItems(h, islandAsset) {
    const out = [];
    const blocked = (ok, why) => (ok ? {} : {disabled: why});
    for (const f of (h.flovatars || [])) {
        out.push({type: f.premium ? FLOVATAR : NFT, id: String(f.asset), name: f.name || 'Flovatar', thumbnail: api.artUrl(f.asset), flowId: f.flowId || null, label: 'Flovatar'});
    }
    for (const o of (h.others || [])) {
        if (o.asset === islandAsset) { continue; }
        out.push({type: NFT, id: String(o.asset), name: o.name || 'NFT', thumbnail: api.artUrl(o.asset), ...blocked(o.standard, BLOCKED.rules)});
    }
    for (const k of (h.terrakits || [])) {
        out.push({type: NFT, id: String(k.asset), name: k.name || 'TerraKit', thumbnail: api.artUrl(k.asset), label: 'TerraKit',
            ...blocked(k.standard !== false, BLOCKED.rules)});
    }
    for (const i of (h.islands || [])) {
        if (i.asset === islandAsset) { continue; }
        const name = 'Asteroid ' + (i.designation || '') + (i.name ? ' \u00b7 ' + i.name : '');
        out.push({type: NFT, id: String(i.asset), name, thumbnail: api.artUrl(i.asset), label: 'Island', ...blocked(i.standard !== false, BLOCKED.rules)});
    }
    for (const n of (h.nonCore || [])) {
        out.push({type: NFT, id: String(n.asset), name: n.name || 'NFT', thumbnail: httpUrl(n.image || ''), label: n.kind === 'compressed' ? 'Compressed NFT' : 'NFT',
            disabled: n.kind === 'compressed' ? BLOCKED.compressed : BLOCKED.spl});
    }
    return out;
}

async function blockhash() {
    const r = await api.rpc('getLatestBlockhash', [{commitment: 'confirmed'}]);
    return r.value.blockhash;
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

/**
 * One owner transaction: simulate, then ONE wallet request with a blockhash fetched right before it (FlovatarWallet
 * signAndSend: our compute-unit price, relayed by /islands/api/send, re-broadcast until confirmed). -> signature
 */
async function ownerSend(build) {
    const W = wallet();
    if (!W) { throw new Error('Connect your wallet first.'); }
    await simulate(build(await blockhash()));
    return W.signAndSend(({blockhash: bh}) => build(bh), {relay: islandsRelay});
}

const ownerOf = (user) => {
    if (!user || !user.addr) { throw new Error('Connect the wallet that holds this island.'); }
    return user.addr;
};

export const solanaIslandChain = {
    walletMixin,
    loadConfig,
    loadTemplate: (id) => api.template(id),
    async loadIsland(serial) { const cfg = await loadConfig(); return pageIsland(await api.island(serial, false), cfg); },
    async refreshIsland(serial) {
        try { const cfg = await loadConfig(); return pageIsland(await api.island(serial, true), cfg); } catch (e) { return null; }
    },
    familyOf: (type) => (type === FLOVATAR ? 'Flovatar' : null),
    idOf: (id) => String(id),
    typeLabel: (type) => (type === NFT ? 'NFT' : String(type)),
    thumb: (r) => api.artUrl(r.id),
    nftThumb: (n) => n.thumbnail || api.artUrl(n.id),
    artUrl: (type, id) => api.artUrl(id),
    /** Flovatars: their page on this site (Solana data pages) when served; else the owner's collection / the explorer. */
    nftLink(r, f, island) {
        if (f === 'Flovatar' && r.flowId && BOOT.flovatarPages) { return '/flovatars/' + r.flowId; }
        if (island && island.owner && BOOT.collection) { return '/collection/' + island.owner; }
        return (BOOT.explorer || 'https://explorer.solana.com') + '/address/' + r.id + (BOOT.explorerSuffix || '');
    },
    ownerLink: (island) => (BOOT.collection ? '/collection/' + island.owner : (BOOT.explorer || 'https://explorer.solana.com') + '/address/' + island.owner + (BOOT.explorerSuffix || '')),
    async walletNfts(user, serial) {
        const h = await api.wallet(user.addr, {all: true});
        const own = (h.islands || []).find((i) => Number(i.serial) === Number(serial));
        return walletItems(h, own ? own.asset : null);
    },
    async saveResidents({island, user, clears, batches}) {
        const owner = ownerOf(user);
        const cfg = await loadConfig();
        let left = batches.flat().map((x) => ({slot: x.slot, asset: String(x.id)}));
        const existing = (island.residentsList || []).length;
        let first = true;
        let sig = '';
        // each approval rebuilt with a fresh blockhash (a slow approval must not expire the next one)
        while (first || left.length) {
            const plan = (bh) => P.residentTxs({program: cfg.program, owner, island: island.asset, clears: first ? clears : [], sets: left, blockhash: bh, existing})[0];
            const take = plan(await blockhash()).sets;
            sig = await ownerSend((bh) => plan(bh).tx);
            left = left.slice(take);
            first = false;
        }
        return sig;
    },
    async setLayer({island, user, layer, templateId}) {
        const owner = ownerOf(user);
        const cfg = await loadConfig();
        const old = Number((island.layers || {})[layer]) || 0;
        return ownerSend((bh) => P.ownerTx({payer: owner, blockhash: bh, cuLimit: P.CU.setLayer,
            ixs: [P.setLayerIx({program: cfg.program, owner, island: island.asset, layer, templateId: Number(templateId) || 0, oldTemplate: old})]}).tx);
    },
    async setText({island, user, name}) {
        const owner = ownerOf(user);
        if (name === null || name === undefined) { throw new Error('Only the name is stored on Solana.'); }
        if (new TextEncoder().encode(name).length > 32) { throw new Error('Names are at most 32 bytes on Solana.'); }
        const cfg = await loadConfig();
        return ownerSend((bh) => P.ownerTx({payer: owner, blockhash: bh, cuLimit: P.CU.setName, ixs: [P.setNameIx({program: cfg.program, owner, island: island.asset, name})]}).tx);
    },
    sealed: async () => null, // FlovatarWallet.signAndSend resolves once Solana confirmed
    errorText,
    chainName: 'Solana',
    premiumHint: 'Scene slots are for Flovatars. Put other NFTs on the display.',
    composeAlways: true,
};
