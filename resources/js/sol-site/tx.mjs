/**
 * Solana site: transaction builders for the owner's actions on an item page (docs/SOLANA-SITE.md §F4). Pure module (no
 * window): node tests import it (tests/js/sol-site.test.mjs).
 *
 *  - equip / swap / unequip = the flovatar program's `equip_host` / `unequip_host` (host kind 1 Flovatar, 3 Flobot,
 *    4 Psyche Likee: background only, any series), typed
 *    slots with Flow's rules (docs/EQUIP-SLOTS.md): the Flobit's template category must be a slot of the host and its
 *    series must match; an occupied slot is a SWAP (`prev_flobit` = the Flobit in that slot goes back to the owner in the
 *    same instruction, like Flow's setHat); unequip takes no prev.
 *  - gift = mpl-core TransferV1 of the asset to another wallet (a Flovatar keeps its worn Flobits: they belong to its
 *    equip PDA, which follows the asset).
 * Every transaction: one instruction + a compute limit, v0 message WITHOUT lookup table (Phantom social / Privy accounts
 * can't sign ALT transactions), owner = fee payer, ≤ 1,232 bytes.
 */
import {PublicKey, SystemProgram, TransactionInstruction, TransactionMessage, VersionedTransaction, ComputeBudgetProgram} from '@solana/web3.js';

export const MPL_CORE = 'CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d';
export const KIND = {flovatar: 1, flobit: 2, flobot: 3, collectible: 4, pack: 5};
export const CATEGORY = {accessory: 8, hat: 9, eyeglasses: 10, background: 11};
export const SLOT_OF_CATEGORY = {8: 'accessory', 9: 'hat', 10: 'eyeglasses', 11: 'background'};
// collectible = Psyche Likee: one background, any series (program feat/likee-background; the page offers it only where
// the instance has it: SolSite clientConfig hostSlots.collectible, env SOLANA_LIKEE_BACKGROUND)
export const HOST_SLOTS = {flovatar: ['accessory', 'hat', 'eyeglasses', 'background'], flobot: ['background'], collectible: ['background']};
// Anchor discriminators (target/idl/flovatar.json)
export const DISC = {
    equip_host: [216, 210, 96, 161, 250, 165, 157, 41],
    unequip_host: [185, 88, 205, 29, 175, 71, 130, 189],
};
// measured on devnet (docs/EQUIP-SLOTS.md: equip 111–115k, swap 128–133k, unequip 106k): + margin
export const CU = {equip: 150000, swap: 170000, unequip: 140000, transfer: 60000};
export const MAX_TX = 1232;

const enc = (s) => new TextEncoder().encode(s);

export function u64le(v) {
    let n = BigInt(v);
    if (n < 0n || n > 0xFFFFFFFFFFFFFFFFn) { throw new Error('u64 out of range'); }
    const out = new Uint8Array(8);
    for (let i = 0; i < 8; i++) { out[i] = Number(n & 0xFFn); n >>= 8n; }
    return out;
}

const concat = (...parts) => {
    const len = parts.reduce((a, p) => a + p.length, 0);
    const out = new Uint8Array(len);
    let o = 0;
    for (const p of parts) { out.set(p, o); o += p.length; }
    return out;
};

const pk = (k) => (k instanceof PublicKey ? k : new PublicKey(k));
const pda = (program, ...seeds) => PublicKey.findProgramAddressSync(seeds, pk(program))[0];

export const assetPda = (program, kind, id) => pda(program, enc('asset'), Uint8Array.of(typeof kind === 'number' ? kind : KIND[kind]), u64le(id));
export const collectionPda = (program, kind) => pda(program, enc('collection'), Uint8Array.of(typeof kind === 'number' ? kind : KIND[kind]));
export const equipPda = (program, hostAsset) => pda(program, enc('equip'), pk(hostAsset).toBytes());
export const configPda = (program) => pda(program, enc('config'));
export const authorityPda = (program) => pda(program, enc('authority'));
export const catmapPda = (program) => pda(program, enc('catmap'));

/**
 * Plan an equip with the program's rules. `slots` = {slot: {flobit_id}} worn now; `flobit` = {flow_id, slot, templateSeries}.
 * Returns {slot, prev} (prev = Flobit id to swap out, or null) or throws with the program's error name.
 */
export function planEquip(hostKind, hostSeries, slots, flobit) {
    const slot = flobit && flobit.slot;
    if (!slot || !(HOST_SLOTS[hostKind] || []).includes(slot)) { throw new Error('NotWearable'); }
    const want = hostKind === 'flovatar' ? Number(hostSeries || 1) : 1;
    // Psyche Likee: any series (Likee and Flobit series are different numberings, Flow setBackground has no series rule)
    if (hostKind !== 'collectible' && flobit.templateSeries != null && Number(flobit.templateSeries) !== want) { throw new Error('WrongSeries'); }
    const cur = slots && slots[slot];
    if (cur && String(cur.flobit_id) === String(flobit.flow_id)) { throw new Error('AlreadyWorn'); }
    return {slot, prev: cur ? String(cur.flobit_id) : null};
}

