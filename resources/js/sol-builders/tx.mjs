/**
 * Builders on the Solana site (docs/SOLANA-SITE.md §F7, P1's spec v1.2: flovatar-solana docs/BUILDERS.md + the published IDL
 * scripts/builders/flovatar-builders.idl.json, copied to tests/js/fixtures/). Pure module (no window): node tests import it
 * and check every instruction against the IDL (tests/js/sol-builders.test.mjs).
 *
 * Instructions (user side): mint_flovatar_from_spark, build_flobot, mint_likee, set_name, add_story, set_position,
 * unlock, claim_drip. Each tx: plain v0, no lookup table (social-login wallets can't sign ALT txs), owner pays, a CU
 * limit (v1.2: 400k for the Flovatar from a Spark — worst case 297k CU —, 300k Flobot, 200k the rest), ≤ 1,232 B.
 * ĐUST is Token-2022 (dust_mint = the program's config.dust_mint); prices are burned from the owner's ATA.
 */
import {PublicKey, SystemProgram, TransactionInstruction} from '@solana/web3.js';
import {sha256} from '@noble/hashes/sha256';
import {MPL_CORE, u64le, assetPda, collectionPda, equipPda, configPda, authorityPda, catmapPda} from '../sol-site/tx.mjs';

export const TOKEN_2022 = 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb';
export const ATA_PROGRAM = 'ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL';
export const DUST = 100_000_000n; // ĐUST has 8 decimals (Flow UFix64)
export const CU = {mint_flovatar_from_spark: 400000, build_flobot: 300000, mint_likee: 200000, set_name: 200000,
    add_story: 200000, set_position: 200000, unlock: 200000, claim_drip: 200000};
export const KIND = {flovatar: 1, flobit: 2, flobot: 3, likee: 4, pack: 5};
// registry kinds (["reg", k, chunk] / ["uniq", k, sha256])
export const REG = {flovatarCombo: 1, flovatarName: 2, flobotCombo: 3, likeeCombo: 4, likeeName: 5};
// catmap categories (programs/flovatar/src/builders.rs CAT_*; docs/EQUIP-SLOTS.md for 8–11)
export const CAT = {body: 1, hair: 2, facialHair: 3, eyes: 4, nose: 5, mouth: 6, clothing: 7, accessory: 8, hat: 9,
    eyeglasses: 10, background: 11, spark: 12, boost: 13, flobotkit: 14, fub: 15, land: 16, arms: 17, legs: 18, head: 19, face: 20};
export const CAT_NAME = Object.fromEntries(Object.entries(CAT).map(([k, v]) => [v, k]));
export const FLOVATAR_TRAITS = ['body', 'hair', 'facialHair', 'eyes', 'nose', 'mouth', 'clothing'];
export const FLOBOT_PARTS = ['body', 'head', 'arms', 'legs', 'face'];
// pause bits of builders.pause_flags
export const PAUSE = {flovatar: 1, flobot: 2, likee: 4, custom: 8, drip: 16, pack: 32};
export const UNLOCK = {'3d': 1, chat: 2};

// Anchor discriminators (IDL)
export const DISC = {
    mint_flovatar_from_spark: [190, 36, 119, 17, 181, 142, 240, 126],
    build_flobot: [166, 7, 7, 15, 214, 215, 166, 61],
    mint_likee: [132, 69, 190, 114, 157, 93, 224, 69],
    set_name: [78, 194, 111, 229, 198, 169, 162, 106],
    add_story: [223, 185, 170, 83, 148, 36, 143, 140],
    set_position: [31, 61, 82, 30, 244, 227, 93, 86],
    unlock: [101, 155, 40, 21, 158, 189, 56, 203],
    claim_drip: [240, 164, 69, 215, 125, 91, 165, 233],
};
export const ACCOUNT_DISC = {
    BuilderConfig: [121, 241, 176, 218, 107, 116, 145, 83],
    Config: [155, 12, 170, 224, 30, 250, 204, 130],
    LikeeSeries: [159, 92, 73, 166, 221, 111, 129, 215],
    RegistryChunk: [155, 27, 217, 24, 235, 49, 33, 3],
};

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

// ------------------------------------------------------------------------------------------------ borsh (args)

