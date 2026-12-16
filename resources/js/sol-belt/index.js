/**
 * /islands on the Solana site host: the WebGL Asteroid belt (resources/views/sol-islands/belt.blade.php,
 * App\Http\Controllers\SolanaIslandsBeltController, docs/SOLANA-ISLANDS.md § Belt).
 *
 * Alpine component `solBelt`: the Flow belt's page logic (resources/js/app/islands.js islandsBelt) on Solana data:
 *   - manifest /islands/api/belt (same compact format as the Flow belt; read from the islands program, 10 s cache),
 *   - the scene is the same lazy chunk code (../islands/belt/scene.js); its atlas pages are drawn in the browser from each
 *     island's art (`art` in the manifest: the scene without its sky, content-keyed SVG),
 *   - click → details dialog (GET /islands/api/islands/{serial}) → "Visit the island" = /islands/{serial},
 *   - "My islands" + TerraKit counts for the site wallet (window.FlovatarWallet, /islands/api/wallet/{address}),
 *   - list view = fallback (no WebGL, prefers-reduced-motion, ?view=list), `?demo=N` placeholder belt (not on mainnet),
 *     `?fps=1` stats, `?focus=N` fly to an island. `window.__belt` = the scene (QA).
 * Registered on alpine:init (app.js starts Alpine); the three.js scene and the island array stay outside Alpine's
 * reactive data (a Proxy around either is slow).
 */
import {islandsFromManifest, demoIslands, parseIslandQuery, designationOf} from '../islands/belt/orbits.mjs';

const BOOT = window.SOL_BELT || {};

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

const shortAddr = (a) => (a ? a.slice(0, 4) + '\u2026' + a.slice(-4) : '');
const mq = (q) => !!(window.matchMedia && window.matchMedia(q).matches);

let beltScene = null;
let beltItems = [];
let beltTex = null;
let realItems = [];      // the chain's islands (the demo toggle adds/removes placeholders on top of these)
let demoCell = {per: 336, prefix: 'K313/'};
let prefix = BOOT.prefix || 'K313/';

