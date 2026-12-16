// ?mock=1 demo of the Solana FUB pages (docs/SOLANA-FUB.md §Demo). Everything here is fake and stays in the browser:
// a demo wallet, a demo chain that applies the SAME state changes as the program (plan.mjs applyOp, incl. the manifest
// chain) and a demo draft store. Nothing is signed with a real key, nothing is sent, the site API is never called.
// The page shows a "Demo" banner whenever this module is in use.
import {Buffer} from 'buffer';
import {PublicKey, Keypair} from '@solana/web3.js';
import * as C from './client.mjs';
import {nextOp, applyOp, afterOp} from './plan.mjs';
import {sha256, hex} from './sha256.mjs';

export const DEMO_WALLET = 'DemoCreator1111111111111111111111111111111';
export const DEMO_BUYER = 'DemoBuyer11111111111111111111111111111111';
const enc = (s) => new TextEncoder().encode(s);
const shaHex = (s) => hex(sha256(typeof s === 'string' ? enc(s) : s));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** The FubState right after fub_commit (+ island op): what the program writes, decoded. */
export function committedState({program, island, creator, id, vouchers = [1, 0, 0], name, now = 0}) {
    const islandPk = C.pk(island), creatorPk = C.pk(creator);
    const fub = C.fubPda(islandPk, program);
    const slots = vouchers.reduce((s, n, t) => s + n * C.LIMITS.slotsPerVoucher[t], 0);
    const mintCap = vouchers.reduce((s, n, t) => s + n * C.LIMITS.mintsPerVoucher[t], 0);
    const tierCode = slots < 125 ? 0 : slots < 625 ? 1 : 2;
    const n = vouchers.reduce((a, b) => a + b, 0);
    const g = C.genesis(fub, id, creatorPk);
    const commitPayload = C.opPayload.commit(n, vouchers, slots, mintCap, name);
    const h1 = C.chain(g, C.OP.COMMIT, commitPayload);
    const islandPayload = C.opPayload.island(islandPk);
    const h2 = C.chain(h1, C.OP.ISLAND, islandPayload);
    const f = {
        version: 1, status: 'building', statusCode: 0, suspended: false, tier: C.TIER[tierCode], tierCode, unique: false, layerCount: 0, id: BigInt(id), island: islandPk,
        creator: creatorPk, payout: creatorPk, slots, mintCap, maxSupply: mintCap, minted: 0, vouchers: n, voucherCounts: [...vouchers], royaltyBps: 0, largeItems: 0,
        items: 0, nextItem: 0, tombstones: 0, staged: 0, seq: 2, manifest: h2, pending: Buffer.alloc(32), tosHash: Buffer.alloc(32), infoHash: Buffer.alloc(32),
        createdAt: BigInt(now), publishedAt: 0n, layers: [], name, license: 'holder-commercial',
    };
    return {
        state: {fub: fub.toBase58(), f, records: [], chunks: 0},
        events: [{op: C.OP.COMMIT, pending: false, payload: commitPayload, seq: 1, hash: h1}, {op: C.OP.ISLAND, pending: false, payload: islandPayload, seq: 2, hash: h2}],
    };
}

// ------------------------------------------------------------------------------------------------ demo art
const COLORS = ['#91E3F9', '#EF2AC1', '#FFEE50', '#6657D3', '#C7BCFB', '#5BE38E', '#FF8A3D'];
function demoSvg(layer, k) {
    const c = COLORS[k % COLORS.length];
    if (layer === 'bg') { return `<g><rect x="0" y="0" width="3000" height="3000" fill="${c}"/><circle cx="2400" cy="600" r="${300 + k * 60}" fill="#ffffff" opacity="0.5"/></g>`; }
    if (layer === 'body') { return `<g><ellipse cx="1500" cy="1850" rx="${700 + k * 40}" ry="800" fill="${c}" stroke="#000" stroke-width="40"/><circle cx="1250" cy="1650" r="90"/><circle cx="1750" cy="1650" r="90"/></g>`; }
    return `<g><path d="M${900 - k * 20} 1100 L1500 ${350 + k * 30} L${2100 + k * 20} 1100 Z" fill="${c}" stroke="#000" stroke-width="40"/></g>`;
}
export const demoSvgUrl = (layer, k) => 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3000 3000">' + demoSvg(layer, k) + '</svg>');

/**
 * Demo backend: wallet + chain + draft store. speed > 1 = faster. The demo FUB starts "committed" from the studio flow
 * or "published" for /fub/<id>?mock=1.
 */
