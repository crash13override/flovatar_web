import { o as e, t } from "./rolldown-runtime-Dio7Ijwn.js";
import { n, t as r } from "./dist-Bt2QReYG.js";
import { n as i } from "./jsx-runtime-DGf0nAQJ.js";
import { t as a } from "./react-dom-AYXXukc-.js";
import { B as o, C as s, F as c, H as l, I as u, L as d, M as f, N as p, O as ee, P as m, T as h, V as g, _ as te, a as ne, d as re, h as ie, o as _, p as ae, u as v, z as y } from "./keyboard-TolTWQEP.js";
// node_modules/@headlessui/react/dist/utils/default-map.js
var b = /* @__PURE__ */ e(i(), 1), x = class extends Map {
	constructor(e) {
		super(), this.factory = e;
	}
	get(e) {
		let t = super.get(e);
		return t === void 0 && (t = this.factory(e), this.set(e, t)), t;
	}
}, oe = Object.defineProperty, se = (e, t, n) => t in e ? oe(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ce = (e, t, n) => (se(e, typeof t == "symbol" ? t : t + "", n), n), S = (e, t, n) => {
	if (!t.has(e)) throw TypeError("Cannot " + n);
}, C = (e, t, n) => (S(e, t, "read from private field"), n ? n.call(e) : t.get(e)), w = (e, t, n) => {
	if (t.has(e)) throw TypeError("Cannot add the same private member more than once");
	t instanceof WeakSet ? t.add(e) : t.set(e, n);
}, le = (e, t, n, r) => (S(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), T, E, D, O = class {
	constructor(e) {
		w(this, T, {}), w(this, E, new x(() => /* @__PURE__ */ new Set())), w(this, D, /* @__PURE__ */ new Set()), ce(this, "disposables", u()), le(this, T, e), l.isServer && this.disposables.microTask(() => {
			this.dispose();
		});
	}
	dispose() {
		this.disposables.dispose();
	}
	get state() {
		return C(this, T);
	}
	subscribe(e, t) {
		if (l.isServer) return () => {};
		let n = {
			selector: e,
			callback: t,
			current: e(C(this, T))
		};
		return C(this, D).add(n), this.disposables.add(() => {
			C(this, D).delete(n);
		});
	}
	on(e, t) {
		return l.isServer ? () => {} : (C(this, E).get(e).add(t), this.disposables.add(() => {
			C(this, E).get(e).delete(t);
		}));
	}
	send(e) {
		let t = this.reduce(C(this, T), e);
		if (t !== C(this, T)) {
			le(this, T, t);
			for (let e of C(this, D)) {
				let t = e.selector(C(this, T));
				k(e.current, t) || (e.current = t, e.callback(t));
			}
			for (let t of C(this, E).get(e.type)) t(C(this, T), e);
		}
	}
};
T = /* @__PURE__ */ new WeakMap(), E = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new WeakMap();
function k(e, t) {
	return Object.is(e, t) ? !0 : typeof e != "object" || !e || typeof t != "object" || !t ? !1 : Array.isArray(e) && Array.isArray(t) ? e.length === t.length && A(e[Symbol.iterator](), t[Symbol.iterator]()) : e instanceof Map && t instanceof Map || e instanceof Set && t instanceof Set ? e.size === t.size && A(e.entries(), t.entries()) : j(e) && j(t) ? A(Object.entries(e)[Symbol.iterator](), Object.entries(t)[Symbol.iterator]()) : !1;
}
function A(e, t) {
	do {
		let n = e.next(), r = t.next();
		if (n.done && r.done) return !0;
		if (n.done || r.done || !Object.is(n.value, r.value)) return !1;
	} while (1);
}
function j(e) {
	if (Object.prototype.toString.call(e) !== "[object Object]") return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || Object.getPrototypeOf(t) === null;
}
function ue(e) {
	let [t, n] = e(), r = u();
	return (...e) => {
		t(...e), r.dispose(), r.microTask(n);
	};
}
// node_modules/@headlessui/react/dist/machines/stack-machine.js
var de = Object.defineProperty, fe = (e, t, n) => t in e ? de(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, M = (e, t, n) => (fe(e, typeof t == "symbol" ? t : t + "", n), n), N = ((e) => (e[e.Push = 0] = "Push", e[e.Pop = 1] = "Pop", e))(N || {}), pe = {
	0(e, t) {
		let n = t.id, r = e.stack, i = e.stack.indexOf(n);
		if (i !== -1) {
			let t = e.stack.slice();
			return t.splice(i, 1), t.push(n), r = t, {
				...e,
				stack: r
			};
		}
		return {
			...e,
			stack: [...e.stack, n]
		};
	},
	1(e, t) {
		let n = t.id, r = e.stack.indexOf(n);
		if (r === -1) return e;
		let i = e.stack.slice();
		return i.splice(r, 1), {
			...e,
			stack: i
		};
	}
}, me = class e extends O {
	constructor() {
		super(...arguments), M(this, "actions", {
			push: (e) => this.send({
				type: 0,
				id: e
			}),
			pop: (e) => this.send({
				type: 1,
				id: e
			})
		}), M(this, "selectors", {
			isTop: (e, t) => e.stack[e.stack.length - 1] === t,
			inStack: (e, t) => e.stack.includes(t)
		});
	}
	static new() {
		return new e({ stack: [] });
	}
	reduce(e, t) {
		return ee(t.type, pe, e, t);
	}
}, P = new x(() => me.new()), he = /* @__PURE__ */ t(((e) => {
	var t = i();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, a = t.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, i, u) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = i(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, r(o, e)) return t;
				var n = i(e);
				return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			i,
			u
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), ge = (/* @__PURE__ */ t(((e, t) => {
	t.exports = he();
})))();
function F(e, t, n = k) {
	return (0, ge.useSyncExternalStoreWithSelector)(f((t) => e.subscribe(_e, t)), f(() => e.state), f(() => e.state), f(t), n);
}
function _e(e) {
	return e;
}
// node_modules/@headlessui/react/dist/hooks/use-is-top-layer.js
function I(e, t) {
	let n = (0, b.useId)(), r = P.get(t), [i, a] = F(r, (0, b.useCallback)((e) => [r.selectors.isTop(e, n), r.selectors.inStack(e, n)], [r, n]));
	return m(() => {
		if (e) return r.actions.push(n), () => r.actions.pop(n);
	}, [
		r,
		e,
		n
	]), e ? !a || i : !1;
}
// node_modules/@headlessui/react/dist/hooks/use-inert-others.js
var L = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map();
function z(e) {
	let t = R.get(e) ?? 0;
	return R.set(e, t + 1), t === 0 && (L.set(e, {
		"aria-hidden": e.getAttribute("aria-hidden"),
		inert: e.inert
	}), e.setAttribute("aria-hidden", "true"), e.inert = !0), () => ve(e);
}
function ve(e) {
	let t = R.get(e) ?? 1;
	if (t === 1 ? R.delete(e) : R.set(e, t - 1), t !== 1) return;
	let n = L.get(e);
	n && (n["aria-hidden"] === null ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", n["aria-hidden"]), e.inert = n.inert, L.delete(e));
}
function ye(e, { allowed: t, disallowed: n } = {}) {
	let r = I(e, "inert-others");
	m(() => {
		if (!r) return;
		let e = u();
		for (let t of n?.() ?? []) t && e.add(z(t));
		let i = t?.() ?? [];
		for (let t of i) {
			if (!t) continue;
			let n = o(t);
			if (!n) continue;
			let r = t.parentElement;
			for (; r && r !== n.body;) {
				for (let t of r.children) i.some((e) => t.contains(e)) || e.add(z(t));
				r = r.parentElement;
			}
		}
		return e.dispose;
	}, [
		r,
		t,
		n
	]);
}
// node_modules/@headlessui/react/dist/hooks/use-on-disappear.js
function be(e, t, n) {
	let r = p((e) => {
		let t = e.getBoundingClientRect();
		t.x === 0 && t.y === 0 && t.width === 0 && t.height === 0 && n();
	});
	(0, b.useEffect)(() => {
		if (!e) return;
		let n = t === null ? null : ae(t) ? t : t.current;
		if (!n) return;
		let i = u();
		if (typeof ResizeObserver < "u") {
			let e = new ResizeObserver(() => r.current(n));
			e.observe(n), i.add(() => e.disconnect());
		}
		if (typeof IntersectionObserver < "u") {
			let e = new IntersectionObserver(() => r.current(n));
			e.observe(n), i.add(() => e.disconnect());
		}
		return () => i.dispose();
	}, [
		t,
		r,
		e
	]);
}
// node_modules/@headlessui/react/dist/utils/focus-management.js
var B = [
	"[contentEditable=true]",
	"[tabindex]",
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"iframe",
	"input:not([disabled])",
	"select:not([disabled])",
	"details>summary",
	"textarea:not([disabled])"
].map((e) => `${e}:not([tabindex='-1'])`).join(","), xe = ["[data-autofocus]"].map((e) => `${e}:not([tabindex='-1'])`).join(","), V = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e[e.AutoFocus = 64] = "AutoFocus", e))(V || {}), H = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(H || {}), Se = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(Se || {});
function U(e = document.body) {
	return e == null ? [] : Array.from(e.querySelectorAll(B)).sort((e, t) => Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)));
}
function Ce(e = document.body) {
	return e == null ? [] : Array.from(e.querySelectorAll(xe)).sort((e, t) => Math.sign((e.tabIndex || 2 ** 53 - 1) - (t.tabIndex || 2 ** 53 - 1)));
}
var W = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(W || {});
function G(e, t = 0) {
	return e !== o(e)?.body && ee(t, {
		0() {
			return e.matches(B);
		},
		1() {
			let t = e;
			for (; t !== null;) {
				if (t.matches(B)) return !0;
				t = t.parentElement;
			}
			return !1;
		}
	});
}
function we(e) {
	u().nextFrame(() => {
		let t = y(e);
		t && v(t) && !G(t, 0) && K(e);
	});
}
var Te = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(Te || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
	e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
	e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0));
