#!/usr/bin/env node
// Live DEVNET check of the Solana site's Flobit Upgrader transactions (resources/js/sol-upgrader/tx.mjs): the page's own
// builders do commit → wait for ORAO → reveal with a test wallet (keypair file given by path, never in the repo).
// Refuses any cluster but devnet (genesis hash). Prints signatures, sizes and the Flobit received.
//
//   SOL_RPC=<devnet rpc> node bin/sol-upgrader-e2e.mjs --keypair <path> --program UPGz… --flovatar DcB6… --ids 1,2,…(10)
import fs from 'node:fs';
import crypto from 'node:crypto';
import {Connection, Keypair, PublicKey, TransactionMessage, VersionedTransaction, ComputeBudgetProgram} from '@solana/web3.js';
import * as U from '../resources/js/sol-upgrader/tx.mjs';

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const url = process.env.SOL_RPC || 'https://api.devnet.solana.com';
const conn = new Connection(url, 'confirmed');
const program = opt('--program'), flovatar = opt('--flovatar');
const ids = (opt('--ids') || '').split(',').filter(Boolean).map((x) => BigInt(x));
const user = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync(opt('--keypair'), 'utf8'))));
const log = (s) => console.log(String(s).split(url).join('<RPC>'));
const data = async (k) => { const a = await conn.getAccountInfo(new PublicKey(k), 'confirmed'); return a ? Uint8Array.from(a.data) : null; };

async function send(ixs, units, label) {
    const {blockhash} = await conn.getLatestBlockhash('confirmed');
    const msg = new TransactionMessage({payerKey: user.publicKey, recentBlockhash: blockhash,
        instructions: [ComputeBudgetProgram.setComputeUnitLimit({units}), ...ixs]}).compileToV0Message([]);
    const tx = new VersionedTransaction(msg);
    tx.sign([user]);
    const raw = tx.serialize();
    const sim = await conn.simulateTransaction(tx, {sigVerify: false, commitment: 'confirmed'});
    if (sim.value.err) { throw new Error(label + ' simulation ' + JSON.stringify(sim.value.err) + ' ' + (sim.value.logs || []).slice(-4).join(' | ')); }
    const sig = await conn.sendRawTransaction(raw, {skipPreflight: true});
    for (let i = 0; i < 40; i++) {
        await new Promise((r) => setTimeout(r, 1500));
        const st = (await conn.getSignatureStatuses([sig])).value[0];
        if (st && st.confirmationStatus !== 'processed') {
            if (st.err) { throw new Error(label + ' failed ' + sig); }
            log(`${label}: ${sig} (v0, ${msg.addressTableLookups.length} lookups, ${raw.length} B, ${sim.value.unitsConsumed} CU)`);
            return sig;
        }
    }
    throw new Error(label + ' not confirmed');
}

if ((await conn.getGenesisHash()) !== 'EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG') { throw new Error('devnet only'); }
const cfg = U.decodeConfig(await data(U.configPda(program)));
const [cm, rm, ns] = await Promise.all([data(cfg.catmap), data(cfg.raritymap), data(U.ORAO_NETWORK_STATE)]);
const comps = [];
for (const id of ids) {
    const a = U.coreAttributes(await data(U.flobitPda(flovatar, id)));
    comps.push({id: String(id), templateId: Number(a.attributes.template_id)});
}
const plan = U.planUpgrade(comps, cm, rm);
if (plan.error) { throw new Error(plan.error); }
const pool = U.decodePool(await data(U.poolPda(program, plan.series, plan.outRarity)));
const treasury = new PublicKey(ns.slice(40, 72));
const c = U.commitIx({program, flovatarProgram: flovatar, owner: user.publicKey, series: plan.series, outRarity: plan.outRarity, ids,
    ticket: pool.nextTicket, nonce: crypto.randomBytes(32), dustMint: cfg.dustMint, treasury});
await send([c.ix], U.CU.commit, `commit (series ${plan.series}, ${U.rarityName(plan.inRarity)} -> ${U.rarityName(plan.outRarity)}, category ${plan.category}) ticket ${pool.nextTicket}`);
const t0 = Date.now();
let r = null;
while (!r && Date.now() - t0 < 120000) { await new Promise((res) => setTimeout(res, 1500)); r = U.decodeRandomness(await data(c.randomness), c.seed); }
if (!r) { throw new Error('ORAO did not answer in 120 s'); }
log(`ORAO fulfilled in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
for (;;) {
    const p = U.decodePool(await data(U.poolPda(program, plan.series, plan.outRarity)));
    const headKey = U.requestPda(program, U.poolPda(program, plan.series, plan.outRarity), p.head);
    const hq = await data(headKey);
    if (!hq) { break; }
    const q = U.decodeRequest(hq);
    const d = U.nextDraw(p, q, U.decodeRandomness(await data(q.randomnessAccount), q.seed));
    if (!d) { throw new Error('a request ahead is not fulfilled yet'); }
    await send([U.revealIx({program, flovatarProgram: flovatar, payer: user.publicKey, requestKey: headKey, request: q, assetId: d.id})], U.CU.reveal,
        `reveal ticket ${p.head}: Flobit ${d.id} (pool entry ${d.index}, ${d.candidates} candidates) -> ${q.owner}`);
    if (headKey.toBase58() === c.request) {
        const got = U.coreAttributes(await data(U.flobitPda(flovatar, d.id)));
        const info = U.templateInfo(cm, rm, got.attributes.template_id);
        log(`received Flobit ${d.id}: owner ${got.owner}, template ${got.attributes.template_id}, ${U.rarityName(info.rarity)}, series ${info.series}, category ${info.category}`);
        break;
    }
}
process.exit(0);