export const b = {
    u8: (v) => Uint8Array.of(Number(v)),
    bool: (v) => Uint8Array.of(v ? 1 : 0),
    u16: (v) => Uint8Array.of(Number(v) & 0xff, (Number(v) >> 8) & 0xff),
    u32: (v) => { const o = new Uint8Array(4); new DataView(o.buffer).setUint32(0, Number(v), true); return o; },
    u64: (v) => u64le(v),
    i64: (v) => { const o = new Uint8Array(8); new DataView(o.buffer).setBigInt64(0, BigInt(v), true); return o; },
    str: (s) => { const x = enc(s); return concat(b.u32(x.length), x); },
    vecU64: (a) => concat(b.u32(a.length), ...a.map(b.u64)),
    arrU64: (a, n) => { if (a.length !== n) { throw new Error('expected ' + n + ' values'); } return concat(...a.map(b.u64)); },
    optU64: (v) => (v == null ? Uint8Array.of(0) : concat(Uint8Array.of(1), b.u64(v))),
};

// ------------------------------------------------------------------------------------------------ PDAs

export const buildersPda = (program) => pda(program, enc('builders'));
export const rarityMapPda = (program) => pda(program, enc('raritymap'));
export const registryChunkPda = (program, regKind, chunk) => pda(program, enc('reg'), Uint8Array.of(regKind), b.u16(chunk));
export const uniqueMarkPda = (program, regKind, hash) => pda(program, enc('uniq'), Uint8Array.of(regKind), hash);
export const likeeSeriesPda = (program, series) => pda(program, enc('lseries'), b.u64(series));
export const dripVaultAuthorityPda = (program) => pda(program, enc('dripvault'));
/** spec v1.1: Flow drip starts of Flovatar ids chunk × 2500 … (u32 Unix s each, 0 = none), may be uninitialised. */
export const DRIP_START_PER_CHUNK = 2500;
export const dripStartChunkPda = (program, flovatarId) => pda(program, enc('dripstart'), b.u16(Number(BigInt(flovatarId) / BigInt(DRIP_START_PER_CHUNK))));
export const ataOf = (owner, mint, tokenProgram = TOKEN_2022) =>
    PublicKey.findProgramAddressSync([pk(owner).toBytes(), pk(tokenProgram).toBytes(), pk(mint).toBytes()], pk(ATA_PROGRAM))[0];

// ------------------------------------------------------------------------------------------------ combinations / registries

/** Flovatar.getCombinationString: B<body>H<hair>F<facialHair|x>E<eyes>N<nose>M<mouth>C<clothing> (template ids). */
export function flovatarCombination(t) {
    const v = FLOVATAR_TRAITS.map((k) => (Array.isArray(t) ? t[FLOVATAR_TRAITS.indexOf(k)] : t[k]));
    const fh = v[2] ? String(v[2]) : 'x';
    return `B${v[0]}H${v[1]}F${fh}E${v[3]}N${v[4]}M${v[5]}C${v[6]}`;
}
/** Flobot.getCombinationString: B<body>H<head>A<arms>L<legs>F<face>. */
export function flobotCombination(p) {
    const v = FLOBOT_PARTS.map((k) => (Array.isArray(p) ? p[FLOBOT_PARTS.indexOf(k)] : p[k]));
    return `B${v[0]}H${v[1]}A${v[2]}L${v[3]}F${v[4]}`;
}
/** FlovatarDustCollectible.getCombinationString: S<series> + -L<layer>_<id> for layers 2..6 with a template. */
export function likeeCombination(series, templates) {
    let s = 'S' + series;
    for (let layer = 2; layer <= 6; layer++) { const t = templates[layer - 1]; if (t && BigInt(t) !== 0n) { s += `-L${layer}_${t}`; } }
    return s;
}
/** sha256(string) and the registry value = first 8 bytes as u64 LE. */
export function regHash(s) {
    const h = sha256(enc(s));
    let v = 0n;
    for (let i = 7; i >= 0; i--) { v = (v << 8n) | BigInt(h[i]); }
    return {hash: h, value: v};
}
/** The registry chunk covering `value`: the one with the largest lo ≤ value (chunks = [{chunk, lo}]). */
export function chunkFor(chunks, value) {
    let best = null;
    for (const c of chunks) { if (BigInt(c.lo) <= value && (!best || BigInt(c.lo) >= BigInt(best.lo))) { best = c; } }
    if (!best) { throw new Error('registry not ready'); }
    return best.chunk;
}

