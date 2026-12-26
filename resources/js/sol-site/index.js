/**
 * Solana data pages (docs/SOLANA-SITE.md §F2/F4): owner tools on item pages (equip / swap / unequip Flobits, gift),
 * the collection page's "Still on Flow" address memory, /my-collection. Server-rendered pages; this script only adds the
 * wallet-dependent parts. Config: window.SOL_SITE (SolSite::clientConfig: program, collections, api — no RPC URL).
 * Wallet: window.FlovatarWallet (track W1, ./wallet.mjs).
 */
import {PublicKey} from '@solana/web3.js';
import {equipHostIx, transferIx, planEquip, errorMessage, CU, HOST_SLOTS} from './tx.mjs';
import {wallet, addressOf, requireWallet} from './wallet.mjs';
import {api, run, explorer} from './client.mjs';
import {bootBuilders, customBox} from '../sol-builders/pages.js';
import '../sol-collection/index.js'; // collection page: the collectionData chain mixin (inert without SOL_SITE.collection)
import '../sol-upgrader/page.js'; // /upgrader: the upgraderPage chain mixin (inert without SOL_SITE.upgraderPage)

const cfg = window.SOL_SITE || {};
/** The program (instance) of the page's item: its equip / unequip txs go there (SolSite::clientConfig item.program). */
const itemProgram = () => ((cfg.item && cfg.item.program) || cfg.program);
const FLOW_KEY = 'flovatar.sol-site.flow-address';
const SLOT_LABEL = {accessory: 'Accessory', hat: 'Hat', eyeglasses: 'Eyeglasses', background: 'Background'};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) { continue; }
        if (k === 'class') { el.className = v; } else if (k.startsWith('on')) { el.addEventListener(k.slice(2), v); } else { el.setAttribute(k, v === true ? '' : v); }
    }
    for (const k of kids.flat()) { if (k != null && k !== false) { el.append(k.nodeType ? k : document.createTextNode(String(k))); } }
    return el;
};
/** W1's wallet fires `sol-wallet-change` (detail = snapshot) on connect / sign-in / disconnect / account switch. */
const onWalletChange = (cb) => { window.addEventListener('sol-wallet-change', cb); };


// ------------------------------------------------------------------------------------------------ item page

