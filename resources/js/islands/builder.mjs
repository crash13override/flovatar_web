/**
 * Asteroid Islands builder (KB islands-build.md §E; v3 = KB asteroid-builder-solana.md §v3, Luca 16 Dec 2026):
 * Sportvatar-builder layout — a sidebar with ONLY the scene layers (+ Tint), thumbnail grids, a big live preview with
 * rarity / burn badges and a tool bar, review + sign in a dialog.
 *
 * v3 works like the Flovatar / Flobot / Psyche Likee builders: every layer always has a part (pre-selected on load),
 * each layer offers the parts of ALL rarities, and each sidebar item shows the rarity colour of its part. The island's
 * rarity is DERIVED from the parts (compose.mjs sceneRarity: the rarity of the rarity-bound parts, which the chain
 * requires to be all the same; picking a part of another rarity moves the island to it — alignScene). The TerraKit is
 * chosen at the end, in the review dialog, like the Flobot kit: 1 TerraKit of the island's rarity, or 5 of the tier
 * below to fuse. Anyone can design without a wallet; terraforming needs the TerraKit(s). Size budgets are never shown
 * to users (sizeMeter = internal flag ISLANDS_SHOW_SIZE_METER).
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
 *   packIds(inv)                   unopened TerraKit packs (ids) offered in the review dialog
 *   openPack(id, onSent)           opens a pack (onSent() once the transaction is on its way); resolves when done
 *   errorText(e)                   user-facing text of a chain / wallet error
 *   readError                      text when the wallet can't be read
 *   checkScene({rarity, layers, tint, deeds, name})   dry run of the terraform; throws when the chain refuses it
 *   terraform({ids, deeds, layers, tint, name, user, onTx, onStatus})  -> island id (or null when not found yet); a
 *                                  non-empty `name` is set IN THE SAME transaction (one signature), '' = no name
 *   nameRules(cfg)                 optional: {max, unit: 'chars'|'bytes', checked} of the optional island name asked in
 *                                  the review dialog, or null when the chain can't name an island right now (edit paused,
 *                                  a name fee configured) — the field is then hidden. `checked`: checkScene uses the name
 *   signPrompt / waitText          status texts while signing / waiting for the chain
 *   blocked(cfg)                   optional: a reason the chain doesn't accept terraforms now (paused), or ''
 *   deedImage(deed)                optional: TerraKit art URL (default /api/image/template/<templateId>)
 */
import {composeScene, displayFix, sceneBytes, validateScene, isHexColor, RARITIES, NEXT_TIER, DISPLAY_LAYER, isSharedLayer, isMutableLayer, mutableNoun,
    listText, templateFits, postMintOnly, layerOptions, orderedLayers, templateScreen, screenFragment, insertScreen, SCREEN_PLACEHOLDER,
    allLayerOptions, sceneRarity, boundRarities, alignScene, payOptions} from './compose.mjs';
import {withWatermark} from './watermark.mjs';
import {nameLength, nameError, cleanName} from './island-name.mjs';

const svgs = {};               // template id -> {svg, svgFront, svgLength, svgFrontLength} (outside Alpine: big strings)
const pending = {};            // template id -> in-flight load
const thumbUrls = new Map();   // scene key -> object URL
const LAYER_LABELS = {sky: 'Sky', base: 'Base', structure: 'Structure', fub: 'FUB', display: 'Display', foreground: 'Foreground', fx: 'Effects'};
const TAB_ICONS = ['sky', 'base', 'structure', 'fub', 'display', 'foreground', 'fx', 'tint'];
// what each tab tells the player: layers the contract lists as mutable (get_layer_rules mutableLayers, e.g. sky + fx)
// get "You can change the … any time." (built in layerNote, never hardcoded per layer); the display explains itself
const LAYER_NOTES = {
    display: 'Your island\u2019s display shows your other NFTs: every NFT you place on its display slots plays on this screen. Visitors tap it to browse them.',
    fub: 'Reserve a FUB Lot for your future FUB. The FUB building is added later, after your island is minted, when you commit a FUB to this island (permanent).',
};
const TINTS = ['#EF2AC1', '#91E3F9', '#FFEE50', '#52F618', '#FF6E03', '#AED7F7', '#8A4BFF', '#E8384F', '#2FD4B1'];
const an = (r) => (/^[aeiou]/.test(String(r)) ? 'an ' : 'a ') + r;

