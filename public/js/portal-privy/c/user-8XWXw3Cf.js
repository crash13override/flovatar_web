import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { t as n } from "./react-dom-AYXXukc-.js";
import { D as r, F as i, M as a, v as o, y as s } from "./keyboard-TolTWQEP.js";
import { t as c } from "./createLucideIcon-ywsPumye.js";
// node_modules/@headlessui/react/dist/hooks/use-controllable.js
var l = /* @__PURE__ */ e(t(), 1), u = /* @__PURE__ */ e(n(), 1);
function d(e, t, n) {
	let [r, i] = (0, l.useState)(n), o = e !== void 0, s = (0, l.useRef)(o), c = (0, l.useRef)(!1), d = (0, l.useRef)(!1);
	return o && !s.current && !c.current ? (c.current = !0, s.current = o, console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")) : !o && s.current && !d.current && (d.current = !0, s.current = o, console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")), [o ? e : r, a((e) => (o || (0, u.flushSync)(() => i(e)), t?.(e)))];
}
// node_modules/@headlessui/react/dist/hooks/use-default-value.js
function f(e) {
	let [t] = (0, l.useState)(e);
	return t;
}
// node_modules/@headlessui/react/dist/utils/form.js
function p(e = {}, t = null, n = []) {
	for (let [r, i] of Object.entries(e)) h(n, m(t, r), i);
	return n;
}
function m(e, t) {
	return e ? e + "[" + t + "]" : t;
}
function h(e, t, n) {
	if (Array.isArray(n)) for (let [r, i] of n.entries()) h(e, m(t, r.toString()), i);
	else n instanceof Date ? e.push([t, n.toISOString()]) : typeof n == "boolean" ? e.push([t, n ? "1" : "0"]) : typeof n == "string" ? e.push([t, n]) : typeof n == "number" ? e.push([t, `${n}`]) : n == null ? e.push([t, ""]) : _(n) && !(0, l.isValidElement)(n) && p(n, t, e);
}
function g(e) {
	var t;
	let n = e?.form ?? e.closest("form");
	if (n) {
		for (let t of n.elements) if (t !== e && (t.tagName === "INPUT" && t.type === "submit" || t.tagName === "BUTTON" && t.type === "submit" || t.nodeName === "INPUT" && t.type === "image")) {
			t.click();
			return;
		}
		(t = n.requestSubmit) == null || t.call(n);
	}
}
function _(e) {
	if (Object.prototype.toString.call(e) !== "[object Object]") return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || Object.getPrototypeOf(t) === null;
}
// node_modules/@headlessui/react/dist/internal/form-fields.js
var v = (0, l.createContext)(null);
function y({ children: e }) {
	let t = (0, l.useContext)(v);
	if (!t) return l.createElement(l.Fragment, null, e);
	let { target: n } = t;
	return n ? (0, u.createPortal)(l.createElement(l.Fragment, null, e), n) : null;
}
function b({ data: e, form: t, disabled: n, onReset: a, overrides: c }) {
	let [u, d] = (0, l.useState)(null), f = i();
	return (0, l.useEffect)(() => {
		if (a && u) return f.addEventListener(u, "reset", a);
	}, [
		u,
		t,
		a
	]), l.createElement(y, null, l.createElement(x, {
		setForm: d,
		formId: t
	}), p(e).map(([e, i]) => l.createElement(o, {
		features: s.Hidden,
		...r({
			key: e,
			as: "input",
			type: "hidden",
			hidden: !0,
			readOnly: !0,
			form: t,
			disabled: n,
			name: e,
			value: i,
			...c
		})
	})));
}
function x({ setForm: e, formId: t }) {
	return (0, l.useEffect)(() => {
		if (t) {
			let n = document.getElementById(t);
			n && e(n);
		}
	}, [e, t]), t ? null : l.createElement(o, {
		features: s.Hidden,
		as: "input",
		type: "hidden",
		hidden: !0,
		readOnly: !0,
		ref: (t) => {
			if (!t) return;
			let n = t.closest("form");
			n && e(n);
		}
	});
}
var S = c("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
export { d as a, f as i, b as n, g as r, S as t };
