// Psyche Likee background — DEVNET end-to-end with the site's own transaction builders (resources/js/sol-site/tx.mjs),
// against the rehearsal flovatar program DcB6… (feat/likee-background). Devnet only (genesis check).
//   node tests/e2e/sol-likee-background-devnet.mjs <likeeId> <bg1> <bg2> <hatFlobitId|0>
// Wallets: QA keypairs ~/secure/solana-migration/keys/qa/psyche-bg-{a,b}.json (created if missing, 0600), funded from
// the devnet deployer. Steps: negative hat, equip bg1, swap -> bg2, gift Likee a -> b, old owner can't unequip,
// b unequips (bg2 -> b), b re-equips bg2 (left equipped for the page check). Prints JSON with every signature.
import fs from 'node:fs';
import os from 'node:os';
import {Connection, Keypair, PublicKey, SystemProgram, TransactionMessage, VersionedTransaction} from '@solana/web3.js';
import {equipHostIx, transferIx, buildTx, assetPda, collectionPda, equipPda, CU} from '../../resources/js/sol-site/tx.mjs';

const PROGRAM = new PublicKey('DcB6jyRKMmwVqp8Wm8nfFUyhNy9pjYokqxP1NzGa9obz');
const GENESIS = 'EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG';
const K = `${os.homedir()}/secure/solana-migration/keys`;
const read = (f) => Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync(f, 'utf8'))));
const qa = (name) => {
    const f = `${K}/qa/psyche-bg-${name}.json`;
    if (!fs.existsSync(f)) {
        fs.mkdirSync(`${K}/qa`, {recursive: true, mode: 0o700});
        fs.writeFileSync(f, JSON.stringify(Array.from(Keypair.generate().secretKey)), {mode: 0o600});
    }
    return read(f);
};
const [likee, bg1, bg2, hat] = process.argv.slice(2).map((x) => (/^\d+$/.test(x || '') ? BigInt(x) : 0n));
const conn = new Connection(process.env.HELIUS_DEVNET_RPC || 'https://api.devnet.solana.com', 'confirmed');
const out = {program: PROGRAM.toBase58(), likee: likee.toString(), steps: []};
const owner = async (kind, id) => new PublicKey((await conn.getAccountInfo(assetPda(PROGRAM, kind, id), 'confirmed')).data.subarray(1, 33));
const attrs = async (kind, id) => {
    const d = (await conn.getAccountInfo(assetPda(PROGRAM, kind, id), 'confirmed')).data;
    return Buffer.from(d).toString('latin1');
};

async function send(label, payer, signers, ixs, units, expectErr = null) {
    const {blockhash, lastValidBlockHeight} = await conn.getLatestBlockhash('confirmed');
    const tx = buildTx({payer: payer.publicKey, blockhash, instructions: ixs, units});
    tx.sign(signers);
    const sim = await conn.simulateTransaction(tx, {sigVerify: true, commitment: 'confirmed'});
    if (expectErr) {
        const logs = (sim.value.logs || []).join('\n');
        const ok = !!sim.value.err && logs.includes(expectErr);
        out.steps.push({label, expected: expectErr, ok, simulated: true, err: JSON.stringify(sim.value.err)});
        return ok;
    }
    if (sim.value.err) { throw new Error(`${label} simulation: ${JSON.stringify(sim.value.err)} ${(sim.value.logs || []).slice(-4).join(' | ')}`); }
    const sig = await conn.sendRawTransaction(tx.serialize(), {skipPreflight: true, maxRetries: 3});
    for (let i = 0; i < 60; i++) {
        await new Promise((r) => setTimeout(r, 1500));
        const st = (await conn.getSignatureStatuses([sig])).value[0];
        if (st && (st.confirmationStatus === 'confirmed' || st.confirmationStatus === 'finalized')) {
            if (st.err) { throw new Error(`${label} failed ${sig}`); }
            out.steps.push({label, sig, cu: sim.value.unitsConsumed, ok: true});
            return sig;
        }
        if ((await conn.getBlockHeight('confirmed')) > lastValidBlockHeight) { break; }
    }
    throw new Error(`${label}: not confirmed`);
}