// ------------------------------------------------------------------------------------------------ account decoders

const dv = (d) => new DataView(d.buffer, d.byteOffset, d.byteLength);
const hasDisc = (d, name) => d && d.length >= 8 && ACCOUNT_DISC[name].every((x, i) => d[i] === x);
const rdU64 = (d, o) => dv(d).getBigUint64(o, true);

/** ["reg", k, c] → {regKind, chunk, lo, hi, values (sorted BigInt[])}. Header 32 B (disc, kind u8, chunk u16, bump, lo, hi, len u32). */
export function decodeRegistryChunk(d) {
    if (!hasDisc(d, 'RegistryChunk')) { throw new Error('not a registry chunk'); }
    const v = dv(d);
    const len = v.getUint32(28, true);
    const values = [];
    for (let i = 0; i < len && 32 + i * 8 + 8 <= d.length; i++) { values.push(v.getBigUint64(32 + i * 8, true)); }
    return {regKind: d[8], chunk: v.getUint16(9, true), lo: v.getBigUint64(12, true), hi: v.getBigUint64(20, true), values};
}
export function registryHas(values, value) {
    let lo = 0, hi = values.length - 1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (values[m] === value) { return true; } if (values[m] < value) { lo = m + 1; } else { hi = m - 1; } }
    return false;
}

const PRICE_KEYS = ['flovatar_name', 'flovatar_story', 'flovatar_3d', 'flovatar_chat', 'flovatar_position', 'likee_name', 'likee_story', 'likee_position'];
/** ["builders"] BuilderConfig (IDL field order). */
export function decodeBuilderConfig(d) {
    if (!hasDisc(d, 'BuilderConfig')) { throw new Error('not the builders config'); }
    const v = dv(d);
    let o = 8;
    const out = {bump: d[o]}; o += 1;
    out.pauseFlags = v.getUint32(o, true); o += 4;
    out.registriesLocked = d[o]; o += 1;
    out.nextFlovatarId = rdU64(d, o); o += 8;
    out.nextFlobotId = rdU64(d, o); o += 8;
    out.nextLikeeId = rdU64(d, o); o += 8;
    out.prices = {};
    for (const k of PRICE_KEYS) { out.prices[k] = rdU64(d, o); o += 8; }
    out.newMintDripFromStart = d[o] === 1; o += 1;
    out.mintedFlovatars = rdU64(d, o); o += 8;
    out.mintedFlobots = rdU64(d, o); o += 8;
    out.mintedLikees = rdU64(d, o); o += 8;
    out.dripStart = v.getBigInt64(o, true); o += 8;
    out.dripRate = rdU64(d, o); o += 8;
    out.dripEnd = v.getBigInt64(o, true); o += 8;
    out.dripMaxPerDay = rdU64(d, o); o += 8;
    out.dripDay = v.getUint32(o, true); o += 4;
    out.dripDayAmount = rdU64(d, o); o += 8;
    out.dripTotal = rdU64(d, o); o += 8;
    out.dripVaultBump = d[o]; o += 1;
    out.dripUnknownStart = d.length >= o + 8 ? v.getBigInt64(o, true) : 0n; o += 8; // spec v1.1
    out.freezeFlowHeight = d.length >= o + 8 ? rdU64(d, o) : 0n; // spec v1.2: 0 = mints refused (FreezeNotRecorded)
    return out;
}
/** ["config"] Config → {dustMint, paused} (IDL layout: admin, claim_authority, treasury, dust_mint @104, snapshot_root, paused @168). */
export function decodeConfig(d) {
    if (!hasDisc(d, 'Config')) { throw new Error('not the program config'); }
    return {dustMint: new PublicKey(d.slice(104, 136)).toBase58(), paused: d[168] === 1};
}
/** ["lseries", s] → header + template records (25 B each: id u64, layer u8, max u32, minted u32, price u64). */
export function decodeLikeeSeries(d) {
    if (!hasDisc(d, 'LikeeSeries')) { throw new Error('not a Likee series'); }
    const v = dv(d);
    const h = {series: rdU64(d, 8), bump: d[16], locked: d[17] === 1, priceIncrease: rdU64(d, 18), maxMintable: v.getUint32(26, true),
        minted: v.getUint32(30, true), coreMask: d[34], count: v.getUint16(35, true)};
    h.templates = [];
    for (let i = 0; i < h.count; i++) {
        const o = 37 + i * 25;
        if (o + 25 > d.length) { break; }
        h.templates.push({id: rdU64(d, o), layer: d[o + 8], max: v.getUint32(o + 9, true), minted: v.getUint32(o + 13, true), price: rdU64(d, o + 17)});
    }
    return h;
}
/** Current Likee price = Σ current template prices of the chosen layers (Flow :976); null when a template is unknown. */
export function likeePrice(series, templates) {
    let total = 0n;
    for (let layer = 1; layer <= 8; layer++) {
        const t = templates[layer - 1];
        if (!t || BigInt(t) === 0n) { continue; }
        const r = series.templates.find((x) => x.id === BigInt(t) && x.layer === layer);
        if (!r) { return null; }
        total += r.price;
    }
    return total;
}
/** ["dripstart", c] entry of a Flovatar (u32 at 16 + (id % 2500) × 4), 0 = none / uninitialised account. */
export function dripStartEntry(d, flovatarId) {
    const o = 16 + Number(BigInt(flovatarId) % BigInt(DRIP_START_PER_CHUNK)) * 4;
    return d && d.length >= o + 4 ? dv(d).getUint32(o, true) : 0;
}
/** Token(-2022) account amount (offset 64). */
export const tokenAmount = (d) => (d && d.length >= 72 ? rdU64(d, 64) : 0n);

