import { _ as e, a as t, b as n, c as r, d as i, f as a, g as o, h as s, l as c, m as l, n as ee, o as te, p as u, s as d, t as ne, u as f, v as re, x as p, y as ie } from "./index.browser-zXkCj9Pk.js";
import { $ as ae, B as oe, C as se, G as ce, H as le, J as ue, K as de, Q as m, S as fe, T as pe, U as me, V as he, W as ge, X as _e, Y as ve, Z as ye, _ as be, a as xe, at as Se, b as Ce, c as we, ct as Te, dt as Ee, et as De, g as Oe, h as ke, i as Ae, it as je, lt as h, nt as Me, o as Ne, ot as g, q as Pe, r as Fe, rt as Ie, s as Le, st as Re, tt as ze, v as Be, w as Ve, y as He, z as Ue } from "./index.browser-CiSQ0byf.js";
import { t as We } from "./index.browser-Jw4fn-50.js";
// node_modules/@solana/assertions/dist/index.browser.mjs
function Ge() {
	if (!globalThis.isSecureContext) throw new h(oe);
}
function Ke() {
	if (Ge(), globalThis.crypto === void 0 || typeof globalThis.crypto.subtle?.digest != "function") throw new h(Ue);
}
// node_modules/@solana/addresses/dist/index.browser.mjs
var qe, Je;
function _() {
	return qe ||= ee(), qe;
}
function Ye() {
	return Je ||= ne(), Je;
}
function Xe(e) {
	if (e.length < 32 || e.length > 44) return !1;
	let t = _();
	try {
		return t.encode(e).byteLength === 32;
	} catch {
		return !1;
	}
}
function Ze(e) {
	if (e.length < 32 || e.length > 44) throw new h(we, { actualLength: e.length });
	let t = _().encode(e).byteLength;
	if (t !== 32) throw new h(Ae, { actualLength: t });
}
function Qe(e) {
	return Ze(e), e;
}
function v() {
	return p(s(_(), 32), (e) => Qe(typeof e == "string" ? e : e.address));
}
function y() {
	return l(Ye(), 32);
}
function $e() {
	return f(v(), y());
}
function b() {
	return new Intl.Collator("en", {
		caseFirst: "lower",
		ignorePunctuation: !1,
		localeMatcher: "best fit",
		numeric: !1,
		sensitivity: "variant",
		usage: "sort"
	}).compare;
}
var et = 37095705934669439343138083508754565189542113879843219016388785533085940283555n, x = 57896044618658097711785492504343953926634992332820282019728792003956564819949n, tt = 19681161376707505956807079304988542015446066515923890162744021073123829784752n;
function S(e) {
	let t = e % x;
	return t >= 0n ? t : x + t;
}
function C(e, t) {
	let n = e;
	for (; t-- > 0n;) n *= n, n %= x;
	return n;
}
function nt(e) {
	let t = e * e % x * e % x, n = C(C(t, 2n) * t % x, 1n) * e % x, r = C(n, 5n) * n % x, i = C(r, 10n) * r % x, a = C(i, 20n) * i % x, o = C(a, 40n) * a % x;
	return C(C(C(C(o, 80n) * o % x, 80n) * o % x, 10n) * r % x, 2n) * e % x;
}
function rt(e, t) {
	let n = S(t * t * t), r = nt(e * S(n * n * t)), i = S(e * n * r), a = S(t * i * i), o = i, s = S(i * tt), c = a === e, l = a === S(-e), ee = a === S(-e * tt);
	return c && (i = o), (l || ee) && (i = s), (S(i) & 1n) == 1n && (i = S(-i)), !c && !l ? null : i;
}
function it(e, t) {
	let n = S(e * e), r = rt(S(n - 1n), S(et * n + 1n));
	if (r === null) return !1;
	let i = !!(t & 128);
	return !(r === 0n && i);
}
function at(e) {
	let t = e.toString(16);
	return t.length === 1 ? `0${t}` : t;
}
function ot(e) {
	let t = `0x${e.reduce((e, t, n) => `${at(n === 31 ? t & -129 : t)}${e}`, "")}`;
	return BigInt(t);
}
function st(e) {
	return e.byteLength === 32 && it(ot(e), e[31]);
}
var ct = 32, lt = 16, ut = [
	80,
	114,
	111,
	103,
	114,
	97,
	109,
	68,
	101,
	114,
	105,
	118,
	101,
	100,
	65,
	100,
	100,
	114,
	101,
	115,
	115
];
async function dt({ programAddress: e, seeds: t }) {
	if (Ke(), t.length > lt) throw new h(Ne, {
		actual: t.length,
		maxSeeds: lt
	});
	let n, r = t.reduce((e, t, r) => {
		let i = typeof t == "string" ? (n ||= new TextEncoder()).encode(t) : t;
		if (i.byteLength > ct) throw new h(Le, {
			actual: i.byteLength,
			index: r,
			maxSeedLength: ct
		});
		return e.push(...i), e;
	}, []), i = $e(), a = i.encode(e), o = await crypto.subtle.digest("SHA-256", new Uint8Array([
		...r,
		...a,
		...ut
	])), s = new Uint8Array(o);
	if (st(s)) throw new h(xe);
	return i.decode(s);
}
async function ft({ programAddress: e, seeds: t }) {
	let n = 255;
	for (; n > 0;) try {
		return [await dt({
			programAddress: e,
			seeds: [...t, new Uint8Array([n])]
		}), n];
	} catch (e) {
		if (Ee(e, 2800008)) n--;
		else throw e;
	}
	throw new h(Fe);
}
// node_modules/@solana/codecs-numbers/dist/index.browser.mjs
function pt(e, t, n, r) {
	if (r < t || r > n) throw new h(Ce, {
		codecDescription: e,
		max: n,
		min: t,
		value: r
	});
}
function mt(e) {
	return e?.endian !== 1;
}
function w(e) {
	return u({
		fixedSize: e.size,
		write(t, n, r) {
			e.range && pt(e.name, e.range[0], e.range[1], t);
			let i = new ArrayBuffer(e.size);
			return e.set(new DataView(i), t, mt(e.config)), n.set(new Uint8Array(i), r), r + e.size;
		}
	});
}
function T(e) {
	return a({
		fixedSize: e.size,
		read(t, n = 0) {
			r(e.name, t, n), d(e.name, e.size, t, n);
			let i = new DataView(ie(t, n, e.size));
			return [e.get(i, mt(e.config)), n + e.size];
		}
	});
}
var ht = 65535, E = () => u({
	getSizeFromValue: (e) => e <= 127 ? 1 : e <= 16383 ? 2 : 3,
	maxSize: 3,
	write: (e, t, n) => {
		pt("shortU16", 0, 65535, e);
		let r = [0];
		for (let t = 0;; t += 1) {
			let n = Number(e) >> t * 7;
			if (n === 0) break;
			let i = 127 & n;
			r[t] = i, t > 0 && (r[t - 1] |= 128);
		}
		return t.set(r, n), n + r.length;
	}
}), D = () => a({
	maxSize: 3,
	read: (e, t) => {
		let n = 0, r = 0;
		for (; ++r <= 3;) {
			d("shortU16", r, e, t);
			let i = r - 1, a = e[t + i], o = 127 & a;
			if (n |= o << i * 7, !(a & 128)) return pt("shortU16", 0, ht, n), [n, t + r];
		}
		throw new h(ke, {
			bytesLength: 4,
			codecDescription: "shortU16",
			expected: 3
		});
	}
}), gt = (e = {}) => w({
	config: e,
	name: "u16",
	range: [0, 65535],
	set: (e, t, n) => e.setUint16(0, Number(t), n),
	size: 2
}), _t = (e = {}) => T({
	config: e,
	get: (e, t) => e.getUint16(0, t),
	name: "u16",
	size: 2
}), O = (e = {}) => w({
	config: e,
	name: "u32",
	range: [0, 0xffffffff],
	set: (e, t, n) => e.setUint32(0, Number(t), n),
	size: 4
}), k = (e = {}) => T({
	config: e,
	get: (e, t) => e.getUint32(0, t),
	name: "u32",
	size: 4
}), vt = (e = {}) => w({
	config: e,
	name: "u64",
	range: [0n, BigInt("0xffffffffffffffff")],
	set: (e, t, n) => e.setBigUint64(0, BigInt(t), n),
	size: 8
}), yt = (e = {}) => T({
	config: e,
	get: (e, t) => e.getBigUint64(0, t),
	name: "u64",
	size: 8
}), A = () => w({
	name: "u8",
	range: [0, 255],
	set: (e, t) => e.setUint8(0, Number(t)),
	size: 1
}), j = () => T({
	get: (e) => e.getUint8(0),
	name: "u8",
	size: 1
});
// node_modules/@solana/codecs-data-structures/dist/index.browser.mjs
function bt(e, t, n) {
	if (t !== n) throw new h(Oe, {
		actual: n,
		codecDescription: e,
		expected: t
	});
}
function xt(e) {
	return e.reduce((e, t) => e === null || t === null ? null : Math.max(e, t), 0);
}
function M(e) {
	return e.reduce((e, t) => e === null || t === null ? null : e + t, 0);
}
function N(t) {
	return e(t) ? t.fixedSize : null;
}
function P(t) {
	return e(t) ? t.fixedSize : t.maxSize ?? null;
}
function F(e, t = {}) {
	let n = t.size ?? O();
	St(n);
	let r = N(e);
	Ct(t.description ?? "array", n, r);
	let i = L(n, r), a = L(n, P(e)) ?? void 0;
	return u({
		...i === null ? {
			getSizeFromValue: (t) => (R(n) ? o(t.length, n) : 0) + (z(n) && n.strategy !== "omitted" ? n.sentinel.length : 0) + [...t].reduce((t, n) => t + o(n, e), 0),
			maxSize: a
		} : { fixedSize: i },
		write: (r, i, a) => (typeof n == "number" && bt(t.description ?? "array", n, r.length), R(n) && (a = n.write(r.length, i, a)), r.forEach((t) => {
			a = e.write(t, i, a);
		}), z(n) && n.strategy !== "omitted" && (i.set(n.sentinel, a), a += n.sentinel.length), a)
	});
}
function I(e, t = {}) {
	let n = t.size ?? k();
	St(n);
	let r = N(e);
	Ct(t.description ?? "array", n, r);
	let o = L(n, r), s = L(n, P(e)) ?? void 0;
	return a({
		...o === null ? { maxSize: s } : { fixedSize: o },
		read: (r, a) => {
			let o = [];
			if (R(n) && !t.requireSizePrefix && a >= r.length) return [o, a];
			if (n === "remainder") {
				for (; a < r.length;) {
					let [t, n] = e.read(r, a);
					a = n, o.push(t);
				}
				return [o, a];
			}
			if (z(n)) {
				let { sentinel: s, strategy: c = "required" } = n;
				for (;;) {
					if (a + s.length > r.length) {
						if (c === "required") throw new h(fe, {
							codecDescription: t.description ?? "array",
							hexSentinel: wt(s),
							sentinel: s
						});
						break;
					}
					if (i(r, s, a)) {
						a += s.length;
						break;
					}
					let [n, l] = e.read(r, a);
					a = l, o.push(n);
				}
				return [o, a];
			}
			let [s, c] = typeof n == "number" ? [n, a] : n.read(r, a);
			a = c;
			for (let t = 0; t < s; t += 1) {
				let [t, n] = e.read(r, a);
				a = n, o.push(t);
			}
			return [o, a];
		}
	});
}
function L(e, t) {
	return typeof e == "number" ? e === 0 ? 0 : t === null ? null : t * e : null;
}
function R(e) {
	return typeof e == "object" && !!e && !z(e);
}
function z(e) {
	return typeof e == "object" && !!e && "__kind" in e && e.__kind === "sentinel";
}
function St(e) {
	if (z(e) && e.sentinel.length === 0) throw new h(se);
}
function Ct(e, t, n) {
	if (n === 0 && (t === "remainder" || z(t))) throw new h(Ve, {
		codecDescription: e,
		sizeStrategy: t === "remainder" ? "remainder" : "sentinel"
	});
}
function wt(e) {
	return e.reduce((e, t) => e + t.toString(16).padStart(2, "0"), "");
}
function Tt(e = {}) {
	return p(e.size ?? A(), (e) => +!!e);
}
function B() {
	return u({
		getSizeFromValue: (e) => e.length,
		write: (e, t, n) => (t.set(e, n), n + e.length)
	});
}
function V() {
	return a({ read: (e, t) => {
		let n = e.slice(t);
		return [n, t + n.length];
	} });
}
function Et(e) {
	return u({
		fixedSize: e.length,
		write: (t, n, r) => (n.set(e, r), r + e.length)
	});
}
function Dt(e, t) {
	let n = M(e.map(N)), r = M(e.map(P)) ?? void 0;
	return u({
		...n === null ? {
			getSizeFromValue: (t) => e.map((e, n) => o(t[n], e)).reduce((e, t) => e + t, 0),
			maxSize: r
		} : { fixedSize: n },
		write: (n, r, i) => (bt(t?.description ?? "tuple", e.length, n.length), e.forEach((e, t) => {
			i = e.write(n[t], r, i);
		}), i)
	});
}
function Ot(e) {
	let t = M(e.map(N)), n = M(e.map(P)) ?? void 0;
	return a({
		...t === null ? { maxSize: n } : { fixedSize: t },
		read: (t, n) => {
			let r = [];
			return e.forEach((e) => {
				let [i, a] = e.read(t, n);
				r.push(i), n = a;
			}), [r, n];
		}
	});
}
function H(e, t) {
	let n = jt(e), r = (n, r, i) => {
		let a = t(n);
		return At(e, a), e[a].write(n, r, i);
	};
	if (n !== null) return u({
		fixedSize: n,
		write: r
	});
	let i = Mt(e);
	return u({
		...i === null ? {} : { maxSize: i },
		getSizeFromValue: (n) => {
			let r = t(n);
			return At(e, r), o(n, e[r]);
		},
		write: r
	});
}
function kt(e, t) {
	let n = jt(e), r = (n, r) => {
		let i = t(n, r);
		return At(e, i), e[i].read(n, r);
	};
	if (n !== null) return a({
		fixedSize: n,
		read: r
	});
	let i = Mt(e);
	return a({
		...i === null ? {} : { maxSize: i },
		read: r
	});
}
function At(e, t) {
	if (e[t] === void 0) throw new h(pe, {
		maxRange: e.length - 1,
		minRange: 0,
		variant: t
	});
}
function jt(t) {
	if (t.length === 0) return 0;
	if (!e(t[0])) return null;
	let n = t[0].fixedSize;
	return t.every((t) => e(t) && t.fixedSize === n) ? n : null;
}
function Mt(e) {
	return xt(e.map((e) => P(e)));
}
function Nt() {
	return u({
		fixedSize: 0,
		write: (e, t, n) => n
	});
}
function Pt() {
	return a({
		fixedSize: 0,
		read: (e, t) => [void 0, t]
	});
}
function Ft(e, t = {}) {
	let n = t.prefix === null ? p(Nt(), (e) => void 0) : Tt({ size: t.prefix ?? A() }), r = t.noneValue === "zeroes" ? (c(e), s(Nt(), e.fixedSize)) : t.noneValue ? Et(t.noneValue) : Nt();
	return H([p(Dt([n, r]), (e) => [!1, void 0]), p(Dt([n, e]), (e) => [!0, e])], (e) => Number(e !== null));
}
function It(e) {
	return H(e.map(([, e]) => e), (t) => {
		let n = e.findIndex(([e]) => e(t));
		if (n === -1) throw new h(Be);
		return n;
	});
}
function Lt(e) {
	return kt(e.map(([, e]) => e), (t) => {
		let n = e.findIndex(([e]) => e(t));
		if (n === -1) throw new h(be, { bytes: t });
		return n;
	});
}
function Rt(e, t, n) {
	return H([t, n], (t) => +!e(t));
}
function zt(e, t, n) {
	return kt([t, n], (t) => +!e(t));
}
function U(e) {
	let t = e.map(([, e]) => e), n = M(t.map(N)), r = M(t.map(P)) ?? void 0;
	return u({
		...n === null ? {
			getSizeFromValue: (t) => e.map(([e, n]) => o(t[e], n)).reduce((e, t) => e + t, 0),
			maxSize: r
		} : { fixedSize: n },
		write: (t, n, r) => (e.forEach(([e, i]) => {
			r = i.write(t[e], n, r);
		}), r)
	});
}
function W(e) {
	let t = e.map(([, e]) => e), n = M(t.map(N)), r = M(t.map(P)) ?? void 0;
	return a({
		...n === null ? { maxSize: r } : { fixedSize: n },
		read: (t, n) => {
			let r = {};
			return e.forEach(([e, i]) => {
				let [a, o] = i.read(t, n);
				n = o, r[e] = a;
			}), [r, n];
		}
	});
}
// node_modules/@solana/instructions/dist/index.browser.mjs
var G = /* @__PURE__ */ ((e) => (e[e.WRITABLE_SIGNER = 3] = "WRITABLE_SIGNER", e[e.READONLY_SIGNER = 2] = "READONLY_SIGNER", e[e.WRITABLE = 1] = "WRITABLE", e[e.READONLY = 0] = "READONLY", e))(G || {}), Bt = 2, Vt = 1;
function K(e) {
	return e >= 2;
}
function q(e) {
	return (e & Vt) !== 0;
}
function Ht(e, t) {
	return e | t;
}
function Ut(e) {
	return e | Bt;
}
// node_modules/@solana/rpc-types/dist/index.browser.mjs
function Wt(e) {
	return Xe(e);
}
// node_modules/@solana/transaction-messages/dist/index.browser.mjs
function Gt(e) {
	return "lifetimeConstraint" in e && typeof e.lifetimeConstraint.blockhash == "string" && typeof e.lifetimeConstraint.lastValidBlockHeight == "bigint" && Wt(e.lifetimeConstraint.blockhash);
}
function J(e, t) {
	return "lifetimeConstraint" in t && t.lifetimeConstraint && "blockhash" in t.lifetimeConstraint && t.lifetimeConstraint.blockhash === e.blockhash && t.lifetimeConstraint.lastValidBlockHeight === e.lastValidBlockHeight ? t : Object.freeze({
		...t,
		lifetimeConstraint: Object.freeze(e)
	});
}
var Kt;
function qt() {
	return Kt ||= A(), Kt;
}
var Jt;
function Yt() {
	return Jt ||= j(), Jt;
}
function Xt() {
	return U([
		["numSignerAccounts", qt()],
		["numReadonlySignerAccounts", qt()],
		["numReadonlyNonSignerAccounts", qt()]
	]);
}
function Zt() {
	return W([
		["numSignerAccounts", Yt()],
		["numReadonlySignerAccounts", Yt()],
		["numReadonlyNonSignerAccounts", Yt()]
	]);
}
var Qt;
function $t() {
	return Qt ||= p(U([
		["programAddressIndex", A()],
		["accountIndices", F(A(), { size: E() })],
		["data", te(B(), E())]
	]), (e) => e.accountIndices !== void 0 && e.data !== void 0 ? e : {
		...e,
		accountIndices: e.accountIndices ?? [],
		data: e.data ?? /* @__PURE__ */ new Uint8Array()
	}), Qt;
}
var en;
function tn() {
	return en ||= n(W([
		["programAddressIndex", j()],
		["accountIndices", I(j(), { size: D() })],
		["data", t(V(), D())]
	]), (e) => {
		if (e.accountIndices.length && e.data.byteLength) return e;
		let { accountIndices: t, data: n, ...r } = e;
		return {
			...r,
			...t.length ? { accountIndices: t } : null,
			...n.byteLength ? { data: n } : null
		};
	}), en;
}
function nn(e, t, n = t) {
	if (!t.match(RegExp(`^[${e}]*$`))) throw new h(He, {
		alphabet: e,
		base: e.length,
		value: n
	});
}
var rn = (e) => u({
	getSizeFromValue: (t) => {
		let [n, r] = on(t, e[0]);
		if (!r) return t.length;
		let i = sn(r, e);
		return n.length + Math.ceil(i.toString(16).length / 2);
	},
	write(t, n, r) {
		if (nn(e, t), t === "") return r;
		let [i, a] = on(t, e[0]);
		if (!a) return n.set(new Uint8Array(i.length).fill(0), r), r + i.length;
		let o = sn(a, e), s = [];
		for (; o > 0n;) s.unshift(Number(o % 256n)), o /= 256n;
		let c = [...Array(i.length).fill(0), ...s];
		return n.set(c, r), r + c.length;
	}
}), an = (e) => a({ read(t, n) {
	let r = n === 0 || n <= -t.byteLength ? t : t.slice(n);
	if (r.length === 0) return ["", t.length];
	let i = r.findIndex((e) => e !== 0);
	i = i === -1 ? r.length : i;
	let a = e[0].repeat(i);
	return i === r.length ? [a, t.length] : [a + cn(r.slice(i).reduce((e, t) => e * 256n + BigInt(t), 0n), e), t.length];
} });
function on(e, t) {
	let [n, r] = e.split(RegExp(`((?!${t}).*)`));
	return [n, r];
}
function sn(e, t) {
	let n = BigInt(t.length), r = 0n;
	for (let i of e) r *= n, r += BigInt(t.indexOf(i));
	return r;
}
function cn(e, t) {
	let n = BigInt(t.length), r = [];
	for (; e > 0n;) r.unshift(t[Number(e % n)]), e /= n;
	return r.join("");
}
var ln = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz", un = () => rn(ln), dn = () => an(ln);
function fn() {
	return p(Ft(s(un(), 32), {
		noneValue: "zeroes",
		prefix: null
	}), (e) => e ?? null);
}
function pn() {
	return l(dn(), 32);
}
function mn() {
	return p(U([
		["header", Xt()],
		["staticAccounts", F(v(), { size: E() })],
		["lifetimeToken", fn()],
		["instructions", F($t(), { size: E() })]
	]), (e) => ({
		...e,
		lifetimeToken: "lifetimeToken" in e ? e.lifetimeToken : void 0
	}));
}
function hn() {
	return n(W([
		["header", Zt()],
		["staticAccounts", I(y(), { size: D() })],
		["lifetimeToken", pn()],
		["instructions", I(tn(), { size: D() })]
	]), (e) => ({
		...e,
		version: "legacy"
	}));
}
var gn = 128;
function _n() {
	return u({
		getSizeFromValue: (e) => e === "legacy" ? 0 : 1,
		maxSize: 1,
		write: (e, t, n) => {
			if (e === "legacy") return n;
			if (e < 0 || e > 127) throw new h(Re, { actualVersion: e });
			if (e > 1) throw new h(g, { unsupportedVersion: e });
			return t.set([e | gn], n), n + 1;
		}
	});
}
function Y() {
	return a({
		maxSize: 1,
		read: (e, t) => {
			let n = e[t];
			if ((n & gn) === 0) return ["legacy", t];
			{
				let e = n ^ gn;
				if (e > 1) throw new h(g, { unsupportedVersion: e });
				return [e, t + 1];
			}
		}
	});
}
var vn;
function yn() {
	if (!vn) {
		let e = F(A(), { size: E() });
		vn = U([
			["lookupTableAddress", v()],
			["writableIndexes", e],
			["readonlyIndexes", e]
		]);
	}
	return vn;
}
var bn;
function xn() {
	if (!bn) {
		let e = I(j(), { size: D() });
		bn = W([
			["lookupTableAddress", y()],
			["writableIndexes", e],
			["readonlyIndexes", e]
		]);
	}
	return bn;
}
function Sn() {
	return p(U([
		["version", _n()],
		["header", Xt()],
		["staticAccounts", F(v(), { size: E() })],
		["lifetimeToken", fn()],
		["instructions", F($t(), { size: E() })],
		["addressTableLookups", F(yn(), { size: E() })]
	]), (e) => ({
		...e,
		addressTableLookups: e.addressTableLookups ?? [],
		lifetimeToken: "lifetimeToken" in e ? e.lifetimeToken : void 0
	}));
}
function Cn() {
	return n(W([
		["version", Y()],
		["header", Zt()],
		["staticAccounts", I(y(), { size: D() })],
		["lifetimeToken", pn()],
		["instructions", I(tn(), { size: D() })],
		["addressTableLookups", I(xn(), { size: D() })]
	]), ({ addressTableLookups: e, ...t }) => e?.length ? {
		...t,
		addressTableLookups: e,
		version: 0
	} : {
		...t,
		version: 0
	});
}
function wn(e) {
	return e.computeUnitLimit === void 0 && e.heapSize === void 0 && e.loadedAccountsDataSizeLimit === void 0 && e.priorityFeeLamports === void 0;
}
function Tn(e) {
	let t = e & 3;
	if (t === 1 || t === 2) throw new h(ve, { mask: e });
	return t === 3;
}
function En(e) {
	return !!(e & 4);
}
function Dn(e) {
	return !!(e & 8);
}
function On(e) {
	return !!(e & 16);
}
function kn() {
	return It([[(e) => e.kind === "u32", p(U([["value", O()]]), (e) => e)], [(e) => e.kind === "u64", p(U([["value", vt()]]), (e) => e)]]);
}
function An() {
	return F(kn(), { size: "remainder" });
}
function jn(e) {
	let t = Tn(e), r = En(e), i = Dn(e), a = On(e), o = n(k(), (e) => ({
		kind: "u32",
		value: e
	})), s = n(yt(), (e) => ({
		kind: "u64",
		value: e
	})), c = Pt();
	return n(Ot([
		t ? s : c,
		r ? o : c,
		i ? o : c,
		a ? o : c
	]), (e) => e.filter(Boolean));
}
function Mn() {
	return U([
		["programAccountIndex", A()],
		["numInstructionAccounts", A()],
		["numInstructionDataBytes", gt()]
	]);
}
function Nn() {
	return W([
		["programAccountIndex", j()],
		["numInstructionAccounts", j()],
		["numInstructionDataBytes", _t()]
	]);
}
function Pn() {
	return U([["instructionAccountIndices", F(A(), { size: "remainder" })], ["instructionData", B()]]);
}
function Fn(e) {
	return W([["instructionAccountIndices", I(j(), { size: e.numInstructionAccounts })], ["instructionData", l(V(), e.numInstructionDataBytes)]]);
}
function In() {
	return p(U([
		["version", _n()],
		["header", Xt()],
		["configMask", O()],
		["lifetimeToken", fn()],
		["numInstructions", A()],
		["numStaticAccounts", A()],
		["staticAccounts", F(v(), { size: "remainder" })],
		["configValues", An()],
		["instructionHeaders", F(Mn(), { size: "remainder" })],
		["instructionPayloads", F(Pn(), { size: "remainder" })]
	]), (e) => ({
		...e,
		lifetimeToken: "lifetimeToken" in e ? e.lifetimeToken : void 0
	}));
}
function Ln() {
	return a({ read(e, t) {
		let [{ header: n, configMask: r, lifetimeToken: i, numInstructions: a, numStaticAccounts: o }, s] = W([
			["version", Y()],
			["header", Zt()],
			["configMask", k()],
			["lifetimeToken", pn()],
			["numInstructions", j()],
			["numStaticAccounts", j()]
		]).read(e, t), c = s, [l, ee] = I(y(), { size: o }).read(e, c);
		c = ee;
		let [te, u] = jn(r).read(e, c);
		c = u;
		let [d, ne] = I(Nn(), { size: a }).read(e, c);
		c = ne;
		let f = [];
		for (let t of d) {
			let [n, r] = Fn(t).read(e, c);
			f.push(n), c = r;
		}
		return [{
			configMask: r,
			configValues: te,
			header: n,
			instructionHeaders: d,
			instructionPayloads: f,
			lifetimeToken: i,
			numInstructions: a,
			numStaticAccounts: o,
			staticAccounts: l,
			version: 1
		}, c];
	} });
}
function Rn() {
	return p(It([
		[(e) => e.version === "legacy", mn()],
		[(e) => e.version === 0, Sn()],
		[(e) => e.version === 1, In()]
	]), (e) => {
		if (e.version !== "legacy" && e.version > 1) throw new h(g, { unsupportedVersion: e.version });
		return e;
	});
}
function zn() {
	return a({ read(e, t) {
		let [n] = Y().read(e, t);
		return Lt([
			[() => n === "legacy", hn()],
			[() => n === 0, Cn()],
			[() => n === 1, Ln()]
		]).read(e, t);
	} });
}
function Bn(e, t, n) {
	e[t] = n(e[t] ?? { role: G.READONLY });
}
var X = Symbol("AddressMapTypeProperty");
function Vn(e, t) {
	let n = { [e]: {
		[X]: 0,
		role: G.WRITABLE_SIGNER
	} }, r = /* @__PURE__ */ new Set();
	for (let e of t) if (Bn(n, e.programAddress, (t) => {
		if (r.add(e.programAddress), X in t) {
			if (q(t.role)) throw t[X] === 0 ? new h(ye, { programAddress: e.programAddress }) : new h(m, { programAddress: e.programAddress });
			if (t[X] === 1) return t;
		}
		return {
			[X]: 1,
			role: G.READONLY
		};
	}), e.accounts) for (let t of e.accounts) Bn(n, t.address, (e) => {
		let { address: n, ...i } = t;
		if (X in e) switch (e[X]) {
			case 0: return e;
			case 1: {
				let n = Ht(e.role, i.role);
				if (r.has(t.address)) {
					if (q(i.role)) throw new h(m, { programAddress: t.address });
					return e.role === n ? e : {
						...e,
						role: n
					};
				}
				return e.role === n ? e : {
					...e,
					role: n
				};
			}
		}
		return {
			...i,
			[X]: 1
		};
	});
	return n;
}
function Hn(e) {
	let t;
	return Object.entries(e).sort(([e, n], [r, i]) => {
		if (n[X] !== i[X]) {
			if (n[X] === 0) return -1;
			if (i[X] === 0) return 1;
			if (n[X] === 1) return -1;
			if (i[X] === 1) return 1;
		}
		let a = K(n.role);
		if (a !== K(i.role)) return a ? -1 : 1;
		let o = q(n.role);
		return o === q(i.role) ? (t ||= b(), t(e, r)) : o ? -1 : 1;
	}).map(([e, t]) => ({
		address: e,
		...t
	}));
}
function Un(e) {
	let t = 0, n = 0, r = 0;
	for (let i of e) {
		if ("lookupTableAddress" in i) break;
		let e = q(i.role);
		K(i.role) ? (r++, e || n++) : e || t++;
	}
	return {
		numReadonlyNonSignerAccounts: t,
		numReadonlySignerAccounts: n,
		numSignerAccounts: r
	};
}
function Wn(e) {
	let t = {};
	for (let [n, r] of e.entries()) t[r.address] = n;
	return t;
}
function Gn(e, t) {
	let n = Wn(t);
	return e.map(({ accounts: e, data: t, programAddress: r }) => ({
		programAddressIndex: n[r],
		...e ? { accountIndices: e.map(({ address: e }) => n[e]) } : null,
		...t ? { data: t } : null
	}));
}
function Kn(e) {
	return "nonce" in e ? e.nonce : e.blockhash;
}
function qn(e) {
	let t = Hn(Vn(e.feePayer.address, e.instructions)), n = t.length;
	if (n > 64) throw new h(Ie, {
		actualCount: n,
		maxAllowed: 64
	});
	let r = t.filter((e) => K(e.role)).length;
	if (r > 12) throw new h(Se, {
		actualCount: r,
		maxAllowed: 12
	});
	let i = e.instructions.length;
	if (i > 64) throw new h(je, {
		actualCount: i,
		maxAllowed: 64
	});
	for (let t = 0; t < e.instructions.length; t++) {
		let n = e.instructions[t].accounts?.length ?? 0;
		if (n > 255) throw new h(Me, {
			actualCount: n,
			instructionIndex: t,
			maxAllowed: 255
		});
	}
	let a = e.lifetimeConstraint;
	return {
		...a ? { lifetimeToken: Kn(a) } : null,
		header: Un(t),
		instructions: Gn(e.instructions, t),
		staticAccounts: t.map((e) => e.address),
		version: e.version
	};
}
function Jn(e, t, n) {
	e[t] = n(e[t] ?? { role: G.READONLY });
}
var Z = Symbol("AddressMapTypeProperty");
function Yn(e, t) {
	let n = { [e]: {
		[Z]: 0,
		role: G.WRITABLE_SIGNER
	} }, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		Jn(n, e.programAddress, (t) => {
			if (r.add(e.programAddress), Z in t) {
				if (q(t.role)) throw t[Z] === 0 ? new h(ye, { programAddress: e.programAddress }) : new h(m, { programAddress: e.programAddress });
				if (t[Z] === 2) return t;
			}
			return {
				[Z]: 2,
				role: G.READONLY
			};
		});
		let t;
		if (e.accounts) for (let i of e.accounts) Jn(n, i.address, (e) => {
			let { address: n, ...a } = i;
			if (Z in e) switch (e[Z]) {
				case 0: return e;
				case 1: {
					let n = Ht(e.role, a.role);
					if ("lookupTableAddress" in a) {
						if (e.lookupTableAddress !== a.lookupTableAddress && (t ||= b())(a.lookupTableAddress, e.lookupTableAddress) < 0) return {
							[Z]: 1,
							...a,
							role: n
						};
					} else if (K(a.role)) return {
						[Z]: 2,
						role: n
					};
					return e.role === n ? e : {
						...e,
						role: n
					};
				}
				case 2: {
					let t = Ht(e.role, a.role);
					if (r.has(i.address)) {
						if (q(a.role)) throw new h(m, { programAddress: i.address });
						return e.role === t ? e : {
							...e,
							role: t
						};
					}
					return "lookupTableAddress" in a && !K(e.role) ? {
						...a,
						[Z]: 1,
						role: t
					} : e.role === t ? e : {
						...e,
						role: t
					};
				}
			}
			return "lookupTableAddress" in a ? {
				...a,
				[Z]: 1
			} : {
				...a,
				[Z]: 2
			};
		});
	}
	return n;
}
function Xn(e) {
	let t;
	return Object.entries(e).sort(([e, n], [r, i]) => {
		if (n[Z] !== i[Z]) {
			if (n[Z] === 0) return -1;
			if (i[Z] === 0) return 1;
			if (n[Z] === 2) return -1;
			if (i[Z] === 2) return 1;
		}
		let a = K(n.role);
		if (a !== K(i.role)) return a ? -1 : 1;
		let o = q(n.role);
		return o === q(i.role) ? (t ||= b(), n[Z] === 1 && i[Z] === 1 && n.lookupTableAddress !== i.lookupTableAddress ? t(n.lookupTableAddress, i.lookupTableAddress) : t(e, r)) : o ? -1 : 1;
	}).map(([e, t]) => ({
		address: e,
		...t
	}));
}
function Zn(e) {
	let t = {};
	for (let n of e) {
		if (!("lookupTableAddress" in n)) continue;
		let e = t[n.lookupTableAddress] ||= {
			readonlyIndexes: [],
			writableIndexes: []
		};
		n.role === G.WRITABLE ? e.writableIndexes.push(n.addressIndex) : e.readonlyIndexes.push(n.addressIndex);
	}
	return Object.keys(t).sort(b()).map((e) => ({
		lookupTableAddress: e,
		...t[e]
	}));
}
function Qn(e) {
	let t = {};
	for (let [n, r] of e.entries()) t[r.address] = n;
	return t;
}
function $n(e, t) {
	let n = Qn(t);
	return e.map(({ accounts: e, data: t, programAddress: r }) => ({
		programAddressIndex: n[r],
		...e ? { accountIndices: e.map(({ address: e }) => n[e]) } : null,
		...t ? { data: t } : null
	}));
}
function er(e) {
	let t = e.findIndex((e) => "lookupTableAddress" in e);
	return (t === -1 ? e : e.slice(0, t)).map(({ address: e }) => e);
}
function tr(e) {
	let t = Xn(Yn(e.feePayer.address, e.instructions)), n = t.length;
	if (n > 64) throw new h(Ie, {
		actualCount: n,
		maxAllowed: 64
	});
	let r = t.filter((e) => K(e.role)).length;
	if (r > 12) throw new h(Se, {
		actualCount: r,
		maxAllowed: 12
	});
	let i = e.instructions.length;
	if (i > 64) throw new h(je, {
		actualCount: i,
		maxAllowed: 64
	});
	for (let t = 0; t < e.instructions.length; t++) {
		let n = e.instructions[t].accounts?.length ?? 0;
		if (n > 255) throw new h(Me, {
			actualCount: n,
			instructionIndex: t,
			maxAllowed: 255
		});
	}
	let a = e.lifetimeConstraint;
	return {
		addressTableLookups: Zn(t),
		...a ? { lifetimeToken: Kn(a) } : null,
		header: Un(t),
		instructions: $n(e.instructions, t),
		staticAccounts: er(t),
		version: e.version
	};
}
function nr(e) {
	let t = 0;
	return e.priorityFeeLamports !== void 0 && (t |= 3), e.computeUnitLimit !== void 0 && (t |= 4), e.loadedAccountsDataSizeLimit !== void 0 && (t |= 8), e.heapSize !== void 0 && (t |= 16), t;
}
function rr(e) {
	let t = [];
	return e.priorityFeeLamports !== void 0 && t.push({
		kind: "u64",
		value: e.priorityFeeLamports
	}), e.computeUnitLimit !== void 0 && t.push({
		kind: "u32",
		value: e.computeUnitLimit
	}), e.loadedAccountsDataSizeLimit !== void 0 && t.push({
		kind: "u32",
		value: e.loadedAccountsDataSizeLimit
	}), e.heapSize !== void 0 && t.push({
		kind: "u32",
		value: e.heapSize
	}), t;
}
function ir(e, t) {
	return {
		numInstructionAccounts: e.accounts?.length ?? 0,
		numInstructionDataBytes: e.data?.byteLength ?? 0,
		programAccountIndex: t[e.programAddress]
	};
}
function ar(e, t) {
	return {
		instructionAccountIndices: e.accounts?.map(({ address: e }) => t[e]) ?? [],
		instructionData: e.data ?? /* @__PURE__ */ new Uint8Array()
	};
}
function or(e) {
	let t = Hn(Vn(e.feePayer.address, e.instructions)), n = t.length;
	if (n > 64) throw new h(Ie, {
		actualCount: n,
		maxAllowed: 64
	});
	let r = t.filter((e) => K(e.role)).length;
	if (r > 12) throw new h(Se, {
		actualCount: r,
		maxAllowed: 12
	});
	let i = e.instructions.length;
	if (i > 64) throw new h(je, {
		actualCount: i,
		maxAllowed: 64
	});
	for (let t = 0; t < e.instructions.length; t++) {
		let n = e.instructions[t].accounts?.length ?? 0;
		if (n > 255) throw new h(Me, {
			actualCount: n,
			instructionIndex: t,
			maxAllowed: 255
		});
	}
	let a = Wn(t), o = e.lifetimeConstraint;
	return {
		version: 1,
		...o ? { lifetimeToken: Kn(o) } : null,
		configMask: nr(e.config ?? {}),
		configValues: rr(e.config ?? {}),
		header: Un(t),
		instructionHeaders: e.instructions.map((e) => ir(e, a)),
		instructionPayloads: e.instructions.map((e) => ar(e, a)),
		numInstructions: e.instructions.length,
		numStaticAccounts: t.length,
		staticAccounts: t.map((e) => e.address)
	};
}
function sr(e) {
	let t = e.version;
	if (t === "legacy") return qn(e);
	if (t === 0) return tr(e);
	if (t === 1) return or(e);
	throw new h(g, { unsupportedVersion: t });
}
function cr(e, t) {
	return Q([e], t);
}
function Q(e, t) {
	return Object.freeze({
		...t,
		instructions: Object.freeze([...t.instructions, ...e])
	});
}
function $(e) {
	return Object.freeze({
		instructions: Object.freeze([]),
		version: e.version
	});
}
function lr(e, t) {
	if ("feePayer" in t && e === t.feePayer?.address && ur(t.feePayer)) return t;
	let n = {
		...t,
		feePayer: Object.freeze({ address: e })
	};
	return Object.freeze(n), n;
}
function ur(e) {
	return !!e && "address" in e && typeof e.address == "string" && Object.keys(e).length === 1;
}
function dr(e) {
	let { header: t } = e, n = t.numSignerAccounts - t.numReadonlySignerAccounts, r = e.staticAccounts.length - t.numSignerAccounts - t.numReadonlyNonSignerAccounts, i = [], a = 0;
	for (let t = 0; t < n; t++) i.push({
		address: e.staticAccounts[a],
		role: G.WRITABLE_SIGNER
	}), a++;
	for (let n = 0; n < t.numReadonlySignerAccounts; n++) i.push({
		address: e.staticAccounts[a],
		role: G.READONLY_SIGNER
	}), a++;
	for (let t = 0; t < r; t++) i.push({
		address: e.staticAccounts[a],
		role: G.WRITABLE
	}), a++;
	for (let n = 0; n < t.numReadonlyNonSignerAccounts; n++) i.push({
		address: e.staticAccounts[a],
		role: G.READONLY
	}), a++;
	return i;
}
function fr(e, t) {
	let n = t[e.programAddressIndex]?.address;
	if (!n) throw new h(Pe, { index: e.programAddressIndex });
	let r = e.accountIndices?.map((e) => t[e]), { data: i } = e;
	return Object.freeze({
		programAddress: n,
		...r && r.length ? { accounts: Object.freeze(r) } : {},
		...i && i.length ? { data: i } : {}
	});
}
function pr(e, t) {
	return e.map((e) => fr(e, t));
}
function mr(e) {
	let t = e[0];
	if (!t) throw new h(de);
	return t;
}
var hr = "SysvarRecentB1ockHashes11111111111111111111", gr = "11111111111111111111111111111111";
function _r(e, t) {
	return {
		accounts: [
			{
				address: e,
				role: G.WRITABLE
			},
			{
				address: hr,
				role: G.READONLY
			},
			{
				address: t,
				role: G.READONLY_SIGNER
			}
		],
		data: new Uint8Array([
			4,
			0,
			0,
			0
		]),
		programAddress: gr
	};
}
function vr(e) {
	return e.programAddress === gr && e.data != null && yr(e.data) && e.accounts?.length === 3 && e.accounts[0].address != null && e.accounts[0].role === G.WRITABLE && e.accounts[1].address === hr && e.accounts[1].role === G.READONLY && e.accounts[2].address != null && K(e.accounts[2].role);
}
function yr(e) {
	return e.byteLength === 4 && e[0] === 4 && e[1] === 0 && e[2] === 0 && e[3] === 0;
}
function br(e, t, n) {
	let r = t[0];
	if (!r || !vr(r)) return {
		blockhash: e,
		lastValidBlockHeight: n ?? 2n ** 64n - 1n
	};
	{
		let t = r.accounts[0].address;
		Ze(t);
		let n = r.accounts[2].address;
		return Ze(n), {
			nonce: e,
			nonceAccountAddress: t,
			nonceAuthorityAddress: n
		};
	}
}
function xr(e, t) {
	let n = mr(e.staticAccounts), r = dr(e), i = pr(e.instructions, r), a = br(e.lifetimeToken, i, t?.lastValidBlockHeight);
	return We($({ version: "legacy" }), (e) => lr(n, e), (e) => Q(i, e), (e) => "blockhash" in a ? J(a, e) : wr(a, e));
}
function Sr(e) {
	return "lifetimeConstraint" in e && typeof e.lifetimeConstraint.nonce == "string" && e.instructions[0] != null && vr(e.instructions[0]);
}
function Cr(e, t, n) {
	return e.accounts[0].address === t && e.accounts[2].address === n;
}
function wr({ nonce: e, nonceAccountAddress: t, nonceAuthorityAddress: n }, r) {
	let i, a = r.instructions[0];
	if (a && vr(a)) {
		if (Cr(a, t, n)) {
			if (Sr(r) && r.lifetimeConstraint.nonce === e) return r;
			i = [a, ...r.instructions.slice(1)];
		} else i = [Object.freeze(_r(t, n)), ...r.instructions.slice(1)];
	} else i = [Object.freeze(_r(t, n)), ...r.instructions];
	return Object.freeze({
		...r,
		instructions: Object.freeze(i),
		lifetimeConstraint: Object.freeze({ nonce: e })
	});
}
function Tr(e, t) {
	let n = e.map((e) => e.lookupTableAddress).filter((e) => t[e] === void 0);
	if (n.length > 0) throw new h(ge, { lookupTableAddresses: n });
	let r = [], i = [];
	for (let n of e) {
		let e = t[n.lookupTableAddress], a = n.readonlyIndexes, o = n.writableIndexes, s = Math.max(...a, ...o);
		if (s >= e.length) throw new h(ce, {
			highestKnownIndex: e.length - 1,
			highestRequestedIndex: s,
			lookupTableAddress: n.lookupTableAddress
		});
		let c = a.map((t) => ({
			address: e[t],
			addressIndex: t,
			lookupTableAddress: n.lookupTableAddress,
			role: G.READONLY
		}));
		r.push(...c);
		let l = o.map((t) => ({
			address: e[t],
			addressIndex: t,
			lookupTableAddress: n.lookupTableAddress,
			role: G.WRITABLE
		}));
		i.push(...l);
	}
	return [...i, ...r];
}
function Er(e, t) {
	let n = mr(e.staticAccounts), r = dr(e), i = "addressTableLookups" in e && e.addressTableLookups !== void 0 && e.addressTableLookups.length > 0 ? Tr(e.addressTableLookups, t?.addressesByLookupTableAddress ?? {}) : [], a = [...r, ...i], o = pr(e.instructions, a), s = br(e.lifetimeToken, o, t?.lastValidBlockHeight);
	return We($({ version: 0 }), (e) => lr(n, e), (e) => Q(o, e), (e) => "blockhash" in s ? J(s, e) : wr(s, e));
}
function Dr(e, t) {
	let [n] = [
		[
			"priorityFeeLamports",
			"u64",
			Tn
		],
		[
			"computeUnitLimit",
			"u32",
			En
		],
		[
			"loadedAccountsDataSizeLimit",
			"u32",
			Dn
		],
		[
			"heapSize",
			"u32",
			On
		]
	].reduce(([n, r], [i, a, o]) => {
		if (!o(e)) return [n, r];
		let s = t[r];
		if (s.kind !== a) throw new h(_e, {
			actualKind: s.kind,
			configName: i,
			expectedKind: a
		});
		return [{
			...n,
			[i]: s.value
		}, r + 1];
	}, [{}, 0]);
	return n;
}
function Or(e, t, n) {
	let r = n[e.programAccountIndex]?.address;
	if (!r) throw new h(Pe, { index: e.programAccountIndex });
	let i = t.instructionAccountIndices.map((e) => n[e]), a = t.instructionData;
	return Object.freeze({
		programAddress: r,
		...i && i.length ? { accounts: Object.freeze(i) } : {},
		...a && a.length ? { data: a } : {}
	});
}
function kr(e, t, n) {
	if (e.length !== t.length) throw new h(ue, {
		numInstructionHeaders: e.length,
		numInstructionPayloads: t.length
	});
	return e.map((e, r) => Or(e, t[r], n));
}
function Ar(e, t) {
	let n = mr(e.staticAccounts), r = dr(e), i = Dr(e.configMask, e.configValues), a = kr(e.instructionHeaders, e.instructionPayloads, r), o = br(e.lifetimeToken, a, t?.lastValidBlockHeight);
	return We($({ version: 1 }), (e) => wn(i) ? e : Object.freeze({
		...e,
		config: Object.freeze(i)
	}), (e) => lr(n, e), (e) => Q(a, e), (e) => "blockhash" in o ? J(o, e) : wr(o, e));
}
function jr(e, t) {
	let n = e.version;
	if (n === "legacy") return xr(e, t);
	if (n === 0) return Er(e, t);
	if (n === 1) return Ar(e, t);
	throw new h(g, { unsupportedVersion: n });
}
// node_modules/@solana/transactions/dist/index.browser.mjs
function Mr(e) {
	let t = Object.values(e);
	if (t.length === 0) throw new h(me);
	return t.map((e) => e || (/* @__PURE__ */ new Uint8Array(64)).fill(0));
}
function Nr() {
	return p(F(s(B(), 64), { size: E() }), Mr);
}
function Pr(e) {
	return p(F(s(B(), 64), {
		description: "signatures",
		size: e
	}), Mr);
}
var Fr = 128, Ir = 127;
function Lr(e) {
	if (e.length === 0) throw new h(le);
	return Y().decode(e) === 1 ? "messageFirst" : "signaturesFirst";
}
function Rr(e) {
	if (e.length === 0) throw new h(he);
	let t = e[0];
	if ((t & Fr) === 0) return "signaturesFirst";
	let n = t & Ir;
	if (n === 0) throw new h(Te, {
		firstByte: t,
		transactionBytes: e
	});
	if (n === 1) return "messageFirst";
	throw new h(g, { unsupportedVersion: n });
}
function zr() {
	return Rt((e) => Lr(e.messageBytes) === "signaturesFirst", Br(), Hr());
}
function Br() {
	return U([["signatures", Nr()], ["messageBytes", B()]]);
}
function Vr(e, t) {
	if (e.length < t + 2) throw new h(ae, { messageBytes: e });
	return e[t + 1];
}
function Hr() {
	let e = B();
	return u({
		getSizeFromValue: (e) => {
			let t = Vr(e.messageBytes, 0);
			return e.messageBytes.length + t * 64;
		},
		write: (t, n, r) => (r = e.write(t.messageBytes, n, r), r = Pr(Vr(t.messageBytes, 0)).write(t.signatures, n, r), r)
	});
}
function Ur() {
	return zt((e) => Rr(e) === "signaturesFirst", Wr(), Gr());
}
function Wr() {
	return n(W([["signatures", I(l(V(), 64), { size: D() })], ["messageBytes", V()]]), qr);
}
function Gr() {
	return n(Kr(), Jr);
}
function Kr() {
	return a({ read(e, t) {
		let n = Vr(e, t), r = n * 64, i = e.length - t - r;
		if (i < 0) throw new h(ze, {
			numExpectedSignatures: n,
			transactionBytes: e.subarray(t),
			transactionBytesLength: e.length - t
		});
		let a = e.subarray(t, t + i), [o, s] = I(l(V(), 64), { size: n }).read(e, t + i);
		return [{
			messageBytes: a,
			signatures: o
		}, s];
	} });
}
function qr(e) {
	let { messageBytes: t, signatures: n } = e, [r, i, a] = Ot([
		Y(),
		re(j(), 2),
		I(y(), { size: D() })
	]).decode(t), o = a.slice(0, i);
	if (o.length !== n.length) throw new h(De, {
		numRequiredSignatures: i,
		signaturesLength: n.length,
		signerAddresses: o
	});
	let s = Yr(o, n);
	return {
		messageBytes: t,
		signatures: Object.freeze(s)
	};
}
function Jr(e) {
	let { messageBytes: t, signatures: n } = e, r = t[1], i = I(y(), { size: r }).decode(t, 42);
	if (i.length !== n.length) throw new h(De, {
		numRequiredSignatures: r,
		signaturesLength: n.length,
		signerAddresses: i
	});
	return {
		messageBytes: t,
		signatures: Yr(i, n)
	};
}
function Yr(e, t) {
	let n = {};
	return e.forEach((e, r) => {
		let i = t[r];
		i.every((e) => e === 0) ? n[e] = null : n[e] = i;
	}), Object.freeze(n);
}
function Xr(e) {
	let t = sr(e), n = Rn().encode(t), r = t.staticAccounts.slice(0, t.header.numSignerAccounts), i = {};
	for (let e of r) i[e] = null;
	let a;
	return Gt(e) ? a = {
		blockhash: e.lifetimeConstraint.blockhash,
		lastValidBlockHeight: e.lifetimeConstraint.lastValidBlockHeight
	} : Sr(e) && (a = {
		nonce: e.lifetimeConstraint.nonce,
		nonceAccountAddress: e.instructions[0].accounts[0].address
	}), Object.freeze({
		...a ? { lifetimeConstraint: a } : void 0,
		messageBytes: n,
		signatures: Object.freeze(i)
	});
}
export { ft as _, $ as a, J as c, U as d, O as f, v as g, Qe as h, cr as i, G as l, A as m, Ur as n, jr as o, vt as p, zr as r, zn as s, Xr as t, Ut as u };
