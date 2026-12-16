/**
 * Asteroid Islands on Solana: the page's API client (/islands/api, SolanaIslandsController) and the demo service of
 * `?mock=1` (no wallet, nothing signed or sent; demo TerraKits / Flovatars / islands live in localStorage). The demo
 * still reads the real program config and template art, so the scenes are the real ones.
 */
export function createApi(base) {
    const call = async (path, body, timeout = 25000) => {
        const ctl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctl ? setTimeout(() => ctl.abort(), timeout) : null;
        let res;
        try {
            res = await fetch(base + path, {method: body === undefined ? 'GET' : 'POST', credentials: 'same-origin', signal: ctl ? ctl.signal : undefined,
                headers: {Accept: 'application/json', ...(body === undefined ? {} : {'Content-Type': 'application/json'})},
                body: body === undefined ? undefined : JSON.stringify(body)});
        } catch (e) {
            const err = new Error('The islands service cannot be reached. Check your connection.');
            err.status = 0;
            throw err;
        } finally {
            if (timer) { clearTimeout(timer); }
        }
        let data = null;
        try { data = await res.json(); } catch (e) { data = null; }
        if (!res.ok || !data) {
            const err = new Error((data && data.error) || 'The islands service answered ' + res.status + '.');
            err.status = res.status;
            err.logs = data && data.logs;
            err.data = data && data.data;
            throw err;
        }
        return data;
    };
    return {
        isMock: false,
        config: () => call('/config'),
        template: (id) => call('/templates/' + Number(id)),
        islands: () => call('/islands'),
        island: (serial, fresh) => call('/islands/' + Number(serial) + (fresh ? '?fresh=1' : '')),
        wallet: (address, opts) => call('/wallet/' + encodeURIComponent(address) + (opts && opts.all ? '?all=1' : '')),
        rpc: (method, params) => call('/rpc', {method, params}).then((d) => d.result),
        send: (transaction) => call('/send', {transaction}, 45000),
        artUrl: (asset) => base + '/art/' + encodeURIComponent(asset),
    };
}

export const DEMO_ADDRESS = 'DemoXk3313AsteroidIs1andsWa11et1111111111111';
const KEY = 'flovatar.sol-islands.demo.v1';

// real devnet assets used only for their art in the demo (TEST Flovatars + a Flovatar that crossed the portal)
const DEMO_FLOVATARS = [
    {asset: '3NqeJT9mEQoVzmaV3B1XZA4nRtqyCDg8XTEnFhxLBCVF', flowId: '9200001', name: 'Flovatar · demo 1'},
    {asset: '4gcGxRQuuYuProoBjtRcBF82tDzCKknwYighuXRzHWCB', flowId: '9200002', name: 'Flovatar · demo 2'},
    {asset: '8zEpcYh4JMzr78dnJsbPJGio6DZUqpD4wg5Zb8bxavY2', flowId: '4', name: 'Flovatar #4'},
];

function fresh() {
    const kits = [];
    let n = 1;
    for (const [rarity, count] of [['common', 6], ['epic', 5], ['legendary', 1]]) {
        for (let i = 0; i < count; i++, n++) { kits.push({asset: 'DemoKit' + String(n).padStart(3, '0') + 'x'.repeat(30), flowId: String(900000000 + n), rarity, test: true, name: 'Demo TerraKit'}); }
    }
    return {kits, islands: [], serial: 0};
}

export function createMockApi(real, opts = {}) {
    const storage = opts.storage || (typeof window !== 'undefined' ? window.localStorage : null);
    const speed = Math.max(0.2, Number(opts.speed) || 1);
    const pause = (ms) => new Promise((r) => setTimeout(r, ms / speed));
    const read = () => { try { return JSON.parse(storage.getItem(KEY)) || fresh(); } catch (e) { return fresh(); } };
    const write = (s) => { try { storage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* memory only */ } };
    let cfgCache = null;
    const cfg = async () => (cfgCache = cfgCache || await real.config());
    const prefix = async () => (await cfg()).designationPrefix || 'K313/';
    const card = (i, p) => ({...i, designation: p + String(i.serial).padStart(4, '0'), residents: i.residentsList.length});
    return {
        isMock: true,
        config: () => cfg(),
        template: (id) => real.template(id),
        artUrl: (asset) => real.artUrl(asset),
        async islands() {
            await pause(200);
            const p = await prefix();
            return {islands: read().islands.map((i) => card(i, p))};
        },
        async island(serial) {
            await pause(200);
            const i = read().islands.find((x) => x.serial === Number(serial));
            if (!i) { const e = new Error('unknown island'); e.status = 404; throw e; }
            return card(i, await prefix());
        },
        async wallet(address) {
            await pause(300);
            const s = read();
            const p = await prefix();
            return {address, balance: 250000000, terrakits: s.kits,
                flovatars: DEMO_FLOVATARS.map((f) => ({...f, collection: 'demo', label: 'Flovatar', premium: true, test: true})),
                islands: s.islands.map((i) => card(i, p)), others: []};
        },
        rpc: () => Promise.reject(new Error('demo')),
        send: () => Promise.reject(new Error('the demo never sends')),
        /** demo version of every action: {kind: 'terraform'|'residents'|'layer'|'name', ...} */
        async apply(action) {
            await pause(900);
            const s = read();
            if (action.kind === 'terraform') {
                const used = new Set(action.vouchers);
                const picked = s.kits.filter((k) => used.has(k.asset));
                if (picked.length !== action.vouchers.length) { throw new Error('One of the picked TerraKits is gone.'); }
                s.kits = s.kits.filter((k) => !used.has(k.asset));
                s.serial += 1;
                const serial = 9000 + s.serial;
                s.islands.push({serial, name: '', rarity: action.rarity, asset: 'DemoIsland' + serial, owner: DEMO_ADDRESS, layers: action.layers,
                    tint: action.tint || null, fused: picked.length === 5, residentsList: [], deedIds: picked.map((k) => k.flowId), terraformedAt: Math.floor(Date.now() / 1000)});
                write(s);
                return {serial, signature: 'demo'};
            }
            const i = s.islands.find((x) => x.serial === Number(action.serial));
            if (!i) { throw new Error('unknown island'); }
            if (action.kind === 'layer') {
                if (action.templateId) { i.layers = {...i.layers, [action.layer]: action.templateId}; } else { const l = {...i.layers}; delete l[action.layer]; i.layers = l; }
            } else if (action.kind === 'name') {
                i.name = action.name;
            } else if (action.kind === 'residents') {
                const clears = new Set(action.clears);
                i.residentsList = i.residentsList.filter((r) => !clears.has(r.slot));
                for (const e of action.sets) {
                    const f = DEMO_FLOVATARS.find((x) => x.asset === e.asset);
                    i.residentsList.push({slot: e.slot, asset: e.asset, status: 'valid', valid: true, name: f ? f.name : 'NFT', family: f ? 'Flovatar' : null});
                }
            }
            write(s);
            return {signature: 'demo'};
        },
        reset() { write(fresh()); },
    };
}
