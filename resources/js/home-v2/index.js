/* Site v2 homepage: the stage (Flovatars of the Week). Ported from the approved mockup "Stage Transmitter":
   the Flovatar on stage breaks into particles of its own artwork and rides a warp beam (WebGL2, ./engine.js), the next
   one rains down as a hologram, then its real component layers burst out and slam home (WAAPI). One clock drives both.
   Fallbacks: prefers-reduced-motion -> 450 ms crossfade, WebGL never created; no WebGL2 / shader error / context loss
   -> DOM-only teleport. Nothing runs between teleports (no rAF loop, canvas cleared).
   Own bundle (js/home-v2.js), loaded only by resources/views/home-v2.blade.php. Markup + data come from Blade
   (#hv-data JSON: items = [{id, name, named, owner, fotw, legend, tag, svg, thumb}], rail = indexes of the line-up).
   QA hooks (window.__stage, ?autoplay=0, ?start=<id>, ?nogl, ?reduce) exist only with ?qa=1 in the URL. */
import { clamp, CFG, PH, GLT, DOMT, BURST, AFTER, sample, createGL, glState } from './engine';

(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const hero = $('#hv-hero'), dataEl = $('#hv-data');
if (!hero || !dataEl) return;

const SVGNS = 'http://www.w3.org/2000/svg';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad2 = n => String(n).padStart(2, '0');

const qsAll = new URLSearchParams(location.search);
const QA = qsAll.get('qa') === '1';
const qs = QA ? qsAll : new URLSearchParams('');       // test flags are ignored without ?qa=1
const con = window['console'];                           // (not the bare identifier: keeps the console polyfill out of the bundle)
const info = (...a) => { if (QA) { try { con.info('[stage]', ...a); } catch (e) {} } };
const fail = (...a) => { try { con.error('[stage]', ...a); } catch (e) {} };
const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => qs.get('motion') === 'reduce' || qs.has('reduce') || (qs.get('motion') !== 'full' && mqReduce.matches);
const AUTOPLAY_MS = 3000, MAX_LAYERS = 9;

const fvbox = $('#hv-fvbox'), fvwrap = $('#hv-fvwrap'), bigname = $('#hv-bigname'), probe = $('#hv-bigprobe'),
      typeBox = bigname.parentElement, rail = $('#hv-rail'), bill = $('#hv-bill'), cssbeam = $('#hv-cssbeam'), rays = $('#hv-rays'), ring = $('#hv-ring'),
      floor = $('#hv-floor'), h1 = $('#hv-h1'), bnBase = $('.hv-bn--base', bigname), bnHot = $('.hv-bn--hot', bigname);

let items = [], railIdx = [], cur = -1, busy = false, queued = null;
let autoplay = qs.get('autoplay') !== '0';
const pause = { hover: false, focus: false, hidden: document.hidden, off: false, user: false };

const label = it => it.name;                       // the server already falls back to "Flovatar #id"
const isNamed = it => !!it.named;
function bigLines(it) {
  if (!isNamed(it)) return ['#' + it.id];
  const n = label(it).toUpperCase();
  if (n.length > 11 && n.includes(' ')) {           // break long names near the middle
    const sp = [...n].map((c, i) => c === ' ' ? i : -1).filter(i => i > 0);
    const at = sp.reduce((b, i) => Math.abs(i - n.length / 2) < Math.abs(b - n.length / 2) ? i : b, sp[0]);
    return [n.slice(0, at), n.slice(at + 1)];
  }
  return [n];
}

/* ─────────────────────────── SVG loading ───────────────────────────
   The layered SVG of a Flovatar comes from the site's own endpoint (/api/image/nobg/{id}; same origin, proxied by the
   headless Worker), so the canvas raster never taints. Only the stage and its neighbours are ever fetched. */
const svgText = new Map(), svgUrl = new Map();
function fetchSvg(id) {
  if (!svgText.has(id)) {
    const p = fetch(svgUrl.get(id) || `/api/image/nobg/${id}`, { credentials: 'same-origin' }).then(r => { if (!r.ok) throw new Error(`SVG ${id}: ${r.status}`); return r.text(); });
    svgText.set(id, p); p.catch(() => svgText.delete(id));
  }
  return svgText.get(id);
}

/* Build a Flovatar as a stack of independently composited layers.
   Each top-level component of the source SVG becomes its own <svg>, cropped to its bbox, inside a shadow root
   (shadow DOM keeps the per-Flovatar ids / classes / <use> refs from colliding while two are on stage). */
const built = new Map();
function ensureBuilt(i) {
  if (!built.has(i)) built.set(i, buildFv(items[i]).catch(e => { built.delete(i); throw e; }));
  return built.get(i);
}
async function buildFv(it) {
  const doc = new DOMParser().parseFromString(await fetchSvg(it.id), 'image/svg+xml');
  const root = doc.documentElement;
  if (root.localName !== 'svg') throw new Error(`SVG ${it.id}: parse error`);
  const host = document.createElement('div'); host.className = 'hv-fv'; host.dataset.id = it.id;
  const sh = host.attachShadow({ mode: 'open' });
  let css = ':host{display:block}svg{position:absolute;display:block;overflow:visible;pointer-events:none}svg.defs{left:0;top:0;width:0;height:0}' +
            ':host(.is-flying) svg.ly{will-change:transform,opacity}';
  for (const st of [...root.querySelectorAll('style')]) { css += '\n' + st.textContent; st.remove(); }
  const style = document.createElement('style'); style.textContent = css; sh.appendChild(style);
  const defs = document.createElementNS(SVGNS, 'svg'); defs.setAttribute('class', 'defs'); defs.setAttribute('aria-hidden', 'true'); sh.appendChild(defs);

  // 1) chunk top-level nodes into components
  let chunks = [], run = null;
  for (const node of [...root.children]) {
    const tag = node.localName;
    if (tag === 'defs') { defs.appendChild(document.adoptNode(node)); run = null; continue; }
    if (tag === 'rect' && /fill-opacity:\s*0\b/.test(node.getAttribute('style') || '') && node.getAttribute('width') === '3000') continue;
    if (tag === 'g') { chunks.push({ nodes: [node], w: node.getElementsByTagName('*').length + 1, ground: /ground/i.test(node.id) }); run = null; continue; }
    if (!run) { run = { nodes: [], w: 0, ground: false }; chunks.push(run); }
    run.nodes.push(node); run.w++;
  }
  // 2) merge the lightest neighbours until the layer count is GPU-friendly
  const free = () => chunks.filter(c => !c.ground).length;
  while (free() > MAX_LAYERS) {
    let best = -1, bw = Infinity;
    for (let k = 0; k < chunks.length - 1; k++) {
      if (chunks[k].ground || chunks[k + 1].ground) continue;
      const w = chunks[k].w + chunks[k + 1].w; if (w < bw) { bw = w; best = k; }
    }
    if (best < 0) break;
    chunks[best].nodes.push(...chunks[best + 1].nodes); chunks[best].w += chunks[best + 1].w; chunks.splice(best + 1, 1);
  }
  // 3) one <svg> per layer
  const layers = chunks.map(c => {
    const svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('class', 'ly'); svg.setAttribute('viewBox', '0 0 3000 3000');
    svg.style.cssText = 'left:0;top:0;width:100%;height:100%';
    const g = document.createElementNS(SVGNS, 'g'); svg.appendChild(g);
    for (const n of c.nodes) g.appendChild(document.adoptNode(n));
    sh.appendChild(svg);
    return { el: svg, g, ground: c.ground, cx: .5, cy: .5, area: 9e6 };
  });
  // 4) attach (hidden), crop each layer to its own bbox so textures stay small and rotate around their own centre
  fvwrap.appendChild(host);
  for (const L of layers) {
    let b = null; try { b = L.g.getBBox(); } catch (e) {}
    if (b && b.width > 4 && b.height > 4) {
      const p = 70, x = Math.max(0, b.x - p), y = Math.max(0, b.y - p), x2 = Math.min(3000, b.x + b.width + p), y2 = Math.min(3000, b.y + b.height + p);
      const w = x2 - x, h = y2 - y;
      L.el.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
      L.el.style.cssText = `left:${x / 30}%;top:${y / 30}%;width:${w / 30}%;height:${h / 30}%`;
      L.cx = (x + w / 2) / 3000; L.cy = (y + h / 2) / 3000; L.area = w * h;
    }
  }
  host._layers = layers; host._item = it;
  setSmil(host, false);
  return host;
}
function setSmil(host, on, rewind) {            // rewind: back to SMIL time 0, the state the particle raster was taken in
  for (const s of host.shadowRoot.querySelectorAll('svg')) { try { if (rewind) s.setCurrentTime(0); on ? s.unpauseAnimations() : s.pauseAnimations(); } catch (e) {} }
}
function prune() {                                  // keep only current + neighbours in the DOM
  const keep = new Set([cur, nextIndex(), prevIndex()]);
  for (const [i, p] of built) if (!keep.has(i)) { built.delete(i); p.then(h => h.remove()).catch(() => {}); }
}

/* ─────────────────────────── copy / type ─────────────────────────── */
function fitBig(lines) {
  const box = typeBox.getBoundingClientRect(); let w = 1;
  for (const l of lines) { probe.textContent = l; w = Math.max(w, probe.getBoundingClientRect().width); }
  const byW = 200 * (box.width * .985) / w, byH = (box.height * .8) / (lines.length * .8);
  return Math.max(60, Math.floor(Math.min(byW, byH)));
}
function setBig(lines) { const h = lines.map(l => `<span>${esc(l)}</span>`).join(''); bnBase.innerHTML = h; bnHot.innerHTML = h; }
const GLYPHS = 'ABCDEFGHKLMNPRSTUVWXYZ0123456789#/+';
function scrambled(lines, p) {
  return lines.map(l => { const k = Math.floor(p * l.length + 1e-6); let s = '';
    for (let i = 0; i < l.length; i++) s += (i < k || l[i] === ' ') ? l[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0]; return s; });
}
function setBill(i) {
  const it = items[i], r = railIdx.indexOf(i);
  const bn = $('#hv-billName'); bn.textContent = label(it); bn.setAttribute('href', '/flovatars/' + it.id);
  $('#hv-billId').textContent = '#' + it.id;
  $('#hv-billOwner').textContent = it.owner || '';
  $('#hv-billTag').textContent = it.tag || (it.fotw ? 'Flovatar of the Week' : 'Community pick');
  $('#hv-countNow').textContent = r >= 0 ? pad2(r + 1) : '+1';
  $('#hv-countSub').textContent = r >= 0 ? `of ${railIdx.length} on the line-up` : 'guest spot, straight off the wall';
  fvwrap.setAttribute('aria-label', `${label(it)}, Flovatar #${it.id}, owned by ${it.owner}`);
}
function setRailState(i) {
  $$('.hv-slot', rail).forEach(s => { s.classList.toggle('is-live', +s.dataset.i === i); s.classList.remove('is-next'); if (+s.dataset.i === i) s.setAttribute('aria-current', 'true'); else s.removeAttribute('aria-current'); });
  $$('.hv-slot__flag', rail).forEach(f => { f.textContent = f.parentElement.classList.contains('is-live') ? 'On stage' : 'Up next'; });
}
const slotFor = i => $(`.hv-slot[data-i="${i}"]`, rail);
const nextIndex = () => { const r = railIdx.indexOf(cur); return railIdx[(r + 1) % railIdx.length]; };
const prevIndex = () => { const r = railIdx.indexOf(cur); return railIdx[(r < 0 ? railIdx.length - 1 : r - 1 + railIdx.length) % railIdx.length]; };

/* ─────────────────────────── geometry ─────────────────────────── */
function heroPt(el, fx = .5, fy = .5) {
  const h = hero.getBoundingClientRect(), r = el.getBoundingClientRect();
  return { x: clamp(r.left + r.width * fx - h.left, -30, h.width + 30), y: r.top + r.height * fy - h.top };
}
const stagePt = () => heroPt(fvbox, .5, .56);
function slotPt(i) {
  const s = slotFor(i);
  if (!s) { const h = hero.getBoundingClientRect(); return { x: h.width * .5, y: h.height + 40 }; }
  return heroPt($('.hv-slot__tile', s));
}
function arc(a, b, bend) {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y;
  return `M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${(mx - dy * bend).toFixed(1)},${(my + dx * bend).toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
}

const rasters = new Map();
function prepare(it) {
  let c = rasters.get(it.id); if (c) return c;
  c = (async () => {
    const T = CFG.tex, txt = await fetchSvg(it.id);
    // percentage-sized SVGs do not rasterise reliably through drawImage: give the root absolute px size
    let head = txt.slice(0, 400);
    head = /\swidth="100%"/.test(head) && /\sheight="100%"/.test(head)
      ? head.replace(/\swidth="100%"/, ` width="${T}"`).replace(/\sheight="100%"/, ` height="${T}"`)
      : head.replace(/<svg\b/, `<svg width="${T}" height="${T}"`);
    const url = URL.createObjectURL(new Blob([head, txt.slice(400)], { type: 'image/svg+xml' }));
    try {
      const img = new Image(); img.src = url; await img.decode();
      const cv = document.createElement('canvas'); cv.width = cv.height = T;
      const t0 = performance.now(); cv.getContext('2d').drawImage(img, 0, 0, T, T);
      const t1 = performance.now(), s = sample(cv, CFG.N);
      s.canvas = cv; s.id = it.id; s.key = it.id + '@' + T + '@' + CFG.N; s.rasterMs = +(t1 - t0).toFixed(1); s.sampleMs = +(performance.now() - t1).toFixed(1);
      return s;
    } finally { URL.revokeObjectURL(url); }
  })();
  rasters.set(it.id, c); c.catch(() => rasters.delete(it.id));
  return c;
}

function trimRasters() {                         // keep rasters only for the stage and its neighbours
  if (rasters.size <= 5) return;
  const keep = new Set([cur, nextIndex(), prevIndex(), queued].filter(i => items[i]).map(i => items[i].id));
  for (const id of rasters.keys()) if (!keep.has(id) && rasters.size > 4) rasters.delete(id);
}

const glc = $('#hv-gl'), box = { x: 0, y: 0, s: 100 }, view = { w: 1, h: 1, dpr: 1 };
let GL = null, mode = 'dom';                      // 'gl' = particle teleport, 'dom' = no-WebGL teleport

function measure() {                              // the only layout read of a teleport; nothing is measured inside the loop
  const hr = hero.getBoundingClientRect(), fr = fvbox.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, CFG.dprCap);
  view.w = hr.width; view.h = hr.height; view.dpr = dpr;
  /* rasterise at the size the stage is drawn (1 texel = 1 canvas pixel) and snap the GL box to whole canvas pixels,
     so the resting cloud is as crisp as the SVG it replaces */
  const want = Math.round(clamp(fr.width * dpr, 256, 1536));
  if (want !== CFG.tex) { CFG.tex = want; rasters.clear(); }
  box.s = fr.width; box.x = Math.round((fr.left - hr.left) * dpr) / dpr; box.y = Math.round((fr.top - hr.top) * dpr) / dpr;
  if (GL) GL.resize();
}
let abortGL = false;
function glFailed(why) { if (mode !== 'gl') return; mode = 'dom'; glc.style.display = 'none'; abortGL = true; info('WebGL off (' + why + '): DOM teleport from now on'); }

/* ─────────────────────────── animation bookkeeping ─────────────────────────── */
let live = [], skipMs = 0, frozenMs = null;
/* every WAAPI animation of a teleport shares one clock: delay is teleport time, skipMs shifts the lot for the intro */
function anim(el, kf, opt) { const o = Object.assign({ fill: 'forwards', easing: 'linear' }, opt); o.delay = (o.delay || 0) - skipMs; const a = el.animate(kf, o); live.push(a); return a; }
function clearAnims() { for (const a of live) { try { a.cancel(); } catch (e) {} } live = []; }
const shakeKf = a => [[0, 0], [-1, .45], [.75, -.6], [-.5, .3], [.3, -.2], [-.12, .08], [0, 0]].map(([x, y]) => ({ transform: `translate3d(${x * a}px,${y * a}px,0)` }));
const pulseKf = rgb => [{ boxShadow: `0 0 0 0 rgba(${rgb},1)` }, { boxShadow: `0 0 0 3px rgba(${rgb},1)`, offset: .3 }, { boxShadow: `0 0 0 9px rgba(${rgb},0)` }];

/* light streak along a curve (charged rail slot → teleport pad): glow + core dash + thin after-trail + comet head */
function streak(d, t0, dur) {
  const T = $('#hv-inT'), G = $('#hv-inG'), C = $('#hv-inC'), S = $('#hv-sparkIn');
  for (const p of [T, G, C]) p.setAttribute('d', d);
  S.style.offsetPath = `path("${d}")`;
  const ease = 'cubic-bezier(.55,0,.2,1)', L = .3;
  for (const p of [G, C]) {
    p.style.strokeDasharray = `${L} 2`;
    anim(p, [{ strokeDashoffset: L, opacity: 1, easing: ease }, { strokeDashoffset: L - 1, opacity: 1, offset: .9 }, { strokeDashoffset: L - 1, opacity: 0 }], { delay: t0, duration: dur / .9 });
  }
  T.style.strokeDasharray = '1 2';
  anim(T, [{ strokeDashoffset: 1, opacity: .9, easing: ease }, { strokeDashoffset: 0, opacity: .7, offset: .55 }, { strokeDashoffset: 0, opacity: 0 }], { delay: t0, duration: dur / .55 });
  anim(S, [{ offsetDistance: '0%', opacity: 1, easing: ease }, { offsetDistance: '100%', opacity: 1, offset: .9 }, { offsetDistance: '100%', opacity: 0 }], { delay: t0, duration: dur / .9 });
}

/* ─────────────────────────── the teleport ───────────────────────────
   GL mode, ms on the teleport clock:
      0        DOM layers → particles in one frame (the resting cloud is the picture), beam ramps up
      0-690    outgoing Flovatar dissolves head-first and rides the helix up the beam
      290-540  the charged rail slot fires a streak into the pad
      540      light ring fires from the pad; incoming particles start raining down, feet first
      1200     the hologram cloud is complete
      1220     the real component layers switch on UNDER the opaque cloud (same pixels, so nothing shows)
      1260     cloud goes white-hot and shatters; the layers burst out of it to different depths
      1260-1820 layers hang, then slam home back-to-front
      1820     impact frame: silhouette flash, rays, shock ring, type shake, giant-name decode (settled by 2340) */
const perf = { ts: [], cb: [], last: null, history: [], idle: null, slow: 0 };
async function teleport(to) {
  if (busy) { queued = to; return; }
  if (to === cur || to == null || !items[to]) return;
  busy = true; stopCharge();
  const from = cur, intro = from < 0;
  let inHost, outHost = null;
  try { inHost = await ensureBuilt(to); if (!intro) outHost = await ensureBuilt(from); }
  catch (e) { fail(e); busy = false; startCharge(); return; }
  const itIn = items[to], lines = bigLines(itIn);
  hero.classList.add('is-teleporting');

  if (reduced()) return crossfade(to, inHost, outHost, lines);

  let useGL = false;
  if (mode === 'gl') {
    try {
      measure();
      const dIn = await prepare(itIn), dOut = intro ? null : await prepare(items[from]);
      if (mode === 'gl') { GL.setPair(dOut, dIn); useGL = true; abortGL = false; }
    } catch (e) { info('particle prep failed, DOM teleport for this one', e); }
  }

  const T = Object.assign({}, useGL ? GLT : DOMT);
  T.launch = T.ring - 250; T.ti = T.tb + BURST; T.end = T.ti + AFTER;
  skipMs = intro ? T.launch : 0;
  const S = fvbox.getBoundingClientRect().width, mob = S < 460, origin = `${CFG.AX * 100}% ${CFG.PY * 100}%`;
  const beamUp = 'translate3d(0,-46%,0) scale(.03,1.9)';

  /* ── OUT ── GL: nothing to animate in the DOM, the particles carry it. DOM mode: squeeze up the beam. */
  if (outHost) setSmil(outHost, false);
  if (!useGL) {
    if (outHost) {
      outHost.style.transformOrigin = origin;
      anim(outHost, [
        { transform: 'scale(1,1)', opacity: 1, filter: 'brightness(1)', easing: 'cubic-bezier(.5,0,.9,.5)' },
        { transform: 'scale(.9,1.05)', opacity: 1, filter: 'brightness(2.6)', offset: .38, easing: 'cubic-bezier(.7,0,1,.6)' },
        { transform: beamUp, opacity: 0, filter: 'brightness(4)' }], { duration: T.ring });
    }
    anim(cssbeam, [{ opacity: 0, transform: 'scaleX(.15)' }, { opacity: 1, transform: 'scaleX(1)', offset: .2 }, { opacity: .85, transform: 'scaleX(.7)', offset: .8 }, { opacity: 0, transform: 'scaleX(.1)' }],
      { delay: skipMs + 40, duration: T.tb - skipMs });
    inHost.style.transformOrigin = origin;
    anim(inHost, [
      { transform: beamUp, opacity: 0, filter: 'brightness(0) invert(1)', easing: 'cubic-bezier(.1,.7,.2,1)' },
      { transform: 'scale(1.04,.98)', opacity: .95, filter: 'brightness(0) invert(1)', offset: .7 },
      { transform: 'scale(1,1)', opacity: 1, filter: 'brightness(0) invert(1)' }], { delay: T.th, duration: T.tb - T.th, fill: 'backwards' });   // white silhouette, cut to colour as the layers burst
  }
  const so = slotFor(from);
  if (so) anim($('.hv-slot__tile', so), pulseKf('35,237,252'), { delay: T.ring - 60, duration: 380, fill: 'none' });

  /* ── SIGNAL ── the charged rail slot discharges into the pad; the streak lands as the ring fires */
  const si = slotFor(to), A = slotPt(to), P = heroPt(fvbox, CFG.AX, CFG.PY);
  if (si) {
    anim($('.hv-slot__img', si), [
      { transform: 'scale(1)', filter: 'brightness(1)', opacity: 1 },
      { transform: 'scale(1.14)', filter: 'brightness(2.6)', opacity: 1, offset: .45, easing: 'cubic-bezier(.7,0,1,.6)' },
      { transform: 'scale(1.5,.03)', filter: 'brightness(4)', opacity: 1, offset: .96 },
      { transform: 'scale(1.5,.03)', filter: 'brightness(4)', opacity: 0 }], { delay: T.launch - 70, duration: 150 });
    anim($('.hv-slot__tile', si), pulseKf('255,238,80'), { delay: T.launch, duration: 360, fill: 'none' });
  }
  streak(arc(A, P, A.x < P.x ? .2 : -.2), T.launch + 10, T.ring - T.launch - 10);

  /* ── BURST ── the component layers start exactly at home (under the cloud), explode to different depths, hang, then slam home.
     Big parts (body, suit) hang far back, small parts (eyes, mouth, props) fly towards the camera. */
  setSmil(inHost, false, true);
  const fly = inHost._layers.filter(L => !L.ground), n = fly.length;
  const rank = new Map([...fly].sort((a, b) => b.area - a.area).map((L, r) => [L, n > 1 ? r / (n - 1) : 0]));
  const th0 = Math.random() * 6.283, R = S * (mob ? .46 : .56), home = 'translate3d(0,0,0) rotateZ(0deg) rotateY(0deg) rotateX(0deg)';
  fly.forEach((L, k) => {
    const q = rank.get(L), th = th0 + k * 2.39996, r = R * (.5 + .55 * q);
    const sx = Math.cos(th) * r, sy = Math.sin(th) * r * .74 - S * .05, sz = (-760 + 1250 * Math.pow(q, .85)) * (mob ? .75 : 1);
    const rz = (((k * 37) % 11) / 11 - .5) * 84, ry = (((k * 53) % 9) / 9 - .5) * 110, rx = (((k * 29) % 7) / 7 - .5) * 60;
    const land = .86 + .14 * (n > 1 ? k / (n - 1) : 1);            // back-to-front clack, last part = impact
    anim(L.el, [
      { offset: 0, transform: home, easing: 'cubic-bezier(.08,.82,.17,1)' },
      { offset: .36, transform: `translate3d(${sx}px,${sy}px,${sz}px) rotateZ(${rz}deg) rotateY(${ry}deg) rotateX(${rx}deg)`, easing: 'linear' },
      { offset: .56, transform: `translate3d(${sx * 1.07}px,${sy * 1.07}px,${sz * 1.04}px) rotateZ(${rz * 1.2}deg) rotateY(${ry * 1.15}deg) rotateX(${rx * 1.15}deg)`, easing: 'cubic-bezier(.72,0,.92,.42)' },
      { offset: land, transform: home },
      { offset: 1, transform: home }], { delay: T.tb, duration: BURST, fill: 'both' });
  });

  /* ── IMPACT FRAME ── 2-frame silhouette on a flash, shock ring, punch, type shake ── */
  anim(inHost, [{ filter: 'brightness(0)' }, { filter: 'brightness(0)' }], { delay: T.ti, duration: 50, fill: 'none' });
  anim(inHost, [{ filter: 'brightness(0) invert(1)' }, { filter: 'brightness(0) invert(1)' }], { delay: T.ti + 50, duration: 34, fill: 'none' });
  anim(rays, [
    { opacity: 1, transform: 'scale(.92) rotate(0deg)' },
    { opacity: 1, transform: 'scale(1) rotate(1deg)', offset: .16 },
    { opacity: .7, transform: 'scale(1.12) rotate(3deg)', offset: .17, easing: 'cubic-bezier(.1,.7,.2,1)' },
    { opacity: 0, transform: 'scale(1.75) rotate(9deg)' }], { delay: T.ti, duration: 330, fill: 'none' });
  anim(ring, [{ opacity: 1, transform: 'scale(.25)', easing: 'cubic-bezier(.1,.8,.2,1)' }, { opacity: 0, transform: 'scale(2.1)' }], { delay: T.ti + 30, duration: 520, fill: 'none' });
  anim(fvwrap, [{ transform: 'scale(1.1)', easing: 'cubic-bezier(.2,.8,.2,1)' }, { transform: 'scale(.985)', offset: .5 }, { transform: 'scale(1)' }], { delay: T.ti, duration: 340, fill: 'none' });
  anim(floor, [{ transform: 'scale(1.5,1.7)', filter: 'brightness(2.4)', easing: 'cubic-bezier(.1,.8,.2,1)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { delay: T.ti, duration: 520, fill: 'none' });
  anim(typeBox, shakeKf(mob ? 10 : 22), { delay: T.ti, duration: 320, fill: 'none' });
  anim(h1, shakeKf(mob ? 4 : 8), { delay: T.ti + 16, duration: 300, fill: 'none' });
  anim(bill, shakeKf(5), { delay: T.ti + 32, duration: 280, fill: 'none' });
  anim(bnHot, [{ opacity: 1, easing: 'cubic-bezier(.2,.6,.3,1)' }, { opacity: 0 }], { delay: T.ti, duration: 560, fill: 'none' });
  anim($('#hv-billName'), [{ clipPath: 'inset(0 100% 0 0)', easing: 'cubic-bezier(.2,.8,.2,1)' }, { clipPath: 'inset(0 0 0 0)' }], { delay: T.ti, duration: 260, fill: 'none' });

  /* ── main-thread clock: GL uniforms, the type scramble and discrete state flips. No layout, no per-particle work. ── */
  const cues = [
    [0, () => { if (outHost && useGL) outHost.classList.remove('is-on'); }],   // same task as the first GL frame: no gap, no double image
    [T.ring - 30, () => { if (so) so.classList.remove('is-live'); if (outHost) outHost.classList.remove('is-on'); }],
    [T.ring, () => { bigname.style.fontSize = fitBig(lines) + 'px'; bill.classList.add('is-swapping'); }],
    [T.th, () => { inHost.classList.add('is-on', 'is-flying'); }],              // under the settled cloud, which is still fully opaque
    [T.ti, () => { cur = to; setBill(to); setRailState(to); nextLabel(); bill.classList.remove('is-swapping'); inHost.classList.remove('is-flying'); }],
  ].sort((a, b) => a[0] - b[0]);
  let t0 = document.timeline.currentTime ?? performance.now(), lastScr = -1e9, lastT = skipMs, held = false, synced = -1, glOn = useGL;
  if (frozenMs == null) { try { await live[0].ready; if (live[0].startTime != null) t0 = live[0].startTime; } catch (e) {} }   // share the compositor's clock
  perf.ts = []; perf.cb = [];
  await new Promise(done => {
    const tick = now => {
      const c0 = performance.now(); let t;
      if (frozenMs != null) {                                         // QA: hold the whole teleport on one frame
        t = Math.max(frozenMs, lastT); held = true;
        if (synced !== t) { synced = t; for (const a of live) { try { a.pause(); a.currentTime = t - skipMs; } catch (e) {} } }
      } else {
        if (held) { held = false; synced = -1; t0 = now - (lastT - skipMs);
          for (const a of live) { try { a.currentTime < a.effect.getComputedTiming().endTime ? a.play() : a.finish(); } catch (e) {} } }
        t = now - t0 + skipMs;
      }
      lastT = t;
      while (cues.length && cues[0][0] <= t) cues.shift()[1]();
      if (glOn) {
        if (abortGL) glOn = false;
        else if (t < T.glEnd) GL.draw(glState(t, skipMs));
        else { GL.clear(); glOn = false; }
      }
      if (t >= T.ring && now - lastScr > 45) {
        lastScr = now;
        const p = clamp((t - T.ti) / 430);
        setBig(p >= 1 ? lines : scrambled(lines, t < T.ti ? 0 : p));
      }
      perf.ts.push(now); perf.cb.push(performance.now() - c0);
      if (frozenMs == null && (t >= T.end || (useGL && abortGL))) return done();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  if (useGL && !GL.lost) { GL.swap(); GL.clear(); }
  perfEnd();
  finish(to, inHost, outHost, lines);
}

async function crossfade(to, inHost, outHost, lines) {      // prefers-reduced-motion path
  skipMs = 0;
  setSmil(inHost, false, true); inHost.classList.add('is-on');
  const a = anim(inHost, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease', fill: 'both' });
  if (outHost) anim(outHost, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: 'ease' });
  bigname.style.fontSize = fitBig(lines) + 'px'; setBig(lines);
  anim(bigname, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease', fill: 'none' });
  cur = to; setBill(to); setRailState(to); nextLabel();
  await a.finished.catch(() => {});
  finish(to, inHost, outHost, lines);
}

function finish(to, inHost, outHost, lines) {
  if (outHost) { outHost.classList.remove('is-on', 'is-flying'); outHost.style.transformOrigin = ''; }
  inHost.classList.add('is-on'); inHost.classList.remove('is-flying'); inHost.style.transformOrigin = '';
  clearAnims();
  bill.classList.remove('is-swapping');
  setBig(lines); cur = to; setBill(to); setRailState(to);
  hero.classList.remove('is-teleporting');
  setSmil(inHost, true);
  prune(); ensureBuilt(nextIndex()).catch(() => {});
  if (mode === 'gl' && !reduced()) (window.requestIdleCallback || setTimeout)(() => { trimRasters(); prepare(items[nextIndex()]).catch(() => {}); }, { timeout: 1200 });
  if (matchMedia('(max-width:980px)').matches) { const s = slotFor(to); if (s) rail.scrollTo({ left: Math.max(0, s.parentElement.offsetLeft - rail.offsetLeft - 16), behavior: reduced() ? 'auto' : 'smooth' }); }
  busy = false;
  if (queued != null && queued !== cur) { const q = queued; queued = null; teleport(q); } else { queued = null; startCharge(); }
}

/* ─────────────────────────── perf sampling ─────────────────────────── */
function stats(d) {
  if (!d.length) return null; const s = [...d].sort((a, b) => a - b), sum = d.reduce((a, b) => a + b, 0);
  return { n: d.length, avgMs: +(sum / d.length).toFixed(2), p95Ms: +s[Math.floor(s.length * .95)].toFixed(2), maxMs: +s[s.length - 1].toFixed(2) };
}
const gaps = ts => ts.slice(1).map((t, i) => t - ts[i]);
function perfEnd() {
  const f = stats(gaps(perf.ts)); if (!f) return;
  perf.last = { frame: f, fps: +(1000 / f.avgMs).toFixed(1), callback: stats(perf.cb) }; perf.history.push(perf.last);
  if (!perf.idle) { const ts = []; const probe = n => { ts.push(n); ts.length < 45 ? requestAnimationFrame(probe) : (perf.idle = stats(gaps(ts))); }; requestAnimationFrame(probe); return; }
  /* adaptive quality: only after two teleports in a row ran clearly slower than this tab's own idle pace (so an externally throttled tab does not trigger it) */
  perf.slow = f.avgMs > 20 && f.avgMs > perf.idle.avgMs * 1.5 ? perf.slow + 1 : 0;
  if (mode === 'gl' && !CFG.degraded && perf.slow >= 2) {
    CFG.degraded = true; CFG.dprCap = 1; CFG.N = Math.round(CFG.N * .5); rasters.clear(); info('particle quality stepped down', perf.last);
  }
}

/* ─────────────────────────── autoplay = the next slot charging up ─────────────────────────── */
let charge = [];
function stopCharge() { for (const a of charge) { a.onfinish = null; try { a.cancel(); } catch (e) {} } charge = []; $$('.hv-slot.is-next', rail).forEach(s => s.classList.remove('is-next')); }
function startCharge() {
  stopCharge();
  const nx = nextIndex(), s = slotFor(nx); if (!s || cur < 0) return;
  nextLabel();
  if (!autoplay) { syncPlay(); return; }
  s.classList.add('is-next'); $('.hv-slot__flag', s).textContent = 'Up next';
  const o = { duration: AUTOPLAY_MS, fill: 'forwards' };
  const master = $('.hv-slot__ring rect', s).animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], o);
  charge = [master,
    $('.hv-slot__charge', s).animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { ...o, easing: 'cubic-bezier(.5,0,.9,.5)' }),
    $('#hv-bar').animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], o)];
  if (!reduced()) charge.push($('.hv-slot__img', s).animate([
    { offset: 0, transform: 'translate(0,0) scale(1)', filter: 'brightness(1)' }, { offset: .74, transform: 'translate(0,0) scale(1)', filter: 'brightness(1)' },
    { offset: .8, transform: 'translate(-1px,1px) scale(1.03)' }, { offset: .85, transform: 'translate(1.5px,-1px) scale(1.05)' },
    { offset: .9, transform: 'translate(-2px,-1px) scale(1.08)', filter: 'brightness(1.25)' }, { offset: .94, transform: 'translate(2px,1.5px) scale(1.1)' },
    { offset: .97, transform: 'translate(-2.5px,1px) scale(1.13)' }, { offset: 1, transform: 'translate(0,0) scale(1.16)', filter: 'brightness(1.7)' }], o));
  master.onfinish = () => teleport(nx);
  syncPlay();
}
function nextLabel() { const it = items[nextIndex()]; if (it) $('#hv-autoNext').textContent = isNamed(it) ? label(it) : '#' + it.id; }
function syncPlay() {
  const held = !autoplay || Object.values(pause).some(Boolean);
  for (const a of charge) { try { held ? a.pause() : a.play(); } catch (e) {} }
  $('#hv-autoState').textContent = !autoplay ? 'Autoplay off' : (pause.hover || pause.focus) ? 'Paused · up next' : 'Up next';
  $('#hv-toggleIco').setAttribute('href', autoplay ? '#hv-i-pause' : '#hv-i-play');
  const tg = $('#hv-toggle'); tg.setAttribute('aria-pressed', String(!autoplay)); tg.setAttribute('aria-label', autoplay ? 'Pause autoplay' : 'Start autoplay');
}

/* a wall tile: scroll the stage back into view, then beam its Flovatar in (non-picks arrive as a "Community pick" guest) */
function beamFromWall(i) {
  window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
  const t0 = performance.now();
  const go = () => ((scrollY < 40 || performance.now() - t0 > 2500) ? teleport(i) : requestAnimationFrame(go));
  ensureBuilt(i).catch(() => {}); requestAnimationFrame(go);
}

function wire() {
  rail.addEventListener('click', e => { const s = e.target.closest('.hv-slot[data-i]'); if (s) teleport(+s.dataset.i); });
  const mosaic = $('#hv-mosaic');
  if (mosaic) mosaic.addEventListener('click', e => {
    const t = e.target.closest('.hv-tile[data-i]');
    if (!t || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // modified clicks open the Flovatar page
    e.preventDefault(); beamFromWall(+t.dataset.i);
  });
  $('#hv-next').addEventListener('click', () => teleport(nextIndex()));
  $('#hv-prev').addEventListener('click', () => teleport(prevIndex()));
  $('#hv-toggle').addEventListener('click', () => { autoplay = !autoplay; autoplay ? startCharge() : (stopCharge(), syncPlay()); });
  hero.addEventListener('keydown', e => { if (e.target.closest('a')) return; if (e.key === 'ArrowRight') { teleport(nextIndex()); e.preventDefault(); } if (e.key === 'ArrowLeft') { teleport(prevIndex()); e.preventDefault(); } });
  // Hover pause: stage + line-up only. The info box of the active Flovatar (bill) keeps playing (Luca, 1 Dec).
  for (const z of [$('#hv-arena'), $('#hv-lineup')]) {
    z.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { pause.hover = true; syncPlay(); } });
    z.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { pause.hover = false; syncPlay(); } });
  }
  for (const z of [$('#hv-arena'), bill, $('#hv-lineup')]) {
    z.addEventListener('focusin', e => { pause.focus = e.target.matches(':focus-visible'); syncPlay(); });
    z.addEventListener('focusout', () => { pause.focus = false; syncPlay(); });
  }
  document.addEventListener('visibilitychange', () => { pause.hidden = document.hidden; syncPlay(); });
  new IntersectionObserver(es => { pause.off = !es[0].isIntersecting; syncPlay(); }, { threshold: .35 }).observe(hero);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (cur >= 0 && !busy) bigname.style.fontSize = fitBig(bigLines(items[cur])) + 'px'; }, 120); });
  mqReduce.addEventListener?.('change', () => { if (!busy) startCharge(); });
}

async function init() {
  const data = JSON.parse(dataEl.textContent || '{}');
  items = Array.isArray(data.items) ? data.items : [];
  railIdx = (Array.isArray(data.rail) ? data.rail : []).filter(i => items[i]);
  if (!railIdx.length) railIdx = items.map((_, i) => i).slice(0, 12);
  if (!items.length) return;
  for (const it of items) if (it.svg) svgUrl.set(it.id, it.svg);
  wire();
  if (!qs.has('nogl') && !reduced()) { try { GL = createGL(glc, box, view, () => glFailed('context lost'), e => info('shader setup failed, using the DOM teleport', e)); } catch (e) { GL = null; } }
  if (GL) { mode = 'gl'; measure(); } else glc.style.display = 'none';
  const want = +qs.get('start'), first = want ? items.findIndex(it => it.id === want) : -1;
  const start = first >= 0 ? first : railIdx[0];
  try { await document.fonts.load('700 200px "korolev-compressed"'); } catch (e) {}
  await teleport(start);
}
init().catch(e => fail(e));

/* test / screenshot hooks: only with ?qa=1 */
if (QA) window.__stage = {
  go: i => teleport(i), next: () => teleport(nextIndex()), prev: () => teleport(prevIndex()),
  get state() { return { cur, id: items[cur]?.id, busy, queued, autoplay, pause: { ...pause }, anims: live.length, reduced: reduced(), mode, layers: [...built.keys()],
    particles: GL ? GL.counts() : null, glIds: GL ? GL.ids() : null, canvas: [glc.width, glc.height], dpr: view.dpr, N: CFG.N, tex: CFG.tex, degraded: !!CFG.degraded, frozenMs }; },
  /* freeze(ms): hold the teleport clock on one frame (starts a teleport to the next Flovatar if none is running); forward only. freeze(null) resumes. */
  freeze(ms) { frozenMs = ms; if (ms != null && !busy) teleport(nextIndex()); },
  timeline: () => ({ ...GLT, ti: GLT.tb + BURST, end: GLT.tb + BURST + AFTER, launch: GLT.ring - 250, dom: { ...DOMT } }),
  perf: () => ({ uploadMs: GL ? GL.uploadMs() : null, last: perf.last, history: perf.history, idle: perf.idle, degraded: !!CFG.degraded }),
  /* GPU-inclusive cost of the particle frames: draw, then readPixels so the clock stops only when the pipeline has finished */
  bench(n = 300) {
    if (!GL || mode !== 'gl' || busy) return null; measure();
    const gl = GL.gl, px = new Uint8Array(4), d = [];
    for (let i = 0; i < n; i++) { const st = glState(i / (n - 1) * PH.dur * .999); const t0 = performance.now(); GL.draw(st); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); d.push(performance.now() - t0); }
    GL.clear(); return { ...stats(d), canvas: [glc.width, glc.height], particles: GL.counts() };
  },
  samples: async () => Promise.all([...rasters.values()].map(async p => { const s = await p; return { id: s.id, count: s.count, grid: Math.round(1 / s.cell), rasterMs: s.rasterMs, sampleMs: s.sampleMs }; })),
  loseContext() { const x = GL && GL.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return !!x; },
  items: () => items, railIdx: () => railIdx,
};
})();
