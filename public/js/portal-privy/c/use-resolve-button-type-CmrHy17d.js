import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { A as n, B as r, C as i, F as a, M as o, P as s, T as c, b as l, c as u, d, f, j as ee, l as te, o as ne, s as p } from "./keyboard-TolTWQEP.js";
// node_modules/react-aria/dist/private/utils/typeHelpers.mjs
function m(e) {
	return typeof e == "object" && !!e && "nodeType" in e && typeof e.nodeType == "number";
}
function h(e) {
	return typeof e == "object" && !!e && "window" in e && e.window === e;
}
function g(e) {
	return m(e) && e.nodeType === 9;
}
function _(e) {
	return m(e) && e.nodeType === 11 && "host" in e;
}
// node_modules/react-aria/dist/private/utils/domHelpers.mjs
var v = (e) => h(e) ? e.document : g(e) ? e : e?.ownerDocument ?? (typeof document < "u" ? document : void 0), y = (e) => v(e)?.defaultView ?? (typeof window < "u" ? window : void 0), b = !1;
function x() {
	return b;
}
// node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs
function S(e, t) {
	if (!x()) return t && e ? e.contains(t) : !1;
	if (!e || !t) return !1;
	let n = t;
	for (; n != null;) {
		if (n === e) return !0;
		n = typeof n.assignedElements != "function" && n.assignedSlot?.parentNode ? n.assignedSlot.parentNode : _(n) ? n.host : n.parentNode;
	}
	return !1;
}
var C = (e = document) => {
	if (!x()) return e.activeElement;
	let t = e.activeElement;
	for (; t && "shadowRoot" in t && t.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
};
function w(e) {
	if (x() && e.target instanceof Element && e.target.shadowRoot) {
		if ("composedPath" in e) return e.composedPath()[0] ?? null;
		if ("composedPath" in e.nativeEvent) return e.nativeEvent.composedPath()[0] ?? null;
	}
	return e.target;
}
// node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs
function re(e) {
	e.focus({ preventScroll: !0 });
}
// node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs
var T = /* @__PURE__ */ e(t(), 1), ie = typeof document < "u" ? T.useLayoutEffect : () => {};
// node_modules/react-aria/dist/private/interactions/utils.mjs
function E(e) {
	let t = e;
	return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t;
}
function ae(e, t) {
	Object.defineProperty(e, "target", { value: t }), Object.defineProperty(e, "currentTarget", { value: t });
}
function D(e) {
	let t = (0, T.useRef)({
		isFocused: !1,
		observer: null
	});
	return ie(() => {
		let e = t.current;
		return () => {
			e.observer &&= (e.observer.disconnect(), null);
		};
	}, []), (0, T.useCallback)((n) => {
		let r = w(n);
		if (r instanceof HTMLButtonElement || r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement || r instanceof HTMLSelectElement) {
			t.current.isFocused = !0;
			let n = r;
			n.addEventListener("focusout", (r) => {
				if (t.current.isFocused = !1, n.disabled) {
					let t = E(r);
					e?.(t);
				}
				t.current.observer && (t.current.observer.disconnect(), t.current.observer = null);
			}, { once: !0 }), t.current.observer = new MutationObserver(() => {
				if (t.current.isFocused && n.disabled) {
					t.current.observer?.disconnect();
					let e = n === C() ? null : C();
					n.dispatchEvent(new FocusEvent("blur", { relatedTarget: e })), n.dispatchEvent(new FocusEvent("focusout", {
						bubbles: !0,
						relatedTarget: e
					}));
				}
			}), t.current.observer.observe(n, {
				attributes: !0,
				attributeFilter: ["disabled"]
			});
		}
	}, [e]);
}
// node_modules/react-aria/dist/private/utils/platform.mjs
function O(e) {
	if (typeof window > "u" || window.navigator == null) return !1;
	let t = window.navigator.userAgentData?.brands;
	return Array.isArray(t) && t.some((t) => e.test(t.brand)) || e.test(window.navigator.userAgent);
}
function k(e) {
	return typeof window < "u" && window.navigator != null && e.test(window.navigator.userAgentData?.platform || window.navigator.platform);
}
function A(e) {
	let t = null;
	return () => (t ??= e(), t);
}
var j = A(function() {
	return k(/^Mac/i);
}), oe = A(function() {
	return k(/^iPhone/i);
}), se = A(function() {
	return k(/^iPad/i) || j() && navigator.maxTouchPoints > 1;
}), ce = A(function() {
	return oe() || se();
}), le = A(function() {
	return O(/AppleWebKit/i) && (ce() || !ue());
}), ue = A(function() {
	return O(/Chrome|CriOS|CrMo/i);
}), de = A(function() {
	return O(/Android/i);
});
// node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs
function fe(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : de() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
// node_modules/react-aria/dist/private/utils/openLink.mjs
function M(e, t, n = !0) {
	let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t, s = le() && j() && !se() ? new KeyboardEvent("keydown", {
		keyIdentifier: "Enter",
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o
	}) : new MouseEvent("click", {
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o,
		detail: 1,
		bubbles: !0,
		cancelable: !0
	});
	M.isOpening = n, re(e), e.dispatchEvent(s), M.isOpening = !1;
}
M.isOpening = !1;
// node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs
var N = null, P = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Map(), I = !1, L = !1, pe = {
	Tab: !0,
	Escape: !0
};
function R(e, t) {
	for (let n of P) n(e, t);
}
function me(e) {
	return !(e.metaKey || !j() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function z(e) {
	I = !0, !M.isOpening && me(e) && (N = "keyboard", R("keyboard", e));
}
function B(e) {
	N = "pointer", "pointerType" in e && e.pointerType, (e.type === "mousedown" || e.type === "pointerdown") && (I = !0, R("pointer", e));
}
function V(e) {
	!M.isOpening && fe(e) && (I = !0, N = "virtual");
}
function H(e) {
	let t = w(e), n = y(t), r = v(t);
	t === n ? L = !0 : t !== r && e.isTrusted && (!I && !L && (N = "virtual", R("virtual", e)), I = !1, L = !1);
}
function U() {
	I = !1, L = !0;
}
function W(e) {
	let t = C(v(w(e)));
	queueMicrotask(() => {
		C(v(w(e))) !== t && ge("keyboard");
	});
}
function G(e) {
	if (typeof window > "u" || typeof document > "u") return;
	let t = y(e), n = v(e);
	if (F.get(t)) return;
	let r = t.HTMLElement.prototype.focus;
	Reflect.defineProperty(t.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: function() {
			I = !0, r.apply(this, arguments);
		}
	}), n.addEventListener("keydown", z, !0), n.addEventListener("keyup", z, !0), n.addEventListener("click", V, !0), n.addEventListener("invalid", W, !0), t.addEventListener("focus", H, !0), t.addEventListener("blur", U, !1), typeof PointerEvent < "u" && (n.addEventListener("pointerdown", B, !0), n.addEventListener("pointermove", B, !0), n.addEventListener("pointerup", B, !0)), t.addEventListener("beforeunload", () => {
		K(e);
	}, { once: !0 }), F.set(t, { focus: r });
}
var K = (e, t) => {
	let n = y(e), r = v(e);
	t && r.removeEventListener("DOMContentLoaded", t), F.has(n) && (Reflect.defineProperty(n.HTMLElement.prototype, "focus", {
		configurable: !0,
		writable: !0,
		value: F.get(n).focus
	}), r.removeEventListener("keydown", z, !0), r.removeEventListener("keyup", z, !0), r.removeEventListener("click", V, !0), r.removeEventListener("invalid", W, !0), n.removeEventListener("focus", H, !0), n.removeEventListener("blur", U, !1), typeof PointerEvent < "u" && (r.removeEventListener("pointerdown", B, !0), r.removeEventListener("pointermove", B, !0), r.removeEventListener("pointerup", B, !0)), F.delete(n));
};
function he(e) {
	let t = v(e), n;
	return t.readyState === "loading" ? (n = () => {
		G(e);
	}, t.addEventListener("DOMContentLoaded", n)) : G(e), () => K(e, n);
}
typeof document < "u" && he();
function q() {
	return N !== "pointer";
}
function ge(e) {
	N = e, R(e, null);
}
var _e = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
function ve(e, t, n) {
	let r = n ? w(n) : void 0, i = v(r), a = y(r), o = a === void 0 ? HTMLInputElement : a.HTMLInputElement, s = a === void 0 ? HTMLTextAreaElement : a.HTMLTextAreaElement, c = a === void 0 ? HTMLElement : a.HTMLElement, l = a === void 0 ? KeyboardEvent : a.KeyboardEvent, u = C(i);
	return e = e || u instanceof o && !_e.has(u.type) || u instanceof s || u instanceof c && u.isContentEditable, !(e && t === "keyboard" && n instanceof l && !pe[n.key]);
}
function ye(e, t, n) {
	G(), (0, T.useEffect)(() => {
		if (n?.enabled === !1) return;
		let t = (t, r) => {
			ve(!!n?.isTextInput, t, r) && e(q());
		};
		return P.add(t), () => {
			P.delete(t);
		};
	}, t);
}
// node_modules/react-aria/dist/private/interactions/useFocus.mjs
function be(e) {
	let { isDisabled: t, onFocus: n, onBlur: r, onFocusChange: i } = e, a = (0, T.useCallback)((e) => {
		if (w(e) === e.currentTarget) return r && r(e), i && i(!1), !0;
	}, [r, i]), o = D(a), s = (0, T.useCallback)((e) => {
		let t = w(e), r = v(t), a = r ? C(r) : C();
		t === e.currentTarget && t === a && (n && n(e), i && i(!0), o(e));
	}, [
		i,
		n,
		o
	]);
	return { focusProps: {
		onFocus: !t && (n || i || r) ? s : void 0,
		onBlur: !t && (r || i) ? a : void 0
	} };
}
// node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs
function J() {
	let e = (0, T.useRef)(/* @__PURE__ */ new Map()), t = (0, T.useCallback)((t, n, r, i) => {
		let a = i?.once ? (...t) => {
			e.current.delete(r), r(...t);
		} : r;
		e.current.set(r, {
			type: n,
			eventTarget: t,
			fn: a,
			options: i
		}), t.addEventListener(n, a, i);
	}, []), n = (0, T.useCallback)((t, n, r, i) => {
		let a = e.current.get(r)?.fn || r;
		t.removeEventListener(n, a, i), e.current.delete(r);
	}, []), r = (0, T.useCallback)(() => {
		e.current.forEach((e, t) => {
			n(e.eventTarget, e.type, t, e.options);
		});
	}, [n]);
	return (0, T.useEffect)(() => r, [r]), {
		addGlobalListener: t,
		removeGlobalListener: n,
		removeAllGlobalListeners: r
	};
}
// node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs
function xe(e) {
	let { isDisabled: t, onBlurWithin: n, onFocusWithin: r, onFocusWithinChange: i } = e, a = (0, T.useRef)({ isFocusWithin: !1 }), { addGlobalListener: o, removeAllGlobalListeners: s } = J(), c = (0, T.useCallback)((e) => {
		S(e.currentTarget, w(e)) && a.current.isFocusWithin && !S(e.currentTarget, e.relatedTarget) && (a.current.isFocusWithin = !1, s(), n && n(e), i && i(!1));
	}, [
		n,
		i,
		a,
		s
	]), l = D(c), u = (0, T.useCallback)((e) => {
		if (!S(e.currentTarget, w(e))) return;
		let t = w(e), n = v(t), s = C(n);
		if (!a.current.isFocusWithin && s === t) {
			r && r(e), i && i(!0), a.current.isFocusWithin = !0, l(e);
			let t = e.currentTarget;
			o(n, "focus", (e) => {
				let r = w(e);
				if (a.current.isFocusWithin && !S(t, r)) {
					let e = new n.defaultView.FocusEvent("blur", { relatedTarget: r });
					ae(e, t);
					let i = E(e);
					c(i);
				}
			}, { capture: !0 });
		}
	}, [
		r,
		i,
		l,
		o,
		c
	]);
	return t ? { focusWithinProps: {
		onFocus: void 0,
		onBlur: void 0
	} } : { focusWithinProps: {
		onFocus: u,
		onBlur: c
	} };
}
// node_modules/react-aria/dist/private/focus/useFocusRing.mjs
function Se(e = {}) {
	let { autoFocus: t = !1, isTextInput: n, within: r } = e, i = (0, T.useRef)({
		isFocused: !1,
		isFocusVisible: t || q()
	}), [a, o] = (0, T.useState)(!1), [s, c] = (0, T.useState)(() => i.current.isFocused && i.current.isFocusVisible), l = (0, T.useCallback)(() => c(i.current.isFocused && i.current.isFocusVisible), []), u = (0, T.useCallback)((e) => {
		i.current.isFocused = e, i.current.isFocusVisible = q(), o(e), l();
	}, [l]);
	ye((e) => {
		i.current.isFocusVisible = e, l();
	}, [n, a], {
		enabled: a,
		isTextInput: n
	});
	let { focusProps: d } = be({
		isDisabled: r,
		onFocusChange: u
	}), { focusWithinProps: f } = xe({
		isDisabled: !r,
		onFocusWithinChange: u
	});
	return {
		isFocused: a,
		isFocusVisible: s,
		focusProps: r ? f : d
	};
}
// node_modules/react-aria/dist/private/interactions/useHover.mjs
var Y = !1, X = null, Z = 0;
function Ce() {
	Y = !0, X != null && clearTimeout(X), X = setTimeout(() => {
		Y = !1, X = null;
	}, 500);
}
function we(e) {
	e.pointerType === "touch" && Ce();
}
function Te() {
	let e = v(null);
	if (e !== void 0) return Z === 0 && typeof PointerEvent < "u" && e.addEventListener("pointerup", we), Z++, () => {
		Z--, Z > 0 || typeof PointerEvent < "u" && e.removeEventListener("pointerup", we);
	};
}
function Ee(e) {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: i } = e, [a, o] = (0, T.useState)(!1), s = (0, T.useRef)({
		isHovered: !1,
		ignoreEmulatedMouseEvents: !1,
		pointerType: "",
		target: null
	}).current;
	(0, T.useEffect)(Te, []);
	let { addGlobalListener: c, removeAllGlobalListeners: l } = J(), { hoverProps: u, triggerHoverEnd: d } = (0, T.useMemo)(() => {
		let e = (e, r) => {
			if (i || r === "touch" || s.isHovered || !S(e.currentTarget, w(e))) return;
			s.pointerType = r, s.isHovered = !0;
			let l = e.currentTarget;
			s.target = l, c(v(w(e)), "pointerover", (e) => {
				s.isHovered && s.target && !S(s.target, w(e)) && a(e, e.pointerType);
			}, { capture: !0 }), t && t({
				type: "hoverstart",
				target: l,
				pointerType: r
			}), n && n(!0), o(!0);
		}, a = (e, t) => {
			let i = s.target;
			t !== "touch" && s.isHovered && i && (s.pointerType = "", s.target = null, s.isHovered = !1, l(), r && r({
				type: "hoverend",
				target: i,
				pointerType: t
			}), n && n(!1), o(!1));
		}, u = {};
		return typeof PointerEvent < "u" && (u.onPointerEnter = (t) => {
			Y && t.pointerType === "mouse" || e(t, t.pointerType);
		}, u.onPointerLeave = (e) => {
			!i && S(e.currentTarget, w(e)) && a(e, e.pointerType);
		}), {
			hoverProps: u,
			triggerHoverEnd: a
		};
	}, [
		t,
		n,
		r,
		i,
		s,
		c,
		l
	]);
	return (0, T.useEffect)(() => {
		i && d({ currentTarget: s.target }, s.pointerType);
	}, [i]), {
		hoverProps: u,
		isHovered: a
	};
}
// node_modules/@headlessui/react/dist/hooks/use-active-press.js
function De(e) {
	let t = e.width / 2, n = e.height / 2;
	return {
		top: e.clientY - n,
		right: e.clientX + t,
		bottom: e.clientY + n,
		left: e.clientX - t
	};
}
function Oe(e, t) {
	return !(!e || !t || e.right < t.left || e.left > t.right || e.bottom < t.top || e.top > t.bottom);
}
function ke({ disabled: e = !1 } = {}) {
	let t = (0, T.useRef)(null), [n, i] = (0, T.useState)(!1), s = a(), c = o(() => {
		t.current = null, i(!1), s.dispose();
	}), l = o((e) => {
		if (s.dispose(), t.current === null) {
			t.current = e.currentTarget, i(!0);
			{
				let n = r(e.currentTarget);
				s.addEventListener(n, "pointerup", c, !1), s.addEventListener(n, "pointermove", (e) => {
					if (t.current) {
						let n = De(e);
						i(Oe(n, t.current.getBoundingClientRect()));
					}
				}, !1), s.addEventListener(n, "pointercancel", c, !1);
			}
		}
	});
	return {
		pressed: n,
		pressProps: e ? {} : {
			onPointerDown: l,
			onPointerUp: c,
			onClick: c
		}
	};
}
// node_modules/@headlessui/react/dist/internal/id.js
var Ae = (0, T.createContext)(void 0);
function je() {
	return (0, T.useContext)(Ae);
}
// node_modules/@headlessui/react/dist/utils/bugs.js
function Me(e) {
	let t = e.parentElement, n = null;
	for (; t && !te(t);) p(t) && (n = t), t = t.parentElement;
	let r = t?.getAttribute("disabled") === "";
	return r && Ne(n) ? !1 : r;
}
function Ne(e) {
	if (!e) return !1;
	let t = e.previousElementSibling;
	for (; t !== null;) {
		if (p(t)) return !1;
		t = t.previousElementSibling;
	}
	return !0;
}
// node_modules/@headlessui/react/dist/components/label/label.js
var Q = (0, T.createContext)(null);
Q.displayName = "LabelContext";
function $() {
	let e = (0, T.useContext)(Q);
	if (e === null) {
		let e = /* @__PURE__ */ Error("You used a <Label /> component, but it is not inside a relevant parent.");
		throw Error.captureStackTrace && Error.captureStackTrace(e, $), e;
	}
	return e;
}
function Pe(e) {
	let t = (0, T.useContext)(Q)?.value ?? void 0;
	return (e?.length ?? 0) > 0 ? [t, ...e].filter(Boolean).join(" ") : t;
}
function Fe({ inherit: e = !1 } = {}) {
	let t = Pe(), [n, r] = (0, T.useState)([]), i = e ? [t, ...n].filter(Boolean) : n;
	return [i.length > 0 ? i.join(" ") : void 0, (0, T.useMemo)(() => function(e) {
		let t = o((e) => (r((t) => [...t, e]), () => r((t) => {
			let n = t.slice(), r = n.indexOf(e);
			return r !== -1 && n.splice(r, 1), n;
		}))), n = (0, T.useMemo)(() => ({
			register: t,
			slot: e.slot,
			name: e.name,
			props: e.props,
			value: e.value
		}), [
			t,
			e.slot,
			e.name,
			e.props,
			e.value
		]);
		return T.createElement(Q.Provider, { value: n }, e.children);
	}, [r])];
}
var Ie = "label";
function Le(e, t) {
	let r = (0, l.useId)(), a = $(), c = je(), te = n(), { id: p = `headlessui-label-${r}`, htmlFor: m = c ?? a.props?.htmlFor, passive: h = !1, ...g } = e, _ = ne(t);
	s(() => a.register(p), [p, a.register]);
	let v = o((e) => {
		let t = e.currentTarget;
		if (!(e.target !== e.currentTarget && u(e.target)) && (f(t) && e.preventDefault(), a.props && "onClick" in a.props && typeof a.props.onClick == "function" && a.props.onClick(e), f(t))) {
			let e = document.getElementById(t.htmlFor);
			if (e) {
				let t = e.getAttribute("disabled");
				if (t === "true" || t === "") return;
				let n = e.getAttribute("aria-disabled");
				if (n === "true" || n === "") return;
				(d(e) && (e.type === "file" || e.type === "radio" || e.type === "checkbox") || e.role === "radio" || e.role === "checkbox" || e.role === "switch") && e.click(), e.focus({ preventScroll: !0 });
			}
		}
	}), y = ee({
		...a.slot,
		disabled: te || !1
	}), b = {
		ref: _,
		...a.props,
		id: p,
		htmlFor: m,
		onClick: v
	};
	return h && ("onClick" in b && (delete b.htmlFor, delete b.onClick), "onClick" in g && delete g.onClick), i()({
		ourProps: b,
		theirProps: g,
		slot: y,
		defaultTag: m ? Ie : "div",
		name: a.name || "Label"
	});
}
var Re = c(Le), ze = Object.assign(Re, {});
// node_modules/@headlessui/react/dist/hooks/use-resolve-button-type.js
function Be(e, t) {
	return (0, T.useMemo)(() => {
		if (e.type) return e.type;
		let n = e.as ?? "button";
		if (typeof n == "string" && n.toLowerCase() === "button" || t?.tagName === "BUTTON" && !t.hasAttribute("type")) return "button";
	}, [
		e.type,
		e.as,
		t
	]);
}
export { ze as a, ke as c, Fe as i, Ee as l, $ as n, Me as o, Pe as r, je as s, Be as t, Se as u };
