import { d as e, f as t, h as n, l as r, lt as i, m as a, p as o, u as s, x as c, y as l } from "./index.browser-CiSQ0byf.js";
// node_modules/@solana/codecs-core/dist/index.browser.mjs
function u(e, t) {
	if (e.length >= t) return e;
	let n = new Uint8Array(t).fill(0);
	return n.set(e), n;
}
var d = (e, t) => u(e.length <= t ? e : e.slice(0, t), t);
function f(e, t, n) {
	return p((n === 0 || n <= -e.byteLength) && e.length === t.length ? e : e.slice(n, n + t.length), t);
}
function p(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function m(e, t) {
	return "fixedSize" in t ? t.fixedSize : t.getSizeFromValue(e);
}
function h(e) {
	return Object.freeze({
		...e,
		encode: (t) => {
			let n = new Uint8Array(m(t, e));
			return e.write(t, n, 0), n;
		}
	});
}
function g(e) {
	return Object.freeze({
		...e,
		decode: (t, n = 0) => e.read(t, n)[0]
	});
}
function _(e) {
	return "fixedSize" in e && typeof e.fixedSize == "number";
}
function v(e) {
	if (!_(e)) throw new i(o);
}
function y(e) {
	return !_(e);
}
function b(n, r) {
	if (_(n) !== _(r)) throw new i(t);
	if (_(n) && _(r) && n.fixedSize !== r.fixedSize) throw new i(s, {
		decoderFixedSize: r.fixedSize,
		encoderFixedSize: n.fixedSize
	});
	if (!_(n) && !_(r) && n.maxSize !== r.maxSize) throw new i(e, {
		decoderMaxSize: r.maxSize,
		encoderMaxSize: n.maxSize
	});
	return {
		...r,
		...n,
		decode: r.decode,
		encode: n.encode,
		read: r.read,
		write: n.write
	};
}
function x(e, t, n = 0) {
	if (t.length - n <= 0) throw new i(r, { codecDescription: e });
}
function S(e, t, r, a = 0) {
	let o = r.length - a;
	if (o < t) throw new i(n, {
		bytesLength: o,
		codecDescription: e,
		expected: t
	});
}
function C(e, t, n) {
	if (t < 0 || t > n) throw new i(c, {
		bytesLength: n,
		codecDescription: e,
		offset: t
	});
}
function w(e, t) {
	let n = ((n, r, i) => {
		let a = e.encode(n);
		return i = t.write(a.length, r, i), r.set(a, i), i + a.length;
	});
	if (_(t) && _(e)) return h({
		...e,
		fixedSize: t.fixedSize + e.fixedSize,
		write: n
	});
	let r = _(t) ? t.fixedSize : t.maxSize ?? null, i = _(e) ? e.fixedSize : e.maxSize ?? null, a = r !== null && i !== null ? r + i : null;
	return h({
		...e,
		...a === null ? {} : { maxSize: a },
		getSizeFromValue: (n) => {
			let r = m(n, e);
			return m(r, t) + r;
		},
		write: n
	});
}
function T(e, t) {
	let n = ((n, r) => {
		let [i, a] = t.read(n, r), o = Number(i);
		return r = a, (r > 0 || n.length > o) && (n = n.slice(r, r + o)), S("addDecoderSizePrefix", o, n), [e.decode(n), r + o];
	});
	if (_(t) && _(e)) return g({
		...e,
		fixedSize: t.fixedSize + e.fixedSize,
		read: n
	});
	let r = _(t) ? t.fixedSize : t.maxSize ?? null, i = _(e) ? e.fixedSize : e.maxSize ?? null, a = r !== null && i !== null ? r + i : null;
	return g({
		...e,
		...a === null ? {} : { maxSize: a },
		read: n
	});
}
function E(e, t, n) {
	let r = e.byteOffset + (t ?? 0), i = n ?? e.byteLength, a;
	return typeof SharedArrayBuffer > "u" ? a = e.buffer : e.buffer instanceof SharedArrayBuffer ? (a = new ArrayBuffer(e.length), new Uint8Array(a).set(new Uint8Array(e)), r = t ?? 0) : a = e.buffer, (r === 0 || r === -a.byteLength) && i === a.byteLength ? a : a.slice(r, r + i);
}
function D(e, t) {
	return h({
		fixedSize: t,
		write: (n, r, i) => {
			let a = e.encode(n), o = a.length > t ? a.slice(0, t) : a;
			return r.set(o, i), i + t;
		}
	});
}
function O(e, t) {
	return g({
		fixedSize: t,
		read: (n, r) => {
			S("fixCodecSize", t, n, r), (r > 0 || n.length > t) && (n = n.slice(r, r + t)), _(e) && (n = d(n, e.fixedSize));
			let [i] = e.read(n, 0);
			return [i, r + t];
		}
	});
}
function k(e, t) {
	return g({
		...e,
		read: (n, r) => {
			let i = (e) => A(e, n.length), a = t.preOffset ? t.preOffset({
				bytes: n,
				preOffset: r,
				wrapBytes: i
			}) : r;
			C("offsetDecoder", a, n.length);
			let [o, s] = e.read(n, a), c = t.postOffset ? t.postOffset({
				bytes: n,
				newPreOffset: a,
				postOffset: s,
				preOffset: r,
				wrapBytes: i
			}) : s;
			return C("offsetDecoder", c, n.length), [o, c];
		}
	});
}
function A(e, t) {
	return t === 0 ? 0 : (e % t + t) % t;
}
function j(e, t) {
	if (_(e)) {
		let n = t(e.fixedSize);
		if (n < 0) throw new i(a, {
			bytesLength: n,
			codecDescription: "resizeDecoder"
		});
		return g({
			...e,
			fixedSize: n
		});
	}
	return e;
}
function M(e, t) {
	return k(j(e, (e) => e + t), { postOffset: ({ postOffset: e }) => e + t });
}
function N(e, t) {
	return h({
		...y(e) ? {
			...e,
			getSizeFromValue: (n) => e.getSizeFromValue(t(n))
		} : e,
		write: (n, r, i) => e.write(t(n), r, i)
	});
}
function P(e, t) {
	return g({
		...e,
		read: (n, r) => {
			let [i, a] = e.read(n, r);
			return [t(i, n, r), a];
		}
	});
}
// node_modules/@solana/codecs-strings/dist/index.browser.mjs
function F(e, t, n = t) {
	if (!t.match(RegExp(`^[${e}]*$`))) throw new i(l, {
		alphabet: e,
		base: e.length,
		value: n
	});
}
var I = (e) => h({
	getSizeFromValue: (t) => {
		let [n, r] = R(t, e[0]);
		if (!r) return t.length;
		let i = z(r, e);
		return n.length + Math.ceil(i.toString(16).length / 2);
	},
	write(t, n, r) {
		if (F(e, t), t === "") return r;
		let [i, a] = R(t, e[0]);
		if (!a) return n.set(new Uint8Array(i.length).fill(0), r), r + i.length;
		let o = z(a, e), s = [];
		for (; o > 0n;) s.unshift(Number(o % 256n)), o /= 256n;
		let c = [...Array(i.length).fill(0), ...s];
		return n.set(c, r), r + c.length;
	}
}), L = (e) => g({ read(t, n) {
	let r = n === 0 || n <= -t.byteLength ? t : t.slice(n);
	if (r.length === 0) return ["", t.length];
	let i = r.findIndex((e) => e !== 0);
	i = i === -1 ? r.length : i;
	let a = e[0].repeat(i);
	return i === r.length ? [a, t.length] : [a + B(r.slice(i).reduce((e, t) => e * 256n + BigInt(t), 0n), e), t.length];
} });
function R(e, t) {
	let [n, r] = e.split(RegExp(`((?!${t}).*)`));
	return [n, r];
}
function z(e, t) {
	let n = BigInt(t.length), r = 0n;
	for (let i of e) r *= n, r += BigInt(t.indexOf(i));
	return r;
}
function B(e, t) {
	let n = BigInt(t.length), r = [];
	for (; e > 0n;) r.unshift(t[Number(e % n)]), e /= n;
	return r.join("");
}
var V = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz", H = () => I(V), U = () => L(V), W = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", G = 32768;
function K(e) {
	let t = "";
	for (let n = 0; n < e.length; n += G) t += String.fromCharCode(...e.subarray(n, n + G));
	return t;
}
var q = () => h({
	getSizeFromValue: (e) => {
		try {
			return atob(e).length;
		} catch {
			throw new i(l, {
				alphabet: W,
				base: 64,
				value: e
			});
		}
	},
	write(e, t, n) {
		try {
			let r = atob(e).split("").map((e) => e.charCodeAt(0));
			return t.set(r, n), r.length + n;
		} catch {
			throw new i(l, {
				alphabet: W,
				base: 64,
				value: e
			});
		}
	}
}), J = () => g({ read(e, t = 0) {
	return [btoa(K(e.subarray(t))), e.length];
} });
globalThis.TextDecoder, globalThis.TextEncoder;
export { _, T as a, P as b, x as c, f as d, g as f, m as g, D as h, q as i, v as l, O as m, H as n, w as o, h as p, J as r, S as s, U as t, b as u, M as v, N as x, E as y };