// ------------------------------------------------------------------------------------------------ drip (FlovatarInbox rules)

/** Flovatar.getRarityScore in 1e-8: (score − 6) × 100 / 744, commons = 6 − (r+e+l), > 6 boosts drop one of the lowest. */
export function rarityScoreE8(rare, epic, legendary) {
    let r = BigInt(rare), e = BigInt(epic), l = BigInt(legendary);
    const total = r + e + l;
    const commons = total >= 6n ? 0n : 6n - total;
    if (total > 6n) { if (r > 0n) { r -= 1n; } else if (e > 0n) { e -= 1n; } else if (l > 0n) { l -= 1n; } }
    const score = l * 125n + e * 25n + r * 5n + commons;
    return ((score > 6n ? score - 6n : 0n) * 100n * DUST) / 744n;
}
export function dripAmount(days, scoreE8, rate) {
    return (BigInt(days) * (3n * DUST + BigInt(scoreE8)) * BigInt(rate)) / DUST;
}
/**
 * What claim_drip would pay now: {days, amount} (amount in 1e-8 ĐUST); days = 0 when nothing is claimable.
 * Start (spec v1.1): the `last_drip` attribute (0 = distribution start) and the drip-start registry entry
 * (`registryStart`, 0 = none) — the later wins when both exist — else builders.dripUnknownStart (0 = unknown).
 */
export function dripPreview({lastDrip, registryStart = 0, rare = 0, epic = 0, legendary = 0, now, builders}) {
    const attr = lastDrip == null ? null : (Number(lastDrip) === 0 ? Number(builders.dripStart) : Number(lastDrip));
    const reg = Number(registryStart || 0);
    let last = attr != null && reg ? Math.max(attr, reg) : (attr != null ? attr : (reg || Number(builders.dripUnknownStart || 0)));
    if (!last) { return {days: 0, amount: 0n, unknown: true}; }
    let t = Number(now);
    if (Number(builders.dripEnd) > 0) { t = Math.min(t, Number(builders.dripEnd)); }
    const diff = t - last;
    if (diff <= 86400) { return {days: 0, amount: 0n, next: last + 86400 + 1}; }
    const days = Math.floor(diff / 86400);
    return {days, amount: dripAmount(days, rarityScoreE8(rare, epic, legendary), builders.dripRate)};
}

