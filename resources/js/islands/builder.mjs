/**
 * Asteroid Islands builder v2 (KB islands-build.md §E): Sportvatar-builder layout and interaction — category tabs
 * (TerraKits, the scene layers, Tint) with thumbnail grids, a big live preview with rarity / burn badges and a tool bar,
 * review + sign in a dialog. Anyone can play with it (a preview rarity without a wallet); terraforming needs the
 * TerraKit(s). Size budgets are never shown to users (sizeMeter = internal flag ISLANDS_SHOW_SIZE_METER).
 *
 * Chain-neutral: the markup is resources/views/islands/partials/builder.blade.php, and everything that talks to a
 * wallet or a chain goes through the `chain` adapter handed to islandsBuilder(chain):
 *   Flow   resources/js/app/islands.js       (/islands/build of the Flow host: FCL scripts + Cadence transactions)
 *   Solana resources/js/sol-asteroid/index.js (/builder/asteroid of the Solana host: the Solana islands program)
 *
 * Adapter (every member required unless marked optional):
 *   walletMixin()                  {user: {addr}|null, wallet, watchUser(cb), connect(), explorer(txId), short, designation, dapper()}
 *   loadConfig()                   island config (/api/islands/config shape: templates, layers, sceneOrder, svgOpen, …)
 *   loadTemplate(id)               {svg, svgFront, svgLength, svgFrontLength}
 *   sizeMeter                      internal size meter on (never for users)
 *   readInventory(addr)            {deeds: [{id, templateId, rarity, name}], packs: [...]} of that wallet
 *   packIds(inv)                   unopened TerraKit packs (ids) shown on the TerraKits tab
 *   openPack(id, onSent)           opens a pack (onSent() once the transaction is on its way); resolves when done
 *   errorText(e)                   user-facing text of a chain / wallet error
 *   readError                      text when the wallet can't be read
 *   checkScene({rarity, layers, tint, deeds})   dry run of the terraform; throws when the chain refuses it
 *   terraform({ids, deeds, layers, tint, user, onTx, onStatus})  -> island id (or null when not found yet)
 *   signPrompt / waitText          status texts while signing / waiting for the chain
 *   blocked(cfg)                   optional: a reason the chain doesn't accept terraforms now (paused), or ''
 */
import {composeScene, displayFix, sceneBytes, islandRarity, validateScene, isHexColor, RARITIES, DISPLAY_LAYER, isSharedLayer, isMutableLayer, mutableNoun,
    listText, templateFits, postMintOnly, layerOptions, orderedLayers, templateScreen, screenFragment, insertScreen, SCREEN_PLACEHOLDER} from './compose.mjs';
import {withWatermark} from './watermark.mjs';

const svgs = {};               // template id -> {svg, svgFront, svgLength, svgFrontLength} (outside Alpine: big strings)
const thumbUrls = new Map();   // scene key -> object URL
const LAYER_LABELS = {sky: 'Sky', base: 'Base', structure: 'Structure', fub: 'FUB', display: 'Display', foreground: 'Foreground', fx: 'Effects'};
const TAB_ICONS = ['deeds', 'sky', 'base', 'structure', 'fub', 'display', 'foreground', 'fx', 'tint'];
// what each tab tells the player: layers the contract lists as mutable (get_layer_rules mutableLayers, e.g. sky + fx)
// get "You can change the … any time." (built in layerNote, never hardcoded per layer); the display explains itself
const LAYER_NOTES = {
    display: 'Your island\u2019s display shows your other NFTs: every NFT you place on its display slots plays on this screen. Visitors tap it to browse them.',
    fub: 'Reserve a FUB Lot for your future FUB. The FUB building is added later, after your island is minted, when you commit a FUB to this island (permanent).',
};
const TINTS = ['#EF2AC1', '#91E3F9', '#FFEE50', '#52F618', '#FF6E03', '#AED7F7', '#8A4BFF', '#E8384F', '#2FD4B1'];
// chance that Randomize fills an optional layer
const RANDOM_FILL = {sky: 1, structure: 0.85, fub: 0.5, display: 1, foreground: 0.65, fx: 0.6};