async function fund(deployer, to, sol) {
    if ((await conn.getBalance(to, 'confirmed')) >= sol * 1e9 / 2) { return; }
    const {blockhash} = await conn.getLatestBlockhash('confirmed');
    const msg = new TransactionMessage({payerKey: deployer.publicKey, recentBlockhash: blockhash, instructions: [SystemProgram.transfer({fromPubkey: deployer.publicKey, toPubkey: to, lamports: Math.round(sol * 1e9)})]}).compileToV0Message();
    const tx = new VersionedTransaction(msg);
    tx.sign([deployer]);
    const sig = await conn.sendRawTransaction(tx.serialize());
    await conn.confirmTransaction(sig, 'confirmed');
    out.steps.push({label: `fund ${to.toBase58()} ${sol} SOL`, sig, ok: true});
}

async function main() {
    if ((await conn.getGenesisHash()) !== GENESIS) { throw new Error('not devnet'); }
    const deployer = read(`${K}/devnet-deployer.json`);
    const a = qa('a');
    const b = qa('b');
    out.a = a.publicKey.toBase58();
    out.b = b.publicKey.toBase58();
    if (process.argv[2] === 'wallets') { console.log(JSON.stringify({a: out.a, b: out.b})); return; }
    if (process.argv[2] === 'give') {
        // node … give <likeeId> <toPubkey>: b gifts the Likee (with its worn background) to a page QA wallet + 0.05 SOL
        const id = BigInt(process.argv[3]);
        const to = new PublicKey(process.argv[4]);
        await fund(deployer, to, 0.05);
        await send('gift Likee b -> page QA wallet', b, [b], [transferIx({asset: assetPda(PROGRAM, 4, id), collection: collectionPda(PROGRAM, 4), owner: b.publicKey, newOwner: to})], CU.transfer);
        console.log(JSON.stringify(out));
        return;
    }
    await fund(deployer, a.publicKey, 0.2);
    await fund(deployer, b.publicKey, 0.2);
    const eq = (who, flobit, equip, prev = null) => equipHostIx({program: PROGRAM, owner: who.publicKey, hostKind: 'collectible', hostId: likee, flobitId: flobit, equip, prevFlobitId: prev});
    const check = (label, ok, detail) => out.steps.push({label, ok: !!ok, detail});
    if (hat) { await send('negative: a hat on a Likee', a, [a], [eq(a, hat, true)], CU.equip, 'NotWearable'); }
    await send('negative: b equips on a\'s Likee', b, [b], [equipHostIx({program: PROGRAM, owner: b.publicKey, hostKind: 'collectible', hostId: likee, flobitId: bg1, equip: true})], CU.equip, 'NotFlovatarOwner');
    await send('equip bg1 (a)', a, [a], [eq(a, bg1, true)], CU.equip);
    check('bg1 escrowed in the Likee equip PDA', (await owner(2, bg1)).equals(equipPda(PROGRAM, assetPda(PROGRAM, 4, likee))));
    check('Likee has eq:' + bg1, (await attrs(4, likee)).includes('eq:' + bg1));
    await send('swap bg1 -> bg2 (a)', a, [a], [eq(a, bg2, true, bg1)], CU.swap);
    check('bg1 back to a', (await owner(2, bg1)).equals(a.publicKey));
    check('bg2 escrowed', (await owner(2, bg2)).equals(equipPda(PROGRAM, assetPda(PROGRAM, 4, likee))));
    await send('gift Likee a -> b (site transferIx)', a, [a], [transferIx({asset: assetPda(PROGRAM, 4, likee), collection: collectionPda(PROGRAM, 4), owner: a.publicKey, newOwner: b.publicKey})], CU.transfer);
    check('b owns the Likee, background still on it', (await owner(4, likee)).equals(b.publicKey) && (await attrs(4, likee)).includes('eq:' + bg2));
    await send('negative: old owner a unequips', a, [a], [eq(a, bg2, false)], CU.unequip, 'NotFlovatarOwner');
    await send('unequip bg2 (b)', b, [b], [eq(b, bg2, false)], CU.unequip);
    check('bg2 went to the CURRENT owner b', (await owner(2, bg2)).equals(b.publicKey));
    await send('re-equip bg2 (b, left on for the page)', b, [b], [eq(b, bg2, true)], CU.equip);
    out.ok = out.steps.every((s) => s.ok);
    console.log(JSON.stringify(out, null, 1));
}
main().catch((e) => { out.error = String(e.message || e); out.ok = false; console.log(JSON.stringify(out, null, 1)); process.exit(1); });