/** 1e-8 units → "1,234.5" (trailing zeros dropped). */
export function formatDust(v, maxFrac = 2) {
    const n = BigInt(v);
    const neg = n < 0n;
    const a = neg ? -n : n;
    const whole = (a / DUST).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    let frac = (a % DUST).toString().padStart(8, '0').slice(0, maxFrac).replace(/0+$/, '');
    return (neg ? '-' : '') + whole + (frac ? '.' + frac : '');
}
export function parseDust(s) {
    const m = String(s).trim().replace(/,/g, '').match(/^(\d+)(?:\.(\d{0,8}))?$/);
    if (!m) { throw new Error('bad amount'); }
    return BigInt(m[1]) * DUST + BigInt((m[2] || '').padEnd(8, '0'));
}

// ------------------------------------------------------------------------------------------------ instructions

const meta = (pubkey, isWritable = false, isSigner = false) => ({pubkey: pk(pubkey), isWritable, isSigner});
const ix = (program, name, keys, ...args) => new TransactionInstruction({programId: pk(program), keys, data: concat(Uint8Array.from(DISC[name]), ...args)});

/**
 * mint_flovatar_from_spark. `traits` = template ids [body, hair, facialHair (0 none), eyes, nose, mouth, clothing];
 * boostIds / optionalIds = Flobit flow ids (remaining accounts, writable: boosts first, then optional Flobits).
 */
export function mintFlovatarIx({program, owner, nextId, sparkId, traits, boostIds = [], optionalIds = [], comboChunk}) {
    const t = traits.map((x) => BigInt(x || 0));
    const {hash} = regHash(flovatarCombination(t));
    const asset = assetPda(program, KIND.flovatar, nextId);
    const keys = [
        meta(owner, true, true), meta(configPda(program)), meta(buildersPda(program), true), meta(authorityPda(program)),
        meta(asset, true), meta(equipPda(program, asset)), meta(collectionPda(program, KIND.flovatar), true),
        meta(collectionPda(program, KIND.flobit), true), meta(catmapPda(program)), meta(rarityMapPda(program)),
        meta(registryChunkPda(program, REG.flovatarCombo, comboChunk)), meta(uniqueMarkPda(program, REG.flovatarCombo, hash), true),
        meta(assetPda(program, KIND.flobit, sparkId), true), meta(MPL_CORE), meta(SystemProgram.programId),
        ...boostIds.map((id) => meta(assetPda(program, KIND.flobit, id), true)),
        ...optionalIds.map((id) => meta(assetPda(program, KIND.flobit, id), true)),
    ];
    return ix(program, 'mint_flovatar_from_spark', keys, b.u64(sparkId), b.arrU64(t, 7), b.vecU64(boostIds), b.vecU64(optionalIds));
}

/** build_flobot. `parts` = template ids [body, head, arms, legs, face]; kitIds 1 or 5 kits; optional background Flobit. */
export function buildFlobotIx({program, owner, nextId, kitIds, parts, backgroundId = null, comboChunk}) {
    const p = parts.map((x) => BigInt(x));
    const {hash} = regHash(flobotCombination(p));
    const asset = assetPda(program, KIND.flobot, nextId);
    const keys = [
        meta(owner, true, true), meta(configPda(program)), meta(buildersPda(program), true), meta(authorityPda(program)),
        meta(asset, true), meta(equipPda(program, asset)), meta(collectionPda(program, KIND.flobot), true),
        meta(collectionPda(program, KIND.flobit), true), meta(catmapPda(program)), meta(rarityMapPda(program)),
        meta(registryChunkPda(program, REG.flobotCombo, comboChunk)), meta(uniqueMarkPda(program, REG.flobotCombo, hash), true),
        meta(MPL_CORE), meta(SystemProgram.programId),
        ...kitIds.map((id) => meta(assetPda(program, KIND.flobit, id), true)),
        ...(backgroundId == null ? [] : [meta(assetPda(program, KIND.flobit, backgroundId), true)]),
    ];
    return ix(program, 'build_flobot', keys, b.vecU64(kitIds), b.arrU64(p, 5), b.optU64(backgroundId));
}

