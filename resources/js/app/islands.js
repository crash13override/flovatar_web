/**
 * Asteroid Islands (ISLANDS_MODE; KB notes/islands-build.md) — lazy feature bundle "i".
 *
 * Alpine components:
 *   islandsBelt        /islands             full-viewport WebGL belt (lazy chunk "b", ../islands/belt/*) with filters, search,
 *                                           tooltip + modal; island list as fallback / accessible view
 *   islandsBuilder     /islands/build       builder v3 (Sportvatar-builder UX): layer tabs coloured by part rarity + Tint,
 *                                           thumbnail grids of every rarity, island rarity derived from the parts, live
 *                                           preview, randomize, permalink hash; redeem = review dialog that picks the
 *                                           TerraKit (1, or fuse 5; packs open in place), TerraKits are BURNED, sign the
 *                                           terraform tx. No size figures for users (sizeMeter flag)
 *   islandPage         /islands/{id}        scene with premium residents, standard-resident carousel, owner tools
 *                                           (name/description, residents: set / move / clear)
 *   islandsCollection  /collection/{addr}   "Islands" tab
 *
 * Chain-first: wallet data is read in the browser with FCL scripts (resources/js/islands/cadence.mjs); transactions are
 * resources/js/flow/island-*.tx.js (passkey-compatible through ./fcl-tx). The server only indexes events and serves
 * island/template JSON. No fees, no payment UI, no re-terraform.
 * Inert unless the page printed window.ISLANDS.
 */
import Alpine from 'alpinejs';
import * as fcl from '@onflow/fcl';
import {WALLET_CADENCE, PREVIEW_CADENCE, RESIDENTS_CADENCE, WALLET_NFTS_CADENCE, WALLET_COLLECTIONS_CADENCE, DISPLAYS_CADENCE, OWNERSHIP_CADENCE} from '../islands/cadence.mjs';
import {readWalletNfts, noteText} from '../islands/wallet-read.mjs';
import {composeScene, displayFix, friendlyChainError, slotList, httpUrl, designation, setDesignationPrefix, normalizeAddress, RARITIES,
    DISPLAY_LAYER, isMutableLayer, mutableNoun, layerOptions, orderedLayers, templateScreen, screenFragment, insertScreen, screenBox, SCREEN_PLACEHOLDER, planOps,
    residentGroupSvg, injectResidents, slotBox, residentTransform} from '../islands/compose.mjs';
import {islandsBuilder} from '../islands/builder.mjs';
import {islandPage} from '../islands/page.mjs';
import {islandsFromManifest, demoIslands, parseIslandQuery} from '../islands/belt/orbits.mjs';
import {islandTerraformTx} from '../flow/island-terraform.tx';
import {islandTerraformNamedTx} from '../flow/island-terraform-named.tx';
import {islandSetNameDescriptionTx} from '../flow/island-set-name-description.tx';
import {islandOpenPackTx} from '../flow/island-open-pack.tx';
import {islandUpdateResidentsTx} from '../flow/island-update-residents.tx';
import {islandSetLayerTx} from '../flow/island-set-layer.tx';

const CFG = window.ISLANDS || null;
const SLICE = 4000;

// ------------------------------------------------------------------------------------------------ shared helpers

let chainCfg = null;
const templateCache = {};

function setup() {
    if (CFG && CFG.contract) { fcl.config().put('0xIslands', CFG.contract); }
    if (CFG) { setDesignationPrefix(CFG.designationPrefix); }
}

/** WebGL probe without keeping a context (the belt scene is a lazy chunk; this decides belt vs list first). */
function webglLikely() {
    try {
        const c = document.createElement('canvas');
        const gl = window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'));
        if (!gl) { return false; }
        const lose = gl.getExtension('WEBGL_lose_context');
        if (lose) { lose.loseContext(); }
        return true;
    } catch (e) { return false; }
}

async function getJson(url) {
    const r = await fetch(url, {headers: {Accept: 'application/json'}, credentials: 'same-origin'});
    if (!r.ok) { const e = new Error('HTTP ' + r.status); e.status = r.status; throw e; }
    return r.json();
}

async function loadConfig() {
    if (!chainCfg) { chainCfg = await getJson('/api/islands/config'); }
    return chainCfg;
}