export function solBelt() {
    return {
        view: 'list',
        ready: false,
        loadError: false,
        canWebgl: false,
        reduced: false,
        sceneState: 'idle',
        version: 0,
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
        demoAllowed: !!BOOT.demo,
        fps: null,
        showFps: false,
        hint: true,
        touch: false,
        panelOpen: true,
        following: false,
        address: '',
        kits: null,
        center: BOOT.center || '',

        init() {
            const qs = new URLSearchParams(window.location.search);
            this.reduced = mq('(prefers-reduced-motion: reduce)');
            this.canWebgl = window.__beltGL !== undefined ? !!window.__beltGL : webglLikely();
            const want = qs.get('view');
            this.view = want === 'list' || !this.canWebgl ? 'list' : (want === 'belt' || !this.reduced ? 'belt' : 'list');
            this.showFps = qs.get('fps') === '1';
            this.touch = mq('(pointer: coarse)');
            this.panelOpen = !mq('(max-width: 767px)');
            if (window.location.hash === '#mine') { this.mineOnly = true; }
            if (BOOT.demo && qs.has('demo')) {
                const n = parseInt(qs.get('demo'), 10);
                this.demo = Math.max(0, Math.min(5000, n > 1 ? n : (n === 0 ? 0 : (BOOT.demoDefault || 2000))));
            }
            this._focus = parseInt(qs.get('focus'), 10) || null;
            this.watchWallet();
            this.$watch('rarity', () => this.applyFilter());
            this.$watch('mineOnly', () => this.applyFilter());
            this.load();
        },

        // ---------------------------------------------------------------- data
        async load() {
            try {
                const m = await getJson(BOOT.manifest || '/islands/api/belt');
                prefix = m.prefix || prefix;
                let items = islandsFromManifest(m);
                realItems = items;
                demoCell = {per: m.cell.per, prefix: m.prefix};
                beltTex = {grid: m.cell, atlases: m.atlases || {}, art: m.art, sprite: m.sprite};
                if (this.demo > 0) { items = items.concat(demoIslands(items, this.demo, m.cell.per, m.prefix)); }
                this.setItems(items);
                this.ready = true;
                if (this.view === 'belt') { await this.startScene(); }
                if (this._focus) { const i = this.find(this._focus); if (i) { this.go(i); } }
            } catch (e) {
                console.error(e);
                this.loadError = true;
                this.ready = true;
                this.view = 'list';
                document.documentElement.classList.remove('belt-3d');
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

        // ---------------------------------------------------------------- wallet (site wallet of the Solana host)
        watchWallet() {
            const w = window.FlovatarWallet;
            const sync = (snap) => {
                const a = (snap && snap.address) || (w && w.address) || '';
                if (a === this.address) { return; }
                this.address = a;
                this.kits = null;
                if (a) { this.loadKits(); } else { this.mineOnly = false; this.applyFilter(); }
            };
            window.addEventListener('sol-wallet-change', (e) => sync(e.detail));
            if (w) { sync(w.snapshot ? w.snapshot() : null); }
        },
        async loadKits() {
            const a = this.address;
            try {
                const d = await getJson((BOOT.api || '/islands/api') + '/wallet/' + encodeURIComponent(a));
                if (a === this.address) { this.kits = d.terrakits || []; }
            } catch (e) { if (a === this.address) { this.kits = []; } }
        },
        kitCount(r) { return (this.kits || []).filter((k) => k.rarity === r).length; },
        connect() {
            const w = window.FlovatarWallet;
            if (w && w.connect) { w.connect().catch(() => {}); }
        },

        // ---------------------------------------------------------------- 3D scene
        async startScene() {
            if (beltScene) { beltScene.start(); return; }
            if (this.sceneState === 'loading') { return; }
            this.sceneState = 'loading';
            try {
                const {BeltScene} = await import(/* webpackChunkName: "sol-belt-scene" */ '../islands/belt/scene');
                await this.$nextTick();
                const low = mq('(pointer: coarse)') || Math.min(window.innerWidth, window.innerHeight) < 600;
                beltScene = new BeltScene(this.$refs.canvas, {
                    reducedMotion: this.reduced, low,
                    onHover: (item, x, y) => this.onHover(item, x, y),
                    onSelect: (item, e) => this.onSelect(item, e),
                    onTrack: (s) => this.onTrack(s),
                    onInteract: () => { this.hint = false; },
                    onStats: (st) => { if (this.showFps) { this.fps = {...st}; } },
                    onLost: () => { this.sceneState = 'failed'; this.view = 'list'; document.documentElement.classList.remove('belt-3d'); },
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
            // the site bar sits over the top of the stage: it is covered too
            const nav = document.getElementById('main-nav');
            const bar = nav ? Math.max(0, nav.getBoundingClientRect().bottom - st.top) : 0;
            if (mq('(max-width: 767px)')) {
                beltScene.setInsets(0, Math.min(st.height * 0.35, Math.max(bar, r.bottom - st.top)));
            } else {
                beltScene.setInsets(Math.min(st.width * 0.4, Math.max(0, r.right - st.left)), Math.min(st.height * 0.2, bar));
            }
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
            if (this.mineOnly && (!this.address || i.owner !== this.address)) { return false; }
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
        mineCount() { return this.version >= 0 && this.address ? beltItems.filter((i) => i.owner === this.address).length : 0; },
        toggleMine() {
            this.mineOnly = !this.mineOnly;
            history.replaceState(null, '', this.mineOnly ? '#mine' : window.location.pathname + window.location.search);
        },
        find(id) { return beltItems.find((i) => i.id === id) || null; },
        /** Card / dialog art: the full scene with its sky (the belt itself uses the cut-out). */
        // ?v = the belt art key (layers + tint + residents): the edge / browser cache of scene.svg can't show old residents
        image(i) { return i ? '/islands/' + (i.demo ? i.src : i.id) + '/scene.svg' + (!i.demo && i.key ? '?v=' + i.key : '') : ''; },
        title(i) { return i ? (i.name || (i.demo ? 'Placeholder island' : 'Unnamed island')) : ''; },
        designationOf(id) { return designationOf(id, prefix); },
        short: shortAddr,
        ownerUrl(a) {
            if (!a) { return '#'; }
            return BOOT.collection ? '/collection/' + a : (BOOT.explorer || 'https://explorer.solana.com') + '/address/' + a + (BOOT.explorerSuffix || '');
        },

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
                this.searchMsg = id !== null ? 'No island ' + designationOf(id, prefix) + ' in the belt yet.' : 'No island with that name. Try a number, e.g. ' + designationOf(1, prefix) + '.';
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
                if (mq('(max-width: 767px)')) { this.panelOpen = false; }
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
        // Top-right "Demo 2k" button (not on mainnet): the same placeholder belt as ?demo, switched in place; the URL
        // follows (?demo=N / none) so a reload or a shared link shows the same belt.
        toggleDemo() {
            if (!this.demoAllowed || !this.ready) { return; }
            this.closeModal();
            this.resetView();
            this.demo = this.demo > 0 ? 0 : (BOOT.demoDefault || 2000);
            const extra = this.demo > 0 ? demoIslands(realItems, this.demo, demoCell.per, demoCell.prefix) : [];
            this.setItems(realItems.concat(extra));
            try {
                const u = new URL(window.location.href);
                if (this.demo > 0) { u.searchParams.set('demo', String(this.demo)); } else { u.searchParams.delete('demo'); }
                window.history.replaceState(window.history.state, '', u.toString());
            } catch (e) { /* URL sync is a convenience only */ }
        },
        demoLabel() {
            const n = BOOT.demoDefault || 2000;
            return 'Demo ' + (n >= 1000 && n % 1000 === 0 ? (n / 1000) + 'k' : n);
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

        // ---------------------------------------------------------------- dialog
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
                const d = await getJson((BOOT.api || '/islands/api') + '/islands/' + i.id);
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
        validResidents() { return this.detail ? (this.detail.residentsList || []).filter((r) => r.valid) : []; },
        residentThumb(r) { return (BOOT.api || '/islands/api') + '/art/' + r.asset; },
        terraformed() {
            const t = this.detail ? this.detail.terraformedAt : (this.modal && this.modal.updated);
            if (!t) { return ''; }
            const d = new Date(Number(t) * 1000);
            return isNaN(d) ? '' : d.toLocaleDateString(undefined, {year: 'numeric', month: 'short', day: 'numeric'});
        },
    };
}

if (typeof document !== 'undefined') {
    document.addEventListener('alpine:init', () => {
        window.Alpine.data('solBelt', solBelt);
    });
}
