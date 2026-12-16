/**
 * Island page /islands/{id} (round 4, KB islands-build.md "Round 4 spec"): the scene with in-scene hotspots (premium
 * slots at the art's anchors, the display screen), details, and for the owner a collection box (tabs Flovatar family /
 * All NFTs, search) with pick-and-place: drag an NFT (or click it, then a slot) onto a premium slot or onto the display;
 * every change is a pending edit until Save = ONE approval (clears + sets). Clicking the display zooms the scene into the
 * screen and shows the standard residents as a carousel. Owner layer tools: Change sky / effect (any time) and the
 * one-time Choose display. While edits or a layer preview are pending, the scene is composed in the browser (same
 * composition as the server / contract) so the owner sees the result before signing.
 *
 * Chain-neutral (like ./builder.mjs): the markup is resources/views/islands/partials/page.blade.php, and everything that
 * talks to a wallet or a chain goes through the `chain` adapter handed to islandPage(chain):
 *   Flow   resources/js/app/islands.js      (/islands/{id} of the Flow host: FCL scripts + Cadence transactions)
 *   Solana resources/js/sol-island/chain.mjs (/islands/{serial} of the Solana site host: the Solana islands program)
 *
 * Adapter (every member required unless marked optional):
 *   walletMixin()                      {user: {addr}|null, wallet, watchUser(cb), connect(), explorer(txId), short, designation, dapper()}
 *   loadConfig() / loadTemplate(id)    island config (/api/islands/config shape) / template art {svg, svgFront, …}
 *   loadIsland(id)                     the island in the page shape (Flow /api/islands/{id}); throws when unknown
 *   recoverIsland(id, owner)           optional: island read from the chain when loadIsland failed (just terraformed), or null
 *   refreshIsland(id, owner, tx)       fresh island after a transaction (null when it can't be read now)
 *   liveCheck(island, id)              optional: {chainSlot: {valid, reason, type, id}} live resident checks
 *   loadDisplays(island, residents)    optional: [{type, id, name, thumbnail, owned}] names / thumbnails of residents
 *   familyOf(type, cfg)                premium family of an NFT type ('Flovatar', 'Flobot', …) or null
 *   idOf(id)                           optional: canonical NFT id (default Number; Solana: the asset address)
 *   typeLabel(type, cfg)               optional: label of a non-family type (default: the contract name in the type)
 *   thumb(r, family, display)          resident thumbnail URL;  nftThumb(n, family): collection item thumbnail
 *   artUrl(type, id, family)           resident art for the browser-composed scene ('' = none)
 *   nftLink(r, family, island)         page of a resident
 *   walletNfts(user, islandId)         the owner's NFTs [{type, id, name, thumbnail}] (this island excluded)
 *   checkOwnership(user, sets)         optional: sets the chain can't verify as the user's (refused before signing)
 *   maxSetsPerTx                       residents set per approval (label of the Save button)
 *   saveResidents({id, island, user, clears, batches})  -> tx id of the last approval
 *   setLayer({id, island, user, layer, templateId})     -> tx id;  setText({id, island, user, name, description}) -> tx id
 *   sealed(txId)                       resolves when final (throws on failure);  errorText(e): user-facing error text
 *   chainName                          'the Flow blockchain' / 'Solana' (status texts);  premiumHint: scene-slot rule text
 *   composeAlways                      optional: the server scene has no residents, the browser always composes them
 */
import {composeScene, displayFix, DISPLAY_LAYER, isMutableLayer, mutableNoun, layerOptions, orderedLayers, templateScreen, screenFragment, insertScreen, screenBox, SCREEN_PLACEHOLDER, planOps, residentGroupSvg, injectResidents, slotBox, residentTransform} from './compose.mjs';

const SCENE_W = 3025.27;
const SCENE_H = 4033.12;
const MAX_SETS_PER_TX = 25;
const artCache = new Map();     // url -> Promise<data URI | ''>  (outside Alpine: big strings)
const liveSvgs = {};            // template id -> template JSON
let touchDragging = false;      // a long-press drag is running (blocks page scrolling)

function sceneSize(cfg) {
    const m = /viewBox="\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)"/.exec((cfg && cfg.svgOpen) || '');
    return m ? [Number(m[1]), Number(m[2])] : [SCENE_W, SCENE_H];
}

/** Same-origin (or CORS-enabled) image -> data: URI, cached; '' when it can't be read (then an HTML overlay is used). */
function dataUri(url) {
    if (!url) { return Promise.resolve(''); }
    if (url.startsWith('data:image/')) { return Promise.resolve(url); }
    if (!artCache.has(url)) {
        artCache.set(url, fetch(url, {credentials: 'omit'}).then((r) => {
            if (!r.ok) { throw new Error('HTTP ' + r.status); }
            return r.blob();
        }).then((b) => (/^image\//.test(b.type) && b.size < 4e6 ? new Promise((res) => {
            const fr = new FileReader();
            fr.onload = () => res(String(fr.result || ''));
            fr.onerror = () => res('');
            fr.readAsDataURL(b);
        }) : '')).catch(() => ''));
    }
    return artCache.get(url);
}

