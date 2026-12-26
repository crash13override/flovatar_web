// Psyche background (collectible page, owner view): pure helpers for the Background slot. Node tests:
// tests/js/collectible-background.test.mjs. No DOM, no FCL.

const num = (v) => (v === null || v === undefined || v === '' ? null : parseInt(v, 10));

// Wallet Flobits that can be equipped as a Psyche background: category "background", not restricted
// (FlovatarComponentTemplate restrictions; the contract refuses them), sorted by name then mint.
export function backgroundOptions(components, restrictedIds) {
    const restricted = new Set((restrictedIds || []).map((id) => String(id)));
    return (components || [])
        .filter((c) => c && c.category === 'background' && !restricted.has(String(c.id)))
        .slice()
        .sort((a, b) => (a.name > b.name ? 1 : a.name < b.name ? -1 : (num(a.mint) || 0) - (num(b.mint) || 0)));
}

// Ids of the wallet's background Flobits (input of the restriction check script).
export function backgroundIds(components) {
    return (components || []).filter((c) => c && c.category === 'background').map((c) => String(c.id));
}

// BackgroundData from the chain script ({componentId, templateId, name, rarity}, strings or numbers) -> numbers.
export function normalizeBackground(bg) {
    if (!bg || bg.templateId === undefined || bg.componentId === undefined) {
        return null;
    }
    return {componentId: num(bg.componentId), templateId: num(bg.templateId), name: bg.name || '', rarity: bg.rarity || ''};
}

// What the stage shows:
//  - nothing picked: the collectible as it is on chain (its SVG already contains the equipped background)
//  - a Flobit picked: preview = that background's template image behind the collectible WITHOUT its current
//    background (/api/image/collectible/<id>/nobg when one is equipped, else the plain SVG)
export function stageState({selectedId, components, equipped}) {
    const sel = num(selectedId);
    if (!sel) {
        return {mode: 'chain', templateId: equipped ? equipped.templateId : null, needsNobg: false};
    }
    const comp = (components || []).find((c) => num(c.id) === sel);
    if (!comp) {
        return {mode: 'chain', templateId: equipped ? equipped.templateId : null, needsNobg: false};
    }
    return {mode: 'preview', templateId: num(comp.templateId), needsNobg: !!equipped, componentId: sel};
}

// Which action button the slot shows: 'set' (equip / swap to the picked Flobit), 'remove', or null.
export function slotAction({selectedId, equipped}) {
    const sel = num(selectedId);
    if (sel) {
        return equipped && equipped.componentId === sel ? null : 'set';
    }
    return equipped ? 'remove' : null;
}

// The slot is available only to the owner, on a contract with the feature (script read OK), for an unrestricted
// collectible / wallet, while the collectible is in the wallet (not listed through the Flovatar marketplace and not
// read from the index fallback).
export function slotAvailable({enabled, owned, fromIndex, isSale, state}) {
    return !!(enabled && owned && !fromIndex && !isSale && state && !state.error && !state.collectibleRestricted && !state.addressRestricted);
}