/** mint_likee. `templates` = 8 template ids (index = layer − 1, 0 empty); maxPrice in 1e-8 ĐUST (burn guard). */
export function mintLikeeIx({program, owner, nextId, series, templates, maxPrice, comboChunk, dustMint}) {
    const t = templates.map((x) => BigInt(x || 0));
    const {hash} = regHash(likeeCombination(series, t));
    const keys = [
        meta(owner, true, true), meta(configPda(program)), meta(buildersPda(program), true), meta(authorityPda(program)),
        meta(assetPda(program, KIND.likee, nextId), true), meta(collectionPda(program, KIND.likee), true),
        meta(likeeSeriesPda(program, series), true), meta(registryChunkPda(program, REG.likeeCombo, comboChunk)),
        meta(uniqueMarkPda(program, REG.likeeCombo, hash), true), meta(dustMint, true), meta(ataOf(owner, dustMint), true),
        meta(TOKEN_2022), meta(MPL_CORE), meta(SystemProgram.programId),
    ];
    return ix(program, 'mint_likee', keys, b.u64(series), b.arrU64(t, 8), b.u64(maxPrice));
}

const hostKind = (kind) => { const k = typeof kind === 'number' ? kind : KIND[kind]; if (k !== 1 && k !== 4) { throw new Error('Flovatar or Likee only'); } return k; };
const customKeys = (program, owner, k, assetId, dustMint) => [
    meta(owner, true, true), meta(configPda(program)), meta(buildersPda(program)), meta(authorityPda(program)),
    meta(assetPda(program, k, assetId), true), meta(collectionPda(program, k), true),
];
const burnKeys = (owner, dustMint) => [meta(dustMint, true), meta(ataOf(owner, dustMint), true), meta(TOKEN_2022), meta(MPL_CORE), meta(SystemProgram.programId)];

/** set_name (once, 3..31 characters, unique per collection; burns the name price). */
export function setNameIx({program, owner, kind, assetId, name, nameChunk, dustMint}) {
    const k = hostKind(kind);
    const reg = k === 1 ? REG.flovatarName : REG.likeeName;
    const {hash} = regHash(name);
    const keys = [...customKeys(program, owner, k, assetId), meta(registryChunkPda(program, reg, nameChunk)),
        meta(uniqueMarkPda(program, reg, hash), true), ...burnKeys(owner, dustMint)];
    return ix(program, 'set_name', keys, b.u8(k), b.u64(assetId), b.str(name));
}
export function addStoryIx({program, owner, kind, assetId, text, dustMint}) {
    const k = hostKind(kind);
    return ix(program, 'add_story', [...customKeys(program, owner, k, assetId), ...burnKeys(owner, dustMint)], b.u8(k), b.u64(assetId), b.str(text));
}
/** lat/lon in degrees (string or number) → e8 integers. */
export function toE8(deg) {
    const m = String(deg).trim().match(/^(-?)(\d{1,3})(?:\.(\d{0,8}))?$/);
    if (!m) { throw new Error('bad coordinate'); }
    const v = BigInt(m[2]) * 100000000n + BigInt((m[3] || '').padEnd(8, '0'));
    return m[1] ? -v : v;
}
export function setPositionIx({program, owner, kind, assetId, lat, lon, dustMint}) {
    const k = hostKind(kind);
    const la = toE8(lat), lo = toE8(lon);
    if (la < -9000000000n || la > 9000000000n || lo < -18000000000n || lo > 18000000000n) { throw new Error('coordinates out of range'); }
    return ix(program, 'set_position', [...customKeys(program, owner, k, assetId), ...burnKeys(owner, dustMint)], b.u8(k), b.u64(assetId), b.i64(la), b.i64(lo));
}
export function unlockIx({program, owner, assetId, what, dustMint}) {
    const w = typeof what === 'number' ? what : UNLOCK[what];
    if (w !== 1 && w !== 2) { throw new Error('unlock 3d or chat'); }
    return ix(program, 'unlock', [...customKeys(program, owner, 1, assetId), ...burnKeys(owner, dustMint)], b.u8(1), b.u64(assetId), b.u8(w));
}