export function islandPage(chain) {
    return (islandId) => ({
        ...chain.walletMixin(),
        id: Number(islandId),
        cfg: null,
        island: null,
        status: 'loading',
        live: {},            // chainSlot -> {valid, reason}
        displays: {},        // type|id -> {name, thumbnail}
        isNew: false,
        // owner: name / description
        editing: false,
        nameInput: '',
        descInput: '',
        busy: false,
        notice: '',
        noticeKind: '',
        // scene
        liveUrl: '',         // browser-composed scene while edits / a layer preview are pending
        liveBusy: false,
        overlays: [],        // premium residents the browser couldn't inline (cross-origin art): drawn as <img>
        screenOverlay: '',   // screen image the browser couldn't inline
        sceneVer: 0,
        // display zoom
        zoom: false,
        zoomOn: false,       // transform applied (animation running / done)
        zoomIdx: 0,
        zoomInfo: false, // the NFT details over the picture ("i" button of the zoomed display)
        camStyle: '',
        zoomBox: '',
        // collection + pick & place
        walletNfts: null,
        walletNotes: [],     // collections the adapter couldn't read (text lines under the grid)
        walletStatus: 'idle',
        colTab: 'family',
        colQuery: '',
        sheetOpen: false,
        plan: {},            // chainSlot -> {type, id} | null   (desired state)
        planVer: 0,
        selected: null,      // collection key 'type|id' or 'slot:<chainSlot>' (a placed resident being moved)
        drag: null,          // {key, label, img, x, y, family}
        dropHover: '',
        // layer tools
        layerPick: null,     // {layer, choice, original, oneTime}
        pickThumbs: {},

        async init() {
            const qs = new URLSearchParams(window.location.search);
            this.isNew = qs.has('new');
            try { this.cfg = await chain.loadConfig(); } catch (e) { /* page still renders from the island JSON */ }
            await this.load(qs.get('owner'));
            this.watchUser(() => { if (this.isOwner) { this.loadWalletNfts(); } });
            this._onResize = () => { if (this.zoom) { this.applyZoom(false); } };
            window.addEventListener('resize', this._onResize);
            // touch drag: a non-passive touchmove listener must exist BEFORE the gesture starts, else Chrome makes the
            // touchmoves non-cancelable, scrolls and fires pointercancel; it only blocks scrolling during a drag
            document.addEventListener('touchmove', (e) => { if (touchDragging && e.cancelable) { e.preventDefault(); } }, {passive: false});
        },
        async load(owner) {
            try {
                this.island = await chain.loadIsland(this.id);
            } catch (e) {
                this.island = chain.recoverIsland ? await chain.recoverIsland(this.id, owner) : null;
            }
            if (!this.island) { this.status = 'missing'; return; }
            this.nameInput = this.island.rawName || '';
            this.descInput = this.island.description || '';
            this.resetPlan();
            this.status = 'ready';
            this.liveCheck();
            this.loadDisplays();
        },
        /**
         * Re-read the island from chain (server refresh). The access node behind the server can be a block behind the
         * wallet's "sealed": with `expect(island)` the refresh is retried a few times until the change shows.
         */
        async reload(expect, tx) {
            let d = null;
            // the server reads the island at the tx's block; retry anyway while a lagging access node catches up
            for (let i = 0; i < 9; i++) {
                d = await chain.refreshIsland(this.id, this.island ? this.island.owner : null, tx);
                if (!expect || (d && expect(d))) { break; }
                if (i === 2) { this.say('Updating the island\u2026 the blockchain is catching up.'); }
                await new Promise((r) => setTimeout(r, Math.min(4000, 1500 + i * 500)));
            }
            if (d) { this.island = d; } else { this.island = await chain.loadIsland(this.id); }
            this.resetPlan();
            this.liveCheck();
            this.loadDisplays();
        },
        get isOwner() { return !!(this.user && this.island && this.user.addr === this.island.owner); },
        get residents() { return (this.island && this.island.residentsList) || []; },
        get slots() { return (this.island && this.island.slots) || []; },
        residentAt(chainSlot) { return this.residents.find((r) => r.chainSlot === chainSlot) || null; },
        validity(r) {
            const l = this.live[r.chainSlot];
            if (l && l.type === r.type && this.idOf(l.id) === r.id) { return l; }
            return {valid: r.valid, reason: r.reason || ''};
        },
        isValid(r) { return this.validity(r).valid; },
        reasonText(r) {
            const why = this.validity(r).reason;
            return {'not-owned': 'Moved out: the owner no longer holds this NFT', 'island-owner-changed': 'Set by a previous owner', 'island-not-stored': 'Island not in a wallet', 'slot-invalid': 'This slot no longer exists', 'type-not-allowed': 'This NFT type isn\u2019t allowed here'}[why] || '';
        },
        get premiumSlots() { return this.slots.filter((s) => s.premium); },
        get standardSlots() { return this.slots.filter((s) => !s.premium); },
        get invalidCount() { return this.residents.filter((r) => !this.isValid(r)).length; },
        familyLabel(r) { return r.family && this.cfg && this.cfg.families && this.cfg.families[r.family] ? this.cfg.families[r.family].label : ''; },
        display(r) { return this.displays[r.type + '|' + r.id] || {}; },
        familyOf(type) { return chain.familyOf(type, this.cfg); },
        idOf(id) { return chain.idOf ? chain.idOf(id) : Number(id); },
        thumb(r) { return chain.thumb(r, r.family || this.familyOf(r.type), this.display(r)); },
        nftName(r) { return this.display(r).name || r.name || (this.typeLabel(r.type) + ' #' + r.id); },
        typeLabel(type) {
            const f = this.familyOf(type);
            if (f && this.cfg && this.cfg.families && this.cfg.families[f]) { return this.cfg.families[f].label; }
            if (chain.typeLabel) { return chain.typeLabel(type, this.cfg); }
            const p = String(type).split('.'); return p[2] || type;
        },
        /** Page of an NFT: the site's pages for its own collections, else the owner's collection page. */
        nftLink(r) { return chain.nftLink(r, r.family || this.familyOf(r.type), this.island); },
        /** The owner's page (Solana markup only; the Flow markup links /collection/{owner} itself). */
        ownerLink() { return this.island ? (chain.ownerLink ? chain.ownerLink(this.island) : '/collection/' + this.island.owner) : '#'; },
        async liveCheck() {
            if (!this.island || !this.island.owner || !chain.liveCheck) { return; }
            try {
                const m = await chain.liveCheck(this.island, this.id);
                if (m) { this.live = m; }
            } catch (e) { console.log(e); }
        },
        async loadDisplays() {
            const rs = this.residents.filter((r) => !this.displays[r.type + '|' + r.id] && !r.name);
            if (!rs.length || !this.island.owner || !chain.loadDisplays) { return; }
            try {
                const out = await chain.loadDisplays(this.island, rs);
                const m = {...this.displays};
                for (const d of (out || [])) { m[d.type + '|' + d.id] = {name: d.name, thumbnail: d.thumbnail, owned: d.owned === 'yes'}; }
                this.displays = m;
            } catch (e) { console.log(e); }
        },

        // ---------------- scene geometry (percent boxes over the scene image)
        get size() { return sceneSize(this.cfg); },
        pct(box) {
            if (!box) { return 'display:none'; }
            const [W, H] = this.size;
            return 'left:' + (box.x / W * 100) + '%;top:' + (box.y / H * 100) + '%;width:' + (box.w / W * 100) + '%;height:' + (box.h / H * 100) + '%';
        },
        tierScale() { return Number(((this.cfg && this.cfg.tierScale) || {})[this.island.rarity] || 0.16); },
        familyScale(type) {
            const rs = ((this.cfg && this.cfg.residentScale) || {})[type];
            if (Number.isFinite(Number(rs))) { return Number(rs); }
            const f = this.familyOf(type);
            return f && this.cfg && this.cfg.families && this.cfg.families[f] ? Number(this.cfg.families[f].scale || 1) : 1;
        },
        anchorOf(slot) { const a = this.island && this.island.anchors && this.island.anchors[slot]; return Array.isArray(a) ? a : null; },
        hotspots() {
            if (!this.island) { return []; }
            return this.premiumSlots.map((s) => {
                const a = this.anchorOf(s.slot);
                if (!a) { return null; }
                const r = this.planned(s.chain);
                return {slot: s.slot, chain: s.chain, box: slotBox(a, this.tierScale(), r ? this.familyScale(r.type) : 1), r};
            }).filter(Boolean);
        },
        get screen() { return this.island && this.island.display && this.island.display.screen ? this.island.display.screen : null; },
        previewScreen() {
            const lp = this.layerPick;
            if (lp && lp.layer === DISPLAY_LAYER && lp.choice) { return templateScreen((this.cfg.templates || []).find((t) => t.id === lp.choice)); }
            return this.screen;
        },
        screenRect() { return screenBox(this.previewScreen()); },
        get hasDisplay() { return !!this.screen; },

        // ---------------- pick & place: plan = desired residents per chain slot
        currentMap() {
            const m = {};
            for (const s of this.slots) { const r = this.residentAt(s.chain); m[s.chain] = r ? {type: r.type, id: r.id} : null; }
            return m;
        },
        resetPlan() { this.plan = this.currentMap(); this.planVer++; this.selected = null; this.refreshLive(); },
        planned(chain) {
            const p = this.plan[chain];
            if (!p) { return null; }
            const cur = this.residentAt(chain);
            if (cur && cur.type === p.type && cur.id === p.id) { return cur; }
            const n = (this.walletNfts || []).find((x) => x.type === p.type && x.id === p.id);
            return {type: p.type, id: p.id, family: this.familyOf(p.type), name: n ? n.name : '', thumbnail: n ? n.thumbnail : '', pending: true, valid: true, chainSlot: chain};
        },
        get ops() { return this.planVer >= 0 && this.island ? planOps(this.currentMap(), this.plan) : {clears: [], sets: []}; },
        get changeCount() {
            if (this.planVer < 0 || !this.island) { return 0; }
            const cur = this.currentMap();
            return Object.keys(this.plan).filter((s) => {
                const a = cur[s], b = this.plan[s];
                return (a ? a.type + '|' + a.id : '') !== (b ? b.type + '|' + b.id : '');
            }).length;
        },
        get dirty() { return this.changeCount > 0; },
        slotChanged(chain) {
            const a = this.currentMap()[chain], b = this.plan[chain];
            return this.planVer >= 0 && (a ? a.type + '|' + a.id : '') !== (b ? b.type + '|' + b.id : '');
        },
        planSlotOf(type, id) { return Object.keys(this.plan).find((s) => this.plan[s] && this.plan[s].type === type && this.plan[s].id === id) || null; },
        /** Standard residents in slot order (the display's carousel; S1 = on the screen). `pending` = the plan. */
        displayList(pending) {
            if (!this.island) { return []; }
            const out = [];
            for (const s of this.standardSlots) {
                const r = pending ? this.planned(s.chain) : this.residentAt(s.chain);
                if (r) { out.push({...r, slot: s.slot, chainSlot: s.chain}); }
            }
            return out;
        },
        get carousel() { return this.displayList(false).filter((r) => this.isValid(r)); },
        get premiumList() { return this.premiumSlots.map((s) => this.residentAt(s.chain)).filter(Boolean); },
        freeStandardSlot() { const s = this.standardSlots.find((x) => !this.plan[x.chain]); return s ? s.chain : null; },
        setPlan(chain, val) { this.plan = {...this.plan, [chain]: val}; this.planVer++; this.refreshLive(); },

        nftKey(n) { return n.type + '|' + n.id; },
        nftFromKey(k) {
            if (!k) { return null; }
            if (k.startsWith('slot:')) { const chain = k.slice(5); const p = this.plan[chain]; return p ? {...p, fromSlot: chain} : null; }
            const [type, id] = k.split('|');
            const n = (this.walletNfts || []).find((x) => x.type === type && x.id === this.idOf(id));
            return n ? {type: n.type, id: n.id, ...(n.disabled ? {disabled: n.disabled} : {})} : {type, id: this.idOf(id)};
        },
        isPremiumType(type) { return !!this.familyOf(type); },
        /** Can the selected / dragged item go to this target? target = chain slot or 'display'. */
        canDrop(key, target) {
            const it = this.nftFromKey(key);
            if (!it || !this.isOwner || this.busy || it.disabled) { return false; }
            if (target === 'display') {
                if (!this.hasDisplay && !this.standardSlots.length) { return false; }
                const from = it.fromSlot || this.planSlotOf(it.type, it.id);
                if (from && this.standardSlots.some((s) => s.chain === from)) { return true; } // already on the display
                return !!this.freeStandardSlot();
            }
            const s = this.slots.find((x) => x.chain === target);
            if (!s) { return false; }
            if (s.premium && !this.isPremiumType(it.type)) { return false; }
            if (it.fromSlot) {
                // swapping: the resident coming back must fit the source slot too
                const other = this.plan[target];
                const src = this.slots.find((x) => x.chain === it.fromSlot);
                return !(other && src && src.premium && !this.isPremiumType(other.type));
            }
            return true;
        },
        /** Place / move an item onto a target. Same NFT already elsewhere on the island = a move. */
        place(key, target) {
            if (!this.canDrop(key, target)) {
                const it = this.nftFromKey(key);
                if (it && it.disabled) { this.say(it.disabled, 'error'); return false; }
                if (it && target !== 'display' && !this.isPremiumType(it.type)) { this.say(chain.premiumHint, 'error'); }
                return false;
            }
            const it = this.nftFromKey(key);
            const val = {type: it.type, id: it.id};
            const plan = {...this.plan};
            const from = it.fromSlot || this.planSlotOf(it.type, it.id);
            if (target === 'display') {
                if (from && this.standardSlots.some((s) => s.chain === from)) { this.selected = null; return true; } // already on the display
                const free = this.standardSlots.find((s) => !plan[s.chain] || s.chain === from);
                if (!free) { this.say('The display is full: remove an NFT from it first.', 'error'); return false; }
                if (from) { plan[from] = null; }
                plan[free.chain] = val;
            } else {
                if (from === target) { this.selected = null; return true; }
                const prev = plan[target];
                if (from) { plan[from] = prev && it.fromSlot ? prev : null; } // dragging a placed resident onto another = swap
                plan[target] = val;
            }
            this.plan = plan;
            this.planVer++;
            this.selected = null;
            this.refreshLive();
            return true;
        },
        removeFrom(chain) { if (this.plan[chain]) { this.setPlan(chain, null); } if (this.selected === 'slot:' + chain) { this.selected = null; } },
        /** Move a display resident to the front (S1 = the one on the screen) by swapping. */
        showFirst(chain) {
            const first = this.standardSlots[0];
            if (!first || first.chain === chain) { return; }
            const plan = {...this.plan};
            [plan[first.chain], plan[chain]] = [plan[chain] || null, plan[first.chain] || null];
            this.plan = plan; this.planVer++; this.refreshLive();
        },
        clearInvalidPlan() {
            const plan = {...this.plan};
            for (const r of this.residents) { if (!this.isValid(r) && plan[r.chainSlot] && plan[r.chainSlot].type === r.type && plan[r.chainSlot].id === r.id) { plan[r.chainSlot] = null; } }
            this.plan = plan; this.planVer++; this.refreshLive();
        },
        discard() { this.resetPlan(); this.say('', ''); },
        // click-to-place
        selectNft(n) {
            if (n && n.disabled) { this.selected = null; this.say(n.disabled, 'error'); return; }
            const k = this.nftKey(n);
            this.selected = this.selected === k ? null : k;
            if (this.selected && this.sheetOpen && window.matchMedia && window.matchMedia('(max-width: 991px)').matches) { this.sheetOpen = false; }
        },
        hotspotClick(h) {
            if (this.isOwner && this.selected) {
                if (this.selected === 'slot:' + h.chain) { this.selected = null; return; }
                this.place(this.selected, h.chain);
                return;
            }
            if (this.isOwner && this.plan[h.chain]) { this.selected = 'slot:' + h.chain; return; }
            if (!this.isOwner && h.r) { window.location.href = this.nftLink(h.r); }
        },
        displayClick() {
            if (this.isOwner && this.selected) { this.place(this.selected, 'display'); return; }
            this.openZoom();
        },
        targetActive(target) { const k = (this.drag && this.drag.key) || this.selected; return !!k && this.canDrop(k, target); },

        // pointer drag (mouse + touch + pen): ghost follows the pointer, drop = element under the pointer with data-drop.
        // Mouse / pen: drag starts after 7 px. Touch: long-press (280 ms without moving) starts the drag, so normal swipes
        // still scroll the collection; while dragging, touchmove is cancelled so the page doesn't scroll.
        dragStart(e, key) {
            if (!this.isOwner || this.busy || (e.button !== undefined && e.button > 0)) { return; }
            const it = this.nftFromKey(key);
            if (!it || it.disabled) { return; }
            const touch = e.pointerType === 'touch';
            const start = {x: e.clientX, y: e.clientY};
            const el = e.currentTarget;
            const img = el.querySelector('img');
            const label = (el.getAttribute('data-label') || '');
            let moved = false;
            let armed = !touch;
            let timer = null;
            const begin = (x, y) => {
                moved = true;
                if (touch) { touchDragging = true; }
                this.drag = {key, label, img: img ? img.currentSrc || img.src : '', x, y};
                if (this.sheetOpen && touch) { this.sheetOpen = false; }
                document.documentElement.classList.add('isp-dragging');
                if (touch && navigator.vibrate) { try { navigator.vibrate(12); } catch (err) { /* optional */ } }
            };
            if (touch) { timer = setTimeout(() => { armed = true; begin(start.x, start.y); }, 280); }
            const blockScroll = (ev) => { if (moved && ev.cancelable) { ev.preventDefault(); } };
            let scrolling = false;
            let lastY = start.y;
            const move = (ev) => {
                const far = Math.hypot(ev.clientX - start.x, ev.clientY - start.y) >= 7;
                if (!armed) {
                    // items are touch-action: none (so a long-press drag can't be stolen by a pan): a swipe that starts
                    // before the long-press scrolls the collection grid by hand
                    if (far || scrolling) {
                        clearTimeout(timer);
                        scrolling = true;
                        const g = el.closest('.isp-col-grid');
                        if (g) { g.scrollTop += lastY - ev.clientY; }
                        lastY = ev.clientY;
                    }
                    return;
                }
                if (!moved) { if (!far) { return; } begin(ev.clientX, ev.clientY); }
                ev.preventDefault();
                this.drag = {...this.drag, x: ev.clientX, y: ev.clientY};
                // near the top / bottom edge: scroll the page so far drop targets come into view
                const edge = 70;
                if (ev.clientY < edge) { window.scrollBy(0, -Math.ceil((edge - ev.clientY) / 4)); } else if (ev.clientY > window.innerHeight - edge) { window.scrollBy(0, Math.ceil((ev.clientY - window.innerHeight + edge) / 4)); }
                const t = document.elementFromPoint(ev.clientX, ev.clientY);
                const d = t && t.closest('[data-drop]');
                this.dropHover = d ? d.getAttribute('data-drop') : '';
            };
            const cleanup = () => {
                clearTimeout(timer);
                touchDragging = false;
                window.removeEventListener('pointermove', move);
                window.removeEventListener('pointerup', up);
                window.removeEventListener('pointercancel', cancel);
                window.removeEventListener('touchmove', blockScroll);
                document.documentElement.classList.remove('isp-dragging');
            };
            const cancel = () => { cleanup(); this.drag = null; this.dropHover = ''; };
            const up = (ev) => {
                cleanup();
                if (scrolling) { this._suppressClick = Date.now(); return; }
                if (!moved) { return; }
                const t = document.elementFromPoint(ev.clientX, ev.clientY);
                const d = t && t.closest('[data-drop]');
                const target = d ? d.getAttribute('data-drop') : '';
                this.drag = null;
                this.dropHover = '';
                this._suppressClick = Date.now();
                if (target === 'remove' && it.fromSlot) { this.removeFrom(it.fromSlot); return; }
                if (target && target !== 'remove') { this.place(key, target); }
            };
            window.addEventListener('pointermove', move, {passive: false});
            window.addEventListener('pointerup', up);
            window.addEventListener('pointercancel', cancel);
            window.addEventListener('touchmove', blockScroll, {passive: false});
        },
        clicked(fn) { if (this._suppressClick && Date.now() - this._suppressClick < 350) { return; } fn(); },

        // ---------------- save = one transaction (clears + sets; > 25 sets are split)
        async save() {
            if (!this.dirty || this.busy) { return; }
            const {clears, sets} = this.ops;
            if (sets.length && chain.checkOwnership) {
                try {
                    const bad = await chain.checkOwnership(this.user, sets);
                    if (bad.length) {
                        this.say('The island contract can\u2019t verify these NFTs as yours (their collection isn\u2019t published the standard way): '
                            + bad.map((b) => this.typeLabel(b.type) + ' #' + b.id).join(', '), 'error');
                        return;
                    }
                } catch (e) { /* the transaction re-checks anyway */ }
            }
            const batches = [];
            const per = chain.maxSetsPerTx || MAX_SETS_PER_TX;
            for (let i = 0; i < Math.max(1, sets.length); i += per) { batches.push(sets.slice(i, i + per)); }
            const label = batches.length > 1 ? 'Save (' + batches.length + ' approvals)' : 'Save';
            const want = {...this.plan};
            const expect = (d) => Object.entries(want).every(([slot, v]) => {
                const r = (d.residentsList || []).find((x) => x.chainSlot === slot);
                return v ? !!r && r.type === v.type && this.idOf(r.id) === this.idOf(v.id) : !r;
            });
            await this.run(label, () => chain.saveResidents({id: this.id, island: this.island, user: this.user, clears, batches}), expect);
        },

        // ---------------- collection (owner's NFTs, read in the browser)
        async loadWalletNfts() {
            if (!this.user || this.walletStatus === 'loading') { return; }
            this.walletStatus = 'loading';
            try {
                const out = await chain.walletNfts(this.user, this.id);
                // adapters answer a list, or {items, notes} (notes = collections that couldn't be read, shown under the grid)
                const list = Array.isArray(out) ? out : ((out && out.items) || []);
                this.walletNotes = (!Array.isArray(out) && out && Array.isArray(out.notes)) ? out.notes : [];
                const name = (n) => n.name || (this.typeLabel(n.type) + ' #' + n.id);
                // scene-capable first, then what can be placed, then by collection and name (natural: #9 before #10)
                this.walletNfts = list.slice()
                    .sort((a, b) => (this.isPremiumType(b.type) - this.isPremiumType(a.type)) || (!!a.disabled - !!b.disabled)
                        || this.typeLabel(a.type).localeCompare(this.typeLabel(b.type)) || name(a).localeCompare(name(b), undefined, {numeric: true})
                        || String(a.id).localeCompare(String(b.id), undefined, {numeric: true}));
                this.walletStatus = 'done';
            } catch (e) { console.log(e); this.walletStatus = 'error'; }
        },
        get familyNfts() { return (this.walletNfts || []).filter((n) => this.isPremiumType(n.type)); },
        /** Why an NFT of the collection can't be placed ('' = it can). */
        blockedWhy(n) { return (n && n.disabled) || ''; },
        get colItems() {
            if (!this.walletNfts) { return []; }
            const f = this.colQuery.trim().toLowerCase();
            const list = this.colTab === 'family' ? this.familyNfts : this.walletNfts;
            return list.filter((n) => !f || (n.name || '').toLowerCase().includes(f) || this.typeLabel(n.type).toLowerCase().includes(f) || (n.label || '').toLowerCase().includes(f) || String(n.id) === f.replace(/^#/, ''));
        },
        nftThumb(n) { return chain.nftThumb(n, this.familyOf(n.type)); },
        placedAt(n) { const s = this.planVer >= 0 ? this.planSlotOf(n.type, n.id) : null; return s ? this.slotLabel(s) : ''; },
        slotLabel(chain) { const s = this.slots.find((x) => x.chain === chain); return s ? s.slot : chain; },
        freeCounts() {
            const p = this.premiumSlots.filter((s) => !this.plan[s.chain]).length;
            const st = this.standardSlots.filter((s) => !this.plan[s.chain]).length;
            return {premium: p, standard: st};
        },

        // ---------------- browser-composed scene (pending edits / layer preview)
        artUrl(type, id) { return chain.artUrl(type, id, this.familyOf(type)); },
        liveLayers() {
            const l = {...((this.island && this.island.layers) || {})};
            const lp = this.layerPick;
            if (lp) { if (lp.choice) { l[lp.layer] = lp.choice; } else { delete l[lp.layer]; } }
            return l;
        },
        get needsLive() { return this.dirty || !!(this.layerPick && this.layerPick.choice !== this.layerPick.original); },
        get sceneSrc() { return (this.needsLive || chain.composeAlways) && this.liveUrl ? this.liveUrl : (this.island ? this.island.full : ''); },
        async refreshLive() {
            if (!this.island || !this.cfg) { return; }
            const token = this._liveToken = (this._liveToken || 0) + 1;
            if (!this.needsLive && !chain.composeAlways) { this.overlays = []; this.screenOverlay = ''; return; }
            this.liveBusy = true;
            try {
                const layers = this.liveLayers();
                await Promise.all(Object.values(layers).map(async (id) => { if (!liveSvgs[id]) { liveSvgs[id] = await chain.loadTemplate(id); } }));
                let svg = composeScene(this.cfg, layers, this.island.tint, this.id, liveSvgs);
                const back = [], front = [], dock = [], overlays = [];
                for (const s of this.premiumSlots) {
                    const r = this.planned(s.chain);
                    const a = this.anchorOf(s.slot);
                    if (!r || !a || (!r.pending && !this.isValid(r))) { continue; }
                    const fam = this.familyScale(r.type);
                    const href = await dataUri(this.artUrl(r.type, r.id));
                    if (href) { (a[3] === 'back' ? back : front).push([a[1], residentGroupSvg(s.slot, a, href, this.tierScale(), fam)]); } else {
                        const {k} = residentTransform(a, this.tierScale(), fam);
                        overlays.push({slot: s.slot, src: this.thumb(r), box: {x: a[0] - 1500 * k, y: a[1] - 2725 * k, w: 3000 * k, h: 3000 * k}});
                    }
                }
                const ct = this.residentAt('caretaker');
                const ca = this.anchorOf('caretaker');
                if (ct && ca && this.isValid(ct) && ct.family === 'Flobot') {
                    const href = await dataUri(this.artUrl(ct.type, ct.id));
                    if (href) { dock.push([ca[1], residentGroupSvg('caretaker', ca, href, this.tierScale(), this.familyScale(ct.type))]); }
                }
                const join = (l) => l.sort((x, y) => x[0] - y[0]).map((x) => x[1]).join('');
                svg = injectResidents(svg, join(back), join(front), join(dock));
                let screenOverlay = '';
                const screen = this.previewScreen();
                if (screen) {
                    const first = this.displayList(true).find((r) => r.pending || this.isValid(r));
                    let href = SCREEN_PLACEHOLDER;
                    if (first) {
                        const src = this.artUrl(first.type, first.id) || this.thumb(first);
                        href = await dataUri(src);
                        if (!href) { screenOverlay = this.thumb(first); }
                    }
                    if (href) { svg = insertScreen(svg, screenFragment(screen, href, this.id, first ? first.slot : 'S1'), liveSvgs[layers[DISPLAY_LAYER]]); }
                }
                if (token !== this._liveToken) { return; }
                const url = URL.createObjectURL(new Blob([displayFix(svg)], {type: 'image/svg+xml'}));
                const old = this.liveUrl;
                this.liveUrl = url;
                this.overlays = overlays;
                this.screenOverlay = screenOverlay;
                if (old) { setTimeout(() => URL.revokeObjectURL(old), 3000); }
            } catch (e) { console.log(e); }
            if (token === this._liveToken) { this.liveBusy = false; }
        },

        // ---------------- display zoom: the camera flies into the screen, the carousel opens over it
        openZoom() {
            if (!this.hasDisplay || this.zoom) { return; }
            this._zoomReturn = document.activeElement;
            this.zoom = true;
            this.zoomIdx = 0;
            this.zoomInfo = false;

            this.$nextTick(() => {
                this.applyZoom(true);
                const btn = this.$refs.zoomClose;
                setTimeout(() => { if (btn) { btn.focus({preventScroll: true}); } }, this.reducedMotion() ? 0 : 450);
            });
        },
        reducedMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); },
        applyZoom(animate) {
            const frame = this.$refs.frame;
            const b = screenBox(this.screen);
            if (!frame || !b) { return; }
            const fw = frame.clientWidth, fh = frame.clientHeight;
            const [W, H] = this.size;
            const bx = b.x / W * fw, by = b.y / H * fh, bw = b.w / W * fw, bh = b.h / H * fh;
            // the screen fills ~94 % of the frame width (or 72 % of its height), centred
            const s = Math.min(fw * 0.94 / bw, fh * 0.72 / bh, 14);
            const tx = fw / 2 - (bx + bw / 2) * s;
            const ty = fh * 0.46 - (by + bh / 2) * s;
            const t = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px)';
            this._zoomT = {t, s};
            clearTimeout(this._crispTimer);
            this.camStyle = 'transform:' + t + ' scale(' + s.toFixed(4) + ');' + (animate && !this.reducedMotion() ? '' : 'transition:none;');
            // a scaled <img> of an SVG stays rasterized at its layout size (blurry): once the camera has arrived, lay the
            // scene out at the zoomed size instead (same picture, crisp), unless that would be a huge bitmap
            if (fw * s <= 4200 && fh * s <= 5600) {
                this._crispTimer = setTimeout(() => {
                    if (this.zoom) { this.camStyle = 'transition:none;transform:' + t + ';width:' + (fw * s).toFixed(1) + 'px;height:' + (fh * s).toFixed(1) + 'px;right:auto;bottom:auto;'; }
                }, animate && !this.reducedMotion() ? 680 : 0);
            }
            const w = bw * s, h = bh * s;
            this.zoomBox = 'left:' + (fw / 2 - w / 2).toFixed(1) + 'px;top:' + (fh * 0.46 - h / 2).toFixed(1) + 'px;width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px';
            this.zoomOn = true;
        },
        closeZoom() {
            if (!this.zoom) { return; }
            clearTimeout(this._crispTimer);
            this.zoom = false;
            this.zoomOn = false;
            // back to the transform form (no visual jump), then animate out
            const z = this._zoomT;
            if (z && !this.reducedMotion()) {
                this.camStyle = 'transition:none;transform:' + z.t + ' scale(' + z.s.toFixed(4) + ');';
                requestAnimationFrame(() => requestAnimationFrame(() => { this.camStyle = ''; }));
            } else { this.camStyle = ''; }
            const el = this._zoomReturn;
            if (el && el.focus && document.contains(el)) { el.focus({preventScroll: true}); }
        },
        // slides = a transformed track (translateX(-100% x zoomIdx), CSS transition): the arrows, the keys and a swipe all
        // set zoomIdx (Luca 16 Dec: the scroll-based carousel showed slide 1 twice and stopped between slides)
        zoomGo(i) {
            const n = this.carousel.length;
            if (!n) { return; }
            this.zoomIdx = ((i % n) + n) % n;
        },
        zoomSwipe: null,
        zoomSwipeStart(e) { this.zoomSwipe = {x: e.clientX, y: e.clientY}; },
        zoomSwipeEnd(e) {
            const s = this.zoomSwipe;
            this.zoomSwipe = null;
            if (!s) { return; }
            const dx = e.clientX - s.x, dy = e.clientY - s.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { this.zoomGo(this.zoomIdx + (dx < 0 ? 1 : -1)); }
        },
        zoomKey(e) {
            if (e.key === 'ArrowRight') { e.preventDefault(); this.zoomGo(this.zoomIdx + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); this.zoomGo(this.zoomIdx - 1); } else if (e.key === 'Escape') { e.preventDefault(); this.closeZoom(); } else if (e.key === 'Tab') {
                const els = [...this.$refs.zoomPanel.querySelectorAll('a[href], button:not([disabled])')].filter((x) => x.offsetParent !== null);
                if (!els.length) { return; }
                const first = els[0], last = els[els.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        },
        onEscape() {
            if (this.zoom) { this.closeZoom(); } else if (this.drag) { this.drag = null; } else if (this.selected) { this.selected = null; } else if (this.layerPick) { this.cancelLayer(); } else if (this.sheetOpen) { this.sheetOpen = false; }
        },

        // ---------------- owner layer tools: "Change <layer>" for every layer the contract lists as mutable (get_layer_rules
        // mutableLayers via the API, e.g. sky + fx; never hardcoded), and the one-time Choose display for older islands
        canSetLayer(layer) { return this.isOwner && !!this.island && (this.island.settableLayers || []).includes(layer); },
        isMutable(layer) { return isMutableLayer(this.cfg, layer); },
        get changeLayers() {
            if (!this.cfg || !this.island) { return []; }
            const order = orderedLayers(this.cfg);
            return (this.cfg.mutableLayers || []).filter((l) => this.canSetLayer(l) && !(l === DISPLAY_LAYER && this.canChooseDisplay))
                .sort((a, b) => order.indexOf(a) - order.indexOf(b));
        },
        get canChangeSky() { return this.changeLayers.includes('sky'); },
        // one-time display for islands minted before it existed: only while the contract setting displayMigration is on
        get canChooseDisplay() { return this.isOwner && !!this.island && !!this.island.canChooseDisplay && !!(this.cfg && this.cfg.displayMigration); },
        layerNoun(layer) { return mutableNoun(layer); },
        /** A mutable, optional layer can be removed (set_layer with templateId nil): "No sky" / "No effect". */
        layerRemovable(layer) { return this.isMutable(layer) && !this.layerRequired(layer); },
        pickTitle(lp) { return lp.oneTime ? 'Choose your display' : 'Change ' + mutableNoun(lp.layer); },
        applyLabel(lp) {
            if (lp.oneTime) { return 'Set this display (sign)'; }
            return (lp.choice ? 'Apply ' + mutableNoun(lp.layer) : 'Remove ' + mutableNoun(lp.layer)) + ' (sign)';
        },
        layerOptionsOf(layer) { return this.cfg ? layerOptions(this.cfg, layer, this.island.rarity) : []; },
        layerRequired(layer) { return !!(this.cfg && ((this.cfg.layers[layer] || {}).required || []).includes(this.island.rarity)); },
        openLayer(layer) {
            if (!this.cfg || this.busy) { return; }
            const cur = (this.island.layers || {})[layer] || null;
            if (!this.changeLayers.includes(layer) && !(layer === DISPLAY_LAYER && this.canChooseDisplay)) { return; }
            this.layerPick = {layer, choice: cur, original: cur, oneTime: layer === DISPLAY_LAYER && !cur && !this.isMutable(layer)};
            if (layer === DISPLAY_LAYER && !cur) { const o = this.layerOptionsOf(layer)[0]; if (o) { this.layerPick.choice = o.id; } }
            this.renderPickThumbs();
            this.refreshLive();
            this.$nextTick(() => { const el = this.$refs.layerPanel; if (el && el.scrollIntoView) { el.scrollIntoView({block: 'nearest', behavior: 'smooth'}); } });
        },
        chooseLayer(id) { if (!this.layerPick) { return; } this.layerPick = {...this.layerPick, choice: id}; this.refreshLive(); },
        cancelLayer() { this.layerPick = null; this.refreshLive(); },
        async renderPickThumbs() {
            const lp = this.layerPick;
            if (!lp) { return; }
            const out = {};
            // each option = this island's scene with that sky / effect / display swapped in (screen: the NFT placeholder)
            const base = {...((this.island && this.island.layers) || {})};
            try { await Promise.all(Object.values(base).map(async (id) => { if (!liveSvgs[id]) { liveSvgs[id] = await chain.loadTemplate(id); } })); } catch (e) { /* drawn without */ }
            if (this.layerRemovable(lp.layer)) {
                try {
                    const none = {...base};
                    delete none[lp.layer];
                    out.none = URL.createObjectURL(new Blob([displayFix(composeScene(this.cfg, none, this.island.tint, null, liveSvgs))], {type: 'image/svg+xml'}));
                } catch (e) { /* placeholder */ }
            }
            for (const t of this.layerOptionsOf(lp.layer)) {
                try {
                    if (!liveSvgs[t.id]) { liveSvgs[t.id] = await chain.loadTemplate(t.id); }
                    let svg = composeScene(this.cfg, {...base, [lp.layer]: t.id}, this.island.tint, null, liveSvgs);
                    const sc = templateScreen(t);
                    if (sc) { svg = insertScreen(svg, screenFragment(sc, SCREEN_PLACEHOLDER, 't' + t.id, 'S1'), liveSvgs[t.id]); }
                    out[t.id] = URL.createObjectURL(new Blob([displayFix(svg)], {type: 'image/svg+xml'}));
                } catch (e) { /* thumbnail missing, the name still shows */ }
            }
            if (this.layerPick === lp || (this.layerPick && this.layerPick.layer === lp.layer)) { Object.values(this.pickThumbs).forEach((u) => URL.revokeObjectURL(u)); this.pickThumbs = out; }
        },
        layerName(id) { const t = this.cfg && (this.cfg.templates || []).find((x) => x.id === id); return t ? t.name : (id ? '#' + id : 'None'); },
        async applyLayer() {
            const lp = this.layerPick;
            if (!lp || lp.choice === lp.original || this.busy) { return; }
            if (this.dirty) { this.say('Save or discard your resident changes first.', 'error'); return; }
            if (lp.oneTime && !lp.choice) { return; }
            if (!lp.choice && !this.layerRemovable(lp.layer)) { return; }
            const label = this.pickTitle(lp);
            const ok = await this.run(label, () => chain.setLayer({id: this.id, island: this.island, user: this.user, layer: lp.layer, templateId: lp.choice}),
                (d) => Number((d.layers || {})[lp.layer] || 0) === Number(lp.choice || 0));
            if (ok) { this.layerPick = null; this.refreshLive(); }
        },

        // ---------------- owner actions
        say(text, kind) { this.notice = text; this.noticeKind = kind || 'info'; },
        async run(label, fn, expect) {
            if (this.busy) { return; }
            if (this.dapper()) { this.say('Dapper Wallet can\u2019t sign island transactions. Use the Flow Wallet that holds this island.', 'error'); return; }
            this.busy = true;
            this.say(label + ': confirm in your wallet\u2026');
            try {
                const txId = await fn();
                this.say(label + ': waiting for ' + chain.chainName + '\u2026');
                await chain.sealed(txId);
                await this.reload(expect, txId);
                this.say(label + ': done.', 'ok');
                return true;
            } catch (e) {
                this.say(label + ' failed: ' + chain.errorText(e), 'error');
                return false;
            } finally { this.busy = false; }
        },
        get maxName() { return (this.cfg && this.cfg.maxName) || 32; },
        get maxDesc() { return (this.cfg && this.cfg.maxDescription) || 500; },
        get nameError() {
            if (this.nameInput.length > this.maxName) { return 'At most ' + this.maxName + ' characters.'; }
            if (/[<>\u0000-\u001f]/.test(this.nameInput)) { return 'No < > or control characters.'; }
            return '';
        },
        async saveText() {
            if (this.nameError || this.descInput.length > this.maxDesc) { return; }
            const name = this.nameInput.trim() !== (this.island.rawName || '') && this.nameInput.trim() !== '' ? this.nameInput.trim() : null;
            const desc = this.descInput !== (this.island.description || '') ? this.descInput : null;
            if (name === null && desc === null) { this.editing = false; return; }
            if (await this.run('Save name', () => chain.setText({id: this.id, island: this.island, user: this.user, name, description: desc}))) { this.editing = false; }
        },
    });
}