let source = null;             // chain.loadTemplate of the page's builder

async function loadSvg(id) {
    if (!svgs[id]) { svgs[id] = await source(id); }
    return svgs[id];
}

/** Builder scene: the chosen parts; a display shows the placeholder of the first standard NFT on its screen. */
function builderSvg(cfg, layers, tint) {
    let svg = composeScene(cfg, layers, tint, null, svgs);
    const did = layers[DISPLAY_LAYER];
    if (did) {
        const info = (cfg.templates || []).find((t) => t.id === did);
        const screen = templateScreen(info);
        if (screen) { svg = insertScreen(svg, screenFragment(screen, SCREEN_PLACEHOLDER, null, 'S1'), svgs[did]); }
    }
    return svg;
}

function sceneUrl(cfg, layers, tint) {
    return URL.createObjectURL(new Blob([displayFix(builderSvg(cfg, layers, tint))], {type: 'image/svg+xml'}));
}

/** The builder component (Alpine.data factory) wired to one chain adapter (see the top of this file). */
export function islandsBuilder(chain) {
    source = chain.loadTemplate;
    return () => ({
    ...chain.walletMixin(),
    cfg: null,
    cfgError: false,
    status: 'idle',      // wallet inventory: idle | loading | ready | error
    error: '',
    inv: null,
    packs: [],
    openingPack: null,
    packMessage: '',
    mode: 'single',      // single | fuse
    selected: [],        // deed ids
    tab: 'deeds',        // deeds | <layer> | tint
    previewRarity: 'common',
    layers: {},
    tintOn: false,
    tint: TINTS[0],
    preview: '',
    previewBusy: false,
    thumbs: {},          // option key -> object URL (current tab)
    notice: '',
    sizeMeter: !!chain.sizeMeter,
    // review / sign
    review: false,
    snap: null,          // what the dialog shows / signs
    step: 'build',       // build | review | signing | done
    chainCheck: '',      // '' | checking | ok | <message>
    understood: false,
    txId: '',
    txStatus: '',
    txError: '',
    islandId: null,
    tints: TINTS,
    rarities: RARITIES,

    async init() {
        try { this.cfg = await chain.loadConfig(); } catch (e) { this.cfgError = true; return; }
        this.readHash();
        if (!Object.keys(this.layers).length) { this.defaultScene(); } else { this.renderPreview(); }
        this.prefetch(this.rarity);
        this.$watch('rarity', (r, old) => {
            if (!r || r === old) { return; }
            const kept = Object.entries(this.layers).every(([name, id]) => templateFits(this.cfg, this.infos[id], name, r));
            if (!kept) {
                this.notice = this.fromDeeds ? 'Your island will be ' + r + ', so the parts switched to ' + r + ' art: every part matches the island\u2019s rarity.' : '';
                this.defaultScene();
            }
            if (!this.tintAllowed) { this.tintOn = false; }
            if (this.tab !== 'deeds' && this.tab !== 'tint' && !this.sceneLayers.includes(this.tab)) { this.tab = 'base'; }
            if (this.tab === 'tint' && !this.tintAllowed) { this.tab = 'base'; }
            this.prefetch(r);
        });
        this.$watch('tab', () => this.renderThumbs());
        this.$watch('notice', (n) => { clearTimeout(this._noticeTimer); if (n) { this._noticeTimer = setTimeout(() => { this.notice = ''; }, 7000); } });
        this.watchUser((u) => { if (u) { this.loadInventory(); } else { this.inv = null; this.selected = []; this.status = 'idle'; } });
    },

    // ---------------- wallet inventory
    async loadInventory() {
        if (!this.user) { return; }
        this.status = 'loading';
        this.error = '';
        try {
            this.inv = await chain.readInventory(this.user.addr);
            this.packs = chain.packIds(this.inv);
            this.selected = this.selected.filter((id) => this.inv.deeds.some((d) => d.id === id));
            this.status = 'ready';
        } catch (e) {
            console.log(e);
            this.status = 'error';
            this.error = chain.readError;
        }
    },
    deedsOf(r) { return this.inv ? this.inv.deeds.filter((d) => d.rarity === r) : []; },
    get hasDeeds() { return !!(this.inv && this.inv.deeds.length); },
    get deedCount() { return this.inv ? this.inv.deeds.length : 0; },

    async openPack(id) {
        if (this.openingPack) { return; }
        if (this.dapper()) { this.packMessage = 'Dapper Wallet can\u2019t open this pack here. Use Flow Wallet.'; return; }
        this.openingPack = id;
        this.packMessage = '';
        const before = new Set((this.inv.deeds || []).map((d) => d.id));
        try {
            await chain.openPack(id, () => { this.packMessage = 'Opening pack #' + id + '\u2026 waiting for the blockchain.'; });
            await this.loadInventory();
            const fresh = this.inv.deeds.filter((d) => !before.has(d.id));
            this.packMessage = 'Pack #' + id + ' opened.' + (fresh.length ? ' New Asteroid TerraKit: ' + fresh.map((d) => d.rarity + ' #' + d.id).join(', ') + '.' : '');
        } catch (e) {
            this.packMessage = 'Pack #' + id + ' wasn\u2019t opened: ' + chain.errorText(e);
        }
        this.openingPack = null;
    },

    // ---------------- deed selection
    setMode(m) { if (this.mode !== m) { this.mode = m; this.selected = []; } },
    isSelected(id) { return this.selected.includes(id); },
    pickIndex(id) { return this.selected.indexOf(id) + 1; },
    deedDisabled(d) { return this.mode === 'fuse' && d.rarity === 'legendary'; },
    toggleDeed(d) {
        if (this.deedDisabled(d)) { return; }
        this.notice = '';
        if (this.mode === 'single') { this.selected = this.isSelected(d.id) ? [] : [d.id]; return; }
        if (this.isSelected(d.id)) { this.selected = this.selected.filter((x) => x !== d.id); return; }
        const r = this.selectedRarity;
        if (r && r !== d.rarity) { this.selected = []; }
        if (this.selected.length < 5) { this.selected = [...this.selected, d.id]; }
    },
    pickFive(r) { this.mode = 'fuse'; this.selected = this.deedsOf(r).slice(0, 5).map((d) => d.id); },
    canFuse(r) { return r !== 'legendary' && this.deedsOf(r).length >= 5; },
    get selectedDeeds() { return this.inv ? this.inv.deeds.filter((d) => this.selected.includes(d.id)) : []; },
    get selectedRarity() { const d = this.selectedDeeds[0]; return d ? d.rarity : null; },
    /** The deed choice is complete: 1 deed, or 5 of one rarity in fuse mode. */
    get deedsReady() {
        const ds = this.selectedDeeds;
        if (this.mode === 'single') { return ds.length === 1; }
        return ds.length === 5 && ds.every((d) => d.rarity === ds[0].rarity) && !!islandRarity(ds[0].rarity, 5);
    },
    /** Rarity being designed: from the deed choice (also while fusing is incomplete), else the preview rarity. */
    get rarity() {
        const r = this.selectedRarity;
        if (r) { return this.mode === 'fuse' ? (islandRarity(r, 5) || r) : r; }
        return this.previewRarity;
    },
    get fromDeeds() { return !!this.selectedRarity; },
    setPreviewRarity(r) { if (!this.fromDeeds && RARITIES.includes(r)) { this.previewRarity = r; } },
    get selectionHint() {
        if (!this.user) { return 'Connect the wallet that holds your TerraKits.'; }
        if (this.status === 'loading') { return 'Reading your wallet\u2026'; }
        if (!this.hasDeeds) { return this.packs.length ? 'Open a TerraKit pack to get its Asteroid TerraKit.' : 'This wallet has no Asteroid TerraKits.'; }
        if (this.mode === 'single') { return this.selected.length ? 'One ' + this.selectedRarity + ' TerraKit: ' + (/^[aeiou]/.test(this.rarity) ? 'an ' : 'a ') + this.rarity + ' island.' : 'Pick the TerraKit to redeem.'; }
        const n = this.selected.length;
        if (n < 5) { return n ? 'Pick ' + (5 - n) + ' more ' + this.selectedRarity + ' TerraKit' + (5 - n === 1 ? '' : 's') + ' to fuse.' : 'Pick 5 TerraKits of the same rarity.'; }
        return '5 ' + this.selectedRarity + ' TerraKits fuse into one ' + this.rarity + ' island.';
    },
    deedImage(d) { return chain.deedImage ? chain.deedImage(d) : '/api/image/template/' + d.templateId; },

    // ---------------- tabs
    get sceneLayers() {
        if (!this.cfg) { return []; }
        return orderedLayers(this.cfg).filter((name) => ((this.cfg.layers[name] || {}).allowed || []).includes(this.rarity));
    },
    get tabs() {
        const t = [{key: 'deeds', label: 'TerraKits'}];
        for (const name of this.sceneLayers) { t.push({key: name, label: this.layerLabel(name)}); }
        if (this.tintAllowed) { t.push({key: 'tint', label: 'Tint'}); }
        return t;
    },
    layerLabel(name) { return LAYER_LABELS[name] || name; },
    /** Short note under a layer's info card: mutable layers (from the contract) can change any time; display: what it shows. */
    layerNote(name) {
        const parts = [];
        if (LAYER_NOTES[name]) { parts.push(LAYER_NOTES[name]); }
        if (this.isMutable(name)) { parts.push('You can change the ' + mutableNoun(name) + ' any time.'); }
        return parts.join(' ');
    },
    /** The owner can change this layer after terraforming (contract mutableLayers, e.g. sky and fx). */
    isMutable(name) { return isMutableLayer(this.cfg, name); },
    isShared(name) { return isSharedLayer(this.cfg, name); },
    setTab(k) { this.tab = k; this.$nextTick(() => { const g = this.$refs.grid; if (g) { g.scrollTop = 0; g.scrollLeft = 0; } }); },
    isLayerTab() { return this.tab !== 'deeds' && this.tab !== 'tint'; },
    tabBadge(k) {
        if (k === 'deeds') { return this.selected.length ? String(this.selected.length) : ''; }
        return '';
    },
    /** Category icon of a tab (public/images/islands/tab-<key>[-on].svg; "on" = brand colours, shown on the active tab). */
    tabIcon(k, on) { return TAB_ICONS.includes(k) ? '/images/islands/tab-' + k + (on ? '-on' : '') + '.svg' : ''; },
    /** An optional layer left on None: its tab icon is dimmed. */
    tabEmpty(k) { return k !== 'deeds' && k !== 'tint' && !this.layers[k]; },
    nextTab() {
        const keys = this.tabs.map((t) => t.key);
        const i = keys.indexOf(this.tab);
        if (i >= 0 && i < keys.length - 1) { this.setTab(keys[i + 1]); }
    },

    // ---------------- scene
    /** Required by the contract, and (round 4, Luca) the display as soon as there is display art. */
    isRequired(name) {
        if (((this.cfg.layers[name] || {}).required || []).includes(this.rarity)) { return true; }
        return name === DISPLAY_LAYER && this.optionsFor(name).length > 0;
    },
    /** Shared layers (sky, effects, display) list every enabled template, whatever the rarity; others are rarity-locked. */
    optionsFor(name) { return layerOptions(this.cfg, name, this.rarity); },
    rarityTag(t) { return t && t.rarity !== this.rarity && t.rarity !== 'any' ? t.rarity : ''; },
    get infos() { const m = {}; for (const t of ((this.cfg && this.cfg.templates) || [])) { m[t.id] = t; } return m; },
    get tintAllowed() { return !!this.cfg && (this.cfg.tintRarities || []).includes(this.rarity); },
    get tintValue() { return this.tintAllowed && this.tintOn && isHexColor(this.tint) ? this.tint.toLowerCase() : null; },
    get problems() {
        if (!this.cfg) { return []; }
        const p = validateScene(this.cfg, this.rarity, this.layers, this.tintValue, this.infos);
        // the contract marks the display required (all rarities); before that the builder required it once art existed
        if (this.isRequired(DISPLAY_LAYER) && this.sceneLayers.includes(DISPLAY_LAYER) && !this.layers[DISPLAY_LAYER]) { p.push('Pick a display'); }
        return [...new Set(p)];
    },
    get selectedInfo() { const id = this.layers[this.tab]; return id ? this.infos[id] || null : null; },
    isAnimated(t) { return !!(t && t.metadata && (t.metadata.animated || /anim/i.test(String(t.metadata.motion || '')))) || /\(animated\)/i.test((t && t.description) || ''); },
    usedBy(t) { const n = Number((t && t.usage) || 0); return n === 1 ? '1 island' : n + ' islands'; },
    missingLayers() { return this.sceneLayers.filter((n) => this.isRequired(n) && !this.optionsFor(n).length); },
    defaultScene() {
        const layers = {};
        for (const name of this.sceneLayers) {
            const opts = this.optionsFor(name);
            if (opts.length && (this.isRequired(name) || name === 'sky' || name === 'structure')) { layers[name] = opts[0].id; }
        }
        this.layers = layers;
        this.tintOn = false;
        this.changed();
    },
    randomize() {
        const layers = {};
        for (const name of this.sceneLayers) {
            const opts = this.optionsFor(name);
            if (!opts.length) { continue; }
            if (this.isRequired(name) || Math.random() < (RANDOM_FILL[name] ?? 0.6)) { layers[name] = opts[Math.floor(Math.random() * opts.length)].id; }
        }
        this.layers = layers;
        if (this.tintAllowed) {
            this.tintOn = Math.random() < 0.45;
            if (this.tintOn) { this.tint = TINTS[Math.floor(Math.random() * TINTS.length)]; }
        }
        this.notice = '';
        this.changed();
    },
    pick(name, id) {
        const l = {...this.layers};
        if (id === null || id === '' || id === undefined) {
            if (this.isRequired(name)) { return; }
            delete l[name];
        } else { l[name] = Number(id); }
        this.layers = l;
        this.notice = '';
        this.changed();
    },
    setTint(v) {
        if (v === null) { this.tintOn = false; } else if (isHexColor(v)) { this.tint = v; this.tintOn = true; }
        this.changed();
    },
    changed() {
        this.writeHash();
        this.renderPreview();
        this.renderThumbs();
    },
    prefetch(r) {
        if (!this.cfg) { return; }
        for (const t of (this.cfg.templates || []).filter((x) => x.enabled && (x.rarity === r || templateFits(this.cfg, x, x.layer, r)))) { loadSvg(t.id).catch(() => {}); }
    },
    async renderPreview() {
        if (!this.cfg) { return; }
        this.previewBusy = true;
        try {
            await Promise.all(Object.values(this.layers).map((id) => loadSvg(id)));
            const url = sceneUrl(this.cfg, this.layers, this.tintValue);
            const old = this.preview;
            this.preview = url;
            if (old) { setTimeout(() => URL.revokeObjectURL(old), 2000); }
        } catch (e) { console.log(e); }
        this.previewBusy = false;
    },
    /** Option thumbnails of the active tab: the current scene with that option swapped in (no sky, except on Sky). */
    optionLayers(name, id) {
        const l = {...this.layers};
        if (name !== 'sky') { delete l.sky; }
        if (id === null) { delete l[name]; } else { l[name] = id; }
        return l;
    },
    thumbKey(name, id) { return name + ':' + (id === null ? 'none' : id); },
    thumb(name, id) { return this.thumbs[this.thumbKey(name, id)] || ''; },
    async renderThumbs() {
        if (!this.cfg) { return; }
        // a number, not an object: Alpine wraps stored objects in proxies, so an identity check would never match
        const token = this._thumbToken = (this._thumbToken || 0) + 1;
        const jobs = [];
        if (this.isLayerTab()) {
            const name = this.tab;
            if (!this.isRequired(name)) { jobs.push([this.thumbKey(name, null), this.optionLayers(name, null), this.tintValue]); }
            for (const t of this.optionsFor(name)) { jobs.push([this.thumbKey(name, t.id), this.optionLayers(name, t.id), this.tintValue]); }
        }
        const next = {};
        for (const [key, layers, tint] of jobs) {
            const sig = JSON.stringify([layers, tint]);
            let url = thumbUrls.get(sig);
            if (!url) {
                try { await Promise.all(Object.values(layers).map((id) => loadSvg(id))); } catch (e) { continue; }
                if (token !== this._thumbToken) { return; }
                url = sceneUrl(this.cfg, layers, tint);
                thumbUrls.set(sig, url);
            }
            next[key] = url;
        }
        if (token !== this._thumbToken) { return; }
        this.thumbs = next;
        // keep the cache bounded: drop URLs no longer shown
        if (thumbUrls.size > 160) {
            const live = new Set(Object.values(next));
            for (const [sig, url] of thumbUrls) { if (!live.has(url)) { URL.revokeObjectURL(url); thumbUrls.delete(sig); } }
        }
    },

    // ---------------- permalink (#r=epic&sky=28&base=31&tint=ef2ac1), like the Sportvatar builder's hash
    writeHash() {
        const p = new URLSearchParams();
        p.set('r', this.rarity);
        for (const name of this.sceneLayers) { if (this.layers[name]) { p.set(name, String(this.layers[name])); } }
        if (this.tintValue) { p.set('tint', this.tintValue.slice(1)); }
        history.replaceState(null, '', window.location.pathname + window.location.search + '#' + p.toString());
    },
    readHash() {
        const h = window.location.hash.replace(/^#/, '');
        if (!h) { return; }
        const p = new URLSearchParams(h);
        const r = p.get('r');
        if (RARITIES.includes(r)) { this.previewRarity = r; }
        const layers = {};
        for (const name of this.sceneLayers) {
            const id = Number(p.get(name));
            const t = this.infos[id];
            if (templateFits(this.cfg, t, name, this.rarity) && !postMintOnly(t)) { layers[name] = id; }
        }
        if (this.sceneLayers.every((n) => !this.isRequired(n) || layers[n])) { this.layers = layers; }
        const tint = '#' + (p.get('tint') || '');
        if (this.tintAllowed && isHexColor(tint)) { this.tint = tint; this.tintOn = true; }
    },

    // ---------------- tools
    /** PNG of the design. Always stamped "UNMINTED ISLAND" (like the Flovatar / Sportvatar builders): nothing that
     *  leaves the builder can pass for a terraformed island. Island pages render real islands and never use this. */
    async savePng() {
        if (!this.cfg || !this.preview) { return; }
        let url = '';
        try {
            await Promise.all(Object.values(this.layers).map((id) => loadSvg(id)));
            const svg = withWatermark(displayFix(builderSvg(this.cfg, this.layers, this.tintValue)));
            if (!svg.includes('id="isb-unminted"')) { return; }
            url = URL.createObjectURL(new Blob([svg], {type: 'image/svg+xml'}));
            const img = new Image();
            img.src = url;
            await img.decode();
            const c = document.createElement('canvas');
            c.width = 1200; c.height = Math.round(1200 * 4033 / 3025);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            const b = await new Promise((res) => c.toBlob(res, 'image/png'));
            if (!b) { return; }
            const a = document.createElement('a');
            a.href = URL.createObjectURL(b);
            a.download = 'island-' + this.rarity + '-unminted.png';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        } catch (e) { console.log(e); }
        if (url) { URL.revokeObjectURL(url); }
    },
    // size meter: internal art-production aid only (ISLANDS_SHOW_SIZE_METER)
    get budget() { return (this.cfg && this.cfg.budget || {})[this.rarity] || 0; },
    get bytes() { return this.cfg ? sceneBytes(this.layers, this.infos) : 0; },
    get budgetPct() { return this.budget ? Math.min(100, Math.round(this.bytes * 100 / this.budget)) : 0; },
    kb(n) { return (Math.round(Number(n || 0) / 100) / 10).toLocaleString() + ' KB'; },

    // ---------------- main button (Sportvatar: one call to action under the preview, a warning tooltip above it)
    get cta() {
        if (!this.cfg) { return {label: 'Terraform', disabled: true, hint: ''}; }
        if (!this.user) { return {label: 'Connect to terraform', action: 'connect', hint: ''}; }
        if (this.dapper()) { return {label: 'Terraform', disabled: true, hint: 'Dapper Wallet can\u2019t sign this transaction. Use Flow Wallet.'}; }
        if (this.status === 'loading') { return {label: 'Reading wallet\u2026', disabled: true, hint: ''}; }
        if (this.status === 'error') { return {label: 'Try again', action: 'reload', hint: this.error}; }
        if (!this.hasDeeds) { return {label: this.packs.length ? 'Open a pack' : 'No TerraKits', action: this.packs.length ? 'deeds' : '', disabled: !this.packs.length, hint: this.selectionHint}; }
        if (!this.deedsReady) { return {label: this.mode === 'fuse' ? 'Pick 5 TerraKits' : 'Pick your TerraKit', action: 'deeds', hint: this.tab === 'deeds' ? '' : this.selectionHint}; }
        const blocked = chain.blocked ? chain.blocked(this.cfg) : '';
        if (blocked) { return {label: 'Terraform', disabled: true, hint: blocked}; }
        if (this.missingLayers().length) { return {label: 'Terraform', disabled: true, hint: 'No ' + this.rarity + ' art for ' + this.missingLayers().map((n) => this.layerLabel(n)).join(', ') + ' yet.'}; }
        if (this.problems.length) { return {label: 'Terraform', disabled: true, hint: this.problems[0]}; }
        return {label: 'Terraform island', action: 'review', hint: ''};
    },
    ctaClick() {
        const c = this.cta;
        if (c.disabled) { return; }
        if (c.action === 'connect') { this.connect(); } else if (c.action === 'reload') { this.loadInventory(); } else if (c.action === 'review') { this.openReview(); } else if (c.action === 'deeds') {
            this.setTab('deeds');
            this.$nextTick(() => { const g = this.$refs.grid; if (g && g.scrollIntoView) { g.scrollIntoView({block: 'nearest', behavior: 'smooth'}); } });
        }
    },
    get stepState() {
        return {
            deeds: this.deedsReady || this.step === 'done' ? 'done' : (this.tab === 'deeds' && !this.review ? 'active' : ''),
            design: this.review || this.step === 'done' ? 'done' : (this.tab !== 'deeds' ? 'active' : ''),
            terraform: this.step === 'done' ? 'done' : (this.review ? 'active' : ''),
        };
    },
    get burnText() {
        if (!this.fromDeeds) { return 'Pick a TerraKit to terraform \u2022 '; }
        const n = this.selected.length;
        if (this.mode === 'fuse' && n < 5) { return 'Fuse 5 ' + this.selectedRarity + ' TerraKits \u2022 ' + n + ' of 5 picked \u2022 '; }
        return 'You will burn ' + (n === 1 ? 'a ' + this.selectedRarity + ' TerraKit' : n + ' ' + this.selectedRarity + ' TerraKits') + ' \u2022 ';
    },

    // ---------------- review + sign (dialog)
    openReview() {
        if (!this.deedsReady || this.problems.length || !this.user || this.dapper()) { return; }
        this._returnFocus = document.activeElement;
        // snapshot: the dialog keeps showing what is being signed (the inventory reloads after the burn)
        const deeds = this.selectedDeeds.map((d) => ({id: d.id, rarity: d.rarity, templateId: d.templateId}));
        this.snap = {
            rarity: this.rarity, deeds, fused: deeds.length === 5, deedRarity: this.selectedRarity, tint: this.tintValue,
            parts: this.sceneLayers.map((n) => ({key: n, layer: this.layerLabel(n), name: this.layerName(n),
                note: this.isMutable(n) ? 'change any time' : ''})),
            mutable: this.sceneLayers.filter((n) => this.isMutable(n)),
            mutableText: listText(this.sceneLayers.filter((n) => this.isMutable(n)).map(mutableNoun)),
            url: sceneUrl(this.cfg, this.layers, this.tintValue),
        };
        this.review = true;
        this.step = 'review';
        this.understood = false;
        this.txError = '';
        this.txStatus = '';
        document.documentElement.classList.add('isb-modal-open');
        this.checkOnChain();
        this.$nextTick(() => { const el = this.$refs.reviewClose; if (el) { el.focus(); } });
    },
    closeReview() {
        if (this.step === 'signing') { return; }
        this.review = false;
        if (this.step !== 'done') { this.step = 'build'; }
        document.documentElement.classList.remove('isb-modal-open');
        const el = this._returnFocus;
        if (el && el.focus && document.contains(el)) { el.focus({preventScroll: true}); }
    },
    onEscape() { if (this.review) { this.closeReview(); } },
    trapFocus(e) {
        const card = this.$refs.reviewCard;
        if (!card) { return; }
        const els = [...card.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
        if (!els.length) { e.preventDefault(); return; }
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    },
    async checkOnChain() {
        this.chainCheck = 'checking';
        try {
            await chain.checkScene({rarity: this.rarity, layers: {...this.layers}, tint: this.tintValue, deeds: this.selectedDeeds, user: this.user});
            this.chainCheck = 'ok';
        } catch (e) { this.chainCheck = chain.errorText(e) || 'The island contract can\u2019t check this scene right now.'; }
    },
    layerName(name) { const id = this.layers[name]; return id && this.infos[id] ? this.infos[id].name : 'None'; },
    get canSign() { return this.step === 'review' && this.understood && this.chainCheck === 'ok' && this.deedsReady && !this.dapper() && !!this.user; },
    async terraform() {
        if (!this.canSign) { return; }
        this.step = 'signing';
        this.txStatus = chain.signPrompt;
        this.txError = '';
        try {
            // the adapter signs, waits for the chain and indexes the island (the island page reads it right away)
            this.islandId = await chain.terraform({ids: [...this.selected], deeds: this.selectedDeeds, layers: {...this.layers}, tint: this.tintValue, user: this.user,
                onTx: (id) => { this.txId = id; }, onStatus: (s) => { this.txStatus = s; }});
            this.txStatus = '';
            this.step = 'done';
            this.loadInventory();
        } catch (e) {
            this.step = 'review';
            this.txStatus = '';
            this.txError = this.dapper() ? 'Dapper Wallet can\u2019t sign this transaction.' : chain.errorText(e);
            this.loadInventory();
        }
    },
    startOver() {
        this.review = false;
        this.step = 'build';
        this.islandId = null;
        this.txId = '';
        document.documentElement.classList.remove('isb-modal-open');
        this.setTab('deeds');
    },
    });
}