function K(e) {
	e?.focus({ preventScroll: !0 });
}
var Ee = "textarea,input";
function De(e) {
	return (e?.matches)?.call(e, Ee) ?? !1;
}
function q(e, t = (e) => e) {
	return e.slice().sort((e, n) => {
		let r = t(e), i = t(n);
		if (r === null || i === null) return 0;
		let a = r.compareDocumentPosition(i);
		return a & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
	});
}
function Oe(e, t, n = e === null ? document.body : g(e)) {
	return J(U(n), t, { relativeTo: e });
}
function J(e, t, { sorted: n = !0, relativeTo: r = null, skipElements: i = [] } = {}) {
	let a = Array.isArray(e) ? e.length > 0 ? g(e[0]) : document : g(e), o = Array.isArray(e) ? n ? q(e) : e : t & 64 ? Ce(e) : U(e);
	i.length > 0 && o.length > 1 && (o = o.filter((e) => !i.some((t) => t != null && "current" in t ? t?.current === e : t === e))), r ??= a?.activeElement;
	let s = (() => {
		if (t & 5) return 1;
		if (t & 10) return -1;
		throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
	})(), c = (() => {
		if (t & 1) return 0;
		if (t & 2) return Math.max(0, o.indexOf(r)) - 1;
		if (t & 4) return Math.max(0, o.indexOf(r)) + 1;
		if (t & 8) return o.length - 1;
		throw Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
	})(), l = t & 32 ? { preventScroll: !0 } : {}, u = 0, d = o.length, f;
	do {
		if (u >= d || u + d <= 0) return 0;
		let e = c + u;
		if (t & 16) e = (e + d) % d;
		else {
			if (e < 0) return 3;
			if (e >= d) return 1;
		}
		f = o[e], f?.focus(l), u += s;
	} while (f !== y(f));
	return t & 6 && De(f) && f.select(), 2;
}
// node_modules/@headlessui/react/dist/utils/platform.js
function ke() {
	return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function Ae() {
	return /Android/gi.test(window.navigator.userAgent);
}
function je() {
	return ke() || Ae();
}
// node_modules/@headlessui/react/dist/hooks/use-document-event.js
function Y(e, t, n, r) {
	let i = p(n);
	(0, b.useEffect)(() => {
		if (!e) return;
		function n(e) {
			i.current(e);
		}
		return document.addEventListener(t, n, r), () => document.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
// node_modules/@headlessui/react/dist/hooks/use-window-event.js
function Me(e, t, n, r) {
	let i = p(n);
	(0, b.useEffect)(() => {
		if (!e) return;
		function n(e) {
			i.current(e);
		}
		return window.addEventListener(t, n, r), () => window.removeEventListener(t, n, r);
	}, [
		e,
		t,
		r
	]);
}
// node_modules/@headlessui/react/dist/hooks/use-outside-click.js
var Ne = 30;
function Pe(e, t, n) {
	let r = p(n), i = (0, b.useCallback)(function(e, n) {
		if (e.defaultPrevented) return;
		let i = n(e);
		if (i === null || !i.getRootNode().contains(i) || !i.isConnected) return;
		let a = function e(t) {
			return typeof t == "function" ? e(t()) : Array.isArray(t) || t instanceof Set ? t : [t];
		}(t);
		for (let t of a) if (t !== null && (t.contains(i) || e.composed && e.composedPath().includes(t))) return;
		return !G(i, W.Loose) && i.tabIndex !== -1 && e.preventDefault(), r.current(e, i);
	}, [r, t]), a = (0, b.useRef)(null);
	Y(e, "pointerdown", (e) => {
		je() || (a.current = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), Y(e, "pointerup", (e) => {
		if (je() || !a.current) return;
		let t = a.current;
		return a.current = null, i(e, () => t);
	}, !0);
	let o = (0, b.useRef)({
		x: 0,
		y: 0
	});
	Y(e, "touchstart", (e) => {
		o.current.x = e.touches[0].clientX, o.current.y = e.touches[0].clientY;
	}, !0), Y(e, "touchend", (e) => {
		let t = {
			x: e.changedTouches[0].clientX,
			y: e.changedTouches[0].clientY
		};
		if (!(Math.abs(t.x - o.current.x) >= Ne || Math.abs(t.y - o.current.y) >= Ne)) return i(e, () => v(e.target) ? e.target : null);
	}, !0), Me(e, "blur", (e) => i(e, () => te(window.document.activeElement) ? window.document.activeElement : null), !0);
}
// node_modules/@headlessui/react/dist/hooks/use-owner.js
r();
var Fe = /* @__PURE__ */ e(a(), 1);
function Ie(...e) {
	return (0, b.useMemo)(() => o(...e), [...e]);
}
// node_modules/@headlessui/react/dist/hooks/use-store.js
function Le(e) {
	return (0, b.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot);
}
// node_modules/@headlessui/react/dist/utils/store.js
function Re(e, t) {
	let n = e(), r = /* @__PURE__ */ new Set();
	return {
		getSnapshot() {
			return n;
		},
		subscribe(e) {
			return r.add(e), () => r.delete(e);
		},
		dispatch(e, ...i) {
			let a = t[e].call(n, ...i);
			a && (n = a, r.forEach((e) => e()));
		}
	};
}
// node_modules/@headlessui/react/dist/hooks/document-overflow/adjust-scrollbar-padding.js
function ze() {
	let e;
	return {
		before({ doc: t }) {
			let n = t.documentElement, r = t.defaultView ?? window;
			e = Math.max(0, r.innerWidth - n.clientWidth);
		},
		after({ doc: t, d: n }) {
			let r = t.documentElement, i = Math.max(0, r.clientWidth - r.offsetWidth), a = Math.max(0, e - i);
			n.style(r, "paddingRight", `${a}px`);
		}
	};
}
// node_modules/@headlessui/react/dist/hooks/document-overflow/handle-ios-locking.js
function Be() {
	return ke() ? { before({ doc: e, d: t, meta: n }) {
		function r(e) {
			for (let t of n().containers) for (let n of t()) if (n.contains(e)) return !0;
			return !1;
		}
		t.microTask(() => {
			if (window.getComputedStyle(e.documentElement).scrollBehavior !== "auto") {
				let n = u();
				n.style(e.documentElement, "scrollBehavior", "auto"), t.add(() => t.microTask(() => n.dispose()));
			}
			let n = window.scrollY ?? window.pageYOffset, i = null;
			t.addEventListener(e, "click", (t) => {
				if (v(t.target)) try {
					let n = t.target.closest("a");
					if (!n) return;
					let { hash: a } = new URL(n.href), o = e.querySelector(a);
					v(o) && !r(o) && (i = o);
				} catch {}
			}, !0), t.group((n) => {
				t.addEventListener(e, "touchstart", (e) => {
					if (n.dispose(), v(e.target) && ie(e.target)) {
						if (r(e.target)) {
							let t = e.target;
							for (; t.parentElement && r(t.parentElement);) t = t.parentElement;
							n.style(t, "overscrollBehavior", "contain");
						} else n.style(e.target, "touchAction", "none");
					}
				});
			}), t.addEventListener(e, "touchmove", (e) => {
				if (v(e.target)) {
					if (re(e.target)) return;
					if (r(e.target)) {
						let t = e.target;
						for (; t.parentElement && t.dataset.headlessuiPortal !== "" && !(t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth);) t = t.parentElement;
						t.dataset.headlessuiPortal === "" && e.preventDefault();
					} else e.preventDefault();
				}
			}, { passive: !1 }), t.add(() => {
				let e = window.scrollY ?? window.pageYOffset;
				n !== e && window.scrollTo(0, n), i && i.isConnected && (i.scrollIntoView({ block: "nearest" }), i = null);
			});
		});
	} } : {};
}
// node_modules/@headlessui/react/dist/hooks/document-overflow/prevent-scroll.js
function Ve() {
	return { before({ doc: e, d: t }) {
		t.style(e.documentElement, "overflow", "hidden");
	} };
}
// node_modules/@headlessui/react/dist/hooks/document-overflow/overflow-store.js
function He(e) {
	let t = {};
	for (let n of e) Object.assign(t, n(t));
	return t;
}
var X = Re(() => /* @__PURE__ */ new Map(), {
	PUSH(e, t) {
		let n = this.get(e) ?? {
			doc: e,
			count: 0,
			d: u(),
			meta: /* @__PURE__ */ new Set(),
			computedMeta: {}
		};
		return n.count++, n.meta.add(t), n.computedMeta = He(n.meta), this.set(e, n), this;
	},
	POP(e, t) {
		let n = this.get(e);
		return n && (n.count--, n.meta.delete(t), n.computedMeta = He(n.meta)), this;
	},
	SCROLL_PREVENT(e) {
		let t = {
			doc: e.doc,
			d: e.d,
			meta() {
				return e.computedMeta;
			}
		}, n = [
			Be(),
			ze(),
			Ve()
		];
		n.forEach(({ before: e }) => e?.(t)), n.forEach(({ after: e }) => e?.(t));
	},
	SCROLL_ALLOW({ d: e }) {
		e.dispose();
	},
	TEARDOWN({ doc: e }) {
		this.delete(e);
	}
});
X.subscribe(() => {
	let e = X.getSnapshot(), t = /* @__PURE__ */ new Map();
	for (let [n] of e) t.set(n, n.documentElement.style.overflow);
	for (let n of e.values()) {
		let e = t.get(n.doc) === "hidden", r = n.count !== 0;
		(r && !e || !r && e) && X.dispatch(n.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", n), n.count === 0 && X.dispatch("TEARDOWN", n);
	}
});
// node_modules/@headlessui/react/dist/hooks/document-overflow/use-document-overflow.js
function Ue(e, t, n = () => ({ containers: [] })) {
	let r = Le(X), i = t ? r.get(t) : void 0, a = i ? i.count > 0 : !1;
	return m(() => {
		if (t && e) return X.dispatch("PUSH", t, n), () => X.dispatch("POP", t, n);
	}, [e, t]), a;
}
// node_modules/@headlessui/react/dist/hooks/use-scroll-lock.js
function We(e, t, n = () => [document.body]) {
	Ue(I(e, "scroll-lock"), t, (e) => ({ containers: [...e.containers ?? [], n] }));
}
// node_modules/@headlessui/react/dist/hooks/use-flags.js
function Ge(e = 0) {
	let [t, n] = (0, b.useState)(e);
	return {
		flags: t,
		setFlag: (0, b.useCallback)((e) => n(e), []),
		addFlag: (0, b.useCallback)((e) => n((t) => t | e), []),
		hasFlag: (0, b.useCallback)((e) => (t & e) === e, [t]),
		removeFlag: (0, b.useCallback)((e) => n((t) => t & ~e), []),
		toggleFlag: (0, b.useCallback)((e) => n((t) => t ^ e), [])
	};
}
n !== void 0 && typeof globalThis < "u" && typeof Element < "u" && n?.env?.NODE_ENV === "test" && (Element == null ? void 0 : Element.prototype)?.getAnimations === void 0 && (Element.prototype.getAnimations = function() {
	return console.warn("Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.\nPlease install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.\n\nExample usage:\n```js\nimport { mockAnimationsApi } from 'jsdom-testing-mocks'\nmockAnimationsApi()\n```"), [];
});
var Ke = ((e) => (e[e.None = 0] = "None", e[e.Closed = 1] = "Closed", e[e.Enter = 2] = "Enter", e[e.Leave = 4] = "Leave", e))(Ke || {});
function qe(e) {
	let t = {};
	for (let n in e) e[n] === !0 && (t[`data-${n}`] = "");
	return t;
}
function Je(e, t, n, r) {
	let [i, a] = (0, b.useState)(n), { hasFlag: o, addFlag: s, removeFlag: l } = Ge(e && i ? 3 : 0), u = (0, b.useRef)(!1), d = (0, b.useRef)(!1), f = c();
	return m(() => {
		var i;
		if (e) {
			if (n && a(!0), !t) {
				n && s(3);
				return;
			}
			return (i = r?.start) == null || i.call(r, n), Ye(t, {
				inFlight: u,
				prepare() {
					d.current ? d.current = !1 : d.current = u.current, u.current = !0, !d.current && (n ? (s(3), l(4)) : (s(4), l(2)));
				},
				run() {
					d.current ? n ? (l(3), s(4)) : (l(4), s(3)) : n ? l(1) : s(1);
				},
				done() {
					var e;
					d.current && Qe(t) || (u.current = !1, l(7), n || a(!1), (e = r?.end) == null || e.call(r, n));
				}
			});
		}
	}, [
		e,
		n,
		t,
		f
	]), e ? [i, {
		closed: o(1),
		enter: o(2),
		leave: o(4),
		transition: o(2) || o(4)
	}] : [n, {
		closed: void 0,
		enter: void 0,
		leave: void 0,
		transition: void 0
	}];
}
function Ye(e, { prepare: t, run: n, done: r, inFlight: i }) {
	let a = u();
	return Ze(e, {
		prepare: t,
		inFlight: i
	}), a.nextFrame(() => {
		n(), a.requestAnimationFrame(() => {
			a.add(Xe(e, r));
		});
	}), a.dispose;
}
function Xe(e, t) {
	let n = u();
	if (!e) return n.dispose;
	let r = !1;
	n.add(() => {
		r = !0;
	});
	let i = e.getAnimations?.call(e).filter((e) => e instanceof CSSTransition) ?? [];
	return i.length === 0 ? (t(), n.dispose) : (Promise.allSettled(i.map((e) => e.finished)).then(() => {
		r || t();
	}), n.dispose);
}
function Ze(e, { inFlight: t, prepare: n }) {
	if (t != null && t.current) {
		n();
		return;
	}
	let r = e.style.transition;
	e.style.transition = "none", n(), e.offsetHeight, e.style.transition = r;
}
function Qe(e) {
	return (e.getAnimations?.call(e) ?? []).some((e) => e instanceof CSSTransition && e.playState !== "finished");
}
// node_modules/@headlessui/react/dist/internal/open-closed.js
var Z = (0, b.createContext)(null);
Z.displayName = "OpenClosedContext";
var $e = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))($e || {});
function et() {
	return (0, b.useContext)(Z);
}
function tt({ value: e, children: t }) {
	return b.createElement(Z.Provider, { value: e }, t);
}
function nt({ children: e }) {
	return b.createElement(Z.Provider, { value: null }, e);
}
// node_modules/@headlessui/react/dist/hooks/use-on-unmount.js
function Q(e) {
	let t = f(e), n = (0, b.useRef)(!1);
	(0, b.useEffect)(() => (n.current = !1, () => {
		n.current = !0, d(() => {
			n.current && t();
		});
	}), [t]);
}
// node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js
function rt() {
	let e = typeof document > "u";
	return "useSyncExternalStore" in b && ((e) => e.useSyncExternalStore)(b)(() => () => {}, () => !1, () => !e);
}
function it() {
	let e = rt(), [t, n] = b.useState(l.isHandoffComplete);
	return t && l.isHandoffComplete === !1 && n(!1), b.useEffect(() => {
		t !== !0 && n(!0);
	}, [t]), b.useEffect(() => l.handoff(), []), !e && t;
}
// node_modules/@headlessui/react/dist/internal/portal-force-root.js
var at = (0, b.createContext)(!1);
function ot() {
	return (0, b.useContext)(at);
}
function st(e) {
	return b.createElement(at.Provider, { value: e.force }, e.children);
}
// node_modules/@headlessui/react/dist/components/portal/portal.js
function ct(e) {
	let t = ot(), n = (0, b.useContext)(pt), [r, i] = (0, b.useState)(() => {
		if (!t && n !== null) return n.current ?? null;
		if (l.isServer) return null;
		let r = e?.getElementById("headlessui-portal-root");
		if (r) return r;
		if (e === null) return null;
		let i = e.createElement("div");
		return i.setAttribute("id", "headlessui-portal-root"), e.body.appendChild(i);
	});
	return (0, b.useEffect)(() => {
		r !== null && (e != null && e.body.contains(r) || e == null || e.body.appendChild(r));
	}, [r, e]), (0, b.useEffect)(() => {
		t || n !== null && i(n.current);
	}, [
		n,
		i,
		t
	]), r;
}
var lt = b.Fragment, ut = h(function(e, t) {
	let { ownerDocument: n = null, ...r } = e, i = (0, b.useRef)(null), a = _(ne((e) => {
		i.current = e;
	}), t), o = Ie(i.current), l = ct(n ?? o), u = (0, b.useContext)($), d = c(), f = it(), p = s();
	return Q(() => {
		var e;
		l && l.childNodes.length <= 0 && ((e = l.parentElement) == null || e.removeChild(l));
	}), !l || !f ? null : (0, Fe.createPortal)(b.createElement("div", {
		"data-headlessui-portal": "",
		ref: (e) => {
			d.dispose(), u && e && d.add(u.register(e));
		}
	}, p({
		ourProps: { ref: a },
		theirProps: r,
		slot: {},
		defaultTag: lt,
		name: "Portal"
	})), l);
});
function dt(e, t) {
	let n = _(t), { enabled: r = !0, ownerDocument: i, ...a } = e, o = s();
	return r ? b.createElement(ut, {
		...a,
		ownerDocument: i,
		ref: n
	}) : o({
		ourProps: { ref: n },
		theirProps: a,
		slot: {},
		defaultTag: lt,
		name: "Portal"
	});
}
var ft = b.Fragment, pt = (0, b.createContext)(null);
function mt(e, t) {
	let { target: n, ...r } = e, i = { ref: _(t) }, a = s();
	return b.createElement(pt.Provider, { value: n }, a({
		ourProps: i,
		theirProps: r,
		defaultTag: ft,
		name: "Popover.Group"
	}));
}
var $ = (0, b.createContext)(null);
function ht() {
	let e = (0, b.useContext)($), t = (0, b.useRef)([]), n = f((n) => (t.current.push(n), e && e.register(n), () => r(n))), r = f((n) => {
		let r = t.current.indexOf(n);
		r !== -1 && t.current.splice(r, 1), e && e.unregister(n);
	}), i = (0, b.useMemo)(() => ({
		register: n,
		unregister: r,
		portals: t
	}), [
		n,
		r,
		t
	]);
	return [t, (0, b.useMemo)(() => function({ children: e }) {
		return b.createElement($.Provider, { value: i }, e);
	}, [i])];
}
var gt = h(dt), _t = h(mt), vt = Object.assign(gt, { Group: _t });
export { I as A, we as C, K as D, J as E, ue as F, N as M, P as N, be as O, O as P, W as S, V as T, Y as _, it as a, q as b, $e as c, Je as d, qe as f, Me as g, Pe as h, st as i, F as j, ye as k, nt as l, Ie as m, vt as n, Q as o, We as p, ht as r, tt as s, _t as t, et as u, H as v, Oe as w, G as x, B as y };
