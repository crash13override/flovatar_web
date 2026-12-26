import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { F as n, I as r, M as i, P as a, m as o, p as s, u as c } from "./keyboard-TolTWQEP.js";
import { o as l } from "./use-resolve-button-type-CmrHy17d.js";
import { _ as u } from "./portal-YJTa2IEt.js";
import { _ as d, g as f, h as p, l as m, n as h, o as g, p as _, u as v, y } from "./floating-ui.react-B88Lo8zn.js";
// node_modules/@headlessui/react/dist/hooks/use-element-size.js
var b = /* @__PURE__ */ e(t(), 1);
function x(e) {
	if (e === null) return {
		width: 0,
		height: 0
	};
	let { width: t, height: n } = e.getBoundingClientRect();
	return {
		width: t,
		height: n
	};
}
function S(e, t, n = !1) {
	let [i, o] = (0, b.useState)(() => x(t));
	return a(() => {
		if (!t || !e) return;
		let n = r();
		return n.requestAnimationFrame(function e() {
			n.requestAnimationFrame(e), o((e) => {
				let n = x(t);
				return n.width === e.width && n.height === e.height ? e : n;
			});
		}), () => {
			n.dispose();
		};
	}, [t, e]), n ? {
		width: `${i.width}px`,
		height: `${i.height}px`
	} : i;
}
// node_modules/@headlessui/react/dist/components/mouse.js
var C = ((e) => (e[e.Left = 0] = "Left", e[e.Right = 2] = "Right", e))(C || {});
// node_modules/@headlessui/react/dist/hooks/use-handle-toggle.js
function w(e) {
	let t = (0, b.useRef)(null);
	return {
		onPointerDown: i((n) => {
			t.current = n.pointerType, !l(n.currentTarget) && n.pointerType === "mouse" && n.button === C.Left && (n.preventDefault(), e(n));
		}),
		onClick: i((n) => {
			t.current !== "mouse" && (l(n.currentTarget) || e(n));
		})
	};
}
// node_modules/@headlessui/react/dist/hooks/use-quick-release.js
var T = ((e) => (e[e.Ignore = 0] = "Ignore", e[e.Select = 1] = "Select", e[e.Close = 2] = "Close", e))(T || {}), E = {
	Ignore: { kind: 0 },
	Select: (e) => ({
		kind: 1,
		target: e
	}),
	Close: { kind: 2 }
}, D = 200, O = 5;
function k(e, { trigger: t, action: n, close: r, select: i }) {
	let a = (0, b.useRef)(null), s = (0, b.useRef)(null), l = (0, b.useRef)(null);
	u(e && t !== null, "pointerdown", (e) => {
		o(e?.target) && t != null && t.contains(e.target) && (s.current = e.x, l.current = e.y, a.current = e.timeStamp);
	}), u(e && t !== null, "pointerup", (e) => {
		let t = a.current;
		if (t === null || (a.current = null, !c(e.target)) || Math.abs(e.x - (s.current ?? e.x)) < O && Math.abs(e.y - (l.current ?? e.y)) < O) return;
		let o = n(e);
		switch (o.kind) {
			case 0: return;
			case 1:
				e.timeStamp - t > D && (i(o.target), r());
				break;
			case 2: r();
		}
	}, { capture: !0 });
}
// node_modules/@headlessui/react/dist/hooks/use-tracked-pointer.js
function A(e) {
	return [e.screenX, e.screenY];
}
function j() {
	let e = (0, b.useRef)([-1, -1]);
	return {
		wasMoved(t) {
			let n = A(t);
			return e.current[0] === n[0] && e.current[1] === n[1] ? !1 : (e.current = n, !0);
		},
		update(t) {
			e.current = A(t);
		}
	};
}
// node_modules/@headlessui/react/dist/internal/floating.js
var M = (0, b.createContext)({
	styles: void 0,
	setReference: () => {},
	setFloating: () => {},
	getReferenceProps: () => ({}),
	getFloatingProps: () => ({}),
	slot: {}
});
M.displayName = "FloatingContext";
var N = (0, b.createContext)(null);
N.displayName = "PlacementContext";
function P(e) {
	return (0, b.useMemo)(() => e ? typeof e == "string" ? { to: e } : e : null, [e]);
}
function F() {
	return (0, b.useContext)(M).setReference;
}
function I() {
	return (0, b.useContext)(M).getReferenceProps;
}
function L() {
	let { getFloatingProps: e, slot: t } = (0, b.useContext)(M);
	return (0, b.useCallback)((...n) => Object.assign({}, e(...n), { "data-anchor": t.anchor }), [e, t]);
}
function R(e = null) {
	e === !1 && (e = null), typeof e == "string" && (e = { to: e });
	let t = (0, b.useContext)(N), n = (0, b.useMemo)(() => e, [JSON.stringify(e, (e, t) => t?.outerHTML ?? t)]);
	a(() => {
		t?.(n ?? null);
	}, [t, n]);
	let r = (0, b.useContext)(M);
	return (0, b.useMemo)(() => [r.setFloating, e ? r.styles : {}], [
		r.setFloating,
		e,
		r.styles
	]);
}
var z = 4;
function B({ children: e, enabled: t = !0 }) {
	let [n, r] = (0, b.useState)(null), [o, c] = (0, b.useState)(0), l = (0, b.useRef)(null), [u, x] = (0, b.useState)(null);
	V(u);
	let S = t && n !== null && u !== null, { to: C = "bottom", gap: w = 0, offset: T = 0, padding: E = 0, inner: D } = H(n, u), [O, k = "center"] = C.split(" ");
	a(() => {
		S && c(0);
	}, [S]);
	let { refs: A, floatingStyles: j, context: P } = g({
		open: S,
		placement: O === "selection" ? k === "center" ? "bottom" : `bottom-${k}` : k === "center" ? `${O}` : `${O}-${k}`,
		strategy: "absolute",
		transform: !1,
		middleware: [
			p({
				mainAxis: O === "selection" ? 0 : w,
				crossAxis: T
			}),
			f({ padding: E }),
			O !== "selection" && _({ padding: E }),
			O === "selection" && D ? h({
				...D,
				padding: E,
				overflowRef: l,
				offset: o,
				minItemsVisible: z,
				referenceOverflowThreshold: E,
				onFallbackChange(e) {
					if (!e) return;
					let t = P.elements.floating;
					if (!t) return;
					let n = parseFloat(getComputedStyle(t).scrollPaddingBottom) || 0, r = Math.min(z, t.childElementCount), i = 0, a = 0;
					for (let e of P.elements.floating?.childNodes ?? []) if (s(e)) {
						let o = e.offsetTop, s = o + e.clientHeight + n, c = t.scrollTop, l = c + t.clientHeight;
						if (o >= c && s <= l) r--;
						else {
							a = Math.max(0, Math.min(s, l) - Math.max(o, c)), i = e.clientHeight;
							break;
						}
					}
					r >= 1 && c((e) => {
						let t = i * r - a + n;
						return e >= t ? e : t;
					});
				}
			}) : null,
			d({
				padding: E,
				apply({ availableWidth: e, availableHeight: t, elements: n }) {
					Object.assign(n.floating.style, {
						overflow: "auto",
						maxWidth: `${e}px`,
						maxHeight: `min(var(--anchor-max-height, 100vh), ${t}px)`
					});
				}
			})
		].filter(Boolean),
		whileElementsMounted: y
	}), [F = O, I = k] = P.placement.split("-");
	O === "selection" && (F = "selection");
	let L = (0, b.useMemo)(() => ({ anchor: [F, I].filter(Boolean).join(" ") }), [F, I]), R = m(P, {
		overflowRef: l,
		onChange: c
	}), { getReferenceProps: B, getFloatingProps: U } = v([R]), W = i((e) => {
		x(e), A.setFloating(e);
	});
	return b.createElement(N.Provider, { value: r }, b.createElement(M.Provider, { value: {
		setFloating: W,
		setReference: A.setReference,
		styles: j,
		getReferenceProps: B,
		getFloatingProps: U,
		slot: L
	} }, e));
}
function V(e) {
	a(() => {
		if (!e) return;
		let t = new MutationObserver(() => {
			let t = window.getComputedStyle(e).maxHeight, n = parseFloat(t);
			if (isNaN(n)) return;
			let r = parseInt(t);
			isNaN(r) || n !== r && (e.style.maxHeight = `${Math.ceil(n)}px`);
		});
		return t.observe(e, {
			attributes: !0,
			attributeFilter: ["style"]
		}), () => {
			t.disconnect();
		};
	}, [e]);
}
function H(e, t) {
	let n = U(e?.gap ?? "var(--anchor-gap, 0)", t), r = U(e?.offset ?? "var(--anchor-offset, 0)", t), i = U(e?.padding ?? "var(--anchor-padding, 0)", t);
	return {
		...e,
		gap: n,
		offset: r,
		padding: i
	};
}
function U(e, t, r = void 0) {
	let o = n(), s = i((e, t) => {
		if (e == null) return [r, null];
		if (typeof e == "number") return [e, null];
		if (typeof e == "string") {
			if (!t) return [r, null];
			let n = G(e, t);
			return [n, (r) => {
				let i = W(e);
				{
					let a = i.map((e) => window.getComputedStyle(t).getPropertyValue(e));
					o.requestAnimationFrame(function s() {
						o.nextFrame(s);
						let c = !1;
						for (let [e, n] of i.entries()) {
							let r = window.getComputedStyle(t).getPropertyValue(n);
							if (a[e] !== r) {
								a[e] = r, c = !0;
								break;
							}
						}
						if (!c) return;
						let l = G(e, t);
						n !== l && (r(l), n = l);
					});
				}
				return o.dispose;
			}];
		}
		return [r, null];
	}), c = (0, b.useMemo)(() => s(e, t)[0], [e, t]), [l = c, u] = (0, b.useState)();
	return a(() => {
		let [n, r] = s(e, t);
		if (u(n), r) return r(u);
	}, [e, t]), l;
}
function W(e) {
	let t = /var\((.*)\)/.exec(e);
	if (t) {
		let e = t[1].indexOf(",");
		if (e === -1) return [t[1]];
		let n = t[1].slice(0, e).trim(), r = t[1].slice(e + 1).trim();
		return r ? [n, ...W(r)] : [n];
	}
	return [];
}
function G(e, t) {
	let n = document.createElement("div");
	t.appendChild(n), n.style.setProperty("margin-top", "0px", "important"), n.style.setProperty("margin-top", e, "important");
	let r = parseFloat(window.getComputedStyle(n).marginTop) || 0;
	return t.removeChild(n), r;
}
// node_modules/@headlessui/react/dist/utils/calculate-active-index.js
function K(e) {
	throw Error("Unexpected object: " + e);
}
var q = ((e) => (e[e.First = 0] = "First", e[e.Previous = 1] = "Previous", e[e.Next = 2] = "Next", e[e.Last = 3] = "Last", e[e.Specific = 4] = "Specific", e[e.Nothing = 5] = "Nothing", e))(q || {});
function J(e, t) {
	let n = t.resolveItems();
	if (n.length <= 0) return null;
	let r = t.resolveActiveIndex(), i = r ?? -1;
	switch (e.focus) {
		case 0:
			for (let e = 0; e < n.length; ++e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 1:
			i === -1 && (i = n.length);
			for (let e = i - 1; e >= 0; --e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 2:
			for (let e = i + 1; e < n.length; ++e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 3:
			for (let e = n.length - 1; e >= 0; --e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 4:
			for (let r = 0; r < n.length; ++r) if (t.resolveId(n[r], r, n) === e.id) return r;
			return r;
		case 5: return null;
		default: K(e);
	}
}
// node_modules/@headlessui/react/dist/utils/element-movement.js
var Y = {
	Idle: { kind: "Idle" },
	Tracked: (e) => ({
		kind: "Tracked",
		position: e
	}),
	Moved: { kind: "Moved" }
};
function X(e) {
	let t = e.getBoundingClientRect();
	return `${t.x},${t.y}`;
}
function Z(e, t, n) {
	let i = r();
	if (t.kind === "Tracked") {
		let r = function() {
			a !== X(e) && (i.dispose(), n());
		}, { position: a } = t, o = new ResizeObserver(r);
		o.observe(e), i.add(() => o.disconnect()), i.addEventListener(window, "scroll", r, { passive: !0 }), i.addEventListener(window, "resize", r);
	}
	return () => i.dispose();
}
// node_modules/@headlessui/react/dist/utils/get-text-value.js
var Q = /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;
function $(e) {
	let t = e.innerText ?? "", n = e.cloneNode(!0);
	if (!s(n)) return t;
	let r = !1;
	for (let e of n.querySelectorAll("[hidden],[aria-hidden],[role=\"img\"]")) e.remove(), r = !0;
	let i = r ? n.innerText ?? "" : t;
	return Q.test(i) && (i = i.replace(Q, "")), i;
}
function ee(e) {
	let t = e.getAttribute("aria-label");
	if (typeof t == "string") return t.trim();
	let n = e.getAttribute("aria-labelledby");
	if (n) {
		let e = n.split(" ").map((e) => {
			let t = document.getElementById(e);
			if (t) {
				let e = t.getAttribute("aria-label");
				return typeof e == "string" ? e.trim() : $(t).trim();
			}
			return null;
		}).filter(Boolean);
		if (e.length > 0) return e.join(", ");
	}
	return $(e).trim();
}
// node_modules/@headlessui/react/dist/hooks/use-text-value.js
function te(e) {
	let t = (0, b.useRef)(""), n = (0, b.useRef)("");
	return i(() => {
		let r = e.current;
		if (!r) return "";
		let i = r.innerText;
		if (t.current === i) return n.current;
		let a = ee(r).trim().toLowerCase();
		return t.current = i, n.current = a, a;
	});
}
export { S as _, q as a, F as c, I as d, P as f, w as g, E as h, Z as i, R as l, k as m, X as n, J as o, j as p, Y as r, B as s, te as t, L as u };
