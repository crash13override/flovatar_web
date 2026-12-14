// Takeover layer (App\Support\Takeover, docs/TAKEOVER.md). Standalone script (/fx/k.js, NOT part of app.js), printed by
// the layout only while TAKEOVER_MODE is visible. Everything it shows comes from the runtime config URL.
//
// Guarantees (tested in tests/js/takeover.test.mjs + the browser checks in docs/TAKEOVER.md):
//  - never talks to a wallet: no FCL, no login/nonce calls, no clickable element that the site's login-intent prefetch
//    listens to (all UI lives in a closed shadow root);
//  - never covers the page's own controls: the strip reserves its height at the bottom of <body>, steps aside while a
//    buy/sell/sign/claim/login control is underneath it, hides itself while any dialog / wallet popup / transaction
//    toaster is open, and the glitch layer is pointer-events:none;
//  - accessibility: each burst frame stays ≥ 340 ms (≤ 3 changes per second, WCAG 2.3.1), bursts change hue not
//    brightness, prefers-reduced-motion = no bursts and no typing effect, "Calm" turns bursts off, × hides the strip
//    until the next phase.
import { burstFrames, formatCountdown, formatFt, nextBurstDelay, safeHref } from './takeover-core.mjs';

(function () {
    const boot = window.TAKEOVER;
    if (!boot || !boot.config || window.__takeoverLayer) return;
    window.__takeoverLayer = true;

    const STORE = 'fl_tk';
    const prefs = (() => { try { return JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { return {}; } })();
    const save = () => { try { localStorage.setItem(STORE, JSON.stringify(prefs)); } catch (e) { /* private mode */ } };
    const reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    // Anything that means "the user is busy with a dialog / wallet / transaction": hide the strip, no bursts.
    const BLOCKING = [
        '.modal-wrapper', '.bd-modal', '.fub-modal', '.fub-dialog', '.isl-modal', '.belt-modal', '.rw-reveal',
        '.pack-animation-container:not(.inactive)', '[aria-modal="true"]', '[role="dialog"]', '[id^="FCL"]',
        'iframe[src*="fcl"]', 'iframe[src*="wallet"]', 'iframe[src*="dapper"]', 'iframe[src*="walletconnect"]',
        'w3m-modal', 'wcm-modal', '.loader-widget',
    ].join(',');

    let host = null;
    let root = null;
    let strip = null;
    let layer = null;
    let state = null;
    let lastInteraction = 0;
    let burstTimer = null;
    let tickTimer = null;
    let refetchTimer = null;
    let spacer = null;

    const now = () => Date.now();

    function visible(el) {
        if (!el || !el.isConnected) return false;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
        const r = el.getBoundingClientRect();
        return r.width > 2 && r.height > 2 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight;
    }

    // Controls that start a purchase / signature / login: the strip never sits on top of one (it steps aside while one
    // is underneath it, e.g. while scrolling past a Buy button).
    const TX_WORDS = /\b(buy|sell|list|sign|claim|gift|purchase|checkout|mint|create|verify|confirm|approve|send|transfer|burn|refill|redeem|unlock|pay|bid|offer|accept|withdraw|deposit|swap|bridge|open|log ?in|connect|cancel|delist|equip|upgrade)\b/i;
    const CONTROL = 'button, a[href], [role="button"], input[type="submit"], input[type="button"], [x-on\\:click], [\\@click]';

    function isTxControl(c) {
        if (!c || c === host || host.contains(c)) return false;
        const attrs = (c.getAttribute('@click') || '') + ' ' + (c.getAttribute('x-on:click') || '') + ' ' + (c.getAttribute('@click.prevent') || '')
            + ' ' + (c.getAttribute('aria-label') || '') + ' ' + (c.getAttribute('value') || '');
        return TX_WORDS.test(attrs) || TX_WORDS.test((c.textContent || '').slice(0, 80));
    }

    function coversControl(rect) {
        if (!rect || rect.height < 2) return false;
        const ys = [rect.top + 4, rect.top + rect.height / 2, rect.bottom - 4];
        for (let x = 6; x < innerWidth; x += 36) {
            for (const y of ys) {
                const stack = document.elementsFromPoint(x, y);
                for (const e of stack) {
                    if (e === host || e === document.body || e === document.documentElement) continue;
                    const c = e.closest ? e.closest(CONTROL) : null;
                    if (c && isTxControl(c) && visible(c)) return true;
                }
            }
        }
        return false;
    }

    function blocked() {
        const list = document.querySelectorAll(BLOCKING);
        for (let i = 0; i < list.length; i++) if (list[i] !== host && visible(list[i])) return true;
        return false;
    }

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    const CSS = `
:host{all:initial}
*{box-sizing:border-box}
.layer{position:fixed;inset:0;pointer-events:none;z-index:2147483000;overflow:hidden;display:none}
.layer.on{display:block}
.band{position:absolute;left:-5%;width:110%;-webkit-backdrop-filter:hue-rotate(var(--h)) saturate(1.6);backdrop-filter:hue-rotate(var(--h)) saturate(1.6);
  background:repeating-linear-gradient(0deg,rgba(35,237,252,.10) 0 2px,rgba(239,42,193,.08) 2px 4px);transform:translateX(var(--x))}
.band.thin{background:rgba(35,237,252,.35);mix-blend-mode:hue}
.strip{position:fixed;left:0;right:0;bottom:var(--b,0px);z-index:95;pointer-events:auto;color:#fff;
  font:400 15px/1.3 'Roboto Condensed','Arial Narrow',Arial,sans-serif;letter-spacing:.01em;
  background:linear-gradient(0deg,#180830,#1B0D49);border-top:2px solid #23EDFC;
  box-shadow:0 -6px 24px rgba(0,0,0,.45)}
.strip::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.35;
  background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px)}
.strip.hidden{display:none}
.row{position:relative;display:flex;align-items:center;gap:12px;max-width:1240px;margin:0 auto;padding:8px 14px;min-height:52px}
.glyph{width:34px;height:34px;flex:0 0 34px;border-radius:50%;background:#180830;border:2px solid #23EDFC;display:flex;align-items:center;justify-content:center;overflow:hidden}
.glyph img{width:100%;height:100%;object-fit:contain}
.glyph .dot{width:12px;height:12px;border-radius:50%;background:#EF2AC1;box-shadow:0 0 0 3px rgba(239,42,193,.25)}
.main{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px;cursor:pointer;background:none;border:0;color:inherit;font:inherit;text-align:left;padding:0}
.title{font:400 19px/1 'Staatliches','Arial Narrow',sans-serif;letter-spacing:.06em;color:#23EDFC;text-shadow:1px 0 #EF2AC1,-1px 0 #23EDFC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.line{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e9e6ff}
.clock{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-end;gap:2px;text-align:right}
.clock .lbl{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:#9DA4C7}
.clock .ft{font:400 18px/1 'Staatliches','Arial Narrow',sans-serif;letter-spacing:.05em;color:#FCEB4F;white-space:nowrap}
.clock .cd{font:500 13px/1 'Roboto Condensed',monospace;color:#fff;font-variant-numeric:tabular-nums;white-space:nowrap}
.btns{display:flex;gap:6px;flex:0 0 auto}
button.ic{appearance:none;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.06);color:#fff;border-radius:8px;
  font:500 12px/1 'Roboto Condensed',Arial,sans-serif;padding:7px 9px;cursor:pointer;min-width:34px;min-height:34px}
button.ic:hover,button.ic:focus-visible{border-color:#23EDFC;outline:none;background:rgba(35,237,252,.12)}
.panel{position:relative;display:none;max-width:1240px;margin:0 auto;padding:4px 14px 14px 60px}
.panel.open{display:block}
.panel p{margin:0 0 6px;max-width:72ch}
.panel .sig{margin-top:10px;font-size:13px;color:#9DA4C7;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.panel a{color:#FCEB4F;font-weight:700}
.caret::after{content:"_";animation:blink 1.1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.strip.liberated{border-top-color:#FCEB4F;background:linear-gradient(0deg,#411793,#5F37CB)}
.strip.liberated .title{color:#FCEB4F;text-shadow:none}
.strip.liberated .glyph{border-color:#FCEB4F}
.strip.calm .title{text-shadow:none}
@media (max-width:640px){
  .row{gap:8px;padding:6px 10px;min-height:56px;flex-wrap:wrap}
  .glyph{width:28px;height:28px;flex-basis:28px}
  .title{font-size:16px}
  .line{display:none}
  .clock{order:3;flex:1 1 100%;flex-direction:row;justify-content:space-between;align-items:baseline}
  .clock .ft{font-size:15px}
  .panel{padding:2px 10px 12px 10px}
  .btn-calm{display:none}
}
@media (prefers-reduced-motion:reduce){.caret::after{animation:none}}
`;

    function build() {
        host = document.createElement('div');
        host.setAttribute('data-takeover', '');
        host.style.cssText = 'position:static!important;display:contents';
        root = host.attachShadow({ mode: 'closed' });
        const style = document.createElement('style');
        style.textContent = CSS;
        root.appendChild(style);
        layer = el('div', 'layer');
        layer.setAttribute('aria-hidden', 'true');
        root.appendChild(layer);
        strip = el('section', 'strip hidden');
        strip.setAttribute('role', 'region');
        strip.setAttribute('aria-label', 'Site message');
        root.appendChild(strip);
        document.body.appendChild(host);
        spacer = document.createElement('div');
        spacer.setAttribute('aria-hidden', 'true');
        spacer.setAttribute('data-takeover-spacer', '');
        spacer.style.cssText = 'height:0;pointer-events:none';
        document.body.appendChild(spacer);
        ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((t) => addEventListener(t, () => { lastInteraction = now(); }, { passive: true, capture: true }));
        document.addEventListener('visibilitychange', () => { if (!document.hidden && state) scheduleBurst(true); });
    }

    function envBannerHeight() {
        const b = document.getElementById('env-banner');
        return b && visible(b) ? Math.ceil(b.getBoundingClientRect().height) : 0;
    }

    function render(o) {
        state = o;
        strip.textContent = '';
        strip.className = 'strip ' + (o.style || 'glitch') + (prefs.calm ? ' calm' : '');
        const L = o.labels || {};

        const row = el('div', 'row');
        const glyph = el('div', 'glyph');
        if (o.glyph) {
            const img = el('img');
            img.alt = '';
            img.decoding = 'async';
            img.src = o.glyph;
            glyph.appendChild(img);
        } else {
            glyph.appendChild(el('span', 'dot'));
        }
        row.appendChild(glyph);

        const main = el('button', 'main');
        main.type = 'button';
        main.setAttribute('aria-expanded', 'false');
        const title = el('span', 'title', o.title || '');
        main.appendChild(title);
        if (o.lines && o.lines[0]) main.appendChild(el('span', 'line', o.lines[0]));
        row.appendChild(main);

        const clock = el('div', 'clock');
        if (o.next) {
            clock.appendChild(el('span', 'lbl', (L.next || 'Next') + (o.next.label ? ' · ' + o.next.label : '')));
            clock.appendChild(el('span', 'ft', 'FT ' + formatFt(new Date(o.next.at))));
            const cd = el('span', 'cd');
            cd.setAttribute('data-cd', '');
            clock.appendChild(cd);
        } else {
            clock.appendChild(el('span', 'lbl', L.now || 'FT'));
            const ft = el('span', 'ft');
            ft.setAttribute('data-now', '');
            clock.appendChild(ft);
        }
        row.appendChild(clock);

        const btns = el('div', 'btns');
        if ((o.style || 'glitch') === 'glitch' && !reduced.matches) {
            const calm = el('button', 'ic btn-calm', prefs.calm ? (L.open || 'Effects') : (L.calm || 'Calm'));
            calm.type = 'button';
            calm.setAttribute('aria-pressed', prefs.calm ? 'true' : 'false');
            calm.addEventListener('click', () => {
                prefs.calm = !prefs.calm;
                save();
                render(state);
                scheduleBurst(true);
            });
            btns.appendChild(calm);
        }
        const close = el('button', 'ic', '×');
        close.type = 'button';
        close.setAttribute('aria-label', L.dismiss || 'Hide');
        close.title = L.dismiss || 'Hide';
        close.addEventListener('click', () => {
            prefs.dismissed = o.id;
            save();
            strip.classList.add('hidden');
            layout();
            stopBursts();
        });
        btns.appendChild(close);
        row.appendChild(btns);
        strip.appendChild(row);

        const panel = el('div', 'panel');
        panel.id = 'tk-panel';
        (o.lines || []).forEach((l) => panel.appendChild(el('p', null, l)));
        const href = o.link && safeHref(o.link.url);
        if (href) {
            const p = el('p');
            const a = el('a', null, o.link.label || href);
            a.href = href;
            if (/^https:/.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
            p.appendChild(a);
            panel.appendChild(p);
        }
        if (o.signature) {
            const sig = el('div', 'sig');
            sig.appendChild(el('span', null, o.signature));
            sig.appendChild(el('span', null, 'FT ' + formatFt(new Date(o.from))));
            panel.appendChild(sig);
        }
        strip.appendChild(panel);
        main.addEventListener('click', () => {
            const open = !panel.classList.contains('open');
            panel.classList.toggle('open', open);
            main.setAttribute('aria-expanded', open ? 'true' : 'false');
            layout();
        });

        const hidden = prefs.dismissed === o.id;
        strip.classList.toggle('hidden', hidden);
        if (!hidden && !reduced.matches && o.title && prefs.seen !== o.id) typeTitle(title, o.title);
        prefs.seen = o.id;
        save();
        tick();
        layout();
        scheduleBurst(true);
    }

    function typeTitle(node, text) {
        node.textContent = '';
        node.classList.add('caret');
        let i = 0;
        const step = () => {
            node.textContent = text.slice(0, ++i);
            if (i < text.length) setTimeout(step, 45);
            else setTimeout(() => node.classList.remove('caret'), 1200);
        };
        setTimeout(step, 400);
    }

    // reserve the strip's height at the end of the page so it never sits on top of the last controls
    function layout() {
        if (!strip) return;
        const b = envBannerHeight();
        strip.style.setProperty('--b', b + 'px');
        const block = blocked();
        const wanted = state && state.active && prefs.dismissed !== state.id && !block;
        if (!wanted) {
            strip.style.display = 'none';
            spacer.style.height = '0';
            return;
        }
        // measure where the strip is (or would be), then step aside if a purchase/sign control is underneath
        strip.style.visibility = 'hidden';
        strip.style.display = '';
        const rect = strip.getBoundingClientRect();
        spacer.style.height = Math.ceil(rect.height) + 'px';
        const covering = coversControl(rect);
        strip.style.display = covering ? 'none' : '';
        strip.style.visibility = '';
    }

    function tick() {
        clearTimeout(tickTimer);
        if (!state || !strip) return;
        const cd = root.querySelector('[data-cd]');
        if (cd && state.next) {
            const left = new Date(state.next.at).getTime() - now();
            cd.textContent = formatCountdown(left);
            if (left <= 0) scheduleRefetch(5000 + Math.random() * 30000);
        }
        const nowFt = root.querySelector('[data-now]');
        if (nowFt) nowFt.textContent = 'FT ' + formatFt(new Date());
        if (state.until && new Date(state.until).getTime() <= now()) scheduleRefetch(2000 + Math.random() * 10000);
        layout();
        tickTimer = setTimeout(tick, 1000);
    }

    function stopBursts() {
        clearTimeout(burstTimer);
        burstTimer = null;
        if (layer) { layer.className = 'layer'; layer.textContent = ''; }
    }

    function burstAllowed() {
        return state && state.active && state.style === 'glitch' && !reduced.matches && !prefs.calm
            && prefs.dismissed !== state.id && !document.hidden && now() - lastInteraction > 2000 && !blocked();
    }

    function scheduleBurst(first) {
        stopBursts();
        if (!state || state.style !== 'glitch' || reduced.matches || prefs.calm || prefs.dismissed === state.id) return;
        const g = state.glitch || {};
        const delay = first ? 3 + Math.random() * 4 : nextBurstDelay(g.min, g.max);
        burstTimer = setTimeout(runBurst, delay * 1000);
    }

    function runBurst() {
        if (!burstAllowed()) { scheduleBurst(false); return; }
        const frames = burstFrames((state.glitch || {}).intensity);
        let i = 0;
        const show = () => {
            if (i >= frames.length || !burstAllowed()) { layer.className = 'layer'; layer.textContent = ''; scheduleBurst(false); return; }
            const f = frames[i++];
            layer.textContent = '';
            f.bands.forEach((b, n) => {
                const d = el('div', 'band' + (n % 3 === 2 ? ' thin' : ''));
                d.style.top = b.top + '%';
                d.style.height = (n % 3 === 2 ? Math.max(0.4, b.height / 6) : b.height) + '%';
                d.style.setProperty('--h', b.hue + 'deg');
                d.style.setProperty('--x', b.shift + 'px');
                layer.appendChild(d);
            });
            layer.className = 'layer on';
            setTimeout(show, f.ms);
        };
        show();
    }

    let refetchAt = 0;
    function scheduleRefetch(ms) {
        const at = now() + ms;
        if (refetchTimer && refetchAt <= at) return; // an earlier re-read is already planned
        clearTimeout(refetchTimer);
        refetchAt = at;
        refetchTimer = setTimeout(() => { refetchTimer = null; refetchAt = 0; load(); }, ms);
    }

    async function load() {
        let data = null;
        try {
            // ?tk_at=<ISO time> previews another moment; the server honours it only for stealth testers
            const at = new URLSearchParams(location.search).get('tk_at');
            const q = 'v=1' + (at && /^[0-9TZ:.+-]{10,30}$/.test(at) ? '&at=' + encodeURIComponent(at) : '');
            const r = await fetch(boot.config + (boot.config.includes('?') ? '&' : '?') + q, { credentials: 'same-origin', headers: { Accept: 'application/json' } });
            if (r.ok) data = await r.json();
        } catch (e) { /* offline: try later */ }
        const o = data && data.overlay;
        if (!o || !o.active) {
            state = null;
            if (strip) { strip.classList.add('hidden'); layout(); }
            stopBursts();
            scheduleRefetch(((o && o.refresh) || 600) * 1000);
            return;
        }
        if (!host) build();
        const changed = !state || state.id !== o.id || state.next?.at !== o.next?.at;
        if (changed) render(o);
        else state = o;
        // the next target time passed but the edge still had the old config: retry shortly
        if (o.next && new Date(o.next.at).getTime() <= now()) scheduleRefetch(30000);
        else scheduleRefetch((o.refresh || 600) * 1000);
    }

    const start = () => load();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
    if (reduced.addEventListener) reduced.addEventListener('change', () => { if (state) render(state); });
    addEventListener('resize', () => layout(), { passive: true });
    let scrollQueued = false;
    addEventListener('scroll', () => {
        if (scrollQueued) return;
        scrollQueued = true;
        setTimeout(() => { scrollQueued = false; layout(); }, 120);
    }, { passive: true });
})();
