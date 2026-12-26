import { C as e, E as t, N as n, T as r, a as i, h as a, l as o, m as s, n as c, o as ee, p as l, r as u, s as d, t as te, w as ne } from "./utils-Bg_GG7zN.js";
// node_modules/viem/_esm/errors/version.js
var f = "2.57.17", p = {
	getDocsUrl: ({ docsBaseUrl: e, docsPath: t = "", docsSlug: n }) => t ? `${e ?? "https://viem.sh"}${t}${n ? `#${n}` : ""}` : void 0,
	version: `viem@${f}`
}, m = class e extends Error {
	constructor(t, n = {}) {
		let r = n.cause instanceof e ? n.cause.details : n.cause?.message ? n.cause.message : n.details, i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = p.getDocsUrl?.({
			...n,
			docsPath: i
		}), o = [
			t || "An error occurred.",
			"",
			...n.metaMessages ? [...n.metaMessages, ""] : [],
			...a ? [`Docs: ${a}`] : [],
			...r ? [`Details: ${r}`] : [],
			...p.version ? [`Version: ${p.version}`] : []
		].join("\n");
		super(o, n.cause ? { cause: n.cause } : void 0), Object.defineProperty(this, "details", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docsPath", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "metaMessages", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "shortMessage", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "version", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "BaseError"
		}), this.details = r, this.docsPath = i, this.metaMessages = n.metaMessages, this.name = n.name ?? this.name, this.shortMessage = t, this.version = f;
	}
	walk(e) {
		return h(this, e);
	}
};
function h(e, t) {
	return t?.(e) ? e : e && typeof e == "object" && "cause" in e && e.cause !== void 0 ? h(e.cause, t) : t ? null : e;
}
// node_modules/viem/_esm/errors/address.js
var g = class extends m {
	constructor({ address: e }) {
		super(`Address "${e}" is invalid.`, {
			metaMessages: ["- Address must be a hex value of 20 bytes (40 hex characters).", "- Address must match its checksum counterpart."],
			name: "InvalidAddressError"
		});
	}
};
// node_modules/viem/_esm/utils/data/isHex.js
function _(e, { even: t = !1, strict: n = !0 } = {}) {
	return !e || typeof e != "string" || t && e.length % 2 != 0 ? !1 : n ? /^0x[0-9a-fA-F]*$/.test(e) : e.startsWith("0x");
}
// node_modules/viem/_esm/errors/data.js
var re = class extends m {
	constructor({ offset: e, position: t, size: n }) {
		super(`Slice ${t === "start" ? "starting" : "ending"} at offset "${e}" is out-of-bounds (size: ${n}).`, { name: "SliceOffsetOutOfBoundsError" });
	}
}, v = class extends m {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (${e}) exceeds padding size (${t}).`, { name: "SizeExceedsPaddingSizeError" });
	}
}, ie = class extends m {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} is expected to be ${t} ${n} long, but is ${e} ${n} long.`, { name: "InvalidBytesLengthError" });
	}
};
// node_modules/viem/_esm/utils/data/pad.js
function y(e, { dir: t, size: n = 32 } = {}) {
	return typeof e == "string" ? b(e, {
		dir: t,
		size: n
	}) : ae(e, {
		dir: t,
		size: n
	});
}
function b(e, { dir: t, size: n = 32 } = {}) {
	if (n === null) return e;
	let r = e.replace("0x", "");
	if (r.length > n * 2) throw new v({
		size: Math.ceil(r.length / 2),
		targetSize: n,
		type: "hex"
	});
	return `0x${r[t === "right" ? "padEnd" : "padStart"](n * 2, "0")}`;
}
function ae(e, { dir: t, size: n = 32 } = {}) {
	if (n === null) return e;
	if (e.length > n) throw new v({
		size: e.length,
		targetSize: n,
		type: "bytes"
	});
	let r = new Uint8Array(n);
	for (let i = 0; i < n; i++) {
		let a = t === "right";
		r[a ? i : n - i - 1] = e[a ? i : e.length - i - 1];
	}
	return r;
}
// node_modules/viem/_esm/errors/encoding.js
var x = class extends m {
	constructor({ max: e, min: t, signed: n, size: r, value: i }) {
		super(`Number "${i}" is not in safe ${r ? `${r * 8}-bit ${n ? "signed" : "unsigned"} ` : ""}integer range ${e ? `(${t} to ${e})` : `(above ${t})`}`, { name: "IntegerOutOfRangeError" });
	}
}, S = class extends m {
	constructor(e) {
		super(`Bytes value "${e}" is not a valid boolean. The bytes array must contain a single byte of either a 0 or 1 value.`, { name: "InvalidBytesBooleanError" });
	}
}, C = class extends m {
	constructor(e) {
		super(`Hex value "${e}" is not a valid boolean. The hex value must be "0x0" (false) or "0x1" (true).`, { name: "InvalidHexBooleanError" });
	}
}, oe = class extends m {
	constructor(e) {
		super(`Hex value "${e}" is an odd length (${e.length}). It must be an even length.`, { name: "InvalidHexValueError" });
	}
}, w = class extends m {
	constructor({ limit: e }) {
		super(`RLP depth limit of \`${e}\` exceeded.`, { name: "RlpDepthLimitExceededError" });
	}
}, se = class extends m {
	constructor({ consumed: e, declared: t }) {
		super(`RLP list items consumed \`${e}\` bytes but the list declared a length of \`${t}\`.`, { name: "RlpListBoundaryExceededError" });
	}
}, ce = class extends m {
	constructor({ count: e }) {
		super(`RLP payload encodes a single item, but \`${e}\` trailing ${e === 1 ? "byte remains" : "bytes remain"}.`, { name: "RlpTrailingBytesError" });
	}
}, le = class extends m {
	constructor({ givenSize: e, maxSize: t }) {
		super(`Size cannot exceed ${t} bytes. Given size: ${e} bytes.`, { name: "SizeOverflowError" });
	}
};
// node_modules/viem/_esm/utils/data/size.js
function T(e) {
	return _(e, { strict: !1 }) ? Math.ceil((e.length - 2) / 2) : e.length;
}
// node_modules/viem/_esm/utils/data/trim.js
function E(e, { dir: t = "left" } = {}) {
	let n = typeof e == "string" ? e.replace("0x", "") : e, r = 0;
	for (let e = 0; e < n.length - 1 && n[t === "left" ? e : n.length - e - 1].toString() === "0"; e++) r++;
	return n = t === "left" ? n.slice(r) : n.slice(0, n.length - r), typeof e == "string" ? (n.length === 1 && t === "right" && (n = `${n}0`), `0x${n.length % 2 == 1 ? `0${n}` : n}`) : n;
}
// node_modules/viem/_esm/utils/encoding/fromHex.js
function D(e, { size: t }) {
	if (T(e) > t) throw new le({
		givenSize: T(e),
		maxSize: t
	});
}
function O(e, t = {}) {
	let { signed: n } = t;
	t.size && D(e, { size: t.size });
	let r = BigInt(e);
	if (!n) return r;
	let i = Math.ceil((e.length - 2) / 2);
	return r <= (1n << BigInt(i) * 8n - 1n) - 1n ? r : r - BigInt(`0x${"f".padStart(i * 2, "f")}`) - 1n;
}
function ue(e, t = {}) {
	let n = e;
	if (t.size && (D(n, { size: t.size }), n = E(n)), E(n) === "0x00") return !1;
	if (E(n) === "0x01") return !0;
	throw new C(n);
}
function de(e, t = {}) {
	let n = O(e, t), r = Number(n);
	if (!Number.isSafeInteger(r)) throw new x({
		max: `${2 ** 53 - 1}`,
		min: `${-(2 ** 53 - 1)}`,
		signed: t.signed,
		size: t.size,
		value: `${n}n`
	});
	return r;
}
function fe(e, t = {}) {
	let n = R(e);
	return t.size && (D(n, { size: t.size }), n = E(n, { dir: "right" })), new TextDecoder().decode(n);
}
// node_modules/viem/_esm/utils/encoding/toHex.js
var pe = /*#__PURE__*/ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function k(e, t = {}) {
	return typeof e == "number" || typeof e == "bigint" ? M(e, t) : typeof e == "string" ? N(e, t) : typeof e == "boolean" ? A(e, t) : j(e, t);
}
function A(e, t = {}) {
	let n = `0x${Number(e)}`;
	return typeof t.size == "number" ? (D(n, { size: t.size }), y(n, { size: t.size })) : n;
}
function j(e, t = {}) {
	let n = "";
	for (let t = 0; t < e.length; t++) n += pe[e[t]];
	let r = `0x${n}`;
	return typeof t.size == "number" ? (D(r, { size: t.size }), y(r, {
		dir: "right",
		size: t.size
	})) : r;
}
function M(e, t = {}) {
	let { signed: n, size: r } = t, i = BigInt(e), a;
	r ? a = n ? (1n << BigInt(r) * 8n - 1n) - 1n : 2n ** (BigInt(r) * 8n) - 1n : typeof e == "number" && (a = BigInt(2 ** 53 - 1));
	let o = typeof a == "bigint" && n ? -a - 1n : 0;
	if (a && i > a || i < o) {
		let t = typeof e == "bigint" ? "n" : "";
		throw new x({
			max: a ? `${a}${t}` : void 0,
			min: `${o}${t}`,
			signed: n,
			size: r,
			value: `${e}${t}`
		});
	}
	let s = `0x${(n && i < 0 ? (1n << BigInt(r * 8)) + BigInt(i) : i).toString(16)}`;
	return r ? y(s, { size: r }) : s;
}
var me = /*#__PURE__*/ new TextEncoder();
function N(e, t = {}) {
	return j(me.encode(e), t);
}
// node_modules/viem/_esm/utils/encoding/toBytes.js
var he = /*#__PURE__*/ new TextEncoder();
function P(e, t = {}) {
	return typeof e == "number" || typeof e == "bigint" ? ge(e, t) : typeof e == "boolean" ? F(e, t) : _(e) ? R(e, t) : z(e, t);
}
function F(e, t = {}) {
	let n = /* @__PURE__ */ new Uint8Array(1);
	return n[0] = Number(e), typeof t.size == "number" ? (D(n, { size: t.size }), y(n, { size: t.size })) : n;
}
var I = {
	zero: 48,
	nine: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function L(e) {
	if (e >= I.zero && e <= I.nine) return e - I.zero;
	if (e >= I.A && e <= I.F) return e - (I.A - 10);
	if (e >= I.a && e <= I.f) return e - (I.a - 10);
}
function R(e, t = {}) {
	let n = e;
	t.size && (D(n, { size: t.size }), n = y(n, {
		dir: "right",
		size: t.size
	}));
	let r = n.slice(2);
	r.length % 2 && (r = `0${r}`);
	let i = r.length / 2, a = new Uint8Array(i);
	for (let e = 0, t = 0; e < i; e++) {
		let n = L(r.charCodeAt(t++)), i = L(r.charCodeAt(t++));
		if (n === void 0 || i === void 0) throw new m(`Invalid byte sequence ("${r[t - 2]}${r[t - 1]}" in "${r}").`);
		a[e] = n * 16 + i;
	}
	return a;
}
function ge(e, t) {
	return R(M(e, t));
}
function z(e, t = {}) {
	let n = he.encode(e);
	return typeof t.size == "number" ? (D(n, { size: t.size }), y(n, {
		dir: "right",
		size: t.size
	})) : n;
}
// node_modules/viem/node_modules/@noble/hashes/esm/sha3.js
var _e = BigInt(0), B = BigInt(1), ve = BigInt(2), ye = BigInt(7), be = BigInt(256), xe = BigInt(113), V = [], H = [], U = [];
for (let e = 0, t = B, n = 1, r = 0; e < 24; e++) {
	[n, r] = [r, (2 * n + 3 * r) % 5], V.push(2 * (5 * r + n)), H.push((e + 1) * (e + 2) / 2 % 64);
	let i = _e;
	for (let e = 0; e < 7; e++) t = (t << B ^ (t >> ye) * xe) % be, t & ve && (i ^= B << (B << /* @__PURE__ */ BigInt(e)) - B);
	U.push(i);
}
var W = n(U, !0), Se = W[0], Ce = W[1], G = (t, n, i) => i > 32 ? e(t, n, i) : r(t, n, i), K = (e, n, r) => r > 32 ? ne(e, n, r) : t(e, n, r);
function we(e, t = 24) {
	let n = /* @__PURE__ */ new Uint32Array(10);
	for (let r = 24 - t; r < 24; r++) {
		for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
		for (let t = 0; t < 10; t += 2) {
			let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = G(a, o, 1) ^ n[r], c = K(a, o, 1) ^ n[r + 1];
			for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
		}
		let t = e[2], i = e[3];
		for (let n = 0; n < 24; n++) {
			let r = H[n], a = G(t, i, r), o = K(t, i, r), s = V[n];
			t = e[s], i = e[s + 1], e[s] = a, e[s + 1] = o;
		}
		for (let t = 0; t < 50; t += 10) {
			for (let r = 0; r < 10; r++) n[r] = e[t + r];
			for (let r = 0; r < 10; r++) e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
		}
		e[0] ^= Se[r], e[1] ^= Ce[r];
	}
	d(n);
}
var Te = class e extends te {
	constructor(e, t, n, r = !1, o = 24) {
		if (super(), this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, this.enableXOF = !1, this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.rounds = o, i(n), !(0 < e && e < 200)) throw Error("only keccak-f1600 function is supported");
		this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = a(this.state);
	}
	clone() {
		return this._cloneInto();
	}
	keccak() {
		l(this.state32), we(this.state32, this.rounds), l(this.state32), this.posOut = 0, this.pos = 0;
	}
	update(e) {
		u(this), e = s(e), c(e);
		let { blockLen: t, state: n } = this, r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(t - this.pos, r - i);
			for (let t = 0; t < a; t++) n[this.pos++] ^= e[i++];
			this.pos === t && this.keccak();
		}
		return this;
	}
	finish() {
		if (this.finished) return;
		this.finished = !0;
		let { state: e, suffix: t, pos: n, blockLen: r } = this;
		e[n] ^= t, t & 128 && n === r - 1 && this.keccak(), e[r - 1] ^= 128, this.keccak();
	}
	writeInto(e) {
		u(this, !1), c(e), this.finish();
		let t = this.state, { blockLen: n } = this;
		for (let r = 0, i = e.length; r < i;) {
			this.posOut >= n && this.keccak();
			let a = Math.min(n - this.posOut, i - r);
			e.set(t.subarray(this.posOut, this.posOut + a), r), this.posOut += a, r += a;
		}
		return e;
	}
	xofInto(e) {
		if (!this.enableXOF) throw Error("XOF is not possible for this instance");
		return this.writeInto(e);
	}
	xof(e) {
		return i(e), this.xofInto(new Uint8Array(e));
	}
	digestInto(e) {
		if (ee(e, this), this.finished) throw Error("digest() was already called");
		return this.writeInto(e), this.destroy(), e;
	}
	digest() {
		return this.digestInto(new Uint8Array(this.outputLen));
	}
	destroy() {
		this.destroyed = !0, d(this.state);
	}
	_cloneInto(t) {
		let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
		return t ||= new e(n, r, i, o, a), t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.destroyed = this.destroyed, t;
	}
}, q = /* @__PURE__ */ ((e, t, n) => o(() => new Te(t, e, n)))(1, 136, 32);
// node_modules/viem/_esm/utils/hash/keccak256.js
function J(e, t) {
	let n = t || "hex", r = q(_(e, { strict: !1 }) ? P(e) : e);
	return n === "bytes" ? r : k(r);
}
// node_modules/viem/_esm/utils/lru.js
var Y = class extends Map {
	constructor(e) {
		super(), Object.defineProperty(this, "maxSize", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.maxSize = e;
	}
	get(e) {
		let t = super.get(e);
		return super.has(e) && (super.delete(e), super.set(e, t)), t;
	}
	set(e, t) {
		if (super.has(e) && super.delete(e), super.set(e, t), this.maxSize && this.size > this.maxSize) {
			let e = super.keys().next().value;
			e !== void 0 && super.delete(e);
		}
		return this;
	}
}, Ee = /^0x[a-fA-F0-9]{40}$/, X = /*#__PURE__*/ new Y(8192);
function Z(e, t) {
	let { strict: n = !0 } = t ?? {}, r = `${e}.${n}`;
	if (X.has(r)) return X.get(r);
	let i = Ee.test(e) ? e.toLowerCase() === e || !n || $(e) === e : !1;
	return X.set(r, i), i;
}
// node_modules/viem/_esm/utils/address/getAddress.js
var Q = /*#__PURE__*/ new Y(8192);
function $(e, t) {
	if (Q.has(`${e}.${t}`)) return Q.get(`${e}.${t}`);
	let n = t ? `${t}${e.toLowerCase()}` : e.substring(2).toLowerCase(), r = J(z(n), "bytes"), i = (t ? n.substring(`${t}0x`.length) : n).split("");
	for (let e = 0; e < 40; e += 2) r[e >> 1] >> 4 >= 8 && i[e] && (i[e] = i[e].toUpperCase()), (r[e >> 1] & 15) >= 8 && i[e + 1] && (i[e + 1] = i[e + 1].toUpperCase());
	let a = `0x${i.join("")}`;
	return Q.set(`${e}.${t}`, a), a;
}
function De(e, t) {
	if (!Z(e, { strict: !1 })) throw new g({ address: e });
	return $(e, t);
}
export { ie as A, S as C, ce as D, se as E, _ as M, g as N, y as O, m as P, x as S, w as T, ue as _, J as a, E as b, z as c, j as d, M as f, O as g, D as h, Y as i, re as j, b as k, P as l, k as m, De as n, q as o, N as p, Z as r, R as s, $ as t, A as u, de as v, oe as w, T as x, fe as y };
