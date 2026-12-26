import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./dist-Bt2QReYG.js";
import { n as r, t as i } from "./jsx-runtime-DGf0nAQJ.js";
import { C as a, G as o, U as s, a as c, c as l, et as u, i as d, n as f, nt as p, r as m, rt as h, s as ee, t as g, u as _, y as v } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { $ as y, A as te, B as b, I as x, J as ne, L as S, M as C, N as re, O as w, P as T, Q as E, S as ie, T as ae, V as D, X as oe, Y as se, Z as ce, _ as O, at as k, b as le, c as ue, d as de, et as fe, h as pe, it as me, j as he, k as ge, l as A, n as _e, nt as ve, o as ye, r as be, rt as xe, tt as Se, u as Ce, v as we, x as Te, z as j } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { $ as M, C as Ee, E as De, H as Oe, L as ke, N as Ae, T as je, W as Me, X as Ne, _ as Pe, ct as Fe, f as Ie, i as Le, it as Re, j as ze, k as Be, l as Ve, lt as He, m as Ue, n as We, ot as N, q as Ge, rt as Ke, s as P, st as F, t as qe, tt as Je, u as Ye, v as Xe, x as I } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { c as Ze, f as Qe, i as L, n as R, o as $e, s as z, u as B } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { D as et, F as tt, L as nt, M as rt, O as it, S as V, T as at, f as H, k as ot, l as st, t as U, v as ct, x as lt, y as ut } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as dt } from "./lib-CvC0QcIM.js";
import { n as ft } from "./walletconnect-registry-DLO3PACH-xgQonkPB.js";
import { n as pt, r as mt } from "./esm-RZFNv95X.js";
import { n as ht, r as gt, t as _t } from "./id-CdqycrJJ-p3_8h8r5.js";
import { c as vt, s as yt, t as W } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { c as bt, g as xt, l as St, p as Ct, u as wt } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { _ as Tt, b as Et, d as G, f as Dt, g as Ot, l as kt, m as At, p as jt, u as Mt, v as Nt, y as K } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { B as Pt, C as Ft, D as It, E as Lt, F as Rt, L as zt, M as q, N as Bt, O as Vt, P as Ht, R as Ut, S as Wt, T as Gt, U as Kt, W as qt, b as Jt, g as Yt, j as Xt, k as Zt, n as Qt, o as $t, p as en, r as tn, t as nn, u as rn, v as an, x as on, y as sn } from "./keyboard-TolTWQEP.js";
import { A as cn, D as ln, E as un, N as dn, O as fn, T as pn, a as mn, c as hn, d as gn, f as _n, g as vn, h as yn, i as bn, j as xn, k as Sn, l as Cn, m as wn, n as Tn, o as En, p as Dn, r as On, s as kn, t as An, u as jn, v as Mn, y as Nn } from "./portal-YJTa2IEt.js";
import { t as Pn } from "./esm-B7a1VVg_.js";
import { g as Fn, u as In } from "./use-headless-crypto-deposit-uuX95P8P-BpGun96a.js";
import { a as Ln, c as Rn, i as zn, l as Bn, n as Vn, o as Hn, r as Un, t as Wn, u as Gn } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { m as Kn } from "./getAddress-CHQ-dWP5.js";
// node_modules/mipd/dist/esm/utils.js
function qn(e) {
	if (typeof window > "u") return;
	let t = (t) => e(t.detail);
	return window.addEventListener("eip6963:announceProvider", t), window.dispatchEvent(new CustomEvent("eip6963:requestProvider")), () => window.removeEventListener("eip6963:announceProvider", t);
}
// node_modules/mipd/dist/esm/store.js
function Jn() {
	let e = /* @__PURE__ */ new Set(), t = [], n = () => qn((n) => {
		t.some(({ info: e }) => e.uuid === n.info.uuid) || (t = [...t, n], e.forEach((e) => e(t, { added: [n] })));
	}), r = n();
	return {
		_listeners() {
			return e;
		},
		clear() {
			e.forEach((e) => e([], { removed: [...t] })), t = [];
		},
		destroy() {
			this.clear(), e.clear(), r?.();
		},
		findProvider({ rdns: e }) {
			return t.find((t) => t.info.rdns === e);
		},
		getProviders() {
			return t;
		},
		reset() {
			this.clear(), r?.(), r = n();
		},
		subscribe(n, { emitImmediately: r } = {}) {
			return e.add(n), r && n(t, { added: t }), () => e.delete(n);
		}
	};
}
// node_modules/@headlessui/react/dist/internal/close-provider.js
var J = /* @__PURE__ */ e(r(), 1), Yn = (0, J.createContext)(() => {});
function Xn({ value: e, children: t }) {
	return J.createElement(Yn.Provider, { value: e }, t);
}
// node_modules/@headlessui/react/dist/hooks/use-event-listener.js
function Zn(e, t, n, r) {
	let i = Bt(n);
	(0, J.useEffect)(() => {
		e ??= window;
		function n(e) {
			i.current(e);
		}
		return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
// node_modules/@headlessui/react/dist/hooks/use-watch.js
function Qn(e, t) {
	let n = (0, J.useRef)([]), r = q(e);
	(0, J.useEffect)(() => {
		let e = [...n.current];
		for (let [i, a] of t.entries()) if (n.current[i] !== a) {
			let i = r(t, e);
			return n.current = t, i;
		}
	}, [r, ...t]);
}
// node_modules/@headlessui/react/dist/utils/document-ready.js
function $n(e) {
	function t() {
		document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
	}
	typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
// node_modules/@headlessui/react/dist/utils/active-element-history.js
var er = [];
$n(() => {
	function e(e) {
		if (!rn(e.target) || e.target === document.body || er[0] === e.target) return;
		let t = e.target;
		t = t.closest(Nn), er.unshift(t ?? e.target), er = er.filter((e) => e != null && e.isConnected), er.splice(10);
	}
	window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
// node_modules/@headlessui/react/dist/hooks/use-escape.js
function tr(e, t = typeof document < "u" ? document.defaultView : null, n) {
	let r = cn(e, "escape");
	Zn(t, "keydown", (e) => {
		r && (e.defaultPrevented || e.key === nn.Escape && n(e));
	});
}
// node_modules/@headlessui/react/dist/hooks/use-is-touch-device.js
function nr() {
	let [e] = (0, J.useState)(() => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(pointer: coarse)") : null), [t, n] = (0, J.useState)(e?.matches ?? !1);
	return Ht(() => {
		if (!e) return;
		function t(e) {
			n(e.matches);
		}
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [e]), t;
}
// node_modules/@headlessui/react/dist/hooks/use-root-containers.js
function rr({ defaultContainers: e = [], portals: t, mainTreeNode: n } = {}) {
	let r = q(() => {
		let r = Pt(n), i = [];
		for (let t of e) t !== null && (Yt(t) ? i.push(t) : "current" in t && Yt(t.current) && i.push(t.current));
		if (t != null && t.current) for (let e of t.current) i.push(e);
		for (let e of r?.querySelectorAll("html > *, body > *") ?? []) e !== document.body && e !== document.head && Yt(e) && e.id !== "headlessui-portal-root" && (n && (e.contains(n) || e.contains(n?.getRootNode()?.host)) || i.some((t) => e.contains(t)) || i.push(e));
		return i;
	});
	return {
		resolveContainers: r,
		contains: q((e) => r().some((t) => t.contains(e)))
	};
}
var ir = (0, J.createContext)(null);
function ar({ children: e, node: t }) {
	let [n, r] = (0, J.useState)(null), i = or(t ?? n);
	return J.createElement(ir.Provider, { value: i }, e, i === null && J.createElement(an, {
		features: sn.Hidden,
		ref: (e) => {
			if (e) {
				for (let t of Pt(e)?.querySelectorAll("html > *, body > *") ?? []) if (t !== document.body && t !== document.head && Yt(t) && t != null && t.contains(e)) {
					r(t);
					break;
				}
			}
		}
	}));
}
function or(e = null) {
	return (0, J.useContext)(ir) ?? e;
}
// node_modules/@headlessui/react/dist/hooks/use-is-mounted.js
function sr() {
	let e = (0, J.useRef)(!1);
	return Ht(() => (e.current = !0, () => {
		e.current = !1;
	}), []), e;
}
// node_modules/@headlessui/react/dist/hooks/use-tab-direction.js
var cr = ((e) => (e[e.Forwards = 0] = "Forwards", e[e.Backwards = 1] = "Backwards", e))(cr || {});
function lr() {
	let e = (0, J.useRef)(0);
	return vn(!0, "keydown", (t) => {
		t.key === "Tab" && (e.current = +!!t.shiftKey);
	}, !0), e;
}
// node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js
function ur(e) {
	if (!e) return /* @__PURE__ */ new Set();
	if (typeof e == "function") return new Set(e());
	let t = /* @__PURE__ */ new Set();
	for (let n of e.current) Yt(n.current) && t.add(n.current);
	return t;
}
var dr = "div", fr = ((e) => (e[e.None = 0] = "None", e[e.InitialFocus = 1] = "InitialFocus", e[e.TabLock = 2] = "TabLock", e[e.FocusLock = 4] = "FocusLock", e[e.RestoreFocus = 8] = "RestoreFocus", e[e.AutoFocus = 16] = "AutoFocus", e))(fr || {});
function pr(e, t) {
	let n = (0, J.useRef)(null), r = $t(n, t), { initialFocus: i, initialFocusFallback: a, containers: o, features: s = 15, ...c } = e;
	mn() || (s = 0);
	let l = wn(n.current);
	_r(s, { ownerDocument: l });
	let u = vr(s, {
		ownerDocument: l,
		container: n,
		initialFocus: i,
		initialFocusFallback: a
	});
	yr(s, {
		ownerDocument: l,
		container: n,
		containers: o,
		previousActiveElement: u
	});
	let d = lr(), f = q((e) => {
		if (!en(n.current)) return;
		let t = n.current;
		((e) => e())(() => {
			Vt(d.current, {
				[cr.Forwards]: () => {
					un(t, pn.First, { skipElements: [e.relatedTarget, a] });
				},
				[cr.Backwards]: () => {
					un(t, pn.Last, { skipElements: [e.relatedTarget, a] });
				}
			});
		});
	}), p = cn(!!(s & 2), "focus-trap#tab-lock"), m = Rt(), h = (0, J.useRef)(!1), ee = {
		ref: r,
		onKeyDown(e) {
			e.key == "Tab" && (h.current = !0, m.requestAnimationFrame(() => {
				h.current = !1;
			}));
		},
		onBlur(e) {
			if (!(s & 4)) return;
			let t = ur(o);
			en(n.current) && t.add(n.current);
			let r = e.relatedTarget;
			rn(r) && r.dataset.headlessuiFocusGuard !== "true" && (br(t, r) || (h.current ? un(n.current, Vt(d.current, {
				[cr.Forwards]: () => pn.Next,
				[cr.Backwards]: () => pn.Previous
			}) | pn.WrapAround, { relativeTo: e.target }) : rn(e.target) && ln(e.target)));
		}
	}, g = Ft();
	return J.createElement(J.Fragment, null, p && J.createElement(an, {
		as: "button",
		type: "button",
		"data-headlessui-focus-guard": !0,
		onFocus: f,
		features: sn.Focusable
	}), g({
		ourProps: ee,
		theirProps: c,
		defaultTag: dr,
		name: "FocusTrap"
	}), p && J.createElement(an, {
		as: "button",
		type: "button",
		"data-headlessui-focus-guard": !0,
		onFocus: f,
		features: sn.Focusable
	}));
}
var mr = Gt(pr), hr = Object.assign(mr, { features: fr });
function gr(e = !0) {
	let t = (0, J.useRef)(er.slice());
	return Qn(([e], [n]) => {
		n === !0 && e === !1 && zt(() => {
			t.current.splice(0);
		}), n === !1 && e === !0 && (t.current = er.slice());
	}, [
		e,
		er,
		t
	]), q(() => t.current.find((e) => e != null && e.isConnected) ?? null);
}
function _r(e, { ownerDocument: t }) {
	let n = !!(e & 8), r = gr(n);
	Qn(() => {
		n || Ut(t?.body) && ln(r());
	}, [n]), En(() => {
		n && ln(r());
	});
}
function vr(e, { ownerDocument: t, container: n, initialFocus: r, initialFocusFallback: i }) {
	let a = (0, J.useRef)(null), o = cn(!!(e & 1), "focus-trap#initial-focus"), s = sr();
	return Qn(() => {
		if (e === 0) return;
		if (!o) {
			i != null && i.current && ln(i.current);
			return;
		}
		let c = n.current;
		c && zt(() => {
			if (!s.current) return;
			let n = t?.activeElement;
			if (r != null && r.current) {
				if (r?.current === n) {
					a.current = n;
					return;
				}
			} else if (c.contains(n)) {
				a.current = n;
				return;
			}
			if (r != null && r.current) ln(r.current);
			else {
				if (e & 16) {
					if (un(c, pn.First | pn.AutoFocus) !== Mn.Error) return;
				} else if (un(c, pn.First) !== Mn.Error) return;
				if (i != null && i.current && (ln(i.current), t?.activeElement === i.current)) return;
				console.warn("There are no focusable elements inside the <FocusTrap />");
			}
			a.current = t?.activeElement;
		});
	}, [
		i,
		o,
		e
	]), a;
}
function yr(e, { ownerDocument: t, container: n, containers: r, previousActiveElement: i }) {
	let a = sr(), o = !!(e & 4);
	Zn(t?.defaultView, "focus", (e) => {
		if (!o || !a.current) return;
		let t = ur(r);
		en(n.current) && t.add(n.current);
		let s = i.current;
		if (!s) return;
		let c = e.target;
		en(c) ? br(t, c) ? (i.current = c, ln(c)) : (e.preventDefault(), e.stopPropagation(), ln(s)) : ln(i.current);
	}, !0);
}
function br(e, t) {
	for (let n of e) if (n.contains(t)) return !0;
	return !1;
}
// node_modules/@headlessui/react/dist/components/transition/transition.js
function xr(e) {
	return !!(e.enter || e.enterFrom || e.enterTo || e.leave || e.leaveFrom || e.leaveTo) || !Lt(e.as ?? kr) || J.Children.count(e.children) === 1;
}
var Sr = (0, J.createContext)(null);
Sr.displayName = "TransitionContext";
var Cr = ((e) => (e.Visible = "visible", e.Hidden = "hidden", e))(Cr || {});
function wr() {
	let e = (0, J.useContext)(Sr);
	if (e === null) throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
	return e;
}
function Tr() {
	let e = (0, J.useContext)(Er);
	if (e === null) throw Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
	return e;
}
var Er = (0, J.createContext)(null);
Er.displayName = "NestingContext";
function Dr(e) {
	return "children" in e ? Dr(e.children) : e.current.filter(({ el: e }) => e.current !== null).filter(({ state: e }) => e === "visible").length > 0;
}
function Or(e, t) {
	let n = Bt(e), r = (0, J.useRef)([]), i = sr(), a = Rt(), o = q((e, t = Wt.Hidden) => {
		let o = r.current.findIndex(({ el: t }) => t === e);
		o !== -1 && (Vt(t, {
			[Wt.Unmount]() {
				r.current.splice(o, 1);
			},
			[Wt.Hidden]() {
				r.current[o].state = "hidden";
			}
		}), a.microTask(() => {
			var e;
			!Dr(r) && i.current && ((e = n.current) == null || e.call(n));
		}));
	}), s = q((e) => {
		let t = r.current.find(({ el: t }) => t === e);
		return t ? t.state !== "visible" && (t.state = "visible") : r.current.push({
			el: e,
			state: "visible"
		}), () => o(e, Wt.Unmount);
	}), c = (0, J.useRef)([]), l = (0, J.useRef)(Promise.resolve()), u = (0, J.useRef)({
		enter: [],
		leave: []
	}), d = q((e, n, r) => {
		c.current.splice(0), t && (t.chains.current[n] = t.chains.current[n].filter(([t]) => t !== e)), t?.chains.current[n].push([e, new Promise((e) => {
			c.current.push(e);
		})]), t?.chains.current[n].push([e, new Promise((e) => {
			Promise.all(u.current[n].map(([e, t]) => t)).then(() => e());
		})]), n === "enter" ? l.current = l.current.then(() => t?.wait.current).then(() => r(n)) : r(n);
	}), f = q((e, t, n) => {
		Promise.all(u.current[t].splice(0).map(([e, t]) => t)).then(() => {
			var e;
			(e = c.current.shift()) == null || e();
		}).then(() => n(t));
	});
	return (0, J.useMemo)(() => ({
		children: r,
		register: s,
		unregister: o,
		onStart: d,
		onStop: f,
		wait: l,
		chains: u
	}), [
		s,
		o,
		r,
		d,
		f,
		u,
		l
	]);
}
var kr = J.Fragment, Ar = on.RenderStrategy;
function jr(e, t) {
	var n;
	let { transition: r = !0, beforeEnter: i, afterEnter: a, beforeLeave: o, afterLeave: s, enter: c, enterFrom: l, enterTo: u, entered: d, leave: f, leaveFrom: p, leaveTo: m, ...h } = e, [ee, g] = (0, J.useState)(null), _ = (0, J.useRef)(null), v = xr(e), y = $t(...v ? [
		_,
		t,
		g
	] : t === null ? [] : [t]), te = (n = h.unmount) == null || n ? Wt.Unmount : Wt.Hidden, { show: b, appear: x, initial: ne } = wr(), [S, C] = (0, J.useState)(b ? "visible" : "hidden"), re = Tr(), { register: w, unregister: T } = re;
	Ht(() => w(_), [w, _]), Ht(() => {
		if (te === Wt.Hidden && _.current) {
			if (b && S !== "visible") {
				C("visible");
				return;
			}
			return Vt(S, {
				hidden: () => T(_),
				visible: () => w(_)
			});
		}
	}, [
		S,
		_,
		w,
		T,
		b,
		te
	]);
	let E = mn();
	Ht(() => {
		if (v && E && S === "visible" && _.current === null) throw Error("Did you forget to passthrough the `ref` to the actual DOM node?");
	}, [
		_,
		S,
		E,
		v
	]);
	let ie = ne && !x, ae = x && b && ne, D = (0, J.useRef)(!1), oe = Or(() => {
		D.current || (C("hidden"), T(_));
	}, re), se = q((e) => {
		D.current = !0;
		let t = e ? "enter" : "leave";
		oe.onStart(_, t, (e) => {
			e === "enter" ? i?.() : e === "leave" && o?.();
		});
	}), ce = q((e) => {
		let t = e ? "enter" : "leave";
		D.current = !1, oe.onStop(_, t, (e) => {
			e === "enter" ? a?.() : e === "leave" && s?.();
		}), t === "leave" && !Dr(oe) && (C("hidden"), T(_));
	});
	(0, J.useEffect)(() => {
		v && r || (se(b), ce(b));
	}, [
		b,
		v,
		r
	]);
	let [, O] = gn(!(!r || !v || !E || ie), ee, b, {
		start: se,
		end: ce
	}), k = It({
		ref: y,
		className: Zt(h.className, ae && c, ae && l, O.enter && c, O.enter && O.closed && l, O.enter && !O.closed && u, O.leave && f, O.leave && !O.closed && p, O.leave && O.closed && m, !O.transition && b && d)?.trim() || void 0,
		..._n(O)
	}), le = 0;
	S === "visible" && (le |= hn.Open), S === "hidden" && (le |= hn.Closed), b && S === "hidden" && (le |= hn.Opening), !b && S === "visible" && (le |= hn.Closing);
	let ue = Ft();
	return J.createElement(Er.Provider, { value: oe }, J.createElement(kn, { value: le }, ue({
		ourProps: k,
		theirProps: h,
		defaultTag: kr,
		features: Ar,
		visible: S === "visible",
		name: "Transition.Child"
	})));
}
function Mr(e, t) {
	let { show: n, appear: r = !1, unmount: i = !0, ...a } = e, o = (0, J.useRef)(null), s = xr(e), c = $t(...s ? [o, t] : t === null ? [] : [t]);
	mn();
	let l = jn();
	if (n === void 0 && l !== null && (n = (l & hn.Open) === hn.Open), n === void 0) throw Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");
	let [u, d] = (0, J.useState)(n ? "visible" : "hidden"), f = Or(() => {
		n || d("hidden");
	}), [p, m] = (0, J.useState)(!0), h = (0, J.useRef)([n]);
	Ht(() => {
		p !== !1 && h.current[h.current.length - 1] !== n && (h.current.push(n), m(!1));
	}, [h, n]);
	let ee = (0, J.useMemo)(() => ({
		show: n,
		appear: r,
		initial: p
	}), [
		n,
		r,
		p
	]);
	Ht(() => {
		n ? d("visible") : !Dr(f) && o.current !== null && d("hidden");
	}, [n, f]);
	let g = { unmount: i }, _ = q(() => {
		var t;
		p && m(!1), (t = e.beforeEnter) == null || t.call(e);
	}), v = q(() => {
		var t;
		p && m(!1), (t = e.beforeLeave) == null || t.call(e);
	}), y = Ft();
	return J.createElement(Er.Provider, { value: f }, J.createElement(Sr.Provider, { value: ee }, y({
		ourProps: {
			...g,
			as: J.Fragment,
			children: J.createElement(Fr, {
				ref: c,
				...g,
				...a,
				beforeEnter: _,
				beforeLeave: v
			})
		},
		theirProps: {},
		defaultTag: J.Fragment,
		features: Ar,
		visible: u === "visible",
		name: "Transition"
	})));
}
function Nr(e, t) {
	let n = (0, J.useContext)(Sr) !== null, r = jn() !== null;
	return J.createElement(J.Fragment, null, !n && r ? J.createElement(Pr, {
		ref: t,
		...e
	}) : J.createElement(Fr, {
		ref: t,
		...e
	}));
}
var Pr = Gt(Mr), Fr = Gt(jr), Ir = Gt(Nr), Lr = Object.assign(Pr, {
	Child: Ir,
	Root: Pr
}), Rr = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Rr || {}), zr = ((e) => (e[e.SetTitleId = 0] = "SetTitleId", e))(zr || {}), Br = { 0(e, t) {
	return e.titleId === t.id ? e : {
		...e,
		titleId: t.id
	};
} }, Vr = (0, J.createContext)(null);
Vr.displayName = "DialogContext";
function Hr(e) {
	let t = (0, J.useContext)(Vr);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Dialog /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, Hr), t;
	}
	return t;
}
function Ur(e, t) {
	return Vt(t.type, Br, e, t);
}
var Wr = Gt(function(e, t) {
	let n = (0, Jt.useId)(), { id: r = `headlessui-dialog-${n}`, open: i, onClose: a, initialFocus: o, role: s = "dialog", autoFocus: c = !0, __demoMode: l = !1, unmount: u = !1, ...d } = e, f = (0, J.useRef)(!1);
	s = function() {
		return s === "dialog" || s === "alertdialog" ? s : (f.current || (f.current = !0, console.warn(`Invalid role [${s}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`)), "dialog");
	}();
	let p = jn();
	i === void 0 && p !== null && (i = (p & hn.Open) === hn.Open);
	let m = (0, J.useRef)(null), h = $t(m, t), ee = wn(m.current), g = +!i, [_, v] = (0, J.useReducer)(Ur, {
		titleId: null,
		descriptionId: null,
		panelRef: (0, J.createRef)()
	}), y = q(() => a(!1)), te = q((e) => v({
		type: 0,
		id: e
	})), b = mn() ? g === 0 : !1, [x, ne] = On(), S = { get current() {
		return _.panelRef.current ?? m.current;
	} }, C = or(), { resolveContainers: re } = rr({
		mainTreeNode: C,
		portals: x,
		defaultContainers: [S]
	}), w = p !== null && (p & hn.Closing) === hn.Closing;
	Sn(l || w ? !1 : b, {
		allowed: q(() => [m.current?.closest("[data-headlessui-portal]") ?? null]),
		disallowed: q(() => [C?.closest("body > *:not(#headlessui-portal-root)") ?? null])
	});
	let T = dn.get(null);
	Ht(() => {
		if (b) return T.actions.push(r), () => T.actions.pop(r);
	}, [
		T,
		r,
		b
	]);
	let E = xn(T, (0, J.useCallback)((e) => T.selectors.isTop(e, r), [T, r]));
	yn(E, re, (e) => {
		e.preventDefault(), y();
	}), tr(E, ee?.defaultView, (e) => {
		e.preventDefault(), e.stopPropagation(), document.activeElement && "blur" in document.activeElement && typeof document.activeElement.blur == "function" && document.activeElement.blur(), y();
	}), Dn(l || w ? !1 : b, ee, re), fn(b, m, y);
	let [ie, ae] = Qt(), D = (0, J.useMemo)(() => [{
		dialogState: g,
		close: y,
		setTitleId: te,
		unmount: u
	}, _], [
		g,
		y,
		te,
		u,
		_
	]), oe = Xt({ open: g === 0 }), se = {
		ref: h,
		id: r,
		role: s,
		tabIndex: -1,
		"aria-modal": l ? void 0 : g === 0 || void 0,
		"aria-labelledby": _.titleId,
		"aria-describedby": ie,
		unmount: u
	}, ce = !nr(), O = fr.None;
	b && !l && (O |= fr.RestoreFocus, O |= fr.TabLock, c && (O |= fr.AutoFocus), ce && (O |= fr.InitialFocus));
	let k = Ft();
	return J.createElement(Cn, null, J.createElement(bn, { force: !0 }, J.createElement(Tn, null, J.createElement(Vr.Provider, { value: D }, J.createElement(An, { target: m }, J.createElement(bn, { force: !1 }, J.createElement(ae, { slot: oe }, J.createElement(ne, null, J.createElement(hr, {
		initialFocus: o,
		initialFocusFallback: m,
		containers: re,
		features: O
	}, J.createElement(Xn, { value: y }, k({
		ourProps: se,
		theirProps: d,
		slot: oe,
		defaultTag: Gr,
		features: Kr,
		visible: g === 0,
		name: "Dialog"
	})))))))))));
}), Gr = "div", Kr = on.RenderStrategy | on.Static;
function qr(e, t) {
	let { transition: n = !1, open: r, ...i } = e, a = jn(), o = e.hasOwnProperty("open") || a !== null, s = e.hasOwnProperty("onClose");
	if (!o && !s) throw Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");
	if (!o) throw Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");
	if (!s) throw Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");
	if (!a && typeof e.open != "boolean") throw Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${e.open}`);
	if (typeof e.onClose != "function") throw Error(`You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${e.onClose}`);
	return (r !== void 0 || n) && !i.static ? J.createElement(ar, null, J.createElement(Lr, {
		show: r,
		transition: n,
		unmount: i.unmount
	}, J.createElement(Wr, {
		ref: t,
		...i
	}))) : J.createElement(ar, null, J.createElement(Wr, {
		ref: t,
		open: r,
		...i
	}));
}
var Jr = "div";
function Yr(e, t) {
	let n = (0, Jt.useId)(), { id: r = `headlessui-dialog-panel-${n}`, transition: i = !1, ...a } = e, [{ dialogState: o, unmount: s }, c] = Hr("Dialog.Panel"), l = $t(t, c.panelRef), u = Xt({ open: o === 0 }), d = {
		ref: l,
		id: r,
		onClick: q((e) => {
			e.stopPropagation();
		})
	}, f = i ? Ir : J.Fragment, p = i ? { unmount: s } : {}, m = Ft();
	return J.createElement(f, { ...p }, m({
		ourProps: d,
		theirProps: a,
		slot: u,
		defaultTag: Jr,
		name: "Dialog.Panel"
	}));
}
var Xr = "div";
function Zr(e, t) {
	let { transition: n = !1, ...r } = e, [{ dialogState: i, unmount: a }] = Hr("Dialog.Backdrop"), o = Xt({ open: i === 0 }), s = {
		ref: t,
		"aria-hidden": !0
	}, c = n ? Ir : J.Fragment, l = n ? { unmount: a } : {}, u = Ft();
	return J.createElement(c, { ...l }, u({
		ourProps: s,
		theirProps: r,
		slot: o,
		defaultTag: Xr,
		name: "Dialog.Backdrop"
	}));
}
var Qr = "h2";
function $r(e, t) {
	let n = (0, Jt.useId)(), { id: r = `headlessui-dialog-title-${n}`, ...i } = e, [{ dialogState: a, setTitleId: o }] = Hr("Dialog.Title"), s = $t(t);
	(0, J.useEffect)(() => (o(r), () => o(null)), [r, o]);
	let c = Xt({ open: a === 0 }), l = {
		ref: s,
		id: r
	};
	return Ft()({
		ourProps: l,
		theirProps: i,
		slot: c,
		defaultTag: Qr,
		name: "Dialog.Title"
	});
}
var ei = Gt(qr), ti = Gt(Yr);
Gt(Zr);
var ni = Gt($r), ri = Object.assign(ei, {
	Panel: ti,
	Title: ni,
	Description: tn
});
// node_modules/@privy-io/react-auth/dist/esm/useSendTransaction-DQA7XOF_.mjs
n();
var ii = /* @__PURE__ */ e(dt(), 1), Y = i(), ai = ({ children: e, open: t, onClick: n, presentation: r = "dialog", ...i }) => {
	let a = r === "sheet";
	/*#__PURE__*/ return (0, Y.jsx)(Lr, {
		show: t,
		as: J.Fragment,
		children: /*#__PURE__*/ (0, Y.jsxs)(ri, {
			onClose: n,
			...i,
			as: si,
			children: [/*#__PURE__*/ (0, Y.jsx)(Ir, {
				as: J.Fragment,
				enterFrom: "entering",
				leaveTo: "leaving",
				children: /*#__PURE__*/ (0, Y.jsx)(oi, {
					id: "privy-dialog-backdrop",
					"aria-hidden": "true",
					$sheet: a
				})
			}), /*#__PURE__*/ (0, Y.jsx)(ci, {
				$sheet: a,
				children: /*#__PURE__*/ (0, Y.jsx)(Ir, {
					as: J.Fragment,
					enterFrom: "entering",
					leaveTo: "leaving",
					children: /*#__PURE__*/ (0, Y.jsx)(ti, {
						as: li,
						$sheet: a,
						children: e
					})
				})
			})]
		})
	});
}, oi = yt.div`
  position: fixed;
  inset: 0;

  transition: backdrop-filter 100ms ease;
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);

  &.entering,
  &.leaving {
    backdrop-filter: unset;
    -webkit-backdrop-filter: unset;
  }

  /*
   * A sheet dims the app behind it, without a blur. The theme has no overlay color: the muted icon
   * color at 28% gives the design's Slate 600 at 20% over white (tMMF Figma 355:35501).
   */
  ${({ $sheet: e }) => e && vt`
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: var(--privy-color-icon-muted);
      opacity: 0.28;
      transition: opacity 100ms ease;

      &.entering,
      &.leaving {
        opacity: 0;
      }
    `}
`, si = yt.div`
  position: relative;
  z-index: 999999;
`, ci = yt.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  min-height: 100dvh;
  /* overflow-y: auto allows the browser to scroll the focused input into view
     when the mobile keyboard opens, preventing the keyboard from covering inputs */
  overflow-y: auto;

  @media (max-width: 440px) {
    align-items: flex-end;
  }

  ${({ $sheet: e }) => e && vt`
      align-items: flex-end;
    `}
`, li = yt.div`
  /* reset some default dialog styles */
  padding: 0;
  background: transparent;
  border: none;
  width: 100%;
  pointer-events: auto;

  outline: none;
  display: block;

  /*
   * Normally it is bad to mix media queries like this We are doing
   * this here specifically for animations to avoid weird jank.
   */
  /* Mobile animation is a bottom drawer */
  @media (max-width: 440px) {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    transition: transform 200ms ease-in;
    position: sticky;
    bottom: 0;

    &.entering,
    &.leaving {
      opacity: 0;
      transform: translate3d(0, 100%, 0);
      transition:
        transform 150ms ease-in 0ms,
        opacity 0ms ease 150ms;
    }
  }

  /* Tablet/Desktop animation is a fade in */
  @media (min-width: 441px) {
    opacity: 1;
    transition: opacity 100ms ease-in;

    &.entering,
    &.leaving {
      opacity: 0;
      transition-delay: 5ms;
    }

    margin: auto;
    width: 360px;
    box-shadow: var(--privy-shadow-modal);
    border-radius: var(--privy-border-radius-lg);
  }

  /* A sheet slides up from the bottom edge at every width, as the mobile drawer does. */
  ${({ $sheet: e }) => e && vt`
      @media (min-width: 441px) {
        position: sticky;
        bottom: 0;
        margin: auto auto 0;
        box-shadow: none;
        border-radius: 0;
        transform: translate3d(0, 0, 0);
        transition: transform 200ms ease-in;

        &.entering,
        &.leaving {
          opacity: 0;
          transform: translate3d(0, 100%, 0);
          transition:
            transform 150ms ease-in 0ms,
            opacity 0ms ease 150ms;
        }
      }
    `}
`;
yt.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
`;
// node_modules/@privy-io/react-auth/dist/esm/toViemAccount-C8vXqAVG.mjs
var ui = [
	"calls",
	"feePayer",
	"feePayerSignature",
	"feeToken",
	"keyAuthorization",
	"nonceKey",
	"signature",
	"validBefore",
	"validAfter"
], di = (e) => {
	if (!e || typeof e != "object") return !1;
	if (e.type === 118 || typeof e.type == "string" && e.type.toLowerCase() === "tempo") return !0;
	let t = e.account;
	return !!t?.keyType && t.keyType !== "secp256k1" || t?.source === "accessKey" || ui.some(((t) => e[t] !== void 0));
}, fi = (e) => ({
	type: 118,
	from: e.from,
	chainId: e.chainId,
	nonce: e.nonce,
	gasLimit: e.gasLimit ?? e.gas,
	maxFeePerGas: e.maxFeePerGas,
	maxPriorityFeePerGas: e.maxPriorityFeePerGas,
	calls: pi(e),
	feeToken: mi(e.feeToken),
	nonceKey: hi(e.nonceKey),
	validBefore: e.validBefore,
	validAfter: e.validAfter,
	feePayerSignature: e.feePayerSignature ?? void 0,
	accessList: e.accessList
}), pi = (e) => {
	let t = e.calls && e.calls.length > 0 ? e.calls : e.to ? [{
		to: e.to,
		data: e.data,
		value: e.value
	}] : [];
	if (t.length === 0) throw Error("Tempo transactions require at least one call");
	return t.map(((e) => {
		if (!e.to) throw Error("Tempo transaction calls require a `to` address");
		return {
			to: e.to,
			data: e.data,
			value: e.value
		};
	}));
}, mi = (e) => {
	if (e !== void 0) return typeof e == "string" ? e : `0x20c0${e.toString(16).padStart(36, "0")}`;
}, hi = (e) => {
	if (e !== "expiring" && e !== "random") return e;
};
// node_modules/@privy-io/react-auth/dist/esm/index-Dds9DavK.mjs
function gi() {
	let e = new URLSearchParams(window.location.search), t = e.get("privy_oauth_code"), n = e.get("privy_oauth_state"), r = e.get("privy_oauth_provider");
	if (!t || !n || !r) return { inProgress: !1 };
	let i = !1;
	try {
		i = !!window.opener.location.origin;
	} catch {}
	return {
		inProgress: !0,
		authorizationCode: t,
		stateCode: n,
		provider: r,
		withPrivyUi: !V.get(ke),
		popupFlow: window.opener !== null && i,
		disableSignup: !!V.get(De)
	};
}
function _i() {
	let e = new URL(window.location.href);
	e.searchParams.delete("privy_oauth_code"), e.searchParams.delete("privy_oauth_provider"), e.searchParams.delete("privy_oauth_state"), V.del(Ue), window.history.replaceState({}, "", e);
}
var vi = class {
	get meta() {
		return this._meta;
	}
	async authenticate() {
		if (!this.api) throw new L("Auth flow has no API instance");
		if (!this.meta.channelToken) throw new L("Auth flow must be initialized first");
		try {
			let e = await this.api.post(xe, {
				channel_token: this.meta.channelToken,
				message: this.message,
				signature: this.signature,
				fid: this.fid,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
			if (!e) throw new L("No response from authentication");
			return e;
		} catch (e) {
			throw R(e);
		}
	}
	async link() {
		if (!this.api) throw new L("Auth flow has no API instance");
		try {
			return await this.api.post(me, {
				channel_token: this.meta.channelToken,
				message: this.message,
				signature: this.signature,
				fid: this.fid
			});
		} catch (e) {
			throw R(e);
		}
	}
	async _startChannelOnce() {
		if (!this.api) throw new L("Auth flow has no API instance");
		let e = await this.api.post(k, { token: this.captchaToken });
		ii.isMobile && !ii.isIOS && e.connect_uri && ft(e.connect_uri, "_blank"), this._meta = {
			...this._meta,
			connectUri: e.connect_uri,
			channelToken: e.channel_token
		};
	}
	async initializeFarcasterConnect() {
		if (!this.api) throw new L("Auth flow has no API instance");
		await this.startChannelOnce.execute();
	}
	async _pollForReady() {
		if (!this.api) throw new L("Auth flow has no API instance");
		if (!this.meta.channelToken) throw new L("Auth flow must be initialized first");
		let e = await this.api.get(ve, { headers: { "farcaster-channel-token": this.meta.channelToken } });
		return e.state === "completed" && (this.message = e.message, this.signature = e.signature, this.fid = e.fid, !0);
	}
	constructor(e, t = !1) {
		this._meta = { disableSignup: !1 }, this.captchaToken = e, this.startChannelOnce = new ie(this._startChannelOnce.bind(this)), this.pollForReady = new ie(this._pollForReady.bind(this)), this._meta.disableSignup = t;
	}
}, yi = class {
	async initRegisterFlow(e) {
		if (!this.api) throw new L("Auth flow has no API instance");
		this.authenticateForRegistration = !0, this.meta.initRegisterResponse = await this.initRegisterOnce.execute(e);
	}
	async initAuthenticationFlow(e) {
		if (!this.api) throw new L("Auth flow has no API instance");
		this.authenticateForRegistration = !1, this.meta.initAuthenticateResponse = await this.initAuthenticateOnce.execute(e);
	}
	async initLinkFlow() {
		if (!this.api) throw new L("Auth flow has no API instance");
		this.meta.initLinkResponse = await this.initLinkOnce.execute();
	}
	async register() {
		let e = await import("./esm-BUCvJrs7.js");
		if (!this.api) throw new L("Auth flow has no API instance");
		if (!e.browserSupportsWebAuthn()) throw new L("WebAuthn is not supported in this browser");
		this.meta.initRegisterResponse || (this.meta.initRegisterResponse = await this.initRegisterOnce.execute());
		try {
			let t = this.meta.initRegisterResponse.options, n = await e.startRegistration({ optionsJSON: this._transformInitLinkOptionsToCamelCase(t) });
			return this.meta.setPasskeyAuthState?.({ status: "submitting-response" }), await this.api.post(y, {
				relying_party: this.meta.initRegisterResponse.relying_party,
				authenticator_response: this._transformRegistrationResponseToSnakeCase(n)
			});
		} catch (e) {
			throw e.name === "NotAllowedError" ? new L("Passkey request timed out or rejected by user.", void 0, z.PASSKEY_NOT_ALLOWED) : R(e);
		}
	}
	async authenticate() {
		if (this.authenticateForRegistration) return this.register();
		let e = await import("./esm-BUCvJrs7.js");
		if (!this.api) throw new L("Auth flow has no API instance");
		if (!e.browserSupportsWebAuthn()) throw new L("WebAuthn is not supported in this browser");
		this.meta.initAuthenticateResponse || (this.meta.initAuthenticateResponse = await this.initAuthenticateOnce.execute());
		let t = this.meta.allowedCredentialsIds?.map(((e) => ({
			type: "public-key",
			id: e
		}))) ?? this.meta.initAuthenticateResponse.options.allow_credentials;
		try {
			let n = await e.startAuthentication({ optionsJSON: this._transformInitAuthenticateOptionsToCamelCase({
				...this.meta.initAuthenticateResponse.options,
				allow_credentials: t
			}) });
			return this.meta.setPasskeyAuthState?.({ status: "submitting-response" }), await this.api.post(E, {
				relying_party: this.meta.initAuthenticateResponse.relying_party,
				challenge: this.meta.initAuthenticateResponse.options.challenge,
				authenticator_response: this._transformAuthenticationResponseToSnakeCase(n)
			});
		} catch (e) {
			throw e.name === "NotAllowedError" ? new L("Passkey request timed out or rejected by user.", void 0, z.PASSKEY_NOT_ALLOWED) : R(e);
		}
	}
	async link() {
		let e = await import("./esm-BUCvJrs7.js");
		if (!this.api) throw new L("Auth flow has no API instance");
		if (!e.browserSupportsWebAuthn()) throw new L("WebAuthn is not supported in this browser");
		this.meta.initLinkResponse || (this.meta.initLinkResponse = await this.initLinkOnce.execute());
		try {
			let t = this.meta.initLinkResponse.options, n = await e.startRegistration({ optionsJSON: this._transformInitLinkOptionsToCamelCase(t) });
			return this.meta.setPasskeyAuthState?.({ status: "submitting-response" }), await this.api.post(ce, {
				relying_party: this.meta.initLinkResponse.relying_party,
				authenticator_response: this._transformRegistrationResponseToSnakeCase(n)
			});
		} catch (e) {
			throw e.name === "NotAllowedError" ? new L("Passkey request timed out or rejected by user.", void 0, z.PASSKEY_NOT_ALLOWED) : R(e);
		}
	}
	async _initRegisterOnce(e) {
		if (!this.api) throw new L("Auth flow has no API instance");
		let t = _e(e);
		return await this.api.post(oe, { token: this.meta.captchaToken }, { headers: { ...t } });
	}
	async _initAuthenticateOnce(e) {
		if (!this.api) throw new L("Auth flow has no API instance");
		let t = _e(e);
		return await this.api.post(se, { token: this.meta.captchaToken }, { headers: { ...t } });
	}
	async _initLinkOnce() {
		if (!this.api) throw new L("Auth flow has no API instance");
		return await this.api.post(ne, {});
	}
	_transformInitLinkOptionsToCamelCase(e) {
		let t = this.meta.name?.trim() || void 0;
		return {
			rp: e.rp,
			user: {
				id: e.user.id,
				name: t ?? e.user.name,
				displayName: t ?? e.user.display_name
			},
			challenge: e.challenge,
			pubKeyCredParams: e.pub_key_cred_params.map(((e) => ({
				type: e.type,
				alg: e.alg
			}))),
			timeout: e.timeout,
			excludeCredentials: e.exclude_credentials?.map(((e) => ({
				id: e.id,
				type: e.type,
				transports: e.transports
			}))),
			authenticatorSelection: {
				authenticatorAttachment: e.authenticator_selection?.authenticator_attachment,
				requireResidentKey: e.authenticator_selection?.require_resident_key,
				residentKey: e.authenticator_selection?.resident_key,
				userVerification: e.authenticator_selection?.user_verification
			},
			attestation: e.attestation,
			extensions: {
				appid: e.extensions?.app_id,
				credProps: e.extensions?.cred_props?.rk,
				hmacCreateSecret: e.extensions?.hmac_create_secret
			},
			hints: this.meta.hints
		};
	}
	_transformRegistrationResponseToSnakeCase(e) {
		return {
			id: e.id,
			raw_id: e.rawId,
			response: {
				client_data_json: e.response.clientDataJSON,
				attestation_object: e.response.attestationObject,
				authenticator_data: e.response.authenticatorData
			},
			authenticator_attachment: e.authenticatorAttachment,
			client_extension_results: {
				app_id: e.clientExtensionResults.appid,
				cred_props: e.clientExtensionResults.credProps,
				hmac_create_secret: e.clientExtensionResults.hmacCreateSecret
			},
			type: e.type
		};
	}
	_transformInitAuthenticateOptionsToCamelCase(e) {
		return {
			rpId: e.rp_id,
			challenge: e.challenge,
			allowCredentials: e.allow_credentials?.map(((e) => ({
				id: e.id,
				type: e.type,
				transports: e.transports
			}))) || [],
			timeout: e.timeout,
			extensions: {
				appid: e.extensions?.app_id,
				credProps: e.extensions?.cred_props,
				hmacCreateSecret: e.extensions?.hmac_create_secret
			},
			userVerification: e.user_verification
		};
	}
	_transformAuthenticationResponseToSnakeCase(e) {
		return {
			id: e.id,
			raw_id: e.rawId,
			response: {
				client_data_json: e.response.clientDataJSON,
				authenticator_data: e.response.authenticatorData,
				signature: e.response.signature,
				user_handle: e.response.userHandle
			},
			authenticator_attachment: e.authenticatorAttachment,
			client_extension_results: {
				app_id: e.clientExtensionResults.appid,
				cred_props: e.clientExtensionResults.credProps,
				hmac_create_secret: e.clientExtensionResults.hmacCreateSecret
			},
			type: e.type
		};
	}
	constructor({ captchaToken: e, setPasskeyAuthState: t, hints: n }) {
		this.authenticateForRegistration = !1, this.initRegisterOnce = new ie(this._initRegisterOnce.bind(this)), this.initAuthenticateOnce = new ie(this._initAuthenticateOnce.bind(this)), this.initLinkOnce = new ie(this._initLinkOnce.bind(this)), this.meta = {
			captchaToken: e,
			setPasskeyAuthState: t,
			hints: n
		};
	}
}, bi = class {
	get meta() {
		return {
			connectorType: this.wallet.connectorType,
			walletClientType: this.wallet.walletClientType,
			disableSignup: this._meta.disableSignup,
			messageType: this._meta.messageType,
			address: this.wallet?.address
		};
	}
	set messageType(e) {
		this._meta.messageType = e;
	}
	async authenticate() {
		if (!this.client) throw new L("SiwsFlow has no client instance");
		try {
			let { message: e, signature: t } = await this.sign();
			return await this.client.authenticateWithSiwsInternal({
				message: e,
				signature: t,
				walletClientType: this.wallet.walletClientType,
				connectorType: this.wallet.connectorType,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up",
				messageType: this.meta.messageType
			});
		} catch (e) {
			throw R(e);
		}
	}
	async link() {
		if (!this.client) throw new L("SiwsFlow has no client instance");
		try {
			let { message: e, signature: t } = await this.sign();
			return await this.client.linkWithSiwsInternal({
				message: e,
				signature: t,
				walletClientType: this.wallet.walletClientType,
				connectorType: this.wallet.connectorType,
				messageType: this.meta.messageType
			});
		} catch (e) {
			throw R(e);
		}
	}
	async sign() {
		let e, t;
		if (!this.client) throw new L("SiwsFlow has no client instance");
		await this.buildMessage();
		let n = this.meta.messageType === "transaction", r = this.meta.messageType === "offchain-message";
		if (!this.preparedMessage) throw new L("Could not prepare SIWS message");
		if (!n && !this.wallet.provider.signMessage || n && !this.wallet.provider.signTransaction) throw new L("Wallet does not support the necessary signing methods");
		if (r) {
			let n = s({
				message: this.preparedMessage,
				signerPublicKey: pt.decode(this.wallet.address),
				domain: window.location.origin
			}), r = await this.wallet.provider.signMessage({ message: n });
			e = this.preparedMessage, t = mt.encode(r.signature);
		} else if (n && this._plugin) {
			let n = await this.wallet.provider.signTransaction({ transaction: mt.decode(this.preparedMessage) });
			e = mt.encode(n.signedTransaction), t = this._plugin.getSignatureFromTransaction(n.signedTransaction, this.wallet.address);
		} else {
			e = this.preparedMessage;
			let n = await this.wallet.provider.signMessage({ message: new TextEncoder().encode(this.preparedMessage) });
			t = mt.encode(n.signature);
		}
		return {
			message: e,
			signature: t
		};
	}
	async _getNonceOnce() {
		if (!this.client) throw new L("SiwsFlow has no client instance");
		return await this.client.generateSiwsNonce({
			address: this.wallet.address,
			captchaToken: this.captchaToken
		});
	}
	async buildMessage() {
		if (!this.client) throw new L("SiwsFlow has no client instance");
		let e = this.wallet.address;
		return this.nonce ||= await this.getNonceOnce.execute(), this.preparedMessage = this.meta.messageType === "transaction" && this._plugin ? this._plugin.createSiwsMemoTransaction({
			address: e,
			nonce: this.nonce,
			chain: this.chain
		}) : _t({
			address: e,
			nonce: this.nonce,
			chain: this.chain
		}), this.preparedMessage;
	}
	constructor(e, t, n, r, i = !1, a = "plain", o) {
		this._meta = {
			disableSignup: !1,
			messageType: "plain"
		}, this.getNonceOnce = new ie(this._getNonceOnce.bind(this)), this.wallet = e, this.captchaToken = r, this.client = t, this._meta.disableSignup = i, this._meta.messageType = a, this._plugin = o, this.chain = n;
	}
}, xi = /*#__PURE__*/ (0, J.createContext)({
	enabled: !1,
	siteKey: "",
	provider: void 0,
	appId: void 0,
	token: void 0,
	error: void 0,
	status: "disabled",
	setToken: N,
	setError: N,
	setExecuting: N,
	waitForResult: () => Promise.resolve(""),
	ref: { current: null },
	remove: Fe,
	reset: N,
	execute: N
}), Si = class extends Qe {
	constructor(e, t, n) {
		super(e || "Captcha failed"), this.type = "Captcha", t instanceof Error && (this.cause = t), this.privyErrorCode = n;
	}
}, Ci = ({ children: e, appId: t, captchaSiteKey: n, enabledCaptchaProvider: r }) => {
	let i = (0, J.useRef)(null), a = (0, J.useRef)(null), [o, s] = (0, J.useState)(), [c, l] = (0, J.useState)(), [u, d] = (0, J.useState)(!1), f = (0, J.useMemo)((() => r ? u || o || c ? !u || o || c ? o && !c ? {
		status: "success",
		token: o
	} : c ? {
		status: "error",
		error: c
	} : { status: "ready" } : { status: "loading" } : { status: "ready" } : { status: "disabled" }), [
		r,
		o,
		c,
		u
	]), p = (0, J.useMemo)((() => r ? r === "turnstile" ? {
		remove: () => {
			i.current?.remove(), d(!1), l(void 0), s(void 0);
		},
		reset: () => {
			i.current?.reset(), d(!1), l(void 0), s(void 0);
		},
		execute: () => {
			d(!0), i.current?.execute();
		},
		waitForResult: async () => {
			try {
				return await U((() => i.current?.getResponse()), {
					interval: 200,
					timeout: 2e4
				});
			} catch {
				throw new Si("Captcha failed", null, z.CAPTCHA_TIMEOUT);
			}
		}
	} : {
		remove: () => {
			a.current?.removeCaptcha(), d(!1), l(void 0), s(void 0);
		},
		reset: () => {
			a.current?.resetCaptcha(), d(!1), l(void 0), s(void 0);
		},
		execute: () => {
			d(!0), a.current?.execute();
		},
		waitForResult: async () => {
			try {
				return await U((() => {
					let e = a.current?.getResponse();
					if (e) return e;
				}), {
					interval: 200,
					timeout: 2e4
				});
			} catch {
				throw new Si("Captcha failed", null, z.CAPTCHA_TIMEOUT);
			}
		}
	} : null), [r]), m = (0, J.useMemo)((() => {
		if (!r || !p) return {
			...f,
			enabled: !1,
			siteKey: "",
			appId: t,
			setToken: N,
			setError: N,
			setExecuting: N,
			waitForResult: () => Promise.resolve(void 0),
			remove: Fe,
			reset: N,
			execute: N,
			provider: void 0,
			ref: { current: null }
		};
		let e = {
			...f,
			enabled: !0,
			appId: t,
			setToken: s,
			setError: l,
			setExecuting: d
		};
		return r === "turnstile" ? {
			...e,
			provider: "turnstile",
			ref: i,
			siteKey: n.split("t:")[1] ?? "",
			...p
		} : {
			...e,
			provider: "hcaptcha",
			ref: a,
			siteKey: n.split("h:")[1] ?? "",
			...p
		};
	}), [
		f,
		r,
		p,
		t,
		n
	]);
	/*#__PURE__*/ return (0, Y.jsx)(xi.Provider, {
		value: m,
		children: e
	});
}, wi = () => (0, J.useContext)(xi);
async function Ti(e) {
	if (e.enabled) {
		if (e.status === "error") throw new Si(e.error, null, z.CAPTCHA_FAILURE);
		return e.status === "success" ? e.token : (e.execute(), await e.waitForResult());
	}
}
var Ei = class {
	async authenticate() {
		if (!this.api) throw new L("Auth flow has no API instance");
		try {
			return await this.api.post(fe, {
				captcha_token: this.meta.captchaToken,
				telegram_auth_result: this.meta.telegramAuthResult,
				telegram_web_app_data: this.meta.telegramWebAppData,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw R(e);
		}
	}
	async link() {
		if (!this.api) throw new L("Auth flow has no API instance");
		try {
			return await this.api.post(Se, {
				telegram_auth_result: this.meta.telegramAuthResult,
				telegram_web_app_data: this.meta.telegramWebAppData
			});
		} catch (e) {
			throw R(e);
		}
	}
	constructor(e, t = !1) {
		this.meta = { disableSignup: !1 }, this.meta = {
			captchaToken: e,
			disableSignup: !1
		}, this.meta.disableSignup = t;
	}
};
function Di(e) {
	let t = {
		detail: "",
		retryable: !1
	};
	return e?.privyErrorCode === z.LINKED_TO_ANOTHER_USER && (t.detail = "This account has already been linked to another user."), e?.privyErrorCode === z.DISALLOWED_LOGIN_METHOD && (t.detail = "Login with Telegram not allowed."), e?.privyErrorCode === z.INVALID_DATA && (t.retryable = !0, t.detail = "Something went wrong. Try again."), e?.privyErrorCode === z.CANNOT_LINK_MORE_OF_TYPE && (t.retryable = !0, t.detail = "Something went wrong. Try again."), e?.privyErrorCode === z.INVALID_CREDENTIALS && (t.retryable = !0, t.detail = "Something went wrong. Try again."), e?.privyErrorCode === z.TOO_MANY_REQUESTS && (t.detail = "Too many requests. Please wait before trying again."), e?.privyErrorCode === z.TOO_MANY_REQUESTS && e.message.includes("rate limit") && (t.detail = "Request limit reached for Telegram. Please wait a moment and try again."), e instanceof Si && (t.retryable = !0, t.detail = "Something went wrong. Try again."), t;
}
function Oi(e) {
	return Object.fromEntries(decodeURIComponent(e).split("&").map(((e) => e.split("=").map(decodeURIComponent))));
}
function ki() {
	let e = new URL(window.location.href);
	e.searchParams.delete("id"), e.searchParams.delete("hash"), e.searchParams.delete("auth_date"), e.searchParams.delete("first_name"), e.searchParams.delete("last_name"), e.searchParams.delete("username"), e.searchParams.delete("photo_url"), e.hash = "", window.history.replaceState({}, "", e);
}
var Ai = /*#__PURE__*/ (0, J.lazy)((() => import("./TurnstileWrapper-D2aFM3H7-D8TsZExM.js"))), ji = /*#__PURE__*/ (0, J.lazy)((() => import("./HCaptchaWrapper-CUi9LJsp-CUQUeChf.js"))), Mi = (e) => {
	let t = wi();
	return (0, J.useEffect)((() => t.remove), [t.remove]), t.enabled && t.provider ? /*#__PURE__*/ (0, Y.jsx)(J.Suspense, {
		fallback: null,
		children: /*#__PURE__*/ (0, Y.jsxs)("div", {
			className: "hidden h-0 w-0",
			children: [t.provider === "turnstile" && /*#__PURE__*/ (0, Y.jsx)(Ai, {
				...e,
				captchaContext: t
			}), t.provider === "hcaptcha" && /*#__PURE__*/ (0, Y.jsx)(ji, {
				...e,
				captchaContext: t
			})]
		})
	}) : null;
}, Ni = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	AccountNotFoundScreen: () => import("./AccountNotFoundScreen-dQa2wrJ0-Cvl480Hz.js"),
	AddFundsSelectionScreen: () => import("./AddFundsSelectionScreen-CPWEbhsZ-DI36LPT8.js"),
	AffirmativeConsentScreen: () => import("./AffirmativeConsentScreen-DY3wtHCq-BtQcNIDF.js"),
	AllowlistRejectionScreen: () => import("./AllowlistRejectionScreen-Cmrg3qW_-DMKjr8eI.js"),
	AuthenticateWithWalletScreen: () => import("./AuthenticateWithWalletScreen-CrTsQEkX-1Hu7yA11.js"),
	AwaitingEvmToSolBridgingScreen: () => import("./AwaitingEvmToSolBridgingScreen-DngKYnAA-DZof5Smy.js"),
	AwaitingExternalEthereumTransferScreen: () => import("./AwaitingExternalEthereumTransferScreen-CD3QkQSZ-DpijBe5Z.js"),
	AwaitingPasswordlessCodeScreen: () => import("./AwaitingPasswordlessCodeScreen-ChhR4yBS-CauxZWI2.js"),
	AwaitingSolToEvmBridgingScreen: () => import("./AwaitingSolToEvmBridgingScreen-CCNukPWz-CZGTNYKs.js"),
	CaptchaScreen: () => import("./CaptchaScreen-C-H0TYrI-jGb3FZJB.js"),
	CoinbaseOnrampStatusScreen: () => import("./CoinbaseOnrampStatusScreen-Cjkq3HJn-CiN3Xw1S.js"),
	ConnectLedgerScreen: () => import("./ConnectLedgerScreen-hyvsUK4H-Bhz3f8Wj.js"),
	ConnectOnlyLandingScreen: () => import("./ConnectOnlyLandingScreen-Bh-LHHNu-BWFwu-4S.js"),
	ConnectOnlyStatusScreen: () => import("./ConnectOnlyStatusScreen-KkWBjENt-CLKOVZbP.js"),
	ConnectOrCreateScreen: () => import("./ConnectOrCreateScreen-DS0xvm24-BlAEhJXS.js"),
	ConnectionStatusScreen: () => import("./ConnectionStatusScreen-CWD8ZlhE-BpjszlJn.js"),
	CrossAppAuthScreen: () => import("./CrossAppAuthScreen-BdWHNqEL-kEoZkjrw.js"),
	DelegatedActionsConsentScreen: () => import("./DelegatedActionsConsentScreen-l9_6qvRX-BE8gh6Rg.js"),
	DelegatedActionsRevokeScreen: () => import("./DelegatedActionsRevokeScreen-CJ_7HD4D-DYCCCAIX.js"),
	DepositAddressScreen: () => import("./DepositAddressScreen-BsvxKer1-DxfVUyq_.js"),
	DepositAddressV3Screen: () => import("./DepositAddressV3Screen-DF9w5z51-DK-3P2Wa.js"),
	EmbeddedWalletConnectingScreen: () => import("./EmbeddedWalletConnectingScreen-BT7cb4dx-CR397GsE.js"),
	EmbeddedWalletCreatedScreen: () => import("./EmbeddedWalletCreatedScreen-DLG-abJq-B3PQH8Zi.js"),
	EmbeddedWalletKeyExportScreen: () => import("./EmbeddedWalletKeyExportScreen-aOBNrTi0-BwKN2y3h.js"),
	EmbeddedWalletOnAccountCreateScreen: () => import("./EmbeddedWalletOnAccountCreateScreen-g946Lv5J-D31r5a2b.js"),
	EmbeddedWalletPasswordCreateScreen: () => import("./RecoveryPasswordCreateScreen-DYhaeXM9-Bks021VO.js"),
	EmbeddedWalletPasswordUpdateScreen: () => import("./EmbeddedWalletPasswordUpdateScreen-DuV68pMQ-DVRQ9Awz.js"),
	EmbeddedWalletPasswordUpdateSplashScreen: () => import("./EmbeddedWalletPasswordUpdateSplashScreen-By-Gj9M6-C8GQ1Yf1.js"),
	ErrorScreen: () => import("./ErrorScreen-BTsjwQfD-5NZNnjQY.js").then((e) => e.t),
	FarcasterConnectStatusScreen: () => import("./FarcasterConnectStatusScreen-BmH33PDz-MjehbURM.js"),
	FarcasterSignerStatusScreen: () => import("./FarcasterSignerStatusScreen-B_lTBG0N-Bb2kg4_i.js"),
	FiatOnrampScreen: () => import("./FiatOnrampScreen-BrPKqpMZ-D-VIxatN.js"),
	FundSolWalletWithExternalSolanaWallet: () => import("./FundSolWalletWithExternalSolanaWallet-DQIXxabu-ByG79F1B.js"),
	FundWithBankDepositScreen: () => import("./FundWithBankDepositScreen-0jLnNE3x-COXiVcBa.js"),
	FundingAmountEditScreen: () => import("./FundingEditAmountScreen-Dnf0-STZ-adTr2vKe.js"),
	FundingMethodSelectionScreen: () => import("./FundingMethodSelectionScreen-DbT-BGPI-zuX9M5dq.js"),
	InAppBrowserLoginNotPossible: () => import("./InAppBrowserLoginNotPossible-gAP1JBIm-CZAtJ_pS.js"),
	InstallWalletScreen: () => import("./InstallWalletScreen-8XRFN0TA-BY9feG9Z.js"),
	LandingScreen: () => import("./LandingScreen-1QeC6YnA-cRye2JdR.js"),
	LinkConflictScreen: () => import("./LinkConflictScreen-DldX9MzW-BEeEGrsR.js"),
	LinkEmailScreen: () => import("./LinkEmailScreen-BJSrSYzf-CW_elaeC.js"),
	LinkPasskeyScreen: () => import("./LinkPasskeyScreen-C0XqkCOa-DewnHUPS.js").then((e) => e.r),
	LinkPhoneScreen: () => import("./LinkPhoneScreen-BBdSAJXK-BKBS5A9C.js"),
	LoginFailedScreen: () => import("./LoginFailedScreen-abdWmPp1-C4xiJ6ks.js"),
	ManualTransferScreen: () => import("./ManualTransferScreen-DelC3h7H-BLQqF1u4.js"),
	MfaAuthEnrollmentFlowScreen: () => import("./MfaAuthEnrollmentFlowScreen--Ieu5AsZ-GurcvltX.js"),
	MfaAuthVerifyFlowScreen: () => import("./MfaAuthVerifyFlowScreen-73KTFI0L-D11HLUsV.js"),
	MfaEnrollmentFlowScreen: () => import("./MfaEnrollmentFlowScreen-KituPzjU-CyUsJZxA.js"),
	MoonpayStatusScreen: () => import("./MoonpayStatusScreen-CuDLcxCH-D1YilWjx.js"),
	OAuthStatusScreen: () => import("./OAuthStatusScreen-CDLvBr1q-iobDKoYI.js"),
	PasskeySelectSignupOrLogin: () => import("./PasskeySelectSignupOrLogin-BnGFerj3-RX10XZLD.js"),
	PasskeyStatusScreen: () => import("./PasskeyStatusScreen-8TtejsFM-P8vg-uGq.js"),
	PasswordRecoveryScreen: () => import("./PasswordRecoveryScreen-B4yRLo_E-CnLQVLvO.js"),
	RecoveryOAuthScreen: () => import("./RecoveryOAuthStatusScreen-C9OVIM-F-BAtcO3TP.js"),
	RecoverySelectionScreen: () => import("./RecoverySelectionScreen-DXOZFSe1-BUTTaYL8.js"),
	SendTransactionScreen: () => import("./index-cpqBhpT2-Bfb4B3IH.js"),
	SetAutomaticRecoveryScreen: () => import("./SetAutomaticRecoveryScreen-K8bB-7nH-CQgZ_q3d.js"),
	SignRequestScreen: () => import("./SignRequestScreen-CdbiuTup-CnAR4foF.js"),
	StandardSignAndSendTransactionScreen: () => import("./StandardSignAndSendTransactionScreen-C2RFsKd4-DUuzKkjU.js"),
	TelegramAuthScreen: () => import("./TelegramAuthScreen-BrewZTfC-CGl6Nz9X.js"),
	TmmfScreen: () => import("./TmmfScreen-BjI9UWFk-D_NNm2wv.js"),
	TransferFromWalletScreen: () => import("./TransferFromWalletScreen-C4V5RnBR-C1VPlp-C.js"),
	UpdateEmailScreen: () => import("./UpdateEmailScreen-DTBX6qXA-B6EzXB38.js"),
	UpdatePhoneScreen: () => import("./UpdatePhoneScreen-B2R5-Lt0-DIufnVyF.js"),
	UserLimitReachedScreen: () => import("./UserLimitReachedScreen-DomCzh4h-DMQW9Aam.js"),
	WalletInterstitialScreen: () => import("./WalletInterstitialScreen-C_d00U_5-ekPbKihP.js")
});
function Pi(e) {
	_("configureMfa", e);
}
var Fi = (e) => e.mfaEnrollmentUiOpen, Ii = () => d(Fi);
function Li() {
	let { promptMfa: e, init: t, submit: n, cancel: r, clear: i, mfaMethods: a } = (0, J.useContext)(Ie);
	return {
		promptMfa: e,
		init: t,
		submit: n,
		cancel: r,
		clear: i,
		mfaMethods: a
	};
}
var Ri = () => {
	let { closePrivyModal: e } = F(), { onUserCloseViaDialogOrKeybindRef: t } = Pe(), { cancel: n } = Li();
	return { gracefulClosePrivyModal: (0, J.useCallback)((() => {
		let { inProgressMfaFlow: r } = d.getState(), i = Fi(d.getState());
		if (i && r === "txn") return n(), void d.setState({ inProgressMfaFlow: void 0 });
		if (i) jt();
		else {
			if (!t?.current) return e({ shouldCallAuthOnSuccess: !1 });
			t.current();
		}
	}), [
		n,
		e,
		t
	]) };
}, zi = () => {
	let { ready: e } = Ee(), { currentScreen: t } = Pe(), [n, r] = (0, J.useState)(null), [i, a] = (0, J.useState)(!1), o = function(e) {
		let [t, n] = (0, J.useState)(!1), r = (0, J.useRef)(null), i = (0, J.useRef)(null), a = (0, J.useRef)(null);
		return (0, J.useEffect)((() => {
			if (r.current &&= (clearTimeout(r.current), null), i.current &&= (clearTimeout(i.current), null), e) a.current = Date.now(), r.current = setTimeout((() => {
				n(!0);
			}), 150);
			else if (a.current !== null) {
				let e = Date.now() - a.current;
				if (e >= 150) {
					let t = Math.max(0, 400 - (e - 150));
					i.current = setTimeout((() => {
						n(!1), a.current = null;
					}), t);
				} else r.current &&= (clearTimeout(r.current), null), n(!1), a.current = null;
			}
			return () => {
				r.current && clearTimeout(r.current), i.current && clearTimeout(i.current);
			};
		}), [e]), t;
	}(i), s = (0, J.useRef)(null);
	return (0, J.useEffect)((() => {
		if (!t) return s.current = null, r(null), void a(!1);
		s.current !== t && (a(!0), Ni[t]().then(((n) => {
			(!t || e || n.default.isShownBeforeReady) && (s.current = t, r((() => n.default.component)), a(!1));
		})).catch((() => {
			s.current = null, r(null), a(!1);
		})));
	}), [t, e]), {
		component: n,
		isLoading: o
	};
}, Bi = /*#__PURE__*/ (0, J.lazy)((() => import("./MfaEnrollmentFlowScreen-KituPzjU-CyUsJZxA.js").then(((e) => ({ default: e.MfaEnrollmentFlow }))))), Vi = /*#__PURE__*/ (0, J.lazy)((() => import("./MfaVerifyFlowScreen-ClspC37G-Dfqn5Tro.js"))), Hi = /*#__PURE__*/ (0, J.lazy)((() => ((e) => Ni[e]().then(((e) => ({ default: e.default.component }))))("MfaAuthVerifyFlowScreen"))), Ui = () => /*#__PURE__*/ (0, Y.jsx)(Xi, { children: /*#__PURE__*/ (0, Y.jsx)(W, {}) }), Wi = () => {
	let e = Be(), { currentScreen: t } = Pe(), n = d(((e) => e.inProgressMfaFlow)), r = Ii(), i = () => d.setState({ inProgressMfaFlow: void 0 }), { component: a, isLoading: o } = zi();
	return function() {
		let { isModalOpen: e } = Ee(), { headless: t } = Be(), { currentScreen: n } = Pe(), { status: r, execute: i, reset: a, enabled: o } = wi(), [s, c] = (0, J.useState)(!1);
		(0, J.useEffect)((() => {
			!e && o && a();
		}), [
			e,
			o,
			a
		]), (0, J.useEffect)((() => {
			n ? Ni[n]().then(((e) => {
				c(!!e.default.isCaptchaRequired);
			})).catch((() => {
				c(!1);
			})) : c(!1);
		}), [n]), (0, J.useEffect)((() => {
			e && s && !t && r === "ready" && o && i();
		}), [
			e,
			s,
			t,
			r,
			o,
			i
		]);
	}(), !t && r ? /*#__PURE__*/ (0, Y.jsxs)(J.Suspense, { children: [/*#__PURE__*/ (0, Y.jsx)(bt, {
		$if: n === "txn",
		children: /*#__PURE__*/ (0, Y.jsx)(Bi, {
			onClose: jt,
			mfaMethods: e.mfa.methods,
			shouldUnlinkOnUnenrollMfa: e.passkeys.shouldUnlinkOnUnenrollMfa
		})
	}, "enrollment"), n === "txn" && /*#__PURE__*/ (0, Y.jsx)(Vi, { onClose: i }, "transaction-mfa")] }) : t || n !== "txn" ? o ? /*#__PURE__*/ (0, Y.jsx)(Ui, {}) : a ? /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [/*#__PURE__*/ (0, Y.jsx)(bt, {
		$if: !!n || r,
		children: /*#__PURE__*/ (0, Y.jsx)(J.Suspense, { children: /*#__PURE__*/ (0, Y.jsx)(a, {}) })
	}), /*#__PURE__*/ (0, Y.jsxs)(J.Suspense, { children: [
		r && /*#__PURE__*/ (0, Y.jsx)(bt, {
			$if: !!n,
			children: /*#__PURE__*/ (0, Y.jsx)(Bi, {
				onClose: jt,
				mfaMethods: e.mfa.methods,
				shouldUnlinkOnUnenrollMfa: e.passkeys.shouldUnlinkOnUnenrollMfa
			})
		}),
		n === "txn" && /*#__PURE__*/ (0, Y.jsx)(Vi, { onClose: i }),
		n === "auth" && /*#__PURE__*/ (0, Y.jsx)(Hi, {})
	] })] }) : null : /*#__PURE__*/ (0, Y.jsx)(J.Suspense, { children: /*#__PURE__*/ (0, Y.jsx)(Vi, { onClose: i }, "transaction-mfa") });
}, Gi = /* @__PURE__ */ new Set(["TmmfScreen"]), Ki = ({ presentation: e }) => {
	let t = (0, J.useRef)(null);
	/*#__PURE__*/ return (0, Y.jsx)(Yi, {
		style: { height: xt(t) },
		id: "privy-modal-content",
		$sheet: e === "sheet",
		children: /*#__PURE__*/ (0, Y.jsx)("div", {
			ref: t,
			children: /*#__PURE__*/ (0, Y.jsx)(Wi, {})
		})
	});
}, qi = ({ open: e }) => {
	let t = Be(), { currentScreen: n } = Pe(), { gracefulClosePrivyModal: r } = Ri(), i = (0, J.useRef)(n);
	n && (i.current = n);
	let a = ((e) => e && Gi.has(e) ? "sheet" : "dialog")(i.current), o = d(((e) => e.inProgressMfaFlow));
	Pi({
		onMfaRequired: () => {
			t.mfa.noPromptOnMfaRequired || d.setState({ inProgressMfaFlow: "txn" });
		},
		onMfaEnrollmentRequired: () => {
			t.mfa.noPromptOnMfaRequired || d.setState({ mfaEnrollmentUiOpen: !0 });
		}
	});
	let s = Ii();
	return t.render.standalone ? /*#__PURE__*/ (0, Y.jsx)(Kt, { children: /*#__PURE__*/ (0, Y.jsx)(Ji, {
		id: "privy-modal-content",
		children: /*#__PURE__*/ (0, Y.jsx)(Wi, {})
	}) }) : /*#__PURE__*/ (0, Y.jsx)(ai, {
		open: !!(e || o || s),
		id: "privy-dialog",
		"aria-label": "log in or sign up",
		"aria-labelledby": "privy-dialog-title",
		onClick: () => r(),
		presentation: a,
		children: /*#__PURE__*/ (0, Y.jsx)(Kt, { children: /*#__PURE__*/ (0, Y.jsx)(Ki, { presentation: a }) })
	});
}, Ji = yt.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  font-size: 14px;
  line-height: 20px;
  width: 100%;
  background: var(--privy-color-background);
  padding: 0 16px;
`, Yi = yt(Ji)`
  transition: height 150ms ease-out;
  overflow: hidden auto;
  scrollbar-width: none;

  /* Ensure the modal gets pinned to the top if it ever gets too tall */
  max-height: calc(100svh - 32px);

  border-radius: var(--privy-border-radius-lg) var(--privy-border-radius-lg) 0 0;
  box-shadow: var(--privy-shadow-sheet);

  @media (min-width: 441px) {
    box-shadow: var(--privy-shadow-modal);
    border-radius: var(--privy-border-radius-lg);
  }

  /* A sheet covers 70% of the screen at most, and a longer screen scrolls inside it. It keeps the
     drawer's top corners and shadow at every width. */
  ${({ $sheet: e }) => e && vt`
      max-height: 70svh;

      @media (min-width: 441px) {
        box-shadow: var(--privy-shadow-sheet);
        border-radius: var(--privy-border-radius-lg) var(--privy-border-radius-lg) 0 0;
      }
    `}
`, Xi = yt.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  padding: 2rem;
`;
function Zi(e) {
	let t = (0, J.useRef)(null), n = (0, J.useRef)(null);
	return (0, J.useEffect)((() => {
		n.current?.remove(), n.current = function({ botUsername: e, scriptHost: t }) {
			let n = document.createElement("script"), { origin: r } = new URL(t);
			return n.async = !0, n.src = `${r}/js/telegram-login.js`, n.setAttribute("data-telegram-login", e), n.setAttribute("data-request-access", "write"), n.setAttribute("data-lang", "en"), n;
		}(e), t.current?.after(n.current);
	}), [e]), /*#__PURE__*/ (0, Y.jsx)("div", {
		ref: t,
		hidden: !0
	});
}
var Qi = () => {
	let { ready: e, wallets: t } = K();
	return (0, J.useEffect)((() => {
		if (!e) return;
		let n = t.map(((e) => ({
			address: e.address,
			connectorType: e.connectorType,
			walletClientType: e.walletClientType,
			connectedAt: e.connectedAt,
			id: e.meta.id
		})));
		V.put(M, n);
	}), [e, t]), null;
}, $i = [
	"error",
	"invalid_request_arguments",
	"wallet_not_on_device",
	"invalid_recovery_pin",
	"insufficient_funds",
	"missing_or_invalid_mfa",
	"mfa_verification_max_attempts_reached",
	"mfa_timeout",
	"twilio_verification_failed"
], X = class extends Error {
	constructor(e, t) {
		super(t), this.type = e;
	}
};
function ea(e) {
	let t = e.type;
	return typeof t == "string" && $i.includes(t);
}
function ta(e) {
	return ea(e) && e.type === "wallet_not_on_device";
}
function na(e) {
	return ea(e) && (e.type === "invalid_recovery_pin" || e.type === "invalid_request_arguments");
}
function ra(e) {
	return !!ea(e) && e.type === "mfa_timeout";
}
function ia(e) {
	return !!ea(e) && e.type === "missing_or_invalid_mfa";
}
function aa(e) {
	return !!ea(e) && e.type === "mfa_verification_max_attempts_reached";
}
function oa(e) {
	return !(!ea(e) || !e.message.includes("code 429"));
}
function sa(e) {
	return !!function(e) {
		let t = e.type;
		return typeof t == "string" && t === "client_error";
	}(e) && e.message === "MFA canceled";
}
async function Z(e, t, n, r, i, a = !1) {
	let o = a, s = async (s) => o && t && t.length > 0 ? (s === +!a ? i("configureMfa", "onMfaRequired", { mfaMethods: t }) : r.current?.reject(new X("missing_or_invalid_mfa", "MFA verification failed, retry.")), await e(await new Promise(((e, t) => {
		n.current = {
			resolve: e,
			reject: t
		}, setTimeout((() => {
			let e = new X("mfa_timeout", "Timed out waiting for MFA code");
			r.current?.reject(e), t(e);
		}), 3e5);
	})))) : await e(), c = null;
	for (let e = 0; e < 4; e++) try {
		c = await s(e), r.current?.resolve(void 0);
		break;
	} catch (e) {
		if (e.type !== "missing_or_invalid_mfa") throw r.current?.resolve(void 0), e;
		o = !0;
	}
	if (c === null) {
		let e = new X("mfa_verification_max_attempts_reached", "Max MFA verification attempts reached");
		throw r.current?.reject(e), e;
	}
	return c;
}
var ca = 0, la = () => "id-" + ca++;
function ua(e) {
	return e.error !== void 0;
}
var da = new class {
	enqueue(e, t) {
		this.callbacks[e] = t;
	}
	dequeue(e, t) {
		let n = this.callbacks[t];
		if (!n) throw Error(`cannot dequeue ${e} event: no event found for id ${t}`);
		switch (delete this.callbacks[t], e) {
			case "privy:iframe:ready":
			case "privy:user-signer:sign":
			case "privy:wallets:add":
			case "privy:wallets:import":
			case "privy:wallets:import-seed-phrase":
			case "privy:wallets:set-recovery":
			case "privy:wallets:connect":
			case "privy:wallets:recover":
			case "privy:wallets:rpc":
			case "privy:wallet:create":
			case "privy:mfa:verify":
			case "privy:mfa:init-enrollment":
			case "privy:mfa:submit-enrollment":
			case "privy:mfa:unenroll":
			case "privy:mfa:clear":
			case "privy:auth:unlink-passkey":
			case "privy:farcaster:init-signer":
			case "privy:farcaster:sign":
			case "privy:solana-wallet:create":
			case "privy:delegated-actions:consent": return n;
			default: throw Error(`invalid wallet event type ${e}`);
		}
	}
	constructor() {
		this.callbacks = {};
	}
}(), fa = /* @__PURE__ */ new Map(), pa = (e, t) => typeof t == "bigint" ? t.toString() : t;
function Q(e, t, n, r) {
	let i = n.contentWindow;
	if (!i) throw Error("iframe not initialized");
	let a = ((e, t) => `${e}${JSON.stringify(t, pa)}`)(e, t);
	if (e === "privy:wallet:create" || e === "privy:wallets:add" || e === "privy:solana-wallet:create") {
		let e = fa.get(a);
		if (e) return e;
	}
	let o = new Promise(((n, a) => {
		let o = la();
		da.enqueue(o, {
			resolve: n,
			reject: a
		}), i.postMessage({
			id: o,
			event: e,
			data: t
		}, r);
	})).finally((() => {
		fa.delete(a);
	}));
	return fa.set(a, o), o;
}
function ma(e) {
	let t = Me(), n = (0, J.useRef)(null), r = (0, J.useRef)(e.mfaMethods), i = c(), [a, o] = (0, J.useState)(!1);
	return r.current = e.mfaMethods, (0, J.useEffect)((() => {
		if (!a) return;
		let t = n.current;
		if (!t) return;
		function o(t) {
			var n;
			t && t.origin === e.origin && typeof (n = t.data).event == "string" && /^privy:.+/.test(n.event) && function(e) {
				switch (e.event) {
					case "privy:iframe:ready":
						let t = da.dequeue(e.event, e.id);
						return ua(e) ? t.reject(new X(e.error.type, e.error.message)) : t.resolve(e.data);
					case "privy:user-signer:sign":
					case "privy:wallets:add":
					case "privy:wallets:set-recovery":
					case "privy:wallets:connect":
					case "privy:wallets:recover":
					case "privy:wallets:rpc": {
						let t = da.dequeue(e.event, e.id);
						return ua(e) ? t.reject(new X(e.error.type, e.error.message)) : t.resolve(e.data);
					}
					case "privy:wallet:create":
						let n = da.dequeue(e.event, e.id);
						return ua(e) ? n.reject(new X(e.error.type, e.error.message)) : n.resolve(e.data);
					case "privy:wallets:import":
						let r = da.dequeue(e.event, e.id);
						return ua(e) ? r.reject(new X(e.error.type, e.error.message)) : r.resolve(e.data);
					case "privy:wallets:import-seed-phrase":
						let i = da.dequeue(e.event, e.id);
						return ua(e) ? i.reject(new X(e.error.type, e.error.message)) : i.resolve(e.data);
					case "privy:mfa:verify":
						let a = da.dequeue(e.event, e.id);
						return ua(e) ? a.reject(new X(e.error.type, e.error.message)) : a.resolve(e.data);
					case "privy:mfa:init-enrollment":
					case "privy:mfa:submit-enrollment":
					case "privy:mfa:unenroll":
					case "privy:mfa:clear":
					case "privy:auth:unlink-passkey": {
						let t = da.dequeue(e.event, e.id);
						return ua(e) ? t.reject(new X(e.error.type, e.error.message)) : t.resolve(e.data);
					}
					case "privy:solana-wallet:create":
						let o = da.dequeue(e.event, e.id);
						return ua(e) ? o.reject(new X(e.error.type, e.error.message)) : o.resolve(e.data);
					case "privy:farcaster:init-signer":
					case "privy:farcaster:sign":
					case "privy:delegated-actions:consent": {
						let t = da.dequeue(e.event, e.id);
						return ua(e) ? t.reject(new X(e.error.type, e.error.message)) : t.resolve(e.data);
					}
					default: console.warn("Unsupported wallet proxy method:", e);
				}
			}(t.data);
		}
		let s = {
			signWithUserSigner: (n) => Z(((r) => Q("privy:user-signer:sign", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			addWallet: (n) => Z(((r) => Q("privy:wallets:add", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			setRecovery: (n) => Z(((r) => Q("privy:wallets:set-recovery", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			connect: (n) => Z(((r) => Q("privy:wallets:connect", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			recover: (n) => Z(((r) => Q("privy:wallets:recover", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i, !n.recoveryAccessToken && !n.recoveryPassword && !n.recoverySecretOverride),
			rpc: (n) => Z(((r) => Q("privy:wallets:rpc", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			create: (n) => Q("privy:wallet:create", n, t, e.origin),
			importWallet: (n) => Q("privy:wallets:import", n, t, e.origin),
			importSeedPhrase: (n) => Q("privy:wallets:import-seed-phrase", n, t, e.origin),
			createSolana: (n) => Z(((r) => Q("privy:solana-wallet:create", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			createDelegatedAction: (n) => Z(((r) => Q("privy:delegated-actions:consent", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			verifyMfa: (n) => Z(((r) => Q("privy:mfa:verify", {
				...n,
				...r
			}, t, e.origin)), je()?.mfaMethods, e.mfaPromise, e.mfaSubmitPromise, i, !0),
			initEnrollMfa: (n) => Z(((r) => Q("privy:mfa:init-enrollment", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			submitEnrollMfa: (n) => n.method === "passkey" ? Z(((r) => Q("privy:mfa:submit-enrollment", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i) : Fn(Q("privy:mfa:submit-enrollment", n, t, e.origin), 15e3),
			unenrollMfa: (n) => Z(((r) => Q("privy:mfa:unenroll", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			clearMfa: (n) => Fn(Q("privy:mfa:clear", n, t, e.origin), 15e3).catch(((e) => {
				throw e instanceof Error && e.message.includes("Timed out") ? new X("mfa_timeout", "MFA operation timed out") : e;
			})),
			unlinkPasskeyAccount: (n) => Z(((r) => Q("privy:auth:unlink-passkey", {
				...n,
				...r
			}, t, e.origin)), r.current, e.mfaPromise, e.mfaSubmitPromise, i),
			initFarcasterSigner: (n) => Q("privy:farcaster:init-signer", n, t, e.origin),
			signFarcasterMessage: (n) => Q("privy:farcaster:sign", n, t, e.origin)
		};
		window.addEventListener("message", o);
		let c = new AbortController();
		return H((() => Q("privy:iframe:ready", {}, t, e.origin)), { abortSignal: c.signal }).then((() => e.onLoad(s)), ((...t) => {
			console.warn("Privy iframe failed to load: ", ...t), e.onLoadFailed();
		})), () => {
			window.removeEventListener("message", o), c.abort();
		};
	}), [a]), t ? /*#__PURE__*/ (0, Y.jsx)("iframe", {
		ref: n,
		width: "0",
		height: "0",
		style: {
			display: "none",
			height: "0px",
			width: "0px"
		},
		onLoad: () => o(!0),
		src: Pn({
			origin: e.origin,
			path: `/apps/${e.appId}/embedded-wallets`,
			query: {
				caid: e.clientAnalyticsId,
				client_id: e.appClientId
			}
		})
	}) : null;
}
var ha = ({ address: e, user: t }) => {
	let n = t.linkedAccounts.find(((t) => t.type === "wallet" && t.walletClientType === "privy" && t.address === e));
	if (!n) throw new L("Address to delegate is not associated with current user.");
	if (!Et(n)) throw new L(`useDelegatedActions is not supported for ${n.chainType} wallets. Use the useSessionSigners hook to provision server side access on behalf of your users.`);
	return {
		address: n.address,
		chainType: n.chainType,
		walletIndex: n.walletIndex ?? 0
	};
}, ga = ({ address: e, user: t }) => {
	let n = t.linkedAccounts.find(((t) => t.type === "wallet" && t.walletClientType === "privy" && t.address === e));
	if (!n) throw new L("Address to delegate is not associated with current user.");
	let r = n.imported ? n : Je(t);
	if (!r) throw new L("Unable to determine root address for delegated address.");
	if (!Et(r)) throw new L(`useDelegatedActions is not supported for ${r.chainType} wallets. Use the useSessionSigners hook to provision server side access on behalf of your users.`);
	return {
		address: r.address,
		chainType: r.chainType,
		imported: r.imported
	};
}, _a = (e) => e.linkedAccounts.filter(((e) => e.type === "wallet" && e.walletClientType === "privy" && e.delegated)), va = "popup-privy-oauth", ya = "PRIVY_OAUTH_USE_BROADCAST_CHANNEL";
function ba({ isCreatingWallet: e, skipSplashScreen: t }) {
	return e ? "EmbeddedWalletPasswordCreateScreen" : t ? "EmbeddedWalletPasswordUpdateScreen" : "EmbeddedWalletPasswordUpdateSplashScreen";
}
function xa({ walletAction: e, availableRecoveryMethods: t, legacySetWalletPasswordFlow: n, isResettingPassword: r, showAutomaticRecovery: i }) {
	return i ? "SetAutomaticRecoveryScreen" : n || t.length === 1 ? ba({
		isCreatingWallet: e === "create",
		skipSplashScreen: r
	}) : "RecoverySelectionScreen";
}
function Sa(e) {
	switch (e) {
		case "user-passcode": return "PasswordRecoveryScreen";
		case "google-drive":
		case "icloud": return "RecoveryOAuthScreen";
		default: throw Error("Recovery method not supported");
	}
}
var Ca = ["warpcast.com", "farcaster.xyz"], wa = ["farcaster", "fid"];
async function Ta() {
	if (globalThis.window !== void 0 && function() {
		if (globalThis.window === void 0) return !1;
		try {
			if (globalThis.document === void 0) return !1;
			let e = globalThis.window, t = globalThis.document, n = !1;
			if (t.referrer) {
				let e = t.referrer.toLowerCase();
				n = Ca.some(((t) => e.includes(t)));
			}
			let r = !!e.farcaster, i = new URLSearchParams(e.location.search), a = wa.some(((e) => i.has(e)));
			return n || r || a;
		} catch {
			return !1;
		}
	}()) try {
		await import("./react-auth-De57pdd9.js"), console.debug("[Privy] Farcaster Solana wallet registered");
	} catch (e) {
		console.debug("[Privy] Farcaster Solana wallet not available (package may not be installed)"), function() {
			try {
				return t !== void 0 && !1;
			} catch {
				return !1;
			}
		}() && e && console.debug("[Privy] Farcaster Solana init error:", e);
	}
}
function Ea(e, t) {
	if (e.onComplete) switch (t) {
		case "external":
			e.fundingResult ? e.onComplete({
				...e.fundingResult,
				fundingMethod: t
			}) : e.onComplete({
				status: "cancelled",
				address: e.address,
				fundingMethod: t,
				amount: e.amount
			});
			break;
		case null:
			e.onComplete({
				status: "cancelled",
				address: e.address,
				fundingMethod: void 0,
				amount: e.amount
			});
			break;
		default: e.onComplete({
			status: "completed",
			address: e.address,
			fundingMethod: t,
			amount: e.amount
		});
	}
}
function Da(e, t, n, r, i, a, o) {
	return {
		...e,
		funding: e?.funding ? {
			...e.funding,
			fundingResult: {
				status: t,
				address: e.funding.address,
				fundingMethod: void 0,
				transactionHash: n,
				amount: e.funding.amount,
				assetType: i ? a?.symbol || "ETH" : o.nativeCurrency.symbol || "ETH",
				metadata: { walletClientType: r }
			}
		} : void 0,
		solanaFundingData: e?.solanaFundingData,
		sendTransaction: e?.sendTransaction
	};
}
var Oa = /* @__PURE__ */ new Map([
	["FundingMethodSelectionScreen", null],
	["TransferFromWalletScreen", "external"],
	["FundingAmountEditScreen", "external"],
	["ConnectOnlyLandingScreen", "external"],
	["ConnectOnlyStatusScreen", "external"],
	["AwaitingExternalEthereumTransferScreen", "external"],
	["AwaitingEvmToSolBridgingScreen", "external"],
	["AwaitingSolToEvmBridgingScreen", "external"],
	["ManualTransferScreen", "manual"],
	["MoonpayStatusScreen", "moonpay"],
	["CoinbaseOnrampStatusScreen", "coinbase-onramp"]
]);
function ka(e) {
	let t = e.toLowerCase();
	return !!window?.webkit?.messageHandlers?.ReactNativeWebView || !!window?.ReactNativeWebView || [
		"fbav",
		"fban",
		"instagram",
		"snapchat",
		"linkedinapp"
	].some(((e) => t.includes(e)));
}
async function Aa({ rpc: e, address: t }) {
	return (await e.getBalance(t, { commitment: "confirmed" }).send()).value ?? 0n;
}
function ja() {
	return function() {
		if (typeof window < "u") return window.Telegram;
	}()?.WebApp?.initData || void 0;
}
var Ma = {
	apple_oauth: "apple",
	custom_auth: "custom",
	discord_oauth: "discord",
	email: "email",
	farcaster: "farcaster",
	github_oauth: "github",
	google_oauth: "google",
	instagram_oauth: "instagram",
	linkedin_oauth: "linkedin",
	passkey: "passkey",
	phone: "sms",
	spotify_oauth: "spotify",
	telegram: "telegram",
	tiktok_oauth: "tiktok",
	line_oauth: "line",
	twitch_oauth: "twitch",
	twitter_oauth: "twitter",
	wallet: "siwe",
	smart_wallet: "siwe",
	cross_app: "privy:"
}, Na = (e) => {
	if (Ge(e)) return {
		displayName: e.replace("custom:", ""),
		loginMethod: "custom"
	};
	let t = Ma[e];
	return e === "wallet" || e === "phone" ? {
		displayName: e,
		loginMethod: t
	} : {
		displayName: t,
		loginMethod: t
	};
}, Pa = () => {
	let e = Be(), { user: t } = Ee(), { client: n, refreshSessionAndUser: r, walletProxy: i } = F();
	return { migrate: (0, J.useCallback)((async () => {
		if (e.embeddedWallets.mode === "legacy-embedded-wallets-only") return {
			success: !0,
			migrated: !1
		};
		if (!t) throw new L("User must be authenticated before migrating wallets", z.MUST_BE_AUTHENTICATED);
		if (!i) throw new L("Cannot connect to wallet proxy");
		let a = await n.getAccessToken();
		if (!a) throw new L("User must be authenticated before migrating wallets", z.MUST_BE_AUTHENTICATED);
		let o = t.linkedAccounts.filter(((e) => e.type === "wallet" && e.walletClientType === "privy" && Et(e) && !Oe(e)));
		if (o.length === 0) return {
			success: !0,
			migrated: !1
		};
		let s = o.filter(((e) => e.imported)), c = o.filter(((e) => !e.imported));
		if (c.length > 0) {
			let e = c.find(((e) => e.chainType === "ethereum" && e.walletIndex === 0)) ?? c.find(((e) => e.chainType === "solana" && e.walletIndex === 0)) ?? null;
			if (!e) throw new L("Primary wallet not found");
			let { entropyId: t, entropyIdVerifier: n } = Rn(e);
			try {
				await i.connect({
					accessToken: a,
					entropyId: t,
					entropyIdVerifier: n
				});
			} catch (r) {
				if (!ta(r) || e.recoveryMethod !== "privy") throw r;
				await i.recover({
					accessToken: a,
					entropyId: t,
					entropyIdVerifier: n
				});
			}
			await i.createDelegatedAction({
				accessToken: a,
				rootWallet: {
					address: e.address,
					chainType: e.chainType,
					imported: !1
				},
				delegatedWallets: c.map(((e) => ({
					address: e.address,
					chainType: e.chainType,
					walletIndex: e.walletIndex ?? 0
				})))
			});
		}
		for (let e of s) {
			let { entropyId: t, entropyIdVerifier: n } = Rn(e);
			try {
				await i.connect({
					accessToken: a,
					entropyId: t,
					entropyIdVerifier: n
				});
			} catch (r) {
				if (!ta(r) || e.recoveryMethod !== "privy") throw r;
				await i.recover({
					accessToken: a,
					entropyId: t,
					entropyIdVerifier: n
				});
			}
			await i.createDelegatedAction({
				accessToken: a,
				rootWallet: {
					address: e.address,
					chainType: e.chainType,
					imported: !0
				},
				delegatedWallets: [{
					address: e.address,
					chainType: e.chainType,
					walletIndex: e.walletIndex ?? 0
				}]
			});
		}
		return await r(), {
			success: !0,
			migrated: !0
		};
	}), [
		e.embeddedWallets.mode,
		t,
		i,
		n,
		r
	]) };
}, Fa = ({ disabled: e }) => {
	let { migrate: t } = Pa(), { user: n } = Ee(), { walletProxy: r } = F(), i = (0, J.useRef)(!1), a = (0, J.useRef)(0);
	return (0, J.useEffect)((() => {
		e || a.current > 2 || i.current || !n || !r || (i.current = !0, a.current++, t().catch(((e) => {
			console.debug("Unable to migrate wallets: ", e);
		})).finally((() => {
			i.current = !1;
		})));
	}), [
		n,
		r,
		e,
		t
	]), null;
}, Ia = (e, t, n) => {
	let r = La(e);
	return !r.some(((e) => e.walletClientType === "privy")) && !1 !== n && (t === "all-users" || t === "users-without-wallets" && !r.length);
}, La = (e) => e.linkedAccounts.filter(((e) => e.type === "wallet" && e.chainType === "ethereum")), Ra = (e, t, n) => {
	let r = za(e);
	return !r.some(((e) => e.walletClientType === "privy")) && !1 !== n && (t === "all-users" || t === "users-without-wallets" && !r.length);
}, za = (e) => e.linkedAccounts.filter(((e) => e.type === "wallet" && e.chainType === "solana")), Ba = Symbol("wallet-creation-on-login-plugin"), Va = () => {
	let { walletProxy: e, recoverEmbeddedWallet: t, setUser: n, refreshSessionAndUser: r, privy: i, client: a } = F(), o = Be();
	return { create: async ({ walletIndex: s, chainType: c, latestUser: l, recoveryMethod: u, recoveryPassword: d, recoveryAccessToken: f, idempotencyKey: p, proxy: m }) => {
		let h = l;
		h ||= await r();
		let ee = await a.getAccessToken(), g = m ?? e;
		if (!h || !ee || !g) throw Error("User must be authenticated before creating a Privy wallet");
		return await Ot({
			appConfig: o,
			user: h,
			refreshSessionAndUser: r,
			privy: i,
			accessToken: ee,
			proxy: g,
			recoverEmbeddedWallet: t,
			setUser: n,
			walletIndex: s,
			chainType: c,
			recoveryMethod: u,
			recoveryPassword: d,
			recoveryAccessToken: f,
			idempotencyKey: p
		});
	} };
};
function Ha({ subscribe: e, getExternalJwt: t, enabled: n = !0, onAuthenticated: r, onUnauthenticated: i, onError: a }) {
	let { client: o, setAuthenticated: s, setUser: c, setIsNewUser: l } = F(), { logout: u, authenticated: d, ready: f } = G(), p = j(), { create: m } = Va(), h = Be();
	if (!o) throw new L("`useSyncJwtBasedAuthState` must be used within a `PrivyProvider`");
	let [ee, g] = (0, J.useState)({ status: "initial" }), _ = (0, J.useRef)(void 0), v = (0, J.useRef)(!1), y = (0, J.useRef)(t);
	(0, J.useEffect)((() => {
		y.current = t;
	}), [t]);
	let te = (0, J.useRef)(r);
	(0, J.useEffect)((() => {
		te.current = r;
	}), [r]);
	let b = (0, J.useRef)(i);
	(0, J.useEffect)((() => {
		b.current = i;
	}), [i]);
	let x = (0, J.useRef)(a);
	(0, J.useEffect)((() => {
		x.current = a;
	}), [a]);
	let ne = (0, J.useRef)(m);
	(0, J.useEffect)((() => {
		ne.current = m;
	}), [m]);
	let S = (0, J.useRef)(h.embeddedWallets.ethereum.createOnLogin);
	(0, J.useEffect)((() => {
		S.current = h.embeddedWallets.ethereum.createOnLogin;
	}), [h.embeddedWallets.ethereum.createOnLogin]);
	let C = (0, J.useRef)(h.embeddedWallets.solana.createOnLogin);
	(0, J.useEffect)((() => {
		C.current = h.embeddedWallets.solana.createOnLogin;
	}), [h.embeddedWallets.solana.createOnLogin]);
	let re = (0, J.useRef)(c);
	(0, J.useEffect)((() => {
		re.current = c;
	}), [c]);
	let w = (0, J.useRef)(l);
	(0, J.useEffect)((() => {
		w.current = l;
	}), [l]);
	let T = (0, J.useRef)(s);
	return (0, J.useEffect)((() => {
		T.current = s;
	}), [s]), (0, J.useEffect)((() => {
		if (!n || !f) return;
		let t = async () => {
			if (!v.current) {
				v.current = !0;
				try {
					g({ status: "loading" });
					let e = await y.current();
					if (_.current !== void 0 && _.current === e) return void g({ status: "done" });
					if (!e) return d && (await u(), b.current?.()), _.current = e, void g({ status: "done" });
					o.startAuthFlow(new he(e));
					let { user: t, isNewUser: n = !1 } = await o.authenticate();
					if (!t) throw new L("Failed to sync with custom auth provider");
					te.current?.({
						user: t,
						isNewUser: n
					}), re.current(t), w.current(n), T.current(!0);
					let r = p(Ba)?.shouldCreateWallet({ user: t }), i = Ia(t, S.current, r), a = Ra(t, C.current, r);
					if (i && a) {
						let e = await ne.current({
							chainType: "ethereum",
							walletIndex: 0,
							latestUser: t
						});
						await ne.current({
							chainType: "solana",
							walletIndex: 0,
							latestUser: e.user
						});
					} else a ? await ne.current({
						chainType: "solana",
						walletIndex: 0,
						latestUser: t
					}) : i && await ne.current({
						chainType: "ethereum",
						walletIndex: 0,
						latestUser: t
					});
					_.current = e, g({ status: "done" });
				} catch (e) {
					if (console.warn(e), await u().catch((() => {})), b.current?.(), e instanceof B && e.privyErrorCode === z.LINKED_TO_ANOTHER_USER) return g({ status: "initial" }), void setTimeout((() => {
						t();
					}), 0);
					x.current?.(e), g({
						status: "error",
						error: e
					});
				} finally {
					v.current = !1;
				}
			}
		};
		return t(), e(t);
	}), [
		e,
		o,
		d,
		u,
		n,
		f,
		p
	]), n ? { state: ee } : { state: { status: "not-enabled" } };
}
var Ua = Re((() => ({ jwtAuthFlowState: { status: "not-enabled" } })));
function Wa({ customAuth: e }) {
	let { jwtAuthFlowState: t } = function({ customAuth: e }) {
		let t = c(), n = (0, J.useRef)(void 0), r = (0, J.useCallback)(((e) => (n.current = e, () => {
			n.current = void 0;
		})), []), i = e?.getCustomAccessToken ?? (() => Promise.resolve(void 0)), { state: a } = Ha({
			enabled: !0 === e?.enabled,
			subscribe: r,
			getExternalJwt: i,
			onAuthenticated: ({ user: e, isNewUser: n }) => {
				t("login", "onComplete", {
					user: e,
					isNewUser: n,
					wasAlreadyAuthenticated: !1,
					loginMethod: "custom",
					loginAccount: null
				}), t("customAuth", "onAuthenticated", { user: e });
			},
			onUnauthenticated: () => {
				t("customAuth", "onUnauthenticated");
			},
			onError: (e) => {
				t("login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR);
			}
		});
		return (0, J.useEffect)((() => {
			(async () => {
				e && !e.isLoading && n.current?.();
			})();
		}), [
			e?.enabled,
			e?.getCustomAccessToken,
			e?.isLoading
		]), { jwtAuthFlowState: a };
	}({ customAuth: e });
	return (0, J.useEffect)((() => {
		Ua.setState({ jwtAuthFlowState: t });
	}), [t]), null;
}
var Ga = [
	"eth_sign",
	"eth_populateTransactionRequest",
	"eth_signTransaction",
	"personal_sign",
	"eth_signTypedData_v4",
	"csw_signUserOperation",
	"secp256k1_sign"
], $ = class extends Error {
	constructor(e, t, n) {
		super(e), this.code = t, this.data = n;
	}
}, Ka = class extends h {
	async handleSendTransaction(e) {
		if (!e.params || !Array.isArray(e.params)) throw new $(`Invalid params for ${e.method}`, 4200);
		let t = e.params[0];
		if (u(t)) throw new $("Tempo (type 118) transactions are not supported via the EIP-1193 provider. Use useSendTransaction from @privy-io/react-auth/tempo instead.", 4200);
		if (!await O() || !this.address) throw new $("Disconnected", 4900);
		let n = {
			...t,
			chainId: t.chainId ?? st(this.chainId)
		}, { hash: r } = await this.handlers.sendTransaction(n, { address: this.address });
		return r;
	}
	async handleSignTransaction(e) {
		if (!e.params || !Array.isArray(e.params)) throw new $(`Invalid params for ${e.method}`, 4200);
		let t = e.params[0];
		if (di(t)) return this.handleSignTempoTransaction(t);
		if (!await O() || !this.address) throw new $("Disconnected", 4900);
		let n = {
			...t,
			chainId: t.chainId ?? st(this.chainId)
		}, { signature: r } = await this.handlers.signTransaction(n, { address: this.address });
		return r;
	}
	async handleSignTempoTransaction(e) {
		let t, n = await O();
		if (!n || !this.address) throw new $("Disconnected", 4900);
		let r = this.walletAccount;
		if (!r || !Oe(r)) throw new $("Tempo (type 118) transactions are only supported on Unified embedded wallets", 4200);
		let i = this.privyClient;
		if (!i) throw new $("Disconnected", 4900);
		try {
			t = a(fi(e));
		} catch (e) {
			throw new $(e instanceof Error ? e.message : "Invalid Tempo transaction", 4200);
		}
		let o = await this.walletRpc(i, (async ({ message: e }) => this.walletProxy.signWithUserSigner({
			accessToken: n,
			message: e
		})), {
			chain_type: "ethereum",
			method: "eth_signTransaction",
			wallet_id: r.id,
			params: { transaction: t }
		});
		if (o.method !== "eth_signTransaction" || !("signed_transaction" in o.data)) throw new $("Unable to sign transaction", 4200);
		return o.data.signed_transaction;
	}
	handleSwitchEthereumChain(e) {
		let t;
		if (!e.params || !Array.isArray(e.params)) throw new $(`Invalid params for ${e.method}`, 4200);
		if (typeof e.params[0] == "string") t = e.params[0];
		else {
			if (!("chainId" in e.params[0]) || typeof e.params[0].chainId != "string") throw new $(`Invalid params for ${e.method}`, 4200);
			t = e.params[0].chainId;
		}
		this.chainId = Number(t), this.updatePublicClient(), this.emit("chainChanged", t);
	}
	updatePublicClient() {
		let e = this.chainId, t = () => Hn(e, this.chains, this.rpcConfig, { appId: this.appId });
		if (!Un(e) || Ln()) return this.publicClient = t(), void (this.publicClientReady = void 0);
		let n = Vn().then((() => {
			this.chainId === e && (this.publicClient = t());
		}));
		this.publicClientReady = n, n.catch((() => {}));
	}
	async handlePersonalSign(e) {
		if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for personal_sign");
		let t = e.params[0], n = e.params[1], { signature: r } = await this.handlers.signMessage({ message: t }, { address: n });
		return r;
	}
	async handleSignedTypedData(e) {
		if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for eth_signTypedData_v4");
		let t = e.params[0], n = typeof e.params[1] == "string" ? JSON.parse(e.params[1]) : e.params[1], r = e.params[2], { signature: i } = await this.handlers.signTypedData(ut(n), {
			address: t,
			signatureOptions: r?.signatureOptions,
			caip2: r?.caip2
		});
		return i;
	}
	async handleEstimateGas(e) {
		if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for eth_estimateGas");
		if (delete e.params[0].gasPrice, delete e.params[0].maxFeePerGas, delete e.params[0].maxPriorityFeePerGas, u(e.params[0])) throw new $("Tempo (type 118) transactions are not supported via the EIP-1193 provider. Use useSendTransaction from @privy-io/react-auth/tempo instead.", 4200);
		let t = {
			...e.params[0],
			chainId: st(this.chainId)
		};
		return await this.publicClient.estimateGas({
			account: t.from ?? this.address,
			...p(t)
		});
	}
	async request(e) {
		for (console.debug("Embedded1193Provider.request() called with args", e); this.publicClientReady;) {
			let e = this.publicClientReady;
			await e, this.publicClientReady === e && (this.publicClientReady = void 0);
		}
		switch (e.method) {
			case "eth_accounts":
			case "eth_requestAccounts": return this.address ? [this.address] : [];
			case "eth_chainId": return st(this.chainId);
			case "eth_estimateGas": return this.handleEstimateGas(e);
			case "eth_sendTransaction": return this.handleSendTransaction(e);
			case "eth_signTransaction": return this.handleSignTransaction(e);
			case "wallet_switchEthereumChain": return this.handleSwitchEthereumChain(e);
			case "personal_sign": return this.handlePersonalSign(e);
			case "eth_signTypedData_v4": return this.handleSignedTypedData(e);
		}
		if (!((e) => Ga.includes(e))(e.method)) return this.publicClient.request({
			method: e.method,
			params: e.params
		});
		{
			let t = await O();
			if (await this.handlers.recoverEmbeddedWallet({ address: this.address }), !t || !this.address) throw new $("Disconnected", 4900);
			try {
				let n = {
					method: e.method,
					params: e.params
				}, r = this.walletAccount;
				return r && Oe(r) ? this.handleWalletApiRequest(n, r, t) : (await this.walletProxy.rpc({
					accessToken: t,
					entropyId: this.entropyId,
					entropyIdVerifier: this.entropyIdVerifier,
					chainType: "ethereum",
					hdWalletIndex: this.walletIndex,
					request: n
				})).response.data;
			} catch (e) {
				throw console.error(e), new $("Disconnected", 4900);
			}
		}
	}
	async handleWalletApiRequest(e, t, n) {
		let r = this.privyClient;
		if (!r) throw new $("Disconnected", 4900);
		if (e.method === "secp256k1_sign") {
			let i = await this.walletRpc(r, (async ({ message: e }) => this.walletProxy.signWithUserSigner({
				accessToken: n,
				message: e
			})), {
				chain_type: "ethereum",
				method: "secp256k1_sign",
				wallet_id: t.id,
				params: { hash: e.params[0] }
			});
			if (i.method !== "secp256k1_sign") throw new $(`Invalid params for ${e.method}`, 4200);
			return i.data.signature;
		}
		throw new $(`Method not supported: ${e.method}`, 4200);
	}
	constructor({ walletProxy: e, address: t, entropyId: n, entropyIdVerifier: r, rpcConfig: i, chains: a, appId: o, chainId: s = 1, walletIndex: c, privyClient: l, walletAccount: u, walletRpc: d = v, handlers: f }) {
		super(), this.walletProxy = e, this.address = t, this.entropyId = n, this.entropyIdVerifier = r, this.chainId = s, this.rpcConfig = i, this.chains = a, this.rpcTimeoutDuration = re(i, "privy"), this.appId = o, this.updatePublicClient(), this.walletIndex = c, this.privyClient = l, this.walletAccount = u, this.walletRpc = d, this.handlers = f;
	}
}, qa = ({ ...e } = {}) => /*#__PURE__*/ (0, Y.jsx)("svg", {
	width: "15",
	height: "15",
	viewBox: "0 0 15 15",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e,
	children: /*#__PURE__*/ (0, Y.jsx)("path", {
		fillRule: "evenodd",
		clipRule: "evenodd",
		d: "M2.37126 11.0323C2.37126 12.696 3.90598 13.4421 5.40654 13.4468C8.91753 13.4468 12.8021 11.2897 12.7819 7.67984C12.7673 5.07728 10.3748 2.86167 7.54357 2.88296C4.8495 2.88296 2.21821 4.6411 2.21803 7.03628C2.21803 7.67951 2.58722 8.30178 3.55231 8.37184C2.74763 9.16826 2.37126 10.1225 2.37126 11.0323ZM7.55283 8.68012C8.11562 8.68012 8.57186 8.13217 8.57186 7.45624C8.57186 6.78032 8.11562 6.23237 7.55283 6.23237C6.99003 6.23237 6.53379 6.78032 6.53379 7.45624C6.53379 8.13217 6.99003 8.68012 7.55283 8.68012ZM10.4747 8.68012C11.0375 8.68012 11.4937 8.13217 11.4937 7.45625C11.4937 6.78032 11.0375 6.23237 10.4747 6.23237C9.91186 6.23237 9.45562 6.78032 9.45562 7.45625C9.45562 8.13217 9.91186 8.68012 10.4747 8.68012Z",
		fill: e.color || "var(--privy-color-foreground-3)"
	})
}), Ja = [], Ya = {}, Xa = () => {
	let e = Be(), { user: t } = Ee(), { walletProxy: n, privy: r } = F(), { fundWallet: i } = Ct(), a = A(), o = (() => {
		let e = kt(), t = At(), n = C(), r = T(), { recoverEmbeddedWallet: i } = F(), a = f({
			signMessage: e,
			signTypedData: t,
			signTransaction: n,
			sendTransaction: r,
			recoverEmbeddedWallet: i
		});
		return (0, J.useMemo)((() => ({
			signMessage: (...e) => a.current.signMessage(...e),
			signTypedData: (...e) => a.current.signTypedData(...e),
			signTransaction: (...e) => a.current.signTransaction(...e),
			sendTransaction: (...e) => a.current.sendTransaction(...e),
			recoverEmbeddedWallet: (...e) => a.current.recoverEmbeddedWallet(...e)
		})), []);
	})(), [s, c] = (0, J.useState)(Ya), l = (0, J.useRef)(i);
	(0, J.useEffect)((() => {
		l.current = i;
	}), [i]);
	let u = (0, J.useMemo)((() => t && n ? t.linkedAccounts.filter(((e) => e.type === "wallet" && e.chainType === "ethereum" && e.walletIndex !== null && !1 !== e.userCanSign && e.walletClientType === "privy")) : Ja), [t, n]);
	(0, J.useEffect)((() => {
		if (u.length < 1) return void zn.setState({ ethereumEmbedded: [] });
		let i = x(), d = u.map(((u) => {
			let d = s[u.address] ?? e.defaultChain.id, f = () => {
				if (!t || !n) throw new L("User not ready");
				let { entropyId: i, entropyIdVerifier: s } = Bn(t, u);
				return new Ka({
					walletProxy: n,
					address: u.address,
					entropyId: i,
					entropyIdVerifier: s,
					rpcConfig: e.rpcConfig,
					chains: e.chains,
					appId: e.id,
					chainId: d,
					walletIndex: u.walletIndex,
					privyClient: r,
					walletAccount: u,
					walletRpc: a,
					handlers: o
				});
			}, p = i.find(((e) => e.address === u.address && e.connectorType === u.connectorType && e.walletClientType === u.walletClientType))?.connectedAt ?? u.firstVerifiedAt?.getTime() ?? Date.now();
			return {
				fund: async (e) => {
					await l.current({
						address: u.address,
						options: e
					});
				},
				type: "ethereum",
				chainId: `eip155:${d}`,
				switchChain: async (e) => {
					c(((t) => ({
						...t,
						[u.address]: Number(e)
					})));
				},
				getEthereumProvider: async () => f(),
				sign: async (e) => await f().request({
					method: "personal_sign",
					params: [Kn(e), u.address]
				}),
				address: u.address,
				connectedAt: p,
				walletClientType: "privy",
				connectorType: u.imported ? "embedded_imported" : "embedded",
				imported: u.imported,
				meta: {
					name: "Privy Wallet",
					icon: qa,
					id: "io.privy.wallet"
				},
				isConnected: async () => !0,
				disconnect: () => {},
				linked: !0,
				loginOrLink: async () => {
					throw new L("Cannot link or login with embedded wallet");
				},
				unlink: async () => {
					throw new L("Cannot unlink with embedded wallet");
				},
				walletIndex: u.walletIndex
			};
		}));
		zn.setState(((e) => e.ethereumEmbedded.length === d.length && e.ethereumEmbedded.every(((e, t) => {
			let n = d[t];
			return e.address === n.address && e.chainId === n.chainId && e.connectorType === n.connectorType && e.connectedAt === n.connectedAt;
		})) ? {} : { ethereumEmbedded: d }));
	}), [
		u,
		e.chains,
		e.defaultChain.id,
		e.id,
		e.rpcConfig,
		s,
		o,
		r,
		t,
		n,
		a
	]);
}, Za = () => (Xa(), null), Qa = (e) => {
	let t = e.client, n = e.privy, r = Be();
	lt(ot(r?.appearance.walletList ?? []));
	let [i, a] = (0, J.useState)(!1), o = d(((e) => e.inProgressMfaFlow)), s = Ii(), [c, u] = (0, J.useState)(!1), f = ze(((e) => e.user)), [p, h] = (0, J.useState)(void 0), [_, v] = (0, J.useState)(!1), [y, x] = (0, J.useState)(null), [ne, C] = (0, J.useState)(!1), [re, w] = (0, J.useState)({
		status: "disconnected",
		connectedWallet: null,
		connectError: null,
		connector: null,
		connectRetry: N
	}), [T, E] = (0, J.useState)({ status: "initial" }), [ie, D] = (0, J.useState)({ status: "initial" }), [oe, se] = (0, J.useState)({ status: "initial" }), [ce, k] = (0, J.useState)({ status: "initial" }), [ue, fe] = (0, J.useState)({ status: "initial" }), [me, he] = (0, J.useState)({ status: "initial" }), [A, _e] = (0, J.useState)(null), ve = Me(), { initializationError: xe, setInitializationError: Se } = Le(), [j, M] = (0, J.useState)({}), [Ee, je] = (0, J.useState)(null), Pe = (0, J.useRef)(null), Fe = (0, J.useRef)(null), Re = (0, J.useRef)(null), P = (0, J.useRef)(m), F = ze(((e) => e.authenticated)), R = (0, J.useCallback)(((e) => {
		Ke(e), !e && y && Ni[y]().then(((e) => {
			e.default.isUnauthenticatedScreem && x(null);
		}));
	}), [y]);
	t.onStoreCustomerAccessToken = (e) => {
		e && l(P, "accessToken", "onAccessTokenGranted", { accessToken: e });
	}, t.onDeleteCustomerAccessToken = () => {
		I(null), R(!1), l(P, "accessToken", "onAccessTokenRemoved");
	};
	let B = (0, J.useRef)(null), H = (0, J.useRef)(null), st = (0, J.useRef)(!1), U = (e) => {
		x(e), setTimeout((() => {
			a(!!e);
		}), 15);
	};
	(0, J.useEffect)((() => {
		A && Pe.current?.(A);
	}), [A]), (0, J.useEffect)((() => {
		if (r.externalWallets.solana.connectors) return r.externalWallets.solana.connectors.onMount(), () => r.externalWallets.solana.connectors?.onUnmount();
	}), [r.externalWallets.solana.connectors]), (0, J.useEffect)((() => {
		Ta();
	}), []), (0, J.useEffect)((() => {
		!c && ve && async function() {
			let e = ut(), n = dt(), i = Jn();
			t.initializeConnectorManager({
				walletConnectCloudProjectId: r.walletConnectCloudProjectId,
				rpcConfig: r.rpcConfig,
				chains: r.chains,
				defaultChain: r.defaultChain,
				store: i,
				walletList: r.appearance.walletList,
				shouldEnforceDefaultChainOnConnect: r.shouldEnforceDefaultChainOnConnect,
				externalWalletConfig: r.externalWallets,
				appName: r.name ?? "Privy",
				walletChainType: r.appearance.walletChainType,
				setBaseAccountSdk: h,
				connectorsDebugLogs: r.connectorsDebugLogs
			}), t.connectors && function(e, t) {
				let n, r = !1, i = () => {
					r || (r = !0, n && clearTimeout(n), t());
				}, a = () => {
					n = setTimeout((() => {
						console.debug({
							message: "Unable to initialize all expected connectors before timeout",
							initialized: e.walletConnectors.filter(((e) => e.initialized)).length,
							expected: e.walletConnectors.length
						}), i();
					}), 1500);
				};
				e.on("connectorInitialized", () => {
					if (r) return;
					n && clearTimeout(n);
					let t = e.walletConnectors.length, o = e.walletConnectors.reduce(((e, t) => e + +!!t.initialized), 0);
					t === 0 || o === t ? i() : a();
				}), a();
			}(t.connectors, (() => Gn(!0))), t.connectors?.initialize().then((() => {
				yt();
			}));
			let a = await t.getAuthenticatedUser();
			if (Ne(!0), n && a) {
				let e, n = t.authFlow;
				if (n.meta.telegramWebAppData?.user) try {
					e = String(JSON.parse(n.meta.telegramWebAppData.user).id);
				} catch {}
				let r = a.telegram?.telegramUserId;
				e && r !== e && (await t.logout(), t.startAuthFlow(n), a = null);
			}
			let o = !!a;
			r.legal.requireUsersAcceptTerms && a && !a.hasAcceptedTerms ? (await t.logout(), K.setReadyToTrue(!0), l(P, "logout", "onSuccess")) : (r.customAuth?.enabled || (R(!!a), a && l(P, "login", "onComplete", {
				user: a,
				isNewUser: !1,
				wasAlreadyAuthenticated: !0,
				loginMethod: null,
				loginAccount: null
			}), I(a)), e ? H.current = o ? "link" : "login" : n && !o || ft(!!a) && !o ? (H.current = "login", B.current = "telegram", M({ telegramAuthModalData: { seamlessAuth: !0 } }), U("TelegramAuthScreen")) : K.setReadyToTrue(!!a));
		}().catch(((e) => {
			let t = e instanceof Error ? e : Error(String(e));
			Se(t), console.warn("Error initializing Privy provider: ", t);
		}));
	}), [
		t,
		Ee,
		c,
		ve,
		Se
	]), (0, J.useEffect)((() => {
		t.connectors?.setWalletList(r.appearance.walletList);
	}), [r.appearance.walletList.join()]);
	let ut = () => {
		let e = gi();
		return e.inProgress && e.popupFlow ? window.opener.location.origin === window.location.origin ? e.authorizationCode === "error" ? void window.opener.postMessage({
			type: "PRIVY_OAUTH_ERROR",
			error: "Something went wrong. Try again."
		}) : void window.opener.postMessage({
			type: "PRIVY_OAUTH_RESPONSE",
			stateCode: e.stateCode,
			authorizationCode: e.authorizationCode
		}) : void window.opener.postMessage({
			type: "PRIVY_OAUTH_ERROR",
			error: "Origins between parent and child windows do not match."
		}) : (e.inProgress && e.provider.startsWith("privy:") && !e.popupFlow && (new BroadcastChannel(va).postMessage({
			type: "PRIVY_OAUTH_RESPONSE",
			stateCode: e.stateCode,
			authorizationCode: e.authorizationCode
		}), window.close()), !!e.inProgress && !!e.withPrivyUi && (t.startAuthFlow(new ae({
			...e,
			customOAuthRedirectUrl: r.customOAuthRedirectUrl
		})), U("OAuthStatusScreen"), !0));
	}, dt = () => {
		if (!r.loginConfig.telegramHasHmacCredentials) return;
		let e = function() {
			let e;
			return (e = function() {
				let e = new URLSearchParams(window.location.search), t = Number(e.get("id") || ""), n = e.get("hash"), r = Number(e.get("auth_date") || ""), i = e.get("first_name");
				if (t && i && r && n) return Object.fromEntries(e.entries());
			}()) ? (ki(), {
				flowType: "login-url",
				authData: e
			}) : (e = function() {
				let e = window.location.hash;
				if (!e || !e.startsWith("#tgWebAppData")) return;
				let t = Oi(e.replace("#tgWebAppData=", "")), { user: n, auth_date: r, hash: i } = t;
				return n && r && i ? t : void 0;
			}()) ? (ki(), {
				flowType: "web-app",
				authData: e
			}) : void 0;
		}();
		if (!e || !r.loginMethods.telegram || !r.loginConfig.telegramAuthConfiguration?.seamlessAuthEnabled) return;
		let n = new Ei();
		return t.startAuthFlow(n), e.flowType === "login-url" && (n.meta.telegramWebAppData = void 0, n.meta.telegramAuthResult = e.authData), e.flowType === "web-app" && (n.meta.telegramAuthResult = void 0, n.meta.telegramWebAppData = e.authData), !0;
	}, ft = (e) => {
		if (!r.loginMethods.telegram || r.loginConfig.telegramHasHmacCredentials || !r.loginConfig.telegramSeamlessAuthEnabled || e) return !1;
		let n = ja();
		if (!n) return !1;
		let i = function(e) {
			try {
				let t = e.split("&").filter(((e) => e.length > 0)).map(((e) => {
					let t = e.indexOf("=");
					return t === -1 ? [decodeURIComponent(e), ""] : [decodeURIComponent(e.slice(0, t)), decodeURIComponent(e.slice(t + 1))];
				})), n = Object.fromEntries(t);
				return n.signature ? n : null;
			} catch {
				return null;
			}
		}(n);
		if (!i) return !1;
		let a = new Ei();
		return t.startAuthFlow(a), a.meta.telegramAuthResult = void 0, a.meta.telegramWebAppData = i, !0;
	}, pt = async (e, n, r, i) => {
		if (e !== "solana_adapter") mt(await t.connectors?.createEthereumWalletConnector({
			connectorType: e,
			walletClientType: n
		}) || null, n, r, i);
		else {
			let e = t.connectors?.findSolanaWalletConnector(n);
			if (!e) return;
			mt(e, n, r, i);
		}
	};
	async function mt(e, t, n, i) {
		if (!e) return w({
			status: "disconnected",
			connectedWallet: null,
			connectError: new Ze("Unable to connect to wallet."),
			connector: null,
			connectRetry: N
		}), i?.(null, n);
		w({
			status: "disconnected",
			connectedWallet: null,
			connectError: null,
			connector: e,
			connectRetry: N
		}), e && ye(e) && t && await e.resetConnection(t), w({
			connector: e,
			status: "connecting",
			connectedWallet: null,
			connectError: null,
			connectRetry: () => mt(e, t, n, i)
		});
		try {
			let t = await e.connect({ showPrompt: !0 });
			return t && it(t) && await St(t, r, (() => {
				w(((t) => ({
					...t,
					connector: e,
					status: "switching_to_supported_chain",
					connectedWallet: null,
					connectError: null,
					connectRetry: N
				})));
			})), w(((e) => ({
				...e,
				status: "connected",
				connectedWallet: t,
				connectError: null,
				connectRetry: N
			}))), t && l(P, "connectWallet", "onSuccess", { wallet: t }), i?.(t, n);
		} catch (e) {
			return e instanceof Qe ? (console.warn(e.cause ? e.cause : e.message), l(P, "connectWallet", "onError", e.privyErrorCode || z.GENERIC_CONNECT_WALLET_ERROR)) : (console.warn(e), l(P, "connectWallet", "onError", z.UNKNOWN_CONNECT_WALLET_ERROR)), w(((t) => ({
				...t,
				status: "disconnected",
				connectedWallet: null,
				connectError: e
			}))), i?.(null, n);
		}
	}
	let _t = async (e, n, r) => {
		if (e === null || !it(e)) return;
		let i = new be(t, e, n, r);
		t.startAuthFlow(i);
	}, vt = async (e, n, i, a = "plain") => {
		let o = b(gt);
		if (a === "transaction" && !o) throw new L("useSolanaLedger plugin hook must be mounted");
		if (e === null || !nt(e)) return;
		let s = new bi(e, t, r.externalWallets.solana.chain, n, i, a, o);
		t.startAuthFlow(s);
	}, yt = async () => {
		let e = new URLSearchParams(window.location.search), n = e.get("privy_connector"), r = e.get("privy_wallet_client"), i = e.get("privy_connect_only") === "true";
		if (!n || !r) return;
		at.debug("Mobile wallet return detected", {
			connectorType: n,
			wallet: r,
			connectOnly: i
		});
		let a = tt({
			connectorType: n,
			walletClientType: r
		});
		if (!a || !a.isInstalled) return at.warn("Wallet not installed on mobile return", {
			wallet: r,
			hasConfig: !!a,
			isInstalled: a?.isInstalled
		}), U("LoginFailedScreen");
		if (!t.connectors) throw new L("Connector not initialized");
		await U(i ? "ConnectOnlyStatusScreen" : "ConnectionStatusScreen");
		let o = new URL(window.location.href);
		o.searchParams.delete("privy_connector"), o.searchParams.delete("privy_wallet_client"), o.searchParams.delete("privy_connect_only"), window.history.pushState({}, "", o), at.debug("Launching connection flow from mobile return", {
			wallet: r,
			connectorType: n,
			connectOnly: i
		}), pt(n, r, void 0, i ? void 0 : n === "solana_adapter" ? vt : _t);
	};
	(0, J.useEffect)((() => {
		c && F && f === null && t.getAuthenticatedUser().then(I);
	}), [
		c,
		F,
		f,
		t
	]);
	let W = (e) => {
		if (!F) throw l(P, "linkAccount", "onError", z.MUST_BE_AUTHENTICATED, { linkMethod: e }), new L("User must be authenticated before linking an account.");
	}, xt = (e) => {
		if (!F || !f) return !1;
		if (e.walletClientType === "privy") return !0;
		for (let t of f.linkedAccounts) if (t.type === "wallet" && t.address === e.address && t.walletClientType !== "privy") return !0;
		return !1;
	}, Ct = () => {
		zn.setState(((e) => {
			let n = t.connectors?.wallets.filter(it).map(((e) => ({
				...e,
				linked: xt(e),
				loginOrLink: async () => {
					if (!await e.isConnected()) throw new L("Wallet is not connected");
					if (e.connectorType === "embedded" && e.walletClientType === "privy") throw new L("Cannot link or login with embedded wallet");
					(async (e) => {
						let n;
						if (!t.connectors) throw new L("Connector not initialized");
						n = e.type === "ethereum" ? t.connectors.findWalletConnector(e.connectorType, e.walletClientType) || null : t.connectors.findSolanaWalletConnector(e.walletClientType) || null, w(((t) => ({
							...t,
							connector: n,
							status: "connected",
							connectedWallet: e,
							connectError: null,
							connectRetry: N
						}))), r.captcha.enabledProvider && !F ? (M({ captchaModalData: {
							callback: (t) => it(e) ? _t(e, t) : vt(e, t),
							userIntentRequired: !1,
							onSuccessNavigateTo: "ConnectionStatusScreen",
							onErrorNavigateTo: "ErrorScreen"
						} }), await U("CaptchaScreen")) : (it(e) ? await _t(e) : await vt(e), await U("ConnectionStatusScreen"));
					})(e);
				},
				fund: async (t) => {
					await K.fundWallet(e.address, t);
				},
				unlink: async () => {
					if (!F) throw new L("User is not authenticated.");
					if (e.connectorType === "embedded" && e.walletClientType === "privy") throw new L("Cannot unlink an embedded wallet");
					I(await t.unlinkEthereumWallet(e.address));
				}
			}))) || [];
			return Ce(e.ethereumExternal, n) ? {} : { ethereumExternal: n };
		}));
	};
	function Tt() {
		return new Promise((async (e, t) => {
			if (!f || f.mfaMethods.length === 0) return e();
			let n = await O();
			if (!n || !A) throw Error("Must have valid access token to enroll in MFA");
			try {
				await A.verifyMfa({ accessToken: n }), e();
			} catch (e) {
				t(e);
			}
		}));
	}
	(0, J.useEffect)((() => {
		Ct();
	}), [
		f?.linkedAccounts,
		F,
		c
	]), (0, J.useEffect)((() => {
		if (c) {
			if (!t.connectors) throw new L("Connector not initialized");
			Ct(), t.connectors.on("walletsUpdated", Ct);
		}
	}), [c]), (0, J.useEffect)((() => {
		[...r.loginMethodsAndOrder?.primary ?? [], ...r.loginMethodsAndOrder?.overflow ?? []].filter(((e) => e.startsWith("privy:"))).forEach(((e) => t.getCrossAppProviderDetails(e.replace("privy:", ""))));
	}), [!!t]);
	let Et = (e) => e?.linkedAccounts.filter(((e) => e.latestVerifiedAt !== null && (e.type !== "wallet" || e.walletClientType !== "privy"))).sort(((e, t) => t.latestVerifiedAt.getTime() - e.latestVerifiedAt.getTime()))[0], G = (e) => {
		let t = f?.linkedAccounts.filter(((t) => t.type === e)).length ?? 0, { displayName: n, loginMethod: r } = Na(e);
		if (e === "passkey" && t >= 5 || e !== "passkey" && t >= 1) throw l(P, "linkAccount", "onError", z.CANNOT_LINK_MORE_OF_TYPE, { linkMethod: r }), new L(`User already has an account of type ${n} linked.`);
	};
	async function Ot({ showAutomaticRecovery: e = !1, legacySetWalletPasswordFlow: t = !1 }) {
		x(null);
		let n = t ? "setWalletPassword" : "setWalletRecovery";
		if (!F || !f) throw l(P, n, "onError", z.MUST_BE_AUTHENTICATED), Error("User must be authenticated before adding recovery method to Privy wallet");
		let i = Je(f);
		if (!i || !A) throw l(P, n, "onError", z.EMBEDDED_WALLET_NOT_FOUND), Error("Must have a Privy wallet to add a recovery method");
		let a = Oe(i);
		if (a) throw l(P, n, "onError", z.UNSUPPORTED_WALLET_TYPE), new L("User owned wallet recovery is only supported for on-device execution and this app uses TEE execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide");
		try {
			await Tt();
		} catch (e) {
			throw l(P, n, "onError", z.MISSING_MFA_CREDENTIALS), e;
		}
		return new Promise(((o, s) => {
			let c = i.recoveryMethod === "user-passcode", u = xa({
				walletAction: "update",
				availableRecoveryMethods: r.embeddedWallets.userOwnedRecoveryOptions,
				legacySetWalletPasswordFlow: t,
				isResettingPassword: c,
				showAutomaticRecovery: e
			}), { entropyId: d, entropyIdVerifier: p } = Bn(f), m = {
				recoveryMethod: i.recoveryMethod,
				connectingWalletAddress: i.address,
				onCompleteNavigateTo: u,
				shouldForceMFA: !1,
				entropyId: d,
				isUnifiedWallet: a,
				entropyIdVerifier: p,
				onFailure: (e) => {
					l(P, n, "onError", z.UNKNOWN_CONNECT_WALLET_ERROR), s(e);
				}
			};
			M({
				setWalletPassword: {
					onSuccess: (e) => {
						l(P, n, "onSuccess", {
							method: "user-passcode",
							wallet: e
						}), o(e);
					},
					onFailure: (e) => {
						l(P, n, "onError", z.USER_EXITED_SET_PASSWORD_FLOW), s(e);
					},
					callAuthOnSuccessOnClose: !1
				},
				recoverWallet: {
					entropyId: d,
					entropyIdVerifier: p,
					onFailure: s
				},
				connectWallet: m,
				recoverySelection: {
					isInAccountCreateFlow: !1,
					isResettingPassword: c,
					shouldCreateEth: !1,
					shouldCreateSol: !1
				}
			}), U("EmbeddedWalletConnectingScreen");
		}));
	}
	let kt = {
		ready: c,
		authenticated: F,
		user: f,
		error: xe,
		walletConnectors: t.connectors || null,
		connectWallet: (e) => {
			e && "target" in e && e && (e = void 0), M({ externalConnectWallet: {
				walletList: e?.walletList && e?.walletList.length > 0 ? e.walletList : void 0,
				walletChainType: e?.walletChainType,
				description: e?.description,
				hideHeader: e?.hideHeader
			} }), U("ConnectOnlyLandingScreen");
		},
		linkWallet: (e) => (e && "target" in e && e && (e = void 0), W("siwe"), B.current = "siwe", H.current = "link", M({
			...j,
			externalConnectWallet: {
				...j.externalConnectWallet,
				walletList: e?.walletList,
				walletChainType: e?.walletChainType,
				description: e?.description || `Link a wallet to your ${r?.name} account`
			}
		}), U("AuthenticateWithWalletScreen")),
		linkEmail: () => {
			W("email"), G("email"), B.current = "email", H.current = "link", U("LinkEmailScreen");
		},
		linkPhone: () => {
			W("sms"), G("phone"), B.current = "sms", H.current = "link", U("LinkPhoneScreen");
		},
		linkGoogle: async () => {
			W("google"), G("google_oauth"), H.current = "link", await K.initLoginWithOAuth("google");
		},
		linkTwitter: async () => {
			W("twitter"), G("twitter_oauth"), H.current = "link", await K.initLoginWithOAuth("twitter");
		},
		linkTwitch: async () => {
			W("twitch"), G("twitch_oauth"), H.current = "link", await K.initLoginWithOAuth("twitch");
		},
		linkDiscord: async () => {
			W("discord"), G("discord_oauth"), H.current = "link", await K.initLoginWithOAuth("discord");
		},
		linkGithub: async () => {
			W("github"), G("github_oauth"), H.current = "link", await K.initLoginWithOAuth("github");
		},
		linkSpotify: async () => {
			W("spotify"), G("spotify_oauth"), H.current = "link", await K.initLoginWithOAuth("spotify");
		},
		linkInstagram: async () => {
			W("instagram"), G("instagram_oauth"), H.current = "link", await K.initLoginWithOAuth("instagram");
		},
		linkTiktok: async () => {
			W("tiktok"), G("tiktok_oauth"), H.current = "link", await K.initLoginWithOAuth("tiktok");
		},
		linkLine: async () => {
			W("line"), G("line_oauth"), H.current = "link", await K.initLoginWithOAuth("line");
		},
		linkLinkedIn: async () => {
			W("linkedin"), G("linkedin_oauth"), H.current = "link", await K.initLoginWithOAuth("linkedin");
		},
		linkApple: async () => {
			W("apple"), G("apple_oauth"), H.current = "link", await K.initLoginWithOAuth("apple");
		},
		linkOAuth: async ({ provider: e }) => {
			W(e), G(Ge(e) ? e : `${e}_oauth`), H.current = "link", await K.initLoginWithOAuth(e);
		},
		linkPasskey: async (e) => {
			W("passkey"), G("passkey"), await K.initLinkWithPasskey(), M({ passkeyAuthModalData: {
				passkeySignupFlow: !1,
				name: e?.name
			} }), U("LinkPasskeyScreen");
		},
		linkTelegram: async (e) => {
			if (W("telegram"), G("telegram"), !r.loginConfig.telegramHasHmacCredentials) throw new L("linkTelegram requires HMAC bot credentials. Use linkWithOAuth(\"telegram\") for OIDC-configured apps.");
			if (H.current = "link", B.current = "telegram", e?.launchParams) {
				if (e.launchParams.initDataRaw) {
					let n = new Ei();
					t.startAuthFlow(n), n.meta.telegramAuthResult = void 0, n.meta.telegramWebAppData = Oi(e.launchParams.initDataRaw), M({ telegramAuthModalData: { seamlessAuth: !0 } }), U("TelegramAuthScreen");
				} else l(P, "linkAccount", "onError", z.INVALID_DATA, { linkMethod: "telegram" });
			} else await K.initLoginWithTelegram();
			U("TelegramAuthScreen");
		},
		linkFarcaster: async () => {
			W("farcaster"), G("farcaster"), await K.initLoginWithFarcaster(), H.current = "link", B.current = "farcaster", U("FarcasterConnectStatusScreen");
		},
		login: async (e) => {
			e && "target" in e && e && (e = void 0);
			let t = "Attempted to log in, but user is already logged in. Use a `link` helper instead.";
			if (!c) {
				let e = await new Promise(((e) => {
					je(((t) => e.bind(t)));
				}));
				if (je(null), e) return void console.warn(t);
			}
			!f || f.isGuest ? (H.current = "login", M({ login: e }), U("LandingScreen")) : console.warn(t);
		},
		connectOrCreateWallet: async () => {
			c || (await new Promise(((e) => {
				je((() => e));
			})), je(null)), F ? console.warn("User must be unauthenticated to `connectOrCreateWallet`") : (H.current = "connect-or-create", U("ConnectOrCreateScreen"));
		},
		logout: async () => {
			if (g(new L("MFA enrollment canceled")), H.current = null, B.current = null, f && t.clearProviderAcccessTokens(f), x(null), await t.logout(), f && A) try {
				await A.clearMfa({ userId: f.id });
			} catch {}
			I(null), R(!1), v(!1), D({ status: "initial" }), se({ status: "initial" }), E({ status: "initial" }), k({ status: "initial" }), fe({ status: "initial" }), he({ status: "initial" }), l(P, "logout", "onSuccess"), a(!1), V.del(qe), V.del(Ye(r.id));
		},
		getAccessToken: (0, J.useCallback)((async () => {
			let e = await t.getCustomerAccessToken();
			return e && !F && R(!0), e;
		}), [t, F]),
		setWalletRecovery: async (e) => Ot({
			legacySetWalletPasswordFlow: !1,
			showAutomaticRecovery: e?.showAutomaticRecovery ?? !1
		}),
		setWalletPassword: async () => Ot({
			legacySetWalletPasswordFlow: !0,
			showAutomaticRecovery: !1
		}),
		promptMfa: Tt,
		async init(e) {
			switch (e) {
				case "sms":
					await t.initMfaSmsVerification();
					return;
				case "passkey": return await t.initMfaPasskeyVerification();
				case "totp": return;
				default: throw Error(`Unsupported MFA method: ${e}`);
			}
		},
		async submit(e, t) {
			switch (e) {
				case "totp":
				case "sms":
					if (typeof t != "string") throw new L("Invalid MFA code");
					Fe.current?.resolve({
						mfaMethod: e,
						mfaCode: t,
						relyingParty: window.origin
					}), await new Promise(((e, t) => {
						Re.current = {
							resolve: e,
							reject: t
						};
					}));
					break;
				case "passkey":
					if (typeof t == "string") throw new L("Invalid authenticator response");
					let n = await import("./esm-BUCvJrs7.js"), r = In(await n.startAuthentication({ optionsJSON: t }));
					Fe.current?.resolve({
						mfaMethod: e,
						mfaCode: r,
						relyingParty: window.origin
					}), await new Promise(((e, t) => {
						Re.current = {
							resolve: e,
							reject: t
						};
					}));
					break;
				default: throw Fe.current?.reject(new L("Unsupported MFA method")), new L(`Unsupported MFA method: ${e}`);
			}
		},
		cancel() {
			Fe.current?.reject(new L("MFA canceled"));
		},
		async clear() {
			if (!f || !A) throw Error("Must be authenticated to clear MFA");
			await A.clearMfa({ userId: f.id });
		},
		isModalOpen: i || !!o || s,
		mfaMethods: r.mfa.methods
	}, At = async (e) => {
		let n, i, a;
		C(!0), fe({ status: "loading" }), t.startAuthFlow(new ae({
			...e,
			customOAuthRedirectUrl: r.customOAuthRedirectUrl
		}));
		let o = V.get(Ue), s = e.stateCode;
		if (o !== s) throw t.createAnalyticsEvent({
			eventName: "possible_phishing_attempt",
			payload: {
				provider: e.provider,
				storedStateCode: o ?? "",
				returnedStateCode: s ?? ""
			}
		}), C(!1), new L("Unexpected auth flow. This may be a phishing attempt.", void 0, z.OAUTH_UNEXPECTED);
		if (await t.getAccessToken() !== null) try {
			({user: n, oAuthTokens: a} = await t.link()), B.current = e.provider;
			let r = Et(n);
			n && r && l(P, "linkAccount", "onSuccess", {
				user: n,
				linkMethod: B.current,
				linkedAccount: r
			});
		} catch (t) {
			throw C(!1), l(P, "linkAccount", "onError", t.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: e.provider }), t;
		}
		else try {
			({user: n, isNewUser: i, oAuthTokens: a} = await t.authenticate()), B.current = e.provider;
			let r = Et(n);
			n && r && i !== void 0 && l(P, "login", "onComplete", {
				user: n,
				isNewUser: i,
				wasAlreadyAuthenticated: !1,
				loginMethod: B.current,
				loginAccount: r
			});
		} catch (e) {
			throw C(!1), fe({
				status: "error",
				error: e
			}), l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
		}
		return I(n), v(i || !1), R(!0), C(!1), fe({ status: "done" }), a && n && l(P, "oAuthAuthorization", "onOAuthTokenGrant", {
			oAuthTokens: a,
			user: n
		}), n ?? void 0;
	}, jt = (({ user: e, client: t, walletProxy: n, setModalData: r, openModal: i }) => (a) => new Promise((async (o, s) => {
		if (!e) return void o(!0);
		let c = a?.address ? Xe(e, a.address) : Je(e) || We(e).at(0) || Ve(e).at(0);
		if (!c || Oe(c)) return void o(!0);
		let l = await O();
		if (!l || !n || !c) return void s(Error("Must have valid access token and Privy wallet to recover wallet"));
		let { entropyId: u, entropyIdVerifier: d } = Bn(e, c);
		try {
			await n.connect({
				accessToken: l,
				entropyId: u,
				entropyIdVerifier: d
			}), o(!0);
		} catch (e) {
			if (ta(e) && c.recoveryMethod === "privy") {
				let e;
				t.createAnalyticsEvent({
					eventName: "embedded_wallet_pinless_recovery_started",
					payload: { walletAddress: c.address }
				});
				try {
					e = await n.recover({
						entropyId: u,
						entropyIdVerifier: d,
						accessToken: l
					});
				} catch (e) {
					s(e);
					return;
				}
				e.entropyId || s(Error("Unable to recover wallet")), t.createAnalyticsEvent({
					eventName: "embedded_wallet_recovery_completed",
					payload: { walletAddress: c.address }
				}), o(!0);
			} else ta(e) && c.recoveryMethod !== "privy" && c.recoveryMethod !== "privy-v2" ? (r(((e) => ({
				...e,
				recoverWallet: {
					entropyId: u,
					entropyIdVerifier: d,
					onFailure: s,
					onSuccess: () => {
						o(!0);
					},
					onCompleteNavigateTo: e.createWallet ? "EmbeddedWalletOnAccountCreateScreen" : void 0
				},
				recoveryOAuthStatus: {
					provider: c.recoveryMethod,
					action: "recover",
					shouldCreateEth: !1,
					shouldCreateSol: !1,
					isInAccountCreateFlow: !!e.createWallet
				}
			}))), i(Sa(c.recoveryMethod))) : s(e);
		}
	})))({
		user: f,
		client: t,
		walletProxy: A,
		setModalData: M,
		openModal: U
	}), K = {
		privy: n,
		setAuthenticated: R,
		setUser: I,
		setIsNewUser: v,
		isNewUserThisSession: _,
		pendingTransaction: null,
		walletConnectionStatus: re,
		setWalletConnectionStatus: w,
		connectors: t.connectors?.walletConnectors ?? [],
		rpcConfig: r.rpcConfig,
		chains: r.chains,
		appId: e.appId,
		showFiatPrices: r.embeddedWallets.priceDisplay.primary !== "native-token",
		clientAnalyticsId: t.clientAnalyticsId,
		hideWalletUIs: st,
		isHeadlessSigning: (0, J.useCallback)((({ showWalletUIs: e }) => st.current ? st.current : e === void 0 ? !r.embeddedWallets.showWalletUIs : !e), [r.embeddedWallets.showWalletUIs]),
		emailOtpState: ie,
		setEmailOtpState: D,
		smsOtpState: oe,
		setSmsOtpState: se,
		oAuthState: ue,
		setOAuthState: fe,
		telegramAuthState: me,
		setTelegramAuthState: he,
		siweState: ce,
		setSiweState: k,
		isHeadlessOAuthLoading: ne,
		baseAccountSdk: p,
		setBaseAccountSdk: h,
		nativeTokenSymbolForChainId: (e) => r.chains.find(((t) => t.id === Number(e)))?.nativeCurrency.symbol,
		initializeWalletProxy: async (e) => {
			if (A) return A;
			let t = new Promise(((e) => {
				Pe.current = e;
			})), n = new Promise(((t) => setTimeout((() => t(null)), e))), r = await Promise.race([t, n]);
			return Pe.current = null, r;
		},
		getAuthFlow: () => t.authFlow,
		getAuthMeta: () => t.authFlow?.meta,
		client: t,
		closePrivyModal: async (n = {
			shouldCallAuthOnSuccess: !0,
			isSuccess: !1
		}) => {
			let i, o = c && F && f;
			if (o && B.current && (i = Et(f)), H.current === "login") n.shouldCallAuthOnSuccess && o && B.current ? l(P, "login", "onComplete", {
				user: f,
				isNewUser: _,
				wasAlreadyAuthenticated: !1,
				loginMethod: B.current,
				loginAccount: i ?? null
			}) : l(P, "login", "onError", z.USER_EXITED_AUTH_FLOW);
			else if (H.current === "link" && i) n.isSuccess && o && B.current ? l(P, "linkAccount", "onSuccess", {
				user: f,
				linkMethod: B.current,
				linkedAccount: i
			}) : B.current && l(P, "linkAccount", "onError", z.USER_EXITED_LINK_FLOW, { linkMethod: B.current });
			else if (H.current === "update" && i) n.isSuccess && o && B.current ? l(P, "update", "onSuccess", {
				user: f,
				updateMethod: B.current,
				updatedAccount: i
			}) : B.current && l(P, "update", "onError", z.USER_EXITED_UPDATE_FLOW, { linkMethod: B.current });
			else if (H.current === "connect-or-create") {
				let e = ge();
				e[0] ? l(P, "connectOrCreateWallet", "onSuccess", { wallet: e[0] }) : l(P, "connectOrCreateWallet", "onError", z.USER_EXITED_AUTH_FLOW);
			}
			let s = y && Oa.has(y), u = y === "ErrorScreen" && j.errorModalData && Oa.has(j.errorModalData.previousScreen);
			if ((s || u) && j.funding) {
				let t, n = Oa.get(y) ?? null;
				if (u && j.funding?.onError) {
					let e = j.errorModalData?.error, t = e?.privyErrorCode || z.UNKNOWN_FUNDING_ERROR, n = new L(e?.message || "Funding failed", e, t);
					j.funding?.onError?.(n);
				}
				if (j.funding.chainType === "solana") {
					let e = r.solanaRpcs[j.funding.chain];
					if (!e) return console.warn("Unable to load solana rpc, skipping balance"), l(P, "fundSolanaWallet", "onUserExited", {
						address: j.funding.address,
						fundingMethod: n,
						chain: j.funding.chain,
						balance: t
					}), a(!1), void Ea(j.funding, n);
					if (b(ht)) try {
						t = await Aa({
							rpc: e.rpc,
							address: j.funding.address
						});
					} catch {
						console.error("Unable to pull wallet balance");
					}
					else console.warn("Unable to load solana plugin, skipping balance");
					l(P, "fundSolanaWallet", "onUserExited", {
						address: j.funding.address,
						fundingMethod: n,
						chain: j.funding.chain,
						balance: t
					});
				} else {
					let i = await Wn(j.funding.chain.id, r.chains, r.rpcConfig, { appId: e.appId });
					try {
						t = await i.getBalance({ address: j.funding.address });
					} catch {
						console.error("Unable to pull wallet balance");
					}
					l(P, "fundWallet", "onUserExited", {
						address: j.funding.address,
						chain: j.funding.chain,
						fundingMethod: n,
						balance: t
					}), Ea(j.funding, n);
				}
			}
			M(((e) => ({
				...e,
				externalConnectWallet: {}
			}))), H.current = null, B.current = null, v(!1), a(!1), w({
				status: "disconnected",
				connectedWallet: null,
				connector: null,
				connectError: null,
				connectRetry: () => {}
			}), setTimeout((() => {
				t.authFlow = void 0;
			}), 200);
		},
		openPrivyModal: U,
		connectWallet: mt,
		initLoginWithWallet: async (e, t, n, r) => {
			it(e) ? (B.current = "siwe", _t(e, t, n)) : (B.current = "siws", vt(e, t, n, r));
		},
		loginWithWallet: async () => {
			let e, n, r;
			if (!c) throw new $e();
			if (t.authFlow instanceof be ? e = "siwe" : t.authFlow instanceof bi && (e = "siws"), !e) throw new L("Must initialize SIWE/SIWS flow first.");
			if (await t.getAccessToken() !== null) try {
				({user: n} = await t.link()), B.current = e;
			} catch (t) {
				throw l(P, "linkAccount", "onError", t.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: e }), t;
			}
			else try {
				({user: n, isNewUser: r} = await t.authenticate()), B.current = e;
			} catch (e) {
				throw l(P, "login", "onError", e.privyErrorCode || z.GENERIC_CONNECT_WALLET_ERROR), e;
			}
			I(n || f || null), v(r || !1), R(!0);
		},
		delegateWallet: async ({ address: e, chainType: t, showDelegationUIs: n }) => new Promise((async (r, i) => {
			let a = await O();
			if (!F || !f || !a) throw new L("User must be authenticated and have an embedded wallet to delegate actions.");
			if (t !== "solana" && t !== "ethereum") throw new L("Only Solana and Ethereum embedded wallets are supported for delegation and revocation.");
			let o = K.walletProxy ?? await K.initializeWalletProxy(15e3);
			if (!o) throw new L("Wallet proxy not initialized.");
			if ((({ address: e, user: t }) => !!_a(t).find(((t) => t.address === e)))({
				address: e,
				user: f
			})) return r();
			let s = Xe(f, e);
			if (!s) throw new L("Address to delegate is not associated with current user.");
			if (Oe(s)) throw new L("useDelegatedActions is only supported for on-device execution and this app uses TEE execution. Use the useSessionSigners hook to provision server side access on behalf of your users. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide");
			let c = ha({
				address: e,
				user: f
			}), l = ga({
				address: e,
				user: f
			}), u = async () => {
				await o.createDelegatedAction({
					accessToken: a,
					rootWallet: l,
					delegatedWallets: [c]
				}), await K.refreshSessionAndUser();
			};
			if (await K.recoverEmbeddedWallet({ address: e }), n) M({ delegatedActions: { consent: {
				address: e,
				onDelegate: u,
				onSuccess: async () => {
					r();
				},
				onError: async (e) => {
					i(e);
				}
			} } }), U("DelegatedActionsConsentScreen");
			else try {
				await u(), r();
			} catch (e) {
				i(e);
			}
		})),
		revokeDelegatedWallets: async ({ showDelegationUIs: e }) => new Promise((async (n, r) => {
			if (!F || !f) throw new L("User must be authenticated and have an embedded wallet to revoke a delegated wallet.");
			let i = _a(f);
			if (i.length === 0) throw new L("User has no delegated wallets to revoke.");
			if (i.some(Oe)) throw new L("useDelegatedActions is only supported for on-device execution and this app uses TEE execution. Use the useSessionSigners hook to provision server side access on behalf of your users. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide");
			let a = async () => {
				await t.revokeDelegatedWallet(), await K.refreshSessionAndUser();
			};
			if (e) M({ delegatedActions: { revoke: {
				onRevoke: a,
				onSuccess: async () => {
					n();
				},
				onError: async (e) => {
					r(e);
				}
			} } }), U("DelegatedActionsRevokeScreen");
			else try {
				await a(), n();
			} catch (e) {
				r(e);
			}
		})),
		initLoginWithFarcaster: async (e, n) => {
			let r = new vi(e, n);
			t.startAuthFlow(r);
			try {
				B.current = "farcaster", await r.initializeFarcasterConnect();
			} catch (e) {
				throw H.current === "login" ? l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR) : H.current === "link" && l(P, "linkAccount", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR, { linkMethod: "farcaster" }), e;
			}
		},
		loginWithFarcaster: async () => {
			let e, n;
			if (!c) throw new $e();
			if (!(t.authFlow instanceof vi)) throw new L("Must initialize Farcaster flow first.");
			if (await t.getAccessToken() !== null) try {
				({user: e} = await t.link()), B.current = "farcaster";
			} catch (e) {
				throw l(P, "linkAccount", "onError", e.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: "farcaster" }), e;
			}
			else try {
				({user: e, isNewUser: n} = await t.authenticate()), B.current = "farcaster";
			} catch (e) {
				throw l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
			I(e || null), v(n || !1), R(!0);
		},
		async crossAppAuthFlow({ appId: e, popup: n, action: r, disableSignup: i }) {
			let a = `privy:${e}`;
			B.current = a;
			let { url: o, stateCode: s, codeVerifier: c } = await Mt({
				api: t.api,
				appId: e
			});
			if (!o) throw t.createAnalyticsEvent({
				eventName: "cross_app_auth_error",
				payload: {
					error: "Unable to open cross-app auth popup",
					appId: e
				}
			}), new L("No authorization URL returned for cross-app auth.");
			try {
				let l = await async function({ url: e, popup: t }) {
					return t.location = e, new Promise(((e, n) => {
						let r, i = setTimeout((() => {
							n(new L("Authorization request timed out after 2 minutes.")), a();
						}), 12e4);
						function a() {
							t?.close(), window.removeEventListener("message", s);
						}
						let o = setInterval((() => {
							t?.closed && !r && (a(), clearInterval(o), clearTimeout(i), n(new L("User rejected request")));
						}), 300);
						function s(t) {
							t.data && (t.data.type === "PRIVY_OAUTH_RESPONSE" && t.data.stateCode && t.data.authorizationCode && (clearTimeout(i), e(t.data), a()), t.data.type === "PRIVY_OAUTH_ERROR" && (clearTimeout(i), n(new L(t.data.error)), a()), t.data.type === ya && ((r = new BroadcastChannel(va)).onmessage = s));
						}
						window.addEventListener("message", s);
					}));
				}({
					url: o,
					popup: n,
					provider: a
				}), u = l.stateCode, d = l.authorizationCode;
				if (u !== s) throw t.createAnalyticsEvent({
					eventName: "possible_phishing_attempt",
					payload: {
						provider: a,
						storedStateCode: s ?? "",
						returnedStateCode: u ?? ""
					}
				}), new L("Unexpected auth flow. This may be a phishing attempt.", void 0, z.OAUTH_UNEXPECTED);
				let f = await Dt({
					appId: e,
					codeVerifier: c,
					stateCode: u,
					authorizationCode: d,
					action: r,
					client: t,
					disableSignup: i
				});
				f && t.storeProviderAccessToken(e, f);
				let p = await K.refreshSessionAndUser();
				if (!p) throw new L("Unable to update user");
				return t.createAnalyticsEvent({
					eventName: "cross_app_auth_completed",
					payload: { providerAppId: e }
				}), p;
			} catch (e) {
				throw t.createAnalyticsEvent({
					eventName: "cross_app_auth_error",
					payload: {
						error: e.toString(),
						provider: a
					}
				}), e;
			}
		},
		async initLoginWithOAuth(e, n, i) {
			if (B.current = e, !rt() || e === "google" && !r.allowOAuthInEmbeddedBrowsers && ka(window.navigator.userAgent)) return void U("InAppBrowserLoginNotPossible");
			e === "twitter" && window.opener && window.opener.postMessage({ type: ya }, "*"), V.del(ke), V.del(De);
			let a = new ae({
				provider: e,
				disableSignup: !!i,
				withPrivyUi: !0,
				customOAuthRedirectUrl: r.customOAuthRedirectUrl
			});
			n && a.addCaptchaToken(n), t.startAuthFlow(a);
			let o = await t.authFlow.getAuthorizationUrl();
			if (o && o.url) {
				if (e === "twitter" && ii.isAndroid && (o.url = o.url.replace("x.com", "twitter.com")), window.location.protocol === "chrome-extension:" && te()) try {
					let { privyOAuthCode: e, privyOAuthState: t } = await le(o.url);
					U("OAuthStatusScreen"), a.meta.stateCode = t, a.meta.authorizationCode = e;
				} catch (e) {
					throw console.error("OAuth in chrome extension flow failed:", e), e;
				}
				else window.location.assign(o.url);
			}
		},
		async initLoginWithTelegram(e, n) {
			if (!c) throw new $e();
			B.current = "telegram";
			let i = new Ei(e, n);
			t.startAuthFlow(i), he({ status: "loading" }), i.meta.telegramWebAppData = void 0, i.meta.telegramAuthResult = await new Promise(((e, t) => r.loginConfig.telegramAuthConfiguration ? window.Telegram ? void window.Telegram.Login.auth({
				bot_id: r.loginConfig.telegramAuthConfiguration.botId,
				request_access: !0
			}, ((n) => n ? e(n) : (H.current === "link" ? l(P, "linkAccount", "onError", z.FAILED_TO_LINK_ACCOUNT, { linkMethod: "telegram" }) : H.current === "login" ? l(P, "login", "onError", z.INVALID_CREDENTIALS) : H.current === "update" && l(P, "login", "onError", z.FAILED_TO_UPDATE_ACCOUNT), t(new L("Telegram auth failed or was canceled by the client"))))) : t(new L("Telegram was not initialized")) : t(new L("Telegram Auth configuration is not loaded"))));
		},
		async loginWithTelegram(e) {
			let n, r;
			if (!(t.authFlow instanceof Ei)) throw new L("Must initialize Telegram flow before calling loginWithTelegram");
			t.authFlow.meta.captchaToken ||= e?.captchaToken;
			let i = await O(), a = e?.intent || H.current;
			if (a === "login") try {
				let e = await t.authenticate();
				n = e.user, r = e.isNewUser, B.current = "telegram";
			} catch (e) {
				throw l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
			else {
				if (a !== "link") throw new L("Unknown auth intent");
				try {
					n = (await t.link()).user, B.current = "telegram";
				} catch (e) {
					throw l(P, "linkAccount", "onError", e.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: "telegram" }), e;
				}
			}
			I(n), v(r || !1), R(!0), he({ status: "done" });
			let o = n?.linkedAccounts.find((({ type: e }) => e === "telegram")) || null;
			return {
				user: n,
				isNewUser: r || !1,
				wasAlreadyAuthenticated: !!i,
				loginAccount: o
			};
		},
		async loginWithOAuth(e) {
			let n, r, i;
			if (!(t.authFlow instanceof ae)) throw new L("Must initialize OAuth flow before calling loginWithOAuth");
			let a = V.get(Ue), o = t.authFlow.meta.stateCode;
			if (a !== o) throw t.createAnalyticsEvent({
				eventName: "possible_phishing_attempt",
				payload: {
					provider: e,
					storedStateCode: a ?? "",
					returnedStateCode: o ?? ""
				}
			}), new L("Unexpected auth flow. This may be a phishing attempt.", void 0, z.OAUTH_UNEXPECTED);
			if (await t.getAccessToken() !== null) try {
				let a = await t.link();
				n = a.user, r = !1, i = a.oAuthTokens, B.current = e;
			} catch (t) {
				throw l(P, "linkAccount", "onError", t.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: e }), t;
			}
			else try {
				let a = await t.authenticate();
				n = a.user, r = a.isNewUser, i = a.oAuthTokens, B.current = e;
			} catch (t) {
				throw H.current === "login" ? l(P, "login", "onError", t.privyErrorCode || z.UNKNOWN_AUTH_ERROR) : H.current === "link" && l(P, "linkAccount", "onError", t.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: e }), t;
			}
			return I(n), v(r || !1), R(!0), i && n && l(P, "oAuthAuthorization", "onOAuthTokenGrant", {
				oAuthTokens: i,
				user: n
			}), i;
		},
		passkeyAuthState: T,
		setPasskeyAuthState: E,
		async initSignupWithPasskey({ captchaToken: e, withPrivyUi: n }) {
			let i = new yi({
				captchaToken: e,
				setPasskeyAuthState: E,
				hints: r.passkeys.registration?.hints
			});
			t.startAuthFlow(i), H.current = "login";
			try {
				B.current = "passkey", E({ status: "generating-challenge" }), await i.initRegisterFlow(n), E({ status: "awaiting-passkey" });
			} catch (e) {
				throw E({
					status: "error",
					error: e
				}), l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
		},
		async signupWithPasskey() {
			let e, n;
			if (!c) throw new $e();
			if (!(t.authFlow instanceof yi)) throw new L("Must initialize Passkey flow first.");
			if (B.current !== "passkey") {
				let e = new L("Must init login with Passkey flow first.");
				throw E({
					status: "error",
					error: e
				}), e;
			}
			let r = await O();
			try {
				B.current = "passkey", E({ status: "awaiting-passkey" }), {user: e, isNewUser: n} = await t.authenticate();
			} catch (e) {
				throw E({
					status: "error",
					error: e
				}), l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
			I(e), v(n || !1), R(!0), E({ status: "done" });
			let i = e?.linkedAccounts.find((({ type: e }) => e === "passkey")) || null;
			return {
				user: e,
				isNewUser: n || !1,
				wasAlreadyAuthenticated: !!r,
				loginAccount: i
			};
		},
		async initLoginWithPasskey({ captchaToken: e, withPrivyUi: n }) {
			let r = new yi({
				captchaToken: e,
				setPasskeyAuthState: E,
				hints: void 0
			});
			t.startAuthFlow(r), H.current = "login";
			try {
				B.current = "passkey", E({ status: "generating-challenge" }), await r.initAuthenticationFlow(n), E({ status: "awaiting-passkey" });
			} catch (e) {
				throw E({
					status: "error",
					error: e
				}), l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
		},
		async loginWithPasskey(e) {
			let n, r;
			if (!c) throw new $e();
			if (!(t.authFlow instanceof yi)) throw new L("Must initialize Passkey flow first.");
			if (e?.credentialIds && (t.authFlow.meta.allowedCredentialsIds = e.credentialIds), B.current !== "passkey") {
				let e = new L("Must init login with Passkey flow first.");
				throw E({
					status: "error",
					error: e
				}), e;
			}
			let i = await O();
			try {
				B.current = "passkey", E({ status: "awaiting-passkey" }), {user: n, isNewUser: r} = await t.authenticate();
			} catch (e) {
				throw E({
					status: "error",
					error: e
				}), l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
			I(n), v(r || !1), R(!0), E({ status: "done" });
			let a = n?.linkedAccounts.find((({ type: e }) => e === "passkey")) || null;
			return {
				user: n,
				isNewUser: r || !1,
				wasAlreadyAuthenticated: !!i,
				loginAccount: a
			};
		},
		async initLinkWithPasskey(e) {
			let n = new yi({
				captchaToken: e,
				hints: r.passkeys.registration?.hints
			});
			t.startAuthFlow(n), H.current = "link", B.current = "passkey", E({ status: "generating-challenge" });
			try {
				await n.initLinkFlow(), E({ status: "awaiting-passkey" });
			} catch (e) {
				throw l(P, "linkAccount", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR, { linkMethod: "passkey" }), E({
					status: "error",
					error: e
				}), e;
			}
		},
		async linkWithPasskey(e) {
			let n;
			if (!c) throw new $e();
			if (!(t.authFlow instanceof yi)) throw new L("Must initialize Passkey flow first.");
			if (B.current !== "passkey") throw new L("Must init login with Passkey flow first.");
			try {
				B.current = "passkey", t.authFlow.meta.name = e?.name, {user: n} = await t.link();
			} catch (e) {
				throw l(P, "linkAccount", "onError", e.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: "passkey" }), e;
			}
			return I(n || f || null), E({ status: "done" }), n;
		},
		async initLoginWithHeadlessOAuth(e, n, i) {
			if (!rt() || e === "google" && !r.allowOAuthInEmbeddedBrowsers && ka(window.navigator.userAgent)) throw Error("It looks like you're using an in-app browser.  To log in, please try again using an external browser.");
			let a = new ae({
				provider: e,
				withPrivyUi: !1,
				disableSignup: i ?? !1,
				customOAuthRedirectUrl: r.customOAuthRedirectUrl
			});
			n && a.addCaptchaToken(n), fe({ status: "loading" });
			let o = await t.startAuthFlow(a).getAuthorizationUrl();
			if (o?.url) {
				if (window.location.protocol === "chrome-extension:" && te()) try {
					let { privyOAuthCode: e, privyOAuthState: t } = await le(o.url);
					a.meta.stateCode = t, a.meta.authorizationCode = e, await At(a.meta);
				} catch (e) {
					throw fe({
						status: "error",
						error: e
					}), e;
				}
				else window.location.assign(o.url);
			}
		},
		loginWithHeadlessOAuth: At,
		initLoginWithEmail: async ({ email: e, captchaToken: n, disableSignup: r, withPrivyUi: i }) => {
			let a = new Te({
				email: e,
				captchaToken: n,
				disableSignup: r
			});
			t.startAuthFlow(a);
			try {
				B.current = "email", D({ status: "sending-code" });
				let e = await a.sendCodeEmail({ withPrivyUi: i });
				if (e?.ssoRedirectUrl) return window.location.href = e.ssoRedirectUrl, void await ct(1e4);
				D({ status: "awaiting-code-input" });
			} catch (e) {
				throw D({
					status: "error",
					error: e
				}), H.current === "login" ? l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR) : H.current === "link" && l(P, "linkAccount", "onError", e.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: "email" }), e;
			}
		},
		initUpdateEmail: async ({ oldAddress: e, newAddress: n, captchaToken: r }) => {
			let i = new S(e, n, r);
			t.startAuthFlow(i);
			try {
				await i.sendCodeEmail({ withPrivyUi: !0 });
			} catch (e) {
				throw l(P, "update", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR, { linkMethod: B.current }), e;
			}
		},
		initUpdatePhone: async (e, n, r) => {
			let i = new de(e, n, r);
			t.startAuthFlow(i);
			try {
				await i.sendSmsCode({ withPrivyUi: !0 });
			} catch (e) {
				l(P, "update", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR, { linkMethod: B.current });
			}
		},
		initLoginWithSms: async ({ phoneNumber: e, captchaToken: n, disableSignup: r, withPrivyUi: i }) => {
			se({ status: "sending-code" });
			let a = new pe({
				phoneNumber: e,
				captchaToken: n,
				disableSignup: r
			});
			t.startAuthFlow(a);
			try {
				B.current = "sms", await a.sendSmsCode({ withPrivyUi: i }), se({ status: "awaiting-code-input" });
			} catch (e) {
				throw se({
					status: "error",
					error: e
				}), H.current === "login" ? l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR) : H.current === "link" && l(P, "linkAccount", "onError", e.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: "sms" }), e;
			}
		},
		resendEmailCode: async () => {
			await t.authFlow?.sendCodeEmail({ withPrivyUi: !0 });
		},
		resendSmsCode: async () => {
			await t.authFlow?.sendSmsCode({ withPrivyUi: !0 });
		},
		loginWithCode: async (e) => {
			let n, r;
			function i(e) {
				t.authFlow instanceof Te ? D(e) : t.authFlow instanceof pe && se(e);
			}
			if (i({ status: "submitting-code" }), !c) {
				let e = new $e();
				throw i({
					status: "error",
					error: e
				}), e;
			}
			if (t.authFlow instanceof Te) t.authFlow.meta.emailCode = e.trim();
			else {
				if (!(t.authFlow instanceof pe)) {
					let e = new L("Must initialize a passwordless code flow first");
					throw i({
						status: "error",
						error: e
					}), e;
				}
				t.authFlow.meta.smsCode = e.trim();
			}
			let a = await O();
			if (H.current === "link") try {
				({user: n} = await t.link());
			} catch (e) {
				throw i({
					status: "error",
					error: e
				}), l(P, "linkAccount", "onError", e.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: B.current }), e;
			}
			else if (H.current === "update") try {
				({user: n} = await t.link());
			} catch (e) {
				throw i({
					status: "error",
					error: e
				}), l(P, "update", "onError", e.privyErrorCode || z.FAILED_TO_UPDATE_ACCOUNT, { linkMethod: B.current }), e;
			}
			else try {
				({user: n, isNewUser: r} = await t.authenticate());
			} catch (e) {
				throw i({
					status: "error",
					error: e
				}), l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
			let o = n || f;
			I(o || null), v(r || !1), R(!0), i({ status: "done" });
			let s = null;
			return t.authFlow instanceof Te ? s = o?.linkedAccounts.find((({ type: e }) => e === "email")) || null : t.authFlow instanceof pe && (s = o?.linkedAccounts.find((({ type: e }) => e === "phone")) || null), {
				user: o,
				isNewUser: r || !1,
				wasAlreadyAuthenticated: !!a,
				linkedAccount: s
			};
		},
		generateSiweMessage: async ({ address: e, chainId: n, captchaToken: r }) => {
			H.current = F ? "link" : "login", B.current = "siwe", k({ status: "generating-message" });
			let i = await t.generateSiweNonce({
				address: e,
				captchaToken: r
			});
			return k({ status: "awaiting-signature" }), we({
				address: e,
				chainId: n.replace("eip155:", ""),
				nonce: i
			});
		},
		generateSiweMessageForSmartWallet: async ({ address: e, chainId: n }) => {
			let r = await t.generateSiweNonce({ address: e });
			return we({
				address: e,
				chainId: n.replace("eip155:", ""),
				nonce: r
			});
		},
		linkSmartWallet: async ({ message: e, signature: n, smartWalletType: r, smartWalletVersion: i }) => {
			let a;
			a = await t.linkSmartWallet({
				message: e,
				signature: n,
				smartWalletType: r,
				smartWalletVersion: i
			}), I((a = await K.refreshSessionAndUser() ?? a) || f || null);
		},
		loginWithSiwe: async ({ message: e, signature: n, captchaToken: r, disableSignup: i, walletClientType: a, connectorType: o }) => {
			let s, c = null;
			try {
				if (f) throw Error("User already authenticated");
				let l = new be(t, void 0, r, i, {
					message: e,
					signature: n,
					walletClientType: a,
					connectorType: o
				});
				t.startAuthFlow(l), B.current = "siwe", H.current = "login", k({ status: "submitting-signature" });
				let u = await t.authenticate();
				if ({user: c, isNewUser: s} = u, !c) throw Error("Authentication failed - no user returned");
			} catch (e) {
				throw l(P, "login", "onError", e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), k({
					status: "error",
					error: e
				}), e;
			}
			return I(c), v(s || !1), R(!0), k({ status: "done" }), H.current = null, B.current = null, {
				user: c,
				isNewUser: s || !1
			};
		},
		linkWithSiwe: async ({ message: e, signature: n, chainId: r, walletClientType: i, connectorType: a }) => {
			let o;
			W("siwe");
			let s = null;
			try {
				k({ status: "submitting-signature" }), o = await t.linkWithSiwe({
					message: e,
					signature: n,
					chainId: r,
					walletClientType: i,
					connectorType: a
				}), o = await K.refreshSessionAndUser() ?? o, k({ status: "done" }), (s = Et(o) || null) && l(P, "linkAccount", "onSuccess", {
					user: o,
					linkMethod: "siwe",
					linkedAccount: s
				});
			} catch (e) {
				throw l(P, "linkAccount", "onError", e.privyErrorCode || z.FAILED_TO_LINK_ACCOUNT, { linkMethod: "siwe" }), H.current = null, B.current = null, k({
					status: "error",
					error: e
				}), e;
			}
			let c = o || f;
			return I(c || null), H.current = null, B.current = null, {
				user: c,
				linkedAccount: s
			};
		},
		refreshSessionAndUser: async () => {
			let e = await t.getAuthenticatedUser();
			return R(!!e), I(e), e;
		},
		walletProxy: A,
		createAnalyticsEvent: ({ eventName: e, payload: n, timestamp: r }) => t.createAnalyticsEvent({
			eventName: e,
			payload: n,
			timestamp: r
		}),
		acceptTerms: async () => {
			let e = await t.acceptTerms();
			return I(e), e;
		},
		getUsdTokenPrice: (e) => t.getUsdTokenPrice(e),
		getUsdPriceForSol: () => t.getUsdPriceForSol(),
		getSplTokenMetadata: (e) => t.getSplTokenMetadata(e),
		recoverEmbeddedWallet: jt,
		setReadyToTrue: (e) => {
			u(!0), Ee?.(e);
		},
		updateWallets: () => Ct(),
		fundWallet: async (e, t) => {
			let n = "FundingMethodSelectionScreen";
			return new Promise(((i, a) => {
				M({ funding: { ...et({
					address: e,
					appConfig: r,
					fundWalletConfig: t,
					methodScreen: n,
					onComplete: i,
					onError: a
				}) } }), U(n);
			}));
		},
		openModal: U,
		requestFarcasterSignerStatus: async (e) => {
			let n = await O(), r = f?.linkedAccounts.find(((e) => e.type === "wallet" && e.walletClientType === "privy"));
			if (!n) throw Error("Must have valid access token to connect with Farcaster");
			if (!A || !r) throw Error("Must have an embedded wallet to use Farcaster signers");
			if (!f?.farcaster?.fid) throw Error("Must have Farcaster account to use Farcaster signers");
			let i = await t.requestFarcasterSignerStatus(e);
			return i.status === "approved" && I(await t.getAuthenticatedUser() || f || null), i;
		},
		connectCoinbaseSmartWallet: async () => {
			r.externalWallets.coinbaseWallet.config.preference = {
				...r.externalWallets.coinbaseWallet.config.preference,
				options: "smartWalletOnly"
			};
			let e = t.connectors?.findWalletConnector("coinbase_wallet", "coinbase_smart_wallet") || t.connectors?.findWalletConnector("coinbase_wallet", "coinbase_wallet");
			if (e) return e.updateConnectionPreference("smartWalletOnly"), mt(e);
			await pt("coinbase_wallet", "coinbase_smart_wallet");
		},
		connectBaseAccount: async () => {
			let e = t.connectors?.findWalletConnector("base_account", "base_account");
			if (e) return mt(e);
			await pt("base_account", "base_account");
		},
		initiateAccountTransfer: async ({ nonce: e, account: n, accountType: r, externalWalletMetadata: i, telegramAuthResult: a, telegramWebAppData: o, farcasterEmbeddedAddress: s, oAuthUserInfo: c }) => {
			let l = await t.sendAccountTransferRequest({
				nonce: e,
				account: n,
				accountType: r,
				externalWalletMetadata: i,
				telegramAuthResult: a,
				telegramWebAppData: o,
				farcasterEmbeddedAddress: s,
				oAuthUserInfo: c
			});
			return I(l), l;
		},
		inProgressAuthFlowRef: H,
		inProgressLoginOrLinkMethodRef: B
	}, Pt = t.authFlow instanceof Ei, { siteKey: Ft, enabledProvider: It } = r.captcha, Lt = !r.headless && It && !F && (c || Pt);
	/*#__PURE__*/ return (0, Y.jsx)(Nt.Provider, {
		value: !0,
		children: /*#__PURE__*/ (0, Y.jsx)(Ie.Provider, {
			value: kt,
			children: /*#__PURE__*/ (0, Y.jsx)(ee.Provider, {
				value: P,
				children: /*#__PURE__*/ (0, Y.jsx)(Ci, {
					appId: r.id,
					captchaSiteKey: Ft,
					enabledCaptchaProvider: It,
					children: /*#__PURE__*/ (0, Y.jsxs)(He.Provider, {
						value: K,
						children: [
							/*#__PURE__*/ (0, Y.jsx)(wt, { children: /*#__PURE__*/ (0, Y.jsxs)(Ae, {
								data: j,
								setModalData: M,
								setInitialScreen: x,
								initialScreen: y,
								authenticated: F,
								open: i,
								children: [
									e.children,
									/*#__PURE__*/ (0, Y.jsx)(Wa, { customAuth: r.customAuth }),
									Lt && /*#__PURE__*/ (0, Y.jsx)(Mi, { delayedExecution: !1 }),
									/*#__PURE__*/ (0, Y.jsx)(Qi, {}),
									/*#__PURE__*/ (0, Y.jsx)(Za, {}),
									/*#__PURE__*/ (0, Y.jsx)(Fa, { disabled: r.embeddedWallets.disableAutomaticMigration }),
									/*#__PURE__*/ (0, Y.jsx)(qt, { palette: r.appearance.palette || {} }),
									!r.render.standalone && /*#__PURE__*/ (0, Y.jsx)(qi, { open: i })
								]
							}) }),
							/*#__PURE__*/ (0, Y.jsx)(ma, {
								appId: e.appId,
								appClientId: e.clientId,
								clientAnalyticsId: t.clientAnalyticsId,
								origin: t.apiUrl,
								mfaMethods: f?.mfaMethods,
								mfaPromise: Fe,
								mfaSubmitPromise: Re,
								onLoad: _e,
								onLoadFailed: () => null
							}),
							r.loginConfig.telegramHasHmacCredentials && r.loginConfig.telegramAuthConfiguration && /*#__PURE__*/ (0, Y.jsx)(bt, {
								$if: !0,
								children: /*#__PURE__*/ (0, Y.jsx)(Zi, {
									scriptHost: e.apiUrl || "https://auth.privy.io",
									botUsername: r.loginConfig.telegramAuthConfiguration.botName
								})
							})
						]
					})
				})
			})
		})
	});
}, $a = ({ config: e, ...t }) => {
	Tt(), function() {
		if (typeof window > "u") return;
		let e = ["localhost", "127.0.0.1"].includes(window.location.hostname), t = window.location.protocol === "https:" || window.location.protocol === "chrome-extension:";
		if (!e && !t) throw new L("Embedded wallet is only available over HTTPS");
	}(), function(e) {
		if (typeof e != "string" || e.length !== 25) throw new L("Cannot initialize the Privy provider with an invalid Privy app ID");
	}(t.appId), ue(t);
	let n = (0, J.useMemo)((() => new o({
		appId: t.appId,
		clientId: t.clientId,
		storage: V,
		baseUrl: t.apiUrl,
		sdkVersion: "react-auth:3.52.2"
	})), []), r = w(), i = Object.assign({}, e);
	/*#__PURE__*/ return (0, Y.jsx)(P, {
		client: n,
		legacyClient: r,
		appClientId: t.clientId,
		clientConfig: i,
		children: /*#__PURE__*/ (0, Y.jsx)(D, {
			configPlugins: e?.plugins,
			children: /*#__PURE__*/ (0, Y.jsx)(Qa, {
				...t,
				client: r,
				privy: n
			})
		})
	});
}, eo = (e) => {
	_("login", e);
	let t = wi(), n = Me(), { ready: r, user: i } = Ee(), { initLoginWithHeadlessOAuth: a, loginWithHeadlessOAuth: o, oAuthState: s, setOAuthState: c, isHeadlessOAuthLoading: l } = F(), u = (0, J.useCallback)((async (e) => {
		try {
			let n = await Ti(t);
			return await a(e.provider, n, e.disableSignup);
		} catch (e) {
			throw c({
				status: "error",
				error: e
			}), e;
		}
	}), [a, t]), d = (0, J.useCallback)((async () => {
		let e = gi();
		try {
			if (!e.inProgress) throw Error("Cannot login with OAuth because no OAuth flow is in progress");
			let t = e.provider;
			if (Ge(t)) {
				if (i && i.linkedAccounts.some(((e) => e.type === t))) return console.warn("User is already logged in with this OAuth provider"), i;
			} else if (i && t in i && i[t]) return console.warn("User is already logged in with this OAuth provider"), i;
			if (e.popupFlow) return;
		} catch (e) {
			throw c({
				status: "error",
				error: e
			}), e;
		}
		try {
			return await o(e);
		} catch (e) {
			throw c({
				status: "error",
				error: e
			}), e;
		} finally {
			_i();
		}
	}), [o]);
	return (0, J.useEffect)((() => {
		let e = gi();
		r && n && e.inProgress && !e.withPrivyUi && !e.popupFlow && d().catch((() => {}));
	}), [r, n]), {
		initOAuth: u,
		loading: l,
		state: s
	};
}, to = (e) => {
	let t = f(e), n = wi(), { emailOtpState: r, setEmailOtpState: i, initLoginWithEmail: a, loginWithCode: o } = F();
	return {
		sendCode: (0, J.useCallback)((async ({ email: e, disableSignup: r }) => {
			try {
				if (!e) throw Error("Email required to send OTP code");
				let t = await Ti(n);
				return await a({
					email: e,
					captchaToken: t,
					disableSignup: r,
					withPrivyUi: !1
				});
			} catch (e) {
				throw i({
					status: "error",
					error: e
				}), t.current?.onError?.(e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
		}), [a, n]),
		loginWithCode: (0, J.useCallback)((async ({ code: e }) => {
			try {
				let { user: n, isNewUser: r, wasAlreadyAuthenticated: i, linkedAccount: a } = await o(e);
				t.current?.onComplete?.({
					user: n,
					isNewUser: r,
					wasAlreadyAuthenticated: i,
					loginMethod: "email",
					loginAccount: a
				});
			} catch (e) {
				throw i({
					status: "error",
					error: e
				}), t.current?.onError?.(e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
		}), [o]),
		state: r
	};
}, no = (e) => {
	let t = f(e), n = wi(), { initLoginWithPasskey: r, loginWithPasskey: i, passkeyAuthState: a, setPasskeyAuthState: o } = F();
	return {
		loginWithPasskey: (0, J.useCallback)((async (e) => {
			try {
				let a = await Ti(n);
				await r({
					captchaToken: a,
					withPrivyUi: !1
				});
				let { user: o, isNewUser: s, wasAlreadyAuthenticated: c, loginAccount: l } = await i(e);
				t.current?.onComplete?.({
					user: o,
					isNewUser: s,
					wasAlreadyAuthenticated: c,
					loginMethod: "passkey",
					loginAccount: l
				});
			} catch (e) {
				throw o({
					status: "error",
					error: e
				}), t.current?.onError?.(e.privyErrorCode || z.UNKNOWN_AUTH_ERROR), e;
			}
		}), [i, n]),
		state: a
	};
}, ro = (e) => {
	let t = f(e), { initLinkWithPasskey: n, linkWithPasskey: r, passkeyAuthState: i, setPasskeyAuthState: a } = F();
	return {
		linkWithPasskey: (0, J.useCallback)((async (e) => {
			try {
				await n();
				let i = await r(e);
				if (!i) throw Error("Error, user not found");
				let a = i.linkedAccounts.filter(((e) => e.type === "passkey")).sort(((e, t) => t.latestVerifiedAt.getTime() - e.latestVerifiedAt.getTime()))[0];
				t.current?.onSuccess?.({
					user: i,
					linkMethod: "passkey",
					linkedAccount: a
				});
			} catch (e) {
				throw a({
					status: "error",
					error: e
				}), t.current?.onError?.(e.privyErrorCode || z.UNKNOWN_AUTH_ERROR, { linkMethod: "passkey" }), e;
			}
		}), [r]),
		state: i
	};
};
export { Na as A, Ba as C, ka as D, Da as E, Di as O, ro as S, Aa as T, ta as _, ra as a, wi as b, oa as c, Sa as d, no as f, _i as g, X as h, bi as i, Ia as j, Li as k, aa as l, $a as m, Va as n, to as o, ia as p, sa as r, Si as s, eo as t, na as u, ba as v, Ra as w, qa as x, xa as y };