async function loadTemplate(id) {
    if (!templateCache[id]) { templateCache[id] = getJson('/api/islands/templates/' + id); }
    return templateCache[id];
}

async function refreshIsland(id, owner, tx) {
    const ax = window.axios;
    if (!ax) { return null; }
    try {
        const body = {};
        if (owner) { body.owner = owner; }
        if (tx) { body.tx = tx; }   // server reads the island at this transaction's block
        const r = await ax.post('/api/islands/' + id + '/refresh', body);
        return r.data;
    } catch (e) { return null; }
}

function walletKind(user) {
    if (!user) { return ''; }
    if (user.authType === 'passkey' || (window.extSession && window.extSession.active)) { return 'passkey'; }
    return window.detectWallet ? window.detectWallet(user) : 'flow';
}

function txErrorText(e) {
    const s = String((e && (e.message || e.errorMessage)) || e || '');
    if (/declined|rejected|cancel/i.test(s)) { return 'You cancelled the transaction in your wallet.'; }
    const m = /error: (?:assertion failed|panic): ([^\n]+)/i.exec(s) || /message: "?([^"\n]+)/i.exec(s);
    return m ? m[1].trim() : (s.length > 300 ? s.slice(0, 300) + '\u2026' : s) || 'The transaction failed.';
}

async function sealed(txId) {
    const tx = await fcl.tx(txId).onceSealed();
    if (tx.statusCode !== 0 || tx.errorMessage) { throw new Error(tx.errorMessage || 'Transaction failed'); }
    return tx;
}

async function readInventory(address) {
    let start = 0;
    let acc = null;
    for (let guard = 0; guard < 100; guard++) {
        const r = await fcl.query({cadence: WALLET_CADENCE, args: (arg, t) => [arg(address, t.Address), arg(String(start), t.Int), arg(String(SLICE), t.Int)]});
        if (!acc) { acc = r; } else { acc.deeds = acc.deeds.concat(r.deeds || []); }
        start += SLICE;
        if (start >= Number(r.componentTotal || 0)) { break; }
    }
    acc.deeds = (acc.deeds || []).map((d) => ({id: Number(d.id), templateId: Number(d.templateId), rarity: d.rarity, name: d.name}))
        .sort((a, b) => a.id - b.id);
    return acc;
}

function inRanges(id, ranges) {
    const n = Number(id);
    return (ranges || []).some(([a, b]) => n >= a && n <= b);
}

function shortAddr(a) { return a ? a.slice(0, 6) + '\u2026' + a.slice(-4) : ''; }

/** Common wallet-connection state for every component. */
function walletMixin() {
    return {
        user: null,
        wallet: '',
        watchUser(cb) {
            window.addEventListener('user-loaded', (e) => { this.onUserBase(e.detail && e.detail.user, cb); });
            window.addEventListener('logged-out', () => { this.user = null; this.wallet = ''; cb && cb(null); });
            if (window.user && window.user.addr) { this.onUserBase(window.user, cb); }
        },
        onUserBase(user, cb) {
            if (!user || !user.addr) { return; }
            const addr = normalizeAddress(user.addr);
            if (this.user && this.user.addr === addr) { return; }
            this.user = {addr, authType: user.authType || ''};
            this.wallet = walletKind(user);
            cb && cb(this.user);
        },
        connect() { fcl.authenticate(); },
        explorer(txId) { return (CFG.network === 'mainnet' ? 'https://www.flowscan.io/tx/' : 'https://testnet.flowscan.io/tx/') + txId; },
        short: shortAddr,
        designation,
        dapper() { return this.wallet === 'dapper'; },
    };
}

// ------------------------------------------------------------------------------------------------ components

