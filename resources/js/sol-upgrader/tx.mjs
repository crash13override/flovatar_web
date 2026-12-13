/**
 * Flobit Upgrader on the Solana site (flovatar-solana docs/UPGRADER-SOLANA.md, program `flovatar_upgrader`). Pure module
 * (no window): node tests import it (tests/js/sol-upgrader.test.mjs) and check it against the program's vectors.
 *
 * Flow rule (FlovatarComponentUpgrader v2, FLOW-SPEC): 10 Flobit LAYERS (accessory / hat / eyeglasses / background) of ONE series and ONE rarity (common / rare / epic) + Đ20 → 1 Flobit
 * of the same series and the NEXT rarity from a project pool; the same category when all 10 share one and the pool has
 * it. Solana does it in TWO transactions so nobody can re-roll:
 *   1. commit  (owner signs): burns the 10 Flobits + the ĐUST, reserves one pool Flobit, requests ORAO VRF randomness
 *   2. reveal  (anyone, a few seconds later): draws with the oracle's randomness, sends the Flobit to the owner.
 * Reveals of one pool run in commit order (the pool's `head` ticket first). Every transaction: plain v0, no lookup table,
 * a compute limit, ≤ 1,232 B (commit with 10 Flobits: 1,112 B measured).
 */
import {PublicKey, SystemProgram, TransactionInstruction} from '@solana/web3.js';
import {sha256} from '@noble/hashes/sha256';

export const ORAO_VRF = 'VRFzZoJdhFWL8rkvu87LpKM3RbcVezpMEc6X5GVDr7y';
export const ORAO_NETWORK_STATE = '5ER1oENnV4srxYdAynUfRzWeQCPQaqMiAp4VqyMbSqnK';
export const MPL_CORE = 'CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d';
export const TOKEN_2022 = 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb';
export const ATA_PROGRAM = 'ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL';
// measured (flovatar-solana docs/measurements/upgrader-sizes.txt): commit 177–185k, reveal 39–43k (281k worst case at an
// 8,000-entry pool), retry ~30k; limits ≥ 1.4× the worst case
export const CU = {commit: 400000, reveal: 400000, retry: 200000};
export const RARITIES = ['common', 'rare', 'epic', 'legendary'];
export const FLOBITS_PER_UPGRADE = 10;
/** Flobit layers (flovatar category codes accessory 8, hat 9, eyeglasses 10, background 11): the only inputs (Flow v2). */
export const isFlobitLayer = (category) => category >= 8 && category <= 11;
/** Pools the site looks at for pending upgrades: (series, output rarity). */
export const POOLS = [[1, 2], [1, 3], [1, 4], [2, 2], [2, 3], [2, 4]];

const U_LAYER = 'Only accessory, hat, eyeglasses and background Flobits can be upgraded.';
const te = new TextEncoder();
const enc = (s) => te.encode(s);
const pk = (k) => (k instanceof PublicKey ? k : new PublicKey(k));
const pda = (program, ...seeds) => PublicKey.findProgramAddressSync(seeds, pk(program))[0];
const concat = (...parts) => {
    const out = new Uint8Array(parts.reduce((a, p) => a + p.length, 0));
    let o = 0;
    for (const p of parts) { out.set(p, o); o += p.length; }
    return out;
};
const u64 = (v) => {
    let n = BigInt(v);
    const out = new Uint8Array(8);
    for (let i = 0; i < 8; i++) { out[i] = Number(n & 0xFFn); n >>= 8n; }
    return out;
};
const dv = (d) => new DataView(d.buffer, d.byteOffset, d.byteLength);
const rdU32 = (d, o) => dv(d).getUint32(o, true);
const rdU64 = (d, o) => dv(d).getBigUint64(o, true);
const rdI64 = (d, o) => Number(dv(d).getBigInt64(o, true));
const key = (d, o) => new PublicKey(d.slice(o, o + 32)).toBase58();
const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

/** Anchor discriminators: sha256("global:<ix>")[..8], sha256("account:<Name>")[..8]. */
export const disc = (name) => sha256(enc('global:' + name)).slice(0, 8);
export const accountDisc = (name) => sha256(enc('account:' + name)).slice(0, 8);
export const ORAO_RANDOMNESS_V2_DISC = accountDisc('RandomnessV2');

// ------------------------------------------------------------------------------------------------ PDAs