export function createDemo({speed = 1, storage = null, program = 'DemoFub111111111111111111111111111111111111'} = {}) {
    const wait = (ms) => sleep(ms / speed);
    const programPk = new PublicKey('83hJbmm6erKXeBHMLk6XNDLnzFTfUzJW3KUUPkKAEXHz'); // only for PDA math, never contacted
    const island = new PublicKey('9yLqfPfQXh5EGdC1fQvJ8Xv7wq7D5uTqfEw3Ze8Lr3s4');
    const vouchers = [
        {address: 'DemoVoucherC1111111111111111111111111111111', templateId: 72, rarity: 'common', name: 'FUB Voucher (Common)'},
        {address: 'DemoVoucherC2222222222222222222222222222222', templateId: 72, rarity: 'common', name: 'FUB Voucher (Common)'},
        {address: 'DemoVoucherE1111111111111111111111111111111', templateId: 73, rarity: 'epic', name: 'FUB Voucher (Epic)'},
    ];
    const islands = [{address: island.toBase58(), name: 'Asteroid K313/0007', state: 'demo', free: true, rarity: 'common'},
        {address: 'DemoIsland222222222222222222222222222222222', name: 'Asteroid K313/0011', state: 'demo', free: false, reason: 'Already hosts a FUB', rarity: 'epic'}];
    const db = {drafts: [], nextDraft: 1, nextItem: 1, chain: null, events: [], dust: 2500, sigs: 0};
    const sig = () => 'demo' + String(++db.sigs).padStart(4, '0') + 'x'.repeat(80);

    const draftJson = (d) => ({...d, items: d.items.map((i) => ({...i}))});
    const canon = (d) => ({
        draftId: d.id, info: {name: d.name, json: JSON.stringify({v: 1, description: d.description || ''}), hash: shaHex(JSON.stringify({v: 1, description: d.description || ''}))},
        layers: d.layers.map((l) => ({key: l.key, required: l.required})),
        namesHash: shaHex(JSON.stringify({v: 1, layers: d.layers.map((l) => ({key: l.key, name: l.name}))})),
        options: {royaltyBps: Math.round((d.settings.royalty || 0) * 10000), unique: d.settings.unique !== false, maxSupply: d.settings.max_supply || 0, license: d.settings.license || 'holder-commercial'},
        items: d.items.map((i) => ({draftId: i.id, layer: i.layer, name: i.name, size: i.size, sha256: i.sha256, price: String(BigInt(Math.round(i.price)) * 100000000n),
            ceiling: String(BigInt(Math.round(i.priceCap || i.price)) * 100000000n), curveBps: Math.round((i.increase || 0) * 10000), cap: i.maxMint || 0, large: !!i.large,
            aiAssisted: false, metaHash: shaHex(JSON.stringify({v: 1, name: i.name, description: i.description || '', rarity: i.rarity})), chainItemId: i.chainItemId ?? null,
            syncedMetaHash: i.syncedMetaHash ?? null})),
        synced: d.synced || {},
    });
    const budget = (d) => {
        const tierCode = db.chain && d.fub ? db.chain.f.tierCode : 0;
        const per = {};
        d.layers.forEach((l) => { per[l.key] = Math.max(0, ...d.items.filter((i) => i.layer === l.key).map((i) => i.size)); });
        return {tier: C.TIER[tierCode], slots: db.chain && d.fub ? db.chain.f.slots : 25, used: d.items.length, layers: d.layers.length, maxLayers: C.LIMITS.maxLayers[tierCode],
            largeItems: d.items.filter((i) => i.large).length, largeCap: C.LIMITS.largeItems[tierCode],
            heaviest: Object.values(per).reduce((a, b) => a + b, 0) + C.LIMITS.wrapperBase + C.LIMITS.wrapperPerLayer * d.layers.length, composedCap: C.LIMITS.composedCap[tierCode]};
    };
    const snap = (d) => ({...draftJson(d), budget: budget(d), syncState: d.syncState || 'idle', operatorDoc: canon(d)});
    const find = (id) => { const d = db.drafts.find((x) => x.id === Number(id)); if (!d) { throw new Error('Draft not found'); } return d; };

    function seedDraft(name = 'Orbit Pets') {
        const d = {id: db.nextDraft++, name, description: 'Little pets that orbit your island.', status: 'sketch', fub: null, island: null, settings: {royalty: 0.05, unique: true, max_supply: 300, license: 'holder-commercial'},
            layers: [{key: 'bg', name: 'Background', required: true}, {key: 'body', name: 'Critter', required: true}, {key: 'hat', name: 'Hat', required: false}], items: [], synced: {}};
        const add = (layer, k, name, price) => {
            const body = demoSvg(layer, k);
            d.items.push({id: db.nextItem++, layer, name, description: '', rarity: 'common', price, maxMint: 0, increase: 0, priceCap: 0, large: false, size: body.length, sha256: shaHex(body), img: demoSvgUrl(layer, k), chainItemId: null});
        };
        add('bg', 0, 'Sky', 5); add('bg', 3, 'Night', 8); add('body', 1, 'Blob', 20); add('body', 5, 'Mint Blob', 25); add('hat', 2, 'Party Hat', 12); add('hat', 4, 'Crown', 40);
        db.drafts.push(d);
        return d;
    }

    const api = {
        async login() { await wait(400); return {address: DEMO_WALLET}; },
        async drafts() {
            await wait(150);
            return {drafts: db.drafts.map((d) => ({id: d.id, name: d.name, status: d.status, fub: d.fub, chainId: d.chainId || null, items: d.items.length,
                layers: (d.layers || []).length, coverImg: d.items.length ? d.items[d.items.length - 1].img : ''}))};
        },
        async create(name) { await wait(250); return snap(seedDraft(name || 'Orbit Pets')); },
        async show(id) { await wait(150); return snap(find(id)); },
        async patch(id, patch) {
            await wait(150); const d = find(id);
            if (patch.name !== undefined) { d.name = patch.name; }
            if (patch.description !== undefined) { d.description = patch.description; }
            ['royalty', 'unique', 'max_supply', 'license'].forEach((k) => { if (patch[k] !== undefined) { d.settings[k] = patch[k]; } });
            if (d.fub) { d.syncState = 'pending'; }
            return snap(d);
        },
        async addLayer(id, l) { await wait(150); const d = find(id); d.layers.push({key: l.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 16) || 'layer', name: l.name, required: !!l.required}); if (d.fub) { d.syncState = 'pending'; } return snap(d); },
        async moveLayer(id, key, dir) { await wait(100); const d = find(id); const i = d.layers.findIndex((l) => l.key === key); const j = i + dir; if (j >= 0 && j < d.layers.length) { [d.layers[i], d.layers[j]] = [d.layers[j], d.layers[i]]; } if (d.fub) { d.syncState = 'pending'; } return snap(d); },
        async deleteLayer(id, key) { await wait(100); const d = find(id); d.layers = d.layers.filter((l) => l.key !== key); d.items = d.items.filter((i) => i.layer !== key); if (d.fub) { d.syncState = 'pending'; } return snap(d); },
        async saveItem(id, form) {
            await wait(250); const d = find(id);
            const k = db.nextItem;
            const body = demoSvg(form.layer, k);
            const it = form.id ? d.items.find((i) => i.id === form.id) : {id: db.nextItem++, size: body.length, sha256: shaHex(body), img: demoSvgUrl(form.layer, k), chainItemId: null, rarity: 'common', description: ''};
            Object.assign(it, {layer: form.layer, name: form.name, description: form.description || '', price: Number(form.price), maxMint: Number(form.max_mint || 0), increase: Number(form.increase || 0), priceCap: Number(form.price_cap || 0), large: !!form.large});
            if (!form.id) { d.items.push(it); }
            if (d.fub) { d.syncState = 'pending'; }
            return snap(d);
        },
        async deleteItem(id, itemId) { await wait(150); const d = find(id); d.items = d.items.filter((i) => i.id !== itemId); if (d.fub) { d.syncState = 'pending'; } return snap(d); },
        /** the server's link step after the commit tx */
        async linkCommit(id, {fub, island: isl}) { await wait(300); const d = find(id); d.fub = fub; d.island = isl; d.status = 'committed'; d.syncState = 'pending'; return snap(d); },
        /** demo operator: applies every op of the plan, one "transaction" each */
        async requestSync(id, onOp) {
            const d = find(id);
            d.syncState = 'running';
            let doc = canon(d);
            for (let op = nextOp(doc, db.chain); op; op = nextOp(doc, db.chain)) {
                await wait(220);
                const before = db.chain.f.seq;
                db.chain = applyOp(db.chain, op);
                if (db.chain.f.seq !== before) { db.events.push(eventOf(op, db.chain)); }
                doc = afterOp(doc, op);
                if (op.draftItemId) { const it = d.items.find((i) => i.id === op.draftItemId); if (it) { it.chainItemId = op.item; it.syncedMetaHash = op.metaHash; } }
                if (op.kind === 'set_layers') { d.synced = {...doc.synced}; }
                onOp && onOp(op);
            }
            d.syncState = 'idle';
            return snap(d);
        },
        async linkPublish(id) { await wait(200); const d = find(id); d.status = 'published'; return snap(d); },
        operatorDoc: (id) => canon(find(id)),
    };

    function eventOf(op, s) {
        const f = s.f;
        let code, payload, pending = false;
        if (op.kind === 'set_info') { code = C.OP.INFO; payload = C.opPayload.info(op.name, Buffer.from(op.infoHash, 'hex')); }
        if (op.kind === 'set_layers') { code = C.OP.LAYERS; payload = C.opPayload.layers(op.layers.map((l) => ({...l, slot: f.layers.find((x) => x.key === l.key).slot})), Buffer.from(op.namesHash, 'hex')); }
        if (op.kind === 'set_options') { code = C.OP.OPTIONS; payload = C.opPayload.options(op.royaltyBps, op.unique, op.maxSupply, op.license); }
        if (op.kind === 'put' || op.kind === 'replace') { const r = s.records[op.item]; pending = r.state === 2; code = op.kind === 'put' ? C.OP.PUT : C.OP.REPLACE; payload = C.opPayload.item(op.item, r, Buffer.from(op.metaHash, 'hex')); }
        if (op.kind === 'remove') { code = C.OP.REMOVE; payload = C.opPayload.remove(op.item); pending = f.statusCode !== 0; }
        return {op: code, pending, payload, seq: f.seq};
    }

    const chain = {
        demo: true,
        async config() {
            await wait(200);
            return {cluster: 'demo', paused: 0, dustDecimals: 8, operators: 1, fubCount: db.chain ? 1n : 0n, attachCpi: false, dustMint: 'DemoDust', flobitCollection: 'DemoFlobits', treasury: 'DemoTreasury'};
        },
        async walletAssets() { await wait(500); return {vouchers: vouchers.slice(), islands: islands.slice(), sol: 0.5, dust: db.dust}; },
        async commit({creator, islandAddr, voucherAddrs, name}) {
            await wait(900);
            const counts = [0, 0, 0];
            voucherAddrs.forEach((a) => { const v = vouchers.find((x) => x.address === a); counts[v.templateId - 72] += 1; });
            const c = committedState({program: programPk, island: new PublicKey(islandAddr), creator: Keypair.generate().publicKey, id: 1, vouchers: counts, name});
            db.chain = c.state; db.events = c.events.slice();
            voucherAddrs.forEach((a) => { const i = vouchers.findIndex((x) => x.address === a); if (i >= 0) { vouchers.splice(i, 1); } });
            const isl = islands.find((i) => i.address === islandAddr); if (isl) { isl.free = false; isl.reason = 'Hosts your FUB'; }
            return {signature: sig(), fub: db.chain.fub};
        },
        async fub() { await wait(150); return db.chain ? {...db.chain, events: db.events.slice()} : null; },
        async publish({expectedManifest}) {
            await wait(900);
            if (Buffer.from(expectedManifest, 'hex').compare(db.chain.f.manifest) !== 0) { throw new Error('ManifestMismatch'); }
            db.chain = {...db.chain, f: {...db.chain.f, statusCode: 1, status: 'open', publishedAt: 1n}};
            return {signature: sig()};
        },
        async mint({picks, maxPrice}) {
            await wait(900);
            const f = db.chain.f;
            let price = 0n;
            picks.forEach((id) => { price += db.chain.records[id].price; });
            if (price > BigInt(maxPrice)) { throw new Error('PriceAboveMax'); }
            if (Number(price / 100000000n) > db.dust) { throw new Error('Not enough ĐUST'); }
            db.dust -= Number(price / 100000000n);
            db.chain = {...db.chain, f: {...f, minted: f.minted + 1}, records: db.chain.records.map((r, i) => (picks.includes(i) ? {...r, minted: r.minted + 1} : r))};
            return {signature: sig(), serial: f.minted + 1};
        },
        art: (draftItem) => draftItem.img,
    };

    return {api, chain, seedDraft, db};
}

/** Demo wallet (no key): the address, a fake signature delay, the provider label. */
export function createDemoWallet({speed = 1} = {}) {
    return {
        id: 'demo', name: 'Demo wallet', address: DEMO_WALLET,
        async connect() { await sleep(300 / speed); return DEMO_WALLET; },
        async signMessage() { await sleep(300 / speed); return new Uint8Array(64); },
        async disconnect() {},
    };
}