let source = null;             // chain.loadTemplate of the page's builder

/** Template art, loaded once; a failed read (e.g. a rate-limited API) is retried once after a short pause. */
async function loadSvg(id) {
    if (svgs[id]) { return svgs[id]; }
    if (!pending[id]) {
        pending[id] = (async () => {
            try { svgs[id] = await source(id); } catch (e) {
                await new Promise((r) => setTimeout(r, 1500));
                svgs[id] = await source(id);
            }
            return svgs[id];
        })().finally(() => { delete pending[id]; });
    }
    return pending[id];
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
    // TerraKit(s) to burn, chosen in the review dialog: 1 of the island's rarity (single) or 5 of the tier below (fuse)
    mode: 'single',      // single | fuse
    selected: [],        // deed ids
    tab: 'sky',          // <layer> | tint
    designRarity: 'common', // rarity of a scene without rarity-bound parts (never, base is required) / of the defaults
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
    islandName: '',      // optional name typed in the review dialog (signed with the terraform when valid + non-empty)
    tints: TINTS,
    rarities: RARITIES,

    async init() {
        try { this.cfg = await chain.loadConfig(); } catch (e) { this.cfgError = true; return; }
        this.tab = this.tabs.length ? this.tabs[0].key : 'base';
        this.readHash();
        if (!Object.keys(this.layers).length) { this.defaultScene(); } else { this.changed(); }
        this.prefetch(this.rarity);
        this.$watch('rarity', (r, old) => {
            if (!r || r === old) { return; }
            if (!this.tintAllowed) { this.tintOn = false; }
            if (this.tab !== 'tint' && !this.sceneLayers.includes(this.tab)) { this.tab = 'base'; }
            if (this.tab === 'tint' && !this.tintAllowed) { this.tab = 'base'; }
            this.prefetch(r);
        });
        this.$watch('tab', () => this.renderThumbs());
        this.$watch('notice', (n) => { clearTimeout(this._noticeTimer); if (n) { this._noticeTimer = setTimeout(() => { this.notice = ''; }, 8000); } });
        this.$watch('islandName', () => this.nameChanged());
        this.watchUser((u) => { if (u) { this.loadInventory(); } else { this.inv = null; this.selected = []; this.status = 'idle'; } });
    },

    // ---------------- wallet inventory
    async loadInventory() {
        if (!this.user) { return; }
        this.status = 'loading';
        this.error = '';
        try {
            const inv = await chain.readInventory(this.user.addr);
            // TerraKits burned by this page stay out even when the chain read right after the burn is still the old one
            const burned = this._burned || new Set();
            inv.deeds = (inv.deeds || []).filter((d) => !burned.has(d.id));
            this.inv = inv;
            this.packs = chain.packIds(this.inv);
            this.selected = this.selected.filter((id) => this.inv.deeds.some((d) => d.id === id));
            this.status = 'ready';
            if (this.review && this.step === 'review') { this.autoPay(); }
        } catch (e) {
            console.log(e);
            this.status = 'error';
            this.error = chain.readError;
        }
    },
    deedsOf(r) { return this.inv ? this.inv.deeds.filter((d) => d.rarity === r) : []; },
    get hasDeeds() { return !!(this.inv && this.inv.deeds.length); },
    get deedCount() { return this.inv ? this.inv.deeds.length : 0; },
    /** "2 common, 1 epic" (what this wallet holds), or "no TerraKits". */
    get walletKits() {
        const parts = RARITIES.map((r) => [r, this.deedsOf(r).length]).filter(([, n]) => n).map(([r, n]) => n + ' ' + r);
        return parts.length ? listText(parts) : 'no TerraKits';
    },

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

    // ---------------- TerraKit to burn (review dialog, like the Flobot kit)
    /** What this wallet can pay with for the current island: single kits of its rarity, the fuse pool below it. */
    get pay() { return payOptions(this.inv ? this.inv.deeds : [], this.rarity); },
    get canPay() { const p = this.pay; return p.single.length > 0 || p.canFuse; },
    /** Rarities this wallet can pay for (to offer "design a common island instead"). */
    get payableRarities() { return RARITIES.filter((r) => { const p = payOptions(this.inv ? this.inv.deeds : [], r); return p.single.length > 0 || p.canFuse; }); },
    /** "1 epic TerraKit, or 5 common TerraKits to fuse" */
    get needText() {
        const p = this.pay;
        return '1 ' + this.rarity + ' TerraKit' + (p.lower ? ', or 5 ' + p.lower + ' TerraKits to fuse' : '');
    },
    /** Pre-pick a payment for the dialog: keep a valid choice, else the first single kit, else the first 5 to fuse. */
    autoPay() {
        if (this.deedsReady) { return; }
        const p = this.pay;
        if (p.single.length) { this.mode = 'single'; this.selected = [p.single[0].id]; } else if (p.canFuse) { this.mode = 'fuse'; this.selected = p.pool.slice(0, 5).map((d) => d.id); } else { this.mode = 'single'; this.selected = []; }
        this.payChanged();
    },
    paySingle(d) {
        if (!d || d.rarity !== this.rarity || this.step === 'signing') { return; }
        this.mode = 'single';
        this.selected = [d.id];
        this.payChanged();
    },
    payFuse() {
        const p = this.pay;
        if (!p.canFuse || this.step === 'signing') { return; }
        if (this.mode !== 'fuse') { this.mode = 'fuse'; this.selected = p.pool.slice(0, 5).map((d) => d.id); this.payChanged(); }
    },
    /** Fuse: swap which 5 TerraKits of the tier below are burned (click one out, another in). */
    toggleDeed(d) {
        if (this.step === 'signing') { return; }
        if (this.mode === 'single') { this.paySingle(d); return; }
        const p = this.pay;
        if (!p.lower || d.rarity !== p.lower) { return; }
        if (this.isSelected(d.id)) { this.selected = this.selected.filter((x) => x !== d.id); } else if (this.selected.length < 5) { this.selected = [...this.selected, d.id]; }
        this.payChanged();
    },
    payChanged() {
        this.understood = false;
        if (this.review && this.step === 'review') { this.checkOnChain(); }
    },
    isSelected(id) { return this.selected.includes(id); },
    pickIndex(id) { return this.selected.indexOf(id) + 1; },
    get selectedDeeds() { return this.inv ? this.inv.deeds.filter((d) => this.selected.includes(d.id)) : []; },
    get selectedRarity() { const d = this.selectedDeeds[0]; return d ? d.rarity : null; },
    /** The burn pays for THIS island: 1 TerraKit of its rarity, or 5 of the tier below (same rarity) in fuse mode. */
    get deedsReady() {
        const ds = this.selectedDeeds;
        if (this.mode === 'single') { return ds.length === 1 && ds[0].rarity === this.rarity; }
        return ds.length === 5 && ds.every((d) => d.rarity === ds[0].rarity) && NEXT_TIER[ds[0].rarity] === this.rarity;
    },
    /** Design a `r` island instead (the wallet holds TerraKits for it): the rarity-bound parts switch to `r`. */
    designAs(r) {
        if (!RARITIES.includes(r) || r === this.rarity || this.step === 'signing') { return; }
        this.setRarity(r);
        if (this.review) { this.closeReview(); }
    },
    get payHint() {
        if (!this.user) { return 'Connect the wallet that holds your TerraKits.'; }
        if (this.status === 'loading') { return 'Reading your wallet\u2026'; }
        if (this.canPay) {
            if (!this.deedsReady) { return this.mode === 'fuse' ? 'Pick 5 ' + this.pay.lower + ' TerraKits to fuse.' : 'Pick the TerraKit to burn.'; }
            return this.mode === 'fuse' ? '5 ' + this.pay.lower + ' TerraKits fuse into ' + an(this.rarity) + ' island.' : 'One ' + this.rarity + ' TerraKit: ' + an(this.rarity) + ' island.';
        }
        return (an(this.rarity).charAt(0).toUpperCase() + an(this.rarity).slice(1)) + ' island needs ' + this.needText + '. This wallet has ' + this.walletKits + '.';
    },
    deedImage(d) { return chain.deedImage ? chain.deedImage(d) : '/api/image/template/' + d.templateId; },
    /** "a common" / "an epic" (copy helper for the markup). */
    an(r) { return an(r); },

    // ---------------- island rarity (derived from the parts)
    get infos() { const m = {}; for (const t of ((this.cfg && this.cfg.templates) || [])) { m[t.id] = t; } return m; },
    /** The island's rarity: the rarity of its rarity-bound parts (contract / program rarity lock). */
    get rarity() { return (this.cfg && sceneRarity(this.cfg, this.layers, this.infos)) || this.designRarity; },
    /** A hand-edited link can mix rarities: flagged, the chain would refuse it. */
    get mixed() { return !!this.cfg && boundRarities(this.cfg, this.layers, this.infos).length > 1; },
    /** Move the island to `r`: the rarity-bound parts switch to `r` art (alignScene), shared parts stay. */
    setRarity(r, keep) {
        if (!RARITIES.includes(r) || !this.cfg) { return []; }
        const from = this.rarity;
        const {layers, switched} = alignScene(this.cfg, keep ? {...this.layers, ...keep} : this.layers, r, this.infos);
        this.designRarity = r;
        this.layers = layers;
        if (!this.tintAllowed) { this.tintOn = false; }
        const moved = switched.filter((n) => !keep || !(n in keep));
        this.notice = from !== r ? 'Your island is now ' + r + (moved.length ? ': ' + listText(moved.map((n) => this.layerLabel(n))) + ' switched to ' + r + ' parts too' : '') + '. An island\u2019s parts share its rarity.' : '';
        this.changed();
        return moved;
    },

    // ---------------- tabs (= the layers; Tint for the rarities that take one)
    get sceneLayers() {
        if (!this.cfg) { return []; }
        return orderedLayers(this.cfg).filter((name) => ((this.cfg.layers[name] || {}).allowed || []).includes(this.rarity));
    },
    get tabs() {
        const t = [];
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
    setTab(k) { this.tab = k; this.$nextTick(() => this.revealSelected()); },
    /** Scroll the option list to the chosen part (lists hold every rarity: the pick can sit far down / right). */
    revealSelected() {
        const g = this.$refs.grid;
        if (!g || !g.querySelector) { return; }
        g.scrollTop = 0;
        const list = g.querySelector('.isb-cards');
        if (list) { list.scrollLeft = 0; }
        const card = g.querySelector('.isb-options .isb-card.selected');
        if (!card || !list) { return; }
        const li = card.parentElement;
        if (list.scrollWidth > list.clientWidth + 4) { list.scrollLeft = Math.max(0, li.offsetLeft - list.offsetLeft - 8); } else if (g.scrollHeight > g.clientHeight + 4) { g.scrollTop = Math.max(0, li.offsetTop - list.offsetTop - 8); }
    },
    isLayerTab() { return this.tab !== 'tint'; },
    /** Category icon of a tab (public/images/islands/tab-<key>[-on].svg; "on" = brand colours, shown on the active tab). */
    tabIcon(k, on) { return TAB_ICONS.includes(k) ? '/images/islands/tab-' + k + (on ? '-on' : '') + '.svg' : ''; },
    /** An optional layer left on None: its tab icon is dimmed. */
    tabEmpty(k) { return k !== 'tint' && !this.layers[k]; },
    /** Rarity of the part chosen for a layer, like the Flovatar / Flobot / Likee rail: common | epic | legendary;
     *  'any' for shared parts and 'none' for an empty layer or the tint (neutral face). */
    partRarity(k) {
        if (k === 'tint') { return 'none'; }
        const t = this.layers[k] ? this.infos[this.layers[k]] : null;
        if (!t) { return 'none'; }
        return RARITIES.includes(t.rarity) ? t.rarity : 'any';
    },
    /** Rail class of a layer: its part's rarity colour (isb-cat-r-<rarity>; shared / empty = neutral). */
    catClass(k) { return 'isb-cat-r-' + this.partRarity(k); },
    catTitle(k) {
        const r = this.partRarity(k);
        if (k === 'tint') { return 'Tint: ' + (this.tintValue ? this.tintValue.toUpperCase() : 'none'); }
        return this.layerLabel(k) + ': ' + this.layerName(k) + (r === 'none' ? '' : r === 'any' ? ' (any rarity)' : ' (' + r + ')');
    },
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
    /** v3: every option of the layer, all rarities (rarity-bound parts of another rarity move the island to it). */
    optionsFor(name) { return allLayerOptions(this.cfg, name); },
    /** Options that fit the island's current rarity (defaults, randomize). */
    fitOptions(name) { return layerOptions(this.cfg, name, this.rarity); },
    /** Rarity chip of an option card: its rarity (shared "any" parts carry none). */
    rarityTag(t) { return t && RARITIES.includes(t.rarity) ? t.rarity : ''; },
    /** Picking this option changes the island's rarity. */
    changesRarity(name, t) { return !!t && !this.isShared(name) && RARITIES.includes(t.rarity) && t.rarity !== this.rarity; },
    get tintAllowed() { return !!this.cfg && (this.cfg.tintRarities || []).includes(this.rarity); },
    get tintValue() { return this.tintAllowed && this.tintOn && isHexColor(this.tint) ? this.tint.toLowerCase() : null; },
    get problems() {
        if (!this.cfg) { return []; }
        const p = [];
        if (this.mixed) { p.push('Parts of different rarities: an island\u2019s parts must all be ' + this.rarity + ' (except sky, effects and display).'); }
        p.push(...validateScene(this.cfg, this.rarity, this.layers, this.tintValue, this.infos));
        // the contract marks the display required (all rarities); before that the builder required it once art existed
        if (this.isRequired(DISPLAY_LAYER) && this.sceneLayers.includes(DISPLAY_LAYER) && !this.layers[DISPLAY_LAYER]) { p.push('Pick a display'); }
        return [...new Set(p)];
    },
    get selectedInfo() { const id = this.layers[this.tab]; return id ? this.infos[id] || null : null; },
    isAnimated(t) { return !!(t && t.metadata && (t.metadata.animated || /anim/i.test(String(t.metadata.motion || '')))) || /\(animated\)/i.test((t && t.description) || ''); },
    usedBy(t) { const n = Number((t && t.usage) || 0); return n === 1 ? '1 island' : n + ' islands'; },
    missingLayers() { return this.sceneLayers.filter((n) => this.isRequired(n) && !this.fitOptions(n).length); },
    /** v3 default: EVERY layer gets a part (the first option of the design rarity), optional ones too (they can be set
     *  to None by hand where the rules allow it). */
    defaultScene() {
        const layers = {};
        for (const name of this.sceneLayers) {
            const opts = layerOptions(this.cfg, name, this.designRarity);
            if (opts.length) { layers[name] = opts[0].id; }
        }
        this.layers = layers;
        this.tintOn = false;
        this.changed();
    },
    /** Random parts for every layer, keeping the island's rarity (pick a part of another rarity to change it). */
    randomize() {
        const r = this.rarity;
        const layers = {};
        for (const name of this.sceneLayers) {
            const opts = layerOptions(this.cfg, name, r);
            if (opts.length) { layers[name] = opts[Math.floor(Math.random() * opts.length)].id; }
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
        if (id === null || id === '' || id === undefined) {
            if (this.isRequired(name)) { return; }
            const l = {...this.layers};
            delete l[name];
            this.layers = l;
            this.notice = '';
            this.changed();
            return;
        }
        const t = this.infos[Number(id)];
        if (!t || t.layer !== name || !t.enabled || postMintOnly(t)) { return; }
        if (this.changesRarity(name, t)) { this.setRarity(t.rarity, {[name]: t.id}); return; }
        this.layers = {...this.layers, [name]: t.id};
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
        for (const t of (this.cfg.templates || []).filter((x) => x.enabled && !postMintOnly(x) && templateFits(this.cfg, x, x.layer, r))) { loadSvg(t.id).catch(() => {}); }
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
    /** Option thumbnails of the active tab: the scene you get by clicking it (an option of another rarity shows the
     *  island moved to that rarity), without the sky except on Sky. */
    optionLayers(name, id) {
        let l = {...this.layers};
        if (id === null) { delete l[name]; } else {
            l[name] = id;
            const t = this.infos[id];
            if (this.changesRarity(name, t)) { l = alignScene(this.cfg, l, t.rarity, this.infos).layers; }
        }
        if (name !== 'sky') { delete l.sky; }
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
            for (const t of this.optionsFor(name)) {
                const l = this.optionLayers(name, t.id);
                // tint only where the option's island takes one
                const r = sceneRarity(this.cfg, l, this.infos) || this.rarity;
                jobs.push([this.thumbKey(name, t.id), l, (this.cfg.tintRarities || []).includes(r) ? this.tintValue : null]);
            }
        }
        const next = {};
        let shown = 0;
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
            // show the first ones while the rest of a long (all-rarity) list still loads
            if (++shown % 12 === 0) { this.thumbs = {...next}; }
        }
        if (token !== this._thumbToken) { return; }
        this.thumbs = next;
        // keep the cache bounded: drop URLs no longer shown
        if (thumbUrls.size > 240) {
            const live = new Set(Object.values(next));
            for (const [sig, url] of thumbUrls) { if (!live.has(url)) { URL.revokeObjectURL(url); thumbUrls.delete(sig); } }
        }
    },

    // ---------------- permalink (#r=epic&sky=28&base=31&tint=ef2ac1), like the Sportvatar builder's hash; r is
    // informative (the rarity follows from the parts), kept so older links still open at their rarity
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
        const picked = {};
        for (const name of orderedLayers(this.cfg)) {
            const id = Number(p.get(name));
            const t = this.infos[id];
            if (t && t.layer === name && t.enabled && !postMintOnly(t)) { picked[name] = id; }
        }
        // rarity: the base's (always rarity-bound), else the link's r, else the parts'
        const r = (this.infos[picked.base] && RARITIES.includes(this.infos[picked.base].rarity) && this.infos[picked.base].rarity)
            || (RARITIES.includes(p.get('r')) ? p.get('r') : null) || sceneRarity(this.cfg, picked, this.infos) || this.designRarity;
        if (!Object.keys(picked).length) { this.designRarity = r; return; }
        this.designRarity = r;
        this.layers = alignScene(this.cfg, picked, r, this.infos).layers;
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
        if (this.missingLayers().length) { return {label: 'Terraform', disabled: true, hint: 'No ' + this.rarity + ' art for ' + this.missingLayers().map((n) => this.layerLabel(n)).join(', ') + ' yet.'}; }
        if (this.problems.length) { return {label: 'Terraform', disabled: true, hint: this.problems[0]}; }
        if (!this.user) { return {label: 'Connect to terraform', action: 'connect', hint: ''}; }
        if (this.dapper()) { return {label: 'Terraform', disabled: true, hint: 'Dapper Wallet can\u2019t sign this transaction. Use Flow Wallet.'}; }
        if (this.status === 'loading') { return {label: 'Reading wallet\u2026', disabled: true, hint: ''}; }
        if (this.status === 'error') { return {label: 'Try again', action: 'reload', hint: this.error}; }
        const blocked = chain.blocked ? chain.blocked(this.cfg) : '';
        if (blocked) { return {label: 'Terraform', disabled: true, hint: blocked}; }
        // the dialog picks the TerraKit, or explains what is missing (and opens packs); the burn ring on the stage
        // already says what the island costs, so no standing tooltip over the preview
        return {label: 'Terraform island', action: 'review', hint: ''};
    },
    ctaClick() {
        const c = this.cta;
        if (c.disabled) { return; }
        if (c.action === 'connect') { this.connect(); } else if (c.action === 'reload') { this.loadInventory(); } else if (c.action === 'review') { this.openReview(); }
    },
    get stepState() {
        const kit = this.step === 'done' || (this.review && this.deedsReady);
        return {
            design: this.review || this.step === 'done' ? 'done' : 'active',
            kit: kit ? 'done' : (this.review ? 'active' : ''),
            terraform: this.step === 'done' ? 'done' : (this.review && this.deedsReady ? 'active' : ''),
        };
    },
    /** The burn ring on the stage: what this island costs (and the ready flame once the wallet holds it). */
    get burnText() {
        const p = this.pay;
        return 'Burns 1 ' + this.rarity + ' TerraKit' + (p.lower ? ' \u2022 or fuse 5 ' + p.lower : '') + ' \u2022 ';
    },
    get burnReady() { return this.status === 'ready' && this.canPay; },

    // ---------------- review + pick the TerraKit + sign (dialog)
    openReview() {
        if (this.problems.length || !this.user || this.dapper()) { return; }
        this._returnFocus = document.activeElement;
        // snapshot: the dialog keeps showing what is being signed (the inventory reloads after the burn)
        this.snap = {
            rarity: this.rarity, tint: this.tintValue,
            parts: this.sceneLayers.map((n) => ({key: n, layer: this.layerLabel(n), name: this.layerName(n), rarity: this.partRarity(n),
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
        this.chainCheck = '';
        this.packMessage = '';
        if (!this.deedsReady) { this.selected = []; }
        document.documentElement.classList.add('isb-modal-open');
        if (this.status === 'ready') {
            if (this.deedsReady) { this.checkOnChain(); } else { this.autoPay(); }
        } else if (this.status !== 'loading') { this.loadInventory(); }
        this.$nextTick(() => { const el = this.$refs.reviewClose; if (el) { el.focus(); } });
    },
    /** What the dialog burns (snapshot of the picked inventory objects). */
    get burnDeeds() { return this.selectedDeeds.map((d) => ({id: d.id, rarity: d.rarity, templateId: d.templateId, asset: d.asset})); },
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
        if (!this.deedsReady) { this.chainCheck = ''; return; }
        const token = this._checkToken = (this._checkToken || 0) + 1;
        this.chainCheck = 'checking';
        let res = 'ok';
        try {
            await chain.checkScene({rarity: this.rarity, layers: {...this.layers}, tint: this.tintValue, deeds: this.selectedDeeds, user: this.user, name: this.signName});
        } catch (e) { res = chain.errorText(e) || 'The island contract can\u2019t check this scene right now.'; }
        if (token === this._checkToken) { this.chainCheck = res; }
    },
    layerName(name) { const id = this.layers[name]; return id && this.infos[id] ? this.infos[id].name : 'None'; },

    // ---------------- optional island name (review dialog; signed in the SAME transaction as the terraform)
    /** {max, unit, checked} of this chain, or null when an island can't be named right now (field hidden). */
    get nameRules() { return this.cfg && chain.nameRules ? chain.nameRules(this.cfg) : null; },
    get nameOn() { return !!this.nameRules; },
    get nameMax() { return this.nameRules ? this.nameRules.max : 0; },
    /** The name that is signed ('' = none: also when naming is off). */
    get cleanName() { return this.nameOn ? cleanName(this.islandName) : ''; },
    /** Why the typed name can't be signed ('' when fine or empty). Blocks the Sign button. */
    get nameError() { return this.nameOn ? nameError(this.islandName, this.nameMax, this.nameRules.unit) : ''; },
    /** "12/32" (Solana counts UTF-8 bytes, Flow characters). */
    get nameCount() { return this.nameOn ? nameLength(this.cleanName, this.nameRules.unit) + '/' + this.nameMax : ''; },
    /** The name that goes into the dry run / the transaction: only a valid, non-empty one. */
    get signName() { return this.nameError ? '' : this.cleanName; },
    nameChanged() {
        // the chain's dry run includes the name (Solana simulation): re-check shortly after typing stops
        if (!this.nameRules || !this.nameRules.checked || !this.review || this.step !== 'review') { return; }
        clearTimeout(this._nameTimer);
        this._nameTimer = setTimeout(() => { if (!this.nameError && this.review && this.step === 'review') { this.checkOnChain(); } }, 450);
    },
    get canSign() { return this.step === 'review' && this.understood && this.chainCheck === 'ok' && this.deedsReady && !this.dapper() && !!this.user && !this.nameError; },
    async terraform() {
        if (!this.canSign) { return; }
        this.step = 'signing';
        this.txStatus = chain.signPrompt;
        this.txError = '';
        const name = this.signName;
        this.snap = {...this.snap, deeds: this.burnDeeds, fused: this.mode === 'fuse', name};
        try {
            // the adapter signs, waits for the chain and indexes the island (the island page reads it right away)
            this.islandId = await chain.terraform({ids: [...this.selected], deeds: this.selectedDeeds, layers: {...this.layers}, tint: this.tintValue, name, user: this.user,
                onTx: (id) => { this.txId = id; }, onStatus: (s) => { this.txStatus = s; }});
            this.txStatus = '';
            this.step = 'done';
            this._burned = new Set([...(this._burned || []), ...this.selected]);
            if (this.inv) { this.inv = {...this.inv, deeds: this.inv.deeds.filter((d) => !this._burned.has(d.id))}; }
            this.selected = [];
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
        this.selected = [];
        this.islandName = '';
        document.documentElement.classList.remove('isb-modal-open');
        this.setTab(this.tabs.length ? this.tabs[0].key : 'base');
    },
    });
}