export const configPda = (program) => pda(program, enc('ucfg'));
export const poolPda = (program, series, rarity) => pda(program, enc('upool'), Uint8Array.of(series), Uint8Array.of(rarity));
export const poolAuthorityPda = (program) => pda(program, enc('upauth'));
export const requestPda = (program, pool, ticket) => pda(program, enc('ureq'), pk(pool).toBytes(), u64(ticket));
export const userPda = (program, owner) => pda(program, enc('uuser'), pk(owner).toBytes());
export const flobitPda = (flovatarProgram, id) => pda(flovatarProgram, enc('asset'), Uint8Array.of(2), u64(id));
export const flobitCollectionPda = (flovatarProgram) => pda(flovatarProgram, enc('collection'), Uint8Array.of(2));
export const catmapPda = (flovatarProgram) => pda(flovatarProgram, enc('catmap'));
export const raritymapPda = (flovatarProgram) => pda(flovatarProgram, enc('raritymap'));
export const randomnessPda = (seed) => pda(ORAO_VRF, enc('orao-vrf-randomness-request'), seed);
export const ataOf = (owner, mint) => pda(ATA_PROGRAM, pk(owner).toBytes(), pk(TOKEN_2022).toBytes(), pk(mint).toBytes());

/** ORAO seed = sha256("FLVUPG1" ‖ program ‖ request ‖ attempt ‖ nonce) (programs/upgrader `vrf_seed`). */
export function vrfSeed(program, request, attempt, nonce) {
    return sha256(concat(enc('FLVUPG1'), pk(program).toBytes(), pk(request).toBytes(), Uint8Array.of(attempt), nonce));
}

// ------------------------------------------------------------------------------------------------ the draw

/** Exact R mod n of the 512-bit big-endian randomness (programs/upgrader `wide_mod`). */
export function wideMod(r, n) {
    const N = BigInt(n);
    let acc = 0n;
    for (const b of r) { acc = ((acc << 8n) | BigInt(b)) % N; }
    return acc;
}

/** programs/upgrader `draw_index`: entries [{id, category}], request category (0 = any) → {index, candidates}. */
export function drawIndex(entries, category, r) {
    const count = category === 0 ? 0 : entries.filter((e) => e.category === category).length;
    if (count === 0) { return {index: Number(wideMod(r, entries.length)), candidates: entries.length}; }
    let k = Number(wideMod(r, count));
    for (let i = 0; i < entries.length; i++) {
        if (entries[i].category === category) {
            if (k === 0) { return {index: i, candidates: count}; }
            k--;
        }
    }
    throw new Error('unreachable');
}

// ------------------------------------------------------------------------------------------------ decoders (layouts: programs/upgrader state)

export function decodeConfig(d) {
    if (!d || d.length < 205 || !eq(d.slice(0, 8), accountDisc('UpgraderConfig'))) { throw new Error('not the upgrader config'); }
    return {admin: key(d, 8), dustMint: key(d, 40), flobitCollection: key(d, 72), catmap: key(d, 104), raritymap: key(d, 136),
        commitPaused: d[168] === 1, revealPaused: d[169] === 1, dustPrice: rdU64(d, 170), maxPending: d[178], retryAfter: rdI64(d, 179),
        commits: rdU64(d, 189), reveals: rdU64(d, 197)};
}

export const POOL_HEADER_LEN = 59;
export const ENTRY_LEN = 9;
export function decodePool(d) {
    if (!d || d.length < POOL_HEADER_LEN || !eq(d.slice(0, 8), accountDisc('Pool'))) { throw new Error('not an upgrader pool'); }
    const len = rdU32(d, 11);
    const entries = [];
    for (let i = 0; i < len; i++) { const o = POOL_HEADER_LEN + i * ENTRY_LEN; entries.push({id: rdU64(d, o), category: d[o + 8]}); }
    return {series: d[8], rarity: d[9], len, reserved: rdU32(d, 15), nextTicket: rdU64(d, 19), head: rdU64(d, 27),
        committed: rdU64(d, 35), revealed: rdU64(d, 43), cancelled: rdU64(d, 51), entries};
}

export function decodeRequest(d) {
    if (!d || d.length < 261 || !eq(d.slice(0, 8), accountDisc('UpgradeRequest'))) { throw new Error('not an upgrade request'); }
    const burned = [];
    for (let i = 0; i < 10; i++) { burned.push(rdU64(d, 181 + 8 * i)); }
    return {owner: key(d, 8), pool: key(d, 40), series: d[72], rarity: d[73], category: d[74], attempt: d[76], ticket: rdU64(d, 77),
        committedAt: rdI64(d, 85), requestedAt: rdI64(d, 93), committedSlot: rdU64(d, 101), seed: d.slice(109, 141),
        randomnessAccount: key(d, 141), dustBurned: rdU64(d, 173), burned};
}