function itemPage(root) {
    const item = cfg.item;
    if (!item) { return; }
    const panel = $('[data-sol-owner]', root);
    const cta = $('[data-sol-owner-cta]', root);
    // hosts wear Flobits; a Psyche Likee only where the instance has the Likee background (cfg.hostSlots.collectible)
    const isHost = item.kind === 'flovatar' || item.kind === 'flobot' || (item.kind === 'collectible' && !!(cfg.hostSlots && cfg.hostSlots.collectible));
    let hostOwner = item.owner;
    let busy = false;
    let status;

    const say = (msg, kind = '') => { if (status) { status.className = 'sol-status' + (kind ? ' is-' + kind : ''); status.textContent = msg; } };
    const done = async (sig, msg) => {
        say(msg + ' ', 'ok');
        status.append(h('a', {href: explorer('tx', sig), target: '_blank', rel: 'noopener'}, 'View transaction'));
        try { await api('/item/' + item.kind + '/' + item.flowId + '?fresh=1'); } catch (e) { /* the reload reads again */ }
        setTimeout(() => window.location.reload(), 1200);
    };
    const act = async (fn, okMsg) => {
        if (busy) { return; }
        busy = true;
        $$('button', panel).forEach((b) => { b.disabled = true; });
        try { await done(await fn(), okMsg); } catch (e) { say(errorMessage(e), 'err'); $$('button', panel).forEach((b) => { b.disabled = false; }); } finally { busy = false; }
    };

    async function resolveHostOwner() {
        // a worn Flobit belongs to its host's equip PDA: the person who can act is the host's owner
        if (item.kind === 'flobit' && item.wornBy) {
            try {
                const host = await api('/item/' + item.wornBy.host_kind + '/' + item.wornBy.host_flow_id);
                hostOwner = host && host.owner;
            } catch (e) { hostOwner = null; }
        }
    }

    function giftBox(label) {
        const input = h('input', {class: 'sol-input', placeholder: 'Solana address of the receiver', 'aria-label': 'Receiver address', maxlength: '44', autocomplete: 'off', spellcheck: 'false'});
        const confirmRow = h('div', {class: 'sol-confirm', hidden: true});
        const go = h('button', {type: 'button', class: 'v2-btn v2-btn--ghost sol-btn-sm', 'data-sol-gift': true}, 'Gift');
        go.addEventListener('click', () => {
            let to;
            try { to = new PublicKey(input.value.trim()).toBase58(); } catch (e) { say('That is not a Solana address.', 'err'); input.focus(); return; }
            if (to === addressOf(wallet())) { say('That is your own wallet.', 'err'); return; }
            confirmRow.replaceChildren(
                h('p', {}, 'Send ' + label + ' to ', h('span', {class: 'sol-mono'}, to), '? ' + (isHost ? 'Its worn Flobits go with it. ' : '') + 'This can’t be undone.'),
                h('button', {type: 'button', class: 'v2-btn sol-btn-sm', 'data-sol-gift-confirm': true, onclick: () => act(() => run([transferIx({asset: item.address, collection: item.collection || cfg.collections[item.kind], owner: addressOf(wallet()), newOwner: to})], CU.transfer, say), 'Gift sent.')}, 'Confirm and sign'),
                h('button', {type: 'button', class: 'v2-btn v2-btn--ghost sol-btn-sm', onclick: () => { confirmRow.hidden = true; }}, 'Cancel'),
            );
            confirmRow.hidden = false;
            confirmRow.querySelector('[data-sol-gift-confirm]').focus();
        });
        return h('div', {class: 'sol-gift'}, h('h3', {class: 'sol-h3'}, 'Gift'), h('div', {class: 'sol-row'}, input, go), confirmRow);
    }

    async function wardrobe(slot) {
        const box = $('[data-sol-wardrobe]', panel);
        box.replaceChildren(h('p', {class: 'sol-note'}, 'Loading your Flobits…'));
        box.hidden = false;
        let w;
        try { w = await api('/wallet/' + addressOf(wallet()) + '?fresh=1'); } catch (e) { box.replaceChildren(h('p', {class: 'sol-status is-err'}, errorMessage(e))); return; }
        // equip needs the host and the Flobit in the same instance (program)
        const flobits = ((w && w.items && w.items.flobit) || []).filter((f) => (f.program || cfg.program) === itemProgram() && f.slot && (HOST_SLOTS[item.kind] || []).includes(f.slot) && (!slot || f.slot === slot));
        const head = h('div', {class: 'sol-wardrobe__head'}, h('h3', {class: 'sol-h3'}, slot ? 'Your ' + SLOT_LABEL[slot].toLowerCase() + ' Flobits' : 'Your Flobits'),
            h('button', {type: 'button', class: 'v2-lnk', onclick: () => { box.hidden = true; }}, 'Close'));
        if (!flobits.length) {
            box.replaceChildren(head, h('p', {class: 'sol-note'}, 'No Flobit for this slot in your wallet. Find one on the market or bring yours through the Portal.'));
            return;
        }
        const pick = h('div', {class: 'sol-confirm', hidden: true});
        const list = h('ul', {class: 'sol-picker', role: 'listbox', 'aria-label': 'Flobits'});
        for (const f of flobits) {
            let why = null;
            let plan = null;
            try { plan = planEquip(item.kind, item.series, item.slots, {flow_id: f.flow_id, slot: f.slot, templateSeries: f.templateSeries}); } catch (e) { why = e.message === 'WrongSeries' ? 'Other series' : 'Not wearable'; }
            const btn = h('button', {type: 'button', class: 'sol-pick' + (why ? ' is-off' : ''), role: 'option', 'aria-disabled': why ? 'true' : null, 'data-flobit': f.flow_id, title: why || ''},
                h('span', {class: 'sol-pick__img'}, h('img', {src: f.image, alt: '', loading: 'lazy'})),
                h('span', {class: 'sol-pick__name'}, '#' + f.flow_id),
                h('span', {class: 'sol-pick__slot'}, why || SLOT_LABEL[f.slot]));
            btn.addEventListener('click', () => {
                if (why) { return; }
                $$('.sol-pick', list).forEach((b) => { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
                const swap = plan.prev;
                pick.replaceChildren(
                    h('p', {}, swap ? 'Swap: Flobit #' + f.flow_id + ' goes on, #' + swap + ' comes back to your wallet.' : 'Wear Flobit #' + f.flow_id + ' as ' + SLOT_LABEL[f.slot].toLowerCase() + '.'),
                    h('button', {type: 'button', class: 'v2-btn sol-btn-sm', 'data-sol-equip-confirm': true, onclick: () => act(() => run([equipHostIx({program: itemProgram(), owner: addressOf(wallet()), hostKind: item.kind, hostId: item.flowId, flobitId: f.flow_id, equip: true, prevFlobitId: swap})], swap ? CU.swap : CU.equip, say), swap ? 'Swapped.' : 'Equipped.')}, swap ? 'Swap and sign' : 'Wear it and sign'),
                );
                pick.hidden = false;
            });
            list.append(h('li', {}, btn));
        }
        box.replaceChildren(head, list, pick);
    }

    function renderOwner() {
        panel.replaceChildren();
        status = h('p', {class: 'sol-status', role: 'status', 'aria-live': 'polite'});
        panel.append(h('h2', {class: 'sol-h2'}, 'Owner tools'));
        if (item.listed) {
            panel.append(h('p', {class: 'sol-note'}, 'This item is listed for sale: delist it first to equip or gift it.'), status);
            return;
        }
        if (isHost) {
            for (const li of $$('[data-sol-slots] [data-slot]', root)) {
                const slot = li.getAttribute('data-slot');
                const fid = li.getAttribute('data-flobit');
                const tools = h('span', {class: 'sol-slot__tools'});
                if (fid) {
                    tools.append(
                        h('button', {type: 'button', class: 'v2-btn v2-btn--ghost sol-btn-xs', 'data-sol-unequip': fid, onclick: () => act(() => run([equipHostIx({program: itemProgram(), owner: addressOf(wallet()), hostKind: item.kind, hostId: item.flowId, flobitId: fid, equip: false})], CU.unequip, say), 'Removed: the Flobit is back in your wallet.')}, 'Remove'),
                        h('button', {type: 'button', class: 'v2-btn v2-btn--ghost sol-btn-xs', 'data-sol-change': slot, onclick: () => wardrobe(slot)}, 'Change'),
                    );
                } else {
                    tools.append(h('button', {type: 'button', class: 'v2-btn sol-btn-xs', 'data-sol-wear': slot, onclick: () => wardrobe(slot)}, 'Equip'));
                }
                $$('.sol-slot__tools', li).forEach((n) => n.remove());
                li.append(tools);
            }
            panel.append(h('div', {class: 'sol-wardrobe', 'data-sol-wardrobe': true, hidden: true}));
            panel.append(giftBox(({flovatar: 'Flovatar', flobot: 'Flobot', collectible: 'Likee'})[item.kind] + ' #' + item.flowId));
        } else if (item.kind === 'flobit') {
            if (item.wornBy) {
                const hk = item.wornBy.host_kind;
                panel.append(h('p', {}, 'Worn by your ' + hk + ' #' + item.wornBy.host_flow_id + '. '),
                    h('button', {type: 'button', class: 'v2-btn v2-btn--ghost sol-btn-sm', 'data-sol-unequip': item.flowId, onclick: () => act(() => run([equipHostIx({program: itemProgram(), owner: addressOf(wallet()), hostKind: hk, hostId: item.wornBy.host_flow_id, flobitId: item.flowId, equip: false})], CU.unequip, say), 'Removed: the Flobit is back in your wallet.')}, 'Take it off'));
            } else {
                panel.append(h('p', {class: 'sol-note'}, 'To wear it, open one of your Flovatars and pick it for its slot.'));
                panel.append(giftBox('Flobit #' + item.flowId));
            }
        }
        if ((item.kind === 'collectible' && !isHost) || item.kind === 'pack') {
            panel.append(giftBox((item.kind === 'pack' ? 'Pack #' : 'Likee #') + item.flowId));
        }
        // builders on (SOLANA_BUILDERS): name / story / position / unlock, ĐUST burned (../sol-builders/pages.js)
        // (only items of the builders instance: the customisations are instructions of that program)
        if (cfg.builders && (item.kind === 'flovatar' || item.kind === 'collectible') && itemProgram() === cfg.builders.program) {
            panel.append(customBox({item, say, done}));
        }
        panel.append(status);
    }

    async function refresh() {
        const me = addressOf(wallet());
        const mine = !!me && !!hostOwner && me === hostOwner;
        panel.hidden = !mine;
        if (cta) { cta.hidden = mine || !!me; }
        if (mine) { renderOwner(); } else { $$('.sol-slot__tools', root).forEach((n) => n.remove()); }
        root.classList.toggle('is-owner', mine);
    }

    resolveHostOwner().then(refresh);
    onWalletChange(refresh);
}

// ------------------------------------------------------------------------------------------------ collection pages

function collectionPage(root) {
    const form = $('[data-sol-flow-form]', root);
    const url = new URL(window.location.href);
    const given = (url.searchParams.get('flow') || '').toLowerCase();
    try {
        if (/^0x[0-9a-f]{16}$/.test(given)) { window.localStorage.setItem(FLOW_KEY, given); }
        const stored = window.localStorage.getItem(FLOW_KEY);
        if (form && stored) {
            const input = $('input[name=flow]', form);
            if (input && !input.value) { input.value = stored; }
        }
    } catch (e) { /* private mode */ }
}

function myCollectionPage(root) {
    const msg = $('[data-sol-msg]', root);
    const go = (addr) => {
        let flow = null;
        try { flow = window.localStorage.getItem(FLOW_KEY); } catch (e) { /* ignore */ }
        window.location.href = '/collection/' + addr + (flow ? '?flow=' + flow : '');
    };
    const now = addressOf(wallet());
    if (now) { go(now); return; }
    onWalletChange(() => { const a = addressOf(wallet()); if (a) { go(a); } });
    if (msg) { msg.textContent = ''; }
}

// ------------------------------------------------------------------------------------------------ boot

function boot() {
    for (const b of $$('[data-sol-connect]')) {
        b.addEventListener('click', async () => {
            try { await requireWallet().connect(); } catch (e) {
                const msg = $('[data-sol-msg]') || $('[data-sol-owner-cta]');
                if (msg) { msg.append(h('span', {class: 'sol-status is-err', role: 'alert'}, ' ' + errorMessage(e))); }
            }
        });
    }
    const page = $('[data-sol-page]');
    if (!page) { return; }
    const kind = page.getAttribute('data-sol-page');
    if (kind === 'item') { itemPage(page); }
    if (kind === 'collection') { collectionPage(page); }
    if (kind === 'my-collection') { myCollectionPage(page); }
    bootBuilders();
}

if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