if (CFG) {
    setup();

    // --------------------------------------------------------------------------- /islands
    // Full-viewport WebGL belt (lazy chunk "b": ../islands/belt/scene.js) + filters / search / tooltip / modal, with
    // the island list as the fallback (no WebGL, prefers-reduced-motion, ?view=list) and as the accessible view.
    // The three.js scene and the island array live OUTSIDE Alpine's reactive data (a Proxy around either is slow).
    let beltScene = null;
    let beltItems = [];        // frozen island objects (real + ?demo placeholders)
    let beltTex = null;

    Alpine.data('islandsBelt', () => ({
        ...walletMixin(),
        view: 'list',            // belt | list
        ready: false,            // manifest loaded: the Alpine list replaces the server-rendered one
        loadError: false,
        canWebgl: false,
        reduced: false,
        sceneState: 'idle',      // idle | loading | ready | failed
        version: 0,              // bumped when beltItems changes
        total: 0,
        counts: {common: 0, epic: 0, legendary: 0},
        rarity: 'all',
        mineOnly: false,
        query: '',
        searchMsg: '',
        suggestions: [],
        listLimit: 60,
        listFocus: null,
        hoverItem: null,
        pinItem: null,
        modal: null,
        detail: null,
        detailStatus: 'idle',
        demo: 0,
        fps: null,
        showFps: false,
        hint: true,
        touch: false,
        panelOpen: true,
        following: false,
        inv: null,
        mineStatus: 'idle',
        center: (CFG.belt && CFG.belt.center) || '',
        sector: CFG.sector || 'K313',

        init() {
            const qs = new URLSearchParams(window.location.search);
            this.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            this.canWebgl = window.__beltGL !== undefined ? !!window.__beltGL : webglLikely();
            const want = qs.get('view');
            this.view = want === 'list' || !this.canWebgl ? 'list' : (want === 'belt' || !this.reduced ? 'belt' : 'list');
            this.showFps = qs.get('fps') === '1';
            this.touch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
            this.panelOpen = !(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
            if (window.location.hash === '#mine') { this.mineOnly = true; }
            if (CFG.belt && CFG.belt.demo && qs.has('demo')) {
                const n = parseInt(qs.get('demo'), 10);
                this.demo = Math.max(0, Math.min(5000, n > 1 ? n : (n === 0 ? 0 : (CFG.belt.demoDefault || 2000))));
            }
            this._focus = parseInt(qs.get('focus'), 10) || null;
            this.watchUser((u) => { if (u) { this.loadMine(); } else { this.mineOnly = false; this.applyFilter(); } });
            this.$watch('rarity', () => this.applyFilter());
            this.$watch('mineOnly', () => this.applyFilter());
            this.load();
        },

        async load() {
            try {
                const m = await getJson('/api/islands/belt');
                setDesignationPrefix(m.prefix);
                let items = islandsFromManifest(m);
                beltTex = {grid: m.cell, atlases: m.atlases || {}, sprite: m.sprite};
                if (this.demo > 0) { items = items.concat(demoIslands(items, this.demo, m.cell.per, m.prefix)); }
                this.setItems(items);
                this.ready = true;
                if (this.view === 'belt') { await this.startScene(); }
                if (this._focus) { const i = this.find(this._focus); if (i) { this.go(i); } }
            } catch (e) {
                console.error(e);
                this.loadError = true;
                this.view = 'list';
            }
        },

        setItems(items) {
            beltItems = Object.freeze(items.map((i) => Object.freeze(i)));
            const c = {common: 0, epic: 0, legendary: 0};
            for (const i of beltItems) { c[i.rarity]++; }
            this.counts = c;
            this.total = beltItems.length;
            this.version++;
            if (beltScene) { beltScene.setIslands(beltItems, beltTex); this.applyFilter(); }
        },

        // ---------------------------------------------------------------- 3D scene
        async startScene() {
            if (beltScene) { beltScene.start(); return; }
            if (this.sceneState === 'loading') { return; }
            this.sceneState = 'loading';
            try {
                const {BeltScene} = await import(/* webpackChunkName: "b" */ '../islands/belt/scene');
                await this.$nextTick();
                const low = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || Math.min(window.innerWidth, window.innerHeight) < 600;
                beltScene = new BeltScene(this.$refs.canvas, {
                    reducedMotion: this.reduced, low,
                    onHover: (item, x, y) => this.onHover(item, x, y),
                    onSelect: (item, e) => this.onSelect(item, e),
                    onTrack: (s) => this.onTrack(s),
                    onInteract: () => { this.hint = false; },
                    onStats: (st) => { if (this.showFps) { this.fps = {...st}; } },
                    onLost: () => { this.sceneState = 'failed'; this.view = 'list'; },
                });
                window.__belt = beltScene; // QA / fps measurements
                beltScene.setIslands(beltItems, beltTex);
                this.applyFilter();
                this.syncInsets();
                beltScene.start();
                this.sceneState = 'ready';
                window.addEventListener('resize', () => this.syncInsets());
                this.$watch('panelOpen', () => this.$nextTick(() => this.syncInsets()));
                document.documentElement.classList.add('belt-3d');
            } catch (e) {
                console.error(e);
                this.sceneState = 'failed';
                this.view = 'list';
                document.documentElement.classList.remove('belt-3d');
            }
        },

        /** Tell the scene which part of the canvas the panel covers (left on desktop, top on phones). */
        syncInsets() {
            if (!beltScene || !this.$refs.stage) { return; }
            const panel = this.$root.querySelector('.belt-panel');
            const st = this.$refs.stage.getBoundingClientRect();
            if (!panel) { beltScene.setInsets(0, 0); return; }
            const r = panel.getBoundingClientRect();
            const phone = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
            if (phone) { beltScene.setInsets(0, Math.min(st.height * 0.35, Math.max(0, r.bottom - st.top))); } else { beltScene.setInsets(Math.min(st.width * 0.4, Math.max(0, r.right - st.left)), 0); }
        },

        setView(v) {
            if (v === this.view) { return; }
            this.view = v;
            const u = new URL(window.location.href);
            u.searchParams.set('view', v);
            history.replaceState(null, '', u.toString());
            this.hoverItem = null;
            if (v === 'belt') {
                document.documentElement.classList.add('belt-3d');
                this.$nextTick(() => this.startScene().then(() => beltScene && beltScene.resize()));
            } else {
                document.documentElement.classList.remove('belt-3d');
                if (beltScene) { beltScene.stop(); }
                this.pinItem = null;
            }
        },

        // ---------------------------------------------------------------- filters / list
        matches(i) {
            if (this.rarity !== 'all' && i.rarity !== this.rarity) { return false; }
            if (this.mineOnly && (!this.user || i.owner !== this.user.addr)) { return false; }
            return true;
        },
        filtering() { return this.rarity !== 'all' || this.mineOnly; },
        applyFilter() {
            this.listLimit = 60;
            if (beltScene) { beltScene.setFilter(this.filtering() ? (i) => this.matches(i) : null); }
            if (this.pinItem && !this.pinItem.center && !this.matches(this.pinItem)) { this.unpin(); }
        },
        filtered() { return this.version >= 0 && this.filtering() ? beltItems.filter((i) => this.matches(i)) : beltItems; },
        listItems() { return this.filtered().slice(0, this.listLimit); },
        shown() { return this.filtered().length; },
        mineCount() { return this.version >= 0 && this.user ? beltItems.filter((i) => i.owner === this.user.addr).length : 0; },
        toggleMine() {
            this.mineOnly = !this.mineOnly;
            history.replaceState(null, '', this.mineOnly ? '#mine' : window.location.pathname + window.location.search);
        },
        find(id) { return beltItems.find((i) => i.id === id) || null; },
        image(i) {
            if (!i) { return ''; }
            if (i.key && beltTex) { return beltTex.sprite.replace('{id}', i.demo ? i.src : i.id).replace('{key}', i.key); }
            return '/islands/' + i.id + '/full.svg';
        },
        title(i) { return i ? (i.name || (i.demo ? 'Placeholder island' : 'Unnamed island')) : ''; },

        // ---------------------------------------------------------------- search
        onQuery() {
            this.searchMsg = '';
            const q = this.query.trim().toLowerCase();
            this.suggestions = q.length >= 2 && parseIslandQuery(q) === null
                ? beltItems.filter((i) => i.name && i.name.toLowerCase().includes(q)).slice(0, 6) : [];
        },
        search() {
            const q = this.query.trim();
            if (q === '') { return; }
            const id = parseIslandQuery(q);
            const hit = id !== null ? this.find(id) : (this.suggestions[0] || beltItems.find((i) => i.name && i.name.toLowerCase().includes(q.toLowerCase())) || null);
            if (!hit) {
                this.searchMsg = id !== null ? 'No island ' + designation(id) + ' in the belt yet.' : 'No island with that name. Try a number, e.g. ' + designation(1) + '.';
                return;
            }
            this.go(hit);
        },
        /** Fly the camera to an island (3D) or scroll to its card (list). */
        go(i) {
            this.suggestions = [];
            this.searchMsg = '';
            this.query = i.designation;
            if (!this.matches(i)) { this.rarity = 'all'; this.mineOnly = false; this.applyFilter(); }
            if (this.view === 'belt' && beltScene) {
                this.hint = false;
                this.following = beltScene.focus(i.id);
                this.pin(i);
                if (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) { this.panelOpen = false; }
                return;
            }
            const at = this.filtered().indexOf(i);
            if (at >= this.listLimit) { this.listLimit = at + 12; }
            this.listFocus = i.id;
            this.$nextTick(() => {
                const el = this.$root.querySelector('[data-island-card="' + i.id + '"]');
                if (el) { el.scrollIntoView({behavior: this.reduced ? 'auto' : 'smooth', block: 'center'}); el.focus({preventScroll: true}); }
            });
        },
        resetView() {
            if (beltScene) { beltScene.focus(null); }
            this.following = false;
            this.unpin();
        },

        // ---------------------------------------------------------------- tooltip
        tipItem() { return this.hoverItem || this.pinItem; },
        tipPinned() { return !this.hoverItem && !!this.pinItem; },
        onHover(item, x, y) {
            if (this.modal) { return; }
            const cur = this.hoverItem;
            const same = item ? (cur && (item.center ? !!cur.center : cur.id === item.id && !cur.center)) : !cur;
            if (!same) {
                this.hoverItem = item || null;
                this.syncHighlight();
                if (!item && this.pinItem && this.pinItem.center && this._pinAt) { this.placeTip(this._pinAt.x + 14, this._pinAt.y + 14, this._pinAt.x - 14); }
            }
            if (item) { this.placeTip(x + 16, y + 18, x - 16); }
        },
        onSelect(item, e) {
            this.hint = false;
            if (!item) { this.unpin(); return; }
            if (item.center) { this.hoverItem = null; this.pinItem = item; this._pinAt = {x: e.x, y: e.y}; this.syncHighlight(); this.$nextTick(() => this.placeTip(e.x + 14, e.y + 14, e.x - 14)); return; }
            if (e.pointerType === 'touch' || e.pointerType === 'pen') {
                // first tap = tooltip + highlight, second tap on the same island = details
                if (this.pinItem && this.pinItem.id === item.id) { this.openModal(item); } else { this.pin(item); }
                return;
            }
            this.openModal(item);
        },
        pin(i) { this.hoverItem = null; this.pinItem = i; this.syncHighlight(); },
        unpin() { this.pinItem = null; this.syncHighlight(); },
        syncHighlight() {
            const t = this.tipItem();
            if (beltScene) { beltScene.setHighlight(t && !t.center ? t.id : null); }
        },
        /** Scene callback, every frame while an island is highlighted: keep the pinned tooltip above it. */
        onTrack(s) {
            if (this.hoverItem || !this.pinItem || this.pinItem.center) { return; }
            const tip = this.$refs.tip;
            if (!tip) { return; }
            tip.style.visibility = s.visible ? 'visible' : 'hidden';
            const w = tip.offsetWidth, h = tip.offsetHeight, r = this.$refs.stage.getBoundingClientRect();
            let x = s.x - r.left - w / 2, y = s.y - r.top - s.h * 0.34 - h - 12;
            if (y < 70) { y = s.y - r.top + s.h * 0.5 + 12; }
            x = Math.max(8, Math.min(r.width - w - 8, x));
            y = Math.max(8, Math.min(r.height - h - 8, y));
            tip.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
        },
        placeTip(x, y, flipX) {
            const tip = this.$refs.tip;
            if (!tip) { return; }
            const r = this.$refs.stage.getBoundingClientRect();
            const w = tip.offsetWidth || 220, h = tip.offsetHeight || 80;
            let tx = x - r.left, ty = y - r.top;
            if (tx + w > r.width - 8) { tx = flipX - r.left - w; }
            if (ty + h > r.height - 8) { ty = y - r.top - h - 36; }
            tip.style.visibility = 'visible';
            tip.style.transform = 'translate3d(' + Math.round(Math.max(8, tx)) + 'px,' + Math.round(Math.max(8, ty)) + 'px,0)';
        },

        // ---------------------------------------------------------------- modal
        async openModal(i) {
            if (!i || i.center) { return; }
            this._returnFocus = document.activeElement;
            this.hoverItem = null;
            this.modal = i;
            this.detail = null;
            this.detailStatus = i.demo ? 'demo' : 'loading';
            document.documentElement.classList.add('belt-modal-open');
            this.$nextTick(() => { const b = this.$refs.modalClose; if (b) { b.focus(); } });
            if (i.demo) { return; }
            try {
                const d = await getJson('/api/islands/' + i.id);
                if (this.modal === i) { this.detail = d; this.detailStatus = 'done'; }
            } catch (e) { if (this.modal === i) { this.detailStatus = 'error'; } }
        },
        closeModal() {
            if (!this.modal) { return; }
            this.modal = null;
            document.documentElement.classList.remove('belt-modal-open');
            const el = this._returnFocus;
            if (el && el.focus && document.contains(el)) { el.focus({preventScroll: true}); }
        },
        /** Keep Tab inside the dialog. */
        trapFocus(e) {
            const els = [...this.$refs.modalCard.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
            if (!els.length) { e.preventDefault(); return; }
            const first = els[0], last = els[els.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        },
        flyFromModal() { const i = this.modal; this.closeModal(); if (i) { if (this.view !== 'belt') { this.setView('belt'); } this.$nextTick(() => this.go(i)); } },
        onEscape() {
            if (this.modal) { this.closeModal(); } else if (this.suggestions.length) { this.suggestions = []; } else if (this.pinItem) { this.unpin(); } else if (this.following) { this.resetView(); }
        },
        premiumResidents() { return this.detail ? (this.detail.residentsList || []).filter((r) => r.premium && r.valid && r.slot !== 'caretaker') : []; },
        standardCount() { return this.detail ? (this.detail.residentsList || []).filter((r) => !r.premium && r.valid && r.slot !== 'caretaker').length : 0; },
        residentThumb(r) {
            if (r.family === 'Flovatar') { return '/api/image/r/flovatar/' + r.id + '/thumb.jpg'; }
            if (r.family === 'Flobot') { return '/api/image/r/flobot/' + r.id + '/thumb.jpg'; }
            if (r.family === 'FlovatarDustCollectible') { return '/api/image/r/collectible/' + r.id + '/thumb.jpg'; }
            return '';
        },
        familyLabel(r) { return (CFG.families && CFG.families[r.family] && CFG.families[r.family].label) || 'NFT'; },
        terraformed() {
            if (!this.detail || !this.detail.terraformedAt) { return ''; }
            const d = new Date(this.detail.terraformedAt);
            return isNaN(d) ? '' : d.toLocaleDateString(undefined, {year: 'numeric', month: 'short', day: 'numeric'});
        },

        // ---------------------------------------------------------------- my islands (connected wallet)
        async loadMine() {
            if (!this.user || this.mineStatus === 'loading') { return; }
            this.mineStatus = 'loading';
            try {
                const inv = await readInventory(this.user.addr);
                this.inv = inv;
                // freshly terraformed islands the indexer hasn't seen yet: read them from chain and add them to the belt
                const fresh = [];
                for (const id of (inv.islands || []).map(Number)) {
                    if (!this.find(id)) {
                        const d = await refreshIsland(id, this.user.addr);
                        if (d) {
                            const r = Math.max(0, RARITIES.indexOf(d.rarity));
                            fresh.push({id: d.id, r, rarity: d.rarity, name: d.rawName || '', residents: d.residents, capacity: d.capacity, owner: d.owner, updated: 0,
                                hasCell: false, key: '', page: '_', slot: 0, designation: d.designation, url: d.url, demo: false});
                        }
                    }
                }
                if (fresh.length) { this.setItems([...beltItems.filter((i) => !i.demo), ...fresh, ...beltItems.filter((i) => i.demo)]); }
                this.mineStatus = 'done';
            } catch (e) { console.log(e); this.mineStatus = 'error'; }
        },
        deedCount(r) { return this.inv ? this.inv.deeds.filter((d) => d.rarity === r).length : 0; },
        packCount() { return this.inv ? (this.inv.packs || []).filter((p) => inRanges(p, CFG.packRanges)).length : 0; },
    }));

    // --------------------------------------------------------------------------- /collection/{address}
    Alpine.data('islandsCollection', () => ({
        isl: [],
        islStatus: 'idle',
        init() {
            // `address` comes from the parent collectionData scope (may resolve later for /collection/{name})
            const load = async (a) => {
                a = normalizeAddress(a);
                if (!a || this.islStatus === 'loading' || this.islFor === a) { return; }
                this.islFor = a;
                this.islStatus = 'loading';
                try { this.isl = (await getJson('/api/islands?owner=' + a)).islands || []; this.islStatus = 'done'; } catch (e) { this.islStatus = 'error'; }
            };
            load(this.address);
            this.$watch('address', (a) => load(a));
        },
        islFor: null,
    }));

    // --------------------------------------------------------------------------- /islands/build
    // Builder v2 (KB islands-build.md §E): the chain-neutral component of ../islands/builder.mjs with the Flow adapter
    // (FCL scripts + Cadence transactions). The Solana host's /builder/asteroid uses the same component with the Solana
    // islands program (resources/js/sol-asteroid).
    Alpine.data('islandsBuilder', islandsBuilder({
        walletMixin,
        loadConfig,
        loadTemplate,
        sizeMeter: !!CFG.sizeMeter,
        readInventory,
        packIds: (inv) => (inv.packs || []).map(Number).filter((p) => inRanges(p, CFG.packRanges)).sort((a, b) => a - b),
        async openPack(id, onSent) {
            const txId = await islandOpenPackTx(id);
            onSent();
            await sealed(txId);
        },
        errorText: (e) => friendlyChainError(txErrorText(e)),
        readError: 'We couldn\u2019t read your wallet from the Flow blockchain. Try again.',
        async checkScene({rarity, layers, tint}) {
            const entries = Object.entries(layers);
            await fcl.query({cadence: PREVIEW_CADENCE, args: (arg, t) => [
                arg(rarity, t.String),
                arg(entries.map(([k, v]) => ({key: k, value: String(v)})), t.Dictionary({key: t.String, value: t.UInt64})),
                arg(tint, t.Optional(t.String)),
            ]});
        },
        signPrompt: 'Confirm the transaction in your wallet\u2026',
        /** Optional name at terraform: contract setName (1..nameMaxLength characters, free). Hidden while edits are
         *  paused or when the contract charges a "name" fee (the builder sends no payment). */
        nameRules(cfg) {
            const p = (cfg && cfg.paused) || {};
            if (p.all || p.edit || ((cfg && cfg.fees) || []).includes('name')) { return null; }
            return {max: Number(cfg.maxName) || 32, unit: 'chars', checked: false};
        },
        async terraform({ids, layers, tint, name, user, onTx, onStatus}) {
            // a name = the named template (terraform + setName, one transaction); none = the pinned island-terraform as before
            const txId = name ? await islandTerraformNamedTx(ids, layers, tint, name) : await islandTerraformTx(ids, layers, tint);
            onTx(txId);
            onStatus('Terraforming\u2026 waiting for the Flow blockchain to seal the transaction.');
            const tx = await sealed(txId);
            const ev = (tx.events || []).find((e) => /\.FlovatarAsteroidIsland\.Terraformed$/.test(e.type));
            const islandId = ev ? Number(ev.data.id) : null;
            // index it right away (the island page reads the DB first), then show the success dialog
            if (islandId) { onStatus('Your island is ready\u2026'); await refreshIsland(islandId, user.addr, txId); }
            return islandId;
        },
    }));

    // --------------------------------------------------------------------------- /islands/{id}
    // Island page: chain-neutral component ../islands/page.mjs (markup islands/partials/page.blade.php) with the Flow
    // adapter below (FCL scripts + Cadence transactions). The Solana site host uses the same component with the Solana
    // islands program (resources/js/sol-island).
    const FAMILY_THUMB = {Flovatar: 'flovatar', Flobot: 'flobot', FlovatarDustCollectible: 'collectible'};
    const familyOfType = (type, cfg) => ((cfg && cfg.premiumTypes) || CFG.premiumTypes || {})[type] || null;
    Alpine.data('islandPage', islandPage({
        walletMixin,
        loadConfig,
        loadTemplate,
        loadIsland: (id) => getJson('/api/islands/' + id),
        async recoverIsland(id, owner) {
            const who = normalizeAddress(owner) || (window.user && window.user.addr ? normalizeAddress(window.user.addr) : null);
            return who ? refreshIsland(id, who) : null;
        },
        refreshIsland,
        async liveCheck(island, id) {
            const list = await fcl.query({cadence: RESIDENTS_CADENCE, args: (arg, t) => [arg(island.owner, t.Address), arg(String(id), t.UInt64)]});
            const m = {};
            for (const s of (list || [])) { m[s.slot] = {valid: !!s.valid, reason: s.reason || '', type: s.nftType, id: Number(s.nftId)}; }
            return m;
        },
        loadDisplays: (island, rs) => fcl.query({cadence: DISPLAYS_CADENCE, args: (arg, t) => [
            arg(island.owner, t.Address), arg(rs.map((r) => r.type), t.Array(t.String)), arg(rs.map((r) => String(r.id)), t.Array(t.UInt64)),
        ]}),
        familyOf: familyOfType,
        thumb(r, f, display) {
            if (FAMILY_THUMB[f]) { return '/api/image/r/' + FAMILY_THUMB[f] + '/' + r.id + '/thumb.jpg'; }
            return httpUrl(display.thumbnail || r.thumbnail);
        },
        nftThumb(n, f) {
            if (FAMILY_THUMB[f]) { return '/api/image/r/' + FAMILY_THUMB[f] + '/' + n.id + '/thumb.jpg'; }
            return httpUrl(n.thumbnail);
        },
        artUrl(type, id, f) {
            if (f === 'Flovatar') { return '/api/image/nobg/' + id; }
            if (f === 'Flobot') { return '/api/image/flobot/nobg/' + id; }
            if (f === 'FlovatarDustCollectible') { return '/api/image/collectible/' + id; }
            return '';
        },
        /** Page of an NFT: the Flovatar-site pages for its own collections, else the owner's collection page. */
        nftLink(r, f, island) {
            const hex = String(CFG.flovatar || '').replace(/^0x/, '');
            if (f === 'Flovatar') { return '/flovatars/' + r.id; }
            if (f === 'Flobot') { return '/flobots/' + r.id; }
            if (f === 'FlovatarDustCollectible') { return '/collectibles/' + r.id; }
            if (hex && r.type === 'A.' + hex + '.FlovatarComponent.NFT') { return '/components/' + r.id; }
            if (r.type === 'A.' + String(CFG.contract || '').replace(/^0x/, '') + '.FlovatarAsteroidIsland.NFT') { return '/islands/' + r.id; }
            return island ? '/collection/' + island.owner : '#';
        },
        async walletNfts(user, islandId) {
            const {items, notes} = await readWalletNfts({
                addr: user.addr,
                listCollections: (addr) => fcl.query({cadence: WALLET_COLLECTIONS_CADENCE, args: (arg, t) => [arg(addr, t.Address)]}),
                readItems: (addr, paths, start, size, display) => fcl.query({cadence: WALLET_NFTS_CADENCE, args: (arg, t) => [
                    arg(addr, t.Address), arg(paths, t.Array(t.String)), arg(String(start), t.Int), arg(String(size), t.Int), arg([], t.Array(t.String)), arg(display, t.Bool),
                ]}),
            });
            const self = 'A.' + CFG.contract.slice(2) + '.FlovatarAsteroidIsland.NFT';
            return {items: items.filter((n) => !(n.type === self && n.id === islandId)), notes: notes.map(noteText)};
        },
        async checkOwnership(user, sets) {
            const ok = await fcl.query({cadence: OWNERSHIP_CADENCE, args: (arg, t) => [
                arg(user.addr, t.Address), arg(sets.map((x) => x.type), t.Array(t.String)), arg(sets.map((x) => String(x.id)), t.Array(t.UInt64)),
            ]});
            return sets.filter((_, i) => !ok[i]);
        },
        maxSetsPerTx: 25,
        async saveResidents({id, clears, batches}) {
            let last = '';
            for (let b = 0; b < batches.length; b++) {
                const part = batches[b];
                last = await islandUpdateResidentsTx(id, b === 0 ? clears : [], part.map((x) => x.slot), part.map((x) => x.type), part.map((x) => x.id));
                if (b < batches.length - 1) { await sealed(last); }
            }
            return last;
        },
        setLayer: ({id, layer, templateId}) => islandSetLayerTx(id, layer, templateId),
        setText: ({id, name, description}) => islandSetNameDescriptionTx(id, name, description),
        sealed,
        errorText: (e) => friendlyChainError(txErrorText(e)),
        chainName: 'the Flow blockchain',
        premiumHint: 'Scene slots are for Flovatars, Flobots, Sportvatars and Psyche Likees. Drop other NFTs on the display.',
    }));
}