/** ORAO RandomnessV2 of `seed`: null = not fulfilled yet, Uint8Array(64) = fulfilled. */
export function decodeRandomness(d, seed) {
    if (!d || d.length < 73 || !eq(d.slice(0, 8), ORAO_RANDOMNESS_V2_DISC) || !eq(d.slice(41, 73), seed)) { throw new Error('not the randomness of this request'); }
    return d[8] === 1 ? d.slice(73, 137) : null;
}

/** flovatar maps: (category, series) per template from ["catmap"], rarity 1..4 from ["raritymap"] (46-byte headers). */
export function templateInfo(catmap, raritymap, template) {
    const t = Number(template);
    if (!catmap || !raritymap || t < 1 || t > rdU32(catmap, 8) || t > rdU32(raritymap, 8)) { return null; }
    const o = 46 + (t - 1) * 2;
    const r = raritymap[46 + t - 1];
    return {category: catmap[o], series: catmap[o + 1], rarity: r >= 1 && r <= 4 ? r : 0};
}

/**
 * Check a selection of Flobits (components with templateId) as the program will: exactly 10, distinct, Flobit layers only,
 * one series, one rarity common/rare/epic. Returns {series, inRarity, outRarity, category (0 = mixed)} or {error}.
 */
export function planUpgrade(components, catmap, raritymap) {
    if (components.length !== FLOBITS_PER_UPGRADE) { return {error: 'Pick exactly 10 Flobits.'}; }
    if (new Set(components.map((c) => String(c.id))).size !== components.length) { return {error: 'The same Flobit is in the list twice.'}; }
    const infos = components.map((c) => templateInfo(catmap, raritymap, c.templateId));
    if (infos.some((i) => !i || !i.rarity)) { return {error: 'One of these Flobits has a template Solana doesn’t know yet.'}; }
    if (infos.some((i) => !isFlobitLayer(i.category))) { return {error: U_LAYER}; }
    const s = infos[0].series, r = infos[0].rarity, c0 = infos[0].category;
    if (infos.some((i) => i.series !== s)) { return {error: 'All the Flobits need to belong to the same Series.'}; }
    if (infos.some((i) => i.rarity !== r)) { return {error: 'All the Flobits need to belong to the same Rarity Level.'}; }
    if (r > 3) { return {error: 'Rarity needs to be Common, Rare or Epic.'}; }
    return {series: s, inRarity: r, outRarity: r + 1, category: infos.every((i) => i.category === c0) ? c0 : 0};
}

/** Core AssetV1 attributes (flow_id, template_id, …) parsed in place (programs/upgrader `core_base` + `core_attr`). */
export function coreAttributes(d) {
    if (!d || d.length < 34 || d[0] !== 1) { return null; }
    let o = 33;
    const ua = d[o];
    o += ua === 0 ? 1 : 33;
    for (let k = 0; k < 2; k++) { o += 4 + rdU32(d, o); }
    o += d[o] === 1 ? 9 : 1;
    if (d[o] !== 3) { return {owner: key(d, 1), attributes: {}}; }
    const reg = Number(rdU64(d, o + 1));
    const n = rdU32(d, reg + 1);
    let p = reg + 5, at = null;
    for (let i = 0; i < n; i++) {
        const type = d[p], auth = d[p + 1];
        p += 2 + (auth === 3 ? 32 : 0);
        if (type === 6) { at = Number(rdU64(d, p)); }
        p += 8;
    }
    const attributes = {};
    if (at !== null && d[at] === 6) {
        const cnt = rdU32(d, at + 1);
        let q = at + 5;
        const dec = new TextDecoder();
        for (let i = 0; i < cnt; i++) {
            const kl = rdU32(d, q); const k = dec.decode(d.slice(q + 4, q + 4 + kl)); q += 4 + kl;
            const vl = rdU32(d, q); const v = dec.decode(d.slice(q + 4, q + 4 + vl)); q += 4 + vl;
            attributes[k] = v;
        }
    }
    return {owner: key(d, 1), attributes};
}

// ------------------------------------------------------------------------------------------------ instructions (account order = programs/upgrader)

const m = (pubkey, isWritable = false, isSigner = false) => ({pubkey: pk(pubkey), isWritable, isSigner});