/** equip_host (equip = true) / unequip_host. prevFlobitId only for a swap into an occupied slot. */
export function equipHostIx({program, owner, payer = owner, hostKind, hostId, flobitId, equip, prevFlobitId = null}) {
    if (!equip && prevFlobitId != null) { throw new Error('unequip takes no prev Flobit'); }
    const kind = typeof hostKind === 'number' ? hostKind : KIND[hostKind];
    if (kind !== 1 && kind !== 3 && kind !== 4) { throw new Error('host must be a Flovatar, a Flobot or a Psyche Likee'); }
    const prog = pk(program);
    const host = assetPda(prog, kind, hostId);
    return new TransactionInstruction({
        programId: prog,
        keys: [
            {pubkey: pk(owner), isSigner: true, isWritable: false},
            {pubkey: pk(payer), isSigner: true, isWritable: true},
            {pubkey: configPda(prog), isSigner: false, isWritable: false},
            {pubkey: authorityPda(prog), isSigner: false, isWritable: false},
            {pubkey: host, isSigner: false, isWritable: true},
            {pubkey: assetPda(prog, 2, flobitId), isSigner: false, isWritable: true},
            {pubkey: equipPda(prog, host), isSigner: false, isWritable: false},
            {pubkey: collectionPda(prog, kind), isSigner: false, isWritable: true},
            {pubkey: collectionPda(prog, 2), isSigner: false, isWritable: true},
            {pubkey: new PublicKey(MPL_CORE), isSigner: false, isWritable: false},
            {pubkey: SystemProgram.programId, isSigner: false, isWritable: false},
            {pubkey: catmapPda(prog), isSigner: false, isWritable: false},
            // prev_flobit: Option (Anchor: the program id stands for None)
            prevFlobitId != null
                ? {pubkey: assetPda(prog, 2, prevFlobitId), isSigner: false, isWritable: true}
                : {pubkey: prog, isSigner: false, isWritable: false},
        ],
        data: concat(Uint8Array.from(equip ? DISC.equip_host : DISC.unequip_host), Uint8Array.of(kind), u64le(hostId), u64le(flobitId)),
    });
}

/** mpl-core TransferV1 (instruction 14, compression_proof None). Optional accounts = the mpl-core program id. */
export function transferIx({asset, collection, owner, payer = owner, newOwner}) {
    const core = new PublicKey(MPL_CORE);
    return new TransactionInstruction({
        programId: core,
        keys: [
            {pubkey: pk(asset), isSigner: false, isWritable: true},
            {pubkey: collection ? pk(collection) : core, isSigner: false, isWritable: false},
            {pubkey: pk(payer), isSigner: true, isWritable: true},
            {pubkey: pk(owner), isSigner: true, isWritable: false},
            {pubkey: pk(newOwner), isSigner: false, isWritable: false},
            {pubkey: core, isSigner: false, isWritable: false}, // system_program: not needed
            {pubkey: core, isSigner: false, isWritable: false}, // log_wrapper: none
        ],
        data: Uint8Array.of(14, 0),
    });
}

/** Unsigned v0 transaction, no lookup table, owner pays. Throws when it would not fit in 1,232 bytes. */
export function buildTx({payer, blockhash, instructions, units}) {
    const ixs = [ComputeBudgetProgram.setComputeUnitLimit({units}), ...instructions];
    const msg = new TransactionMessage({payerKey: pk(payer), recentBlockhash: blockhash, instructions: ixs}).compileToV0Message([]);
    const tx = new VersionedTransaction(msg);
    if (tx.serialize().length > MAX_TX) { throw new Error('transaction too large'); }
    return tx;
}

/** Human message for the program errors a user can hit (codes from the flovatar IDL). */
export const PROGRAM_ERRORS = {
    6003: 'Equipping is paused right now. Try again later.',
    6015: 'The Flobit and the host must belong to the same wallet.',
    6022: 'Only the owner of this item can do that.',
    6023: 'You don’t own that Flobit any more.',
    // 6046–6051: the slot errors' codes in the current program (were 6040–6045 before later variants were added
    // above them; checked on devnet DcB6…: a hat on a Likee fails with 6047 NotWearable)
    6046: 'This Flobit’s template is not known on Solana yet.',
    6047: 'This Flobit can’t be worn here.',
    6048: 'This Flobit is from another series.',
    6049: 'That slot is taken: swap it instead.',
    6050: 'The slot changed in the meantime. Reload and try again.',
    6051: 'Two Flobits sit in that slot. Remove one first.',
    6093: 'This Likee has a background layer: a Flovatar background takes that place.',
};

export function errorMessage(err) {
    const s = String((err && (err.message || err)) || '');
    const m = s.match(/custom program error: 0x([0-9a-f]+)/i) || s.match(/"Custom":\s*(\d+)/);
    if (m) {
        const code = m[0].includes('0x') ? parseInt(m[1], 16) : Number(m[1]);
        if (PROGRAM_ERRORS[code]) { return PROGRAM_ERRORS[code]; }
    }
    if (/User rejected|rejected the request|cancel/i.test(s)) { return 'You cancelled the signature.'; }
    if (/insufficient|0x1\b|lamports/i.test(s)) { return 'Not enough SOL in this wallet for the network fee.'; }
    return s.length > 180 ? s.slice(0, 180) + '…' : (s || 'Something went wrong.');
}