/** Associated-token-account create (idempotent) for Token-2022: ATA program instruction 1. */
export function createAtaIdempotentIx({payer, owner, mint}) {
    return new TransactionInstruction({
        programId: pk(ATA_PROGRAM),
        keys: [meta(payer, true, true), meta(ataOf(owner, mint), true), meta(owner), meta(mint), meta(SystemProgram.programId), meta(TOKEN_2022)],
        data: Uint8Array.of(1),
    });
}
/**
 * claim_drip (permissionless; pays the CURRENT owner). The owner's ĐUST account must exist: prepend
 * createAtaIdempotentIx. Spec v1.1: + drip_start_chunk ["dripstart", id / 2500] after the Flovatar collection.
 */
export function claimDripIx({program, payer, owner, flovatarId, dustMint}) {
    const vaultAuth = dripVaultAuthorityPda(program);
    const keys = [
        meta(payer, true, true), meta(owner), meta(configPda(program)), meta(buildersPda(program), true), meta(authorityPda(program)),
        meta(assetPda(program, KIND.flovatar, flovatarId), true), meta(collectionPda(program, KIND.flovatar), true),
        meta(dripStartChunkPda(program, flovatarId)), meta(vaultAuth),
        meta(ataOf(vaultAuth, dustMint), true), meta(ataOf(owner, dustMint), true), meta(dustMint), meta(TOKEN_2022), meta(MPL_CORE),
        meta(SystemProgram.programId),
    ];
    return ix(program, 'claim_drip', keys, b.u64(flovatarId));
}

/**
 * Name check of set_name (spec v1.2, Flow String.length): 3..31 grapheme clusters, no control characters, UTF-8 bytes
 * ≤ 64 (Flovatar) / 31 (Likee). Returns '' when fine, else the reason.
 */
export function nameProblem(name, kind = 1) {
    const n = String(name);
    if (n !== n.trim()) { return 'No spaces at the start or the end.'; }
    if (/\p{Cc}/u.test(n)) { return 'No line breaks, tabs or other control characters.'; }
    const graphemes = typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter(undefined, {granularity: 'grapheme'}).segment(n)].length : [...n].length;
    if (graphemes < 3 || graphemes > 31) { return 'Names are 3 to 31 characters.'; }
    if (te.encode(n).length > (Number(kind) === 4 || kind === 'likee' ? 31 : 64)) { return 'That name is too long.'; }
    return '';
}

/** Messages for the builders' program errors (IDL codes 6053–6088). */
export const BUILDER_ERRORS = {
    6053: 'The builder is paused right now. Try again later.',
    6054: 'This combination is not valid.',
    6055: 'A part is in the wrong category.',
    6056: 'A part is from another series.',
    6057: 'A template’s rarity is not known on Solana yet.',
    6058: 'The boosts don’t match the rare / epic / legendary traits you picked.',
    6059: 'Use 1 kit, or 5 kits of the same rarity (5 rare kits are not allowed).',
    6060: 'The kit’s rarity is too low for these parts.',
    6061: 'Someone already has this combination. Try another one.',
    6062: 'That name is taken.',
    6063: 'The registry changed. Reload and try again.',
    6064: 'The builder is not ready yet.',
    6067: 'Only the owner can do that.',
    6068: 'One of the Flobits is not a Flovatar Flobit.',
    6069: 'The same Flobit was picked twice.',
    6070: 'Two Flobits for the same slot.',
    6071: 'The name is already set (it can be set once).',
    6072: 'Names are 3 to 31 characters.',
    6073: 'A story is 1 to 300 characters.',
    6074: 'That position is not valid.',
    6075: 'Already unlocked.',
    6076: 'The price went up in the meantime. Check it and try again.',
    6077: 'This series is not open yet.',
    6078: 'A template does not fit its layer.',
    6079: 'Sold out.',
    6080: 'Nothing to claim yet (more than one day must pass since the last claim).',
    6081: 'This Flovatar’s drip start is unknown.',
    6082: 'The drip vault is empty right now.',
    6083: 'Today’s drip limit is reached. Try again tomorrow (UTC).',
    6084: 'The ĐUST account does not belong to the owner.',
    6089: 'The drip start changed. Reload and try again.',
    6090: 'The Solana builders open once the Flow mint has closed.',
    6091: 'This item’s data can’t be read. Reload and try again.',
};