/** Step 1. `ticket` = the pool's nextTicket read just before; `nonce` = 32 random bytes; `treasury` = ORAO's (network state). */
export function commitIx({program, flovatarProgram, owner, series, outRarity, ids, ticket, nonce, dustMint, treasury}) {
    if (ids.length !== FLOBITS_PER_UPGRADE) { throw new Error('exactly 10 Flobits'); }
    const pool = poolPda(program, series, outRarity);
    const request = requestPda(program, pool, ticket);
    const seed = vrfSeed(program, request, 0, nonce);
    const keys = [
        m(owner, true, true), m(configPda(program), true), m(pool, true), m(request, true), m(userPda(program, owner), true),
        m(catmapPda(flovatarProgram)), m(raritymapPda(flovatarProgram)), m(flobitCollectionPda(flovatarProgram), true), m(dustMint, true),
        m(ataOf(owner, dustMint), true), m(ORAO_NETWORK_STATE, true), m(treasury, true), m(randomnessPda(seed), true), m(ORAO_VRF), m(TOKEN_2022),
        m(MPL_CORE), m(SystemProgram.programId), ...ids.map((id) => m(flobitPda(flovatarProgram, id), true)),
    ];
    const data = concat(disc('commit'), Uint8Array.of(series, outRarity), nonce);
    return {request: request.toBase58(), seed, randomness: randomnessPda(seed).toBase58(), ix: new TransactionInstruction({programId: pk(program), keys, data})};
}

/** Step 2: `request` = decoded request, `assetId` = the drawn Flobit (drawIndex over the pool). Anyone may pay. */
export function revealIx({program, flovatarProgram, payer, requestKey, request, assetId}) {
    return new TransactionInstruction({programId: pk(program), data: disc('reveal'), keys: [
        m(payer, true, true), m(configPda(program), true), m(requestKey, true), m(request.pool, true), m(request.owner, true),
        m(userPda(program, request.owner), true), m(request.randomnessAccount), m(poolAuthorityPda(program)), m(flobitPda(flovatarProgram, assetId), true),
        m(flobitCollectionPda(flovatarProgram), true), m(MPL_CORE), m(SystemProgram.programId)]});
}

/** ORAO never answered after `retryAfter` s: request new randomness (anyone; the payer pays ORAO's fee). */
export function retryIx({program, payer, requestKey, request, nonce, treasury}) {
    const seed = vrfSeed(program, requestKey, request.attempt + 1, nonce);
    return {seed, ix: new TransactionInstruction({programId: pk(program), data: concat(disc('retry_randomness'), nonce), keys: [
        m(payer, true, true), m(configPda(program)), m(requestKey, true), m(request.randomnessAccount), m(ORAO_NETWORK_STATE, true),
        m(treasury, true), m(randomnessPda(seed), true), m(ORAO_VRF), m(SystemProgram.programId)]})};
}

/** The pool's next request to reveal (or null) + what the draw gives once the randomness is there. */
export function nextDraw(pool, request, randomness) {
    if (!randomness) { return null; }
    const {index, candidates} = drawIndex(pool.entries, request.category, randomness);
    return {index, candidates, id: pool.entries[index].id};
}

/** Program errors (UpgraderError, codes 6000 + variant index) a user can hit. */
export const UPGRADER_ERRORS = {
    6005: 'The Upgrader is paused right now. Try again later.',
    6006: 'You need to provide exactly 10 Flobits for the upgrade.',
    6007: 'The same Flobit is in the list twice.',
    6008: 'One of these is not a Flovatar Flobit.',
    6009: 'You don’t own one of these Flobits any more. Reload the page.',
    6010: 'One of these Flobits has a template Solana doesn’t know yet.',
    6011: 'All the Flobits need to belong to the same Series.',
    6012: 'All the Flobits need to belong to the same Rarity Level.',
    6013: 'Rarity needs to be Common, Rare or Epic.',
    6014: 'Wrong pool for these Flobits. Reload the page.',
    6015: 'No Flobits of the next rarity are left in the Upgrader for this series. Try again after the next refill.',
    6018: 'You already have upgrades waiting to be revealed: reveal them first.',
    6019: 'Another upgrade is ahead in the queue: reveal it first (the page does it for you).',
    6020: 'The randomness is not there yet. Wait a few seconds.',
    6025: 'The pool changed. Reload and reveal again.',
    6027: 'Only accessory, hat, eyeglasses and background Flobits can be upgraded.',
    2006: 'Someone upgraded just before you. Try again.',
};

export const rarityName = (r) => RARITIES[r - 1] || 'unknown';
export {hex};
