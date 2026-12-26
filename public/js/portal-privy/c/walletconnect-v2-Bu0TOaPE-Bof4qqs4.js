import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { _ as t, a as n, b as r, d as i, f as a, g as o, i as s, m as c, n as l, o as u, p as d, s as f, t as p, u as m } from "./index.es-BXbpsekd.js";
import { n as h, t as g } from "./dist-nI4gDZCH.js";
import { n as _, t as v } from "./dist-Bt2QReYG.js";
import { C as y, S as b, _ as x, a as S, b as C, c as w, d as T, f as E, g as D, h as O, i as k, l as A, m as j, n as M, o as N, p as P, r as F, s as I, t as L, u as R, v as ee, w as te, x as ne, y as re } from "./index.es-BZQRTDkW.js";
import { n as ie, t as ae } from "./esm-RZFNv95X.js";
import { n as oe, t as se } from "./dist-CimwGqRv.js";
import { t as ce } from "./lib-CvC0QcIM.js";
import { c as le } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { T as ue, b as de, i as fe, r as pe, u as me } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { n as he } from "./wallet-connect-rMnM1V_M-BrNli6JR.js";
import { N as ge, t as _e, w as ve, y as ye } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { a as be, i as xe, n as Se, o as Ce, r as we, t as Te } from "./walletconnect-registry-DLO3PACH-xgQonkPB.js";
v(), h();
var Ee = /* @__PURE__ */ e(r()), z = y(), De = b(), Oe = ne(), ke = /* @__PURE__ */ BigInt(2 ** 32 - 1), Ae = /* @__PURE__ */ BigInt(32);
function je(e, t = !1) {
	return t ? {
		h: Number(e & ke),
		l: Number(e >> Ae & ke)
	} : {
		h: Number(e >> Ae & ke) | 0,
		l: Number(e & ke) | 0
	};
}
function Me(e, t = !1) {
	let n = e.length, r = new Uint32Array(n), i = new Uint32Array(n);
	for (let a = 0; a < n; a++) {
		let { h: n, l: o } = je(e[a], t);
		[r[a], i[a]] = [n, o];
	}
	return [r, i];
}
var Ne = (e, t, n) => e >>> n, Pe = (e, t, n) => e << 32 - n | t >>> n, Fe = (e, t, n) => e >>> n | t << 32 - n, Ie = (e, t, n) => e << 32 - n | t >>> n, Le = (e, t, n) => e << 64 - n | t >>> n - 32, Re = (e, t, n) => e >>> n - 32 | t << 64 - n, ze = (e, t) => t, Be = (e, t) => e, Ve = (e, t, n) => e << n | t >>> 32 - n, He = (e, t, n) => t << n | e >>> 32 - n, Ue = (e, t, n) => t << n - 32 | e >>> 64 - n, We = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Ge(e, t, n, r) {
	let i = (t >>> 0) + (r >>> 0);
	return {
		h: e + n + (i / 2 ** 32 | 0) | 0,
		l: i | 0
	};
}
var Ke = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), qe = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, Je = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Ye = (e, t, n, r, i) => t + n + r + i + (e / 2 ** 32 | 0) | 0, Xe = (e, t, n, r, i) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0), Ze = (e, t, n, r, i, a) => t + n + r + i + a + (e / 2 ** 32 | 0) | 0, Qe = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
// node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/utils.js
function $e(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function et(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function tt(e, ...t) {
	if (!$e(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function nt(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.createHasher");
	et(e.outputLen), et(e.blockLen);
}
function rt(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function it(e, t) {
	tt(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function at(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function ot(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function st(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ct(e, t) {
	return e << 32 - t | e >>> t;
}
var lt = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function ut(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
var dt = lt ? (e) => e : (e) => ut(e);
function ft(e) {
	for (let t = 0; t < e.length; t++) e[t] = ut(e[t]);
	return e;
}
var pt = lt ? (e) => e : ft, mt = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", ht = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function gt(e) {
	if (tt(e), mt) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += ht[e[n]];
	return t;
}
var _t = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function vt(e) {
	if (e >= _t._0 && e <= _t._9) return e - _t._0;
	if (e >= _t.A && e <= _t.F) return e - (_t.A - 10);
	if (e >= _t.a && e <= _t.f) return e - (_t.a - 10);
}
function yt(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (mt) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = vt(e.charCodeAt(i)), a = vt(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function bt(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function xt(e) {
	return typeof e == "string" && (e = bt(e)), tt(e), e;
}
function St(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		tt(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var Ct = class {};
function wt(e) {
	let t = (t) => e().update(xt(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function Tt(e) {
	let t = (t, n) => e(n).update(xt(t)).digest(), n = e({});
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}
function Et(e = 32) {
	if (Qe && typeof Qe.getRandomValues == "function") return Qe.getRandomValues(new Uint8Array(e));
	if (Qe && typeof Qe.randomBytes == "function") return Uint8Array.from(Qe.randomBytes(e));
	throw Error("crypto.getRandomValues must be defined");
}
// node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/sha3.js
var Dt = BigInt(0), Ot = BigInt(1), kt = BigInt(2), At = BigInt(7), jt = BigInt(256), Mt = BigInt(113), Nt = [], Pt = [], Ft = [];
for (let e = 0, t = Ot, n = 1, r = 0; e < 24; e++) {
	[n, r] = [r, (2 * n + 3 * r) % 5], Nt.push(2 * (5 * r + n)), Pt.push((e + 1) * (e + 2) / 2 % 64);
	let i = Dt;
	for (let e = 0; e < 7; e++) t = (t << Ot ^ (t >> At) * Mt) % jt, t & kt && (i ^= Ot << (Ot << /* @__PURE__ */ BigInt(e)) - Ot);
	Ft.push(i);
}
var It = Me(Ft, !0), Lt = It[0], Rt = It[1], zt = (e, t, n) => n > 32 ? Ue(e, t, n) : Ve(e, t, n), Bt = (e, t, n) => n > 32 ? We(e, t, n) : He(e, t, n);
function Vt(e, t = 24) {
	let n = /* @__PURE__ */ new Uint32Array(10);
	for (let r = 24 - t; r < 24; r++) {
		for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
		for (let t = 0; t < 10; t += 2) {
			let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = zt(a, o, 1) ^ n[r], c = Bt(a, o, 1) ^ n[r + 1];
			for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
		}
		let t = e[2], i = e[3];
		for (let n = 0; n < 24; n++) {
			let r = Pt[n], a = zt(t, i, r), o = Bt(t, i, r), s = Nt[n];
			t = e[s], i = e[s + 1], e[s] = a, e[s + 1] = o;
		}
		for (let t = 0; t < 50; t += 10) {
			for (let r = 0; r < 10; r++) n[r] = e[t + r];
			for (let r = 0; r < 10; r++) e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
		}
		e[0] ^= Lt[r], e[1] ^= Rt[r];
	}
	ot(n);
}
var Ht = class e extends Ct {
	constructor(e, t, n, r = !1, i = 24) {
		if (super(), this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, this.enableXOF = !1, this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.rounds = i, et(n), !(0 < e && e < 200)) throw Error("only keccak-f1600 function is supported");
		this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = at(this.state);
	}
	clone() {
		return this._cloneInto();
	}
	keccak() {
		pt(this.state32), Vt(this.state32, this.rounds), pt(this.state32), this.posOut = 0, this.pos = 0;
	}
	update(e) {
		rt(this), e = xt(e), tt(e);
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
		rt(this, !1), tt(e), this.finish();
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
		return et(e), this.xofInto(new Uint8Array(e));
	}
	digestInto(e) {
		if (it(e, this), this.finished) throw Error("digest() was already called");
		return this.writeInto(e), this.destroy(), e;
	}
	digest() {
		return this.digestInto(new Uint8Array(this.outputLen));
	}
	destroy() {
		this.destroyed = !0, ot(this.state);
	}
	_cloneInto(t) {
		let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
		return t ||= new e(n, r, i, o, a), t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.destroyed = this.destroyed, t;
	}
}, Ut = /* @__PURE__ */ ((e, t, n) => wt(() => new Ht(t, e, n)))(1, 136, 32), Wt = "0.1.1";
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/internal/errors.js
function Gt() {
	return Wt;
}
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Errors.js
var B = class e extends Error {
	constructor(t, n = {}) {
		let r = (() => {
			if (n.cause instanceof e) {
				if (n.cause.details) return n.cause.details;
				if (n.cause.shortMessage) return n.cause.shortMessage;
			}
			return n.cause && "details" in n.cause && typeof n.cause.details == "string" ? n.cause.details : n.cause?.message ? n.cause.message : n.details;
		})(), i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = `https://oxlib.sh${i ?? ""}`, o = [
			t || "An error occurred.",
			...n.metaMessages ? ["", ...n.metaMessages] : [],
			...r || i ? [
				"",
				r ? `Details: ${r}` : void 0,
				i ? `See: ${a}` : void 0
			] : []
		].filter((e) => typeof e == "string").join("\n");
		super(o, n.cause ? { cause: n.cause } : void 0), Object.defineProperty(this, "details", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docs", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docsPath", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "shortMessage", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "cause", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "BaseError"
		}), Object.defineProperty(this, "version", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: `ox@${Gt()}`
		}), this.cause = n.cause, this.details = r, this.docs = a, this.docsPath = i, this.shortMessage = t;
	}
	walk(e) {
		return Kt(this, e);
	}
};
function Kt(e, t) {
	return t?.(e) ? e : e && typeof e == "object" && "cause" in e && e.cause ? Kt(e.cause, t) : t ? null : e;
}
// node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/_md.js
function qt(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function Jt(e, t, n) {
	return e & t ^ ~e & n;
}
function Yt(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var Xt = class extends Ct {
	constructor(e, t, n, r) {
		super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = st(this.buffer);
	}
	update(e) {
		rt(this), e = xt(e), tt(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = st(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		rt(this), it(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, ot(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		qt(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = st(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
		let c = s / 4, l = this.get();
		if (c > l.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
	}
	clone() {
		return this._cloneInto();
	}
}, Zt = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), Qt = /* @__PURE__ */ Uint32Array.from([
	0xcbbb9d5d,
	0xc1059ed8,
	0x629a292a,
	914150663,
	0x9159015a,
	812702999,
	355462360,
	0xf70e5939,
	0x67332667,
	0xffc00b31,
	0x8eb44a87,
	0x68581511,
	0xdb0c2e0d,
	0x64f98fa7,
	0x47b5481d,
	0xbefa4fa4
]), $t = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xf3bcc908,
	0xbb67ae85,
	0x84caa73b,
	0x3c6ef372,
	0xfe94f82b,
	0xa54ff53a,
	0x5f1d36f1,
	0x510e527f,
	0xade682d1,
	0x9b05688c,
	725511199,
	528734635,
	0xfb41bd6b,
	0x5be0cd19,
	327033209
]), en = /* @__PURE__ */ Uint32Array.from([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), tn = /* @__PURE__ */ new Uint32Array(64), nn = class extends Xt {
	constructor(e = 32) {
		super(64, e, 8, !1), this.A = Zt[0] | 0, this.B = Zt[1] | 0, this.C = Zt[2] | 0, this.D = Zt[3] | 0, this.E = Zt[4] | 0, this.F = Zt[5] | 0, this.G = Zt[6] | 0, this.H = Zt[7] | 0;
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) tn[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = tn[e - 15], n = tn[e - 2], r = ct(t, 7) ^ ct(t, 18) ^ t >>> 3, i = ct(n, 17) ^ ct(n, 19) ^ n >>> 10;
			tn[e] = i + tn[e - 7] + r + tn[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = ct(o, 6) ^ ct(o, 11) ^ ct(o, 25), u = l + t + Jt(o, s, c) + en[e] + tn[e] | 0, d = (ct(n, 2) ^ ct(n, 13) ^ ct(n, 22)) + Yt(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		ot(tn);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), ot(this.buffer);
	}
}, rn = /* @__PURE__ */ Me((/* @__PURE__ */ "0x428a2f98d728ae22.0x7137449123ef65cd.0xb5c0fbcfec4d3b2f.0xe9b5dba58189dbbc.0x3956c25bf348b538.0x59f111f1b605d019.0x923f82a4af194f9b.0xab1c5ed5da6d8118.0xd807aa98a3030242.0x12835b0145706fbe.0x243185be4ee4b28c.0x550c7dc3d5ffb4e2.0x72be5d74f27b896f.0x80deb1fe3b1696b1.0x9bdc06a725c71235.0xc19bf174cf692694.0xe49b69c19ef14ad2.0xefbe4786384f25e3.0x0fc19dc68b8cd5b5.0x240ca1cc77ac9c65.0x2de92c6f592b0275.0x4a7484aa6ea6e483.0x5cb0a9dcbd41fbd4.0x76f988da831153b5.0x983e5152ee66dfab.0xa831c66d2db43210.0xb00327c898fb213f.0xbf597fc7beef0ee4.0xc6e00bf33da88fc2.0xd5a79147930aa725.0x06ca6351e003826f.0x142929670a0e6e70.0x27b70a8546d22ffc.0x2e1b21385c26c926.0x4d2c6dfc5ac42aed.0x53380d139d95b3df.0x650a73548baf63de.0x766a0abb3c77b2a8.0x81c2c92e47edaee6.0x92722c851482353b.0xa2bfe8a14cf10364.0xa81a664bbc423001.0xc24b8b70d0f89791.0xc76c51a30654be30.0xd192e819d6ef5218.0xd69906245565a910.0xf40e35855771202a.0x106aa07032bbd1b8.0x19a4c116b8d2d0c8.0x1e376c085141ab53.0x2748774cdf8eeb99.0x34b0bcb5e19b48a8.0x391c0cb3c5c95a63.0x4ed8aa4ae3418acb.0x5b9cca4f7763e373.0x682e6ff3d6b2b8a3.0x748f82ee5defb2fc.0x78a5636f43172f60.0x84c87814a1f0ab72.0x8cc702081a6439ec.0x90befffa23631e28.0xa4506cebde82bde9.0xbef9a3f7b2c67915.0xc67178f2e372532b.0xca273eceea26619c.0xd186b8c721c0c207.0xeada7dd6cde0eb1e.0xf57d4f7fee6ed178.0x06f067aa72176fba.0x0a637dc5a2c898a6.0x113f9804bef90dae.0x1b710b35131c471b.0x28db77f523047d84.0x32caab7b40c72493.0x3c9ebe0a15c9bebc.0x431d67c49c100d4c.0x4cc5d4becb3e42b6.0x597f299cfc657e2a.0x5fcb6fab3ad6faec.0x6c44198c4a475817".split(".")).map((e) => BigInt(e))), an = rn[0], on = rn[1], sn = /* @__PURE__ */ new Uint32Array(80), cn = /* @__PURE__ */ new Uint32Array(80), ln = class extends Xt {
	constructor(e = 64) {
		super(128, e, 16, !1), this.Ah = $t[0] | 0, this.Al = $t[1] | 0, this.Bh = $t[2] | 0, this.Bl = $t[3] | 0, this.Ch = $t[4] | 0, this.Cl = $t[5] | 0, this.Dh = $t[6] | 0, this.Dl = $t[7] | 0, this.Eh = $t[8] | 0, this.El = $t[9] | 0, this.Fh = $t[10] | 0, this.Fl = $t[11] | 0, this.Gh = $t[12] | 0, this.Gl = $t[13] | 0, this.Hh = $t[14] | 0, this.Hl = $t[15] | 0;
	}
	get() {
		let { Ah: e, Al: t, Bh: n, Bl: r, Ch: i, Cl: a, Dh: o, Dl: s, Eh: c, El: l, Fh: u, Fl: d, Gh: f, Gl: p, Hh: m, Hl: h } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u,
			d,
			f,
			p,
			m,
			h
		];
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.Ah = e | 0, this.Al = t | 0, this.Bh = n | 0, this.Bl = r | 0, this.Ch = i | 0, this.Cl = a | 0, this.Dh = o | 0, this.Dl = s | 0, this.Eh = c | 0, this.El = l | 0, this.Fh = u | 0, this.Fl = d | 0, this.Gh = f | 0, this.Gl = p | 0, this.Hh = m | 0, this.Hl = h | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) sn[n] = e.getUint32(t), cn[n] = e.getUint32(t += 4);
		for (let e = 16; e < 80; e++) {
			let t = sn[e - 15] | 0, n = cn[e - 15] | 0, r = Fe(t, n, 1) ^ Fe(t, n, 8) ^ Ne(t, n, 7), i = Ie(t, n, 1) ^ Ie(t, n, 8) ^ Pe(t, n, 7), a = sn[e - 2] | 0, o = cn[e - 2] | 0, s = Fe(a, o, 19) ^ Le(a, o, 61) ^ Ne(a, o, 6), c = Je(i, Ie(a, o, 19) ^ Re(a, o, 61) ^ Pe(a, o, 6), cn[e - 7], cn[e - 16]), l = Ye(c, r, s, sn[e - 7], sn[e - 16]);
			sn[e] = l | 0, cn[e] = c | 0;
		}
		let { Ah: n, Al: r, Bh: i, Bl: a, Ch: o, Cl: s, Dh: c, Dl: l, Eh: u, El: d, Fh: f, Fl: p, Gh: m, Gl: h, Hh: g, Hl: _ } = this;
		for (let e = 0; e < 80; e++) {
			let t = Fe(u, d, 14) ^ Fe(u, d, 18) ^ Le(u, d, 41), v = Ie(u, d, 14) ^ Ie(u, d, 18) ^ Re(u, d, 41), y = u & f ^ ~u & m, b = d & p ^ ~d & h, x = Xe(_, v, b, on[e], cn[e]), S = Ze(x, g, t, y, an[e], sn[e]), C = x | 0, w = Fe(n, r, 28) ^ Le(n, r, 34) ^ Le(n, r, 39), T = Ie(n, r, 28) ^ Re(n, r, 34) ^ Re(n, r, 39), E = n & i ^ n & o ^ i & o, D = r & a ^ r & s ^ a & s;
			g = m | 0, _ = h | 0, m = f | 0, h = p | 0, f = u | 0, p = d | 0, {h: u, l: d} = Ge(c | 0, l | 0, S | 0, C | 0), c = o | 0, l = s | 0, o = i | 0, s = a | 0, i = n | 0, a = r | 0;
			let O = Ke(C, T, D);
			n = qe(O, S, w, E), r = O | 0;
		}
		({h: n, l: r} = Ge(this.Ah | 0, this.Al | 0, n | 0, r | 0)), {h: i, l: a} = Ge(this.Bh | 0, this.Bl | 0, i | 0, a | 0), {h: o, l: s} = Ge(this.Ch | 0, this.Cl | 0, o | 0, s | 0), {h: c, l: l} = Ge(this.Dh | 0, this.Dl | 0, c | 0, l | 0), {h: u, l: d} = Ge(this.Eh | 0, this.El | 0, u | 0, d | 0), {h: f, l: p} = Ge(this.Fh | 0, this.Fl | 0, f | 0, p | 0), {h: m, l: h} = Ge(this.Gh | 0, this.Gl | 0, m | 0, h | 0), {h: g, l: _} = Ge(this.Hh | 0, this.Hl | 0, g | 0, _ | 0), this.set(n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _);
	}
	roundClean() {
		ot(sn, cn);
	}
	destroy() {
		ot(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
}, un = class extends ln {
	constructor() {
		super(48), this.Ah = Qt[0] | 0, this.Al = Qt[1] | 0, this.Bh = Qt[2] | 0, this.Bl = Qt[3] | 0, this.Ch = Qt[4] | 0, this.Cl = Qt[5] | 0, this.Dh = Qt[6] | 0, this.Dl = Qt[7] | 0, this.Eh = Qt[8] | 0, this.El = Qt[9] | 0, this.Fh = Qt[10] | 0, this.Fl = Qt[11] | 0, this.Gh = Qt[12] | 0, this.Gl = Qt[13] | 0, this.Hh = Qt[14] | 0, this.Hl = Qt[15] | 0;
	}
}, dn = /* @__PURE__ */ Uint32Array.from([
	573645204,
	0xfc2bf72c,
	0x9f555fa3,
	0xc84c64c2,
	596883563,
	0x6f53b151,
	0x96387719,
	0x5940eabd,
	0x96283ee2,
	0xa88effe3,
	0xbe5e1e25,
	0x53863992,
	721525244,
	746961066,
	0xeb72ddc,
	0x81c52ca2
]), fn = class extends ln {
	constructor() {
		super(32), this.Ah = dn[0] | 0, this.Al = dn[1] | 0, this.Bh = dn[2] | 0, this.Bl = dn[3] | 0, this.Ch = dn[4] | 0, this.Cl = dn[5] | 0, this.Dh = dn[6] | 0, this.Dl = dn[7] | 0, this.Eh = dn[8] | 0, this.El = dn[9] | 0, this.Fh = dn[10] | 0, this.Fl = dn[11] | 0, this.Gh = dn[12] | 0, this.Gl = dn[13] | 0, this.Hh = dn[14] | 0, this.Hl = dn[15] | 0;
	}
}, pn = /* @__PURE__ */ wt(() => new nn()), mn = /* @__PURE__ */ wt(() => new ln()), hn = /* @__PURE__ */ wt(() => new un()), gn = /* @__PURE__ */ wt(() => new fn()), _n = pn, vn = /* @__PURE__ */ BigInt(0), yn = /* @__PURE__ */ BigInt(1);
function bn(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function xn(e) {
	if (!bn(e)) throw Error("Uint8Array expected");
}
function Sn(e, t) {
	if (typeof t != "boolean") throw Error(e + " boolean expected, got " + t);
}
function Cn(e) {
	let t = e.toString(16);
	return t.length & 1 ? "0" + t : t;
}
function wn(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? vn : BigInt("0x" + e);
}
var Tn = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", En = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Dn(e) {
	if (xn(e), Tn) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += En[e[n]];
	return t;
}
var On = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function kn(e) {
	if (e >= On._0 && e <= On._9) return e - On._0;
	if (e >= On.A && e <= On.F) return e - (On.A - 10);
	if (e >= On.a && e <= On.f) return e - (On.a - 10);
}
function An(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (Tn) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = kn(e.charCodeAt(i)), a = kn(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function jn(e) {
	return wn(Dn(e));
}
function Mn(e) {
	return xn(e), wn(Dn(Uint8Array.from(e).reverse()));
}
function Nn(e, t) {
	return An(e.toString(16).padStart(t * 2, "0"));
}
function Pn(e, t) {
	return Nn(e, t).reverse();
}
function Fn(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = An(t);
	} catch (t) {
		throw Error(e + " must be hex string or Uint8Array, cause: " + t);
	}
	else if (bn(t)) r = Uint8Array.from(t);
	else throw Error(e + " must be hex string or Uint8Array");
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(e + " of length " + n + " expected, got " + i);
	return r;
}
function In(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		xn(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var Ln = (e) => typeof e == "bigint" && vn <= e;
function Rn(e, t, n) {
	return Ln(e) && Ln(t) && Ln(n) && t <= e && e < n;
}
function zn(e, t, n, r) {
	if (!Rn(t, n, r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Bn(e) {
	let t = 0;
	for (; e > vn; e >>= yn, t += 1);
	return t;
}
var Vn = (e) => (yn << BigInt(e)) - yn, Hn = (e) => new Uint8Array(e), Un = (e) => Uint8Array.from(e);
function Wn(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = Hn(e), i = Hn(e), a = 0, o = () => {
		r.fill(1), i.fill(0), a = 0;
	}, s = (...e) => n(i, r, ...e), c = (e = Hn(0)) => {
		i = s(Un([0]), e), r = s(), e.length !== 0 && (i = s(Un([1]), e), r = s());
	}, l = () => {
		if (a++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			r = s();
			let t = r.slice();
			n.push(t), e += r.length;
		}
		return In(...n);
	};
	return (e, t) => {
		o(), c(e);
		let n;
		for (; !(n = t(l()));) c();
		return o(), n;
	};
}
var Gn = {
	bigint: (e) => typeof e == "bigint",
	function: (e) => typeof e == "function",
	boolean: (e) => typeof e == "boolean",
	string: (e) => typeof e == "string",
	stringOrUint8Array: (e) => typeof e == "string" || bn(e),
	isSafeInteger: (e) => Number.isSafeInteger(e),
	array: (e) => Array.isArray(e),
	field: (e, t) => t.Fp.isValid(e),
	hash: (e) => typeof e == "function" && Number.isSafeInteger(e.outputLen)
};
function Kn(e, t, n = {}) {
	let r = (t, n, r) => {
		let i = Gn[n];
		if (typeof i != "function") throw Error("invalid validator function");
		let a = e[t];
		if (!(r && a === void 0) && !i(a, e)) throw Error("param " + String(t) + " is invalid. Expected " + n + ", got " + a);
	};
	for (let [e, n] of Object.entries(t)) r(e, n, !1);
	for (let [e, t] of Object.entries(n)) r(e, t, !0);
	return e;
}
function qn(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/internal/bytes.js
function Jn(e, t) {
	if (Or(e) > t) throw new jr({
		givenSize: Or(e),
		maxSize: t
	});
}
var Yn = {
	zero: 48,
	nine: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function Xn(e) {
	if (e >= Yn.zero && e <= Yn.nine) return e - Yn.zero;
	if (e >= Yn.A && e <= Yn.F) return e - (Yn.A - 10);
	if (e >= Yn.a && e <= Yn.f) return e - (Yn.a - 10);
}
function Zn(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	if (e.length > r) throw new Mr({
		size: e.length,
		targetSize: r,
		type: "Bytes"
	});
	let i = new Uint8Array(r);
	for (let t = 0; t < r; t++) {
		let a = n === "right";
		i[a ? t : r - t - 1] = e[a ? t : e.length - t - 1];
	}
	return i;
}
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/internal/hex.js
function Qn(e, t) {
	if (pr(e) > t) throw new vr({
		givenSize: pr(e),
		maxSize: t
	});
}
function $n(e, t) {
	if (typeof t == "number" && t > 0 && t > pr(e) - 1) throw new yr({
		offset: t,
		position: "start",
		size: pr(e)
	});
}
function er(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && pr(e) !== n - t) throw new yr({
		offset: n,
		position: "end",
		size: pr(e)
	});
}
function tr(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	let i = e.replace("0x", "");
	if (i.length > r * 2) throw new br({
		size: Math.ceil(i.length / 2),
		targetSize: r,
		type: "Hex"
	});
	return `0x${i[n === "right" ? "padEnd" : "padStart"](r * 2, "0")}`;
}
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Json.js
var nr = "#__bigint";
function rr(e, t, n) {
	return JSON.stringify(e, (e, n) => typeof t == "function" ? t(e, n) : typeof n == "bigint" ? n.toString() + nr : n, n);
}
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Hex.js
var ir = /*#__PURE__*/ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ar(e, t = {}) {
	let { strict: n = !1 } = t;
	if (!e || typeof e != "string") throw new gr(e);
	if (n && !/^0x[0-9a-fA-F]*$/.test(e) || !e.startsWith("0x")) throw new _r(e);
}
function or(...e) {
	return `0x${e.reduce((e, t) => e + t.replace("0x", ""), "")}`;
}
function sr(e) {
	return e instanceof Uint8Array ? cr(e) : Array.isArray(e) ? cr(new Uint8Array(e)) : e;
}
function cr(e, t = {}) {
	let n = "";
	for (let t = 0; t < e.length; t++) n += ir[e[t]];
	let r = `0x${n}`;
	return typeof t.size == "number" ? (Qn(r, t.size), dr(r, t.size)) : r;
}
function lr(e, t = {}) {
	let { signed: n, size: r } = t, i = BigInt(e), a;
	r ? a = n ? (1n << BigInt(r) * 8n - 1n) - 1n : 2n ** (BigInt(r) * 8n) - 1n : typeof e == "number" && (a = BigInt(2 ** 53 - 1));
	let o = typeof a == "bigint" && n ? -a - 1n : 0;
	if (a && i > a || i < o) {
		let t = typeof e == "bigint" ? "n" : "";
		throw new hr({
			max: a ? `${a}${t}` : void 0,
			min: `${o}${t}`,
			signed: n,
			size: r,
			value: `${e}${t}`
		});
	}
	let s = `0x${(n && i < 0 ? (1n << BigInt(r * 8)) + BigInt(i) : i).toString(16)}`;
	return r ? ur(s, r) : s;
}
function ur(e, t) {
	return tr(e, {
		dir: "left",
		size: t
	});
}
function dr(e, t) {
	return tr(e, {
		dir: "right",
		size: t
	});
}
function fr(e, t, n, r = {}) {
	let { strict: i } = r;
	$n(e, t);
	let a = `0x${e.replace("0x", "").slice((t ?? 0) * 2, (n ?? e.length) * 2)}`;
	return i && er(a, t, n), a;
}
function pr(e) {
	return Math.ceil((e.length - 2) / 2);
}
function mr(e, t = {}) {
	let { strict: n = !1 } = t;
	try {
		return ar(e, { strict: n }), !0;
	} catch {
		return !1;
	}
}
var hr = class extends B {
	constructor({ max: e, min: t, signed: n, size: r, value: i }) {
		super(`Number \`${i}\` is not in safe${r ? ` ${r * 8}-bit` : ""}${n ? " signed" : " unsigned"} integer range ${e ? `(\`${t}\` to \`${e}\`)` : `(above \`${t}\`)`}`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.IntegerOutOfRangeError"
		});
	}
}, gr = class extends B {
	constructor(e) {
		super(`Value \`${typeof e == "object" ? rr(e) : e}\` of type \`${typeof e}\` is an invalid hex type.`, { metaMessages: ["Hex types must be represented as `\"0x${string}\"`."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.InvalidHexTypeError"
		});
	}
}, _r = class extends B {
	constructor(e) {
		super(`Value \`${e}\` is an invalid hex value.`, { metaMessages: ["Hex values must start with `\"0x\"` and contain only hexadecimal characters (0-9, a-f, A-F)."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.InvalidHexValueError"
		});
	}
}, vr = class extends B {
	constructor({ givenSize: e, maxSize: t }) {
		super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SizeOverflowError"
		});
	}
}, yr = class extends B {
	constructor({ offset: e, position: t, size: n }) {
		super(`Slice ${t === "start" ? "starting" : "ending"} at offset \`${e}\` is out-of-bounds (size: \`${n}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SliceOffsetOutOfBoundsError"
		});
	}
}, br = class extends B {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SizeExceedsPaddingSizeError"
		});
	}
}, xr = /*#__PURE__*/ new TextEncoder();
function Sr(e) {
	if (!(e instanceof Uint8Array) && (!e || typeof e != "object" || !("BYTES_PER_ELEMENT" in e) || e.BYTES_PER_ELEMENT !== 1 || e.constructor.name !== "Uint8Array")) throw new Ar(e);
}
function Cr(e) {
	return e instanceof Uint8Array ? e : typeof e == "string" ? Tr(e) : wr(e);
}
function wr(e) {
	return e instanceof Uint8Array ? e : new Uint8Array(e);
}
function Tr(e, t = {}) {
	let { size: n } = t, r = e;
	n && (Qn(e, n), r = dr(e, n));
	let i = r.slice(2);
	i.length % 2 && (i = `0${i}`);
	let a = i.length / 2, o = new Uint8Array(a);
	for (let e = 0, t = 0; e < a; e++) {
		let n = Xn(i.charCodeAt(t++)), r = Xn(i.charCodeAt(t++));
		if (n === void 0 || r === void 0) throw new B(`Invalid byte sequence ("${i[t - 2]}${i[t - 1]}" in "${i}").`);
		o[e] = n * 16 + r;
	}
	return o;
}
function Er(e, t = {}) {
	let { size: n } = t, r = xr.encode(e);
	return typeof n == "number" ? (Jn(r, n), Dr(r, n)) : r;
}
function Dr(e, t) {
	return Zn(e, {
		dir: "right",
		size: t
	});
}
function Or(e) {
	return e.length;
}
function kr(e) {
	try {
		return Sr(e), !0;
	} catch {
		return !1;
	}
}
var Ar = class extends B {
	constructor(e) {
		super(`Value \`${typeof e == "object" ? rr(e) : e}\` of type \`${typeof e}\` is an invalid Bytes value.`, { metaMessages: ["Bytes values must be of type `Bytes`."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.InvalidBytesTypeError"
		});
	}
}, jr = class extends B {
	constructor({ givenSize: e, maxSize: t }) {
		super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.SizeOverflowError"
		});
	}
}, Mr = class extends B {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.SizeExceedsPaddingSizeError"
		});
	}
};
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Hash.js
function Nr(e, t = {}) {
	let { as: n = typeof e == "string" ? "Hex" : "Bytes" } = t, r = Ut(Cr(e));
	return n === "Bytes" ? r : cr(r);
}
var Pr = { checksum: /*#__PURE__*/ new class extends Map {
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
		return super.has(e) && t !== void 0 && (this.delete(e), super.set(e, t)), t;
	}
	set(e, t) {
		if (super.set(e, t), this.maxSize && this.size > this.maxSize) {
			let e = this.keys().next().value;
			e && this.delete(e);
		}
		return this;
	}
}(8192) }.checksum;
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/PublicKey.js
function Fr(e, t = {}) {
	let { compressed: n } = t, { prefix: r, x: i, y: a } = e;
	if (n === !1 || typeof i == "bigint" && typeof a == "bigint") {
		if (r !== 4) throw new Vr({
			prefix: r,
			cause: new Ur()
		});
	} else if (n === !0 || typeof i == "bigint" && a === void 0) {
		if (r !== 3 && r !== 2) throw new Vr({
			prefix: r,
			cause: new Hr()
		});
	} else throw new Br({ publicKey: e });
}
function Ir(e) {
	let t = (() => {
		if (mr(e)) return Rr(e);
		if (kr(e)) return Lr(e);
		let { prefix: t, x: n, y: r } = e;
		return typeof n == "bigint" && typeof r == "bigint" ? {
			prefix: t ?? 4,
			x: n,
			y: r
		} : {
			prefix: t,
			x: n
		};
	})();
	return Fr(t), t;
}
function Lr(e) {
	return Rr(cr(e));
}
function Rr(e) {
	if (e.length !== 132 && e.length !== 130 && e.length !== 68) throw new Wr({ publicKey: e });
	return e.length === 130 ? {
		prefix: 4,
		x: BigInt(fr(e, 0, 32)),
		y: BigInt(fr(e, 32, 64))
	} : e.length === 132 ? {
		prefix: Number(fr(e, 0, 1)),
		x: BigInt(fr(e, 1, 33)),
		y: BigInt(fr(e, 33, 65))
	} : {
		prefix: Number(fr(e, 0, 1)),
		x: BigInt(fr(e, 1, 33))
	};
}
function zr(e, t = {}) {
	Fr(e);
	let { prefix: n, x: r, y: i } = e, { includePrefix: a = !0 } = t;
	return or(a ? lr(n, { size: 1 }) : "0x", lr(r, { size: 32 }), typeof i == "bigint" ? lr(i, { size: 32 }) : "0x");
}
var Br = class extends B {
	constructor({ publicKey: e }) {
		super(`Value \`${rr(e)}\` is not a valid public key.`, { metaMessages: [
			"Public key must contain:",
			"- an `x` and `prefix` value (compressed)",
			"- an `x`, `y`, and `prefix` value (uncompressed)"
		] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidError"
		});
	}
}, Vr = class extends B {
	constructor({ prefix: e, cause: t }) {
		super(`Prefix "${e}" is invalid.`, { cause: t }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidPrefixError"
		});
	}
}, Hr = class extends B {
	constructor() {
		super("Prefix must be 2 or 3 for compressed public keys."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidCompressedPrefixError"
		});
	}
}, Ur = class extends B {
	constructor() {
		super("Prefix must be 4 for uncompressed public keys."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidUncompressedPrefixError"
		});
	}
}, Wr = class extends B {
	constructor({ publicKey: e }) {
		super(`Value \`${e}\` is an invalid public key size.`, { metaMessages: ["Expected: 33 bytes (compressed + prefix), 64 bytes (uncompressed) or 65 bytes (uncompressed + prefix).", `Received ${pr(sr(e))} bytes.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidSerializedSizeError"
		});
	}
}, Gr = /^0x[a-fA-F0-9]{40}$/;
function Kr(e, t = {}) {
	let { strict: n = !0 } = t;
	if (!Gr.test(e)) throw new Xr({
		address: e,
		cause: new Zr()
	});
	if (n) {
		if (e.toLowerCase() === e) return;
		if (qr(e) !== e) throw new Xr({
			address: e,
			cause: new Qr()
		});
	}
}
function qr(e) {
	if (Pr.has(e)) return Pr.get(e);
	Kr(e, { strict: !1 });
	let t = e.substring(2).toLowerCase(), n = Nr(Er(t), { as: "Bytes" }), r = t.split("");
	for (let e = 0; e < 40; e += 2) n[e >> 1] >> 4 >= 8 && r[e] && (r[e] = r[e].toUpperCase()), (n[e >> 1] & 15) >= 8 && r[e + 1] && (r[e + 1] = r[e + 1].toUpperCase());
	let i = `0x${r.join("")}`;
	return Pr.set(e, i), i;
}
function Jr(e, t = {}) {
	let { checksum: n = !1 } = t;
	return Kr(e), n ? qr(e) : e;
}
function Yr(e, t = {}) {
	return Jr(`0x${Nr(`0x${zr(e).slice(4)}`).substring(26)}`, t);
}
var Xr = class extends B {
	constructor({ address: e, cause: t }) {
		super(`Address "${e}" is invalid.`, { cause: t }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidAddressError"
		});
	}
}, Zr = class extends B {
	constructor() {
		super("Address is not a 20 byte (40 hexadecimal character) value."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidInputError"
		});
	}
}, Qr = class extends B {
	constructor() {
		super("Address does not match its checksum counterpart."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidChecksumError"
		});
	}
}, $r = class extends Ct {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, nt(e);
		let n = xt(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), ot(i);
	}
	update(e) {
		return rt(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		rt(this), tt(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, ei = (e, t, n) => new $r(e, t).update(n).digest();
ei.create = (e, t) => new $r(e, t);
// node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/abstract/modular.js
var ti = BigInt(0), ni = BigInt(1), ri = /* @__PURE__ */ BigInt(2), ii = /* @__PURE__ */ BigInt(3), ai = /* @__PURE__ */ BigInt(4), oi = /* @__PURE__ */ BigInt(5), si = /* @__PURE__ */ BigInt(8);
function ci(e, t) {
	let n = e % t;
	return n >= ti ? n : t + n;
}
function li(e, t, n) {
	let r = e;
	for (; t-- > ti;) r *= r, r %= n;
	return r;
}
function ui(e, t) {
	if (e === ti) throw Error("invert: expected non-zero number");
	if (t <= ti) throw Error("invert: expected positive modulus, got " + t);
	let n = ci(e, t), r = t, i = ti, a = ni, o = ni, s = ti;
	for (; n !== ti;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== ni) throw Error("invert: does not exist");
	return ci(i, t);
}
function di(e, t) {
	let n = (e.ORDER + ni) / ai, r = e.pow(t, n);
	if (!e.eql(e.sqr(r), t)) throw Error("Cannot find square root");
	return r;
}
function fi(e, t) {
	let n = (e.ORDER - oi) / si, r = e.mul(t, ri), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, ri), i), s = e.mul(a, e.sub(o, e.ONE));
	if (!e.eql(e.sqr(s), t)) throw Error("Cannot find square root");
	return s;
}
function pi(e) {
	if (e < BigInt(3)) throw Error("sqrt is not defined for small field");
	let t = e - ni, n = 0;
	for (; t % ri === ti;) t /= ri, n++;
	let r = ri, i = xi(e);
	for (; yi(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return di;
	let a = i.pow(r, t), o = (t + ni) / ri;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (yi(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = ni << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function mi(e) {
	return e % ai === ii ? di : e % si === oi ? fi : pi(e);
}
var hi = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function gi(e) {
	return Kn(e, hi.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	}));
}
function _i(e, t, n) {
	if (n < ti) throw Error("invalid exponent, negatives unsupported");
	if (n === ti) return e.ONE;
	if (n === ni) return t;
	let r = e.ONE, i = t;
	for (; n > ti;) n & ni && (r = e.mul(r, i)), i = e.sqr(i), n >>= ni;
	return r;
}
function vi(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function yi(e, t) {
	let n = (e.ORDER - ni) / ri, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function bi(e, t) {
	t !== void 0 && et(t);
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function xi(e, t, n = !1, r = {}) {
	if (e <= ti) throw Error("invalid field: expected ORDER > 0, got " + e);
	let { nBitLength: i, nByteLength: a } = bi(e, t);
	if (a > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
	let o, s = Object.freeze({
		ORDER: e,
		isLE: n,
		BITS: i,
		BYTES: a,
		MASK: Vn(i),
		ZERO: ti,
		ONE: ni,
		create: (t) => ci(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error("invalid field element: expected bigint, got " + typeof t);
			return ti <= t && t < e;
		},
		is0: (e) => e === ti,
		isOdd: (e) => (e & ni) === ni,
		neg: (t) => ci(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => ci(t * t, e),
		add: (t, n) => ci(t + n, e),
		sub: (t, n) => ci(t - n, e),
		mul: (t, n) => ci(t * n, e),
		pow: (e, t) => _i(s, e, t),
		div: (t, n) => ci(t * ui(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => ui(t, e),
		sqrt: r.sqrt || ((t) => (o ||= mi(e), o(s, t))),
		toBytes: (e) => n ? Pn(e, a) : Nn(e, a),
		fromBytes: (e) => {
			if (e.length !== a) throw Error("Field.fromBytes: expected " + a + " bytes, got " + e.length);
			return n ? Mn(e) : jn(e);
		},
		invertBatch: (e) => vi(s, e),
		cmov: (e, t, n) => n ? t : e
	});
	return Object.freeze(s);
}
function Si(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function Ci(e) {
	let t = Si(e);
	return t + Math.ceil(t / 2);
}
function wi(e, t, n = !1) {
	let r = e.length, i = Si(t), a = Ci(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = ci(n ? Mn(e) : jn(e), t - ni) + ni;
	return n ? Pn(o, i) : Nn(o, i);
}
// node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/abstract/curve.js
var Ti = BigInt(0), Ei = BigInt(1);
function Di(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function Oi(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function ki(e, t) {
	Oi(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: Vn(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function Ai(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += Ei);
	let l = t * r, u = l + Math.abs(s) - 1, d = s === 0, f = s < 0, p = t % 2 != 0;
	return {
		nextN: c,
		offset: u,
		isZero: d,
		isNeg: f,
		isNegF: p,
		offsetF: l
	};
}
function ji(e, t) {
	if (!Array.isArray(e)) throw Error("array expected");
	e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
function Mi(e, t) {
	if (!Array.isArray(e)) throw Error("array of scalars expected");
	e.forEach((e, n) => {
		if (!t.isValid(e)) throw Error("invalid scalar at index " + n);
	});
}
var Ni = /* @__PURE__ */ new WeakMap(), Pi = /* @__PURE__ */ new WeakMap();
function Fi(e) {
	return Pi.get(e) || 1;
}
function Ii(e, t) {
	return {
		constTimeNegate: Di,
		hasPrecomputes(e) {
			return Fi(e) !== 1;
		},
		unsafeLadder(t, n, r = e.ZERO) {
			let i = t;
			for (; n > Ti;) n & Ei && (r = r.add(i)), i = i.double(), n >>= Ei;
			return r;
		},
		precomputeWindow(e, n) {
			let { windows: r, windowSize: i } = ki(n, t), a = [], o = e, s = o;
			for (let e = 0; e < r; e++) {
				s = o, a.push(s);
				for (let e = 1; e < i; e++) s = s.add(o), a.push(s);
				o = s.double();
			}
			return a;
		},
		wNAF(n, r, i) {
			let a = e.ZERO, o = e.BASE, s = ki(n, t);
			for (let e = 0; e < s.windows; e++) {
				let { nextN: t, offset: n, isZero: c, isNeg: l, isNegF: u, offsetF: d } = Ai(i, e, s);
				i = t, c ? o = o.add(Di(u, r[d])) : a = a.add(Di(l, r[n]));
			}
			return {
				p: a,
				f: o
			};
		},
		wNAFUnsafe(n, r, i, a = e.ZERO) {
			let o = ki(n, t);
			for (let e = 0; e < o.windows && i !== Ti; e++) {
				let { nextN: t, offset: n, isZero: s, isNeg: c } = Ai(i, e, o);
				if (i = t, !s) {
					let e = r[n];
					a = a.add(c ? e.negate() : e);
				}
			}
			return a;
		},
		getPrecomputes(e, t, n) {
			let r = Ni.get(t);
			return r || (r = this.precomputeWindow(t, e), e !== 1 && Ni.set(t, n(r))), r;
		},
		wNAFCached(e, t, n) {
			let r = Fi(e);
			return this.wNAF(r, this.getPrecomputes(r, e, n), t);
		},
		wNAFCachedUnsafe(e, t, n, r) {
			let i = Fi(e);
			return i === 1 ? this.unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
		},
		setWindowSize(e, n) {
			Oi(n, t), Pi.set(e, n), Ni.delete(e);
		}
	};
}
function Li(e, t, n, r) {
	ji(n, e), Mi(r, t);
	let i = n.length, a = r.length;
	if (i !== a) throw Error("arrays of points and scalars must have equal length");
	let o = e.ZERO, s = Bn(BigInt(i)), c = 1;
	s > 12 ? c = s - 3 : s > 4 ? c = s - 2 : s > 0 && (c = 2);
	let l = Vn(c), u = Array(Number(l) + 1).fill(o), d = Math.floor((t.BITS - 1) / c) * c, f = o;
	for (let e = d; e >= 0; e -= c) {
		u.fill(o);
		for (let t = 0; t < a; t++) {
			let i = r[t], a = Number(i >> BigInt(e) & l);
			u[a] = u[a].add(n[t]);
		}
		let t = o;
		for (let e = u.length - 1, n = o; e > 0; e--) n = n.add(u[e]), t = t.add(n);
		if (f = f.add(t), e !== 0) for (let e = 0; e < c; e++) f = f.double();
	}
	return f;
}
function Ri(e) {
	return gi(e.Fp), Kn(e, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	}), Object.freeze({
		...bi(e.n, e.nBitLength),
		...e,
		p: e.Fp.ORDER
	});
}
// node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/abstract/weierstrass.js
function zi(e) {
	e.lowS !== void 0 && Sn("lowS", e.lowS), e.prehash !== void 0 && Sn("prehash", e.prehash);
}
function Bi(e) {
	let t = Ri(e);
	Kn(t, {
		a: "field",
		b: "field"
	}, {
		allowInfinityPoint: "boolean",
		allowedPrivateKeyLengths: "array",
		clearCofactor: "function",
		fromBytes: "function",
		isTorsionFree: "function",
		toBytes: "function",
		wrapPrivateKey: "boolean"
	});
	let { endo: n, Fp: r, a: i } = t;
	if (n) {
		if (!r.eql(i, r.ZERO)) throw Error("invalid endo: CURVE.a must be 0");
		if (typeof n != "object" || typeof n.beta != "bigint" || typeof n.splitScalar != "function") throw Error("invalid endo: expected \"beta\": bigint and \"splitScalar\": function");
	}
	return Object.freeze({ ...t });
}
var Vi = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = Vi;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = Cn(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? Cn(i.length / 2 | 128) : "";
			return Cn(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = Vi, r = 0;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length < 2 || t[r++] !== e) throw new n("tlv.decode: wrong tlv");
			let i = t[r++], a = !!(i & 128), o = 0;
			if (!a) o = i;
			else {
				let e = i & 127;
				if (!e) throw new n("tlv.decode(long): indefinite length not supported");
				if (e > 4) throw new n("tlv.decode(long): byte length is too big");
				let a = t.subarray(r, r + e);
				if (a.length !== e) throw new n("tlv.decode: length bytes not complete");
				if (a[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
				for (let e of a) o = o << 8 | e;
				if (r += e, o < 128) throw new n("tlv.decode(long): not minimal encoding");
			}
			let s = t.subarray(r, r + o);
			if (s.length !== o) throw new n("tlv.decode: wrong value length");
			return {
				v: s,
				l: t.subarray(r + o)
			};
		}
	},
	_int: {
		encode(e) {
			let { Err: t } = Vi;
			if (e < Ui) throw new t("integer: negative integers are not allowed");
			let n = Cn(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = Vi;
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return jn(e);
		}
	},
	toSig(e) {
		let { Err: t, _int: n, _tlv: r } = Vi, i = Fn("signature", e), { v: a, l: o } = r.decode(48, i);
		if (o.length) throw new t("invalid signature: left bytes after parsing");
		let { v: s, l: c } = r.decode(2, a), { v: l, l: u } = r.decode(2, c);
		if (u.length) throw new t("invalid signature: left bytes after parsing");
		return {
			r: n.decode(s),
			s: n.decode(l)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = Vi, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
};
function Hi(e, t) {
	return Dn(Nn(e, t));
}
var Ui = BigInt(0), Wi = BigInt(1), Gi = BigInt(3), Ki = BigInt(4);
function qi(e) {
	let t = Bi(e), { Fp: n } = t, r = xi(t.n, t.nBitLength), i = t.toBytes || ((e, t, r) => {
		let i = t.toAffine();
		return In(Uint8Array.from([4]), n.toBytes(i.x), n.toBytes(i.y));
	}), a = t.fromBytes || ((e) => {
		let t = e.subarray(1);
		return {
			x: n.fromBytes(t.subarray(0, n.BYTES)),
			y: n.fromBytes(t.subarray(n.BYTES, 2 * n.BYTES))
		};
	});
	function o(e) {
		let { a: r, b: i } = t, a = n.sqr(e), o = n.mul(a, e);
		return n.add(n.add(o, n.mul(e, r)), i);
	}
	function s(e, t) {
		let r = n.sqr(t), i = o(e);
		return n.eql(r, i);
	}
	if (!s(t.Gx, t.Gy)) throw Error("bad curve params: generator point");
	let c = n.mul(n.pow(t.a, Gi), Ki), l = n.mul(n.sqr(t.b), BigInt(27));
	if (n.is0(n.add(c, l))) throw Error("bad curve params: a or b");
	function u(e) {
		return Rn(e, Wi, t.n);
	}
	function d(e) {
		let { allowedPrivateKeyLengths: n, nByteLength: r, wrapPrivateKey: i, n: a } = t;
		if (n && typeof e != "bigint") {
			if (bn(e) && (e = Dn(e)), typeof e != "string" || !n.includes(e.length)) throw Error("invalid private key");
			e = e.padStart(r * 2, "0");
		}
		let o;
		try {
			o = typeof e == "bigint" ? e : jn(Fn("private key", e, r));
		} catch {
			throw Error("invalid private key, expected hex or " + r + " bytes, got " + typeof e);
		}
		return i && (o = ci(o, a)), zn("private key", o, Wi, a), o;
	}
	function f(e) {
		if (!(e instanceof h)) throw Error("ProjectivePoint expected");
	}
	let p = qn((e, t) => {
		let { px: r, py: i, pz: a } = e;
		if (n.eql(a, n.ONE)) return {
			x: r,
			y: i
		};
		let o = e.is0();
		t ??= o ? n.ONE : n.inv(a);
		let s = n.mul(r, t), c = n.mul(i, t), l = n.mul(a, t);
		if (o) return {
			x: n.ZERO,
			y: n.ZERO
		};
		if (!n.eql(l, n.ONE)) throw Error("invZ was invalid");
		return {
			x: s,
			y: c
		};
	}), m = qn((e) => {
		if (e.is0()) {
			if (t.allowInfinityPoint && !n.is0(e.py)) return;
			throw Error("bad point: ZERO");
		}
		let { x: r, y: i } = e.toAffine();
		if (!n.isValid(r) || !n.isValid(i)) throw Error("bad point: x or y not FE");
		if (!s(r, i)) throw Error("bad point: equation left != right");
		if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		return !0;
	});
	class h {
		constructor(e, t, r) {
			if (e == null || !n.isValid(e)) throw Error("x required");
			if (t == null || !n.isValid(t) || n.is0(t)) throw Error("y required");
			if (r == null || !n.isValid(r)) throw Error("z required");
			this.px = e, this.py = t, this.pz = r, Object.freeze(this);
		}
		static fromAffine(e) {
			let { x: t, y: r } = e || {};
			if (!e || !n.isValid(t) || !n.isValid(r)) throw Error("invalid affine point");
			if (e instanceof h) throw Error("projective point not allowed");
			let i = (e) => n.eql(e, n.ZERO);
			return i(t) && i(r) ? h.ZERO : new h(t, r, n.ONE);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		static normalizeZ(e) {
			let t = vi(n, e.map((e) => e.pz));
			return e.map((e, n) => e.toAffine(t[n])).map(h.fromAffine);
		}
		static fromHex(e) {
			let t = h.fromAffine(a(Fn("pointHex", e)));
			return t.assertValidity(), t;
		}
		static fromPrivateKey(e) {
			return h.BASE.multiply(d(e));
		}
		static msm(e, t) {
			return Li(h, r, e, t);
		}
		_setWindowSize(e) {
			v.setWindowSize(this, e);
		}
		assertValidity() {
			m(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (n.isOdd) return !n.isOdd(e);
			throw Error("Field doesn't support isOdd");
		}
		equals(e) {
			f(e);
			let { px: t, py: r, pz: i } = this, { px: a, py: o, pz: s } = e, c = n.eql(n.mul(t, s), n.mul(a, i)), l = n.eql(n.mul(r, s), n.mul(o, i));
			return c && l;
		}
		negate() {
			return new h(this.px, n.neg(this.py), this.pz);
		}
		double() {
			let { a: e, b: r } = t, i = n.mul(r, Gi), { px: a, py: o, pz: s } = this, c = n.ZERO, l = n.ZERO, u = n.ZERO, d = n.mul(a, a), f = n.mul(o, o), p = n.mul(s, s), m = n.mul(a, o);
			return m = n.add(m, m), u = n.mul(a, s), u = n.add(u, u), c = n.mul(e, u), l = n.mul(i, p), l = n.add(c, l), c = n.sub(f, l), l = n.add(f, l), l = n.mul(c, l), c = n.mul(m, c), u = n.mul(i, u), p = n.mul(e, p), m = n.sub(d, p), m = n.mul(e, m), m = n.add(m, u), u = n.add(d, d), d = n.add(u, d), d = n.add(d, p), d = n.mul(d, m), l = n.add(l, d), p = n.mul(o, s), p = n.add(p, p), d = n.mul(p, m), c = n.sub(c, d), u = n.mul(p, f), u = n.add(u, u), u = n.add(u, u), new h(c, l, u);
		}
		add(e) {
			f(e);
			let { px: r, py: i, pz: a } = this, { px: o, py: s, pz: c } = e, l = n.ZERO, u = n.ZERO, d = n.ZERO, p = t.a, m = n.mul(t.b, Gi), g = n.mul(r, o), _ = n.mul(i, s), v = n.mul(a, c), y = n.add(r, i), b = n.add(o, s);
			y = n.mul(y, b), b = n.add(g, _), y = n.sub(y, b), b = n.add(r, a);
			let x = n.add(o, c);
			return b = n.mul(b, x), x = n.add(g, v), b = n.sub(b, x), x = n.add(i, a), l = n.add(s, c), x = n.mul(x, l), l = n.add(_, v), x = n.sub(x, l), d = n.mul(p, b), l = n.mul(m, v), d = n.add(l, d), l = n.sub(_, d), d = n.add(_, d), u = n.mul(l, d), _ = n.add(g, g), _ = n.add(_, g), v = n.mul(p, v), b = n.mul(m, b), _ = n.add(_, v), v = n.sub(g, v), v = n.mul(p, v), b = n.add(b, v), g = n.mul(_, b), u = n.add(u, g), g = n.mul(x, b), l = n.mul(y, l), l = n.sub(l, g), g = n.mul(y, _), d = n.mul(x, d), d = n.add(d, g), new h(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(h.ZERO);
		}
		wNAF(e) {
			return v.wNAFCached(this, e, h.normalizeZ);
		}
		multiplyUnsafe(e) {
			let { endo: r, n: i } = t;
			zn("scalar", e, Ui, i);
			let a = h.ZERO;
			if (e === Ui) return a;
			if (this.is0() || e === Wi) return this;
			if (!r || v.hasPrecomputes(this)) return v.wNAFCachedUnsafe(this, e, h.normalizeZ);
			let { k1neg: o, k1: s, k2neg: c, k2: l } = r.splitScalar(e), u = a, d = a, f = this;
			for (; s > Ui || l > Ui;) s & Wi && (u = u.add(f)), l & Wi && (d = d.add(f)), f = f.double(), s >>= Wi, l >>= Wi;
			return o && (u = u.negate()), c && (d = d.negate()), d = new h(n.mul(d.px, r.beta), d.py, d.pz), u.add(d);
		}
		multiply(e) {
			let { endo: r, n: i } = t;
			zn("scalar", e, Wi, i);
			let a, o;
			if (r) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = r.splitScalar(e), { p: l, f: u } = this.wNAF(i), { p: d, f } = this.wNAF(c);
				l = v.constTimeNegate(t, l), d = v.constTimeNegate(s, d), d = new h(n.mul(d.px, r.beta), d.py, d.pz), a = l.add(d), o = u.add(f);
			} else {
				let { p: t, f: n } = this.wNAF(e);
				a = t, o = n;
			}
			return h.normalizeZ([a, o])[0];
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = h.BASE, i = (e, t) => t === Ui || t === Wi || !e.equals(r) ? e.multiplyUnsafe(t) : e.multiply(t), a = i(this, t).add(i(e, n));
			return a.is0() ? void 0 : a;
		}
		toAffine(e) {
			return p(this, e);
		}
		isTorsionFree() {
			let { h: e, isTorsionFree: n } = t;
			if (e === Wi) return !0;
			if (n) return n(h, this);
			throw Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			let { h: e, clearCofactor: n } = t;
			return e === Wi ? this : n ? n(h, this) : this.multiplyUnsafe(t.h);
		}
		toRawBytes(e = !0) {
			return Sn("isCompressed", e), this.assertValidity(), i(h, this, e);
		}
		toHex(e = !0) {
			return Sn("isCompressed", e), Dn(this.toRawBytes(e));
		}
	}
	h.BASE = new h(t.Gx, t.Gy, n.ONE), h.ZERO = new h(n.ZERO, n.ONE, n.ZERO);
	let { endo: g, nBitLength: _ } = t, v = Ii(h, g ? Math.ceil(_ / 2) : _);
	return {
		CURVE: t,
		ProjectivePoint: h,
		normPrivateKeyToScalar: d,
		weierstrassEquation: o,
		isWithinCurveOrder: u
	};
}
function Ji(e) {
	let t = Ri(e);
	return Kn(t, {
		hash: "hash",
		hmac: "function",
		randomBytes: "function"
	}, {
		bits2int: "function",
		bits2int_modN: "function",
		lowS: "boolean"
	}), Object.freeze({
		lowS: !0,
		...t
	});
}
function Yi(e) {
	let t = Ji(e), { Fp: n, n: r, nByteLength: i, nBitLength: a } = t, o = n.BYTES + 1, s = 2 * n.BYTES + 1;
	function c(e) {
		return ci(e, r);
	}
	function l(e) {
		return ui(e, r);
	}
	let { ProjectivePoint: u, normPrivateKeyToScalar: d, weierstrassEquation: f, isWithinCurveOrder: p } = qi({
		...t,
		toBytes(e, t, r) {
			let i = t.toAffine(), a = n.toBytes(i.x), o = In;
			return Sn("isCompressed", r), r ? o(Uint8Array.from([t.hasEvenY() ? 2 : 3]), a) : o(Uint8Array.from([4]), a, n.toBytes(i.y));
		},
		fromBytes(e) {
			let t = e.length, r = e[0], i = e.subarray(1);
			if (t === o && (r === 2 || r === 3)) {
				let e = jn(i);
				if (!Rn(e, Wi, n.ORDER)) throw Error("Point is not on curve");
				let t = f(e), a;
				try {
					a = n.sqrt(t);
				} catch (e) {
					let t = e instanceof Error ? ": " + e.message : "";
					throw Error("Point is not on curve" + t);
				}
				let o = (a & Wi) === Wi;
				return (r & 1) == 1 !== o && (a = n.neg(a)), {
					x: e,
					y: a
				};
			}
			if (t === s && r === 4) return {
				x: n.fromBytes(i.subarray(0, n.BYTES)),
				y: n.fromBytes(i.subarray(n.BYTES, 2 * n.BYTES))
			};
			{
				let e = o, n = s;
				throw Error("invalid Point, expected length of " + e + ", or uncompressed " + n + ", got " + t);
			}
		}
	});
	function m(e) {
		return e > r >> Wi;
	}
	function h(e) {
		return m(e) ? c(-e) : e;
	}
	let g = (e, t, n) => jn(e.slice(t, n));
	class _ {
		constructor(e, t, n) {
			zn("r", e, Wi, r), zn("s", t, Wi, r), this.r = e, this.s = t, n != null && (this.recovery = n), Object.freeze(this);
		}
		static fromCompact(e) {
			let t = i;
			return e = Fn("compactSignature", e, t * 2), new _(g(e, 0, t), g(e, t, 2 * t));
		}
		static fromDER(e) {
			let { r: t, s: n } = Vi.toSig(Fn("DER", e));
			return new _(t, n);
		}
		assertValidity() {}
		addRecoveryBit(e) {
			return new _(this.r, this.s, e);
		}
		recoverPublicKey(e) {
			let { r, s: i, recovery: a } = this, o = C(Fn("msgHash", e));
			if (a == null || ![
				0,
				1,
				2,
				3
			].includes(a)) throw Error("recovery id invalid");
			let s = a === 2 || a === 3 ? r + t.n : r;
			if (s >= n.ORDER) throw Error("recovery id 2 or 3 invalid");
			let d = a & 1 ? "03" : "02", f = u.fromHex(d + Hi(s, n.BYTES)), p = l(s), m = c(-o * p), h = c(i * p), g = u.BASE.multiplyAndAddUnsafe(f, m, h);
			if (!g) throw Error("point at infinify");
			return g.assertValidity(), g;
		}
		hasHighS() {
			return m(this.s);
		}
		normalizeS() {
			return this.hasHighS() ? new _(this.r, c(-this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return An(this.toDERHex());
		}
		toDERHex() {
			return Vi.hexFromSig(this);
		}
		toCompactRawBytes() {
			return An(this.toCompactHex());
		}
		toCompactHex() {
			let e = i;
			return Hi(this.r, e) + Hi(this.s, e);
		}
	}
	let v = {
		isValidPrivateKey(e) {
			try {
				return d(e), !0;
			} catch {
				return !1;
			}
		},
		normPrivateKeyToScalar: d,
		randomPrivateKey: () => {
			let e = Ci(t.n);
			return wi(t.randomBytes(e), t.n);
		},
		precompute(e = 8, t = u.BASE) {
			return t._setWindowSize(e), t.multiply(BigInt(3)), t;
		}
	};
	function y(e, t = !0) {
		return u.fromPrivateKey(e).toRawBytes(t);
	}
	function b(e) {
		if (typeof e == "bigint") return !1;
		if (e instanceof u) return !0;
		let r = Fn("key", e).length, a = n.BYTES, o = a + 1, s = 2 * a + 1;
		if (!(t.allowedPrivateKeyLengths || i === o)) return r === o || r === s;
	}
	function x(e, t, n = !0) {
		if (b(e) === !0) throw Error("first arg must be private key");
		if (b(t) === !1) throw Error("second arg must be public key");
		return u.fromHex(t).multiply(d(e)).toRawBytes(n);
	}
	let S = t.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = jn(e), n = e.length * 8 - a;
		return n > 0 ? t >> BigInt(n) : t;
	}, C = t.bits2int_modN || function(e) {
		return c(S(e));
	}, w = Vn(a);
	function T(e) {
		return zn("num < 2^" + a, e, Ui, w), Nn(e, i);
	}
	function E(e, r, i = D) {
		if (["recovered", "canonical"].some((e) => e in i)) throw Error("sign() legacy options not supported");
		let { hash: a, randomBytes: o } = t, { lowS: s, prehash: f, extraEntropy: g } = i;
		s ??= !0, e = Fn("msgHash", e), zi(i), f && (e = Fn("prehashed msgHash", a(e)));
		let v = C(e), y = d(r), b = [T(y), T(v)];
		if (g != null && g !== !1) {
			let e = g === !0 ? o(n.BYTES) : g;
			b.push(Fn("extraEntropy", e));
		}
		let x = In(...b), w = v;
		function E(e) {
			let t = S(e);
			if (!p(t)) return;
			let n = l(t), r = u.BASE.multiply(t).toAffine(), i = c(r.x);
			if (i === Ui) return;
			let a = c(n * c(w + i * y));
			if (a === Ui) return;
			let o = (r.x === i ? 0 : 2) | Number(r.y & Wi), d = a;
			return s && m(a) && (d = h(a), o ^= 1), new _(i, d, o);
		}
		return {
			seed: x,
			k2sig: E
		};
	}
	let D = {
		lowS: t.lowS,
		prehash: !1
	}, O = {
		lowS: t.lowS,
		prehash: !1
	};
	function k(e, n, r = D) {
		let { seed: i, k2sig: a } = E(e, n, r), o = t;
		return Wn(o.hash.outputLen, o.nByteLength, o.hmac)(i, a);
	}
	u.BASE._setWindowSize(8);
	function A(e, n, r, i = O) {
		let a = e;
		n = Fn("msgHash", n), r = Fn("publicKey", r);
		let { lowS: o, prehash: s, format: d } = i;
		if (zi(i), "strict" in i) throw Error("options.strict was renamed to lowS");
		if (d !== void 0 && d !== "compact" && d !== "der") throw Error("format must be compact or der");
		let f = typeof a == "string" || bn(a), p = !f && !d && typeof a == "object" && !!a && typeof a.r == "bigint" && typeof a.s == "bigint";
		if (!f && !p) throw Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		let m, h;
		try {
			if (p && (m = new _(a.r, a.s)), f) {
				try {
					d !== "compact" && (m = _.fromDER(a));
				} catch (e) {
					if (!(e instanceof Vi.Err)) throw e;
				}
				!m && d !== "der" && (m = _.fromCompact(a));
			}
			h = u.fromHex(r);
		} catch {
			return !1;
		}
		if (!m || o && m.hasHighS()) return !1;
		s && (n = t.hash(n));
		let { r: g, s: v } = m, y = C(n), b = l(v), x = c(y * b), S = c(g * b), w = u.BASE.multiplyAndAddUnsafe(h, x, S)?.toAffine();
		return w ? c(w.x) === g : !1;
	}
	return {
		CURVE: t,
		getPublicKey: y,
		getSharedSecret: x,
		sign: k,
		verify: A,
		ProjectivePoint: u,
		Signature: _,
		utils: v
	};
}
// node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/_shortw_utils.js
function Xi(e) {
	return {
		hash: e,
		hmac: (t, ...n) => ei(e, t, St(...n)),
		randomBytes: Et
	};
}
function Zi(e, t) {
	let n = (t) => Yi({
		...e,
		...Xi(t)
	});
	return {
		...n(t),
		create: n
	};
}
// node_modules/@walletconnect/utils/node_modules/ox/node_modules/@noble/curves/esm/secp256k1.js
var Qi = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), $i = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), ea = BigInt(0), ta = BigInt(1), na = BigInt(2), ra = (e, t) => (e + t / na) / t;
function ia(e) {
	let t = Qi, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = li(li(li(u, n, t) * u % t, n, t) * u % t, na, t) * l % t, f = li(d, i, t) * d % t, p = li(f, a, t) * f % t, m = li(p, s, t) * p % t, h = li(li(li(li(li(li(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, na, t);
	if (!aa.eql(aa.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var aa = xi(Qi, void 0, void 0, { sqrt: ia }), oa = Zi({
	a: ea,
	b: BigInt(7),
	Fp: aa,
	n: $i,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	h: BigInt(1),
	lowS: !0,
	endo: {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		splitScalar: (e) => {
			let t = $i, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -ta * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = ra(a * e, t), c = ra(-r * e, t), l = ci(e - s * n - c * i, t), u = ci(-s * r - c * a, t), d = l > o, f = u > o;
			if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalar: Endomorphism failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}
	}
}, pn);
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Signature.js
function sa(e) {
	if (e.length !== 130 && e.length !== 132) throw new la({ signature: e });
	let t = BigInt(fr(e, 0, 32)), n = BigInt(fr(e, 32, 64)), r = (() => {
		let t = Number(`0x${e.slice(130)}`);
		if (!Number.isNaN(t)) try {
			return ca(t);
		} catch {
			throw new ua({ value: t });
		}
	})();
	return r === void 0 ? {
		r: t,
		s: n
	} : {
		r: t,
		s: n,
		yParity: r
	};
}
function ca(e) {
	if (e === 0 || e === 27) return 0;
	if (e === 1 || e === 28) return 1;
	if (e >= 35) return +(e % 2 == 0);
	throw new da({ value: e });
}
var la = class extends B {
	constructor({ signature: e }) {
		super(`Value \`${e}\` is an invalid signature size.`, { metaMessages: ["Expected: 64 bytes or 65 bytes.", `Received ${pr(sr(e))} bytes.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidSerializedSizeError"
		});
	}
}, ua = class extends B {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid y-parity value. Y-parity must be 0 or 1.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidYParityError"
		});
	}
}, da = class extends B {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid v value. v must be 27, 28 or >=35.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidVError"
		});
	}
}, fa = /* @__PURE__ */ Uint8Array.from([
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11,
	12,
	13,
	14,
	15,
	14,
	10,
	4,
	8,
	9,
	15,
	13,
	6,
	1,
	12,
	0,
	2,
	11,
	7,
	5,
	3,
	11,
	8,
	12,
	0,
	5,
	2,
	15,
	13,
	10,
	14,
	3,
	6,
	7,
	1,
	9,
	4,
	7,
	9,
	3,
	1,
	13,
	12,
	11,
	14,
	2,
	6,
	5,
	10,
	4,
	0,
	15,
	8,
	9,
	0,
	5,
	7,
	2,
	4,
	10,
	15,
	14,
	1,
	11,
	12,
	6,
	8,
	3,
	13,
	2,
	12,
	6,
	10,
	0,
	11,
	8,
	3,
	4,
	13,
	7,
	5,
	15,
	14,
	1,
	9,
	12,
	5,
	1,
	15,
	14,
	13,
	4,
	10,
	0,
	7,
	6,
	3,
	9,
	2,
	8,
	11,
	13,
	11,
	7,
	14,
	12,
	1,
	3,
	9,
	5,
	0,
	15,
	4,
	8,
	6,
	2,
	10,
	6,
	15,
	14,
	9,
	11,
	3,
	0,
	8,
	12,
	2,
	13,
	7,
	1,
	4,
	10,
	5,
	10,
	2,
	8,
	4,
	7,
	6,
	1,
	5,
	15,
	11,
	9,
	14,
	3,
	12,
	13,
	0,
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11,
	12,
	13,
	14,
	15,
	14,
	10,
	4,
	8,
	9,
	15,
	13,
	6,
	1,
	12,
	0,
	2,
	11,
	7,
	5,
	3,
	11,
	8,
	12,
	0,
	5,
	2,
	15,
	13,
	10,
	14,
	3,
	6,
	7,
	1,
	9,
	4,
	7,
	9,
	3,
	1,
	13,
	12,
	11,
	14,
	2,
	6,
	5,
	10,
	4,
	0,
	15,
	8,
	9,
	0,
	5,
	7,
	2,
	4,
	10,
	15,
	14,
	1,
	11,
	12,
	6,
	8,
	3,
	13,
	2,
	12,
	6,
	10,
	0,
	11,
	8,
	3,
	4,
	13,
	7,
	5,
	15,
	14,
	1,
	9
]), V = /* @__PURE__ */ Uint32Array.from([
	0xf3bcc908,
	0x6a09e667,
	0x84caa73b,
	0xbb67ae85,
	0xfe94f82b,
	0x3c6ef372,
	0x5f1d36f1,
	0xa54ff53a,
	0xade682d1,
	0x510e527f,
	725511199,
	0x9b05688c,
	0xfb41bd6b,
	528734635,
	327033209,
	0x5be0cd19
]), H = /* @__PURE__ */ new Uint32Array(32);
function pa(e, t, n, r, i, a) {
	let o = i[a], s = i[a + 1], c = H[2 * e], l = H[2 * e + 1], u = H[2 * t], d = H[2 * t + 1], f = H[2 * n], p = H[2 * n + 1], m = H[2 * r], h = H[2 * r + 1], g = Ke(c, u, o);
	l = qe(g, l, d, s), c = g | 0, {Dh: h, Dl: m} = {
		Dh: h ^ l,
		Dl: m ^ c
	}, {Dh: h, Dl: m} = {
		Dh: ze(h, m),
		Dl: Be(h, m)
	}, {h: p, l: f} = Ge(p, f, h, m), {Bh: d, Bl: u} = {
		Bh: d ^ p,
		Bl: u ^ f
	}, {Bh: d, Bl: u} = {
		Bh: Fe(d, u, 24),
		Bl: Ie(d, u, 24)
	}, H[2 * e] = c, H[2 * e + 1] = l, H[2 * t] = u, H[2 * t + 1] = d, H[2 * n] = f, H[2 * n + 1] = p, H[2 * r] = m, H[2 * r + 1] = h;
}
function ma(e, t, n, r, i, a) {
	let o = i[a], s = i[a + 1], c = H[2 * e], l = H[2 * e + 1], u = H[2 * t], d = H[2 * t + 1], f = H[2 * n], p = H[2 * n + 1], m = H[2 * r], h = H[2 * r + 1], g = Ke(c, u, o);
	l = qe(g, l, d, s), c = g | 0, {Dh: h, Dl: m} = {
		Dh: h ^ l,
		Dl: m ^ c
	}, {Dh: h, Dl: m} = {
		Dh: Fe(h, m, 16),
		Dl: Ie(h, m, 16)
	}, {h: p, l: f} = Ge(p, f, h, m), {Bh: d, Bl: u} = {
		Bh: d ^ p,
		Bl: u ^ f
	}, {Bh: d, Bl: u} = {
		Bh: Le(d, u, 63),
		Bl: Re(d, u, 63)
	}, H[2 * e] = c, H[2 * e + 1] = l, H[2 * t] = u, H[2 * t + 1] = d, H[2 * n] = f, H[2 * n + 1] = p, H[2 * r] = m, H[2 * r + 1] = h;
}
function ha(e, t = {}, n, r, i) {
	if (et(n), e < 0 || e > n) throw Error("outputLen bigger than keyLen");
	let { key: a, salt: o, personalization: s } = t;
	if (a !== void 0 && (a.length < 1 || a.length > n)) throw Error("key length must be undefined or 1.." + n);
	if (o !== void 0 && o.length !== r) throw Error("salt must be undefined or " + r);
	if (s !== void 0 && s.length !== i) throw Error("personalization must be undefined or " + i);
}
var ga = class extends Ct {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, this.length = 0, this.pos = 0, et(e), et(t), this.blockLen = e, this.outputLen = t, this.buffer = new Uint8Array(e), this.buffer32 = at(this.buffer);
	}
	update(e) {
		rt(this), e = xt(e), tt(e);
		let { blockLen: t, buffer: n, buffer32: r } = this, i = e.length, a = e.byteOffset, o = e.buffer;
		for (let s = 0; s < i;) {
			this.pos === t && (pt(r), this.compress(r, 0, !1), pt(r), this.pos = 0);
			let c = Math.min(t - this.pos, i - s), l = a + s;
			if (c === t && !(l % 4) && s + c < i) {
				let e = new Uint32Array(o, l, Math.floor((i - s) / 4));
				pt(e);
				for (let n = 0; s + t < i; n += r.length, s += t) this.length += t, this.compress(e, n, !1);
				pt(e);
			} else n.set(e.subarray(s, s + c), this.pos), this.pos += c, this.length += c, s += c;
		}
		return this;
	}
	digestInto(e) {
		rt(this), it(e, this);
		let { pos: t, buffer32: n } = this;
		this.finished = !0, ot(this.buffer.subarray(t)), pt(n), this.compress(n, 0, !0), pt(n);
		let r = at(e);
		this.get().forEach((e, t) => r[t] = dt(e));
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, outputLen: a, pos: o } = this;
		return e ||= new this.constructor({ dkLen: a }), e.set(...this.get()), e.buffer.set(t), e.destroyed = i, e.finished = r, e.length = n, e.pos = o, e.outputLen = a, e;
	}
	clone() {
		return this._cloneInto();
	}
}, _a = class extends ga {
	constructor(e = {}) {
		let t = e.dkLen === void 0 ? 64 : e.dkLen;
		super(128, t), this.v0l = V[0] | 0, this.v0h = V[1] | 0, this.v1l = V[2] | 0, this.v1h = V[3] | 0, this.v2l = V[4] | 0, this.v2h = V[5] | 0, this.v3l = V[6] | 0, this.v3h = V[7] | 0, this.v4l = V[8] | 0, this.v4h = V[9] | 0, this.v5l = V[10] | 0, this.v5h = V[11] | 0, this.v6l = V[12] | 0, this.v6h = V[13] | 0, this.v7l = V[14] | 0, this.v7h = V[15] | 0, ha(t, e, 64, 16, 16);
		let { key: n, personalization: r, salt: i } = e, a = 0;
		if (n !== void 0 && (n = xt(n), a = n.length), this.v0l ^= this.outputLen | a << 8 | 16842752, i !== void 0) {
			i = xt(i);
			let e = at(i);
			this.v4l ^= dt(e[0]), this.v4h ^= dt(e[1]), this.v5l ^= dt(e[2]), this.v5h ^= dt(e[3]);
		}
		if (r !== void 0) {
			r = xt(r);
			let e = at(r);
			this.v6l ^= dt(e[0]), this.v6h ^= dt(e[1]), this.v7l ^= dt(e[2]), this.v7h ^= dt(e[3]);
		}
		if (n !== void 0) {
			let e = new Uint8Array(this.blockLen);
			e.set(n), this.update(e);
		}
	}
	get() {
		let { v0l: e, v0h: t, v1l: n, v1h: r, v2l: i, v2h: a, v3l: o, v3h: s, v4l: c, v4h: l, v5l: u, v5h: d, v6l: f, v6h: p, v7l: m, v7h: h } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u,
			d,
			f,
			p,
			m,
			h
		];
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.v0l = e | 0, this.v0h = t | 0, this.v1l = n | 0, this.v1h = r | 0, this.v2l = i | 0, this.v2h = a | 0, this.v3l = o | 0, this.v3h = s | 0, this.v4l = c | 0, this.v4h = l | 0, this.v5l = u | 0, this.v5h = d | 0, this.v6l = f | 0, this.v6h = p | 0, this.v7l = m | 0, this.v7h = h | 0;
	}
	compress(e, t, n) {
		this.get().forEach((e, t) => H[t] = e), H.set(V, 16);
		let { h: r, l: i } = je(BigInt(this.length));
		H[24] = V[8] ^ i, H[25] = V[9] ^ r, n && (H[28] = ~H[28], H[29] = ~H[29]);
		let a = 0, o = fa;
		for (let n = 0; n < 12; n++) pa(0, 4, 8, 12, e, t + 2 * o[a++]), ma(0, 4, 8, 12, e, t + 2 * o[a++]), pa(1, 5, 9, 13, e, t + 2 * o[a++]), ma(1, 5, 9, 13, e, t + 2 * o[a++]), pa(2, 6, 10, 14, e, t + 2 * o[a++]), ma(2, 6, 10, 14, e, t + 2 * o[a++]), pa(3, 7, 11, 15, e, t + 2 * o[a++]), ma(3, 7, 11, 15, e, t + 2 * o[a++]), pa(0, 5, 10, 15, e, t + 2 * o[a++]), ma(0, 5, 10, 15, e, t + 2 * o[a++]), pa(1, 6, 11, 12, e, t + 2 * o[a++]), ma(1, 6, 11, 12, e, t + 2 * o[a++]), pa(2, 7, 8, 13, e, t + 2 * o[a++]), ma(2, 7, 8, 13, e, t + 2 * o[a++]), pa(3, 4, 9, 14, e, t + 2 * o[a++]), ma(3, 4, 9, 14, e, t + 2 * o[a++]);
		this.v0l ^= H[0] ^ H[16], this.v0h ^= H[1] ^ H[17], this.v1l ^= H[2] ^ H[18], this.v1h ^= H[3] ^ H[19], this.v2l ^= H[4] ^ H[20], this.v2h ^= H[5] ^ H[21], this.v3l ^= H[6] ^ H[22], this.v3h ^= H[7] ^ H[23], this.v4l ^= H[8] ^ H[24], this.v4h ^= H[9] ^ H[25], this.v5l ^= H[10] ^ H[26], this.v5h ^= H[11] ^ H[27], this.v6l ^= H[12] ^ H[28], this.v6h ^= H[13] ^ H[29], this.v7l ^= H[14] ^ H[30], this.v7h ^= H[15] ^ H[31], ot(H);
	}
	destroy() {
		this.destroyed = !0, ot(this.buffer32), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
}, va = /* @__PURE__ */ Tt((e) => new _a(e));
// node_modules/@walletconnect/utils/node_modules/ox/_esm/core/Secp256k1.js
function ya(e) {
	return Yr(ba(e));
}
function ba(e) {
	let { payload: t, signature: n } = e, { r, s: i, yParity: a } = n;
	return Ir(new oa.Signature(BigInt(r), BigInt(i)).addRecoveryBit(a).recoverPublicKey(sr(t).substring(2)));
}
// node_modules/@noble/ciphers/esm/utils.js
function xa(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Sa(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function Ca(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function wa(e, ...t) {
	if (!xa(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Ta(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function Ea(e, t) {
	wa(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function Da(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function Oa(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function ka(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
var Aa = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function ja(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function Ma(e) {
	if (typeof e == "string") e = ja(e);
	else if (xa(e)) e = Ba(e);
	else throw Error("Uint8Array expected, got " + typeof e);
	return e;
}
function Na(e, t) {
	if (typeof t != "object" || !t) throw Error("options must be defined");
	return Object.assign(e, t);
}
function Pa(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var Fa = (e, t) => {
	function n(n, ...r) {
		if (wa(n), !Aa) throw Error("Non little-endian hardware is not yet supported");
		if (e.nonceLength !== void 0) {
			let t = r[0];
			if (!t) throw Error("nonce / iv required");
			e.varSizeNonce ? wa(t) : wa(t, e.nonceLength);
		}
		let i = e.tagLength;
		i && r[1] !== void 0 && wa(r[1]);
		let a = t(n, ...r), o = (e, t) => {
			if (t !== void 0) {
				if (e !== 2) throw Error("cipher output not supported");
				wa(t);
			}
		}, s = !1;
		return {
			encrypt(e, t) {
				if (s) throw Error("cannot encrypt() twice with same key + nonce");
				return s = !0, wa(e), o(a.encrypt.length, t), a.encrypt(e, t);
			},
			decrypt(e, t) {
				if (wa(e), i && e.length < i) throw Error("invalid ciphertext length: smaller than tagLength=" + i);
				return o(a.decrypt.length, t), a.decrypt(e, t);
			}
		};
	}
	return Object.assign(n, e), n;
};
function Ia(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (t.length !== e) throw Error("invalid output length, expected " + e + ", got: " + t.length);
	if (n && !za(t)) throw Error("invalid output, must be aligned");
	return t;
}
function La(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function Ra(e, t, n) {
	Sa(n);
	let r = /* @__PURE__ */ new Uint8Array(16), i = ka(r);
	return La(i, 0, BigInt(t), n), La(i, 8, BigInt(e), n), r;
}
function za(e) {
	return e.byteOffset % 4 == 0;
}
function Ba(e) {
	return Uint8Array.from(e);
}
// node_modules/@noble/ciphers/esm/_arx.js
var Va = (e) => Uint8Array.from(e.split("").map((e) => e.charCodeAt(0))), Ha = Va("expand 16-byte k"), Ua = Va("expand 32-byte k"), Wa = Da(Ha), Ga = Da(Ua);
function U(e, t) {
	return e << t | e >>> 32 - t;
}
function Ka(e) {
	return e.byteOffset % 4 == 0;
}
var qa = 64, Ja = 16, Ya = 2 ** 32 - 1, Xa = /* @__PURE__ */ new Uint32Array();
function Za(e, t, n, r, i, a, o, s) {
	let c = i.length, l = new Uint8Array(qa), u = Da(l), d = Ka(i) && Ka(a), f = d ? Da(i) : Xa, p = d ? Da(a) : Xa;
	for (let m = 0; m < c; o++) {
		if (e(t, n, r, u, o, s), o >= Ya) throw Error("arx: counter overflow");
		let h = Math.min(qa, c - m);
		if (d && h === qa) {
			let e = m / 4;
			if (m % 4 != 0) throw Error("arx: invalid block position");
			for (let t = 0, n; t < Ja; t++) n = e + t, p[n] = f[n] ^ u[t];
			m += qa;
		} else {
			for (let e = 0, t; e < h; e++) t = m + e, a[t] = i[t] ^ l[e];
			m += h;
		}
	}
}
function Qa(e, t) {
	let { allowShortKeys: n, extendNonceFn: r, counterLength: i, counterRight: a, rounds: o } = Na({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, t);
	if (typeof e != "function") throw Error("core must be a function");
	return Ca(i), Ca(o), Sa(a), Sa(n), (t, s, c, l, u = 0) => {
		wa(t), wa(s), wa(c);
		let d = c.length;
		if (l === void 0 && (l = new Uint8Array(d)), wa(l), Ca(u), u < 0 || u >= Ya) throw Error("arx: counter overflow");
		if (l.length < d) throw Error(`arx: output (${l.length}) is shorter than data (${d})`);
		let f = [], p = t.length, m, h;
		if (p === 32) f.push(m = Ba(t)), h = Ga;
		else if (p === 16 && n) m = /* @__PURE__ */ new Uint8Array(32), m.set(t), m.set(t, 16), h = Wa, f.push(m);
		else throw Error(`arx: invalid 32-byte key, got length=${p}`);
		Ka(s) || f.push(s = Ba(s));
		let g = Da(m);
		if (r) {
			if (s.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			r(h, g, Da(s.subarray(0, 16)), g), s = s.subarray(16);
		}
		let _ = 16 - i;
		if (_ !== s.length) throw Error(`arx: nonce must be ${_} or 16 bytes`);
		if (_ !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(s, a ? 0 : 12 - s.length), s = e, f.push(s);
		}
		let v = Da(s);
		return Za(e, h, g, v, c, l, u, o), Oa(...f), l;
	};
}
// node_modules/@noble/ciphers/esm/_poly1305.js
var $a = (e, t) => e[t++] & 255 | (e[t++] & 255) << 8, eo = class {
	constructor(e) {
		this.blockLen = 16, this.outputLen = 16, this.buffer = /* @__PURE__ */ new Uint8Array(16), this.r = /* @__PURE__ */ new Uint16Array(10), this.h = /* @__PURE__ */ new Uint16Array(10), this.pad = /* @__PURE__ */ new Uint16Array(8), this.pos = 0, this.finished = !1, e = Ma(e), wa(e, 32);
		let t = $a(e, 0), n = $a(e, 2), r = $a(e, 4), i = $a(e, 6), a = $a(e, 8), o = $a(e, 10), s = $a(e, 12), c = $a(e, 14);
		this.r[0] = t & 8191, this.r[1] = (t >>> 13 | n << 3) & 8191, this.r[2] = (n >>> 10 | r << 6) & 7939, this.r[3] = (r >>> 7 | i << 9) & 8191, this.r[4] = (i >>> 4 | a << 12) & 255, this.r[5] = a >>> 1 & 8190, this.r[6] = (a >>> 14 | o << 2) & 8191, this.r[7] = (o >>> 11 | s << 5) & 8065, this.r[8] = (s >>> 8 | c << 8) & 8191, this.r[9] = c >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = $a(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = $a(e, t + 0), _ = $a(e, t + 2), v = $a(e, t + 4), y = $a(e, t + 6), b = $a(e, t + 8), x = $a(e, t + 10), S = $a(e, t + 12), C = $a(e, t + 14), w = i[0] + (g & 8191), T = i[1] + ((g >>> 13 | _ << 3) & 8191), E = i[2] + ((_ >>> 10 | v << 6) & 8191), D = i[3] + ((v >>> 7 | y << 9) & 8191), O = i[4] + ((y >>> 4 | b << 12) & 8191), k = i[5] + (b >>> 1 & 8191), A = i[6] + ((b >>> 14 | x << 2) & 8191), j = i[7] + ((x >>> 11 | S << 5) & 8191), M = i[8] + ((S >>> 8 | C << 8) & 8191), N = i[9] + (C >>> 5 | r), P = 0, F = P + w * o + 5 * h * T + 5 * m * E + 5 * p * D + 5 * f * O;
		P = F >>> 13, F &= 8191, F += 5 * d * k + 5 * u * A + 5 * l * j + 5 * c * M + 5 * s * N, P += F >>> 13, F &= 8191;
		let I = P + w * s + T * o + 5 * h * E + 5 * m * D + 5 * p * O;
		P = I >>> 13, I &= 8191, I += 5 * f * k + 5 * d * A + 5 * u * j + 5 * l * M + 5 * c * N, P += I >>> 13, I &= 8191;
		let L = P + w * c + T * s + E * o + 5 * h * D + 5 * m * O;
		P = L >>> 13, L &= 8191, L += 5 * p * k + 5 * f * A + 5 * d * j + 5 * u * M + 5 * l * N, P += L >>> 13, L &= 8191;
		let R = P + w * l + T * c + E * s + D * o + 5 * h * O;
		P = R >>> 13, R &= 8191, R += 5 * m * k + 5 * p * A + 5 * f * j + 5 * d * M + 5 * u * N, P += R >>> 13, R &= 8191;
		let ee = P + w * u + T * l + E * c + D * s + O * o;
		P = ee >>> 13, ee &= 8191, ee += 5 * h * k + 5 * m * A + 5 * p * j + 5 * f * M + 5 * d * N, P += ee >>> 13, ee &= 8191;
		let te = P + w * d + T * u + E * l + D * c + O * s;
		P = te >>> 13, te &= 8191, te += k * o + 5 * h * A + 5 * m * j + 5 * p * M + 5 * f * N, P += te >>> 13, te &= 8191;
		let ne = P + w * f + T * d + E * u + D * l + O * c;
		P = ne >>> 13, ne &= 8191, ne += k * s + A * o + 5 * h * j + 5 * m * M + 5 * p * N, P += ne >>> 13, ne &= 8191;
		let re = P + w * p + T * f + E * d + D * u + O * l;
		P = re >>> 13, re &= 8191, re += k * c + A * s + j * o + 5 * h * M + 5 * m * N, P += re >>> 13, re &= 8191;
		let ie = P + w * m + T * p + E * f + D * d + O * u;
		P = ie >>> 13, ie &= 8191, ie += k * l + A * c + j * s + M * o + 5 * h * N, P += ie >>> 13, ie &= 8191;
		let ae = P + w * h + T * m + E * p + D * f + O * d;
		P = ae >>> 13, ae &= 8191, ae += k * u + A * l + j * c + M * s + N * o, P += ae >>> 13, ae &= 8191, P = (P << 2) + P | 0, P = P + F | 0, F = P & 8191, P >>>= 13, I += P, i[0] = F, i[1] = I, i[2] = L, i[3] = R, i[4] = ee, i[5] = te, i[6] = ne, i[7] = re, i[8] = ie, i[9] = ae;
	}
	finalize() {
		let { h: e, pad: t } = this, n = /* @__PURE__ */ new Uint16Array(10), r = e[1] >>> 13;
		e[1] &= 8191;
		for (let t = 2; t < 10; t++) e[t] += r, r = e[t] >>> 13, e[t] &= 8191;
		e[0] += r * 5, r = e[0] >>> 13, e[0] &= 8191, e[1] += r, r = e[1] >>> 13, e[1] &= 8191, e[2] += r, n[0] = e[0] + 5, r = n[0] >>> 13, n[0] &= 8191;
		for (let t = 1; t < 10; t++) n[t] = e[t] + r, r = n[t] >>> 13, n[t] &= 8191;
		n[9] -= 8192;
		let i = (r ^ 1) - 1;
		for (let e = 0; e < 10; e++) n[e] &= i;
		i = ~i;
		for (let t = 0; t < 10; t++) e[t] = e[t] & i | n[t];
		e[0] = (e[0] | e[1] << 13) & 65535, e[1] = (e[1] >>> 3 | e[2] << 10) & 65535, e[2] = (e[2] >>> 6 | e[3] << 7) & 65535, e[3] = (e[3] >>> 9 | e[4] << 4) & 65535, e[4] = (e[4] >>> 12 | e[5] << 1 | e[6] << 14) & 65535, e[5] = (e[6] >>> 2 | e[7] << 11) & 65535, e[6] = (e[7] >>> 5 | e[8] << 8) & 65535, e[7] = (e[8] >>> 8 | e[9] << 5) & 65535;
		let a = e[0] + t[0];
		e[0] = a & 65535;
		for (let n = 1; n < 8; n++) a = (e[n] + t[n] | 0) + (a >>> 16) | 0, e[n] = a & 65535;
		Oa(n);
	}
	update(e) {
		Ta(this), e = Ma(e), wa(e);
		let { buffer: t, blockLen: n } = this, r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(n - this.pos, r - i);
			if (a === n) for (; n <= r - i; i += n) this.process(e, i);
			else t.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === n && (this.process(t, 0, !1), this.pos = 0);
		}
		return this;
	}
	destroy() {
		Oa(this.h, this.r, this.buffer, this.pad);
	}
	digestInto(e) {
		Ta(this), Ea(e, this), this.finished = !0;
		let { buffer: t, h: n } = this, { pos: r } = this;
		if (r) {
			for (t[r++] = 1; r < 16; r++) t[r] = 0;
			this.process(t, 0, !0);
		}
		this.finalize();
		let i = 0;
		for (let t = 0; t < 8; t++) e[i++] = n[t] >>> 0, e[i++] = n[t] >>> 8;
		return e;
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
};
function to(e) {
	let t = (t, n) => e(n).update(Ma(t)).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}
var no = to((e) => new eo(e));
// node_modules/@noble/ciphers/esm/chacha.js
function ro(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = i, y = n[0], b = n[1], x = n[2], S = o, C = s, w = c, T = l, E = u, D = d, O = f, k = p, A = m, j = h, M = g, N = _, P = v, F = y, I = b, L = x;
	for (let e = 0; e < a; e += 2) S = S + E | 0, P = U(P ^ S, 16), A = A + P | 0, E = U(E ^ A, 12), S = S + E | 0, P = U(P ^ S, 8), A = A + P | 0, E = U(E ^ A, 7), C = C + D | 0, F = U(F ^ C, 16), j = j + F | 0, D = U(D ^ j, 12), C = C + D | 0, F = U(F ^ C, 8), j = j + F | 0, D = U(D ^ j, 7), w = w + O | 0, I = U(I ^ w, 16), M = M + I | 0, O = U(O ^ M, 12), w = w + O | 0, I = U(I ^ w, 8), M = M + I | 0, O = U(O ^ M, 7), T = T + k | 0, L = U(L ^ T, 16), N = N + L | 0, k = U(k ^ N, 12), T = T + k | 0, L = U(L ^ T, 8), N = N + L | 0, k = U(k ^ N, 7), S = S + D | 0, L = U(L ^ S, 16), M = M + L | 0, D = U(D ^ M, 12), S = S + D | 0, L = U(L ^ S, 8), M = M + L | 0, D = U(D ^ M, 7), C = C + O | 0, P = U(P ^ C, 16), N = N + P | 0, O = U(O ^ N, 12), C = C + O | 0, P = U(P ^ C, 8), N = N + P | 0, O = U(O ^ N, 7), w = w + k | 0, F = U(F ^ w, 16), A = A + F | 0, k = U(k ^ A, 12), w = w + k | 0, F = U(F ^ w, 8), A = A + F | 0, k = U(k ^ A, 7), T = T + E | 0, I = U(I ^ T, 16), j = j + I | 0, E = U(E ^ j, 12), T = T + E | 0, I = U(I ^ T, 8), j = j + I | 0, E = U(E ^ j, 7);
	let R = 0;
	r[R++] = o + S | 0, r[R++] = s + C | 0, r[R++] = c + w | 0, r[R++] = l + T | 0, r[R++] = u + E | 0, r[R++] = d + D | 0, r[R++] = f + O | 0, r[R++] = p + k | 0, r[R++] = m + A | 0, r[R++] = h + j | 0, r[R++] = g + M | 0, r[R++] = _ + N | 0, r[R++] = v + P | 0, r[R++] = y + F | 0, r[R++] = b + I | 0, r[R++] = x + L | 0;
}
var io = /* @__PURE__ */ Qa(ro, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), ao = /* @__PURE__ */ new Uint8Array(16), oo = (e, t) => {
	e.update(t);
	let n = t.length % 16;
	n && e.update(ao.subarray(n));
}, so = /* @__PURE__ */ new Uint8Array(32);
function co(e, t, n, r, i) {
	let a = e(t, n, so), o = no.create(a);
	i && oo(o, i), oo(o, r);
	let s = Ra(r.length, i ? i.length : 0, !0);
	o.update(s);
	let c = o.digest();
	return Oa(a, s), c;
}
var lo = /* @__PURE__ */ Fa({
	blockSize: 64,
	nonceLength: 12,
	tagLength: 16
}, ((e) => (t, n, r) => ({
	encrypt(i, a) {
		let o = i.length;
		a = Ia(o + 16, a, !1), a.set(i);
		let s = a.subarray(0, -16);
		e(t, n, s, s, 1);
		let c = co(e, t, n, s, r);
		return a.set(c, o), Oa(c), a;
	},
	decrypt(i, a) {
		a = Ia(i.length - 16, a, !1);
		let o = i.subarray(0, -16), s = i.subarray(-16), c = co(e, t, n, o, r);
		if (!Pa(s, c)) throw Error("invalid tag");
		return a.set(i.subarray(0, -16)), e(t, n, a, a, 1), Oa(c), a;
	}
}))(io));
// node_modules/@walletconnect/utils/node_modules/@noble/hashes/esm/hkdf.js
function uo(e, t, n) {
	return nt(e), n === void 0 && (n = new Uint8Array(e.outputLen)), ei(e, xt(n), xt(t));
}
var fo = /* @__PURE__ */ Uint8Array.from([0]), po = /* @__PURE__ */ Uint8Array.of();
function mo(e, t, n, r = 32) {
	nt(e), et(r);
	let i = e.outputLen;
	if (r > 255 * i) throw Error("Length should be <= 255*HashLen");
	let a = Math.ceil(r / i);
	n === void 0 && (n = po);
	let o = new Uint8Array(a * i), s = ei.create(e, t), c = s._cloneInto(), l = new Uint8Array(s.outputLen);
	for (let e = 0; e < a; e++) fo[0] = e + 1, c.update(e === 0 ? po : l).update(n).update(fo).digestInto(l), o.set(l, i * e), s._cloneInto(c);
	return s.destroy(), c.destroy(), ot(l, fo), o.slice(0, r);
}
var ho = (e, t, n, r, i) => mo(e, uo(e, t, n), r, i), go = /* @__PURE__ */ BigInt(0), _o = /* @__PURE__ */ BigInt(1);
function vo(e, t = "") {
	if (typeof e != "boolean") {
		let n = t && `"${t}"`;
		throw Error(n + "expected boolean, got type=" + typeof e);
	}
	return e;
}
function yo(e, t, n = "") {
	let r = $e(e), i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`;
		throw Error(o + "expected Uint8Array" + s + ", got " + c);
	}
	return e;
}
function bo(e) {
	let t = e.toString(16);
	return t.length & 1 ? "0" + t : t;
}
function xo(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? go : BigInt("0x" + e);
}
function So(e) {
	return xo(gt(e));
}
function Co(e) {
	return tt(e), xo(gt(Uint8Array.from(e).reverse()));
}
function wo(e, t) {
	return yt(e.toString(16).padStart(t * 2, "0"));
}
function To(e, t) {
	return wo(e, t).reverse();
}
function W(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = yt(t);
	} catch (t) {
		throw Error(e + " must be hex string or Uint8Array, cause: " + t);
	}
	else if ($e(t)) r = Uint8Array.from(t);
	else throw Error(e + " must be hex string or Uint8Array");
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(e + " of length " + n + " expected, got " + i);
	return r;
}
function Eo(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
function Do(e) {
	return Uint8Array.from(e);
}
var Oo = (e) => typeof e == "bigint" && go <= e;
function ko(e, t, n) {
	return Oo(e) && Oo(t) && Oo(n) && t <= e && e < n;
}
function Ao(e, t, n, r) {
	if (!ko(t, n, r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function jo(e) {
	let t = 0;
	for (; e > go; e >>= _o, t += 1);
	return t;
}
var Mo = (e) => (_o << BigInt(e)) - _o;
function No(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = (e) => new Uint8Array(e), i = (e) => Uint8Array.of(e), a = r(e), o = r(e), s = 0, c = () => {
		a.fill(1), o.fill(0), s = 0;
	}, l = (...e) => n(o, a, ...e), u = (e = r(0)) => {
		o = l(i(0), e), a = l(), e.length !== 0 && (o = l(i(1), e), a = l());
	}, d = () => {
		if (s++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			a = l();
			let t = a.slice();
			n.push(t), e += a.length;
		}
		return St(...n);
	};
	return (e, t) => {
		c(), u(e);
		let n;
		for (; !(n = t(d()));) u();
		return c(), n;
	};
}
function Po(e, t, n = {}) {
	if (!e || typeof e != "object") throw Error("expected valid options object");
	function r(t, n, r) {
		let i = e[t];
		if (r && i === void 0) return;
		let a = typeof i;
		if (a !== n || i === null) throw Error(`param "${t}" is invalid: expected ${n}, got ${a}`);
	}
	Object.entries(t).forEach(([e, t]) => r(e, t, !1)), Object.entries(n).forEach(([e, t]) => r(e, t, !0));
}
var Fo = () => {
	throw Error("not implemented");
};
function Io(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/abstract/modular.js
var Lo = BigInt(0), Ro = BigInt(1), zo = /* @__PURE__ */ BigInt(2), Bo = /* @__PURE__ */ BigInt(3), Vo = /* @__PURE__ */ BigInt(4), Ho = /* @__PURE__ */ BigInt(5), Uo = /* @__PURE__ */ BigInt(7), Wo = /* @__PURE__ */ BigInt(8), Go = /* @__PURE__ */ BigInt(9), Ko = /* @__PURE__ */ BigInt(16);
function G(e, t) {
	let n = e % t;
	return n >= Lo ? n : t + n;
}
function qo(e, t, n) {
	let r = e;
	for (; t-- > Lo;) r *= r, r %= n;
	return r;
}
function Jo(e, t) {
	if (e === Lo) throw Error("invert: expected non-zero number");
	if (t <= Lo) throw Error("invert: expected positive modulus, got " + t);
	let n = G(e, t), r = t, i = Lo, a = Ro, o = Ro, s = Lo;
	for (; n !== Lo;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== Ro) throw Error("invert: does not exist");
	return G(i, t);
}
function Yo(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function Xo(e, t) {
	let n = (e.ORDER + Ro) / Vo, r = e.pow(t, n);
	return Yo(e, r, t), r;
}
function Zo(e, t) {
	let n = (e.ORDER - Ho) / Wo, r = e.mul(t, zo), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, zo), i), s = e.mul(a, e.sub(o, e.ONE));
	return Yo(e, s, t), s;
}
function Qo(e) {
	let t = cs(e), n = $o(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + Uo) / Ko;
	return (e, t) => {
		let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
		n = e.cmov(n, s, u), s = e.cmov(l, c, d);
		let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
		return Yo(e, p, t), p;
	};
}
function $o(e) {
	if (e < Bo) throw Error("sqrt is not defined for small field");
	let t = e - Ro, n = 0;
	for (; t % zo === Lo;) t /= zo, n++;
	let r = zo, i = cs(e);
	for (; os(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return Xo;
	let a = i.pow(r, t), o = (t + Ro) / zo;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (os(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = Ro << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function es(e) {
	return e % Vo === Bo ? Xo : e % Wo === Ho ? Zo : e % Ko === Go ? Qo(e) : $o(e);
}
var ts = (e, t) => (G(e, t) & Ro) === Ro, ns = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function rs(e) {
	return Po(e, ns.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "number",
		BITS: "number"
	})), e;
}
function is(e, t, n) {
	if (n < Lo) throw Error("invalid exponent, negatives unsupported");
	if (n === Lo) return e.ONE;
	if (n === Ro) return t;
	let r = e.ONE, i = t;
	for (; n > Lo;) n & Ro && (r = e.mul(r, i)), i = e.sqr(i), n >>= Ro;
	return r;
}
function as(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function os(e, t) {
	let n = (e.ORDER - Ro) / zo, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function ss(e, t) {
	t !== void 0 && et(t);
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function cs(e, t, n = !1, r = {}) {
	if (e <= Lo) throw Error("invalid field: expected ORDER > 0, got " + e);
	let i, a, o = !1, s;
	if (typeof t == "object" && t) {
		if (r.sqrt || n) throw Error("cannot specify opts in two arguments");
		let e = t;
		e.BITS && (i = e.BITS), e.sqrt && (a = e.sqrt), typeof e.isLE == "boolean" && (n = e.isLE), typeof e.modFromBytes == "boolean" && (o = e.modFromBytes), s = e.allowedLengths;
	} else typeof t == "number" && (i = t), r.sqrt && (a = r.sqrt);
	let { nBitLength: c, nByteLength: l } = ss(e, i);
	if (l > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
	let u, d = Object.freeze({
		ORDER: e,
		isLE: n,
		BITS: c,
		BYTES: l,
		MASK: Mo(c),
		ZERO: Lo,
		ONE: Ro,
		allowedLengths: s,
		create: (t) => G(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error("invalid field element: expected bigint, got " + typeof t);
			return Lo <= t && t < e;
		},
		is0: (e) => e === Lo,
		isValidNot0: (e) => !d.is0(e) && d.isValid(e),
		isOdd: (e) => (e & Ro) === Ro,
		neg: (t) => G(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => G(t * t, e),
		add: (t, n) => G(t + n, e),
		sub: (t, n) => G(t - n, e),
		mul: (t, n) => G(t * n, e),
		pow: (e, t) => is(d, e, t),
		div: (t, n) => G(t * Jo(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => Jo(t, e),
		sqrt: a || ((t) => (u ||= es(e), u(d, t))),
		toBytes: (e) => n ? To(e, l) : wo(e, l),
		fromBytes: (t, r = !0) => {
			if (s) {
				if (!s.includes(t.length) || t.length > l) throw Error("Field.fromBytes: expected " + s + " bytes, got " + t.length);
				let e = new Uint8Array(l);
				e.set(t, n ? 0 : e.length - t.length), t = e;
			}
			if (t.length !== l) throw Error("Field.fromBytes: expected " + l + " bytes, got " + t.length);
			let i = n ? Co(t) : So(t);
			if (o && (i = G(i, e)), !r && !d.isValid(i)) throw Error("invalid field element: outside of range 0..ORDER");
			return i;
		},
		invertBatch: (e) => as(d, e),
		cmov: (e, t, n) => n ? t : e
	});
	return Object.freeze(d);
}
function ls(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function us(e) {
	let t = ls(e);
	return t + Math.ceil(t / 2);
}
function ds(e, t, n = !1) {
	let r = e.length, i = ls(t), a = us(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = G(n ? Co(e) : So(e), t - Ro) + Ro;
	return n ? To(o, i) : wo(o, i);
}
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/abstract/curve.js
var fs = BigInt(0), ps = BigInt(1);
function ms(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function hs(e, t) {
	let n = as(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function gs(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function _s(e, t) {
	gs(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: Mo(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function vs(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += ps);
	let l = t * r, u = l + Math.abs(s) - 1, d = s === 0, f = s < 0, p = t % 2 != 0;
	return {
		nextN: c,
		offset: u,
		isZero: d,
		isNeg: f,
		isNegF: p,
		offsetF: l
	};
}
function ys(e, t) {
	if (!Array.isArray(e)) throw Error("array expected");
	e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
function bs(e, t) {
	if (!Array.isArray(e)) throw Error("array of scalars expected");
	e.forEach((e, n) => {
		if (!t.isValid(e)) throw Error("invalid scalar at index " + n);
	});
}
var xs = /* @__PURE__ */ new WeakMap(), Ss = /* @__PURE__ */ new WeakMap();
function Cs(e) {
	return Ss.get(e) || 1;
}
function ws(e) {
	if (e !== fs) throw Error("invalid wNAF");
}
var Ts = class {
	constructor(e, t) {
		this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = t;
	}
	_unsafeLadder(e, t, n = this.ZERO) {
		let r = e;
		for (; t > fs;) t & ps && (n = n.add(r)), r = r.double(), t >>= ps;
		return n;
	}
	precomputeWindow(e, t) {
		let { windows: n, windowSize: r } = _s(t, this.bits), i = [], a = e, o = a;
		for (let e = 0; e < n; e++) {
			o = a, i.push(o);
			for (let e = 1; e < r; e++) o = o.add(a), i.push(o);
			a = o.double();
		}
		return i;
	}
	wNAF(e, t, n) {
		if (!this.Fn.isValid(n)) throw Error("invalid scalar");
		let r = this.ZERO, i = this.BASE, a = _s(e, this.bits);
		for (let e = 0; e < a.windows; e++) {
			let { nextN: o, offset: s, isZero: c, isNeg: l, isNegF: u, offsetF: d } = vs(n, e, a);
			n = o, c ? i = i.add(ms(u, t[d])) : r = r.add(ms(l, t[s]));
		}
		return ws(n), {
			p: r,
			f: i
		};
	}
	wNAFUnsafe(e, t, n, r = this.ZERO) {
		let i = _s(e, this.bits);
		for (let e = 0; e < i.windows && n !== fs; e++) {
			let { nextN: a, offset: o, isZero: s, isNeg: c } = vs(n, e, i);
			if (n = a, !s) {
				let e = t[o];
				r = r.add(c ? e.negate() : e);
			}
		}
		return ws(n), r;
	}
	getPrecomputes(e, t, n) {
		let r = xs.get(t);
		return r || (r = this.precomputeWindow(t, e), e !== 1 && (typeof n == "function" && (r = n(r)), xs.set(t, r))), r;
	}
	cached(e, t, n) {
		let r = Cs(e);
		return this.wNAF(r, this.getPrecomputes(r, e, n), t);
	}
	unsafe(e, t, n, r) {
		let i = Cs(e);
		return i === 1 ? this._unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
	}
	createCache(e, t) {
		gs(t, this.bits), Ss.set(e, t), xs.delete(e);
	}
	hasCache(e) {
		return Cs(e) !== 1;
	}
};
function Es(e, t, n, r) {
	let i = t, a = e.ZERO, o = e.ZERO;
	for (; n > fs || r > fs;) n & ps && (a = a.add(i)), r & ps && (o = o.add(i)), i = i.double(), n >>= ps, r >>= ps;
	return {
		p1: a,
		p2: o
	};
}
function Ds(e, t, n, r) {
	ys(n, e), bs(r, t);
	let i = n.length, a = r.length;
	if (i !== a) throw Error("arrays of points and scalars must have equal length");
	let o = e.ZERO, s = jo(BigInt(i)), c = 1;
	s > 12 ? c = s - 3 : s > 4 ? c = s - 2 : s > 0 && (c = 2);
	let l = Mo(c), u = Array(Number(l) + 1).fill(o), d = Math.floor((t.BITS - 1) / c) * c, f = o;
	for (let e = d; e >= 0; e -= c) {
		u.fill(o);
		for (let t = 0; t < a; t++) {
			let i = r[t], a = Number(i >> BigInt(e) & l);
			u[a] = u[a].add(n[t]);
		}
		let t = o;
		for (let e = u.length - 1, n = o; e > 0; e--) n = n.add(u[e]), t = t.add(n);
		if (f = f.add(t), e !== 0) for (let e = 0; e < c; e++) f = f.double();
	}
	return f;
}
function Os(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return rs(t), t;
	}
	return cs(e, { isLE: n });
}
function ks(e, t, n = {}, r) {
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(typeof n == "bigint" && n > fs)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = Os(t.p, n.Fp, r), a = Os(t.n, n.Fn, r), o = [
		"Gx",
		"Gy",
		"a",
		e === "weierstrass" ? "b" : "d"
	];
	for (let e of o) if (!i.isValid(t[e])) throw Error(`CURVE.${e} must be valid field element of CURVE.Fp`);
	return t = Object.freeze(Object.assign({}, t)), {
		CURVE: t,
		Fp: i,
		Fn: a
	};
}
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/abstract/edwards.js
var As = BigInt(0), js = BigInt(1), Ms = BigInt(2), Ns = BigInt(8);
function Ps(e, t, n, r) {
	let i = e.sqr(n), a = e.sqr(r), o = e.add(e.mul(t.a, i), a), s = e.add(e.ONE, e.mul(t.d, e.mul(i, a)));
	return e.eql(o, s);
}
function Fs(e, t = {}) {
	let n = ks("edwards", e, t, t.FpFnLE), { Fp: r, Fn: i } = n, a = n.CURVE, { h: o } = a;
	Po(t, {}, { uvRatio: "function" });
	let s = Ms << BigInt(i.BYTES * 8) - js, c = (e) => r.create(e), l = t.uvRatio || ((e, t) => {
		try {
			return {
				isValid: !0,
				value: r.sqrt(r.div(e, t))
			};
		} catch {
			return {
				isValid: !1,
				value: As
			};
		}
	});
	if (!Ps(r, a, a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	function u(e, t, n = !1) {
		let r = n ? js : As;
		return Ao("coordinate " + e, t, r, s), t;
	}
	function d(e) {
		if (!(e instanceof m)) throw Error("ExtendedPoint expected");
	}
	let f = Io((e, t) => {
		let { X: n, Y: i, Z: a } = e, o = e.is0();
		t ??= o ? Ns : r.inv(a);
		let s = c(n * t), l = c(i * t), u = r.mul(a, t);
		if (o) return {
			x: As,
			y: js
		};
		if (u !== js) throw Error("invZ was invalid");
		return {
			x: s,
			y: l
		};
	}), p = Io((e) => {
		let { a: t, d: n } = a;
		if (e.is0()) throw Error("bad point: ZERO");
		let { X: r, Y: i, Z: o, T: s } = e, l = c(r * r), u = c(i * i), d = c(o * o), f = c(d * d), p = c(l * t);
		if (c(d * c(p + u)) !== c(f + c(n * c(l * u)))) throw Error("bad point: equation left != right (1)");
		if (c(r * i) !== c(o * s)) throw Error("bad point: equation left != right (2)");
		return !0;
	});
	class m {
		constructor(e, t, n, r) {
			this.X = u("x", e), this.Y = u("y", t), this.Z = u("z", n, !0), this.T = u("t", r), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			if (e instanceof m) throw Error("extended point not allowed");
			let { x: t, y: n } = e || {};
			return u("x", t), u("y", n), new m(t, n, js, c(t * n));
		}
		static fromBytes(e, t = !1) {
			let n = r.BYTES, { a: i, d: o } = a;
			e = Do(yo(e, n, "point")), vo(t, "zip215");
			let u = Do(e), d = e[n - 1];
			u[n - 1] = d & -129;
			let f = Co(u);
			Ao("point.y", f, As, t ? s : r.ORDER);
			let p = c(f * f), h = c(p - js), g = c(o * p - i), { isValid: _, value: v } = l(h, g);
			if (!_) throw Error("bad point: invalid y coordinate");
			let y = (v & js) === js, b = !!(d & 128);
			if (!t && v === As && b) throw Error("bad point: x=0 and x_0=1");
			return b !== y && (v = c(-v)), m.fromAffine({
				x: v,
				y: f
			});
		}
		static fromHex(e, t = !1) {
			return m.fromBytes(W("point", e), t);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 8, t = !0) {
			return h.createCache(this, e), t || this.multiply(Ms), this;
		}
		assertValidity() {
			p(this);
		}
		equals(e) {
			d(e);
			let { X: t, Y: n, Z: r } = this, { X: i, Y: a, Z: o } = e, s = c(t * o), l = c(i * r), u = c(n * o), f = c(a * r);
			return s === l && u === f;
		}
		is0() {
			return this.equals(m.ZERO);
		}
		negate() {
			return new m(c(-this.X), this.Y, this.Z, c(-this.T));
		}
		double() {
			let { a: e } = a, { X: t, Y: n, Z: r } = this, i = c(t * t), o = c(n * n), s = c(Ms * c(r * r)), l = c(e * i), u = t + n, d = c(c(u * u) - i - o), f = l + o, p = f - s, h = l - o, g = c(d * p), _ = c(f * h), v = c(d * h), y = c(p * f);
			return new m(g, _, y, v);
		}
		add(e) {
			d(e);
			let { a: t, d: n } = a, { X: r, Y: i, Z: o, T: s } = this, { X: l, Y: u, Z: f, T: p } = e, h = c(r * l), g = c(i * u), _ = c(s * n * p), v = c(o * f), y = c((r + i) * (l + u) - h - g), b = v - _, x = v + _, S = c(g - t * h), C = c(y * b), w = c(x * S), T = c(y * S), E = c(b * x);
			return new m(C, w, E, T);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		multiply(e) {
			if (!i.isValidNot0(e)) throw Error("invalid scalar: expected 1 <= sc < curve.n");
			let { p: t, f: n } = h.cached(this, e, (e) => hs(m, e));
			return hs(m, [t, n])[0];
		}
		multiplyUnsafe(e, t = m.ZERO) {
			if (!i.isValid(e)) throw Error("invalid scalar: expected 0 <= sc < curve.n");
			return e === As ? m.ZERO : this.is0() || e === js ? this : h.unsafe(this, e, (e) => hs(m, e), t);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(o).is0();
		}
		isTorsionFree() {
			return h.unsafe(this, a.n).is0();
		}
		toAffine(e) {
			return f(this, e);
		}
		clearCofactor() {
			return o === js ? this : this.multiplyUnsafe(o);
		}
		toBytes() {
			let { x: e, y: t } = this.toAffine(), n = r.toBytes(t);
			return n[n.length - 1] |= e & js ? 128 : 0, n;
		}
		toHex() {
			return gt(this.toBytes());
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
		get ex() {
			return this.X;
		}
		get ey() {
			return this.Y;
		}
		get ez() {
			return this.Z;
		}
		get et() {
			return this.T;
		}
		static normalizeZ(e) {
			return hs(m, e);
		}
		static msm(e, t) {
			return Ds(m, i, e, t);
		}
		_setWindowSize(e) {
			this.precompute(e);
		}
		toRawBytes() {
			return this.toBytes();
		}
	}
	m.BASE = new m(a.Gx, a.Gy, js, c(a.Gx * a.Gy)), m.ZERO = new m(As, js, js, As), m.Fp = r, m.Fn = i;
	let h = new Ts(m, i.BITS);
	return m.BASE.precompute(8), m;
}
var Is = class {
	constructor(e) {
		this.ep = e;
	}
	static fromBytes(e) {
		Fo();
	}
	static fromHex(e) {
		Fo();
	}
	get x() {
		return this.toAffine().x;
	}
	get y() {
		return this.toAffine().y;
	}
	clearCofactor() {
		return this;
	}
	assertValidity() {
		this.ep.assertValidity();
	}
	toAffine(e) {
		return this.ep.toAffine(e);
	}
	toHex() {
		return gt(this.toBytes());
	}
	toString() {
		return this.toHex();
	}
	isTorsionFree() {
		return !0;
	}
	isSmallOrder() {
		return !1;
	}
	add(e) {
		return this.assertSame(e), this.init(this.ep.add(e.ep));
	}
	subtract(e) {
		return this.assertSame(e), this.init(this.ep.subtract(e.ep));
	}
	multiply(e) {
		return this.init(this.ep.multiply(e));
	}
	multiplyUnsafe(e) {
		return this.init(this.ep.multiplyUnsafe(e));
	}
	double() {
		return this.init(this.ep.double());
	}
	negate() {
		return this.init(this.ep.negate());
	}
	precompute(e, t) {
		return this.init(this.ep.precompute(e, t));
	}
	toRawBytes() {
		return this.toBytes();
	}
};
function Ls(e, t, n = {}) {
	if (typeof t != "function") throw Error("\"hash\" function param is required");
	Po(n, {}, {
		adjustScalarBytes: "function",
		randomBytes: "function",
		domain: "function",
		prehash: "function",
		mapToCurve: "function"
	});
	let { prehash: r } = n, { BASE: i, Fp: a, Fn: o } = e, s = n.randomBytes || Et, c = n.adjustScalarBytes || ((e) => e), l = n.domain || ((e, t, n) => {
		if (vo(n, "phflag"), t.length || n) throw Error("Contexts/pre-hash are not supported");
		return e;
	});
	function u(e) {
		return o.create(Co(e));
	}
	function d(e) {
		let n = y.secretKey;
		e = W("private key", e, n);
		let r = W("hashed private key", t(e), 2 * n), i = c(r.slice(0, n));
		return {
			head: i,
			prefix: r.slice(n, 2 * n),
			scalar: u(i)
		};
	}
	function f(e) {
		let { head: t, prefix: n, scalar: r } = d(e), a = i.multiply(r);
		return {
			head: t,
			prefix: n,
			scalar: r,
			point: a,
			pointBytes: a.toBytes()
		};
	}
	function p(e) {
		return f(e).pointBytes;
	}
	function m(e = Uint8Array.of(), ...n) {
		let i = St(...n);
		return u(t(l(i, W("context", e), !!r)));
	}
	function h(e, t, n = {}) {
		e = W("message", e), r && (e = r(e));
		let { prefix: a, scalar: s, pointBytes: c } = f(t), l = m(n.context, a, e), u = i.multiply(l).toBytes(), d = m(n.context, u, c, e), p = o.create(l + d * s);
		if (!o.isValid(p)) throw Error("sign failed: invalid s");
		return yo(St(u, o.toBytes(p)), y.signature, "result");
	}
	let g = { zip215: !0 };
	function _(t, n, a, o = g) {
		let { context: s, zip215: c } = o, l = y.signature;
		t = W("signature", t, l), n = W("message", n), a = W("publicKey", a, y.publicKey), c !== void 0 && vo(c, "zip215"), r && (n = r(n));
		let u = l / 2, d = t.subarray(0, u), f = Co(t.subarray(u, l)), p, h, _;
		try {
			p = e.fromBytes(a, c), h = e.fromBytes(d, c), _ = i.multiplyUnsafe(f);
		} catch {
			return !1;
		}
		if (!c && p.isSmallOrder()) return !1;
		let v = m(s, h.toBytes(), p.toBytes(), n);
		return h.add(p.multiplyUnsafe(v)).subtract(_).clearCofactor().is0();
	}
	let v = a.BYTES, y = {
		secretKey: v,
		publicKey: v,
		signature: 2 * v,
		seed: v
	};
	function b(e = s(y.seed)) {
		return yo(e, y.seed, "seed");
	}
	function x(e) {
		let t = w.randomSecretKey(e);
		return {
			secretKey: t,
			publicKey: p(t)
		};
	}
	function S(e) {
		return $e(e) && e.length === o.BYTES;
	}
	function C(t, n) {
		try {
			return !!e.fromBytes(t, n);
		} catch {
			return !1;
		}
	}
	let w = {
		getExtendedPublicKey: f,
		randomSecretKey: b,
		isValidSecretKey: S,
		isValidPublicKey: C,
		toMontgomery(t) {
			let { y: n } = e.fromBytes(t), r = y.publicKey, i = r === 32;
			if (!i && r !== 57) throw Error("only defined for 25519 and 448");
			let o = i ? a.div(js + n, js - n) : a.div(n - js, n + js);
			return a.toBytes(o);
		},
		toMontgomerySecret(e) {
			let n = y.secretKey;
			yo(e, n);
			let r = t(e.subarray(0, n));
			return c(r).subarray(0, n);
		},
		randomPrivateKey: b,
		precompute(t = 8, n = e.BASE) {
			return n.precompute(t, !1);
		}
	};
	return Object.freeze({
		keygen: x,
		getPublicKey: p,
		sign: h,
		verify: _,
		utils: w,
		Point: e,
		lengths: y
	});
}
function Rs(e) {
	let t = {
		a: e.a,
		d: e.d,
		p: e.Fp.ORDER,
		n: e.n,
		h: e.h,
		Gx: e.Gx,
		Gy: e.Gy
	}, n = {
		Fp: e.Fp,
		Fn: cs(t.n, e.nBitLength, !0),
		uvRatio: e.uvRatio
	}, r = {
		randomBytes: e.randomBytes,
		adjustScalarBytes: e.adjustScalarBytes,
		domain: e.domain,
		prehash: e.prehash,
		mapToCurve: e.mapToCurve
	};
	return {
		CURVE: t,
		curveOpts: n,
		hash: e.hash,
		eddsaOpts: r
	};
}
function zs(e, t) {
	let n = t.Point;
	return Object.assign({}, t, {
		ExtendedPoint: n,
		CURVE: e,
		nBitLength: n.Fn.BITS,
		nByteLength: n.Fn.BYTES
	});
}
function Bs(e) {
	let { CURVE: t, curveOpts: n, hash: r, eddsaOpts: i } = Rs(e);
	return zs(e, Ls(Fs(t, n), r, i));
}
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/abstract/montgomery.js
var Vs = BigInt(0), Hs = BigInt(1), Us = BigInt(2);
function Ws(e) {
	return Po(e, {
		adjustScalarBytes: "function",
		powPminus2: "function"
	}), Object.freeze({ ...e });
}
function Gs(e) {
	let { P: t, type: n, adjustScalarBytes: r, powPminus2: i, randomBytes: a } = Ws(e), o = n === "x25519";
	if (!o && n !== "x448") throw Error("invalid type");
	let s = a || Et, c = o ? 255 : 448, l = o ? 32 : 56, u = BigInt(o ? 9 : 5), d = BigInt(o ? 121665 : 39081), f = o ? Us ** BigInt(254) : Us ** BigInt(447), p = f + (o ? BigInt(8) * Us ** BigInt(251) - Hs : BigInt(4) * Us ** BigInt(445) - Hs) + Hs, m = (e) => G(e, t), h = g(u);
	function g(e) {
		return To(m(e), l);
	}
	function _(e) {
		let t = W("u coordinate", e, l);
		return o && (t[31] &= 127), m(Co(t));
	}
	function v(e) {
		return Co(r(W("scalar", e, l)));
	}
	function y(e, t) {
		let n = S(_(t), v(e));
		if (n === Vs) throw Error("invalid private or public key received");
		return g(n);
	}
	function b(e) {
		return y(e, h);
	}
	function x(e, t, n) {
		let r = m(e * (t - n));
		return t = m(t - r), n = m(n + r), {
			x_2: t,
			x_3: n
		};
	}
	function S(e, n) {
		Ao("u", e, Vs, t), Ao("scalar", n, f, p);
		let r = n, a = e, o = Hs, s = Vs, l = e, u = Hs, h = Vs;
		for (let e = BigInt(c - 1); e >= Vs; e--) {
			let t = r >> e & Hs;
			h ^= t, {x_2: o, x_3: l} = x(h, o, l), {x_2: s, x_3: u} = x(h, s, u), h = t;
			let n = o + s, i = m(n * n), c = o - s, f = m(c * c), p = i - f, g = l + u, _ = l - u, v = m(_ * n), y = m(g * c), b = v + y, S = v - y;
			l = m(b * b), u = m(a * m(S * S)), o = m(i * f), s = m(p * (i + m(d * p)));
		}
		({x_2: o, x_3: l} = x(h, o, l)), {x_2: s, x_3: u} = x(h, s, u);
		let g = i(s);
		return m(o * g);
	}
	let C = {
		secretKey: l,
		publicKey: l,
		seed: l
	}, w = (e = s(l)) => (tt(e, C.seed), e);
	function T(e) {
		let t = w(e);
		return {
			secretKey: t,
			publicKey: b(t)
		};
	}
	return {
		keygen: T,
		getSharedSecret: (e, t) => y(e, t),
		getPublicKey: (e) => b(e),
		scalarMult: y,
		scalarMultBase: b,
		utils: {
			randomSecretKey: w,
			randomPrivateKey: w
		},
		GuBytes: h.slice(),
		lengths: C
	};
}
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/ed25519.js
var Ks = /* @__PURE__ */ BigInt(0), qs = BigInt(1), Js = BigInt(2), Ys = BigInt(3), Xs = BigInt(5), Zs = BigInt(8), Qs = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"), $s = {
	p: Qs,
	n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
	h: Zs,
	a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
	d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
	Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
	Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
};
function ec(e) {
	let t = BigInt(10), n = BigInt(20), r = BigInt(40), i = BigInt(80), a = Qs, o = e * e % a * e % a, s = qo(qo(o, Js, a) * o % a, qs, a) * e % a, c = qo(s, Xs, a) * s % a, l = qo(c, t, a) * c % a, u = qo(l, n, a) * l % a, d = qo(u, r, a) * u % a;
	return {
		pow_p_5_8: qo(qo(qo(qo(d, i, a) * d % a, i, a) * d % a, t, a) * c % a, Js, a) * e % a,
		b2: o
	};
}
function tc(e) {
	return e[0] &= 248, e[31] &= 127, e[31] |= 64, e;
}
var nc = /* @__PURE__ */ BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
function rc(e, t) {
	let n = Qs, r = G(t * t * t, n), i = ec(e * G(r * r * t, n)).pow_p_5_8, a = G(e * r * i, n), o = G(t * a * a, n), s = a, c = G(a * nc, n), l = o === e, u = o === G(-e, n), d = o === G(-e * nc, n);
	return l && (a = s), (u || d) && (a = c), ts(a, n) && (a = G(-a, n)), {
		isValid: l || u,
		value: a
	};
}
var ic = /* @__PURE__ */ cs($s.p, { isLE: !0 }), ac = /* @__PURE__ */ cs($s.n, { isLE: !0 }), oc = /* @__PURE__ */ Bs({
	...$s,
	Fp: ic,
	hash: mn,
	adjustScalarBytes: tc,
	uvRatio: rc
}), sc = /* @__PURE__ */ (() => {
	let e = ic.ORDER;
	return Gs({
		P: e,
		type: "x25519",
		powPminus2: (t) => {
			let { pow_p_5_8: n, b2: r } = ec(t);
			return G(qo(n, Ys, e) * r, e);
		},
		adjustScalarBytes: tc
	});
})(), cc = nc, lc = /* @__PURE__ */ BigInt("25063068953384623474111414158702152701244531502492656460079210482610430750235"), uc = /* @__PURE__ */ BigInt("54469307008909316920995813868745141605393597292927456921205312896311721017578"), dc = /* @__PURE__ */ BigInt("1159843021668779879193775521855586647937357759715417654439879720876111806838"), fc = /* @__PURE__ */ BigInt("40440834346308536858101042469323190826248399146238708352240133220865137265952"), pc = (e) => rc(qs, e), mc = /* @__PURE__ */ BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"), hc = (e) => oc.Point.Fp.create(Co(e) & mc);
function gc(e) {
	let { d: t } = $s, n = Qs, r = (e) => ic.create(e), i = r(cc * e * e), a = r((i + qs) * dc), o = BigInt(-1), s = r((o - t * i) * r(i + t)), { isValid: c, value: l } = rc(a, s), u = r(l * e);
	ts(u, n) || (u = r(-u)), c || (l = u), c || (o = i);
	let d = r(o * (i - qs) * fc - s), f = l * l, p = r((l + l) * s), m = r(d * lc), h = r(qs - f), g = r(qs + f);
	return new oc.Point(r(p * g), r(h * m), r(m * g), r(p * h));
}
function _c(e) {
	tt(e, 64);
	let t = gc(hc(e.subarray(0, 32))), n = gc(hc(e.subarray(32, 64)));
	return new vc(t.add(n));
}
var vc = class e extends Is {
	constructor(e) {
		super(e);
	}
	static fromAffine(t) {
		return new e(oc.Point.fromAffine(t));
	}
	assertSame(t) {
		if (!(t instanceof e)) throw Error("RistrettoPoint expected");
	}
	init(t) {
		return new e(t);
	}
	static hashToCurve(e) {
		return _c(W("ristrettoHash", e, 64));
	}
	static fromBytes(t) {
		tt(t, 32);
		let { a: n, d: r } = $s, i = Qs, a = (e) => ic.create(e), o = hc(t);
		if (!Eo(ic.toBytes(o), t) || ts(o, i)) throw Error("invalid ristretto255 encoding 1");
		let s = a(o * o), c = a(qs + n * s), l = a(qs - n * s), u = a(c * c), d = a(l * l), f = a(n * r * u - d), { isValid: p, value: m } = pc(a(f * d)), h = a(m * l), g = a(m * h * f), _ = a((o + o) * h);
		ts(_, i) && (_ = a(-_));
		let v = a(c * g), y = a(_ * v);
		if (!p || ts(y, i) || v === Ks) throw Error("invalid ristretto255 encoding 2");
		return new e(new oc.Point(_, v, qs, y));
	}
	static fromHex(t) {
		return e.fromBytes(W("ristrettoHex", t, 32));
	}
	static msm(t, n) {
		return Ds(e, oc.Point.Fn, t, n);
	}
	toBytes() {
		let { X: e, Y: t, Z: n, T: r } = this.ep, i = Qs, a = (e) => ic.create(e), o = a(a(n + t) * a(n - t)), s = a(e * t), { value: c } = pc(a(o * a(s * s))), l = a(c * o), u = a(c * s), d = a(l * u * r), f;
		if (ts(r * d, i)) {
			let n = a(t * cc), r = a(e * cc);
			e = n, t = r, f = a(l * uc);
		} else f = u;
		ts(e * d, i) && (t = a(-t));
		let p = a((n - t) * f);
		return ts(p, i) && (p = a(-p)), ic.toBytes(p);
	}
	equals(e) {
		this.assertSame(e);
		let { X: t, Y: n } = this.ep, { X: r, Y: i } = e.ep, a = (e) => ic.create(e), o = a(t * i) === a(n * r), s = a(n * i) === a(t * r);
		return o || s;
	}
	is0() {
		return this.equals(e.ZERO);
	}
};
vc.BASE = /* @__PURE__ */ new vc(oc.Point.BASE), vc.ZERO = /* @__PURE__ */ new vc(oc.Point.ZERO), vc.Fp = ic, vc.Fn = ac;
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/abstract/weierstrass.js
var yc = (e, t) => (e + (e >= 0 ? t : -t) / Ec) / t;
function bc(e, t, n) {
	let [[r, i], [a, o]] = t, s = yc(o * e, n), c = yc(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < wc, f = u < wc;
	d && (l = -l), f && (u = -u);
	let p = Mo(Math.ceil(jo(n) / 2)) + Tc;
	if (l < wc || l >= p || u < wc || u >= p) throw Error("splitScalar (endomorphism): failed, k=" + e);
	return {
		k1neg: d,
		k1: l,
		k2neg: f,
		k2: u
	};
}
function xc(e) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function Sc(e, t) {
	let n = {};
	for (let r of Object.keys(t)) n[r] = e[r] === void 0 ? t[r] : e[r];
	return vo(n.lowS, "lowS"), vo(n.prehash, "prehash"), n.format !== void 0 && xc(n.format), n;
}
var Cc = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = Cc;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = bo(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? bo(i.length / 2 | 128) : "";
			return bo(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = Cc, r = 0;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length < 2 || t[r++] !== e) throw new n("tlv.decode: wrong tlv");
			let i = t[r++], a = !!(i & 128), o = 0;
			if (!a) o = i;
			else {
				let e = i & 127;
				if (!e) throw new n("tlv.decode(long): indefinite length not supported");
				if (e > 4) throw new n("tlv.decode(long): byte length is too big");
				let a = t.subarray(r, r + e);
				if (a.length !== e) throw new n("tlv.decode: length bytes not complete");
				if (a[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
				for (let e of a) o = o << 8 | e;
				if (r += e, o < 128) throw new n("tlv.decode(long): not minimal encoding");
			}
			let s = t.subarray(r, r + o);
			if (s.length !== o) throw new n("tlv.decode: wrong value length");
			return {
				v: s,
				l: t.subarray(r + o)
			};
		}
	},
	_int: {
		encode(e) {
			let { Err: t } = Cc;
			if (e < wc) throw new t("integer: negative integers are not allowed");
			let n = bo(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = Cc;
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return So(e);
		}
	},
	toSig(e) {
		let { Err: t, _int: n, _tlv: r } = Cc, i = W("signature", e), { v: a, l: o } = r.decode(48, i);
		if (o.length) throw new t("invalid signature: left bytes after parsing");
		let { v: s, l: c } = r.decode(2, a), { v: l, l: u } = r.decode(2, c);
		if (u.length) throw new t("invalid signature: left bytes after parsing");
		return {
			r: n.decode(s),
			s: n.decode(l)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = Cc, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
}, wc = BigInt(0), Tc = BigInt(1), Ec = BigInt(2), Dc = BigInt(3), Oc = BigInt(4);
function kc(e, t) {
	let { BYTES: n } = e, r;
	if (typeof t == "bigint") r = t;
	else {
		let i = W("private key", t);
		try {
			r = e.fromBytes(i);
		} catch {
			throw Error(`invalid private key: expected ui8a of size ${n}, got ${typeof t}`);
		}
	}
	if (!e.isValidNot0(r)) throw Error("invalid private key: out of range [1..N-1]");
	return r;
}
function Ac(e, t = {}) {
	let n = ks("weierstrass", e, t), { Fp: r, Fn: i } = n, a = n.CURVE, { h: o, n: s } = a;
	Po(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		wrapPrivateKey: "boolean"
	});
	let { endo: c } = t;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let l = Mc(r, i);
	function u() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	function d(e, t, n) {
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return vo(n, "isCompressed"), n ? (u(), St(jc(!r.isOdd(a)), o)) : St(Uint8Array.of(4), o, r.toBytes(a));
	}
	function f(e) {
		yo(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = l, i = e.length, a = e[0], o = e.subarray(1);
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw Error("bad point: is not on curve, wrong x");
			let t = h(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw Error("bad point: is not on curve, sqrt error" + t);
			}
			u();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!g(t, n)) throw Error("bad point: is not on curve");
			return {
				x: t,
				y: n
			};
		}
		throw Error(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	}
	let p = t.toBytes || d, m = t.fromBytes || f;
	function h(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function g(e, t) {
		let n = r.sqr(t), i = h(e);
		return r.eql(n, i);
	}
	if (!g(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let _ = r.mul(r.pow(a.a, Dc), Oc), v = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(_, v))) throw Error("bad curve params: a or b");
	function y(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return t;
	}
	function b(e) {
		if (!(e instanceof T)) throw Error("ProjectivePoint expected");
	}
	function x(e) {
		if (!c || !c.basises) throw Error("no endo");
		return bc(e, c.basises, i.ORDER);
	}
	let S = Io((e, t) => {
		let { X: n, Y: i, Z: a } = e;
		if (r.eql(a, r.ONE)) return {
			x: n,
			y: i
		};
		let o = e.is0();
		t ??= o ? r.ONE : r.inv(a);
		let s = r.mul(n, t), c = r.mul(i, t), l = r.mul(a, t);
		if (o) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (!r.eql(l, r.ONE)) throw Error("invZ was invalid");
		return {
			x: s,
			y: c
		};
	}), C = Io((e) => {
		if (e.is0()) {
			if (t.allowInfinityPoint && !r.is0(e.Y)) return;
			throw Error("bad point: ZERO");
		}
		let { x: n, y: i } = e.toAffine();
		if (!r.isValid(n) || !r.isValid(i)) throw Error("bad point: x or y not field elements");
		if (!g(n, i)) throw Error("bad point: equation left != right");
		if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		return !0;
	});
	function w(e, t, n, i, a) {
		return n = new T(r.mul(n.X, e), n.Y, n.Z), t = ms(i, t), n = ms(a, n), t.add(n);
	}
	class T {
		constructor(e, t, n) {
			this.X = y("x", e), this.Y = y("y", t, !0), this.Z = y("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof T) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? T.ZERO : new T(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = T.fromAffine(m(yo(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return T.fromBytes(W("pointHex", e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 8, t = !0) {
			return D.createCache(this, e), t || this.multiply(Dc), this;
		}
		assertValidity() {
			C(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			b(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new T(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { a: e, b: t } = a, n = r.mul(t, Dc), { X: i, Y: o, Z: s } = this, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(i, i), f = r.mul(o, o), p = r.mul(s, s), m = r.mul(i, o);
			return m = r.add(m, m), u = r.mul(i, s), u = r.add(u, u), c = r.mul(e, u), l = r.mul(n, p), l = r.add(c, l), c = r.sub(f, l), l = r.add(f, l), l = r.mul(c, l), c = r.mul(m, c), u = r.mul(n, u), p = r.mul(e, p), m = r.sub(d, p), m = r.mul(e, m), m = r.add(m, u), u = r.add(d, d), d = r.add(u, d), d = r.add(d, p), d = r.mul(d, m), l = r.add(l, d), p = r.mul(o, s), p = r.add(p, p), d = r.mul(p, m), c = r.sub(c, d), u = r.mul(p, f), u = r.add(u, u), u = r.add(u, u), new T(c, l, u);
		}
		add(e) {
			b(e);
			let { X: t, Y: n, Z: i } = this, { X: o, Y: s, Z: c } = e, l = r.ZERO, u = r.ZERO, d = r.ZERO, f = a.a, p = r.mul(a.b, Dc), m = r.mul(t, o), h = r.mul(n, s), g = r.mul(i, c), _ = r.add(t, n), v = r.add(o, s);
			_ = r.mul(_, v), v = r.add(m, h), _ = r.sub(_, v), v = r.add(t, i);
			let y = r.add(o, c);
			return v = r.mul(v, y), y = r.add(m, g), v = r.sub(v, y), y = r.add(n, i), l = r.add(s, c), y = r.mul(y, l), l = r.add(h, g), y = r.sub(y, l), d = r.mul(f, v), l = r.mul(p, g), d = r.add(l, d), l = r.sub(h, d), d = r.add(h, d), u = r.mul(l, d), h = r.add(m, m), h = r.add(h, m), g = r.mul(f, g), v = r.mul(p, v), h = r.add(h, g), g = r.sub(m, g), g = r.mul(f, g), v = r.add(v, g), m = r.mul(h, v), u = r.add(u, m), m = r.mul(y, v), l = r.mul(_, l), l = r.sub(l, m), m = r.mul(_, h), d = r.mul(y, d), d = r.add(d, m), new T(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(T.ZERO);
		}
		multiply(e) {
			let { endo: n } = t;
			if (!i.isValidNot0(e)) throw Error("invalid scalar: out of range");
			let r, a, o = (e) => D.cached(this, e, (e) => hs(T, e));
			if (n) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = x(e), { p: l, f: u } = o(i), { p: d, f } = o(c);
				a = u.add(f), r = w(n.beta, l, d, t, s);
			} else {
				let { p: t, f: n } = o(e);
				r = t, a = n;
			}
			return hs(T, [r, a])[0];
		}
		multiplyUnsafe(e) {
			let { endo: n } = t, r = this;
			if (!i.isValid(e)) throw Error("invalid scalar: out of range");
			if (e === wc || r.is0()) return T.ZERO;
			if (e === Tc) return r;
			if (D.hasCache(this)) return this.multiply(e);
			if (n) {
				let { k1neg: t, k1: i, k2neg: a, k2: o } = x(e), { p1: s, p2: c } = Es(T, r, i, o);
				return w(n.beta, s, c, t, a);
			}
			return D.unsafe(r, e);
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = this.multiplyUnsafe(t).add(e.multiplyUnsafe(n));
			return r.is0() ? void 0 : r;
		}
		toAffine(e) {
			return S(this, e);
		}
		isTorsionFree() {
			let { isTorsionFree: e } = t;
			return o === Tc ? !0 : e ? e(T, this) : D.unsafe(this, s).is0();
		}
		clearCofactor() {
			let { clearCofactor: e } = t;
			return o === Tc ? this : e ? e(T, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(o).is0();
		}
		toBytes(e = !0) {
			return vo(e, "isCompressed"), this.assertValidity(), p(T, this, e);
		}
		toHex(e = !0) {
			return gt(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
		get px() {
			return this.X;
		}
		get py() {
			return this.X;
		}
		get pz() {
			return this.Z;
		}
		toRawBytes(e = !0) {
			return this.toBytes(e);
		}
		_setWindowSize(e) {
			this.precompute(e);
		}
		static normalizeZ(e) {
			return hs(T, e);
		}
		static msm(e, t) {
			return Ds(T, i, e, t);
		}
		static fromPrivateKey(e) {
			return T.BASE.multiply(kc(i, e));
		}
	}
	T.BASE = new T(a.Gx, a.Gy, r.ONE), T.ZERO = new T(r.ZERO, r.ONE, r.ZERO), T.Fp = r, T.Fn = i;
	let E = i.BITS, D = new Ts(T, t.endo ? Math.ceil(E / 2) : E);
	return T.BASE.precompute(8), T;
}
function jc(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function Mc(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
function Nc(e, t = {}) {
	let { Fn: n } = e, r = t.randomBytes || Et, i = Object.assign(Mc(e.Fp, n), { seed: us(n.ORDER) });
	function a(e) {
		try {
			return !!kc(n, e);
		} catch {
			return !1;
		}
	}
	function o(t, n) {
		let { publicKey: r, publicKeyUncompressed: a } = i;
		try {
			let i = t.length;
			return n === !0 && i !== r || n === !1 && i !== a ? !1 : !!e.fromBytes(t);
		} catch {
			return !1;
		}
	}
	function s(e = r(i.seed)) {
		return ds(yo(e, i.seed, "seed"), n.ORDER);
	}
	function c(t, r = !0) {
		return e.BASE.multiply(kc(n, t)).toBytes(r);
	}
	function l(e) {
		let t = s(e);
		return {
			secretKey: t,
			publicKey: c(t)
		};
	}
	function u(t) {
		if (typeof t == "bigint") return !1;
		if (t instanceof e) return !0;
		let { secretKey: r, publicKey: a, publicKeyUncompressed: o } = i;
		if (n.allowedLengths || r === a) return;
		let s = W("key", t).length;
		return s === a || s === o;
	}
	function d(t, r, i = !0) {
		if (u(t) === !0) throw Error("first arg must be private key");
		if (u(r) === !1) throw Error("second arg must be public key");
		let a = kc(n, t);
		return e.fromHex(r).multiply(a).toBytes(i);
	}
	return Object.freeze({
		getPublicKey: c,
		getSharedSecret: d,
		keygen: l,
		Point: e,
		utils: {
			isValidSecretKey: a,
			isValidPublicKey: o,
			randomSecretKey: s,
			isValidPrivateKey: a,
			randomPrivateKey: s,
			normPrivateKeyToScalar: (e) => kc(n, e),
			precompute(t = 8, n = e.BASE) {
				return n.precompute(t, !1);
			}
		},
		lengths: i
	});
}
function Pc(e, t, n = {}) {
	nt(t), Po(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	});
	let r = n.randomBytes || Et, i = n.hmac || ((e, ...n) => ei(t, e, St(...n))), { Fp: a, Fn: o } = e, { ORDER: s, BITS: c } = o, { keygen: l, getPublicKey: u, getSharedSecret: d, utils: f, lengths: p } = Nc(e, n), m = {
		prehash: !1,
		lowS: typeof n.lowS == "boolean" && n.lowS,
		format: void 0,
		extraEntropy: !1
	}, h = "compact";
	function g(e) {
		return e > s >> Tc;
	}
	function _(e, t) {
		if (!o.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function v(e, t) {
		xc(t);
		let n = p.signature;
		return yo(e, t === "compact" ? n : t === "recovered" ? n + 1 : void 0, `${t} signature`);
	}
	class y {
		constructor(e, t, n) {
			this.r = _("r", e), this.s = _("s", t), n != null && (this.recovery = n), Object.freeze(this);
		}
		static fromBytes(e, t = h) {
			v(e, t);
			let n;
			if (t === "der") {
				let { r: t, s: n } = Cc.toSig(yo(e));
				return new y(t, n);
			}
			t === "recovered" && (n = e[0], t = "compact", e = e.subarray(1));
			let r = o.BYTES, i = e.subarray(0, r), a = e.subarray(r, r * 2);
			return new y(o.fromBytes(i), o.fromBytes(a), n);
		}
		static fromHex(e, t) {
			return this.fromBytes(yt(e), t);
		}
		addRecoveryBit(e) {
			return new y(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let n = a.ORDER, { r, s: i, recovery: c } = this;
			if (c == null || ![
				0,
				1,
				2,
				3
			].includes(c)) throw Error("recovery id invalid");
			if (s * Ec < n && c > 1) throw Error("recovery id is ambiguous for h>1 curve");
			let l = c === 2 || c === 3 ? r + s : r;
			if (!a.isValid(l)) throw Error("recovery id 2 or 3 invalid");
			let u = a.toBytes(l), d = e.fromBytes(St(jc(!(c & 1)), u)), f = o.inv(l), p = x(W("msgHash", t)), m = o.create(-p * f), h = o.create(i * f), g = e.BASE.multiplyUnsafe(m).add(d.multiplyUnsafe(h));
			if (g.is0()) throw Error("point at infinify");
			return g.assertValidity(), g;
		}
		hasHighS() {
			return g(this.s);
		}
		toBytes(e = h) {
			if (xc(e), e === "der") return yt(Cc.hexFromSig(this));
			let t = o.toBytes(this.r), n = o.toBytes(this.s);
			if (e === "recovered") {
				if (this.recovery == null) throw Error("recovery bit must be present");
				return St(Uint8Array.of(this.recovery), t, n);
			}
			return St(t, n);
		}
		toHex(e) {
			return gt(this.toBytes(e));
		}
		assertValidity() {}
		static fromCompact(e) {
			return y.fromBytes(W("sig", e), "compact");
		}
		static fromDER(e) {
			return y.fromBytes(W("sig", e), "der");
		}
		normalizeS() {
			return this.hasHighS() ? new y(this.r, o.neg(this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return this.toBytes("der");
		}
		toDERHex() {
			return gt(this.toBytes("der"));
		}
		toCompactRawBytes() {
			return this.toBytes("compact");
		}
		toCompactHex() {
			return gt(this.toBytes("compact"));
		}
	}
	let b = n.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = So(e), n = e.length * 8 - c;
		return n > 0 ? t >> BigInt(n) : t;
	}, x = n.bits2int_modN || function(e) {
		return o.create(b(e));
	}, S = Mo(c);
	function C(e) {
		return Ao("num < 2^" + c, e, wc, S), o.toBytes(e);
	}
	function w(e, n) {
		return yo(e, void 0, "message"), n ? yo(t(e), void 0, "prehashed message") : e;
	}
	function T(t, n, i) {
		if (["recovered", "canonical"].some((e) => e in i)) throw Error("sign() legacy options not supported");
		let { lowS: a, prehash: s, extraEntropy: c } = Sc(i, m);
		t = w(t, s);
		let l = x(t), u = kc(o, n), d = [C(u), C(l)];
		if (c != null && c !== !1) {
			let e = c === !0 ? r(p.secretKey) : c;
			d.push(W("extraEntropy", e));
		}
		let f = St(...d), h = l;
		function _(t) {
			let n = b(t);
			if (!o.isValidNot0(n)) return;
			let r = o.inv(n), i = e.BASE.multiply(n).toAffine(), s = o.create(i.x);
			if (s === wc) return;
			let c = o.create(r * o.create(h + s * u));
			if (c === wc) return;
			let l = (i.x === s ? 0 : 2) | Number(i.y & Tc), d = c;
			return a && g(c) && (d = o.neg(c), l ^= 1), new y(s, d, l);
		}
		return {
			seed: f,
			k2sig: _
		};
	}
	function E(e, n, r = {}) {
		e = W("message", e);
		let { seed: a, k2sig: s } = T(e, n, r);
		return No(t.outputLen, o.BYTES, i)(a, s);
	}
	function D(e) {
		let t, n = typeof e == "string" || $e(e), r = !n && typeof e == "object" && !!e && typeof e.r == "bigint" && typeof e.s == "bigint";
		if (!n && !r) throw Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		if (r) t = new y(e.r, e.s);
		else if (n) {
			try {
				t = y.fromBytes(W("sig", e), "der");
			} catch (e) {
				if (!(e instanceof Cc.Err)) throw e;
			}
			if (!t) try {
				t = y.fromBytes(W("sig", e), "compact");
			} catch {
				return !1;
			}
		}
		return t || !1;
	}
	function O(t, n, r, i = {}) {
		let { lowS: a, prehash: s, format: c } = Sc(i, m);
		if (r = W("publicKey", r), n = w(W("message", n), s), "strict" in i) throw Error("options.strict was renamed to lowS");
		let l = c === void 0 ? D(t) : y.fromBytes(W("sig", t), c);
		if (l === !1) return !1;
		try {
			let t = e.fromBytes(r);
			if (a && l.hasHighS()) return !1;
			let { r: i, s } = l, c = x(n), u = o.inv(s), d = o.create(c * u), f = o.create(i * u), p = e.BASE.multiplyUnsafe(d).add(t.multiplyUnsafe(f));
			return !p.is0() && o.create(p.x) === i;
		} catch {
			return !1;
		}
	}
	function k(e, t, n = {}) {
		let { prehash: r } = Sc(n, m);
		return t = w(t, r), y.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
	}
	return Object.freeze({
		keygen: l,
		getPublicKey: u,
		getSharedSecret: d,
		utils: f,
		lengths: p,
		Point: e,
		sign: E,
		verify: O,
		recoverPublicKey: k,
		Signature: y,
		hash: t
	});
}
function Fc(e) {
	let t = {
		a: e.a,
		b: e.b,
		p: e.Fp.ORDER,
		n: e.n,
		h: e.h,
		Gx: e.Gx,
		Gy: e.Gy
	}, n = e.Fp, r = e.allowedPrivateKeyLengths ? Array.from(new Set(e.allowedPrivateKeyLengths.map((e) => Math.ceil(e / 2)))) : void 0;
	return {
		CURVE: t,
		curveOpts: {
			Fp: n,
			Fn: cs(t.n, {
				BITS: e.nBitLength,
				allowedLengths: r,
				modFromBytes: e.wrapPrivateKey
			}),
			allowInfinityPoint: e.allowInfinityPoint,
			endo: e.endo,
			isTorsionFree: e.isTorsionFree,
			clearCofactor: e.clearCofactor,
			fromBytes: e.fromBytes,
			toBytes: e.toBytes
		}
	};
}
function Ic(e) {
	let { CURVE: t, curveOpts: n } = Fc(e), r = {
		hmac: e.hmac,
		randomBytes: e.randomBytes,
		lowS: e.lowS,
		bits2int: e.bits2int,
		bits2int_modN: e.bits2int_modN
	};
	return {
		CURVE: t,
		curveOpts: n,
		hash: e.hash,
		ecdsaOpts: r
	};
}
function Lc(e, t) {
	let n = t.Point;
	return Object.assign({}, t, {
		ProjectivePoint: n,
		CURVE: Object.assign({}, e, ss(n.Fn.ORDER, n.Fn.BITS))
	});
}
function Rc(e) {
	let { CURVE: t, curveOpts: n, hash: r, ecdsaOpts: i } = Ic(e);
	return Lc(e, Pc(Ac(t, n), r, i));
}
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/_shortw_utils.js
function zc(e, t) {
	let n = (t) => Rc({
		...e,
		hash: t
	});
	return {
		...n(t),
		create: n
	};
}
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/nist.js
var Bc = {
	p: BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff"),
	n: BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"),
	h: BigInt(1),
	a: BigInt("0xffffffff00000001000000000000000000000000fffffffffffffffffffffffc"),
	b: BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),
	Gx: BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),
	Gy: BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5")
}, Vc = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff"),
	n: BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973"),
	h: BigInt(1),
	a: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000fffffffc"),
	b: BigInt("0xb3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef"),
	Gx: BigInt("0xaa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7"),
	Gy: BigInt("0x3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f")
}, Hc = {
	p: BigInt("0x1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
	n: BigInt("0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409"),
	h: BigInt(1),
	a: BigInt("0x1fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc"),
	b: BigInt("0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00"),
	Gx: BigInt("0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66"),
	Gy: BigInt("0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650")
}, Uc = cs(Bc.p), Wc = cs(Vc.p), Gc = cs(Hc.p), Kc = zc({
	...Bc,
	Fp: Uc,
	lowS: !1
}, pn);
zc({
	...Vc,
	Fp: Wc,
	lowS: !1
}, hn), zc({
	...Hc,
	Fp: Gc,
	lowS: !1,
	allowedPrivateKeyLengths: [
		130,
		131,
		132
	]
}, mn);
// node_modules/@walletconnect/utils/node_modules/@noble/curves/esm/p256.js
var qc = Kc, Jc = R(), Yc = ":";
function Xc(e) {
	let [t, n] = e.split(Yc);
	return {
		namespace: t,
		reference: n
	};
}
function Zc(e, t = []) {
	let n = [];
	return Object.keys(e).forEach((r) => {
		if (t.length && !t.includes(r)) return;
		let i = e[r];
		n.push(...i.accounts);
	}), n;
}
function Qc(e, t) {
	return e.includes(":") ? [e] : t.chains || [];
}
var $c = {
	INVALID_METHOD: {
		message: "Invalid method.",
		code: 1001
	},
	INVALID_EVENT: {
		message: "Invalid event.",
		code: 1002
	},
	INVALID_UPDATE_REQUEST: {
		message: "Invalid update request.",
		code: 1003
	},
	INVALID_EXTEND_REQUEST: {
		message: "Invalid extend request.",
		code: 1004
	},
	INVALID_SESSION_SETTLE_REQUEST: {
		message: "Invalid session settle request.",
		code: 1005
	},
	UNAUTHORIZED_METHOD: {
		message: "Unauthorized method.",
		code: 3001
	},
	UNAUTHORIZED_EVENT: {
		message: "Unauthorized event.",
		code: 3002
	},
	UNAUTHORIZED_UPDATE_REQUEST: {
		message: "Unauthorized update request.",
		code: 3003
	},
	UNAUTHORIZED_EXTEND_REQUEST: {
		message: "Unauthorized extend request.",
		code: 3004
	},
	USER_REJECTED: {
		message: "User rejected.",
		code: 5e3
	},
	USER_REJECTED_CHAINS: {
		message: "User rejected chains.",
		code: 5001
	},
	USER_REJECTED_METHODS: {
		message: "User rejected methods.",
		code: 5002
	},
	USER_REJECTED_EVENTS: {
		message: "User rejected events.",
		code: 5003
	},
	UNSUPPORTED_CHAINS: {
		message: "Unsupported chains.",
		code: 5100
	},
	UNSUPPORTED_METHODS: {
		message: "Unsupported methods.",
		code: 5101
	},
	UNSUPPORTED_EVENTS: {
		message: "Unsupported events.",
		code: 5102
	},
	UNSUPPORTED_ACCOUNTS: {
		message: "Unsupported accounts.",
		code: 5103
	},
	UNSUPPORTED_NAMESPACE_KEY: {
		message: "Unsupported namespace key.",
		code: 5104
	},
	USER_DISCONNECTED: {
		message: "User disconnected.",
		code: 6e3
	},
	SESSION_SETTLEMENT_FAILED: {
		message: "Session settlement failed.",
		code: 7e3
	},
	WC_METHOD_UNSUPPORTED: {
		message: "Unsupported wc_ method.",
		code: 10001
	}
}, el = {
	NOT_INITIALIZED: {
		message: "Not initialized.",
		code: 1
	},
	NO_MATCHING_KEY: {
		message: "No matching key.",
		code: 2
	},
	RESTORE_WILL_OVERRIDE: {
		message: "Restore will override.",
		code: 3
	},
	RESUBSCRIBED: {
		message: "Resubscribed.",
		code: 4
	},
	MISSING_OR_INVALID: {
		message: "Missing or invalid.",
		code: 5
	},
	EXPIRED: {
		message: "Expired.",
		code: 6
	},
	UNKNOWN_TYPE: {
		message: "Unknown type.",
		code: 7
	},
	MISMATCHED_TOPIC: {
		message: "Mismatched topic.",
		code: 8
	},
	NON_CONFORMING_NAMESPACES: {
		message: "Non conforming namespaces.",
		code: 9
	}
};
function K(e, t) {
	let { message: n, code: r } = el[e];
	return {
		message: t ? `${n} ${t}` : n,
		code: r
	};
}
function q(e, t) {
	let { message: n, code: r } = $c[e];
	return {
		message: t ? `${n} ${t}` : n,
		code: r
	};
}
var tl = {
	reactNative: "react-native",
	node: "node",
	browser: "browser",
	unknown: "unknown"
};
function nl() {
	return typeof _ < "u" && typeof _.versions < "u" && typeof _.versions.node < "u";
}
function rl() {
	return !(0, De.getDocument)() && !!(0, De.getNavigator)() && navigator.product === "ReactNative";
}
function il() {
	return rl() && typeof g < "u" && typeof g?.Platform < "u" && g?.Platform.OS === "android";
}
function al() {
	return rl() && typeof g < "u" && typeof g?.Platform < "u" && g?.Platform.OS === "ios";
}
function ol() {
	return !nl() && !!(0, De.getNavigator)() && !!(0, De.getDocument)();
}
function sl() {
	return rl() ? tl.reactNative : nl() ? tl.node : ol() ? tl.browser : tl.unknown;
}
function cl() {
	try {
		return rl() && typeof g < "u" && typeof g?.Application < "u" ? g.Application?.applicationId : void 0;
	} catch {
		return;
	}
}
function ll(e, t) {
	let n = new URLSearchParams(e);
	return Object.entries(t).sort(([e], [t]) => e.localeCompare(t)).forEach(([e, t]) => {
		t != null && n.set(e, String(t));
	}), n.toString();
}
function ul(e) {
	let t = dl();
	try {
		return e?.url && t.url && new URL(e.url).host !== new URL(t.url).host && (console.warn(`The configured WalletConnect 'metadata.url':${e.url} differs from the actual page url:${t.url}. This is probably unintended and can lead to issues.`), e.url = t.url), e?.icons?.length && e.icons.length > 0 && (e.icons = e.icons.filter((e) => e !== "")), {
			...t,
			...e,
			url: e?.url || t.url,
			name: e?.name || t.name,
			description: e?.description || t.description,
			icons: e?.icons?.length && e.icons.length > 0 ? e.icons : t.icons
		};
	} catch (n) {
		return console.warn("Error populating app metadata", n), e || t;
	}
}
function dl() {
	return (0, Oe.getWindowMetadata)() || {
		name: "",
		description: "",
		url: "",
		icons: [""]
	};
}
function fl() {
	if (sl() === tl.reactNative && typeof g < "u" && typeof g?.Platform < "u") {
		let { OS: e, Version: t } = g.Platform;
		return [e, t].join("-");
	}
	let e = te();
	if (e === null) return "unknown";
	let t = e.os ? e.os.replace(" ", "").toLowerCase() : "unknown";
	return e.type === "browser" ? [
		t,
		e.name,
		e.version
	].join("-") : [t, e.version].join("-");
}
function pl() {
	let e = sl();
	return e === tl.browser ? [e, (0, De.getLocation)()?.host || "unknown"].join(":") : e;
}
function ml(e, t, n) {
	let r = fl(), i = pl();
	return [
		[e, t].join("-"),
		["js", n].join("-"),
		r,
		i
	].join("/");
}
function hl({ protocol: e, version: t, relayUrl: n, sdkVersion: r, auth: i, projectId: a, useOnCloseEvent: o, bundleId: s, packageName: c }) {
	let l = n.split("?"), u = {
		auth: i,
		ua: ml(e, t, r),
		projectId: a,
		useOnCloseEvent: o || void 0,
		packageName: c || void 0,
		bundleId: s || void 0
	}, d = ll(l[1] || "", u);
	return l[0] + "?" + d;
}
function gl(e, t) {
	return e.filter((e) => t.includes(e)).length === e.length;
}
function _l(e) {
	return Object.fromEntries(e.entries());
}
function vl(e) {
	return new Map(Object.entries(e));
}
function yl(e = z.FIVE_MINUTES, t) {
	let n = (0, z.toMiliseconds)(e || z.FIVE_MINUTES), r, i, a, o;
	return {
		resolve: (e) => {
			a && r && (clearTimeout(a), r(e), o = Promise.resolve(e));
		},
		reject: (e) => {
			a && i && (clearTimeout(a), i(e));
		},
		done: () => new Promise((e, s) => {
			if (o) return e(o);
			a = setTimeout(() => {
				let e = K("EXPIRED"), n = Error(t || e.message);
				n.code = e.code, s(n);
			}, n), r = e, i = s;
		})
	};
}
function bl(e, t, n) {
	return new Promise(async (r, i) => {
		let a = setTimeout(() => i(Error(n)), t);
		try {
			r(await e);
		} catch (e) {
			i(e);
		}
		clearTimeout(a);
	});
}
function xl(e, t) {
	if (typeof t == "string" && t.startsWith(`${e}:`)) return t;
	if (e.toLowerCase() === "topic") {
		if (typeof t != "string") throw Error("Value must be \"string\" for expirer target type: topic");
		return `topic:${t}`;
	}
	if (e.toLowerCase() === "id") {
		if (typeof t != "number") throw Error("Value must be \"number\" for expirer target type: id");
		return `id:${t}`;
	}
	throw Error(`Unknown expirer target type: ${e}`);
}
function Sl(e) {
	return xl("topic", e);
}
function Cl(e) {
	return xl("id", e);
}
function wl(e) {
	let [t, n] = e.split(":"), r = {
		id: void 0,
		topic: void 0
	};
	if (t === "topic" && typeof n == "string") r.topic = n;
	else if (t === "id" && Number.isInteger(Number(n))) r.id = Number(n);
	else throw Error(`Invalid target, expected id:number or topic:string, got ${t}:${n}`);
	return r;
}
function J(e, t) {
	return (0, z.fromMiliseconds)((t || Date.now()) + (0, z.toMiliseconds)(e));
}
function Tl(e) {
	return Date.now() >= (0, z.toMiliseconds)(e);
}
function Y(e, t) {
	return `${e}${t ? `:${t}` : ""}`;
}
function El(e = [], t = []) {
	return [.../* @__PURE__ */ new Set([...e, ...t])];
}
async function Dl({ id: e, topic: t, wcDeepLink: n }) {
	try {
		if (!n) return;
		let r = (typeof n == "string" ? JSON.parse(n) : n)?.href;
		if (typeof r != "string") return;
		let i = Ol(r, e, t), a = sl();
		if (a === tl.browser) {
			if (!(0, De.getDocument)()?.hasFocus()) {
				console.warn("Document does not have focus, skipping deeplink.");
				return;
			}
			kl(i);
		} else a === tl.reactNative && typeof g?.Linking < "u" && await g.Linking.openURL(i);
	} catch (e) {
		console.error(e);
	}
}
function Ol(e, t, n) {
	let r = `requestId=${t}&sessionTopic=${n}`;
	e.endsWith("/") && (e = e.slice(0, -1));
	let i = `${e}`;
	if (e.startsWith("https://t.me")) {
		let t = e.includes("?") ? "&startapp=" : "?startapp=";
		i = `${i}${t}${Il(r, !0)}`;
	} else i = `${i}/wc?${r}`;
	return i;
}
function kl(e) {
	let t = "_self";
	Fl() ? t = "_top" : (Pl() || e.startsWith("https://") || e.startsWith("http://")) && (t = "_blank"), window.open(e, t, "noreferrer noopener");
}
async function Al(e, t) {
	let n = "";
	try {
		if (ol() && (n = localStorage.getItem(t), n)) return n;
		n = await e.getItem(t);
	} catch (e) {
		console.error(e);
	}
	return n;
}
function jl(e, t) {
	if (!e.includes(t)) return null;
	let n = e.split(/([&,?,=])/);
	return n[n.indexOf(t) + 2];
}
function Ml() {
	return typeof crypto < "u" && crypto?.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/gu, (e) => {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
function Nl() {
	return typeof _ < "u" && _.env.IS_VITEST === "true";
}
function Pl() {
	return typeof window < "u" && (!!window.TelegramWebviewProxy || !!window.Telegram || !!window.TelegramWebviewProxyProto);
}
function Fl() {
	try {
		return window.self !== window.top;
	} catch {
		return !1;
	}
}
function Il(e, t = !1) {
	let n = new TextEncoder().encode(e), r = Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = String.fromCharCode(n[e]);
	let i = btoa(r.join(""));
	return t ? i.replace(/[=]/g, "") : i;
}
function Ll(e) {
	let t = e + "=".repeat((4 - e.length % 4) % 4), n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return new TextDecoder().decode(r);
}
function Rl(e) {
	return new Promise((t) => setTimeout(t, e));
}
var zl = class {
	constructor({ limit: e }) {
		this.limit = e, this.set = /* @__PURE__ */ new Set();
	}
	add(e) {
		if (!this.set.has(e)) {
			if (this.set.size >= this.limit) {
				let e = this.set.values().next().value;
				e && this.set.delete(e);
			}
			this.set.add(e);
		}
	}
	has(e) {
		return this.set.has(e);
	}
}, Bl = "https://rpc.walletconnect.org/v1";
function Vl(e) {
	let t = e + "=".repeat((4 - e.length % 4) % 4), n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
var Hl = /^0x[0-9a-fA-F]{64}$/;
function Ul(e) {
	return Hl.test(e);
}
function Wl(e) {
	let t = new TextEncoder().encode(e), n = new TextEncoder().encode(`Ethereum Signed Message:
${t.length}`);
	return "0x" + D(Ut(ee([n, t])), "base16");
}
async function Gl(e, t, n, r, i, a) {
	switch (n.t) {
		case "eip191": return await Kl(e, t, n.s);
		case "eip1271": return await ql(e, t, n.s, r, i, a);
		default: throw Error(`verifySignature failed: Attempted to verify CacaoSignature with unknown type: ${n.t}`);
	}
}
function Kl(e, t, n) {
	let r = sa(n);
	return ya({
		payload: Wl(t),
		signature: r
	}).toLowerCase() === e.toLowerCase();
}
async function ql(e, t, n, r, i, a) {
	let o = Xc(r);
	if (!o.namespace || !o.reference) throw Error(`isValidEip1271Signature failed: chainId must be in CAIP-2 format, received: ${r}`);
	try {
		let o = n.substring(2), s = (o.length / 2).toString(16).padStart(64, "0"), c = "0x1626ba7e" + (Ul(t) ? t : Wl(t)).substring(2) + "0000000000000000000000000000000000000000000000000000000000000040" + s + o, { result: l } = await (await fetch(`${a || Bl}/?chainId=${r}&projectId=${i}`, {
			headers: { "Content-Type": "application/json" },
			method: "POST",
			body: JSON.stringify({
				id: Jl(),
				jsonrpc: "2.0",
				method: "eth_call",
				params: [{
					to: e,
					data: c
				}, "latest"]
			})
		})).json();
		return l ? l.slice(0, 10).toLowerCase() === "0x1626ba7e" : !1;
	} catch (e) {
		return console.error("isValidEip1271Signature: ", e), !1;
	}
}
function Jl() {
	return Date.now() + Math.floor(Math.random() * 1e3);
}
function Yl(e) {
	let t = Vl(e), n = t[0];
	if (n === 0) throw Error("No signatures found");
	let r = 1 + n * 64;
	if (t.length < r) throw Error("Transaction data too short for claimed signature count");
	if (t.length < 100) throw Error("Transaction too short");
	let i = t.slice(1, 65);
	return ie.encode(i);
}
function Xl(e) {
	let t = Vl(e), n = new TextEncoder().encode("TransactionData::"), r = new Uint8Array(n.length + t.length);
	r.set(n), r.set(t, n.length);
	let i = va(r, { dkLen: 32 });
	return ie.encode(i);
}
function Zl(e) {
	let t = new Uint8Array(pn(Ql(e)));
	return ie.encode(t);
}
function Ql(e) {
	if (e instanceof Uint8Array) return e;
	if (Array.isArray(e)) return new Uint8Array(e);
	if (typeof e == "object" && e?.data) return new Uint8Array(Object.values(e.data));
	if (typeof e == "object" && e) return new Uint8Array(Object.values(e));
	throw Error("getNearUint8ArrayFromBytes: Unexpected result type from bytes array");
}
function $l(e) {
	let t = Vl(e), n = re(t).txn;
	if (!n) throw Error("Invalid signed transaction: missing 'txn' field");
	let r = C(n), i = new TextEncoder().encode("TX"), a = gn(ee([i, new Uint8Array(r)]));
	return ae.encode(a).replace(/=+$/, "");
}
function eu(e) {
	let t = [], n = BigInt(e);
	for (; n >= 128n;) t.push(Number(n & 127n | 128n)), n >>= 7n;
	return t.push(Number(n)), new Uint8Array(t);
}
function tu(e) {
	let t = Vl(e.signed.bodyBytes), n = Vl(e.signed.authInfoBytes), r = Vl(e.signature.signature), i = [];
	i.push(new Uint8Array([10])), i.push(eu(t.length)), i.push(t), i.push(new Uint8Array([18])), i.push(eu(n.length)), i.push(n), i.push(new Uint8Array([26])), i.push(eu(r.length)), i.push(r);
	let a = pn(ee(i));
	return D(a, "base16").toUpperCase();
}
var nu = {
	pubnet: "Public Global Stellar Network ; September 2015",
	testnet: "Test SDF Network ; September 2015"
}, ru = 0, iu = 2, au = 5, ou = 72, su = 64, cu = 20;
function lu(e, t) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(t, !1);
}
function uu(e) {
	for (let t = cu; t >= 0; t--) {
		let n = e.length - 4 - ou * t;
		if (n < 4 || lu(e, n) !== t) continue;
		let r = !0;
		for (let i = 0; i < t; i++) if (lu(e, n + 4 + ou * i + 4) !== su) {
			r = !1;
			break;
		}
		if (r) return n;
	}
	throw Error("getStellarTransactionHash: could not locate envelope signature array");
}
function du(e, t) {
	let n = Vl(e);
	if (n.length < 8) throw Error("getStellarTransactionHash: envelope too short");
	let r = lu(n, 0), i, a;
	switch (r) {
		case ru:
			i = iu, a = 0;
			break;
		case iu:
			i = iu, a = 4;
			break;
		case au:
			i = au, a = 4;
			break;
		default: throw Error(`getStellarTransactionHash: unsupported envelope type: ${r}`);
	}
	let o = uu(n), s = t?.split(":").pop() ?? "pubnet", c = nu[s];
	if (!c) throw Error(`getStellarTransactionHash: unknown Stellar network: ${s}`);
	let l = pn(new TextEncoder().encode(c)), u = new Uint8Array([
		0,
		0,
		0,
		i
	]), d = ee([
		l,
		u,
		n.slice(a, o)
	]);
	return D(pn(d), "base16");
}
function fu(e) {
	let t = [];
	try {
		if (typeof e == "string") return t.push(e), t;
		if (typeof e != "object") return t;
		e?.id && t.push(e.id);
		let n = e?.capabilities?.caip345?.transactionHashes;
		n && t.push(...n);
	} catch (e) {
		console.warn("getWalletSendCallsHashes failed: ", e);
	}
	return t;
}
var pu = "did:pkh:", mu = {
	eip155: "Ethereum",
	solana: "Solana",
	bip122: "Bitcoin"
}, hu = (e) => e ? mu[e] || e : "", gu = (e) => e?.split(":"), _u = (e) => {
	let t = e && gu(e);
	if (t) return e.includes(pu) ? t[3] : t[1];
}, vu = (e) => {
	let t = e && gu(e);
	if (t) return e.includes(pu) ? t[2] : t[0];
}, yu = (e) => {
	let t = e && gu(e);
	if (t) return t[2] + ":" + t[3];
}, bu = (e) => {
	let t = e && gu(e);
	if (t) return t.pop();
};
async function xu(e) {
	let { cacao: t, projectId: n } = e, { s: r, p: i } = t, a;
	try {
		a = Cu(i, i.iss);
	} catch {
		return !1;
	}
	let o = bu(i.iss);
	try {
		return await Gl(o, a, r, yu(i.iss), n);
	} catch {
		return !1;
	}
}
function Su(e) {
	let { cacao: t, request: n } = e, { p: r } = t;
	if (r.domain !== n.domain) return {
		valid: !1,
		reason: `domain mismatch: requested ${n.domain}, got ${r.domain}`
	};
	if (r.nonce !== n.nonce) return {
		valid: !1,
		reason: `nonce mismatch: requested ${n.nonce}, got ${r.nonce}`
	};
	let i = n.aud || n.uri, a = r.aud || r.uri;
	if (i && a !== i) return {
		valid: !1,
		reason: `aud mismatch: requested ${i}, got ${a}`
	};
	if (n.chains?.length) {
		let e = yu(r.iss);
		if (!e || !n.chains.includes(e)) return {
			valid: !1,
			reason: `cacao issued for chain ${e} which was not requested`
		};
	}
	let o = Date.now();
	if (r.exp) {
		let e = new Date(r.exp).getTime();
		if (isNaN(e)) return {
			valid: !1,
			reason: `malformed exp: ${r.exp}`
		};
		if (e < o) return {
			valid: !1,
			reason: "cacao has expired"
		};
	}
	if (r.nbf) {
		let e = new Date(r.nbf).getTime();
		if (isNaN(e)) return {
			valid: !1,
			reason: `malformed nbf: ${r.nbf}`
		};
		if (e > o) return {
			valid: !1,
			reason: "cacao is not yet valid"
		};
	}
	return { valid: !0 };
}
var Cu = (e, t) => {
	let n = vu(t);
	if (!n) throw Error("Invalid issuer: " + t);
	let r = `${e.domain} wants you to sign in with your ${hu(n)} account:`, i = bu(t);
	if (!e.aud && !e.uri) throw Error("Either `aud` or `uri` is required to construct the message");
	let a = e.statement || void 0, o = `URI: ${e.aud || e.uri}`, s = `Version: ${e.version}`, c = `Chain ID: ${_u(t)}`, l = `Nonce: ${e.nonce}`, u = `Issued At: ${e.iat}`, d = e.exp ? `Expiration Time: ${e.exp}` : void 0, f = e.nbf ? `Not Before: ${e.nbf}` : void 0, p = e.requestId ? `Request ID: ${e.requestId}` : void 0, m = e.resources ? `Resources:${e.resources.map((e) => `
- ${e}`).join("")}` : void 0, h = Ru(e.resources);
	if (h) {
		let e = Au(h);
		a = Fu(a, e);
	}
	if (a && /\r|\n/.test(a)) throw Error("Statement must not contain line breaks (`\\r` or `\\n`)");
	return [
		r,
		i,
		"",
		a,
		"",
		o,
		s,
		c,
		l,
		u,
		d,
		f,
		p,
		m
	].filter((e) => e != null).join("\n");
};
function wu(e) {
	let t = JSON.stringify(e), n = new TextEncoder().encode(t), r = Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = String.fromCharCode(n[e]);
	return btoa(r.join(""));
}
function Tu(e) {
	let t = e + "=".repeat((4 - e.length % 4) % 4), n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return JSON.parse(new TextDecoder().decode(r));
}
function Eu(e) {
	if (!e) throw Error("No recap provided, value is undefined");
	if (!e.att) throw Error("No `att` property found");
	let t = Object.keys(e.att);
	if (!t?.length) throw Error("No resources found in `att` property");
	t.forEach((t) => {
		let n = e.att[t];
		if (Array.isArray(n) || typeof n != "object") throw Error(`Resource must be an object: ${t}`);
		if (!Object.keys(n).length) throw Error(`Resource object is empty: ${t}`);
		Object.keys(n).forEach((e) => {
			let t = n[e];
			if (!Array.isArray(t)) throw Error(`Ability limits ${e} must be an array of objects, found: ${t}`);
			if (!t.length) throw Error(`Value of ${e} is empty array, must be an array with objects`);
			t.forEach((t) => {
				if (typeof t != "object") throw Error(`Ability limits (${e}) must be an array of objects, found: ${t}`);
			});
		});
	});
}
function Du(e, t, n, r = {}) {
	return n?.sort((e, t) => e.localeCompare(t)), { att: { [e]: Ou(t, n, r) } };
}
function Ou(e, t, n = {}) {
	t = t?.sort((e, t) => e.localeCompare(t));
	let r = t.map((t) => ({ [`${e}/${t}`]: [n] }));
	return Object.assign({}, ...r);
}
function ku(e) {
	return Eu(e), `urn:recap:${wu(e).replace(/=/g, "")}`;
}
function Au(e) {
	let t = Tu(e.replace("urn:recap:", ""));
	return Eu(t), t;
}
function ju(e, t, n) {
	return ku(Du(e, t, n));
}
function Mu(e) {
	return e && e.includes("urn:recap:");
}
function Nu(e, t) {
	return ku(Pu(Au(e), Au(t)));
}
function Pu(e, t) {
	Eu(e), Eu(t);
	let n = Object.keys(e.att).concat(Object.keys(t.att)).sort((e, t) => e.localeCompare(t)), r = { att: {} };
	return n.forEach((n) => {
		Object.keys(e.att?.[n] || {}).concat(Object.keys(t.att?.[n] || {})).sort((e, t) => e.localeCompare(t)).forEach((i) => {
			r.att[n] = {
				...r.att[n],
				[i]: e.att[n]?.[i] || t.att[n]?.[i]
			};
		});
	}), r;
}
function Fu(e = "", t) {
	Eu(t);
	let n = "I further authorize the stated URI to perform the following actions on my behalf: ";
	if (e.includes(n)) return e;
	let r = [], i = 0;
	Object.keys(t.att).forEach((e) => {
		let n = Object.keys(t.att[e]).map((e) => ({
			ability: e.split("/")[0],
			action: e.split("/")[1]
		}));
		n.sort((e, t) => e.action.localeCompare(t.action));
		let a = {};
		n.forEach((e) => {
			a[e.ability] || (a[e.ability] = []), a[e.ability].push(e.action);
		});
		let o = Object.keys(a).map((t) => (i++, `(${i}) '${t}': '${a[t].join("', '")}' for '${e}'.`));
		r.push(o.join(", ").replace(".,", "."));
	});
	let a = `${n}${r.join(" ")}`;
	return `${e ? e + " " : ""}${a}`;
}
function Iu(e) {
	let t = Au(e);
	Eu(t);
	let n = t.att?.eip155;
	return n ? Object.keys(n).map((e) => e.split("/")[1]) : [];
}
function Lu(e) {
	let t = Au(e);
	Eu(t);
	let n = [];
	return Object.values(t.att).forEach((e) => {
		Object.values(e).forEach((e) => {
			e?.[0]?.chains && n.push(e[0].chains);
		});
	}), [...new Set(n.flat())];
}
function Ru(e) {
	if (!e) return;
	let t = e?.[e.length - 1];
	return Mu(t) ? t : void 0;
}
var zu = "base10", Bu = "base16", Vu = "base64pad", Hu = "base64url", Uu = "utf8", Wu = 0, Gu = 1, Ku = 12, qu = 32;
function Ju() {
	let e = sc.utils.randomPrivateKey(), t = sc.getPublicKey(e);
	return {
		privateKey: D(e, Bu),
		publicKey: D(t, Bu)
	};
}
function Yu() {
	let e = Et(qu);
	return D(e, Bu);
}
function Xu(e, t) {
	let n = ho(_n, sc.getSharedSecret(x(e, Bu), x(t, Bu)), void 0, void 0, qu);
	return D(n, Bu);
}
function Zu(e) {
	let t = _n(x(e, Bu));
	return D(t, Bu);
}
function Qu(e) {
	let t = _n(x(e, Uu));
	return D(t, Bu);
}
function $u(e) {
	return x(`${e}`, zu);
}
function ed(e) {
	return Number(D(e, zu));
}
function td(e) {
	return e.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function nd(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4;
	return t + "=".repeat(n);
}
function rd(e) {
	let t = $u(typeof e.type < "u" ? e.type : 0);
	if (ed(t) === 1 && typeof e.senderPublicKey > "u") throw Error("Missing sender public key for type 1 envelope");
	let n = typeof e.senderPublicKey < "u" ? x(e.senderPublicKey, Bu) : void 0, r = typeof e.iv < "u" ? x(e.iv, Bu) : Et(Ku), i = sd({
		type: t,
		sealed: lo(x(e.symKey, Bu), r).encrypt(x(e.message, Uu)),
		iv: r,
		senderPublicKey: n
	});
	return e.encoding === "base64url" ? td(i) : i;
}
function id(e) {
	let t = x(e.symKey, Bu), { sealed: n, iv: r } = cd({
		encoded: e.encoded,
		encoding: e.encoding
	}), i = lo(t, r).decrypt(n);
	if (i === null) throw Error("Failed to decrypt");
	return D(i, Uu);
}
function ad(e, t) {
	let n = $u(2), r = Et(Ku), i = sd({
		type: n,
		sealed: x(e, Uu),
		iv: r
	});
	return t === "base64url" ? td(i) : i;
}
function od(e, t) {
	let { sealed: n } = cd({
		encoded: e,
		encoding: t
	});
	return D(n, Uu);
}
function sd(e) {
	if (ed(e.type) === 2) return D(ee([e.type, e.sealed]), Vu);
	if (ed(e.type) === 1) {
		if (typeof e.senderPublicKey > "u") throw Error("Missing sender public key for type 1 envelope");
		return D(ee([
			e.type,
			e.senderPublicKey,
			e.iv,
			e.sealed
		]), Vu);
	}
	return D(ee([
		e.type,
		e.iv,
		e.sealed
	]), Vu);
}
function cd(e) {
	let t = (e.encoding || "base64pad") === "base64url" ? nd(e.encoded) : e.encoded, n = x(t, Vu), r = n.slice(Wu, Gu), i = Gu;
	if (ed(r) === 1) {
		let e = n.slice(i, 33), t = n.slice(33, 45);
		return {
			type: r,
			sealed: n.slice(45),
			iv: t,
			senderPublicKey: e
		};
	}
	if (ed(r) === 2) return {
		type: r,
		sealed: n.slice(i),
		iv: Et(Ku)
	};
	let a = n.slice(i, 13);
	return {
		type: r,
		sealed: n.slice(13),
		iv: a
	};
}
function ld(e, t) {
	let n = cd({
		encoded: e,
		encoding: t?.encoding
	});
	return ud({
		type: ed(n.type),
		senderPublicKey: typeof n.senderPublicKey < "u" ? D(n.senderPublicKey, Bu) : void 0,
		receiverPublicKey: t?.receiverPublicKey
	});
}
function ud(e) {
	let t = e?.type || 0;
	if (t === 1) {
		if (typeof e?.senderPublicKey > "u") throw Error("missing sender public key");
		if (typeof e?.receiverPublicKey > "u") throw Error("missing receiver public key");
	}
	return {
		type: t,
		senderPublicKey: e?.senderPublicKey,
		receiverPublicKey: e?.receiverPublicKey
	};
}
function dd(e) {
	return e.type === 1 && typeof e.senderPublicKey == "string" && typeof e.receiverPublicKey == "string";
}
function fd(e) {
	return e.type === 2;
}
function pd(e) {
	let t = x(nd(e.x), Vu), n = x(nd(e.y), Vu);
	return ee([
		new Uint8Array([4]),
		t,
		n
	]);
}
function md(e, t) {
	let [n, r, i] = e.split("."), a = x(nd(i), Vu);
	if (a.length !== 64) throw Error("Invalid signature length");
	let o = a.slice(0, 32), s = a.slice(32, 64), c = _n(`${n}.${r}`), l = pd(t);
	if (!qc.verify(ee([o, s]), c, l)) throw Error("Invalid signature");
	return O(e).payload;
}
function hd(e) {
	return e?.relay || { protocol: "irn" };
}
function gd(e) {
	let t = T[e];
	if (typeof t > "u") throw Error(`Relay Protocol not supported: ${e}`);
	return t;
}
function _d(e, t = "-") {
	let n = {}, r = "relay" + t;
	return Object.keys(e).forEach((t) => {
		if (t.startsWith(r)) {
			let i = t.replace(r, ""), a = e[t];
			n[i] = a;
		}
	}), n;
}
function vd(e) {
	if (!e.includes("wc:")) {
		let t = Ll(e);
		t?.includes("wc:") && (e = t);
	}
	e = e.includes("wc://") ? e.replace("wc://", "") : e, e = e.includes("wc:") ? e.replace("wc:", "") : e;
	let t = e.indexOf(":"), n = e.indexOf("?") === -1 ? void 0 : e.indexOf("?"), r = e.substring(0, t), i = e.substring(t + 1, n).split("@"), a = typeof n < "u" ? e.substring(n) : "", o = new URLSearchParams(a), s = Object.fromEntries(o.entries()), c = typeof s.methods == "string" ? s.methods.split(",") : void 0;
	return {
		protocol: r,
		topic: yd(i[0]),
		version: parseInt(i[1], 10),
		symKey: s.symKey,
		relay: _d(s),
		methods: c,
		expiryTimestamp: s.expiryTimestamp ? parseInt(s.expiryTimestamp, 10) : void 0
	};
}
function yd(e) {
	return e.startsWith("//") ? e.substring(2) : e;
}
function bd(e, t = "-") {
	let n = {};
	return Object.keys(e).forEach((r) => {
		let i = r, a = "relay" + t + i;
		e[i] && (n[a] = e[i]);
	}), n;
}
function xd(e) {
	let t = new URLSearchParams(), n = {
		...bd(e.relay),
		symKey: e.symKey,
		...e.expiryTimestamp && { expiryTimestamp: e.expiryTimestamp.toString() },
		...e.methods && { methods: e.methods.join(",") }
	};
	return Object.entries(n).sort(([e], [t]) => e.localeCompare(t)).forEach(([e, n]) => {
		n !== void 0 && t.append(e, String(n));
	}), `${e.protocol}:${e.topic}@${e.version}?${t}`;
}
function Sd(e, t, n) {
	return `${e}?wc_ev=${n}&topic=${t}`;
}
function Cd(e) {
	let t = [];
	return e.forEach((e) => {
		let [n, r] = e.split(":");
		t.push(`${n}:${r}`);
	}), t;
}
function wd(e) {
	let t = [];
	return Object.values(e).forEach((e) => {
		t.push(...Cd(e.accounts));
	}), [...new Set(t)];
}
function Td(e) {
	let t = [];
	return Object.values(e).forEach((e) => {
		t.push(...e.methods);
	}), [...new Set(t)];
}
function Ed(e) {
	let t = [];
	return Object.values(e).forEach((e) => {
		t.push(...e.events);
	}), [...new Set(t)];
}
function Dd(e, t) {
	let n = [];
	return Object.values(e).forEach((e) => {
		Cd(e.accounts).includes(t) && n.push(...e.methods);
	}), n;
}
function Od(e, t) {
	let n = [];
	return Object.values(e).forEach((e) => {
		Cd(e.accounts).includes(t) && n.push(...e.events);
	}), n;
}
function kd(e) {
	return e.includes(":");
}
function Ad(e) {
	return kd(e) ? e.split(":")[0] : e;
}
function jd(e) {
	let t = {};
	if (!Id(e)) return t;
	for (let [n, r] of Object.entries(e)) {
		let e = kd(n) ? [n] : r.chains, i = r.methods || [], a = r.events || [], o = Ad(n);
		t[o] = {
			...t[o],
			chains: El(e, t[o]?.chains),
			methods: El(i, t[o]?.methods),
			events: El(a, t[o]?.events)
		};
	}
	return t;
}
function Md(e) {
	let t = {};
	return e?.forEach((e) => {
		let [n, r] = e.split(":");
		t[n] || (t[n] = {
			accounts: [],
			chains: [],
			events: [],
			methods: []
		}), t[n].accounts.push(e), t[n].chains?.push(`${n}:${r}`);
	}), t;
}
function Nd(e, t) {
	t = t.map((e) => e.replace("did:pkh:", ""));
	let n = Md(t);
	for (let [t, r] of Object.entries(n)) r.methods = r.methods ? El(r.methods, e) : e, r.events = ["chainChanged", "accountsChanged"];
	return n;
}
function Pd(e, t) {
	let n = jd(e), r = jd(t), i = {}, a = Object.keys(n).concat(Object.keys(r));
	for (let e of a) i[e] = {
		chains: El(n[e]?.chains, r[e]?.chains),
		methods: El(n[e]?.methods, r[e]?.methods),
		events: El(n[e]?.events, r[e]?.events)
	};
	return i;
}
function Fd(e, t) {
	return Array.isArray(e) ? typeof t < "u" && e.length ? e.every(t) : !0 : !1;
}
function Id(e) {
	return Object.getPrototypeOf(e) === Object.prototype && Object.keys(e).length;
}
function X(e) {
	return typeof e > "u";
}
function Z(e, t) {
	return t && X(e) ? !0 : typeof e == "string" && !!e.trim().length;
}
function Ld(e, t) {
	return t && X(e) ? !0 : typeof e == "number" && !isNaN(e);
}
function Rd(e, t) {
	let { requiredNamespaces: n } = t, r = Object.keys(e.namespaces), i = Object.keys(n), a = !0;
	return gl(i, r) ? (r.forEach((t) => {
		let { accounts: r, methods: i, events: o } = e.namespaces[t], s = Cd(r), c = n[t];
		gl(Qc(t, c), s) && gl(c.methods, i) && gl(c.events, o) || (a = !1);
	}), a) : !1;
}
function zd(e) {
	return Z(e, !1) && e.includes(":") ? e.split(":").length === 2 : !1;
}
function Bd(e) {
	if (Z(e, !1) && e.includes(":")) {
		let t = e.split(":");
		if (t.length === 3) {
			let e = t[0] + ":" + t[1];
			return !!t[2] && zd(e);
		}
	}
	return !1;
}
function Vd(e) {
	function t(e) {
		try {
			return typeof new URL(e) < "u";
		} catch {
			return !1;
		}
	}
	try {
		if (Z(e, !1)) return t(e) ? !0 : t(Ll(e));
	} catch {}
	return !1;
}
function Hd(e) {
	return e?.proposer?.publicKey;
}
function Ud(e) {
	return e?.topic;
}
function Wd(e, t) {
	let n = null;
	return Z(e?.publicKey, !1) || (n = K("MISSING_OR_INVALID", `${t} controller public key should be a string`)), n;
}
function Gd(e) {
	let t = !0;
	return Fd(e) ? e.length && (t = e.every((e) => Z(e, !1))) : t = !1, t;
}
function Kd(e, t, n) {
	let r = null;
	return Fd(t) && t.length ? t.forEach((e) => {
		r || zd(e) || (r = q("UNSUPPORTED_CHAINS", `${n}, chain ${e} should be a string and conform to "namespace:chainId" format`));
	}) : zd(e) || (r = q("UNSUPPORTED_CHAINS", `${n}, chains must be defined as "namespace:chainId" e.g. "eip155:1": {...} in the namespace key OR as an array of CAIP-2 chainIds e.g. eip155: { chains: ["eip155:1", "eip155:5"] }`)), r;
}
function qd(e, t, n) {
	let r = null;
	return Object.entries(e).forEach(([e, i]) => {
		if (r) return;
		let a = Kd(e, Qc(e, i), `${t} ${n}`);
		a && (r = a);
	}), r;
}
function Jd(e, t) {
	let n = null;
	return Fd(e) ? e.forEach((e) => {
		n || Bd(e) || (n = q("UNSUPPORTED_ACCOUNTS", `${t}, account ${e} should be a string and conform to "namespace:chainId:address" format`));
	}) : n = q("UNSUPPORTED_ACCOUNTS", `${t}, accounts should be an array of strings conforming to "namespace:chainId:address" format`), n;
}
function Yd(e, t) {
	let n = null;
	return Object.values(e).forEach((e) => {
		if (n) return;
		let r = Jd(e?.accounts, `${t} namespace`);
		r && (n = r);
	}), n;
}
function Xd(e, t) {
	let n = null;
	return Gd(e?.methods) ? Gd(e?.events) || (n = q("UNSUPPORTED_EVENTS", `${t}, events should be an array of strings or empty array for no events`)) : n = q("UNSUPPORTED_METHODS", `${t}, methods should be an array of strings or empty array for no methods`), n;
}
function Zd(e, t) {
	let n = null;
	return Object.values(e).forEach((e) => {
		if (n) return;
		let r = Xd(e, `${t}, namespace`);
		r && (n = r);
	}), n;
}
function Qd(e, t, n) {
	let r = null;
	if (e && Id(e)) {
		let i = Zd(e, t);
		i && (r = i);
		let a = qd(e, t, n);
		a && (r = a);
	} else r = K("MISSING_OR_INVALID", `${t}, ${n} should be an object with data`);
	return r;
}
function $d(e, t) {
	let n = null;
	if (e && Id(e)) {
		let r = Zd(e, t);
		r && (n = r);
		let i = Yd(e, t);
		i && (n = i);
	} else n = K("MISSING_OR_INVALID", `${t}, namespaces should be an object with data`);
	return n;
}
function ef(e) {
	return Z(e.protocol, !0);
}
function tf(e, t) {
	let n = !1;
	return t && !e ? n = !0 : e && Fd(e) && e.length && e.forEach((e) => {
		n = ef(e);
	}), n;
}
function nf(e) {
	return typeof e == "number";
}
function rf(e) {
	return typeof e < "u" && !0;
}
function af(e) {
	return !(!e || typeof e != "object" || !e.code || !Ld(e.code, !1) || !e.message || !Z(e.message, !1));
}
function of(e) {
	return !(X(e) || !Z(e.method, !1));
}
function sf(e) {
	return !(X(e) || X(e.result) && X(e.error) || !Ld(e.id, !1) || !Z(e.jsonrpc, !1));
}
function cf(e) {
	return !(X(e) || !Z(e.name, !1));
}
function lf(e, t) {
	return !(!zd(t) || !wd(e).includes(t));
}
function uf(e, t, n) {
	return Z(n, !1) ? Dd(e, t).includes(n) : !1;
}
function df(e, t, n) {
	return Z(n, !1) ? Od(e, t).includes(n) : !1;
}
function ff(e, t, n) {
	let r = null, i = pf(e), a = hf(t), o = Object.keys(i), s = Object.keys(a), c = mf(Object.keys(e)), l = mf(Object.keys(t)), u = c.filter((e) => !l.includes(e));
	return u.length && (r = K("NON_CONFORMING_NAMESPACES", `${n} namespaces keys don't satisfy requiredNamespaces.
      Required: ${u.toString()}
      Received: ${Object.keys(t).toString()}`)), gl(o, s) || (r = K("NON_CONFORMING_NAMESPACES", `${n} namespaces chains don't satisfy required namespaces.
      Required: ${o.toString()}
      Approved: ${s.toString()}`)), Object.keys(t).forEach((e) => {
		if (!e.includes(":") || r) return;
		let i = Cd(t[e].accounts);
		i.includes(e) || (r = K("NON_CONFORMING_NAMESPACES", `${n} namespaces accounts don't satisfy namespace accounts for ${e}
        Required: ${e}
        Approved: ${i.toString()}`));
	}), o.forEach((e) => {
		r || (gl(i[e].methods, a[e].methods) ? gl(i[e].events, a[e].events) || (r = K("NON_CONFORMING_NAMESPACES", `${n} namespaces events don't satisfy namespace events for ${e}`)) : r = K("NON_CONFORMING_NAMESPACES", `${n} namespaces methods don't satisfy namespace methods for ${e}`));
	}), r;
}
function pf(e) {
	let t = {};
	return Object.keys(e).forEach((n) => {
		n.includes(":") ? t[n] = e[n] : e[n].chains?.forEach((r) => {
			t[r] = {
				methods: e[n].methods,
				events: e[n].events
			};
		});
	}), t;
}
function mf(e) {
	return [...new Set(e.map((e) => e.includes(":") ? e.split(":")[0] : e))];
}
function hf(e) {
	let t = {};
	return Object.keys(e).forEach((n) => {
		n.includes(":") ? t[n] = e[n] : Cd(e[n].accounts)?.forEach((r) => {
			t[r] = {
				accounts: e[n].accounts.filter((e) => e.includes(`${r}:`)),
				methods: e[n].methods,
				events: e[n].events
			};
		});
	}), t;
}
function gf(e, t) {
	return Ld(e, !1) && e <= t.max && e >= t.min;
}
function _f() {
	let e = sl();
	return new Promise((t) => {
		switch (e) {
			case tl.browser:
				t(vf());
				break;
			case tl.reactNative:
				t(yf());
				break;
			case tl.node:
				t(bf());
				break;
			default: t(!0);
		}
	});
}
function vf() {
	return ol() && navigator?.onLine;
}
async function yf() {
	return rl() && typeof g < "u" && g?.NetInfo ? (await g?.NetInfo.fetch())?.isConnected : !0;
}
function bf() {
	return !0;
}
function xf(e) {
	switch (sl()) {
		case tl.browser:
			Sf(e);
			break;
		case tl.reactNative:
			Cf(e);
			break;
		case tl.node:
	}
}
function Sf(e) {
	!rl() && ol() && (window.addEventListener("online", () => e(!0)), window.addEventListener("offline", () => e(!1)));
}
function Cf(e) {
	rl() && typeof g < "u" && g?.NetInfo && g?.NetInfo.addEventListener((t) => e(t?.isConnected));
}
function wf() {
	return ol() && (0, De.getDocument)() ? (0, De.getDocument)()?.visibilityState === "visible" : !0;
}
var Tf = {}, Ef = class {
	static get(e) {
		return Tf[e];
	}
	static set(e, t) {
		Tf[e] = t;
	}
	static delete(e) {
		delete Tf[e];
	}
};
function Df(e) {
	let t = ie.decode(e);
	if (t.length < 33) throw Error("Too short to contain a public key");
	return t.slice(1, 33);
}
function Of({ publicKey: e, signature: t, payload: n }) {
	let r = Af(n.method), i = 128 | parseInt(n.version?.toString() || "4"), a = Mf(n.address), o = n.era === "00" ? new Uint8Array([0]) : Af(n.era);
	if (o.length !== 1 && o.length !== 2) throw Error("Invalid era length");
	let s = parseInt(n.nonce, 16), c = new Uint8Array([s & 255, s >> 8 & 255]), l = Pf(BigInt(`0x${jf(n.tip)}`)), u = new Uint8Array([
		0,
		...e,
		a,
		...t,
		...o,
		...c,
		...l,
		...r
	]), d = Nf(u.length + 1);
	return new Uint8Array([
		...d,
		i,
		...u
	]);
}
function kf(e) {
	let t = Af(e), n = (0, Jc.blake2b)(t, void 0, 32);
	return "0x" + D(n, "base16");
}
function Af(e) {
	return new Uint8Array(e.replace(/^0x/, "").match(/.{1,2}/g).map((e) => parseInt(e, 16)));
}
function jf(e) {
	return e.startsWith("0x") ? e.slice(2) : e;
}
function Mf(e) {
	let t = ie.decode(e)[0];
	return t === 42 ? 0 : t === 60 ? 2 : 1;
}
function Nf(e) {
	if (e < 64) return new Uint8Array([e << 2]);
	if (e < 16384) {
		let t = e << 2 | 1;
		return new Uint8Array([t & 255, t >> 8 & 255]);
	}
	if (e < 1 << 30) {
		let t = e << 2 | 2;
		return new Uint8Array([
			t & 255,
			t >> 8 & 255,
			t >> 16 & 255,
			t >> 24 & 255
		]);
	}
	throw Error("Compact encoding > 2^30 not supported");
}
function Pf(e) {
	if (e < 1n << 6n) return new Uint8Array([Number(e << 2n)]);
	if (e < 1n << 14n) {
		let t = e << 2n | 1n;
		return new Uint8Array([Number(t & 255n), Number(t >> 8n & 255n)]);
	}
	if (e < 1n << 30n) {
		let t = e << 2n | 2n;
		return new Uint8Array([
			Number(t & 255n),
			Number(t >> 8n & 255n),
			Number(t >> 16n & 255n),
			Number(t >> 24n & 255n)
		]);
	}
	throw Error("BigInt compact encoding not supported > 2^30");
}
function Ff(e) {
	let t = Af(e.signature), n = Of({
		publicKey: Df(e.transaction.address),
		signature: t,
		payload: e.transaction
	});
	return kf(D(n, "base16"));
}
var If = /* @__PURE__ */ new Set(["TransferFactory_Transfer", "DelegateProxy_TransferFactory_Transfer"]);
function Lf(e) {
	let t = e?.commands;
	if (!Array.isArray(t)) return [];
	let n = [];
	for (let e of t) {
		let t = e?.ExerciseCommand;
		if (!t || !If.has(t.choice)) continue;
		let r = t.choiceArgument?.transfer;
		!r?.amount || !r?.instrumentId?.id || n.push({
			amount: String(r.amount),
			instrumentId: String(r.instrumentId.id)
		});
	}
	return n;
}
function Rf(e, t) {
	let n = t?.payload?.updateId;
	if (!n) return [];
	let r = Lf(e);
	return r.length === 0 ? [String(n)] : r.map((e) => `${n}:${e.amount}:${e.instrumentId}`);
}
function zf({ logger: e, name: t }) {
	let n = typeof e == "string" ? w({ opts: {
		level: e,
		name: t
	} }).logger : e;
	return n.level = typeof e == "string" ? e : e.level, n;
}
// node_modules/@walletconnect/types/dist/index.js
var Bf = class extends S {
	constructor(e) {
		super(), this.opts = e, this.protocol = "wc", this.version = 2;
	}
}, Vf = class extends S {
	constructor(e, t) {
		super(), this.core = e, this.logger = t, this.records = /* @__PURE__ */ new Map();
	}
}, Hf = class {
	constructor(e, t) {
		this.logger = e, this.core = t;
	}
}, Uf = class extends S {
	constructor(e, t) {
		super(), this.relayer = e, this.logger = t;
	}
}, Wf = class extends S {
	constructor(e) {
		super();
	}
}, Gf = class {
	constructor(e, t, n, r) {
		this.core = e, this.logger = t, this.name = n;
	}
}, Kf = class extends S {
	constructor(e, t) {
		super(), this.relayer = e, this.logger = t;
	}
}, qf = class extends S {
	constructor(e, t) {
		super(), this.core = e, this.logger = t;
	}
}, Jf = class {
	constructor(e, t, n) {
		this.core = e, this.logger = t, this.store = n;
	}
}, Yf = class {
	constructor(e, t) {
		this.projectId = e, this.logger = t;
	}
}, Xf = class {
	constructor(e, t, n) {
		this.core = e, this.logger = t, this.telemetryEnabled = n;
	}
}, Zf = class {
	constructor(e) {
		this.opts = e, this.protocol = "wc", this.version = 2;
	}
}, Qf = class {
	constructor(e) {
		this.client = e;
	}
};
// node_modules/es-toolkit/dist/predicate/isLength.mjs
function $f(e) {
	return Number.isSafeInteger(e) && e >= 0;
}
// node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function ep(e) {
	return e != null && typeof e != "function" && $f(e.length);
}
// node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
function tp(e) {
	return e === "__proto__";
}
// node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function np(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// node_modules/es-toolkit/dist/_internal/isEqualsSameValueZero.mjs
function rp(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
// node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function ip(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
// node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function ap(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var op = "[object RegExp]", sp = "[object String]", cp = "[object Number]", lp = "[object Boolean]", up = "[object Arguments]", dp = "[object Symbol]", fp = "[object Date]", pp = "[object Map]", mp = "[object Set]", hp = "[object Array]", gp = "[object Function]", _p = "[object ArrayBuffer]", vp = "[object Object]", yp = "[object Error]", bp = "[object DataView]", xp = "[object Uint8Array]", Sp = "[object Uint8ClampedArray]", Cp = "[object Uint16Array]", wp = "[object Uint32Array]", Tp = "[object BigUint64Array]", Ep = "[object Int8Array]", Dp = "[object Int16Array]", Op = "[object Int32Array]", kp = "[object BigInt64Array]", Ap = "[object Float32Array]", jp = "[object Float64Array]";
// node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function Mp(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// node_modules/es-toolkit/dist/object/cloneDeepWith.mjs
oe();
function Np(e, t) {
	return Pp(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function Pp(e, t, n, r = /* @__PURE__ */ new Map(), i = void 0) {
	let a = i?.(e, t, n, r);
	if (a !== void 0) return a;
	if (np(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Pp(e[a], a, n, r, i);
		return Object.hasOwn(e, "index") && (t.index = e.index), Object.hasOwn(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		r.set(e, t);
		for (let [a, o] of e) t.set(a, Pp(o, a, n, r, i));
		return t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		r.set(e, t);
		for (let a of e) t.add(Pp(a, void 0, n, r, i));
		return t;
	}
	if (se !== void 0 && se.isBuffer(e)) return e.subarray();
	if (Mp(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Pp(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), Fp(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), Fp(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), Fp(t, e, n, r, i), t;
	}
	if (e instanceof Error) {
		let t = structuredClone(e);
		return r.set(e, t), t.message = e.message, t.name = e.name, t.stack = e.stack, t.cause = e.cause, t.constructor = e.constructor, Fp(t, e, n, r, i), t;
	}
	if (e instanceof Boolean) {
		let t = new Boolean(e.valueOf());
		return r.set(e, t), Fp(t, e, n, r, i), t;
	}
	if (e instanceof Number) {
		let t = new Number(e.valueOf());
		return r.set(e, t), Fp(t, e, n, r, i), t;
	}
	if (e instanceof String) {
		let t = new String(e.valueOf());
		return r.set(e, t), Fp(t, e, n, r, i), t;
	}
	if (typeof e == "object" && Ip(e)) {
		let t = Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), Fp(t, e, n, r, i), t;
	}
	return e;
}
function Fp(e, t, n = e, r, i) {
	let a = [...Object.keys(t), ...ip(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = Pp(t[s], s, n, r, i));
	}
}
function Ip(e) {
	switch (ap(e)) {
		case up:
		case hp:
		case _p:
		case bp:
		case lp:
		case fp:
		case Ap:
		case jp:
		case Ep:
		case Dp:
		case Op:
		case pp:
		case cp:
		case vp:
		case op:
		case mp:
		case sp:
		case dp:
		case xp:
		case Sp:
		case Cp:
		case wp: return !0;
		default: return !1;
	}
}
// node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs
function Lp(e, t) {
	return Np(e, (n, r, i, a) => {
		let o = t?.(n, r, i, a);
		if (o !== void 0) return o;
		if (typeof e == "object") {
			if (ap(e) === "[object Object]" && typeof e.constructor != "function") {
				let t = {};
				return a.set(e, t), Fp(t, e, i, a), t;
			}
			switch (Object.prototype.toString.call(e)) {
				case cp:
				case sp:
				case lp: {
					let t = new e.constructor(e?.valueOf());
					return Fp(t, e), t;
				}
				case up: {
					let t = {};
					return Fp(t, e), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
				}
				default: return;
			}
		}
	});
}
// node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function Rp(e) {
	return Lp(e);
}
// node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function zp(e) {
	return typeof e == "object" && !!e && ap(e) === "[object Arguments]";
}
// node_modules/es-toolkit/dist/compat/predicate/isObjectLike.mjs
function Bp(e) {
	return typeof e == "object" && !!e;
}
// node_modules/es-toolkit/dist/compat/predicate/isArrayLikeObject.mjs
function Vp(e) {
	return Bp(e) && ep(e);
}
// node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
function Hp(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null ? !1 : Object.prototype.toString.call(e) === "[object Object]";
}
// node_modules/es-toolkit/dist/predicate/isEqualWith.mjs
oe();
function Up(e, t, n) {
	return Wp(e, t, void 0, void 0, void 0, void 0, n);
}
function Wp(e, t, n, r, i, a, o) {
	let s = o(e, t, n, r, i, a);
	if (s !== void 0) return s;
	if (typeof e == typeof t) switch (typeof e) {
		case "bigint":
		case "string":
		case "boolean":
		case "symbol":
		case "undefined": return e === t;
		case "number": return e === t || Object.is(e, t);
		case "function": return e === t;
		case "object": return Gp(e, t, a, o);
	}
	return Gp(e, t, a, o);
}
function Gp(e, t, n, r) {
	if (Object.is(e, t)) return !0;
	let i = ap(e), a = ap(t);
	if (i === "[object Arguments]" && (i = vp), a === "[object Arguments]" && (a = vp), i !== a) return !1;
	switch (i) {
		case sp: return e.toString() === t.toString();
		case cp: return rp(e.valueOf(), t.valueOf());
		case lp:
		case fp:
		case dp: return Object.is(e.valueOf(), t.valueOf());
		case op: return e.source === t.source && e.flags === t.flags;
		case gp: return e === t;
	}
	n ??= /* @__PURE__ */ new Map();
	let o = n.get(e), s = n.get(t);
	if (o != null && s != null) return o === t;
	n.set(e, t), n.set(t, e);
	try {
		switch (i) {
			case pp:
				if (e.size !== t.size) return !1;
				for (let [i, a] of e.entries()) if (!t.has(i) || !Wp(a, t.get(i), i, e, t, n, r)) return !1;
				return !0;
			case mp: {
				if (e.size !== t.size) return !1;
				let i = Array.from(e.values()), a = Array.from(t.values());
				for (let o = 0; o < i.length; o++) {
					let s = i[o], c = a.findIndex((i) => Wp(s, i, void 0, e, t, n, r));
					if (c === -1) return !1;
					a.splice(c, 1);
				}
				return !0;
			}
			case hp:
			case xp:
			case Sp:
			case Cp:
			case wp:
			case Tp:
			case Ep:
			case Dp:
			case Op:
			case kp:
			case Ap:
			case jp:
				if (se !== void 0 && se.isBuffer(e) !== se.isBuffer(t) || e.length !== t.length) return !1;
				for (let i = 0; i < e.length; i++) if (!Wp(e[i], t[i], i, e, t, n, r)) return !1;
				return !0;
			case _p: return e.byteLength === t.byteLength && Gp(new Uint8Array(e), new Uint8Array(t), n, r);
			case bp: return e.byteLength !== t.byteLength || e.byteOffset !== t.byteOffset ? !1 : Gp(new Uint8Array(e), new Uint8Array(t), n, r);
			case yp: return e.name === t.name && e.message === t.message;
			case vp: {
				if (!(Gp(e.constructor, t.constructor, n, r) || Hp(e) && Hp(t))) return !1;
				let i = [...Object.keys(e), ...ip(e)], a = [...Object.keys(t), ...ip(t)];
				if (i.length !== a.length) return !1;
				for (let a = 0; a < i.length; a++) {
					let o = i[a], s = e[o];
					if (!Object.hasOwn(t, o) || !Wp(s, t[o], o, e, t, n, r)) return !1;
				}
				return !0;
			}
			default: return !1;
		}
	} finally {
		n.delete(e), n.delete(t);
	}
}
// node_modules/es-toolkit/dist/function/noop.mjs
function Kp() {}
// node_modules/es-toolkit/dist/predicate/isEqual.mjs
function qp(e, t) {
	return Up(e, t, Kp);
}
// node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function Jp(e) {
	return Mp(e);
}
// node_modules/es-toolkit/dist/compat/predicate/isPlainObject.mjs
function Yp(e) {
	if (typeof e != "object" || !e) return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	if (Object.prototype.toString.call(e) !== "[object Object]") {
		let t = e[Symbol.toStringTag];
		return t == null || !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable ? !1 : e.toString() === `[object ${t}]`;
	}
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
// node_modules/es-toolkit/dist/object/clone.mjs
function Xp(e) {
	if (np(e)) return e;
	if (Array.isArray(e) || Mp(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	let t = Object.getPrototypeOf(e);
	if (t == null) return Object.assign(Object.create(t), e);
	let n = t.constructor;
	if (e instanceof Date || e instanceof Map || e instanceof Set) return new n(e);
	if (e instanceof RegExp) {
		let t = new n(e);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof DataView) return new n(e.buffer.slice(0));
	if (e instanceof Error) {
		let t;
		return t = e instanceof AggregateError ? new n(e.errors, e.message, { cause: e.cause }) : new n(e.message, { cause: e.cause }), t.stack = e.stack, Object.assign(t, e), t;
	}
	if (typeof File < "u" && e instanceof File) return new n([e], e.name, {
		type: e.type,
		lastModified: e.lastModified
	});
	if (typeof e == "object") {
		let n = Object.create(t);
		return Object.assign(n, e);
	}
	return e;
}
// node_modules/es-toolkit/dist/compat/object/mergeWith.mjs
oe();
function Zp(e, ...t) {
	let n = t.slice(0, -1), r = t[t.length - 1], i = e;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		i = Qp(i, t, r, /* @__PURE__ */ new Map());
	}
	return i;
}
function Qp(e, t, n, r) {
	if (np(e) && (e = Object(e)), typeof t != "object" || !t) return e;
	if (r.has(t)) return Xp(r.get(t));
	if (r.set(t, e), Array.isArray(t)) {
		t = t.slice();
		for (let e = 0; e < t.length; e++) t[e] = t[e] ?? void 0;
	}
	let i = [...Object.keys(t), ...ip(t)];
	for (let a = 0; a < i.length; a++) {
		let o = i[a];
		if (tp(o)) continue;
		let s = t[o], c = e[o];
		if (zp(s) && (s = { ...s }), zp(c) && (c = { ...c }), se !== void 0 && se.isBuffer(s) && (s = Rp(s)), Array.isArray(s)) {
			if (Array.isArray(c)) {
				let e = [], t = Reflect.ownKeys(c);
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					e[r] = c[r];
				}
				c = e;
			} else if (Vp(c)) {
				let e = [];
				for (let t = 0; t < c.length; t++) e[t] = c[t];
				c = e;
			} else c = [];
		}
		let l = n(c, s, o, e, t, r);
		l === void 0 ? Array.isArray(s) || Bp(c) && Bp(s) && (Yp(c) || Yp(s) || Jp(c) || Jp(s)) ? e[o] = Qp(c, s, n, r) : c == null && Yp(s) ? e[o] = Qp({}, s, n, r) : c == null && Jp(s) ? e[o] = Rp(s) : (c === void 0 || s !== void 0) && (e[o] = s) : e[o] = l;
	}
	return e;
}
// node_modules/es-toolkit/dist/compat/object/merge.mjs
function $p(e, ...t) {
	return Zp(e, ...t, Kp);
}
// node_modules/@walletconnect/core/dist/index.js
v();
var em = "core", tm = `wc@2:${em}:`, nm = {
	name: em,
	logger: "error"
}, rm = { database: ":memory:" }, im = "crypto", am = "client_ed25519_seed", om = z.ONE_DAY, sm = "keychain", cm = "messages", lm = z.SIX_HOURS, um = "publisher", dm = "relayer", Q = {
	message: "relayer_message",
	message_ack: "relayer_message_ack",
	connect: "relayer_connect",
	disconnect: "relayer_disconnect",
	error: "relayer_error",
	connection_stalled: "relayer_connection_stalled",
	transport_closed: "relayer_transport_closed",
	publish: "relayer_publish"
}, fm = {
	payload: "payload",
	connect: "connect",
	disconnect: "disconnect",
	error: "error"
}, pm = .1, mm = "2.26.0", $ = {
	link_mode: "link_mode",
	relay: "relay"
}, hm = {
	inbound: "inbound",
	outbound: "outbound"
}, gm = "WALLETCONNECT_CLIENT_ID", _m = {
	created: "subscription_created",
	deleted: "subscription_deleted",
	expired: "subscription_expired",
	disabled: "subscription_disabled",
	sync: "subscription_sync",
	resubscribed: "subscription_resubscribed"
}, vm = "subscription";
z.FIVE_SECONDS * 1e3;
var ym = "pairing", bm = {
	wc_pairingDelete: {
		req: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1e3
		},
		res: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1001
		}
	},
	wc_pairingPing: {
		req: {
			ttl: z.THIRTY_SECONDS,
			prompt: !1,
			tag: 1002
		},
		res: {
			ttl: z.THIRTY_SECONDS,
			prompt: !1,
			tag: 1003
		}
	},
	unregistered_method: {
		req: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 0
		},
		res: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 0
		}
	}
}, xm = {
	create: "pairing_create",
	expire: "pairing_expire",
	delete: "pairing_delete",
	ping: "pairing_ping"
}, Sm = {
	created: "history_created",
	updated: "history_updated",
	deleted: "history_deleted",
	sync: "history_sync"
}, Cm = "history", wm = "expirer", Tm = {
	created: "expirer_created",
	deleted: "expirer_deleted",
	expired: "expirer_expired",
	sync: "expirer_sync"
}, Em = "verify-api", Dm = "https://verify.walletconnect.com", Om = "https://verify.walletconnect.org", km = `${Om}/v3`, Am = [Dm, Om], jm = "echo", Mm = "https://echo.walletconnect.com", Nm = {
	pairing_started: "pairing_started",
	pairing_uri_validation_success: "pairing_uri_validation_success",
	pairing_uri_not_expired: "pairing_uri_not_expired",
	store_new_pairing: "store_new_pairing",
	subscribing_pairing_topic: "subscribing_pairing_topic",
	subscribe_pairing_topic_success: "subscribe_pairing_topic_success",
	existing_pairing: "existing_pairing",
	pairing_not_expired: "pairing_not_expired",
	emit_inactive_pairing: "emit_inactive_pairing",
	emit_session_proposal: "emit_session_proposal",
	subscribing_to_pairing_topic: "subscribing_to_pairing_topic"
}, Pm = {
	no_wss_connection: "no_wss_connection",
	no_internet_connection: "no_internet_connection",
	malformed_pairing_uri: "malformed_pairing_uri",
	active_pairing_already_exists: "active_pairing_already_exists",
	subscribe_pairing_topic_failure: "subscribe_pairing_topic_failure",
	pairing_expired: "pairing_expired",
	proposal_expired: "proposal_expired",
	proposal_listener_not_found: "proposal_listener_not_found"
}, Fm = {
	session_approve_started: "session_approve_started",
	proposal_not_expired: "proposal_not_expired",
	session_namespaces_validation_success: "session_namespaces_validation_success",
	create_session_topic: "create_session_topic",
	subscribing_session_topic: "subscribing_session_topic",
	subscribe_session_topic_success: "subscribe_session_topic_success",
	publishing_session_approve: "publishing_session_approve",
	session_approve_publish_success: "session_approve_publish_success",
	store_session: "store_session",
	publishing_session_settle: "publishing_session_settle",
	session_settle_publish_success: "session_settle_publish_success",
	session_request_response_started: "session_request_response_started",
	session_request_response_validation_success: "session_request_response_validation_success",
	session_request_response_publish_started: "session_request_response_publish_started"
}, Im = {
	no_internet_connection: "no_internet_connection",
	no_wss_connection: "no_wss_connection",
	proposal_expired: "proposal_expired",
	subscribe_session_topic_failure: "subscribe_session_topic_failure",
	session_approve_publish_failure: "session_approve_publish_failure",
	session_settle_publish_failure: "session_settle_publish_failure",
	session_approve_namespace_validation_failure: "session_approve_namespace_validation_failure",
	proposal_not_found: "proposal_not_found",
	session_request_response_validation_failure: "session_request_response_validation_failure",
	session_request_response_publish_failure: "session_request_response_publish_failure"
}, Lm = {
	authenticated_session_approve_started: "authenticated_session_approve_started",
	authenticated_session_not_expired: "authenticated_session_not_expired",
	chains_caip2_compliant: "chains_caip2_compliant",
	chains_evm_compliant: "chains_evm_compliant",
	create_authenticated_session_topic: "create_authenticated_session_topic",
	cacaos_verified: "cacaos_verified",
	store_authenticated_session: "store_authenticated_session",
	subscribing_authenticated_session_topic: "subscribing_authenticated_session_topic",
	subscribe_authenticated_session_topic_success: "subscribe_authenticated_session_topic_success",
	publishing_authenticated_session_approve: "publishing_authenticated_session_approve",
	authenticated_session_approve_publish_success: "authenticated_session_approve_publish_success"
}, Rm = {
	no_internet_connection: "no_internet_connection",
	no_wss_connection: "no_wss_connection",
	missing_session_authenticate_request: "missing_session_authenticate_request",
	session_authenticate_request_expired: "session_authenticate_request_expired",
	chains_caip2_compliant_failure: "chains_caip2_compliant_failure",
	chains_evm_compliant_failure: "chains_evm_compliant_failure",
	invalid_cacao: "invalid_cacao",
	subscribe_authenticated_session_topic_failure: "subscribe_authenticated_session_topic_failure",
	authenticated_session_approve_publish_failure: "authenticated_session_approve_publish_failure",
	authenticated_session_pending_request_not_found: "authenticated_session_pending_request_not_found"
}, zm = .1, Bm = "event-client", Vm = "https://pulse.walletconnect.org/batch", Hm = class {
	constructor(e, t) {
		this.core = e, this.logger = t, this.keychain = /* @__PURE__ */ new Map(), this.name = sm, this.version = "0.3", this.initialized = !1, this.storagePrefix = tm, this.init = async () => {
			if (!this.initialized) {
				let e = await this.getKeyChain();
				typeof e < "u" && (this.keychain = e), this.initialized = !0;
			}
		}, this.has = (e) => (this.isInitialized(), this.keychain.has(e)), this.set = async (e, t) => {
			this.isInitialized(), this.keychain.set(e, t), await this.persist();
		}, this.get = (e) => {
			this.isInitialized();
			let t = this.keychain.get(e);
			if (typeof t > "u") {
				let { message: t } = K("NO_MATCHING_KEY", `${this.name}: ${e}`);
				throw Error(t);
			}
			return t;
		}, this.del = async (e) => {
			this.isInitialized(), this.keychain.delete(e), await this.persist();
		}, this.core = e, this.logger = I(t, this.name);
	}
	get context() {
		return A(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	async setKeyChain(e) {
		await this.core.storage.setItem(this.storageKey, _l(e));
	}
	async getKeyChain() {
		let e = await this.core.storage.getItem(this.storageKey);
		return typeof e < "u" ? vl(e) : void 0;
	}
	async persist() {
		await this.setKeyChain(this.keychain);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, Um = class {
	constructor(e, n, r) {
		this.core = e, this.logger = n, this.name = im, this.randomSessionIdentifier = Yu(), this.initialized = !1, this.init = async () => {
			this.initialized ||= (await this.keychain.init(), !0);
		}, this.hasKeys = (e) => (this.isInitialized(), this.keychain.has(e)), this.getClientId = async () => {
			if (this.isInitialized(), this.clientId) return this.clientId;
			let e = await this.getClientSeed(), t = E(e), n = P(t.publicKey);
			return this.clientId = n, n;
		}, this.generateKeyPair = () => {
			this.isInitialized();
			let e = Ju();
			return this.setPrivateKey(e.publicKey, e.privateKey);
		}, this.signJWT = async (e) => {
			this.isInitialized();
			let t = await this.getClientSeed(), n = E(t), r = this.randomSessionIdentifier;
			return await j(r, e, om, n);
		}, this.generateSharedKey = (e, t, n) => {
			this.isInitialized();
			let r = Xu(this.getPrivateKey(e), t);
			return this.setSymKey(r, n);
		}, this.setSymKey = async (e, t) => {
			this.isInitialized();
			let n = t || Zu(e);
			return await this.keychain.set(n, e), n;
		}, this.deleteKeyPair = async (e) => {
			this.isInitialized(), await this.keychain.del(e);
		}, this.deleteSymKey = async (e) => {
			this.isInitialized(), await this.keychain.del(e);
		}, this.encode = async (e, n, r) => {
			this.isInitialized();
			let i = ud(r), a = t(n);
			if (fd(i)) return ad(a, r?.encoding);
			if (dd(i)) {
				let t = i.senderPublicKey, n = i.receiverPublicKey;
				e = await this.generateSharedKey(t, n);
			}
			let o = this.getSymKey(e), { type: s, senderPublicKey: c } = i;
			return rd({
				type: s,
				symKey: o,
				message: a,
				senderPublicKey: c,
				encoding: r?.encoding
			});
		}, this.decode = async (e, t, n) => {
			this.isInitialized();
			let r = ld(t, n);
			if (fd(r)) {
				let e = od(t, n?.encoding);
				return o(e);
			}
			if (dd(r)) {
				let t = r.receiverPublicKey, n = r.senderPublicKey;
				e = await this.generateSharedKey(t, n);
			}
			try {
				let r = id({
					symKey: this.getSymKey(e),
					encoded: t,
					encoding: n?.encoding
				});
				return o(r);
			} catch (t) {
				this.logger.error(`Failed to decode message from topic: '${e}', clientId: '${await this.getClientId()}'`), this.logger.error(t);
			}
		}, this.getPayloadType = (e, t = Vu) => ed(cd({
			encoded: e,
			encoding: t
		}).type), this.getPayloadSenderPublicKey = (e, t = Vu) => {
			let n = cd({
				encoded: e,
				encoding: t
			});
			return n.senderPublicKey ? D(n.senderPublicKey, Bu) : void 0;
		}, this.core = e, this.logger = I(n, this.name), this.keychain = r || new Hm(this.core, this.logger);
	}
	get context() {
		return A(this.logger);
	}
	async setPrivateKey(e, t) {
		return await this.keychain.set(e, t), e;
	}
	getPrivateKey(e) {
		return this.keychain.get(e);
	}
	async getClientSeed() {
		let e = "";
		try {
			e = this.keychain.get(am);
		} catch {
			e = Yu(), await this.keychain.set(am, e);
		}
		return x(e, "base16");
	}
	getSymKey(e) {
		return this.keychain.get(e);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, Wm = class extends Hf {
	constructor(e, t) {
		super(e, t), this.logger = e, this.core = t, this.messages = /* @__PURE__ */ new Map(), this.messagesWithoutClientAck = /* @__PURE__ */ new Map(), this.name = cm, this.version = "0.3", this.initialized = !1, this.storagePrefix = tm, this.init = async () => {
			if (!this.initialized) {
				this.logger.trace("Initialized");
				try {
					let e = await this.getRelayerMessages();
					typeof e < "u" && (this.messages = e);
					let t = await this.getRelayerMessagesWithoutClientAck();
					typeof t < "u" && (this.messagesWithoutClientAck = t), this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({
						type: "method",
						method: "restore",
						size: this.messages.size
					});
				} catch (e) {
					this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(e);
				} finally {
					this.initialized = !0;
				}
			}
		}, this.set = async (e, t, n) => {
			this.isInitialized();
			let r = Qu(t), i = this.messages.get(e);
			if (typeof i > "u" && (i = {}), typeof i[r] < "u") return r;
			if (i[r] = t, this.messages.set(e, i), n === hm.inbound) {
				let n = this.messagesWithoutClientAck.get(e) || {};
				this.messagesWithoutClientAck.set(e, {
					...n,
					[r]: t
				});
			}
			return await this.persist(), r;
		}, this.get = (e) => {
			this.isInitialized();
			let t = this.messages.get(e);
			return typeof t > "u" && (t = {}), t;
		}, this.getWithoutAck = (e) => {
			this.isInitialized();
			let t = {};
			for (let n of e) {
				let e = this.messagesWithoutClientAck.get(n) || {};
				t[n] = Object.values(e);
			}
			return t;
		}, this.has = (e, t) => (this.isInitialized(), typeof this.get(e)[Qu(t)] < "u"), this.ack = async (e, t) => {
			this.isInitialized();
			let n = this.messagesWithoutClientAck.get(e);
			if (typeof n > "u") return;
			let r = Qu(t);
			delete n[r], Object.keys(n).length === 0 ? this.messagesWithoutClientAck.delete(e) : this.messagesWithoutClientAck.set(e, n), await this.persist();
		}, this.del = async (e) => {
			this.isInitialized(), this.messages.delete(e), this.messagesWithoutClientAck.delete(e), await this.persist();
		}, this.logger = I(e, this.name), this.core = t;
	}
	get context() {
		return A(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get storageKeyWithoutClientAck() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name + "_withoutClientAck";
	}
	async setRelayerMessages(e) {
		await this.core.storage.setItem(this.storageKey, _l(e));
	}
	async setRelayerMessagesWithoutClientAck(e) {
		await this.core.storage.setItem(this.storageKeyWithoutClientAck, _l(e));
	}
	async getRelayerMessages() {
		let e = await this.core.storage.getItem(this.storageKey);
		return typeof e < "u" ? vl(e) : void 0;
	}
	async getRelayerMessagesWithoutClientAck() {
		let e = await this.core.storage.getItem(this.storageKeyWithoutClientAck);
		return typeof e < "u" ? vl(e) : void 0;
	}
	async persist() {
		await this.setRelayerMessages(this.messages), await this.setRelayerMessagesWithoutClientAck(this.messagesWithoutClientAck);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, Gm = class extends Uf {
	constructor(e, t) {
		super(e, t), this.relayer = e, this.logger = t, this.events = new Ee.EventEmitter(), this.name = um, this.queue = /* @__PURE__ */ new Map(), this.publishTimeout = (0, z.toMiliseconds)(z.ONE_MINUTE), this.initialPublishTimeout = (0, z.toMiliseconds)(z.ONE_SECOND * 15), this.needsTransportRestart = !1, this.publish = async (e, t, n) => {
			this.logger.debug("Publishing Payload"), this.logger.trace({
				type: "method",
				method: "publish",
				params: {
					topic: e,
					message: t,
					opts: n
				}
			});
			let r = n?.ttl || lm, i = n?.prompt || !1, a = n?.tag || 0, o = n?.id || d().toString(), s = gd(hd().protocol), c = {
				id: o,
				method: n?.publishMethod || s.publish,
				params: {
					topic: e,
					message: t,
					ttl: r,
					prompt: i,
					tag: a,
					attestation: n?.attestation,
					...n?.tvf
				}
			}, l = `Failed to publish payload, please try again. id:${o} tag:${a}`;
			try {
				X(c.params?.prompt) && delete c.params?.prompt, X(c.params?.tag) && delete c.params?.tag;
				let r = new Promise(async (e) => {
					let t = ({ id: n }) => {
						c.id?.toString() === n.toString() && (this.removeRequestFromQueue(n), this.relayer.events.removeListener(Q.publish, t), e());
					};
					this.relayer.events.on(Q.publish, t);
					let r = bl(new Promise((e, t) => {
						this.rpcPublish(c, n).then(e).catch((e) => {
							this.logger.warn(e, e?.message), t(e);
						});
					}), this.initialPublishTimeout, `Failed initial publish, retrying.... id:${o} tag:${a}`);
					try {
						await r, this.events.removeListener(Q.publish, t);
					} catch (e) {
						this.queue.set(o, {
							request: c,
							opts: n,
							attempt: 1
						}), this.logger.warn(e, e?.message);
					}
				});
				this.logger.trace({
					type: "method",
					method: "publish",
					params: {
						id: o,
						topic: e,
						message: t,
						opts: n
					}
				}), await bl(r, this.publishTimeout, l);
			} catch (e) {
				if (this.logger.debug("Failed to Publish Payload"), this.logger.error(e), n?.internal?.throwOnFailedPublish) throw e;
			} finally {
				this.queue.delete(o);
			}
		}, this.publishCustom = async (e) => {
			this.logger.debug("Publishing custom payload"), this.logger.trace({
				type: "method",
				method: "publishCustom",
				params: e
			});
			let { payload: t, opts: n = {} } = e, { attestation: r, tvf: i, publishMethod: a, prompt: o, tag: s, ttl: c = z.FIVE_MINUTES } = n, l = n.id || d().toString(), u = gd(hd().protocol), f = a || u.publish, p = {
				id: l,
				method: f,
				params: {
					...t,
					ttl: c,
					prompt: o,
					tag: s,
					attestation: r,
					...i
				}
			}, m = `Failed to publish custom payload, please try again. id:${l} tag:${s}`;
			try {
				X(p.params?.prompt) && delete p.params?.prompt, X(p.params?.tag) && delete p.params?.tag;
				let e = new Promise(async (e) => {
					let t = ({ id: n }) => {
						p.id?.toString() === n.toString() && (this.removeRequestFromQueue(n), this.relayer.events.removeListener(Q.publish, t), e());
					};
					this.relayer.events.on(Q.publish, t);
					let r = bl(new Promise((e, t) => {
						this.rpcPublish(p, n).then(e).catch((e) => {
							this.logger.warn(e, e?.message), t(e);
						});
					}), this.initialPublishTimeout, `Failed initial custom payload publish, retrying.... method:${f} id:${l} tag:${s}`);
					try {
						await r, this.events.removeListener(Q.publish, t);
					} catch (e) {
						this.queue.set(l, {
							request: p,
							opts: n,
							attempt: 1
						}), this.logger.warn(e, e?.message);
					}
				});
				this.logger.trace({
					type: "method",
					method: "publish",
					params: {
						id: l,
						payload: t,
						opts: n
					}
				}), await bl(e, this.publishTimeout, m);
			} catch (e) {
				if (this.logger.debug("Failed to Publish Payload"), this.logger.error(e), n?.internal?.throwOnFailedPublish) throw e;
			} finally {
				this.queue.delete(l);
			}
		}, this.on = (e, t) => {
			this.events.on(e, t);
		}, this.once = (e, t) => {
			this.events.once(e, t);
		}, this.off = (e, t) => {
			this.events.off(e, t);
		}, this.removeListener = (e, t) => {
			this.events.removeListener(e, t);
		}, this.relayer = e, this.logger = I(t, this.name), this.registerEventListeners();
	}
	get context() {
		return A(this.logger);
	}
	async rpcPublish(e, t) {
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "message",
			direction: "outgoing",
			request: e
		});
		let n = await this.relayer.request(e);
		return this.relayer.events.emit(Q.publish, {
			...e,
			...t
		}), this.logger.debug("Successfully Published Payload"), n;
	}
	removeRequestFromQueue(e) {
		this.queue.delete(e);
	}
	checkQueue() {
		this.queue.forEach(async (e, t) => {
			let n = e.attempt + 1;
			this.queue.set(t, {
				...e,
				attempt: n
			}), this.logger.warn({}, `Publisher: queue->publishing: ${e.request.id}, tag: ${e.request.params?.tag}, attempt: ${n}`), await this.rpcPublish(e.request, e.opts), this.logger.warn({}, `Publisher: queue->published: ${e.request.id}`);
		});
	}
	registerEventListeners() {
		this.relayer.core.heartbeat.on(k.pulse, () => {
			this.needsTransportRestart ? (this.needsTransportRestart = !1, this.relayer.events.emit(Q.connection_stalled)) : this.checkQueue();
		}), this.relayer.on(Q.message_ack, (e) => {
			this.removeRequestFromQueue(e.id.toString());
		});
	}
}, Km = class {
	constructor() {
		this.map = /* @__PURE__ */ new Map(), this.set = (e, t) => {
			let n = this.get(e);
			this.exists(e, t) || this.map.set(e, [...n, t]);
		}, this.get = (e) => this.map.get(e) || [], this.exists = (e, t) => this.get(e).includes(t), this.delete = (e, t) => {
			if (typeof t > "u") {
				this.map.delete(e);
				return;
			}
			if (!this.map.has(e)) return;
			let n = this.get(e);
			if (!this.exists(e, t)) return;
			let r = n.filter((e) => e !== t);
			r.length ? this.map.set(e, r) : this.map.delete(e);
		}, this.clear = () => {
			this.map.clear();
		};
	}
	get topics() {
		return Array.from(this.map.keys());
	}
}, qm = class extends Kf {
	constructor(e, t) {
		super(e, t), this.relayer = e, this.logger = t, this.subscriptions = /* @__PURE__ */ new Map(), this.topicMap = new Km(), this.events = new Ee.EventEmitter(), this.name = vm, this.version = "0.3", this.pending = /* @__PURE__ */ new Map(), this.cached = [], this.initialized = !1, this.storagePrefix = tm, this.subscribeTimeout = (0, z.toMiliseconds)(z.ONE_MINUTE), this.initialSubscribeTimeout = (0, z.toMiliseconds)(z.ONE_SECOND * 15), this.batchSubscribeTopicsLimit = 500, this.init = async () => {
			this.initialized || (this.logger.trace("Initialized"), this.registerEventListeners(), await this.restore()), this.initialized = !0;
		}, this.subscribe = async (e, t) => {
			this.isInitialized(), this.logger.debug("Subscribing Topic"), this.logger.trace({
				type: "method",
				method: "subscribe",
				params: {
					topic: e,
					opts: t
				}
			});
			try {
				let n = hd(t), r = {
					topic: e,
					relay: n,
					transportType: t?.transportType
				};
				t?.internal?.skipSubscribe || this.pending.set(e, r);
				let i = await this.rpcSubscribe(e, n, t);
				return typeof i == "string" && (this.onSubscribe(i, r), this.logger.debug("Successfully Subscribed Topic"), this.logger.trace({
					type: "method",
					method: "subscribe",
					params: {
						topic: e,
						opts: t
					}
				})), i;
			} catch (e) {
				throw this.logger.debug("Failed to Subscribe Topic"), this.logger.error(e), e;
			}
		}, this.unsubscribe = async (e, t) => {
			this.isInitialized(), typeof t?.id < "u" ? await this.unsubscribeById(e, t.id, t) : await this.unsubscribeByTopic(e, t);
		}, this.isSubscribed = (e) => new Promise((t) => {
			t(this.topicMap.topics.includes(e));
		}), this.isKnownTopic = (e) => new Promise((t) => {
			t(this.topicMap.topics.includes(e) || this.pending.has(e) || this.cached.some((t) => t.topic === e));
		}), this.on = (e, t) => {
			this.events.on(e, t);
		}, this.once = (e, t) => {
			this.events.once(e, t);
		}, this.off = (e, t) => {
			this.events.off(e, t);
		}, this.removeListener = (e, t) => {
			this.events.removeListener(e, t);
		}, this.start = async () => {
			await this.onConnect();
		}, this.stop = async () => {
			await this.onDisconnect();
		}, this.restart = async () => {
			await this.restore(), await this.onRestart();
		}, this.checkPending = async () => {
			if (this.pending.size === 0 && (!this.initialized || !this.relayer.connected)) return;
			let e = [];
			this.pending.forEach((t) => {
				e.push(t);
			}), await this.batchSubscribe(e);
		}, this.registerEventListeners = () => {
			this.relayer.core.heartbeat.on(k.pulse, async () => {
				await this.checkPending();
			}), this.events.on(_m.created, async (e) => {
				let t = _m.created;
				this.logger.info(`Emitting ${t}`), this.logger.debug({
					type: "event",
					event: t,
					data: e
				}), await this.persist();
			}), this.events.on(_m.deleted, async (e) => {
				let t = _m.deleted;
				this.logger.info(`Emitting ${t}`), this.logger.debug({
					type: "event",
					event: t,
					data: e
				}), await this.persist();
			});
		}, this.relayer = e, this.logger = I(t, this.name), this.clientId = "";
	}
	get context() {
		return A(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.relayer.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.subscriptions.size;
	}
	get ids() {
		return Array.from(this.subscriptions.keys());
	}
	get values() {
		return Array.from(this.subscriptions.values());
	}
	get topics() {
		return this.topicMap.topics;
	}
	get hasAnyTopics() {
		return this.topicMap.topics.length > 0 || this.pending.size > 0 || this.cached.length > 0 || this.subscriptions.size > 0;
	}
	hasSubscription(e, t) {
		let n = !1;
		try {
			n = this.getSubscription(e).topic === t;
		} catch {}
		return n;
	}
	reset() {
		this.cached = [], this.initialized = !0;
	}
	onDisable() {
		this.values.length > 0 && (this.cached = this.values), this.subscriptions.clear(), this.topicMap.clear();
	}
	async unsubscribeByTopic(e, t) {
		let n = this.topicMap.get(e);
		await Promise.all(n.map(async (n) => await this.unsubscribeById(e, n, t)));
	}
	async unsubscribeById(e, t, n) {
		this.logger.debug("Unsubscribing Topic"), this.logger.trace({
			type: "method",
			method: "unsubscribe",
			params: {
				topic: e,
				id: t,
				opts: n
			}
		});
		try {
			let r = q("USER_DISCONNECTED", `${this.name}, ${e}`);
			await this.onUnsubscribe(e, t, r);
			let i = hd(n);
			await this.restartToComplete({
				topic: e,
				id: t,
				relay: i
			}), await this.rpcUnsubscribe(e, t, i), this.logger.debug("Successfully Unsubscribed Topic"), this.logger.trace({
				type: "method",
				method: "unsubscribe",
				params: {
					topic: e,
					id: t,
					opts: n
				}
			});
		} catch (e) {
			throw this.logger.debug("Failed to Unsubscribe Topic"), this.logger.error(e), e;
		}
	}
	async rpcSubscribe(e, t, n) {
		let r = await this.getSubscriptionId(e);
		if (n?.internal?.skipSubscribe) return r;
		n && n?.transportType !== $.relay || await this.restartToComplete({
			topic: e,
			id: e,
			relay: t
		});
		let i = {
			method: gd(t.protocol).subscribe,
			params: { topic: e }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: i
		});
		let a = n?.internal?.throwOnFailedPublish;
		try {
			if (n?.transportType === $.link_mode) return setTimeout(() => {
				(this.relayer.connected || this.relayer.connecting) && this.relayer.request(i).catch((e) => this.logger.warn(e));
			}, (0, z.toMiliseconds)(z.ONE_SECOND)), r;
			let t = await bl(new Promise(async (t) => {
				let n = (r) => {
					r.topic === e && (this.events.removeListener(_m.created, n), t(r.id));
				};
				this.events.on(_m.created, n);
				try {
					let r = await bl(new Promise((e, t) => {
						this.relayer.request(i).catch((e) => {
							this.logger.warn(e, e?.message), t(e);
						}).then(e);
					}), this.initialSubscribeTimeout, `Subscribing to ${e} failed, please try again`);
					this.events.removeListener(_m.created, n), t(r);
				} catch {}
			}), this.subscribeTimeout, `Subscribing to ${e} failed, please try again`);
			if (!t && a) throw Error(`Subscribing to ${e} failed, please try again`);
			return t ? r : null;
		} catch (e) {
			if (this.logger.debug("Outgoing Relay Subscribe Payload stalled"), this.relayer.events.emit(Q.connection_stalled), a) throw e;
		}
		return null;
	}
	async rpcBatchSubscribe(e) {
		if (!e.length) return !0;
		let t = {
			method: gd(e[0].relay.protocol).batchSubscribe,
			params: { topics: e.map((e) => e.topic) }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: t
		});
		try {
			return await bl(new Promise((e, n) => {
				this.relayer.request(t).then(e).catch((e) => {
					this.logger.warn(e), n(e);
				});
			}), this.subscribeTimeout, "rpcBatchSubscribe failed, please try again"), !0;
		} catch {
			return this.relayer.events.emit(Q.connection_stalled), !1;
		}
	}
	async rpcBatchFetchMessages(e) {
		if (!e.length) return;
		let t = {
			method: gd(e[0].relay.protocol).batchFetchMessages,
			params: { topics: e.map((e) => e.topic) }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: t
		});
		let n;
		try {
			n = await await bl(new Promise((e, n) => {
				this.relayer.request(t).catch((e) => {
					this.logger.warn(e), n(e);
				}).then(e);
			}), this.subscribeTimeout, "rpcBatchFetchMessages failed, please try again");
		} catch {
			this.relayer.events.emit(Q.connection_stalled);
		}
		return n;
	}
	rpcUnsubscribe(e, t, n) {
		let r = {
			method: gd(n.protocol).unsubscribe,
			params: {
				topic: e,
				id: t
			}
		};
		return this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: r
		}), this.relayer.request(r);
	}
	onSubscribe(e, t) {
		this.setSubscription(e, {
			...t,
			id: e
		}), this.pending.delete(t.topic);
	}
	onBatchSubscribe(e) {
		e.length && e.forEach((e) => {
			this.setSubscription(e.id, { ...e }), this.pending.delete(e.topic);
		});
	}
	async onUnsubscribe(e, t, n) {
		this.events.removeAllListeners(t), this.hasSubscription(t, e) && this.deleteSubscription(t, n), await this.relayer.messages.del(e);
	}
	async setRelayerSubscriptions(e) {
		await this.relayer.core.storage.setItem(this.storageKey, e);
	}
	async getRelayerSubscriptions() {
		return await this.relayer.core.storage.getItem(this.storageKey);
	}
	setSubscription(e, t) {
		this.logger.debug("Setting subscription"), this.logger.trace({
			type: "method",
			method: "setSubscription",
			id: e,
			subscription: t
		}), this.addSubscription(e, t);
	}
	addSubscription(e, t) {
		this.subscriptions.set(e, { ...t }), this.topicMap.set(t.topic, e), this.events.emit(_m.created, t);
	}
	getSubscription(e) {
		this.logger.debug("Getting subscription"), this.logger.trace({
			type: "method",
			method: "getSubscription",
			id: e
		});
		let t = this.subscriptions.get(e);
		if (!t) {
			let { message: t } = K("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw Error(t);
		}
		return t;
	}
	deleteSubscription(e, t) {
		this.logger.debug("Deleting subscription"), this.logger.trace({
			type: "method",
			method: "deleteSubscription",
			id: e,
			reason: t
		});
		let n = this.getSubscription(e);
		this.subscriptions.delete(e), this.topicMap.delete(n.topic, e), this.events.emit(_m.deleted, {
			...n,
			reason: t
		});
	}
	async persist() {
		await this.setRelayerSubscriptions(this.values), this.events.emit(_m.sync);
	}
	async onRestart() {
		if (this.cached.length) {
			let e = [...this.cached], t = Math.ceil(this.cached.length / this.batchSubscribeTopicsLimit);
			for (let n = 0; n < t; n++) {
				let t = e.splice(0, this.batchSubscribeTopicsLimit);
				await this.batchSubscribe(t);
			}
		}
		this.events.emit(_m.resubscribed);
	}
	async restore() {
		try {
			let e = await this.getRelayerSubscriptions();
			if (typeof e > "u" || !e.length) return;
			if (this.subscriptions.size && !e.every((e) => e.topic === this.subscriptions.get(e.id)?.topic)) {
				let { message: e } = K("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), this.logger.error(`${this.name}: ${JSON.stringify(this.values)}`), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored subscriptions for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				subscriptions: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore subscriptions for ${this.name}`), this.logger.error(e);
		}
	}
	async batchSubscribe(e) {
		if (e.length) {
			if (!await this.rpcBatchSubscribe(e)) {
				this.logger.warn(`Batch subscribe failed for ${e.length} topics, adding to pending for retry`), e.forEach((e) => {
					this.pending.set(e.topic, e);
				});
				return;
			}
			this.onBatchSubscribe(await Promise.all(e.map(async (e) => ({
				...e,
				id: await this.getSubscriptionId(e.topic)
			}))));
		}
	}
	async batchFetchMessages(e) {
		if (!e.length) return;
		this.logger.trace(`Fetching batch messages for ${e.length} subscriptions`);
		let t = await this.rpcBatchFetchMessages(e);
		t && t.messages && (await Rl((0, z.toMiliseconds)(z.ONE_SECOND)), await this.relayer.handleBatchMessageEvents(t.messages));
	}
	async onConnect() {
		await this.restart(), this.reset();
	}
	onDisconnect() {
		this.onDisable();
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	async restartToComplete(e) {
		!this.relayer.connected && !this.relayer.connecting && (this.cached.push(e), await this.relayer.transportOpen());
	}
	async getClientId() {
		return this.clientId ||= await this.relayer.core.crypto.getClientId(), this.clientId;
	}
	async getSubscriptionId(e) {
		return Qu(e + await this.getClientId());
	}
}, Jm = class extends Wf {
	constructor(e) {
		super(e), this.protocol = "wc", this.version = 2, this.events = new Ee.EventEmitter(), this.name = dm, this.transportExplicitlyClosed = !1, this.initialized = !1, this.connectionAttemptInProgress = !1, this.hasExperiencedNetworkDisruption = !1, this.heartBeatTimeout = (0, z.toMiliseconds)(z.THIRTY_SECONDS + z.FIVE_SECONDS), this.reconnectInProgress = !1, this.requestsInFlight = [], this.connectTimeout = (0, z.toMiliseconds)(z.ONE_SECOND * 15), this.stalledRestartInProgress = !1, this.stalledRestartBackoff = 0, this.stalledRestartBaseInterval = (0, z.toMiliseconds)(z.ONE_SECOND * 2), this.stalledRestartMaxInterval = (0, z.toMiliseconds)(z.THIRTY_SECONDS), this.request = async (e) => {
			this.logger.debug("Publishing Request Payload");
			let t = e.id || d().toString();
			await this.toEstablishConnection();
			try {
				this.logger.trace({
					id: t,
					method: e.method,
					topic: e.params?.topic
				}, "relayer.request - publishing...");
				let n = `${t}:${e.params?.tag || ""}`;
				this.requestsInFlight.push(n);
				let r = await this.provider.request(e);
				return this.requestsInFlight = this.requestsInFlight.filter((e) => e !== n), r;
			} catch (e) {
				throw this.logger.debug(`Failed to Publish Request: ${t}`), e;
			}
		}, this.resetPingTimeout = () => {
			nl() && (clearTimeout(this.pingTimeout), this.pingTimeout = setTimeout(() => {
				try {
					this.logger.debug({}, "pingTimeout: Connection stalled, terminating..."), this.provider?.connection?.socket?.terminate?.();
				} catch (e) {
					this.logger.warn(e, e?.message);
				}
			}, this.heartBeatTimeout));
		}, this.onPayloadHandler = (e) => {
			this.onProviderPayload(e), this.resetPingTimeout();
		}, this.onConnectHandler = () => {
			this.logger.warn({}, "Relayer connected 🛜"), this.startPingTimeout(), this.stalledRestartBackoff = 0, this.events.emit(Q.connect);
		}, this.onDisconnectHandler = () => {
			this.logger.warn({}, "Relayer disconnected 🛑"), this.requestsInFlight = [], this.onProviderDisconnect();
		}, this.onProviderErrorHandler = (e) => {
			this.logger.fatal(`Fatal socket error: ${e.message}`), this.events.emit(Q.error, e), this.logger.fatal("Fatal socket error received, closing transport"), this.transportExplicitlyClosed = !0, clearTimeout(this.reconnectTimeout), this.reconnectTimeout = void 0, this.reconnectInProgress = !1, this.transportClose().catch((e) => this.logger.warn(e));
		}, this.registerProviderListeners = () => {
			this.provider.on(fm.payload, this.onPayloadHandler), this.provider.on(fm.connect, this.onConnectHandler), this.provider.on(fm.disconnect, this.onDisconnectHandler), this.provider.on(fm.error, this.onProviderErrorHandler);
		}, this.core = e.core, this.logger = zf({
			logger: e.logger ?? "error",
			name: this.name
		}), this.messages = new Wm(this.logger, e.core), this.subscriber = new qm(this, this.logger), this.publisher = new Gm(this, this.logger), this.projectId = e.projectId, this.relayUrl = e.relayUrl || "wss://relay.walletconnect.org", il() ? this.packageName = cl() : al() && (this.bundleId = cl()), this.provider = {};
	}
	async init() {
		this.logger.trace("Initialized"), this.registerEventListeners(), await Promise.all([this.messages.init(), this.subscriber.init()]), this.initialized = !0, this.transportOpen().catch((e) => this.logger.warn(e, e?.message));
	}
	get context() {
		return A(this.logger);
	}
	get connected() {
		return this.provider?.connection?.socket?.readyState === 1;
	}
	get connecting() {
		return this.provider?.connection?.socket?.readyState === 0 || this.connectPromise !== void 0;
	}
	async publish(e, t, n) {
		this.isInitialized(), await this.publisher.publish(e, t, n), await this.recordMessageEvent({
			topic: e,
			message: t,
			publishedAt: Date.now(),
			transportType: $.relay
		}, hm.outbound);
	}
	async publishCustom(e) {
		this.isInitialized(), await this.publisher.publishCustom(e);
	}
	async subscribe(e, t) {
		this.isInitialized(), t?.transportType && t?.transportType !== "relay" || await this.toEstablishConnection();
		let n = t?.internal?.throwOnFailedPublish ?? !0, r = this.subscriber.topicMap.get(e)?.[0] || "", i, a = (t) => {
			t.topic === e && (this.subscriber.off(_m.created, a), i());
		};
		return await Promise.all([new Promise((e) => {
			i = e, this.subscriber.on(_m.created, a);
		}), new Promise((i, a) => {
			this.subscriber.subscribe(e, {
				internal: { throwOnFailedPublish: n },
				...t
			}).then((e) => {
				r = e || r, i();
			}).catch((e) => {
				n ? a(e) : i();
			});
		})]), r;
	}
	async unsubscribe(e, t) {
		this.isInitialized(), await this.subscriber.unsubscribe(e, t);
	}
	on(e, t) {
		this.events.on(e, t);
	}
	once(e, t) {
		this.events.once(e, t);
	}
	off(e, t) {
		this.events.off(e, t);
	}
	removeListener(e, t) {
		this.events.removeListener(e, t);
	}
	async transportDisconnect() {
		this.provider.disconnect && (this.hasExperiencedNetworkDisruption || this.connected) ? await bl(this.provider.disconnect(), 2e3, "provider.disconnect()").catch(() => this.onProviderDisconnect()) : this.onProviderDisconnect();
	}
	async transportClose() {
		this.transportExplicitlyClosed = !0, clearTimeout(this.stalledRestartTimeout), this.stalledRestartInProgress = !1, this.stalledRestartBackoff = 0, await this.resetTransport();
	}
	async transportOpen(e) {
		if (!this.subscriber.hasAnyTopics) this.logger.info("Starting WS connection skipped because the client has no topics to work with.");
		else if (this.connectPromise ? (this.logger.debug({}, "Waiting for existing connection attempt to resolve..."), await this.connectPromise, this.logger.debug({}, "Existing connection attempt resolved")) : (this.connectPromise = this.connect(e).finally(() => {
			this.connectPromise = void 0;
		}), await this.connectPromise), !this.connected) throw Error(`Couldn't establish socket connection to the relay server: ${this.relayUrl}`);
	}
	async restartTransport(e) {
		this.logger.debug({}, "Restarting transport..."), !this.connectionAttemptInProgress && (this.relayUrl = e || this.relayUrl, await this.confirmOnlineStateOrThrow(), await this.resetTransport(), await this.transportOpen());
	}
	async resetTransport() {
		this.reconnectInProgress = !0, clearTimeout(this.reconnectTimeout), this.reconnectTimeout = void 0, await this.transportDisconnect(), await this.subscriber.stop(), this.reconnectInProgress = !1;
	}
	async confirmOnlineStateOrThrow() {
		if (!await _f()) throw Error("No internet connection detected. Please restart your network and try again.");
	}
	async handleBatchMessageEvents(e) {
		if (e?.length === 0) {
			this.logger.trace("Batch message events is empty. Ignoring...");
			return;
		}
		let t = e.sort((e, t) => e.publishedAt - t.publishedAt);
		this.logger.debug(`Batch of ${t.length} message events sorted`);
		for (let e of t) try {
			await this.onMessageEvent(e);
		} catch (e) {
			this.logger.warn(e, "Error while processing batch message event: " + e?.message);
		}
		this.logger.trace(`Batch of ${t.length} message events processed`);
	}
	async onLinkMessageEvent(e, t) {
		let { topic: n } = e;
		if (!t.sessionExists) {
			let e = {
				topic: n,
				expiry: J(z.FIVE_MINUTES),
				relay: { protocol: "irn" },
				active: !1
			};
			await this.core.pairing.pairings.set(n, e);
		}
		this.events.emit(Q.message, e), await this.recordMessageEvent(e, hm.inbound);
	}
	async connect(e) {
		await this.confirmOnlineStateOrThrow(), e && e !== this.relayUrl && (this.relayUrl = e, await this.transportDisconnect()), this.transportExplicitlyClosed = !1;
		let t = 1;
		try {
			for (; t < 6;) {
				this.connectionAttemptInProgress = !0;
				try {
					if (this.transportExplicitlyClosed) break;
					this.logger.debug({}, `Connecting to ${this.relayUrl}, attempt: ${t}...`), await this.createProvider(), await new Promise((e, t) => {
						let n = () => {
							t(/* @__PURE__ */ Error("Connection interrupted while trying to connect"));
						};
						this.provider.once(fm.disconnect, n), bl(this.provider.connect(), this.connectTimeout, `Socket stalled when trying to connect to ${this.relayUrl}`).then(() => e()).catch(t).finally(() => {
							this.provider.off(fm.disconnect, n), clearTimeout(this.reconnectTimeout);
						});
					}), await new Promise((e, t) => {
						let n = () => {
							t(/* @__PURE__ */ Error("Connection interrupted while trying to subscribe"));
						};
						this.provider.once(fm.disconnect, n), this.subscriber.start().then(e).catch(t).finally(() => {
							this.provider.off(fm.disconnect, n);
						});
					}), this.hasExperiencedNetworkDisruption = !1;
				} catch (e) {
					await this.subscriber.stop();
					let t = e;
					this.logger.warn({}, t.message), this.hasExperiencedNetworkDisruption = !0;
				}
				if (this.connected) {
					this.logger.debug({}, `Connected to ${this.relayUrl} successfully on attempt: ${t}`);
					break;
				}
				await new Promise((e) => setTimeout(e, (0, z.toMiliseconds)(+t))), t++;
			}
		} finally {
			this.connectionAttemptInProgress = !1, clearTimeout(this.reconnectTimeout), this.reconnectTimeout = void 0, this.reconnectInProgress = !1;
		}
	}
	startPingTimeout() {
		if (nl()) try {
			this.provider?.connection?.socket?.on("ping", () => {
				this.resetPingTimeout();
			}), this.resetPingTimeout();
		} catch (e) {
			this.logger.warn(e, e?.message);
		}
	}
	async createProvider() {
		if (this.provider.connection && (this.unregisterProviderListeners(), this.connected)) try {
			await bl(this.provider.disconnect(), 1e3, "Closing previous provider");
		} catch {}
		let e = await this.core.crypto.signJWT(this.relayUrl);
		this.provider = new l(new L(hl({
			sdkVersion: mm,
			protocol: this.protocol,
			version: this.version,
			relayUrl: this.relayUrl,
			projectId: this.projectId,
			auth: e,
			useOnCloseEvent: !0,
			bundleId: this.bundleId,
			packageName: this.packageName
		}))), this.registerProviderListeners();
	}
	async recordMessageEvent(e, t) {
		let { topic: n, message: r } = e;
		await this.messages.set(n, r, t);
	}
	async shouldIgnoreMessageEvent(e) {
		let { topic: t, message: n } = e;
		if (!n || n.length === 0) return this.logger.warn(`Ignoring invalid/empty message: ${n}`), !0;
		if (!await this.subscriber.isKnownTopic(t)) return this.logger.warn(`Ignoring message for unknown topic ${t}`), !0;
		let r = this.messages.has(t, n);
		return r && this.logger.warn(`Ignoring duplicate message: ${n}`), r;
	}
	async onProviderPayload(e) {
		if (this.logger.debug("Incoming Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "incoming",
			payload: e
		}), n(e)) {
			if (!e.method.endsWith("_subscription")) return;
			let t = e.params, { topic: n, message: r, publishedAt: i, attestation: a } = t.data, o = {
				topic: n,
				message: r,
				publishedAt: i,
				transportType: $.relay,
				attestation: a
			};
			this.logger.debug("Emitting Relayer Payload"), this.logger.trace({
				type: "event",
				event: t.id,
				...o
			}), this.events.emit(t.id, o), await this.acknowledgePayload(e), await this.onMessageEvent(o);
		} else u(e) && this.events.emit(Q.message_ack, e);
	}
	async onMessageEvent(e) {
		await this.shouldIgnoreMessageEvent(e) || (await this.recordMessageEvent(e, hm.inbound), this.events.emit(Q.message, e));
	}
	async acknowledgePayload(e) {
		let t = a(e.id, !0);
		await this.provider.connection.send(t);
	}
	unregisterProviderListeners() {
		this.provider.off(fm.payload, this.onPayloadHandler), this.provider.off(fm.connect, this.onConnectHandler), this.provider.off(fm.disconnect, this.onDisconnectHandler), this.provider.off(fm.error, this.onProviderErrorHandler), clearTimeout(this.pingTimeout);
	}
	async registerEventListeners() {
		let e = await _f();
		xf(async (t) => {
			e !== t && (e = t, t ? await this.transportOpen().catch((e) => this.logger.error(e, e?.message)) : (this.hasExperiencedNetworkDisruption = !0, await this.transportDisconnect(), this.transportExplicitlyClosed = !1));
		}), this.core.heartbeat.on(k.pulse, async () => {
			if (!this.transportExplicitlyClosed && !this.connected && wf()) try {
				await this.confirmOnlineStateOrThrow(), await this.transportOpen();
			} catch (e) {
				this.logger.warn(e, e?.message);
			}
		}), this.events.on(Q.connection_stalled, () => {
			if (this.transportExplicitlyClosed || this.stalledRestartInProgress) return;
			this.stalledRestartInProgress = !0;
			let e = this.stalledRestartBackoff === 0 ? 0 : Math.min(2 ** (this.stalledRestartBackoff - 1) * this.stalledRestartBaseInterval, this.stalledRestartMaxInterval);
			this.stalledRestartBackoff++, this.logger.warn(`Connection stalled, restarting transport${e ? ` in ${e}ms` : ""}...`), this.stalledRestartTimeout = setTimeout(async () => {
				try {
					if (this.transportExplicitlyClosed) return;
					await this.restartTransport();
				} catch (e) {
					this.logger.error(e, e?.message);
				} finally {
					this.stalledRestartInProgress = !1;
				}
			}, e);
		});
	}
	async onProviderDisconnect() {
		if (clearTimeout(this.pingTimeout), this.events.emit(Q.disconnect), !this.reconnectInProgress) {
			this.reconnectInProgress = !0;
			try {
				await this.subscriber.stop();
			} catch (e) {
				this.logger.warn(e, "subscriber.stop() failed during disconnect");
			}
			if (!this.subscriber.hasAnyTopics || this.transportExplicitlyClosed) {
				this.reconnectInProgress = !1;
				return;
			}
			this.reconnectTimeout = setTimeout(async () => {
				await this.transportOpen().catch((e) => this.logger.error(e, e?.message)), this.reconnectTimeout = void 0, this.reconnectInProgress = !1;
			}, (0, z.toMiliseconds)(pm));
		}
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	async toEstablishConnection() {
		if (await this.confirmOnlineStateOrThrow(), !this.connected) {
			if (this.connectPromise) {
				await this.connectPromise;
				return;
			}
			this.connectPromise = this.connect().finally(() => {
				this.connectPromise = void 0;
			}), await this.connectPromise;
		}
	}
}, Ym = class extends Gf {
	constructor(e, t, n, r = tm, i = void 0) {
		super(e, t, n, r), this.core = e, this.logger = t, this.name = n, this.map = /* @__PURE__ */ new Map(), this.version = "0.3", this.cached = [], this.initialized = !1, this.storagePrefix = tm, this.recentlyDeleted = [], this.recentlyDeletedLimit = 200, this.init = async () => {
			this.initialized ||= (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((e) => {
				this.getKey && e !== null && !X(e) ? this.map.set(this.getKey(e), e) : Hd(e) ? this.map.set(e.id, e) : Ud(e) && this.map.set(e.topic, e);
			}), this.cached = [], !0);
		}, this.set = async (e, t) => {
			this.isInitialized(), this.map.has(e) ? await this.update(e, t) : (this.logger.debug("Setting value"), this.logger.trace({
				type: "method",
				method: "set",
				key: e,
				value: t
			}), this.map.set(e, t), await this.persist());
		}, this.get = (e) => (this.isInitialized(), this.logger.debug("Getting value"), this.logger.trace({
			type: "method",
			method: "get",
			key: e
		}), this.getData(e)), this.getAll = (e) => (this.isInitialized(), e ? this.values.filter((t) => Object.keys(e).every((n) => qp(t[n], e[n]))) : this.values), this.update = async (e, t) => {
			this.isInitialized(), this.logger.debug("Updating value"), this.logger.trace({
				type: "method",
				method: "update",
				key: e,
				update: t
			});
			let n = {
				...this.getData(e),
				...t
			};
			this.map.set(e, n), await this.persist();
		}, this.delete = async (e, t) => {
			this.isInitialized(), this.map.has(e) && (this.logger.debug("Deleting value"), this.logger.trace({
				type: "method",
				method: "delete",
				key: e,
				reason: t
			}), this.map.delete(e), this.addToRecentlyDeleted(e), await this.persist());
		}, this.logger = I(t, this.name), this.storagePrefix = r, this.getKey = i;
	}
	get context() {
		return A(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.map.size;
	}
	get keys() {
		return Array.from(this.map.keys());
	}
	get values() {
		return Array.from(this.map.values());
	}
	addToRecentlyDeleted(e) {
		this.recentlyDeleted.push(e), this.recentlyDeleted.length >= this.recentlyDeletedLimit && this.recentlyDeleted.splice(0, this.recentlyDeletedLimit / 2);
	}
	async setDataStore(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getDataStore() {
		return await this.core.storage.getItem(this.storageKey);
	}
	getData(e) {
		let t = this.map.get(e);
		if (!t) {
			if (this.recentlyDeleted.includes(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `Record was recently deleted - ${this.name}: ${e}`);
				throw this.logger.error(t), Error(t);
			}
			let { message: t } = K("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw this.logger.error(t), Error(t);
		}
		return t;
	}
	async persist() {
		await this.setDataStore(this.values);
	}
	async restore() {
		try {
			let e = await this.getDataStore();
			if (typeof e > "u" || !e.length) return;
			if (this.map.size) {
				let { message: e } = K("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored value for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				value: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore value for ${this.name}`), this.logger.error(e);
		}
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, Xm = class {
	constructor(e, t) {
		this.core = e, this.logger = t, this.name = ym, this.version = "0.3", this.events = new Ee.default(), this.initialized = !1, this.storagePrefix = tm, this.ignoredPayloadTypes = [1], this.registeredMethods = [], this.init = async () => {
			this.initialized || (await this.pairings.init(), await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.initialized = !0, this.logger.trace("Initialized"));
		}, this.register = ({ methods: e }) => {
			this.isInitialized(), this.registeredMethods = [.../* @__PURE__ */ new Set([...this.registeredMethods, ...e])];
		}, this.create = async (e) => {
			this.isInitialized();
			let t = Yu(), n = await this.core.crypto.setSymKey(t), r = J(z.FIVE_MINUTES), i = { protocol: "irn" }, a = {
				topic: n,
				expiry: r,
				relay: i,
				active: !1,
				methods: e?.methods
			}, o = xd({
				protocol: this.core.protocol,
				version: this.core.version,
				topic: n,
				symKey: t,
				relay: i,
				expiryTimestamp: r,
				methods: e?.methods
			});
			return this.events.emit(xm.create, a), this.core.expirer.set(n, r), await this.pairings.set(n, a), await this.core.relayer.subscribe(n, {
				transportType: e?.transportType,
				internal: e?.internal
			}), {
				topic: n,
				uri: o
			};
		}, this.pair = async (e) => {
			this.isInitialized();
			let t = this.core.eventClient.createEvent({ properties: {
				topic: e?.uri,
				trace: [Nm.pairing_started]
			} });
			this.isValidPair(e, t);
			let { topic: n, symKey: r, relay: i, expiryTimestamp: a, methods: o } = vd(e.uri);
			t.props.properties.topic = n, t.addTrace(Nm.pairing_uri_validation_success), t.addTrace(Nm.pairing_uri_not_expired);
			let s;
			if (this.pairings.keys.includes(n)) {
				if (s = this.pairings.get(n), t.addTrace(Nm.existing_pairing), s.active) throw t.setError(Pm.active_pairing_already_exists), /* @__PURE__ */ Error(`Pairing already exists: ${n}. Please try again with a new connection URI.`);
				t.addTrace(Nm.pairing_not_expired);
			}
			let c = a || J(z.FIVE_MINUTES), l = {
				topic: n,
				relay: i,
				expiry: c,
				active: !1,
				methods: o
			};
			this.core.expirer.set(n, c), await this.pairings.set(n, l), t.addTrace(Nm.store_new_pairing), e.activatePairing && await this.activate({ topic: n }), this.events.emit(xm.create, l), t.addTrace(Nm.emit_inactive_pairing), this.core.crypto.keychain.has(n) || await this.core.crypto.setSymKey(r, n), t.addTrace(Nm.subscribing_pairing_topic);
			try {
				await this.core.relayer.confirmOnlineStateOrThrow();
			} catch {
				t.setError(Pm.no_internet_connection);
			}
			try {
				await this.core.relayer.subscribe(n, { relay: i });
			} catch (e) {
				throw t.setError(Pm.subscribe_pairing_topic_failure), e;
			}
			return t.addTrace(Nm.subscribe_pairing_topic_success), l;
		}, this.activate = async ({ topic: e }) => {
			this.isInitialized();
			let t = J(z.FIVE_MINUTES);
			this.core.expirer.set(e, t), await this.pairings.update(e, {
				active: !0,
				expiry: t
			});
		}, this.ping = async (e) => {
			this.isInitialized(), await this.isValidPing(e), this.logger.warn("ping() is deprecated and will be removed in the next major release.");
			let { topic: t } = e;
			if (this.pairings.keys.includes(t)) {
				let e = await this.sendRequest(t, "wc_pairingPing", {}), { done: n, resolve: r, reject: i } = yl();
				this.events.once(Y("pairing_ping", e), ({ error: e }) => {
					e ? i(e) : r();
				}), await n();
			}
		}, this.updateExpiry = async ({ topic: e, expiry: t }) => {
			this.isInitialized(), await this.pairings.update(e, { expiry: t });
		}, this.updateMetadata = async ({ topic: e, metadata: t }) => {
			this.isInitialized(), await this.pairings.update(e, { peerMetadata: t });
		}, this.getPairings = () => (this.isInitialized(), this.pairings.values), this.disconnect = async (e) => {
			this.isInitialized(), await this.isValidDisconnect(e);
			let { topic: t } = e;
			this.pairings.keys.includes(t) && (await this.sendRequest(t, "wc_pairingDelete", q("USER_DISCONNECTED")), await this.deletePairing(t));
		}, this.formatUriFromPairing = (e) => {
			this.isInitialized();
			let { topic: t, relay: n, expiry: r, methods: i } = e, a = this.core.crypto.keychain.get(t);
			return xd({
				protocol: this.core.protocol,
				version: this.core.version,
				topic: t,
				symKey: a,
				relay: n,
				expiryTimestamp: r,
				methods: i
			});
		}, this.sendRequest = async (e, t, n) => {
			let r = i(t, n), a = await this.core.crypto.encode(e, r), o = bm[t].req;
			return this.core.history.set(e, r), this.core.relayer.publish(e, a, o), r.id;
		}, this.sendResult = async (e, t, n) => {
			let r = a(e, n), i = await this.core.crypto.encode(t, r), o = bm[(await this.core.history.get(t, e)).request.method].res;
			await this.core.relayer.publish(t, i, o), await this.core.history.resolve(r);
		}, this.sendError = async (e, t, n) => {
			let r = m(e, n), i = await this.core.crypto.encode(t, r), a = (await this.core.history.get(t, e)).request.method, o = bm[a] ? bm[a].res : bm.unregistered_method.res;
			await this.core.relayer.publish(t, i, o), await this.core.history.resolve(r);
		}, this.deletePairing = async (e, t) => {
			await this.core.relayer.unsubscribe(e), await Promise.all([
				this.pairings.delete(e, q("USER_DISCONNECTED")),
				this.core.crypto.deleteSymKey(e),
				t ? Promise.resolve() : this.core.expirer.del(e)
			]);
		}, this.cleanup = async () => {
			let e = this.pairings.getAll().filter((e) => Tl(e.expiry));
			await Promise.all(e.map((e) => this.deletePairing(e.topic)));
		}, this.onRelayEventRequest = async (e) => {
			let { topic: t, payload: n } = e;
			switch (n.method) {
				case "wc_pairingPing": return await this.onPairingPingRequest(t, n);
				case "wc_pairingDelete": return await this.onPairingDeleteRequest(t, n);
				default: return await this.onUnknownRpcMethodRequest(t, n);
			}
		}, this.onRelayEventResponse = async (e) => {
			let { topic: t, payload: n } = e, r = (await this.core.history.get(t, n.id)).request.method;
			return r === "wc_pairingPing" ? this.onPairingPingResponse(t, n) : this.onUnknownRpcMethodResponse(r);
		}, this.onPairingPingRequest = async (e, t) => {
			let { id: n } = t;
			try {
				this.isValidPing({ topic: e }), await this.sendResult(n, e, !0), this.events.emit(xm.ping, {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError(n, e, t), this.logger.error(t);
			}
		}, this.onPairingPingResponse = (e, t) => {
			let { id: n } = t;
			setTimeout(() => {
				f(t) ? this.events.emit(Y("pairing_ping", n), {}) : s(t) && this.events.emit(Y("pairing_ping", n), { error: t.error });
			}, 500);
		}, this.onPairingDeleteRequest = async (e, t) => {
			let { id: n } = t;
			try {
				this.isValidDisconnect({ topic: e }), await this.deletePairing(e), this.events.emit(xm.delete, {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError(n, e, t), this.logger.error(t);
			}
		}, this.onUnknownRpcMethodRequest = async (e, t) => {
			let { id: n, method: r } = t;
			try {
				if (this.registeredMethods.includes(r)) return;
				let t = q("WC_METHOD_UNSUPPORTED", r);
				await this.sendError(n, e, t), this.logger.error(t);
			} catch (t) {
				await this.sendError(n, e, t), this.logger.error(t);
			}
		}, this.onUnknownRpcMethodResponse = (e) => {
			this.registeredMethods.includes(e) || this.logger.error(q("WC_METHOD_UNSUPPORTED", e));
		}, this.isValidPair = (e, t) => {
			if (!rf(e)) {
				let { message: n } = K("MISSING_OR_INVALID", `pair() params: ${e}`);
				throw t.setError(Pm.malformed_pairing_uri), Error(n);
			}
			if (!Vd(e.uri)) {
				let { message: n } = K("MISSING_OR_INVALID", `pair() uri: ${e.uri}`);
				throw t.setError(Pm.malformed_pairing_uri), Error(n);
			}
			let n = vd(e?.uri);
			if (!n?.relay?.protocol) {
				let { message: e } = K("MISSING_OR_INVALID", "pair() uri#relay-protocol");
				throw t.setError(Pm.malformed_pairing_uri), Error(e);
			}
			if (!n?.symKey) {
				let { message: e } = K("MISSING_OR_INVALID", "pair() uri#symKey");
				throw t.setError(Pm.malformed_pairing_uri), Error(e);
			}
			if (n?.expiryTimestamp && (0, z.toMiliseconds)(n?.expiryTimestamp) < Date.now()) {
				t.setError(Pm.pairing_expired);
				let { message: e } = K("EXPIRED", "pair() URI has expired. Please try again with a new connection URI.");
				throw Error(e);
			}
		}, this.isValidPing = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `ping() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidPairingTopic(t);
		}, this.isValidDisconnect = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `disconnect() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidPairingTopic(t);
		}, this.isValidPairingTopic = async (e) => {
			if (!Z(e, !1)) {
				let { message: t } = K("MISSING_OR_INVALID", `pairing topic should be a string: ${e}`);
				throw Error(t);
			}
			if (!this.pairings.keys.includes(e)) {
				let { message: t } = K("NO_MATCHING_KEY", `pairing topic doesn't exist: ${e}`);
				throw Error(t);
			}
			if (Tl(this.pairings.get(e).expiry)) {
				await this.deletePairing(e);
				let { message: t } = K("EXPIRED", `pairing topic: ${e}`);
				throw Error(t);
			}
		}, this.core = e, this.logger = I(t, this.name), this.pairings = new Ym(this.core, this.logger, this.name, this.storagePrefix);
	}
	get context() {
		return A(this.logger);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	registerRelayerEvents() {
		this.core.relayer.on(Q.message, async (e) => {
			let { topic: t, message: r, transportType: i } = e;
			if (this.pairings.keys.includes(t) && i !== $.link_mode) {
				try {
					if (this.core.crypto.getPayloadType(r, "base64url") === 2) {
						this.logger.warn(`registerRelayerEvents() -> non-link mode TYPE_2 payload ignored: ${r}`);
						return;
					}
				} catch {}
				if (!this.ignoredPayloadTypes.includes(this.core.crypto.getPayloadType(r))) try {
					let e = await this.core.crypto.decode(t, r);
					n(e) ? (this.core.history.set(t, e), await this.onRelayEventRequest({
						topic: t,
						payload: e
					})) : u(e) && (await this.core.history.resolve(e), await this.onRelayEventResponse({
						topic: t,
						payload: e
					}), this.core.history.delete(t, e.id)), await this.core.relayer.messages.ack(t, r);
				} catch (e) {
					this.logger.error(e);
				}
			}
		});
	}
	registerExpirerEvents() {
		this.core.expirer.on(Tm.expired, async (e) => {
			let { topic: t } = wl(e.target);
			t && this.pairings.keys.includes(t) && (await this.deletePairing(t, !0), this.events.emit(xm.expire, { topic: t }));
		});
	}
}, Zm = class extends Vf {
	constructor(e, t) {
		super(e, t), this.core = e, this.logger = t, this.records = /* @__PURE__ */ new Map(), this.events = new Ee.EventEmitter(), this.name = Cm, this.version = "0.3", this.cached = [], this.initialized = !1, this.storagePrefix = tm, this.init = async () => {
			this.initialized ||= (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((e) => this.records.set(e.id, e)), this.cached = [], this.registerEventListeners(), !0);
		}, this.set = (e, t, n) => {
			if (this.isInitialized(), this.logger.debug("Setting JSON-RPC request history record"), this.logger.trace({
				type: "method",
				method: "set",
				topic: e,
				request: t,
				chainId: n
			}), this.records.has(t.id)) return;
			let r = {
				id: t.id,
				topic: e,
				request: {
					method: t.method,
					params: t.params || null
				},
				chainId: n,
				expiry: J(z.THIRTY_DAYS)
			};
			this.records.set(r.id, r), this.persist(), this.events.emit(Sm.created, r);
		}, this.resolve = async (e) => {
			if (this.isInitialized(), this.logger.debug("Updating JSON-RPC response history record"), this.logger.trace({
				type: "method",
				method: "update",
				response: e
			}), !this.records.has(e.id)) return;
			let t = await this.getRecord(e.id);
			typeof t.response < "u" || (t.response = s(e) ? { error: e.error } : { result: e.result }, this.records.set(t.id, t), this.persist(), this.events.emit(Sm.updated, t));
		}, this.get = async (e, t) => (this.isInitialized(), this.logger.debug("Getting record"), this.logger.trace({
			type: "method",
			method: "get",
			topic: e,
			id: t
		}), await this.getRecord(t)), this.delete = (e, t) => {
			this.isInitialized(), this.logger.debug("Deleting record"), this.logger.trace({
				type: "method",
				method: "delete",
				id: t
			}), this.values.forEach((n) => {
				if (n.topic === e) {
					if (typeof t < "u" && n.id !== t) return;
					this.records.delete(n.id), this.events.emit(Sm.deleted, n);
				}
			}), this.persist();
		}, this.exists = async (e, t) => (this.isInitialized(), this.records.has(t) ? (await this.getRecord(t)).topic === e : !1), this.on = (e, t) => {
			this.events.on(e, t);
		}, this.once = (e, t) => {
			this.events.once(e, t);
		}, this.off = (e, t) => {
			this.events.off(e, t);
		}, this.removeListener = (e, t) => {
			this.events.removeListener(e, t);
		}, this.logger = I(t, this.name);
	}
	get context() {
		return A(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get size() {
		return this.records.size;
	}
	get keys() {
		return Array.from(this.records.keys());
	}
	get values() {
		return Array.from(this.records.values());
	}
	get pending() {
		let e = [];
		return this.values.forEach((t) => {
			if (typeof t.response < "u") return;
			let n = {
				topic: t.topic,
				request: i(t.request.method, t.request.params, t.id),
				chainId: t.chainId
			};
			return e.push(n);
		}), e;
	}
	async setJsonRpcRecords(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getJsonRpcRecords() {
		return await this.core.storage.getItem(this.storageKey);
	}
	getRecord(e) {
		this.isInitialized();
		let t = this.records.get(e);
		if (!t) {
			let { message: t } = K("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw Error(t);
		}
		return t;
	}
	async persist() {
		await this.setJsonRpcRecords(this.values), this.events.emit(Sm.sync);
	}
	async restore() {
		try {
			let e = await this.getJsonRpcRecords();
			if (typeof e > "u" || !e.length) return;
			if (this.records.size) {
				let { message: e } = K("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				records: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(e);
		}
	}
	registerEventListeners() {
		this.events.on(Sm.created, (e) => {
			let t = Sm.created;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.events.on(Sm.updated, (e) => {
			let t = Sm.updated;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.events.on(Sm.deleted, (e) => {
			let t = Sm.deleted;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.core.heartbeat.on(k.pulse, () => {
			this.cleanup();
		});
	}
	cleanup() {
		try {
			this.isInitialized();
			let e = !1;
			this.records.forEach((t) => {
				(0, z.toMiliseconds)(t.expiry || 0) - Date.now() <= 0 && (this.logger.info(`Deleting expired history log: ${t.id}`), this.records.delete(t.id), this.events.emit(Sm.deleted, t, !1), e = !0);
			}), e && this.persist();
		} catch (e) {
			this.logger.warn(e);
		}
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, Qm = class extends qf {
	constructor(e, t) {
		super(e, t), this.core = e, this.logger = t, this.expirations = /* @__PURE__ */ new Map(), this.events = new Ee.EventEmitter(), this.name = wm, this.version = "0.3", this.cached = [], this.initialized = !1, this.storagePrefix = tm, this.init = async () => {
			this.initialized ||= (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((e) => this.expirations.set(e.target, e)), this.cached = [], this.registerEventListeners(), !0);
		}, this.has = (e) => {
			try {
				let t = this.formatTarget(e);
				return typeof this.getExpiration(t) < "u";
			} catch {
				return !1;
			}
		}, this.set = (e, t) => {
			this.isInitialized();
			let n = this.formatTarget(e), r = {
				target: n,
				expiry: t
			};
			this.expirations.set(n, r), this.checkExpiry(n, r), this.events.emit(Tm.created, {
				target: n,
				expiration: r
			});
		}, this.get = (e) => {
			this.isInitialized();
			let t = this.formatTarget(e);
			return this.getExpiration(t);
		}, this.del = (e) => {
			if (this.isInitialized(), this.has(e)) {
				let t = this.formatTarget(e), n = this.getExpiration(t);
				this.expirations.delete(t), this.events.emit(Tm.deleted, {
					target: t,
					expiration: n
				});
			}
		}, this.on = (e, t) => {
			this.events.on(e, t);
		}, this.once = (e, t) => {
			this.events.once(e, t);
		}, this.off = (e, t) => {
			this.events.off(e, t);
		}, this.removeListener = (e, t) => {
			this.events.removeListener(e, t);
		}, this.logger = I(t, this.name);
	}
	get context() {
		return A(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.expirations.size;
	}
	get keys() {
		return Array.from(this.expirations.keys());
	}
	get values() {
		return Array.from(this.expirations.values());
	}
	formatTarget(e) {
		if (typeof e == "string") return Sl(e);
		if (typeof e == "number") return Cl(e);
		let { message: t } = K("UNKNOWN_TYPE", `Target type: ${typeof e}`);
		throw Error(t);
	}
	async setExpirations(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getExpirations() {
		return await this.core.storage.getItem(this.storageKey);
	}
	async persist() {
		await this.setExpirations(this.values), this.events.emit(Tm.sync);
	}
	async restore() {
		try {
			let e = await this.getExpirations();
			if (typeof e > "u" || !e.length) return;
			if (this.expirations.size) {
				let { message: e } = K("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored expirations for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				expirations: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore expirations for ${this.name}`), this.logger.error(e);
		}
	}
	getExpiration(e) {
		let t = this.expirations.get(e);
		if (!t) {
			let { message: t } = K("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw this.logger.warn(t), Error(t);
		}
		return t;
	}
	checkExpiry(e, t) {
		let { expiry: n } = t;
		(0, z.toMiliseconds)(n) - Date.now() <= 0 && this.expire(e, t);
	}
	expire(e, t) {
		this.expirations.delete(e), this.events.emit(Tm.expired, {
			target: e,
			expiration: t
		});
	}
	checkExpirations() {
		this.core.relayer.connected && this.expirations.forEach((e, t) => this.checkExpiry(t, e));
	}
	registerEventListeners() {
		this.core.heartbeat.on(k.pulse, () => this.checkExpirations()), this.events.on(Tm.created, (e) => {
			let t = Tm.created;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		}), this.events.on(Tm.expired, (e) => {
			let t = Tm.expired;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		}), this.events.on(Tm.deleted, (e) => {
			let t = Tm.deleted;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		});
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, $m = class extends Jf {
	constructor(e, t, n) {
		super(e, t, n), this.core = e, this.logger = t, this.store = n, this.name = Em, this.verifyUrlV3 = km, this.storagePrefix = tm, this.version = 2, this.init = async () => {
			this.isDevEnv || (this.publicKey = await this.store.getItem(this.storeKey), this.publicKey && (0, z.toMiliseconds)(this.publicKey?.expiresAt) < Date.now() && (this.logger.debug("verify v2 public key expired"), await this.removePublicKey()));
		}, this.register = async (e) => {
			if (!ol() || this.isDevEnv) return;
			let t = window.location.origin, { id: n, decryptedId: r } = e, i = `${this.verifyUrlV3}/attestation?projectId=${this.core.projectId}&origin=${t}&id=${n}&decryptedId=${r}`;
			try {
				let e = (0, De.getDocument)(), t = this.startAbortTimer(z.ONE_SECOND * 5), r = await new Promise((r, a) => {
					let o = () => {
						window.removeEventListener("message", c), e.body.removeChild(s), a("attestation aborted");
					};
					this.abortController.signal.addEventListener("abort", o);
					let s = e.createElement("iframe");
					s.src = i, s.style.display = "none", s.addEventListener("error", o, { signal: this.abortController.signal });
					let c = (i) => {
						if (i.data && typeof i.data == "string") try {
							let a = JSON.parse(i.data);
							if (a.type === "verify_attestation") {
								if (O(a.attestation).payload.id !== n) return;
								clearInterval(t), e.body.removeChild(s), this.abortController.signal.removeEventListener("abort", o), window.removeEventListener("message", c), r(a.attestation === null ? "" : a.attestation);
							}
						} catch (e) {
							this.logger.warn(e);
						}
					};
					e.body.appendChild(s), window.addEventListener("message", c, { signal: this.abortController.signal });
				});
				return this.logger.debug(r, "jwt attestation"), r;
			} catch (e) {
				this.logger.warn(e);
			}
			return "";
		}, this.resolve = async (e) => {
			if (this.isDevEnv) return "";
			let { attestationId: t, hash: n, encryptedId: r } = e;
			if (t === "") {
				this.logger.debug("resolve: attestationId is empty, skipping");
				return;
			}
			if (t) {
				if (O(t).payload.id !== r) return;
				let e = await this.isValidJwtAttestation(t);
				if (e) {
					if (!e.isVerified) {
						this.logger.warn("resolve: jwt attestation: origin url not verified");
						return;
					}
					return e;
				}
			}
			if (!n) return;
			let i = this.getVerifyUrl(e?.verifyUrl);
			return this.fetchAttestation(n, i);
		}, this.fetchAttestation = async (e, t) => {
			this.logger.debug(`resolving attestation: ${e} from url: ${t}`);
			let n = this.startAbortTimer(z.ONE_SECOND * 5), r = await fetch(`${t}/attestation/${e}?v2Supported=true`, { signal: this.abortController.signal });
			return clearTimeout(n), r.status === 200 ? await r.json() : void 0;
		}, this.getVerifyUrl = (e) => {
			let t = e || "https://verify.walletconnect.org";
			return Am.includes(t) || (this.logger.info(`verify url: ${t}, not included in trusted list, assigning default: https://verify.walletconnect.org`), t = "https://verify.walletconnect.org"), t;
		}, this.fetchPublicKey = async () => {
			try {
				this.logger.debug(`fetching public key from: ${this.verifyUrlV3}`);
				let e = this.startAbortTimer(z.FIVE_SECONDS), t = await fetch(`${this.verifyUrlV3}/public-key`, { signal: this.abortController.signal });
				return clearTimeout(e), await t.json();
			} catch (e) {
				this.logger.warn(e);
			}
		}, this.persistPublicKey = async (e) => {
			this.logger.debug(e, "persisting public key to local storage"), await this.store.setItem(this.storeKey, e), this.publicKey = e;
		}, this.removePublicKey = async () => {
			this.logger.debug("removing verify v2 public key from storage"), await this.store.removeItem(this.storeKey), this.publicKey = void 0;
		}, this.isValidJwtAttestation = async (e) => {
			let t = await this.getPublicKey();
			try {
				if (t) return this.validateAttestation(e, t);
			} catch (e) {
				this.logger.error(e), this.logger.warn("error validating attestation");
			}
			let n = await this.fetchAndPersistPublicKey();
			try {
				if (n) return this.validateAttestation(e, n);
			} catch (e) {
				this.logger.error(e), this.logger.warn("error validating attestation");
			}
		}, this.getPublicKey = async () => this.publicKey ? this.publicKey : await this.fetchAndPersistPublicKey(), this.fetchAndPersistPublicKey = async () => {
			if (this.fetchPromise) return await this.fetchPromise, this.publicKey;
			this.fetchPromise = new Promise(async (e) => {
				let t = await this.fetchPublicKey();
				t && (await this.persistPublicKey(t), e(t));
			});
			let e = await this.fetchPromise;
			return this.fetchPromise = void 0, e;
		}, this.validateAttestation = (e, t) => {
			let n = md(e, t.publicKey), r = {
				hasExpired: (0, z.toMiliseconds)(n.exp) < Date.now(),
				payload: n
			};
			if (r.hasExpired) throw this.logger.warn("resolve: jwt attestation expired"), /* @__PURE__ */ Error("JWT attestation expired");
			return {
				origin: r.payload.origin,
				isScam: r.payload.isScam,
				isVerified: r.payload.isVerified
			};
		}, this.logger = I(t, this.name), this.abortController = new AbortController(), this.isDevEnv = Nl(), this.init();
	}
	get storeKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//verify:public:key";
	}
	get context() {
		return A(this.logger);
	}
	startAbortTimer(e) {
		return this.abortController = new AbortController(), setTimeout(() => this.abortController.abort(), (0, z.toMiliseconds)(e));
	}
}, eh = class extends Yf {
	constructor(e, t) {
		super(e, t), this.projectId = e, this.logger = t, this.context = jm, this.registerDeviceToken = async (e) => {
			let { clientId: t, token: n, notificationType: r, enableEncrypted: i = !1 } = e, a = `${Mm}/${this.projectId}/clients`;
			await fetch(a, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					client_id: t,
					type: r,
					token: n,
					always_raw: i
				})
			});
		}, this.logger = I(t, this.context);
	}
}, th = class extends Xf {
	constructor(e, t, n = !0) {
		super(e, t, n), this.core = e, this.logger = t, this.context = Bm, this.storagePrefix = tm, this.storageVersion = zm, this.events = /* @__PURE__ */ new Map(), this.shouldPersist = !1, this.init = async (e) => {
			if (Nl()) return;
			let t = e?.sdk;
			try {
				let e = {
					eventId: Ml(),
					timestamp: Date.now(),
					domain: this.getAppDomain(),
					props: {
						event: "INIT",
						type: "",
						properties: {
							client_id: await this.core.crypto.getClientId(),
							user_agent: ml(this.core.relayer.protocol, this.core.relayer.version, mm),
							...t?.name && t.version ? {
								sdk_name: t.name,
								sdk_version: t.version
							} : {}
						}
					}
				};
				await this.sendEvent([e]);
			} catch (e) {
				this.logger.warn(e);
			}
		}, this.createEvent = (e) => {
			let { event: t = "ERROR", type: n = "", properties: { topic: r, trace: i } } = e, a = Ml(), o = this.core.projectId || "", s = {
				eventId: a,
				timestamp: Date.now(),
				props: {
					event: t,
					type: n,
					properties: {
						topic: r,
						trace: i
					}
				},
				bundleId: o,
				domain: this.getAppDomain(),
				...this.setMethods(a)
			};
			return this.telemetryEnabled && (this.events.set(a, s), this.shouldPersist = !0), s;
		}, this.getEvent = (e) => {
			let { eventId: t, topic: n } = e;
			if (t) return this.events.get(t);
			let r = Array.from(this.events.values()).find((e) => e.props.properties.topic === n);
			if (r) return {
				...r,
				...this.setMethods(r.eventId)
			};
		}, this.deleteEvent = (e) => {
			let { eventId: t } = e;
			this.events.delete(t), this.shouldPersist = !0;
		}, this.setEventListeners = () => {
			this.core.heartbeat.on(k.pulse, async () => {
				this.shouldPersist && await this.persist(), this.events.forEach((e) => {
					(0, z.fromMiliseconds)(Date.now()) - (0, z.fromMiliseconds)(e.timestamp) > 86400 && (this.events.delete(e.eventId), this.shouldPersist = !0);
				});
			});
		}, this.setMethods = (e) => ({
			addTrace: (t) => this.addTrace(e, t),
			setError: (t) => this.setError(e, t)
		}), this.addTrace = (e, t) => {
			let n = this.events.get(e);
			n && (n.props.properties.trace.push(t), this.events.set(e, n), this.shouldPersist = !0);
		}, this.setError = (e, t) => {
			let n = this.events.get(e);
			n && (n.props.type = t, n.timestamp = Date.now(), this.events.set(e, n), this.shouldPersist = !0);
		}, this.persist = async () => {
			await this.core.storage.setItem(this.storageKey, Array.from(this.events.values())), this.shouldPersist = !1;
		}, this.restore = async () => {
			try {
				let e = await this.core.storage.getItem(this.storageKey) || [];
				if (!e.length) return;
				e.forEach((e) => {
					this.events.set(e.eventId, {
						...e,
						...this.setMethods(e.eventId)
					});
				});
			} catch (e) {
				this.logger.warn(e);
			}
		}, this.submit = async () => {
			if (!this.telemetryEnabled || this.events.size === 0) return;
			let e = [];
			for (let [t, n] of this.events) n.props.type && e.push(n);
			if (e.length !== 0) try {
				if ((await this.sendEvent(e)).ok) for (let t of e) this.events.delete(t.eventId), this.shouldPersist = !0;
			} catch (e) {
				this.logger.warn(e);
			}
		}, this.sendEvent = async (e) => {
			let t = this.getAppDomain() ? "" : "&sp=desktop";
			return await fetch(`${Vm}?projectId=${this.core.projectId}&st=events_sdk&sv=js-${mm}${t}`, {
				method: "POST",
				body: JSON.stringify(e)
			});
		}, this.getAppDomain = () => dl().url, this.logger = I(t, this.context), this.telemetryEnabled = n, n ? this.restore().then(async () => {
			await this.submit(), this.setEventListeners();
		}) : this.persist();
	}
	get storageKey() {
		return this.storagePrefix + this.storageVersion + this.core.customStoragePrefix + "//" + this.context;
	}
}, nh = class e extends Bf {
	constructor(e) {
		super(e), this.protocol = "wc", this.version = 2, this.name = em, this.events = new Ee.EventEmitter(), this.initialized = !1, this.on = (e, t) => this.events.on(e, t), this.once = (e, t) => this.events.once(e, t), this.off = (e, t) => this.events.off(e, t), this.removeListener = (e, t) => this.events.removeListener(e, t), this.dispatchEnvelope = ({ topic: e, message: t, sessionExists: n }) => {
			if (!e || !t) return;
			let r = {
				topic: e,
				message: t,
				publishedAt: Date.now(),
				transportType: $.link_mode
			};
			this.relayer.onLinkMessageEvent(r, { sessionExists: n });
		};
		let t = this.getGlobalCore(e?.customStoragePrefix);
		if (t) try {
			return this.customStoragePrefix = t.customStoragePrefix, this.logger = t.logger, this.heartbeat = t.heartbeat, this.crypto = t.crypto, this.history = t.history, this.expirer = t.expirer, this.storage = t.storage, this.relayer = t.relayer, this.pairing = t.pairing, this.verify = t.verify, this.echoClient = t.echoClient, this.linkModeSupportedApps = t.linkModeSupportedApps, this.eventClient = t.eventClient, this.initialized = t.initialized, this.logChunkController = t.logChunkController, t;
		} catch (e) {
			console.warn("Failed to copy global core", e);
		}
		this.projectId = e?.projectId, this.relayUrl = e?.relayUrl || "wss://relay.walletconnect.org", this.customStoragePrefix = e?.customStoragePrefix ? `:${e.customStoragePrefix}` : "";
		let n = N({
			level: typeof e?.logger == "string" && e.logger ? e.logger : nm.logger,
			name: em
		}), { logger: r, chunkLoggerController: i } = w({
			opts: n,
			maxSizeInBytes: e?.maxLogBlobSizeInBytes,
			loggerOverride: e?.logger
		});
		this.logChunkController = i, this.logChunkController?.downloadLogsBlobInBrowser && (window.downloadLogsBlobInBrowser = async () => {
			this.logChunkController?.downloadLogsBlobInBrowser && this.logChunkController?.downloadLogsBlobInBrowser({ clientId: await this.crypto.getClientId() });
		}), this.logger = I(r, this.name), this.heartbeat = new F(), this.crypto = new Um(this, this.logger, e?.keychain), this.history = new Zm(this, this.logger), this.expirer = new Qm(this, this.logger), this.storage = e?.storage ? e.storage : new M({
			...rm,
			...e?.storageOptions
		}), this.relayer = new Jm({
			core: this,
			logger: this.logger,
			relayUrl: this.relayUrl,
			projectId: this.projectId
		}), this.pairing = new Xm(this, this.logger), this.verify = new $m(this, this.logger, this.storage), this.echoClient = new eh(this.projectId || "", this.logger), this.linkModeSupportedApps = [], this.eventClient = new th(this, this.logger, e?.telemetryEnabled), this.setGlobalCore(this);
	}
	static async init(t) {
		let n = new e(t);
		await n.initialize();
		let r = await n.crypto.getClientId();
		return await n.storage.setItem(gm, r), n;
	}
	get context() {
		return A(this.logger);
	}
	async start() {
		this.initialized || await this.initialize();
	}
	async getLogsBlob() {
		return this.logChunkController?.logsToBlob({ clientId: await this.crypto.getClientId() });
	}
	async addLinkModeSupportedApp(e) {
		this.linkModeSupportedApps.includes(e) || (this.linkModeSupportedApps.push(e), await this.storage.setItem("WALLETCONNECT_LINK_MODE_APPS", this.linkModeSupportedApps));
	}
	async initialize() {
		this.logger.trace("Initialized");
		try {
			await this.crypto.init(), await this.history.init(), await this.expirer.init(), await this.relayer.init(), await this.heartbeat.init(), await this.pairing.init(), this.linkModeSupportedApps = await this.storage.getItem("WALLETCONNECT_LINK_MODE_APPS") || [], this.initialized = !0, this.logger.info("Core Initialization Success");
		} catch (e) {
			throw this.logger.warn(e, `Core Initialization Failure at epoch ${Date.now()}`), this.logger.error(e.message), e;
		}
	}
	getGlobalCore(e = "") {
		try {
			if (this.isGlobalCoreDisabled()) return;
			let t = `_walletConnectCore_${e}`, n = `${t}_count`;
			return globalThis[n] = (globalThis[n] || 0) + 1, globalThis[n] > 1 && console.warn(`WalletConnect Core is already initialized. This is probably a mistake and can lead to unexpected behavior. Init() was called ${globalThis[n]} times.`), globalThis[t];
		} catch (e) {
			console.warn("Failed to get global WalletConnect core", e);
			return;
		}
	}
	setGlobalCore(e) {
		try {
			if (this.isGlobalCoreDisabled()) return;
			let t = `_walletConnectCore_${e.opts?.customStoragePrefix || ""}`;
			globalThis[t] = e;
		} catch (e) {
			console.warn("Failed to set global WalletConnect core", e);
		}
	}
	isGlobalCoreDisabled() {
		try {
			return typeof _ < "u" && _.env.DISABLE_GLOBAL_CORE === "true";
		} catch {
			return !0;
		}
	}
};
// node_modules/@walletconnect/sign-client/dist/index.js
h();
var rh = "client", ih = `wc@2:${rh}:`, ah = {
	name: rh,
	logger: "error",
	controller: !1,
	relayUrl: "wss://relay.walletconnect.org"
}, oh = "WALLETCONNECT_DEEPLINK_CHOICE", sh = "proposal", ch = "Proposal expired", lh = "session", uh = z.SEVEN_DAYS, dh = "engine", fh = {
	wc_sessionPropose: {
		req: {
			ttl: z.FIVE_MINUTES,
			prompt: !0,
			tag: 1100
		},
		res: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1101
		},
		reject: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1120
		},
		autoReject: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1121
		}
	},
	wc_sessionSettle: {
		req: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1102
		},
		res: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1103
		}
	},
	wc_sessionUpdate: {
		req: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1104
		},
		res: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1105
		}
	},
	wc_sessionExtend: {
		req: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1106
		},
		res: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1107
		}
	},
	wc_sessionRequest: {
		req: {
			ttl: z.FIVE_MINUTES * 3,
			prompt: !0,
			tag: 1108
		},
		res: {
			ttl: z.FIVE_MINUTES * 3,
			prompt: !1,
			tag: 1109
		}
	},
	wc_sessionEvent: {
		req: {
			ttl: z.FIVE_MINUTES,
			prompt: !0,
			tag: 1110
		},
		res: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1111
		}
	},
	wc_sessionDelete: {
		req: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1112
		},
		res: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1113
		}
	},
	wc_sessionPing: {
		req: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1114
		},
		res: {
			ttl: z.ONE_DAY,
			prompt: !1,
			tag: 1115
		}
	},
	wc_sessionAuthenticate: {
		req: {
			ttl: z.ONE_HOUR,
			prompt: !0,
			tag: 1116
		},
		res: {
			ttl: z.ONE_HOUR,
			prompt: !1,
			tag: 1117
		},
		reject: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1118
		},
		autoReject: {
			ttl: z.FIVE_MINUTES,
			prompt: !1,
			tag: 1119
		}
	}
}, ph = {
	min: z.FIVE_MINUTES,
	max: z.SEVEN_DAYS
}, mh = {
	idle: "IDLE",
	active: "ACTIVE"
}, hh = {
	eth_sendTransaction: { key: "" },
	eth_sendRawTransaction: { key: "" },
	wallet_sendCalls: { key: "" },
	solana_signTransaction: { key: "signature" },
	solana_signAllTransactions: { key: "transactions" },
	solana_signAndSendTransaction: { key: "signature" },
	sui_signAndExecuteTransaction: { key: "digest" },
	sui_signTransaction: { key: "" },
	hedera_signAndExecuteTransaction: { key: "transactionId" },
	hedera_executeTransaction: { key: "transactionId" },
	near_signTransaction: { key: "" },
	near_signTransactions: { key: "" },
	tron_signTransaction: { key: "txID" },
	xrpl_signTransaction: { key: "" },
	xrpl_signTransactionFor: { key: "" },
	algo_signTxn: { key: "" },
	sendTransfer: { key: "txid" },
	stacks_stxTransfer: { key: "txId" },
	polkadot_signTransaction: { key: "" },
	cosmos_signDirect: { key: "" },
	canton_prepareSignExecute: { key: "" },
	stellar_signXDR: { key: "" },
	stellar_signAndSubmitXDR: { key: "tx_hash" }
}, gh = "request", _h = [
	"wc_sessionPropose",
	"wc_sessionRequest",
	"wc_authRequest",
	"wc_sessionAuthenticate"
], vh = "auth", yh = "authKeys", bh = "pairingTopics", xh = "requests", Sh = `wc@1.5:${vh}:`, Ch = `${Sh}:PUB_KEY`, wh = class extends Qf {
	constructor(e) {
		super(e), this.name = dh, this.events = new Ee.default(), this.initialized = !1, this.requestQueue = {
			state: mh.idle,
			queue: []
		}, this.sessionRequestQueue = {
			state: mh.idle,
			queue: []
		}, this.emittedSessionRequests = new zl({ limit: 500 }), this.requestQueueDelay = z.ONE_SECOND, this.expectedPairingMethodMap = /* @__PURE__ */ new Map(), this.recentlyDeletedMap = /* @__PURE__ */ new Map(), this.recentlyDeletedLimit = 200, this.relayMessageCache = [], this.pendingSessions = /* @__PURE__ */ new Map(), this.init = async () => {
			this.initialized || (await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.registerPairingEvents(), this.registerSubscriptionCleanup(), await this.registerLinkModeListeners(), this.client.core.pairing.register({ methods: Object.keys(fh) }), this.initialized = !0, setTimeout(async () => {
				await this.processPendingMessageEvents(), this.sessionRequestQueue.queue = this.getPendingSessionRequests(), this.processSessionRequestQueue();
			}, (0, z.toMiliseconds)(this.requestQueueDelay)));
		}, this.connect = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			let t = {
				...e,
				requiredNamespaces: e.requiredNamespaces || {},
				optionalNamespaces: e.optionalNamespaces || {}
			};
			await this.isValidConnect(t), t.optionalNamespaces = Pd(t.requiredNamespaces, t.optionalNamespaces), t.requiredNamespaces = {};
			let { pairingTopic: n, requiredNamespaces: r, optionalNamespaces: i, sessionProperties: a, scopedProperties: o, relays: s, authentication: l, walletPay: u } = t, d = l?.[0]?.ttl || fh.wc_sessionPropose.req.ttl || z.FIVE_MINUTES;
			this.validateRequestExpiry(d);
			let f = n, p, m = !1;
			try {
				if (f) {
					let e = this.client.core.pairing.pairings.get(f);
					this.client.logger.warn("connect() with existing pairing topic is deprecated and will be removed in the next major release."), m = e.active;
				}
			} catch (e) {
				throw this.client.logger.error(`connect() -> pairing.get(${f}) failed`), e;
			}
			if (!f || !m) {
				let { topic: e, uri: t } = await this.client.core.pairing.create({ internal: { skipSubscribe: !0 } });
				f = e, p = t;
			}
			if (!f) {
				let { message: e } = K("NO_MATCHING_KEY", `connect() pairing topic: ${f}`);
				throw Error(e);
			}
			let h = await this.client.core.crypto.generateKeyPair(), g = J(d), _ = {
				requiredNamespaces: r,
				optionalNamespaces: i,
				relays: s ?? [{ protocol: "irn" }],
				proposer: {
					publicKey: h,
					metadata: this.client.metadata
				},
				expiryTimestamp: g,
				pairingTopic: f,
				...a && { sessionProperties: a },
				...o && { scopedProperties: o },
				id: c(),
				...(l || u) && { requests: {
					authentication: l?.map((e) => {
						let { domain: t, chains: n, nonce: r, uri: i, exp: a, nbf: o, type: s, statement: c, requestId: l, resources: u, signatureTypes: d } = e;
						return {
							domain: t,
							chains: n,
							nonce: r,
							type: s ?? "caip122",
							aud: i,
							version: "1",
							iat: (/* @__PURE__ */ new Date()).toISOString(),
							exp: a,
							nbf: o,
							statement: c,
							requestId: l,
							resources: u,
							signatureTypes: d
						};
					}),
					walletPay: u
				} }
			}, v = Y("session_connect", _.id), { reject: y, resolve: b, done: x } = yl(d, ch), S = ({ id: e }) => {
				if (e === _.id) {
					this.client.events.off("proposal_expire", S);
					let e = this.pendingSessions.get(_.id);
					if (e) {
						let { sessionTopic: t, publicKey: n } = e;
						Promise.all([
							this.client.core.relayer.unsubscribe(t),
							this.client.core.crypto.keychain.has(t) ? this.client.core.crypto.deleteSymKey(t) : Promise.resolve(),
							this.client.core.crypto.keychain.has(n) ? this.client.core.crypto.deleteKeyPair(n) : Promise.resolve()
						]).catch((e) => this.client.logger.warn(e));
					}
					this.pendingSessions.delete(_.id), this.events.emit(v, { error: {
						message: ch,
						code: 0
					} });
				}
			};
			return this.client.events.on("proposal_expire", S), this.events.once(v, ({ error: e, session: t }) => {
				this.client.events.off("proposal_expire", S), e ? y(e) : t && b(t);
			}), await this.setProposal(_.id, _), await this.sendProposeSession({
				proposal: _,
				publishOpts: {
					internal: { throwOnFailedPublish: !0 },
					tvf: { correlationId: _.id }
				}
			}).catch((e) => {
				throw this.deleteProposal(_.id), e;
			}), {
				uri: p,
				approval: x
			};
		}, this.pair = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				return await this.client.core.pairing.pair(e);
			} catch (e) {
				throw this.client.logger.error("pair() failed"), e;
			}
		}, this.approve = async (e) => {
			let t = this.client.core.eventClient.createEvent({ properties: {
				topic: e?.id?.toString(),
				trace: [Fm.session_approve_started]
			} });
			try {
				this.isInitialized(), await this.confirmOnlineStateOrThrow();
			} catch (e) {
				throw t.setError(Im.no_internet_connection), e;
			}
			try {
				await this.isValidProposalId(e?.id);
			} catch (n) {
				throw this.client.logger.error(`approve() -> proposal.get(${e?.id}) failed`), t.setError(Im.proposal_not_found), n;
			}
			try {
				await this.isValidApprove(e);
			} catch (e) {
				throw this.client.logger.error("approve() -> isValidApprove() failed"), t.setError(Im.session_approve_namespace_validation_failure), e;
			}
			let { id: n, relayProtocol: r, namespaces: i, sessionProperties: a, scopedProperties: o, sessionConfig: s, proposalRequestsResponses: c } = e, l = this.client.proposal.get(n);
			this.client.core.eventClient.deleteEvent({ eventId: t.eventId });
			let { pairingTopic: u, proposer: d, requiredNamespaces: f, optionalNamespaces: p } = l, m = this.client.core.eventClient?.getEvent({ topic: u });
			m ||= this.client.core.eventClient?.createEvent({
				type: Fm.session_approve_started,
				properties: {
					topic: u,
					trace: [Fm.session_approve_started, Fm.session_namespaces_validation_success]
				}
			});
			let h = await this.client.core.crypto.generateKeyPair(), g = d.publicKey, _ = await this.client.core.crypto.generateSharedKey(h, g), v = {
				relay: { protocol: r ?? "irn" },
				namespaces: i,
				controller: {
					publicKey: h,
					metadata: this.client.metadata
				},
				expiry: J(uh),
				...a && { sessionProperties: a },
				...o && { scopedProperties: o },
				...s && { sessionConfig: s },
				proposalRequestsResponses: c
			}, y = $.relay;
			m.addTrace(Fm.subscribing_session_topic);
			try {
				await this.client.core.relayer.subscribe(_, {
					transportType: y,
					internal: { skipSubscribe: !0 }
				});
			} catch (e) {
				throw m.setError(Im.subscribe_session_topic_failure), e;
			}
			m.addTrace(Fm.subscribe_session_topic_success);
			let b = {
				...v,
				topic: _,
				requiredNamespaces: f,
				optionalNamespaces: p,
				pairingTopic: u,
				acknowledged: !1,
				self: v.controller,
				peer: {
					publicKey: d.publicKey,
					metadata: d.metadata
				},
				controller: h,
				transportType: $.relay,
				authentication: c?.authentication,
				walletPayResult: c?.walletPay
			};
			await this.client.session.set(_, b), m.addTrace(Fm.store_session);
			try {
				await this.sendApproveSession({
					sessionTopic: _,
					proposal: l,
					pairingProposalResponse: {
						relay: { protocol: r ?? "irn" },
						responderPublicKey: h
					},
					sessionSettleRequest: v,
					publishOpts: {
						internal: { throwOnFailedPublish: !0 },
						tvf: {
							correlationId: n,
							...this.getTVFApproveParams(b)
						}
					}
				}), m.addTrace(Fm.session_approve_publish_success);
			} catch (e) {
				throw this.client.logger.error(e), this.client.session.delete(_, q("USER_DISCONNECTED")), await this.client.core.relayer.unsubscribe(_), e;
			}
			return this.client.core.eventClient.deleteEvent({ eventId: m.eventId }), await this.client.core.pairing.updateMetadata({
				topic: u,
				metadata: d.metadata
			}), await this.deleteProposal(n), await this.client.core.pairing.activate({ topic: u }), await this.setExpiry(_, J(uh)), {
				topic: _,
				acknowledged: () => Promise.resolve(this.client.session.get(_))
			};
		}, this.reject = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidReject(e);
			} catch (e) {
				throw this.client.logger.error("reject() -> isValidReject() failed"), e;
			}
			let { id: t, reason: n } = e, r;
			try {
				r = this.client.proposal.get(t).pairingTopic;
			} catch (e) {
				throw this.client.logger.error(`reject() -> proposal.get(${t}) failed`), e;
			}
			r && await this.sendError({
				id: t,
				topic: r,
				error: n,
				rpcOpts: fh.wc_sessionPropose.reject
			}), await this.deleteProposal(t);
		}, this.update = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidUpdate(e);
			} catch (e) {
				throw this.client.logger.error("update() -> isValidUpdate() failed"), e;
			}
			let { topic: t, namespaces: n } = e, r = this.client.session.get(t);
			if (r.self.publicKey !== r.controller) {
				let { message: e } = q("UNAUTHORIZED_UPDATE_REQUEST");
				throw Error(e);
			}
			let { done: i, resolve: a, reject: o } = yl(z.FIVE_MINUTES, "Session update request expired without receiving any acknowledgement"), s = c(), l = d().toString(), u = this.client.session.get(t).namespaces;
			return this.events.once(Y("session_update", s), ({ error: e }) => {
				e ? o(e) : a();
			}), await this.client.session.update(t, { namespaces: n }), await this.sendRequest({
				topic: t,
				method: "wc_sessionUpdate",
				params: { namespaces: n },
				throwOnFailedPublish: !0,
				clientRpcId: s,
				relayRpcId: l
			}).catch((e) => {
				this.client.logger.error(e), this.client.session.update(t, { namespaces: u }), o(e);
			}), { acknowledged: i };
		}, this.extend = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidExtend(e);
			} catch (e) {
				throw this.client.logger.error("extend() -> isValidExtend() failed"), e;
			}
			let { topic: t } = e, n = c(), { done: r, resolve: i, reject: a } = yl(z.FIVE_MINUTES, "Session extend request expired without receiving any acknowledgement");
			return this.events.once(Y("session_extend", n), ({ error: e }) => {
				e ? a(e) : i();
			}), await this.setExpiry(t, J(uh)), this.sendRequest({
				topic: t,
				method: "wc_sessionExtend",
				params: {},
				clientRpcId: n,
				throwOnFailedPublish: !0
			}).catch((e) => {
				a(e);
			}), { acknowledged: r };
		}, this.request = async (e) => {
			this.isInitialized();
			try {
				await this.isValidRequest(e);
			} catch (e) {
				throw this.client.logger.error("request() -> isValidRequest() failed"), e;
			}
			let { chainId: t, request: n, topic: r, expiry: i = fh.wc_sessionRequest.req.ttl } = e, a = this.client.session.get(r);
			a?.transportType === $.relay && await this.confirmOnlineStateOrThrow();
			let o = c(), s = d().toString(), { done: l, resolve: u, reject: f } = yl(i, "Request expired. Please try again.");
			this.events.once(Y("session_request", o), ({ error: e, result: t }) => {
				e ? f(e) : u(t);
			});
			let p = "wc_sessionRequest", m = this.getAppLinkIfEnabled(a.peer.metadata, a.transportType);
			if (m) return await this.sendRequest({
				clientRpcId: o,
				relayRpcId: s,
				topic: r,
				method: p,
				params: {
					request: {
						...n,
						expiryTimestamp: J(i)
					},
					chainId: t
				},
				expiry: i,
				throwOnFailedPublish: !0,
				appLink: m
			}).catch((e) => f(e)), this.client.events.emit("session_request_sent", {
				topic: r,
				request: n,
				chainId: t,
				id: o
			}), await l();
			let h = {
				request: {
					...n,
					expiryTimestamp: J(i)
				},
				chainId: t
			};
			return await Promise.all([
				new Promise(async (e) => {
					await this.sendRequest({
						clientRpcId: o,
						relayRpcId: s,
						topic: r,
						method: p,
						params: h,
						expiry: i,
						throwOnFailedPublish: !0,
						tvf: this.getTVFParams(o, h)
					}).catch((e) => f(e)), this.client.events.emit("session_request_sent", {
						topic: r,
						request: n,
						chainId: t,
						id: o
					}), e();
				}),
				new Promise(async (e) => {
					if (!a.sessionConfig?.disableDeepLink) {
						let e = await Al(this.client.core.storage, oh);
						await Dl({
							id: o,
							topic: r,
							wcDeepLink: e
						});
					}
					e();
				}),
				l()
			]).then((e) => e[2]);
		}, this.respond = async (e) => {
			this.isInitialized();
			let t = this.client.core.eventClient.createEvent({ properties: {
				topic: e?.topic || e?.response?.id?.toString(),
				trace: [Fm.session_request_response_started]
			} });
			try {
				await this.isValidRespond(e);
			} catch (e) {
				throw t.addTrace(e?.message), t.setError(Im.session_request_response_validation_failure), e;
			}
			t.addTrace(Fm.session_request_response_validation_success);
			let { topic: n, response: r } = e, { id: i } = r, a = this.client.session.get(n);
			a.transportType === $.relay && await this.confirmOnlineStateOrThrow();
			let o = this.getAppLinkIfEnabled(a.peer.metadata, a.transportType);
			try {
				t.addTrace(Fm.session_request_response_publish_started), f(r) ? await this.sendResult({
					id: i,
					topic: n,
					result: r.result,
					throwOnFailedPublish: !0,
					appLink: o
				}) : s(r) && await this.sendError({
					id: i,
					topic: n,
					error: r.error,
					appLink: o
				}), this.cleanupAfterResponse(e);
			} catch (e) {
				throw t.addTrace(e?.message), t.setError(Im.session_request_response_publish_failure), e;
			}
		}, this.ping = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidPing(e);
			} catch (e) {
				throw this.client.logger.error("ping() -> isValidPing() failed"), e;
			}
			let { topic: t } = e;
			if (this.client.session.keys.includes(t)) {
				let e = c(), n = d().toString(), { done: r, resolve: i, reject: a } = yl(z.FIVE_MINUTES, "Ping request expired without receiving any acknowledgement");
				this.events.once(Y("session_ping", e), ({ error: e }) => {
					e ? a(e) : i();
				}), await Promise.all([this.sendRequest({
					topic: t,
					method: "wc_sessionPing",
					params: {},
					throwOnFailedPublish: !0,
					clientRpcId: e,
					relayRpcId: n
				}), r()]);
			} else this.client.core.pairing.pairings.keys.includes(t) && (this.client.logger.warn("ping() on pairing topic is deprecated and will be removed in the next major release."), await this.client.core.pairing.ping({ topic: t }));
		}, this.emit = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidEmit(e);
			let { topic: t, event: n, chainId: r } = e, i = d().toString(), a = c();
			await this.sendRequest({
				topic: t,
				method: "wc_sessionEvent",
				params: {
					event: n,
					chainId: r
				},
				throwOnFailedPublish: !0,
				relayRpcId: i,
				clientRpcId: a
			});
		}, this.disconnect = async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidDisconnect(e);
			let { topic: t } = e;
			if (this.client.session.keys.includes(t)) await this.sendRequest({
				topic: t,
				method: "wc_sessionDelete",
				params: q("USER_DISCONNECTED"),
				throwOnFailedPublish: !0
			}), await this.deleteSession({
				topic: t,
				emitEvent: !1
			});
			else if (this.client.core.pairing.pairings.keys.includes(t)) await this.client.core.pairing.disconnect({ topic: t });
			else {
				let { message: e } = K("MISMATCHED_TOPIC", `Session or pairing topic not found: ${t}`);
				throw Error(e);
			}
		}, this.find = (e) => (this.isInitialized(), this.client.session.getAll().filter((t) => Rd(t, e))), this.getPendingSessionRequests = () => this.client.pendingRequest.getAll(), this.authenticate = async (e, t) => {
			this.isInitialized(), this.isValidAuthenticate(e);
			let n = t && this.client.core.linkModeSupportedApps.includes(t) && this.client.metadata.redirect?.linkMode, r = n ? $.link_mode : $.relay;
			r === $.relay && await this.confirmOnlineStateOrThrow();
			let { chains: a, statement: o = "", uri: s, domain: l, nonce: u, type: d, exp: f, nbf: p, methods: m = [], expiry: h } = e, g = [...e.resources || []], { topic: _, uri: v } = await this.client.core.pairing.create({
				methods: ["wc_sessionAuthenticate"],
				transportType: r
			});
			if (this.client.logger.info({
				message: "Generated new pairing",
				pairing: {
					topic: _,
					uri: v
				}
			}), this.client.auth.authKeys.keys.includes("wc@1.5:auth::PUB_KEY")) {
				let { responseTopic: e, publicKey: t } = this.client.auth.authKeys.get(Ch);
				e && (await this.client.core.relayer.unsubscribe(e).catch((e) => this.client.logger.warn(e)), await this.client.auth.pairingTopics.delete(e, {
					message: "replaced",
					code: 0
				}).catch((e) => this.client.logger.warn(e))), t && this.client.core.crypto.keychain.has(t) && await this.client.core.crypto.deleteKeyPair(t);
			}
			let y = await this.client.core.crypto.generateKeyPair(), b = Zu(y);
			if (await Promise.all([this.client.auth.authKeys.set("wc@1.5:auth::PUB_KEY", {
				responseTopic: b,
				publicKey: y
			}), this.client.auth.pairingTopics.set(b, {
				topic: b,
				pairingTopic: _
			})]), await this.client.core.relayer.subscribe(b, { transportType: r }), this.client.logger.info(`sending request to new pairing topic: ${_}`), m.length > 0) {
				let { namespace: e } = Xc(a[0]), t = ju(e, "request", m);
				Ru(g) && (t = Nu(t, g.pop())), g.push(t);
			}
			let x = h && h > fh.wc_sessionAuthenticate.req.ttl ? h : fh.wc_sessionAuthenticate.req.ttl, S = {
				authPayload: {
					type: d ?? "caip122",
					chains: a,
					statement: o,
					aud: s,
					domain: l,
					version: "1",
					nonce: u,
					iat: (/* @__PURE__ */ new Date()).toISOString(),
					exp: f,
					nbf: p,
					resources: g
				},
				requester: {
					publicKey: y,
					metadata: this.client.metadata
				},
				expiryTimestamp: J(x)
			}, C = {
				requiredNamespaces: {},
				optionalNamespaces: { eip155: {
					chains: a,
					methods: [.../* @__PURE__ */ new Set(["personal_sign", ...m])],
					events: ["chainChanged", "accountsChanged"]
				} },
				relays: [{ protocol: "irn" }],
				pairingTopic: _,
				proposer: {
					publicKey: y,
					metadata: this.client.metadata
				},
				expiryTimestamp: J(fh.wc_sessionPropose.req.ttl),
				id: c()
			}, { done: w, resolve: T, reject: E } = yl(x, "Request expired"), D = c(), O = Y("session_connect", C.id), k = Y("session_request", D), A = async ({ error: e, session: t }) => {
				this.events.off(k, M), e ? E(e) : t && T({ session: t });
			}, j = async (e) => {
				if (await this.deletePendingAuthRequest(D, {
					message: "fulfilled",
					code: 0
				}), e.error) {
					let t = q("WC_METHOD_UNSUPPORTED", "wc_sessionAuthenticate");
					return e.error.code === t.code ? void 0 : (this.events.off(O, A), E(e.error.message));
				}
				await this.deleteProposal(C.id), this.events.off(O, A);
				let { cacaos: n, responder: i } = e.result, a = [], o = [];
				for (let e of n) {
					if (!await xu({
						cacao: e,
						projectId: this.client.core.projectId
					})) return this.client.logger.error(e, "Signature verification failed"), E(q("SESSION_SETTLEMENT_FAILED", "Signature verification failed"));
					let t = Su({
						cacao: e,
						request: S.authPayload
					});
					if (!t.valid) return this.client.logger.error(e, `Cacao does not match the request: ${t.reason}`), E(q("SESSION_SETTLEMENT_FAILED", `Cacao does not match the request: ${t.reason}`));
					let { p: n } = e, r = Ru(n.resources), i = [yu(n.iss)], s = bu(n.iss);
					if (r) {
						let e = Iu(r), t = Lu(r);
						a.push(...e), i.push(...t);
					}
					for (let e of i) o.push(`${e}:${s}`);
				}
				let s = await this.client.core.crypto.generateSharedKey(y, i.publicKey), c;
				a.length > 0 && (c = {
					topic: s,
					acknowledged: !0,
					self: {
						publicKey: y,
						metadata: this.client.metadata
					},
					peer: i,
					controller: i.publicKey,
					expiry: J(uh),
					requiredNamespaces: {},
					optionalNamespaces: {},
					relay: { protocol: "irn" },
					pairingTopic: _,
					namespaces: Nd([...new Set(a)], [...new Set(o)]),
					transportType: r
				}, await this.client.core.relayer.subscribe(s, { transportType: r }), await this.client.session.set(s, c), _ && await this.client.core.pairing.updateMetadata({
					topic: _,
					metadata: i.metadata
				}), c = this.client.session.get(s)), this.client.metadata.redirect?.linkMode && i.metadata.redirect?.linkMode && i.metadata.redirect?.universal && t && (this.client.core.addLinkModeSupportedApp(i.metadata.redirect.universal), this.client.session.update(s, { transportType: $.link_mode })), T({
					auths: n,
					session: c
				});
			}, M = (e) => j(e).catch((e) => {
				this.client.logger.error(e, "Failed to process authenticate response"), E(q("SESSION_SETTLEMENT_FAILED", e?.message || "Failed to process authenticate response"));
			});
			this.events.once(O, A), this.events.once(k, M);
			let N;
			try {
				if (n) {
					let e = i("wc_sessionAuthenticate", S, D);
					this.client.core.history.set(_, e), N = Sd(t, _, await this.client.core.crypto.encode("", e, {
						type: 2,
						encoding: Hu
					}));
				} else await Promise.all([this.sendRequest({
					topic: _,
					method: "wc_sessionAuthenticate",
					params: S,
					expiry: e.expiry,
					throwOnFailedPublish: !0,
					clientRpcId: D
				}), this.sendRequest({
					topic: _,
					method: "wc_sessionPropose",
					params: C,
					expiry: fh.wc_sessionPropose.req.ttl,
					throwOnFailedPublish: !0,
					clientRpcId: C.id
				})]);
			} catch (e) {
				throw this.events.off(O, A), this.events.off(k, M), e;
			}
			return await this.setProposal(C.id, C), await this.setAuthRequest(D, {
				request: {
					...S,
					verifyContext: {}
				},
				pairingTopic: _,
				transportType: r
			}), {
				uri: N ?? v,
				response: w
			};
		}, this.approveSessionAuthenticate = async (e) => {
			let { id: t, auths: n } = e, r = this.client.core.eventClient.createEvent({ properties: {
				topic: t.toString(),
				trace: [Lm.authenticated_session_approve_started]
			} });
			try {
				this.isInitialized();
			} catch (e) {
				throw r.setError(Rm.no_internet_connection), e;
			}
			let i = this.getPendingAuthRequest(t);
			if (!i) throw r.setError(Rm.authenticated_session_pending_request_not_found), /* @__PURE__ */ Error(`Could not find pending auth request with id ${t}`);
			let a = i.transportType || $.relay;
			a === $.relay && await this.confirmOnlineStateOrThrow();
			let o = i.requester.publicKey, s = await this.client.core.crypto.generateKeyPair(), c = Zu(o), l = {
				type: 1,
				receiverPublicKey: o,
				senderPublicKey: s
			}, u = [], d = [];
			for (let e of n) {
				if (!await xu({
					cacao: e,
					projectId: this.client.core.projectId
				})) {
					r.setError(Rm.invalid_cacao);
					let e = q("SESSION_SETTLEMENT_FAILED", "Signature verification failed");
					throw await this.sendError({
						id: t,
						topic: c,
						error: e,
						encodeOpts: l
					}), Error(e.message);
				}
				r.addTrace(Lm.cacaos_verified);
				let { p: n } = e, i = Ru(n.resources), a = [yu(n.iss)], o = bu(n.iss);
				if (i) {
					let e = Iu(i), t = Lu(i);
					u.push(...e), a.push(...t);
				}
				for (let e of a) d.push(`${e}:${o}`);
			}
			let f = await this.client.core.crypto.generateSharedKey(s, o);
			r.addTrace(Lm.create_authenticated_session_topic);
			let p;
			if (u?.length > 0) {
				p = {
					topic: f,
					acknowledged: !0,
					self: {
						publicKey: s,
						metadata: this.client.metadata
					},
					peer: {
						publicKey: o,
						metadata: i.requester.metadata
					},
					controller: o,
					expiry: J(uh),
					authentication: n,
					requiredNamespaces: {},
					optionalNamespaces: {},
					relay: { protocol: "irn" },
					pairingTopic: i.pairingTopic,
					namespaces: Nd([...new Set(u)], [...new Set(d)]),
					transportType: a
				}, r.addTrace(Lm.subscribing_authenticated_session_topic);
				try {
					await this.client.core.relayer.subscribe(f, { transportType: a });
				} catch (e) {
					throw r.setError(Rm.subscribe_authenticated_session_topic_failure), e;
				}
				r.addTrace(Lm.subscribe_authenticated_session_topic_success), await this.client.session.set(f, p), r.addTrace(Lm.store_authenticated_session), await this.client.core.pairing.updateMetadata({
					topic: i.pairingTopic,
					metadata: i.requester.metadata
				});
			}
			r.addTrace(Lm.publishing_authenticated_session_approve);
			try {
				await this.sendResult({
					topic: c,
					id: t,
					result: {
						cacaos: n,
						responder: {
							publicKey: s,
							metadata: this.client.metadata
						}
					},
					encodeOpts: l,
					throwOnFailedPublish: !0,
					appLink: this.getAppLinkIfEnabled(i.requester.metadata, a)
				});
			} catch (e) {
				throw r.setError(Rm.authenticated_session_approve_publish_failure), e;
			}
			return await this.client.auth.requests.delete(t, {
				message: "fulfilled",
				code: 0
			}), await this.client.core.pairing.activate({ topic: i.pairingTopic }), this.client.core.eventClient.deleteEvent({ eventId: r.eventId }), { session: p };
		}, this.rejectSessionAuthenticate = async (e) => {
			this.isInitialized();
			let { id: t, reason: n } = e, r = this.getPendingAuthRequest(t);
			if (!r) throw Error(`Could not find pending auth request with id ${t}`);
			r.transportType === $.relay && await this.confirmOnlineStateOrThrow();
			let i = r.requester.publicKey, a = await this.client.core.crypto.generateKeyPair(), o = Zu(i), s = {
				type: 1,
				receiverPublicKey: i,
				senderPublicKey: a
			};
			await this.sendError({
				id: t,
				topic: o,
				error: n,
				encodeOpts: s,
				rpcOpts: fh.wc_sessionAuthenticate.reject,
				appLink: this.getAppLinkIfEnabled(r.requester.metadata, r.transportType)
			}), await this.client.auth.requests.delete(t, {
				message: "rejected",
				code: 0
			}), await this.deleteProposal(t);
		}, this.formatAuthMessage = (e) => {
			this.isInitialized();
			let { request: t, iss: n } = e;
			return Cu(t, n);
		}, this.processRelayMessageCache = () => {
			setTimeout(async () => {
				if (this.relayMessageCache.length !== 0) for (; this.relayMessageCache.length > 0;) try {
					let e = this.relayMessageCache.shift();
					e && await this.onRelayMessage(e);
				} catch (e) {
					this.client.logger.error(e);
				}
			}, 50);
		}, this.cleanupDuplicatePairings = async (e) => {
			if (e.pairingTopic) try {
				let t = this.client.core.pairing.pairings.get(e.pairingTopic), n = this.client.core.pairing.pairings.getAll().filter((n) => n.peerMetadata?.url && n.peerMetadata?.url === e.peer.metadata.url && n.topic && n.topic !== t.topic);
				if (n.length === 0) return;
				this.client.logger.info(`Cleaning up ${n.length} duplicate pairing(s)`), await Promise.all(n.map((e) => this.client.core.pairing.disconnect({ topic: e.topic }))), this.client.logger.info("Duplicate pairings clean up finished");
			} catch (e) {
				this.client.logger.error(e);
			}
		}, this.deleteSession = async (e) => {
			let { topic: t, expirerHasDeleted: n = !1, emitEvent: r = !0, id: i = 0 } = e, { self: a } = this.client.session.get(t);
			await this.client.core.relayer.unsubscribe(t), await this.client.session.delete(t, q("USER_DISCONNECTED")), this.addToRecentlyDeleted(t, "session"), this.client.core.crypto.keychain.has(a.publicKey) && await this.client.core.crypto.deleteKeyPair(a.publicKey), this.client.core.crypto.keychain.has(t) && await this.client.core.crypto.deleteSymKey(t), n || this.client.core.expirer.del(t), this.client.core.storage.removeItem(oh).catch((e) => this.client.logger.warn(e)), t === this.sessionRequestQueue.queue[0]?.topic && (this.sessionRequestQueue.state = mh.idle), await Promise.all(this.getPendingSessionRequests().filter((e) => e.topic === t).map((e) => this.deletePendingSessionRequest(e.id, q("USER_DISCONNECTED")))), r && this.client.events.emit("session_delete", {
				id: i,
				topic: t
			});
		}, this.deleteProposal = async (e, t) => {
			if (t) try {
				let t = this.client.proposal.get(e);
				this.client.core.eventClient.getEvent({ topic: t.pairingTopic })?.setError(Im.proposal_expired);
			} catch {}
			await Promise.all([this.client.proposal.delete(e, q("USER_DISCONNECTED")), t ? Promise.resolve() : this.client.core.expirer.del(e)]), this.addToRecentlyDeleted(e, "proposal");
		}, this.deletePendingSessionRequest = async (e, t, n = !1) => {
			await Promise.all([this.client.pendingRequest.delete(e, t), n ? Promise.resolve() : this.client.core.expirer.del(e)]), this.addToRecentlyDeleted(e, "request"), this.sessionRequestQueue.queue = this.sessionRequestQueue.queue.filter((t) => t.id !== e), n && (this.sessionRequestQueue.state = mh.idle, this.client.events.emit("session_request_expire", { id: e }));
		}, this.deletePendingAuthRequest = async (e, t, n = !1) => {
			await Promise.all([this.client.auth.requests.delete(e, t), n ? Promise.resolve() : this.client.core.expirer.del(e)]);
		}, this.setExpiry = async (e, t) => {
			this.client.session.keys.includes(e) && (this.client.core.expirer.set(e, t), await this.client.session.update(e, { expiry: t }));
		}, this.setProposal = async (e, t) => {
			this.client.core.expirer.set(e, J(fh.wc_sessionPropose.req.ttl)), await this.client.proposal.set(e, t);
		}, this.setAuthRequest = async (e, t) => {
			let { request: n, pairingTopic: r, transportType: i = $.relay } = t;
			this.client.core.expirer.set(e, n.expiryTimestamp), await this.client.auth.requests.set(e, {
				authPayload: n.authPayload,
				requester: n.requester,
				expiryTimestamp: n.expiryTimestamp,
				id: e,
				pairingTopic: r,
				verifyContext: n.verifyContext,
				transportType: i
			});
		}, this.setPendingSessionRequest = async (e) => {
			let { id: t, topic: n, params: r, verifyContext: i } = e, a = r.request.expiryTimestamp || J(fh.wc_sessionRequest.req.ttl);
			this.client.core.expirer.set(t, a), await this.client.pendingRequest.set(t, {
				id: t,
				topic: n,
				params: r,
				verifyContext: i
			});
		}, this.sendRequest = async (e) => {
			let { topic: t, method: n, params: r, expiry: a, relayRpcId: o, clientRpcId: s, throwOnFailedPublish: c, appLink: l, tvf: u, publishOpts: d = {} } = e, f = i(n, r, s), p, m = !!l;
			try {
				let e = m ? Hu : Vu;
				p = await this.client.core.crypto.encode(t, f, { encoding: e });
			} catch (e) {
				throw await this.cleanup(), this.client.logger.error(`sendRequest() -> core.crypto.encode() for topic ${t} failed`), e;
			}
			let h;
			if (_h.includes(n)) {
				let e = Qu(JSON.stringify(f)), t = Qu(p);
				h = await this.client.core.verify.register({
					id: t,
					decryptedId: e
				});
			}
			let _ = {
				...fh[n].req,
				...d
			};
			if (_.attestation = h, a && (_.ttl = a), o && (_.id = o), this.client.core.history.set(t, f), m) {
				let e = Sd(l, t, p);
				await g.Linking.openURL(e, this.client.name);
			} else _.tvf = {
				...u,
				correlationId: f.id
			}, c ? (_.internal = {
				..._.internal,
				throwOnFailedPublish: !0
			}, await this.client.core.relayer.publish(t, p, _)) : this.client.core.relayer.publish(t, p, _).catch((e) => this.client.logger.error(e));
			return f.id;
		}, this.sendProposeSession = async (e) => {
			let { proposal: t, publishOpts: n } = e, r = i("wc_sessionPropose", t, t.id);
			this.client.core.history.set(t.pairingTopic, r);
			let a = await this.client.core.crypto.encode(t.pairingTopic, r, { encoding: Vu }), o = Qu(JSON.stringify(r)), s = Qu(a), c = await this.client.core.verify.register({
				id: s,
				decryptedId: o
			});
			await this.client.core.relayer.publishCustom({
				payload: {
					pairingTopic: t.pairingTopic,
					sessionProposal: a
				},
				opts: {
					...n,
					publishMethod: "wc_proposeSession",
					attestation: c
				}
			});
		}, this.sendApproveSession = async (e) => {
			let { sessionTopic: t, pairingProposalResponse: n, proposal: r, sessionSettleRequest: o, publishOpts: s } = e, c = a(r.id, n), l = await this.client.core.crypto.encode(r.pairingTopic, c, { encoding: Vu }), u = i("wc_sessionSettle", o, s?.id), d = await this.client.core.crypto.encode(t, u, { encoding: Vu });
			this.client.core.history.set(t, u), await this.client.core.relayer.publishCustom({
				payload: {
					sessionTopic: t,
					pairingTopic: r.pairingTopic,
					sessionProposalResponse: l,
					sessionSettlementRequest: d
				},
				opts: {
					...s,
					publishMethod: "wc_approveSession"
				}
			});
		}, this.sendResult = async (e) => {
			let { id: t, topic: n, result: r, throwOnFailedPublish: i, encodeOpts: o, appLink: s } = e, c = a(t, r), l, u = s && typeof g?.Linking < "u";
			try {
				let e = u ? Hu : Vu;
				l = await this.client.core.crypto.encode(n, c, {
					...o || {},
					encoding: e
				});
			} catch (e) {
				throw await this.cleanup(), this.client.logger.error(`sendResult() -> core.crypto.encode() for topic ${n} failed`), e;
			}
			let d, f;
			try {
				d = await this.client.core.history.get(n, t);
				let e = d.request;
				try {
					f = this.getTVFParams(t, e.params, r);
				} catch (e) {
					this.client.logger.warn(`sendResult() -> getTVFParams() failed: ${e?.message}`);
				}
			} catch (e) {
				throw this.client.logger.error(`sendResult() -> history.get(${n}, ${t}) failed`), e;
			}
			if (u) {
				let e = Sd(s, n, l);
				await g.Linking.openURL(e, this.client.name);
			} else {
				let e = fh[d.request.method].res;
				e.tvf = {
					...f,
					correlationId: t
				}, i ? (e.internal = {
					...e.internal,
					throwOnFailedPublish: !0
				}, await this.client.core.relayer.publish(n, l, e)) : this.client.core.relayer.publish(n, l, e).catch((e) => this.client.logger.error(e));
			}
			await this.client.core.history.resolve(c);
		}, this.sendError = async (e) => {
			let { id: t, topic: n, error: r, encodeOpts: i, rpcOpts: a, appLink: o } = e, s = m(t, r), c, l = o && typeof g?.Linking < "u";
			try {
				let e = l ? Hu : Vu;
				c = await this.client.core.crypto.encode(n, s, {
					...i || {},
					encoding: e
				});
			} catch (e) {
				throw await this.cleanup(), this.client.logger.error(`sendError() -> core.crypto.encode() for topic ${n} failed`), e;
			}
			let u;
			try {
				u = await this.client.core.history.get(n, t);
			} catch (e) {
				throw this.client.logger.error(`sendError() -> history.get(${n}, ${t}) failed`), e;
			}
			if (l) {
				let e = Sd(o, n, c);
				await g.Linking.openURL(e, this.client.name);
			} else {
				let e = u.request.method, t = a || fh[e].res;
				this.client.core.relayer.publish(n, c, t);
			}
			await this.client.core.history.resolve(s);
		}, this.cleanup = async () => {
			let e = [], t = [];
			this.client.session.getAll().forEach((t) => {
				let n = !1;
				Tl(t.expiry) && (n = !0), this.client.core.crypto.keychain.has(t.topic) || (n = !0), n && e.push(t.topic);
			}), this.client.proposal.getAll().forEach((e) => {
				Tl(e.expiryTimestamp) && t.push(e.id);
			}), await Promise.all([...e.map((e) => this.deleteSession({ topic: e })), ...t.map((e) => this.deleteProposal(e))]);
		}, this.onProviderMessageEvent = async (e) => {
			!this.initialized || this.relayMessageCache.length > 0 ? this.relayMessageCache.push(e) : await this.onRelayMessage(e);
		}, this.onRelayEventRequest = async (e) => {
			this.requestQueue.queue.push(e), await this.processRequestsQueue();
		}, this.processRequestsQueue = async () => {
			if (this.requestQueue.state === mh.active) this.client.logger.info("Request queue already active, skipping...");
			else {
				for (this.client.logger.info(`Request queue starting with ${this.requestQueue.queue.length} requests`); this.requestQueue.queue.length > 0;) {
					this.requestQueue.state = mh.active;
					let e = this.requestQueue.queue.shift();
					if (e) try {
						await this.processRequest(e);
					} catch (e) {
						this.client.logger.warn(e);
					}
				}
				this.requestQueue.state = mh.idle;
			}
		}, this.processRequest = async (e) => {
			let { topic: t, payload: n, attestation: r, transportType: i, encryptedId: a } = e, o = n.method;
			if (!this.shouldIgnorePairingRequest({
				topic: t,
				requestMethod: o
			})) switch (o) {
				case "wc_sessionPropose": return await this.onSessionProposeRequest({
					topic: t,
					payload: n,
					attestation: r,
					encryptedId: a
				});
				case "wc_sessionSettle": return await this.onSessionSettleRequest(t, n);
				case "wc_sessionUpdate": return await this.onSessionUpdateRequest(t, n);
				case "wc_sessionExtend": return await this.onSessionExtendRequest(t, n);
				case "wc_sessionPing": return await this.onSessionPingRequest(t, n);
				case "wc_sessionDelete": return await this.onSessionDeleteRequest(t, n);
				case "wc_sessionRequest": return await this.onSessionRequest({
					topic: t,
					payload: n,
					attestation: r,
					encryptedId: a,
					transportType: i
				});
				case "wc_sessionEvent": return await this.onSessionEventRequest(t, n);
				case "wc_sessionAuthenticate": return await this.onSessionAuthenticateRequest({
					topic: t,
					payload: n,
					attestation: r,
					encryptedId: a,
					transportType: i
				});
				default: return this.client.logger.info(`Unsupported request method ${o}`);
			}
		}, this.onRelayEventResponse = async (e) => {
			let { topic: t, payload: n, transportType: r } = e, i = (await this.client.core.history.get(t, n.id)).request.method;
			switch (i) {
				case "wc_sessionPropose": return this.onSessionProposeResponse(t, n, r);
				case "wc_sessionSettle": return this.onSessionSettleResponse(t, n);
				case "wc_sessionUpdate": return this.onSessionUpdateResponse(t, n);
				case "wc_sessionExtend": return this.onSessionExtendResponse(t, n);
				case "wc_sessionPing": return this.onSessionPingResponse(t, n);
				case "wc_sessionRequest": return this.onSessionRequestResponse(t, n);
				case "wc_sessionAuthenticate": return this.onSessionAuthenticateResponse(t, n);
				default: return this.client.logger.info(`Unsupported response method ${i}`);
			}
		}, this.onRelayEventUnknownPayload = (e) => {
			let { topic: t } = e, { message: n } = K("MISSING_OR_INVALID", `Decoded payload on topic ${t} is not identifiable as a JSON-RPC request or a response.`);
			throw Error(n);
		}, this.shouldIgnorePairingRequest = (e) => {
			let { topic: t, requestMethod: n } = e, r = this.expectedPairingMethodMap.get(t);
			return !r || r.includes(n) ? !1 : !!(r.includes("wc_sessionAuthenticate") && this.client.events.listenerCount("session_authenticate") > 0);
		}, this.onSessionProposeRequest = async (e) => {
			let { topic: t, payload: n, attestation: r, encryptedId: i } = e, { params: a, id: o } = n;
			try {
				let e = this.client.core.eventClient.getEvent({ topic: t });
				this.client.events.listenerCount("session_proposal") === 0 && (console.warn("No listener for session_proposal event"), e?.setError(Pm.proposal_listener_not_found)), this.isValidConnect({ ...n.params });
				let s = {
					id: o,
					pairingTopic: t,
					expiryTimestamp: a.expiryTimestamp || J(fh.wc_sessionPropose.req.ttl),
					attestation: r,
					encryptedId: i,
					...a
				};
				await this.setProposal(o, s);
				let c = await this.getVerifyContext({
					attestationId: r,
					hash: Qu(JSON.stringify(n)),
					encryptedId: i,
					metadata: s.proposer.metadata
				});
				e?.addTrace(Nm.emit_session_proposal), this.client.events.emit("session_proposal", {
					id: o,
					params: s,
					verifyContext: c
				});
			} catch (e) {
				await this.sendError({
					id: o,
					topic: t,
					error: e,
					rpcOpts: fh.wc_sessionPropose.autoReject
				}), this.client.logger.error(e);
			}
		}, this.onSessionProposeResponse = async (e, t, n) => {
			let { id: r } = t;
			if (f(t)) {
				let { result: i } = t;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					result: i
				});
				let a = this.client.proposal.get(r);
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					proposal: a
				});
				let o = a.proposer.publicKey;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					selfPublicKey: o
				});
				let s = i.responderPublicKey;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					peerPublicKey: s
				});
				let c = await this.client.core.crypto.generateSharedKey(o, s);
				this.pendingSessions.set(r, {
					sessionTopic: c,
					pairingTopic: e,
					proposalId: r,
					publicKey: o
				});
				let l = await this.client.core.relayer.subscribe(c, { transportType: n });
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					subscriptionId: l
				}), await this.client.core.pairing.activate({ topic: e });
			} else if (s(t)) {
				await this.deleteProposal(r);
				let e = Y("session_connect", r);
				if (this.events.listenerCount(e) === 0) throw Error(`emitting ${e} without any listeners, 954`);
				this.events.emit(e, { error: t.error });
			}
		}, this.onSessionSettleRequest = async (e, t) => {
			let { id: n, params: r } = t;
			try {
				this.isValidSessionSettleRequest(r);
				let { relay: n, controller: i, expiry: a, namespaces: o, sessionProperties: s, scopedProperties: c, sessionConfig: l, proposalRequestsResponses: u } = t.params, d = [...this.pendingSessions.values()].find((t) => t.sessionTopic === e);
				if (!d) return this.client.logger.error(`Pending session not found for topic ${e}`);
				let f = this.client.proposal.get(d.proposalId), p = {
					topic: e,
					relay: n,
					expiry: a,
					namespaces: o,
					acknowledged: !0,
					pairingTopic: d.pairingTopic,
					requiredNamespaces: f.requiredNamespaces,
					optionalNamespaces: f.optionalNamespaces,
					controller: i.publicKey,
					self: {
						publicKey: d.publicKey,
						metadata: this.client.metadata
					},
					peer: {
						publicKey: i.publicKey,
						metadata: i.metadata
					},
					...s && { sessionProperties: s },
					...c && { scopedProperties: c },
					...l && { sessionConfig: l },
					transportType: $.relay,
					authentication: u?.authentication,
					walletPayResult: u?.walletPay
				};
				await this.client.session.set(p.topic, p), await this.setExpiry(p.topic, p.expiry), await this.client.core.pairing.updateMetadata({
					topic: d.pairingTopic,
					metadata: p.peer.metadata
				}), this.pendingSessions.delete(d.proposalId), this.deleteProposal(d.proposalId, !1), this.cleanupDuplicatePairings(p), await this.sendResult({
					id: t.id,
					topic: e,
					throwOnFailedPublish: !0,
					result: !0
				}), this.client.events.emit("session_connect", { session: p }), this.events.emit(Y("session_connect", d.proposalId), { session: p });
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}, this.onSessionSettleResponse = async (e, t) => {
			let { id: n } = t;
			f(t) ? (await this.client.session.update(e, { acknowledged: !0 }), this.events.emit(Y("session_approve", n), {})) : s(t) && (await this.deleteSession({
				topic: e,
				emitEvent: !1
			}), this.events.emit(Y("session_approve", n), { error: t.error }));
		}, this.onSessionUpdateRequest = async (e, t) => {
			let { params: n, id: r } = t;
			try {
				let t = `${e}_session_update`, i = Ef.get(t);
				if (i && this.isRequestOutOfSync(i, r)) {
					this.client.logger.warn(`Discarding out of sync request - ${r}`), this.sendError({
						id: r,
						topic: e,
						error: q("INVALID_UPDATE_REQUEST")
					});
					return;
				}
				await this.isValidUpdate({
					topic: e,
					...n
				});
				let a = this.client.session.get(e);
				if (a.peer.publicKey !== a.controller) throw q("UNAUTHORIZED_UPDATE_REQUEST");
				try {
					Ef.set(t, r), await this.client.session.update(e, { namespaces: n.namespaces }), await this.sendResult({
						id: r,
						topic: e,
						result: !0
					});
				} catch (e) {
					throw Ef.delete(t), e;
				}
				this.client.events.emit("session_update", {
					id: r,
					topic: e,
					params: n
				});
			} catch (t) {
				await this.sendError({
					id: r,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}, this.isRequestOutOfSync = (e, t) => t.toString().slice(0, -3) < e.toString().slice(0, -3), this.onSessionUpdateResponse = (e, t) => {
			let { id: n } = t, r = Y("session_update", n);
			if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners`);
			f(t) ? this.events.emit(Y("session_update", n), {}) : s(t) && this.events.emit(Y("session_update", n), { error: t.error });
		}, this.onSessionExtendRequest = async (e, t) => {
			let { id: n } = t;
			try {
				await this.isValidExtend({ topic: e }), await this.setExpiry(e, J(uh)), await this.sendResult({
					id: n,
					topic: e,
					result: !0
				}), this.client.events.emit("session_extend", {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}, this.onSessionExtendResponse = (e, t) => {
			let { id: n } = t, r = Y("session_extend", n);
			if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners`);
			f(t) ? this.events.emit(Y("session_extend", n), {}) : s(t) && this.events.emit(Y("session_extend", n), { error: t.error });
		}, this.onSessionPingRequest = async (e, t) => {
			let { id: n } = t;
			try {
				this.isValidPing({ topic: e }), await this.sendResult({
					id: n,
					topic: e,
					result: !0,
					throwOnFailedPublish: !0
				}), this.client.events.emit("session_ping", {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}, this.onSessionPingResponse = (e, t) => {
			let { id: n } = t, r = Y("session_ping", n);
			setTimeout(() => {
				if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners 2176`);
				f(t) ? this.events.emit(Y("session_ping", n), {}) : s(t) && this.events.emit(Y("session_ping", n), { error: t.error });
			}, 500);
		}, this.onSessionDeleteRequest = async (e, t) => {
			let { id: n } = t;
			try {
				await this.isValidDisconnect({
					topic: e,
					reason: t.params
				}), this.cleanupPendingSentRequestsForTopic({
					topic: e,
					error: q("USER_DISCONNECTED")
				}), await this.deleteSession({
					topic: e,
					id: n
				});
			} catch (e) {
				this.client.logger.error(e);
			}
		}, this.onSessionRequest = async (e) => {
			let { topic: t, payload: n, attestation: r, encryptedId: a, transportType: o } = e, { id: s, params: c } = n;
			try {
				await this.isValidRequest({
					topic: t,
					...c
				});
				let e = this.client.session.get(t), n = {
					id: s,
					topic: t,
					params: c,
					verifyContext: await this.getVerifyContext({
						attestationId: r,
						hash: Qu(JSON.stringify(i("wc_sessionRequest", c, s))),
						encryptedId: a,
						metadata: e.peer.metadata,
						transportType: o
					})
				};
				await this.setPendingSessionRequest(n), o === $.link_mode && e.peer.metadata.redirect?.universal && this.client.core.addLinkModeSupportedApp(e.peer.metadata.redirect?.universal), this.client.signConfig?.disableRequestQueue ? this.emitSessionRequest(n) : (this.addSessionRequestToSessionRequestQueue(n), this.processSessionRequestQueue());
			} catch (e) {
				await this.sendError({
					id: s,
					topic: t,
					error: e
				}), this.client.logger.error(e);
			}
		}, this.onSessionRequestResponse = (e, t) => {
			let { id: n } = t, r = Y("session_request", n);
			if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners`);
			f(t) ? this.events.emit(Y("session_request", n), { result: t.result }) : s(t) && this.events.emit(Y("session_request", n), { error: t.error });
		}, this.onSessionEventRequest = async (e, t) => {
			let { id: n, params: r } = t;
			try {
				let t = `${e}_session_event_${r.event.name}`, i = Ef.get(t);
				if (i && this.isRequestOutOfSync(i, n)) {
					this.client.logger.info(`Discarding out of sync request - ${n}`);
					return;
				}
				this.isValidEmit({
					topic: e,
					...r
				}), this.client.events.emit("session_event", {
					id: n,
					topic: e,
					params: r
				}), Ef.set(t, n);
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}, this.onSessionAuthenticateResponse = (e, t) => {
			let { id: n } = t;
			this.client.logger.trace({
				type: "method",
				method: "onSessionAuthenticateResponse",
				topic: e,
				payload: t
			}), f(t) ? this.events.emit(Y("session_request", n), { result: t.result }) : s(t) && this.events.emit(Y("session_request", n), { error: t.error });
		}, this.onSessionAuthenticateRequest = async (e) => {
			let { topic: t, payload: n, attestation: r, encryptedId: i, transportType: a } = e;
			try {
				let { requester: e, authPayload: o, expiryTimestamp: s } = n.params, c = await this.getVerifyContext({
					attestationId: r,
					hash: Qu(JSON.stringify(n)),
					encryptedId: i,
					metadata: e.metadata,
					transportType: a
				}), l = {
					requester: e,
					pairingTopic: t,
					id: n.id,
					authPayload: o,
					verifyContext: c,
					expiryTimestamp: s
				};
				await this.setAuthRequest(n.id, {
					request: l,
					pairingTopic: t,
					transportType: a
				}), a === $.link_mode && e.metadata.redirect?.universal && this.client.core.addLinkModeSupportedApp(e.metadata.redirect.universal), this.client.events.emit("session_authenticate", {
					topic: t,
					params: n.params,
					id: n.id,
					verifyContext: c
				});
			} catch (e) {
				this.client.logger.error(e);
				let r = n.params.requester.publicKey, i = await this.client.core.crypto.generateKeyPair(), o = this.getAppLinkIfEnabled(n.params.requester.metadata, a), s = {
					type: 1,
					receiverPublicKey: r,
					senderPublicKey: i
				};
				await this.sendError({
					id: n.id,
					topic: t,
					error: e,
					encodeOpts: s,
					rpcOpts: fh.wc_sessionAuthenticate.autoReject,
					appLink: o
				});
			}
		}, this.addSessionRequestToSessionRequestQueue = (e) => {
			this.sessionRequestQueue.queue.push(e);
		}, this.cleanupAfterResponse = (e) => {
			this.deletePendingSessionRequest(e.response.id, {
				message: "fulfilled",
				code: 0
			}), setTimeout(() => {
				this.sessionRequestQueue.state = mh.idle, this.processSessionRequestQueue();
			}, (0, z.toMiliseconds)(this.requestQueueDelay));
		}, this.cleanupPendingSentRequestsForTopic = ({ topic: e, error: t }) => {
			let n = this.client.core.history.pending;
			n.length > 0 && n.filter((t) => t.topic === e && t.request.method === "wc_sessionRequest").forEach((e) => {
				this.events.emit(Y("session_request", e.request.id), { error: t });
			});
		}, this.processSessionRequestQueue = () => {
			if (this.sessionRequestQueue.state === mh.active) {
				this.client.logger.info("session request queue is already active.");
				return;
			}
			let e = this.sessionRequestQueue.queue[0];
			if (!e) this.client.logger.info("session request queue is empty.");
			else try {
				this.emitSessionRequest(e);
			} catch (e) {
				this.client.logger.error(e);
			}
		}, this.emitSessionRequest = (e) => {
			this.emittedSessionRequests.has(e.id) ? this.client.logger.warn({ id: e.id }, `Skipping emitting \`session_request\` event for duplicate request. id: ${e.id}`) : (this.sessionRequestQueue.state = mh.active, this.emittedSessionRequests.add(e.id), this.client.events.emit("session_request", e));
		}, this.cleanupInProgress = !1, this.cleanupOrphanedSubscriptions = async () => {
			let e = this.client.core.relayer.subscriber.topics;
			if (e.length === 0) return;
			let t = new Set(this.client.session.keys), n = new Set(this.client.core.pairing.pairings.keys), r = new Set([...this.pendingSessions.values()].map((e) => e.sessionTopic)), i;
			if (this.client.auth.authKeys.keys.includes("wc@1.5:auth::PUB_KEY")) {
				let { responseTopic: e } = this.client.auth.authKeys.get(Ch);
				i = e;
			}
			for (let a of e) if (!t.has(a) && !n.has(a) && !r.has(a) && a !== i) {
				this.client.logger.info(`Cleaning up orphaned subscriber topic: ${a}`);
				try {
					await this.client.core.relayer.subscriber.unsubscribe(a);
				} catch (e) {
					this.client.logger.warn(e, `Failed to clean up orphaned subscription: ${a}`);
				}
			}
		}, this.onPairingCreated = (e) => {
			if (e.methods && this.expectedPairingMethodMap.set(e.topic, e.methods), e.active) return;
			let t = this.client.proposal.getAll().find((t) => t.pairingTopic === e.topic);
			t && this.onSessionProposeRequest({
				topic: e.topic,
				payload: i("wc_sessionPropose", {
					...t,
					requiredNamespaces: t.requiredNamespaces,
					optionalNamespaces: t.optionalNamespaces,
					relays: t.relays,
					proposer: t.proposer,
					sessionProperties: t.sessionProperties,
					scopedProperties: t.scopedProperties
				}, t.id),
				attestation: t.attestation,
				encryptedId: t.encryptedId
			});
		}, this.isValidConnect = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `connect() params: ${JSON.stringify(e)}`);
				throw Error(t);
			}
			let { pairingTopic: t, requiredNamespaces: n, optionalNamespaces: r, sessionProperties: i, scopedProperties: a, relays: o } = e;
			if (X(t) || await this.isValidPairingTopic(t), !tf(o, !0)) {
				let { message: e } = K("MISSING_OR_INVALID", `connect() relays: ${o}`);
				throw Error(e);
			}
			if (n && !X(n) && Id(n) !== 0) {
				let e = "requiredNamespaces are deprecated and are automatically assigned to optionalNamespaces";
				[
					"fatal",
					"error",
					"silent"
				].includes(this.client.logger.level) ? console.warn(e) : this.client.logger.warn(e), this.validateNamespaces(n, "requiredNamespaces");
			}
			if (r && !X(r) && Id(r) !== 0 && this.validateNamespaces(r, "optionalNamespaces"), i && !X(i) && this.validateSessionProps(i, "sessionProperties"), a && !X(a)) {
				this.validateSessionProps(a, "scopedProperties");
				let e = Object.keys(n || {}).concat(Object.keys(r || {}));
				if (!Object.keys(a).every((t) => e.includes(t.split(":")[0]))) throw Error(`Scoped properties must be a subset of required/optional namespaces, received: ${JSON.stringify(a)}, required/optional namespaces: ${JSON.stringify(e)}`);
			}
		}, this.validateNamespaces = (e, t) => {
			let n = Qd(e, "connect()", t);
			if (n) throw Error(n.message);
		}, this.isValidApprove = async (e) => {
			if (!rf(e)) throw Error(K("MISSING_OR_INVALID", `approve() params: ${e}`).message);
			let { id: t, namespaces: n, relayProtocol: r, sessionProperties: i, scopedProperties: a } = e;
			this.checkRecentlyDeleted(t), await this.isValidProposalId(t);
			let o = this.client.proposal.get(t), s = $d(n, "approve()");
			if (s) throw Error(s.message);
			let c = ff(o.requiredNamespaces, n, "approve()");
			if (c) throw Error(c.message);
			if (!Z(r, !0)) {
				let { message: e } = K("MISSING_OR_INVALID", `approve() relayProtocol: ${r}`);
				throw Error(e);
			}
			if (i && !X(i) && this.validateSessionProps(i, "sessionProperties"), a && !X(a)) {
				this.validateSessionProps(a, "scopedProperties");
				let e = new Set(Object.keys(n));
				if (!Object.keys(a).every((t) => e.has(t.split(":")[0]))) throw Error(`Scoped properties must be a subset of approved namespaces, received: ${JSON.stringify(a)}, approved namespaces: ${Array.from(e).join(", ")}`);
			}
		}, this.isValidReject = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `reject() params: ${e}`);
				throw Error(t);
			}
			let { id: t, reason: n } = e;
			if (this.checkRecentlyDeleted(t), await this.isValidProposalId(t), !af(n)) {
				let { message: e } = K("MISSING_OR_INVALID", `reject() reason: ${JSON.stringify(n)}`);
				throw Error(e);
			}
		}, this.isValidSessionSettleRequest = (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `onSessionSettleRequest() params: ${e}`);
				throw Error(t);
			}
			let { relay: t, controller: n, namespaces: r, expiry: i } = e;
			if (!ef(t)) {
				let { message: e } = K("MISSING_OR_INVALID", "onSessionSettleRequest() relay protocol should be a string");
				throw Error(e);
			}
			let a = Wd(n, "onSessionSettleRequest()");
			if (a) throw Error(a.message);
			let o = $d(r, "onSessionSettleRequest()");
			if (o) throw Error(o.message);
			if (Tl(i)) {
				let { message: e } = K("EXPIRED", "onSessionSettleRequest()");
				throw Error(e);
			}
		}, this.isValidUpdate = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `update() params: ${e}`);
				throw Error(t);
			}
			let { topic: t, namespaces: n } = e;
			this.checkRecentlyDeleted(t), await this.isValidSessionTopic(t);
			let r = this.client.session.get(t), i = $d(n, "update()");
			if (i) throw Error(i.message);
			let a = ff(r.requiredNamespaces, n, "update()");
			if (a) throw Error(a.message);
		}, this.isValidExtend = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `extend() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			this.checkRecentlyDeleted(t), await this.isValidSessionTopic(t);
		}, this.isValidRequest = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `request() params: ${e}`);
				throw Error(t);
			}
			let { topic: t, request: n, chainId: r, expiry: i } = e;
			this.checkRecentlyDeleted(t), await this.isValidSessionTopic(t);
			let { namespaces: a } = this.client.session.get(t);
			if (!lf(a, r)) {
				let { message: e } = K("MISSING_OR_INVALID", `request() chainId: ${r}`);
				throw Error(e);
			}
			if (!of(n)) {
				let { message: e } = K("MISSING_OR_INVALID", `request() ${JSON.stringify(n)}`);
				throw Error(e);
			}
			if (!uf(a, r, n.method)) {
				let { message: e } = K("MISSING_OR_INVALID", `request() method: ${n.method}`);
				throw Error(e);
			}
			this.validateRequestExpiry(i);
		}, this.isValidRespond = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `respond() params: ${e}`);
				throw Error(t);
			}
			let { topic: t, response: n } = e;
			try {
				await this.isValidSessionTopic(t);
			} catch (t) {
				throw e?.response?.id && this.cleanupAfterResponse(e), t;
			}
			if (!sf(n)) {
				let { message: e } = K("MISSING_OR_INVALID", `respond() response: ${JSON.stringify(n)}`);
				throw Error(e);
			}
			let r = this.client.pendingRequest.get(n.id);
			if (r.topic !== t) {
				let { message: e } = K("MISMATCHED_TOPIC", `Request response topic mismatch. reqId: ${n.id}, expected topic: ${r.topic}, received topic: ${t}`);
				throw Error(e);
			}
		}, this.isValidPing = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `ping() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidSessionOrPairingTopic(t);
		}, this.isValidEmit = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `emit() params: ${e}`);
				throw Error(t);
			}
			let { topic: t, event: n, chainId: r } = e;
			await this.isValidSessionTopic(t);
			let { namespaces: i } = this.client.session.get(t);
			if (!lf(i, r)) {
				let { message: e } = K("MISSING_OR_INVALID", `emit() chainId: ${r}`);
				throw Error(e);
			}
			if (!cf(n) || !df(i, r, n.name)) {
				let { message: e } = K("MISSING_OR_INVALID", `emit() event: ${JSON.stringify(n)}`);
				throw Error(e);
			}
		}, this.isValidDisconnect = async (e) => {
			if (!rf(e)) {
				let { message: t } = K("MISSING_OR_INVALID", `disconnect() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidSessionOrPairingTopic(t);
		}, this.isValidAuthenticate = (e) => {
			let { chains: t, uri: n, domain: r, nonce: i } = e;
			if (!Array.isArray(t) || t.length === 0) throw Error("chains is required and must be a non-empty array");
			if (!Z(n, !1)) throw Error("uri is required parameter");
			if (!Z(r, !1)) throw Error("domain is required parameter");
			if (!Z(i, !1)) throw Error("nonce is required parameter");
			if ([...new Set(t.map((e) => Xc(e).namespace))].length > 1) throw Error("Multi-namespace requests are not supported. Please request single namespace only.");
			let { namespace: a } = Xc(t[0]);
			if (a !== "eip155") throw Error("Only eip155 namespace is supported for authenticated sessions. Please use .connect() for non-eip155 chains.");
		}, this.getVerifyContext = async (e) => {
			let { attestationId: t, hash: n, encryptedId: r, metadata: i, transportType: a } = e, o = { verified: {
				verifyUrl: i.verifyUrl || "https://verify.walletconnect.org",
				validation: "UNKNOWN",
				origin: i.url || ""
			} };
			try {
				if (a === $.link_mode) {
					let e = this.getAppLinkIfEnabled(i, a);
					return o.verified.validation = e && new URL(e).origin === new URL(i.url).origin ? "VALID" : "INVALID", o;
				}
				let e = await this.client.core.verify.resolve({
					attestationId: t,
					hash: n,
					encryptedId: r,
					verifyUrl: i.verifyUrl
				});
				e && (o.verified.origin = e.origin, o.verified.isScam = e.isScam, o.verified.validation = e.origin === new URL(i.url).origin ? "VALID" : "INVALID");
			} catch (e) {
				this.client.logger.warn(e);
			}
			return this.client.logger.debug(`Verify context: ${JSON.stringify(o)}`), o;
		}, this.validateSessionProps = (e, t) => {
			Object.values(e).forEach((n, r) => {
				if (n == null) {
					let { message: i } = K("MISSING_OR_INVALID", `${t} must contain an existing value for each key. Received: ${n} for key ${Object.keys(e)[r]}`);
					throw Error(i);
				}
			});
		}, this.getPendingAuthRequest = (e) => {
			let t = this.client.auth.requests.get(e);
			return typeof t == "object" ? t : void 0;
		}, this.addToRecentlyDeleted = (e, t) => {
			if (this.recentlyDeletedMap.set(e, t), this.recentlyDeletedMap.size >= this.recentlyDeletedLimit) {
				let e = 0, t = this.recentlyDeletedLimit / 2;
				for (let n of this.recentlyDeletedMap.keys()) {
					if (e++ >= t) break;
					this.recentlyDeletedMap.delete(n);
				}
			}
		}, this.checkRecentlyDeleted = (e) => {
			let t = this.recentlyDeletedMap.get(e);
			if (t) {
				let { message: n } = K("MISSING_OR_INVALID", `Record was recently deleted - ${t}: ${e}`);
				throw Error(n);
			}
		}, this.isLinkModeEnabled = (e, t) => !e || t !== $.link_mode ? !1 : this.client.metadata?.redirect?.linkMode === !0 && this.client.metadata?.redirect?.universal !== void 0 && this.client.metadata?.redirect?.universal !== "" && e?.redirect?.universal !== void 0 && e?.redirect?.universal !== "" && e?.redirect?.linkMode === !0 && this.client.core.linkModeSupportedApps.includes(e.redirect.universal) && typeof g?.Linking < "u", this.getAppLinkIfEnabled = (e, t) => this.isLinkModeEnabled(e, t) ? e?.redirect?.universal : void 0, this.handleLinkModeMessage = ({ url: e }) => {
			if (!e || !e.includes("wc_ev") || !e.includes("topic")) return;
			let t = jl(e, "topic") || "", n = decodeURIComponent(jl(e, "wc_ev") || ""), r = this.client.session.keys.includes(t);
			r && this.client.session.update(t, { transportType: $.link_mode }), this.client.core.dispatchEnvelope({
				topic: t,
				message: n,
				sessionExists: r
			});
		}, this.registerLinkModeListeners = async () => {
			if (Nl() || rl() && this.client.metadata.redirect?.linkMode) {
				let e = g?.Linking;
				if (typeof e < "u") {
					e.addEventListener("url", this.handleLinkModeMessage, this.client.name);
					let t = await e.getInitialURL();
					t && setTimeout(() => {
						this.handleLinkModeMessage({ url: t });
					}, 50);
				}
			}
		}, this.getTVFApproveParams = (e) => {
			try {
				return {
					approvedChains: wd(e.namespaces),
					approvedMethods: Td(e.namespaces),
					approvedEvents: Ed(e.namespaces),
					sessionProperties: e.sessionProperties,
					scopedProperties: e.scopedProperties
				};
			} catch (e) {
				return this.client.logger.warn(e, "Error getting TVF approve params"), {};
			}
		}, this.getTVFParams = (e, t, n) => {
			if (!t.request?.method) return {};
			let r = {
				correlationId: e,
				rpcMethods: [t.request.method],
				chainId: t.chainId
			};
			try {
				r.txHashes = this.extractTxHashesFromResult(t.request, n), r.contractAddresses = this.isValidContractData(t.request.params) ? [t.request.params?.[0]?.to] : [];
			} catch (e) {
				this.client.logger.warn(e, "Error getting TVF params");
			}
			return r;
		}, this.isValidContractData = (e) => {
			if (!e) return !1;
			try {
				let t = e?.data || e?.[0]?.data;
				if (!t.startsWith("0x")) return !1;
				let n = t.slice(2);
				return /^[0-9a-fA-F]*$/.test(n) ? n.length % 2 == 0 : !1;
			} catch {}
			return !1;
		}, this.extractTxHashesFromResult = (e, t) => {
			try {
				if (!t) return [];
				let n = e.method, r = hh[n];
				if (n === "sui_signTransaction") return [Xl(t.transactionBytes)];
				if (n === "near_signTransaction") return [Zl(t)];
				if (n === "near_signTransactions") return t.map((e) => Zl(e));
				if (n === "xrpl_signTransactionFor" || n === "xrpl_signTransaction") return [t.tx_json?.hash];
				if (n === "polkadot_signTransaction") return [Ff({
					transaction: e.params.transactionPayload,
					signature: t.signature
				})];
				if (n === "algo_signTxn") return Fd(t) ? t.map((e) => $l(e)) : [$l(t)];
				if (n === "cosmos_signDirect") return [tu(t)];
				if (n === "stellar_signXDR") return [du(t.signedXDR, e.params?.chain)];
				if (n === "wallet_sendCalls") return fu(t);
				if (n === "canton_prepareSignExecute") return Rf(e.params, t);
				if (typeof t == "string") return [t];
				let i = t[r.key];
				if (Fd(i)) return n === "solana_signAllTransactions" ? i.map((e) => Yl(e)) : i;
				if (typeof i == "string") return [i];
			} catch (e) {
				this.client.logger.warn(e, "Error extracting tx hashes from result");
			}
			return [];
		};
	}
	async processPendingMessageEvents() {
		try {
			let e = this.client.session.keys, t = this.client.core.relayer.messages.getWithoutAck(e);
			for (let [e, n] of Object.entries(t)) for (let t of n) try {
				await this.onProviderMessageEvent({
					topic: e,
					message: t,
					publishedAt: Date.now()
				});
			} catch {
				this.client.logger.warn(`Error processing pending message event for topic: ${e}, message: ${t}`);
			}
		} catch (e) {
			this.client.logger.warn(e, "processPendingMessageEvents failed");
		}
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = K("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	async confirmOnlineStateOrThrow() {
		await this.client.core.relayer.confirmOnlineStateOrThrow();
	}
	registerRelayerEvents() {
		this.client.core.relayer.on(Q.message, (e) => {
			this.onProviderMessageEvent(e);
		});
	}
	async onRelayMessage(e) {
		let { topic: t, message: r, attestation: i, transportType: a } = e, { publicKey: o } = this.client.auth.authKeys.keys.includes("wc@1.5:auth::PUB_KEY") ? this.client.auth.authKeys.get(Ch) : { publicKey: void 0 };
		try {
			try {
				if (a !== $.link_mode && this.client.core.crypto.getPayloadType(r, "base64url") === 2) {
					this.client.logger.warn(`onRelayMessage() -> non-link mode TYPE_2 payload ignored: ${r}`);
					return;
				}
			} catch {}
			let e = await this.client.core.crypto.decode(t, r, {
				receiverPublicKey: o,
				encoding: a === $.link_mode ? Hu : Vu
			});
			n(e) ? (this.client.core.history.set(t, e), await this.onRelayEventRequest({
				topic: t,
				payload: e,
				attestation: i,
				transportType: a,
				encryptedId: Qu(r)
			})) : u(e) ? (await this.client.core.history.resolve(e), await this.onRelayEventResponse({
				topic: t,
				payload: e,
				transportType: a
			}), this.client.core.history.delete(t, e.id)) : (this.client.logger.error(`onRelayMessage() -> unknown payload: ${JSON.stringify(e)}`), await this.onRelayEventUnknownPayload({
				topic: t,
				payload: e,
				transportType: a
			})), await this.client.core.relayer.messages.ack(t, r);
		} catch (e) {
			this.client.logger.error(`onRelayMessage() -> failed to process an inbound message: ${r}`), this.client.logger.error(e?.message);
		}
	}
	registerExpirerEvents() {
		this.client.core.expirer.on(Tm.expired, async (e) => {
			let { topic: t, id: n } = wl(e.target);
			if (n && this.client.pendingRequest.keys.includes(n)) return await this.deletePendingSessionRequest(n, K("EXPIRED"), !0);
			if (n && this.client.auth.requests.keys.includes(n)) return await this.deletePendingAuthRequest(n, K("EXPIRED"), !0);
			t ? this.client.session.keys.includes(t) && (await this.deleteSession({
				topic: t,
				expirerHasDeleted: !0
			}), this.client.events.emit("session_expire", { topic: t })) : n && (await this.deleteProposal(n, !0), this.client.events.emit("proposal_expire", { id: n }));
		});
	}
	registerSubscriptionCleanup() {
		this.client.core.heartbeat.on("heartbeat_pulse", async () => {
			if (!this.cleanupInProgress) {
				this.cleanupInProgress = !0;
				try {
					await this.cleanupOrphanedSubscriptions();
				} catch (e) {
					this.client.logger.warn(e);
				} finally {
					this.cleanupInProgress = !1;
				}
			}
		});
	}
	registerPairingEvents() {
		this.client.core.pairing.events.on(xm.create, (e) => this.onPairingCreated(e)), this.client.core.pairing.events.on(xm.delete, (e) => {
			this.addToRecentlyDeleted(e.topic, "pairing");
		});
	}
	isValidPairingTopic(e) {
		if (!Z(e, !1)) {
			let { message: t } = K("MISSING_OR_INVALID", `pairing topic should be a string: ${e}`);
			throw Error(t);
		}
		if (!this.client.core.pairing.pairings.keys.includes(e)) {
			let { message: t } = K("NO_MATCHING_KEY", `pairing topic doesn't exist: ${e}`);
			throw Error(t);
		}
		if (Tl(this.client.core.pairing.pairings.get(e).expiry)) {
			let { message: t } = K("EXPIRED", `pairing topic: ${e}`);
			throw Error(t);
		}
	}
	async isValidSessionTopic(e) {
		if (!Z(e, !1)) {
			let { message: t } = K("MISSING_OR_INVALID", `session topic should be a string: ${e}`);
			throw Error(t);
		}
		if (this.checkRecentlyDeleted(e), !this.client.session.keys.includes(e)) {
			let { message: t } = K("NO_MATCHING_KEY", `session topic doesn't exist: ${e}`);
			throw Error(t);
		}
		if (Tl(this.client.session.get(e).expiry)) {
			await this.deleteSession({ topic: e });
			let { message: t } = K("EXPIRED", `session topic: ${e}`);
			throw Error(t);
		}
		if (!this.client.core.crypto.keychain.has(e)) {
			let { message: t } = K("MISSING_OR_INVALID", `session topic does not exist in keychain: ${e}`);
			throw await this.deleteSession({ topic: e }), Error(t);
		}
	}
	async isValidSessionOrPairingTopic(e) {
		if (this.checkRecentlyDeleted(e), this.client.session.keys.includes(e)) await this.isValidSessionTopic(e);
		else if (this.client.core.pairing.pairings.keys.includes(e)) this.isValidPairingTopic(e);
		else if (Z(e, !1)) {
			let { message: t } = K("NO_MATCHING_KEY", `session or pairing topic doesn't exist: ${e}`);
			throw Error(t);
		} else {
			let { message: t } = K("MISSING_OR_INVALID", `session or pairing topic should be a string: ${e}`);
			throw Error(t);
		}
	}
	async isValidProposalId(e) {
		if (!nf(e)) {
			let { message: t } = K("MISSING_OR_INVALID", `proposal id should be a number: ${e}`);
			throw Error(t);
		}
		if (!this.client.proposal.keys.includes(e)) {
			let { message: t } = K("NO_MATCHING_KEY", `proposal id doesn't exist: ${e}`);
			throw Error(t);
		}
		if (Tl(this.client.proposal.get(e).expiryTimestamp)) {
			await this.deleteProposal(e);
			let { message: t } = K("EXPIRED", `proposal id: ${e}`);
			throw Error(t);
		}
	}
	validateRequestExpiry(e) {
		if (e && !gf(e, ph)) {
			let { message: t } = K("MISSING_OR_INVALID", `request() expiry: ${e}. Expiry must be a number (in seconds) between ${ph.min} and ${ph.max}`);
			throw Error(t);
		}
	}
}, Th = class extends Ym {
	constructor(e, t) {
		super(e, t, sh, ih), this.core = e, this.logger = t;
	}
}, Eh = class extends Ym {
	constructor(e, t) {
		super(e, t, lh, ih), this.core = e, this.logger = t;
	}
}, Dh = class extends Ym {
	constructor(e, t) {
		super(e, t, gh, ih, (e) => e.id), this.core = e, this.logger = t;
	}
}, Oh = class extends Ym {
	constructor(e, t) {
		super(e, t, yh, Sh, () => Ch), this.core = e, this.logger = t;
	}
}, kh = class extends Ym {
	constructor(e, t) {
		super(e, t, bh, Sh), this.core = e, this.logger = t;
	}
}, Ah = class extends Ym {
	constructor(e, t) {
		super(e, t, xh, Sh, (e) => e.id), this.core = e, this.logger = t;
	}
}, jh = class {
	constructor(e, t) {
		this.core = e, this.logger = t, this.authKeys = new Oh(this.core, this.logger), this.pairingTopics = new kh(this.core, this.logger), this.requests = new Ah(this.core, this.logger);
	}
	async init() {
		await this.authKeys.init(), await this.pairingTopics.init(), await this.requests.init();
	}
}, Mh = class e extends Zf {
	constructor(e) {
		super(e), this.protocol = "wc", this.version = 2, this.name = ah.name, this.events = new Ee.EventEmitter(), this.on = (e, t) => this.events.on(e, t), this.once = (e, t) => this.events.once(e, t), this.off = (e, t) => this.events.off(e, t), this.removeListener = (e, t) => this.events.removeListener(e, t), this.removeAllListeners = (e) => this.events.removeAllListeners(e), this.connect = async (e) => {
			try {
				return await this.engine.connect(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.pair = async (e) => {
			try {
				return await this.engine.pair(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.approve = async (e) => {
			try {
				return await this.engine.approve(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.reject = async (e) => {
			try {
				return await this.engine.reject(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.update = async (e) => {
			try {
				return await this.engine.update(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.extend = async (e) => {
			try {
				return await this.engine.extend(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.request = async (e) => {
			try {
				return await this.engine.request(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.respond = async (e) => {
			try {
				return await this.engine.respond(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.ping = async (e) => {
			try {
				return await this.engine.ping(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.emit = async (e) => {
			try {
				return await this.engine.emit(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.disconnect = async (e) => {
			try {
				return await this.engine.disconnect(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.find = (e) => {
			try {
				return this.engine.find(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.getPendingSessionRequests = () => {
			try {
				return this.engine.getPendingSessionRequests();
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.authenticate = async (e, t) => {
			try {
				return console.warn("[WalletConnect] `authenticate` is deprecated and will be removed in a future release. Use `connect()`'s `authentication` instead to establish an authenticated session."), await this.engine.authenticate(e, t);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.formatAuthMessage = (e) => {
			try {
				return this.engine.formatAuthMessage(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.approveSessionAuthenticate = async (e) => {
			try {
				return await this.engine.approveSessionAuthenticate(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.rejectSessionAuthenticate = async (e) => {
			try {
				return await this.engine.rejectSessionAuthenticate(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}, this.name = e?.name || ah.name, this.metadata = ul(e?.metadata), this.signConfig = e?.signConfig;
		let t = zf({
			logger: e?.logger || ah.logger,
			name: this.name
		});
		this.logger = t, this.core = e?.core || new nh(e), this.session = new Eh(this.core, this.logger), this.proposal = new Th(this.core, this.logger), this.pendingRequest = new Dh(this.core, this.logger), this.engine = new wh(this), this.auth = new jh(this.core, this.logger);
	}
	static async init(t) {
		let n = new e(t);
		return await n.initialize(), n;
	}
	get context() {
		return A(this.logger);
	}
	get pairing() {
		return this.core.pairing.pairings;
	}
	async initialize() {
		this.logger.trace("Initialized");
		try {
			await this.core.start(), await this.session.init(), await this.proposal.init(), await this.pendingRequest.init(), await this.auth.init(), await this.engine.init(), this.logger.info("SignClient Initialization Success");
		} catch (e) {
			throw this.logger.info("SignClient Initialization Failure"), this.logger.error(e.message), e;
		}
	}
}, Nh = "error", Ph = "wss://relay.walletconnect.org", Fh = "wc", Ih = "universal_provider", Lh = `${Fh}@2:${Ih}:`, Rh = "https://rpc.walletconnect.org/v1/", zh = "generic", Bh = `${Rh}bundler`, Vh = "call_status", Hh = 86400, Uh = { DEFAULT_CHAIN_CHANGED: "default_chain_changed" };
function Wh(e, t, n) {
	let r = Xc(e);
	return t.rpcMap?.[r.reference] || `${Rh}?chainId=${r.namespace}:${r.reference}&projectId=${n}`;
}
function Gh(e) {
	return e.includes(":") ? e.split(":")[1] : e;
}
function Kh(e) {
	return e.map((e) => `${e.split(":")[0]}:${e.split(":")[1]}`);
}
function qh(e, t) {
	let n = Object.keys(t.namespaces).filter((t) => t.includes(e));
	if (!n.length) return [];
	let r = [];
	return n.forEach((e) => {
		let n = t.namespaces[e].accounts;
		r.push(...n);
	}), r;
}
function Jh(e) {
	return Object.fromEntries(Object.entries(e).filter(([e, t]) => t?.chains?.length && t?.chains?.length > 0));
}
function Yh(e = {}, t = {}) {
	return $p(Jh(Xh(e)), Jh(Xh(t)));
}
function Xh(e) {
	let t = {};
	if (!Id(e)) return t;
	for (let [n, r] of Object.entries(e)) {
		let e = kd(n) ? [n] : r.chains, i = r.methods || [], a = r.events || [], o = r.rpcMap || {}, s = Ad(n);
		t[s] = {
			...t[s],
			...r,
			chains: El(e, t[s]?.chains),
			methods: El(i, t[s]?.methods),
			events: El(a, t[s]?.events)
		}, (Id(o) || Id(t[s]?.rpcMap || {})) && (t[s].rpcMap = {
			...o,
			...t[s]?.rpcMap
		});
	}
	return t;
}
function Zh(e) {
	return e.includes(":") ? e.split(":")[2] : e;
}
function Qh(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		let e = r.methods || [], i = r.events || [], a = r.accounts || [];
		t[n] = {
			chains: kd(n) ? [n] : r.chains ? r.chains : Kh(r.accounts),
			methods: e,
			events: i,
			accounts: a
		};
	}
	return t;
}
function $h(e) {
	return typeof e == "number" ? e : e.includes("0x") ? parseInt(e, 16) : (e = e.includes(":") ? e.split(":")[1] : e, isNaN(Number(e)) ? e : Number(e));
}
function eg(e) {
	try {
		let t = JSON.parse(e);
		return typeof t == "object" && !!t && !Array.isArray(t);
	} catch {
		return !1;
	}
}
var tg = {}, ng = (e) => tg[e], rg = (e, t) => {
	tg[e] = t;
}, ig = "eip155", ag = [
	"atomic",
	"flow-control",
	"paymasterService",
	"sessionKeys",
	"auxiliaryFunds"
], og = (e) => e && e.startsWith("0x") ? BigInt(e).toString(10) : e, sg = (e) => e && e.startsWith("0x") ? e : `0x${BigInt(e).toString(16)}`, cg = (e) => Object.keys(e).filter((e) => ag.includes(e)).reduce((t, n) => (t[n] = lg(e[n]), t), {}), lg = (e) => typeof e == "string" && eg(e) ? JSON.parse(e) : e, ug = (e, t, n) => {
	let { sessionProperties: r = {}, scopedProperties: i = {} } = e, a = {};
	if (!Id(i) && !Id(r)) return;
	let o = cg(r);
	for (let e of n) {
		let n = og(e);
		if (!n) continue;
		a[sg(n)] = o;
		let r = i?.[`${ig}:${n}`];
		if (r) {
			let e = r?.[`${ig}:${n}:${t}`];
			a[sg(n)] = {
				...a[sg(n)],
				...cg(e || r)
			};
		}
	}
	for (let [e, t] of Object.entries(a)) Object.keys(t).length === 0 && delete a[e];
	return Object.keys(a).length > 0 ? a : void 0;
}, dg, fg = class e {
	constructor(e) {
		this.storage = e;
	}
	async getItem(e) {
		return await this.storage.getItem(e);
	}
	async setItem(e, t) {
		return await this.storage.setItem(e, t);
	}
	async removeItem(e) {
		return await this.storage.removeItem(e);
	}
	static getStorage(t) {
		return dg ||= new e(t), dg;
	}
};
async function pg(e, t) {
	let n = Xc(e.result.capabilities.caip345.caip2), r = e.result.capabilities.caip345.transactionHashes, i = await Promise.allSettled(r.map((e) => mg(n.reference, e, t))), a = i.filter((e) => e.status === "fulfilled").map((e) => e.value).filter((e) => e);
	i.filter((e) => e.status === "rejected").forEach((e) => console.warn("Failed to fetch transaction receipt:", e.reason));
	let o = !a.length || a.some((e) => !e), s = a.every((e) => e?.status === "0x1"), c = a.every((e) => e?.status === "0x0"), l = a.some((e) => e?.status === "0x0"), u;
	return o ? u = 100 : s ? u = 200 : c ? u = 500 : l && (u = 600), {
		id: e.result.id,
		version: e.request.version,
		atomic: e.request.atomicRequired,
		chainId: e.request.chainId,
		capabilities: e.result.capabilities,
		receipts: a,
		status: u
	};
}
async function mg(e, t, n) {
	return await n(parseInt(e)).request(i("eth_getTransactionReceipt", [t]));
}
async function hg({ sendCalls: e, storage: t }) {
	let n = await t.getItem(Vh);
	await t.setItem(Vh, {
		...n,
		[e.result.id]: {
			request: e.request,
			result: e.result,
			expiry: J(Hh)
		}
	});
}
async function gg({ resultId: e, storage: t }) {
	let n = await t.getItem(Vh);
	if (n) {
		delete n[e], await t.setItem(Vh, n);
		for (let e in n) Tl(n[e].expiry) && delete n[e];
		await t.setItem(Vh, n);
	}
}
async function _g({ resultId: e, storage: t }) {
	let n = (await t.getItem(Vh))?.[e];
	if (n && !Tl(n.expiry)) return n;
	await gg({
		resultId: e,
		storage: t
	});
}
var vg = class {
	constructor(e) {
		this.name = "eip155", this.namespace = e.namespace, this.events = ng("events"), this.client = ng("client"), this.httpProviders = this.createHttpProviders(), this.chainId = parseInt(this.getDefaultChain()), this.storage = fg.getStorage(this.client.core.storage);
	}
	async request(e) {
		switch (e.request.method) {
			case "eth_requestAccounts":
			case "eth_accounts": return this.getAccounts();
			case "wallet_switchEthereumChain": return await this.handleSwitchChain(e);
			case "eth_chainId": return parseInt(this.getDefaultChain());
			case "wallet_getCapabilities": return await this.getCapabilities(e);
			case "wallet_getCallsStatus": return await this.getCallStatus(e);
			case "wallet_sendCalls": return await this.sendCalls(e);
		}
		return this.namespace.methods.includes(e.request.method) ? await this.client.request(e) : this.getHttpProvider().request(e.request);
	}
	updateNamespace(e) {
		this.namespace = Object.assign(this.namespace, e);
	}
	setDefaultChain(e, t) {
		this.httpProviders[e] || this.setHttpProvider(parseInt(e), t);
		let n = this.chainId;
		this.chainId = parseInt(e), this.events.emit(Uh.DEFAULT_CHAIN_CHANGED, {
			currentCaipChainId: `${this.name}:${e}`,
			previousCaipChainId: `${this.name}:${n}`
		});
	}
	requestAccounts() {
		return this.getAccounts();
	}
	getDefaultChain() {
		if (this.chainId) return this.chainId.toString();
		if (this.namespace.defaultChain) return this.namespace.defaultChain;
		let e = this.namespace.chains[0];
		if (!e) throw Error("ChainId not found");
		return e.split(":")[1];
	}
	createHttpProvider(e, t) {
		let n = t || Wh(`${this.name}:${e}`, this.namespace, this.client.core.projectId);
		if (!n) throw Error(`No RPC url provided for chainId: ${e}`);
		return new l(new p(n, ng("disableProviderPing")));
	}
	setHttpProvider(e, t) {
		let n = this.createHttpProvider(e, t);
		n && (this.httpProviders[e] = n);
	}
	createHttpProviders() {
		let e = {};
		return this.namespace.chains.forEach((t) => {
			let n = parseInt(Gh(t));
			e[n] = this.createHttpProvider(n, this.namespace.rpcMap?.[t]);
		}), e;
	}
	getAccounts() {
		let e = this.namespace.accounts;
		return e ? [...new Set(e.filter((e) => e.split(":")[1] === this.chainId.toString()).map((e) => e.split(":")[2]))] : [];
	}
	getHttpProvider(e) {
		let t = e || this.chainId;
		return this.httpProviders[t] || (this.httpProviders = {
			...this.httpProviders,
			[t]: this.createHttpProvider(t)
		}, this.httpProviders[t]);
	}
	async handleSwitchChain(e) {
		let t = e.request.params ? e.request.params[0]?.chainId : "0x0";
		t = t.startsWith("0x") ? t : `0x${t}`;
		let n = parseInt(t, 16);
		if (this.isChainApproved(n)) this.setDefaultChain(`${n}`);
		else if (this.namespace.methods.includes("wallet_switchEthereumChain")) await this.client.request({
			topic: e.topic,
			request: {
				method: e.request.method,
				params: [{ chainId: t }]
			},
			chainId: this.namespace.chains?.[0]
		}), this.setDefaultChain(`${n}`);
		else throw Error(`Failed to switch to chain 'eip155:${n}'. The chain is not approved or the wallet does not support 'wallet_switchEthereumChain' method.`);
		return null;
	}
	isChainApproved(e) {
		return this.namespace.chains.includes(`${this.name}:${e}`);
	}
	async getCapabilities(e) {
		let t = e.request?.params?.[0], n = e.request?.params?.[1] || [];
		if (!t) throw Error("Missing address parameter in `wallet_getCapabilities` request");
		let r = this.client.session.get(e.topic), i = r?.sessionProperties?.capabilities || {}, a = `${t}${n.length > 0 ? n.join(",") : `0x${this.chainId.toString(16)}`}`, o = i?.[a];
		if (o) return o;
		let s;
		try {
			s = ug(r, t, n);
		} catch (e) {
			console.warn("Failed to extract capabilities from session", e);
		}
		if (s) return s;
		let c = await this.client.request(e);
		try {
			await this.client.session.update(e.topic, { sessionProperties: {
				...r.sessionProperties || {},
				capabilities: {
					...i || {},
					[a]: c
				}
			} });
		} catch (e) {
			console.warn("Failed to update session with capabilities", e);
		}
		return c;
	}
	async getCallStatus(e) {
		let t = this.client.session.get(e.topic), n = t.sessionProperties?.bundler_name;
		if (n) {
			let t = this.getBundlerUrl(e.chainId, n);
			try {
				return await this.getUserOperationReceipt(t, e);
			} catch (e) {
				console.warn("Failed to fetch call status from bundler", e, t);
			}
		}
		let r = t.sessionProperties?.bundler_url;
		if (r) try {
			return await this.getUserOperationReceipt(r, e);
		} catch (e) {
			console.warn("Failed to fetch call status from custom bundler", e, r);
		}
		let i = await _g({
			resultId: e.request.params?.[0],
			storage: this.storage
		});
		if (i) try {
			return await pg(i, this.getHttpProvider.bind(this));
		} catch (e) {
			console.warn("Failed to fetch call status from stored send calls", e, i);
		}
		if (this.namespace.methods.includes(e.request.method)) return await this.client.request(e);
		throw Error("Fetching call status not approved by the wallet.");
	}
	async getUserOperationReceipt(e, t) {
		let n = new URL(e), r = await fetch(n, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(i("eth_getUserOperationReceipt", [t.request.params?.[0]]))
		});
		if (!r.ok) throw Error(`Failed to fetch user operation receipt - ${r.status}`);
		return await r.json();
	}
	getBundlerUrl(e, t) {
		return `${Bh}?projectId=${this.client.core.projectId}&chainId=${e}&bundler=${t}`;
	}
	async sendCalls(e) {
		let t = await this.client.request(e), n = e.request.params?.[0], r = t?.id, i = t?.capabilities || {}, a = i?.caip345?.caip2, o = i?.caip345?.transactionHashes;
		return r && a && o?.length && await hg({
			sendCalls: {
				request: n,
				result: t
			},
			storage: this.storage
		}), t;
	}
}, yg = class {
	constructor(e) {
		this.name = zh, this.namespace = e.namespace, this.events = ng("events"), this.client = ng("client"), this.chainId = this.getDefaultChain(), this.name = this.getNamespaceName(), this.httpProviders = this.createHttpProviders();
	}
	updateNamespace(e) {
		this.namespace.chains = [...new Set((this.namespace.chains || []).concat(e.chains || []))], this.namespace.accounts = [...new Set((this.namespace.accounts || []).concat(e.accounts || []))], this.namespace.methods = [...new Set((this.namespace.methods || []).concat(e.methods || []))], this.namespace.events = [...new Set((this.namespace.events || []).concat(e.events || []))], this.httpProviders = this.createHttpProviders();
	}
	requestAccounts() {
		return this.getAccounts();
	}
	request(e) {
		return this.namespace.methods.includes(e.request.method) ? this.client.request(e) : this.getHttpProvider(e.chainId).request(e.request);
	}
	setDefaultChain(e, t) {
		this.httpProviders[e] || this.setHttpProvider(e, t);
		let n = this.chainId;
		this.chainId = e, this.events.emit(Uh.DEFAULT_CHAIN_CHANGED, {
			currentCaipChainId: `${this.name}:${e}`,
			previousCaipChainId: `${this.name}:${n}`
		});
	}
	getDefaultChain() {
		if (this.chainId) return this.chainId;
		if (this.namespace.defaultChain) return this.namespace.defaultChain;
		let e = this.namespace.chains[0];
		if (!e) throw Error("ChainId not found");
		return e.split(":")[1];
	}
	getNamespaceName() {
		let e = this.namespace.chains[0];
		if (!e) throw Error("ChainId not found");
		return Xc(e).namespace;
	}
	getAccounts() {
		let e = this.namespace.accounts;
		return e ? [...new Set(e.filter((e) => e.split(":")[1] === this.chainId.toString()).map((e) => e.split(":")[2]))] : [];
	}
	createHttpProviders() {
		let e = {};
		return this.namespace?.accounts?.forEach((t) => {
			let n = Xc(t), r = this.namespace?.rpcMap?.[`${n.namespace}:${n.reference}`];
			e[n.reference] = this.createHttpProvider(t, r);
		}), e;
	}
	getHttpProvider(e) {
		let t = Xc(e).reference, n = this.httpProviders[t];
		if (typeof n > "u") throw Error(`JSON-RPC provider for ${e} not found`);
		return n;
	}
	setHttpProvider(e, t) {
		let n = this.createHttpProvider(e, t);
		n && (this.httpProviders[e] = n);
	}
	createHttpProvider(e, t) {
		let n = t || Wh(e, this.namespace, this.client.core.projectId);
		if (!n) throw Error(`No RPC url provided for chainId: ${e}`);
		return new l(new p(n, ng("disableProviderPing")));
	}
}, bg = class e {
	constructor(e) {
		this.events = new Ee.default(), this.rpcProviders = {}, this.disableProviderPing = !1, this.providerOpts = e, this.logger = zf({
			logger: e.logger ?? Nh,
			name: this.providerOpts.name ?? Ih
		}), this.disableProviderPing = e?.disableProviderPing || !1;
	}
	static async init(t) {
		let n = new e(t);
		return await n.initialize(), n;
	}
	async request(e, t, n) {
		let [r, i] = this.validateChain(t);
		if (!this.session) throw Error("Please call connect() before request()");
		return await this.getProvider(r).request({
			request: { ...e },
			chainId: `${r}:${i}`,
			topic: this.session.topic,
			expiry: n
		});
	}
	sendAsync(e, t, n, r) {
		let i = (/* @__PURE__ */ new Date()).getTime();
		this.request(e, n, r).then((e) => t(null, a(i, e))).catch((e) => t(e, void 0));
	}
	async enable() {
		if (!this.client) throw Error("Sign Client not initialized");
		return this.session || await this.connect({
			namespaces: this.namespaces,
			optionalNamespaces: this.optionalNamespaces,
			sessionProperties: this.sessionProperties,
			scopedProperties: this.scopedProperties
		}), await this.requestAccounts();
	}
	async disconnect() {
		if (!this.session) throw Error("Please call connect() before enable()");
		await this.client.disconnect({
			topic: this.session?.topic,
			reason: q("USER_DISCONNECTED")
		}), await this.cleanup();
	}
	async connect(e) {
		if (!this.client) throw Error("Sign Client not initialized");
		if (this.connectParams = e, this.setNamespaces(e), this.cleanupPendingPairings(), !e.skipPairing) return await this.pair(e.pairingTopic);
	}
	async authenticate(e, t) {
		if (!this.client) throw Error("Sign Client not initialized");
		this.setNamespaces(e), await this.cleanupPendingPairings();
		let { uri: n, response: r } = await this.client.authenticate(e, t);
		n && (this.uri = n, this.events.emit("display_uri", n));
		let i = await r();
		if (this.session = i.session, this.session) {
			let e = Qh(this.session.namespaces);
			this.namespaces = Yh(this.namespaces, e), await this.persist("namespaces", this.namespaces), this.onConnect();
		}
		return i;
	}
	on(e, t) {
		this.events.on(e, t);
	}
	once(e, t) {
		this.events.once(e, t);
	}
	removeListener(e, t) {
		this.events.removeListener(e, t);
	}
	off(e, t) {
		this.events.off(e, t);
	}
	get isWalletConnect() {
		return !0;
	}
	async pair(e) {
		let { uri: t, approval: n } = await this.client.connect({
			pairingTopic: e,
			requiredNamespaces: this.namespaces,
			optionalNamespaces: this.optionalNamespaces,
			sessionProperties: this.sessionProperties,
			scopedProperties: this.scopedProperties,
			authentication: this.connectParams?.authentication,
			walletPay: this.connectParams?.walletPay
		});
		t && (this.uri = t, this.events.emit("display_uri", t));
		let r = await n();
		this.session = r;
		let i = Qh(r.namespaces);
		return this.namespaces = Yh(this.namespaces, i), await this.persist("namespaces", this.namespaces), await this.persist("optionalNamespaces", this.optionalNamespaces), this.onConnect(), this.session;
	}
	setDefaultChain(e, t) {
		try {
			if (!this.session) return;
			let [n, r] = this.validateChain(e), i = this.getProvider(n);
			i ? i.setDefaultChain(r, t) : this.session && this.logger.warn(`Provider for namespace '${n}' not found in setDefaultChain`);
		} catch (e) {
			if (!/Please call connect/.test(e.message)) throw e;
		}
	}
	async cleanupPendingPairings(e = {}) {
		try {
			this.logger.info("Cleaning up inactive pairings...");
			let t = this.client.pairing.getAll();
			if (!Fd(t)) return;
			for (let n of t) e.deletePairings ? this.client.core.expirer.set(n.topic, 0) : await this.client.core.relayer.subscriber.unsubscribe(n.topic);
			this.logger.info(`Inactive pairings cleared: ${t.length}`);
		} catch (e) {
			this.logger.warn(e, "Failed to cleanup pending pairings");
		}
	}
	abortPairingAttempt() {
		this.logger.warn("abortPairingAttempt is deprecated. This is now a no-op.");
	}
	async checkStorage() {
		this.namespaces = await this.getFromStore("namespaces") || {}, this.optionalNamespaces = await this.getFromStore("optionalNamespaces") || {}, this.session && this.createProviders();
	}
	async initialize() {
		this.logger.trace("Initialized"), await this.createClient(), await this.checkStorage(), this.registerEventListeners();
	}
	async createClient() {
		if (this.client = this.providerOpts.client || await Mh.init({
			core: this.providerOpts.core,
			logger: this.providerOpts.logger || Nh,
			relayUrl: this.providerOpts.relayUrl || Ph,
			projectId: this.providerOpts.projectId,
			metadata: this.providerOpts.metadata,
			storageOptions: this.providerOpts.storageOptions,
			storage: this.providerOpts.storage,
			name: this.providerOpts.name,
			customStoragePrefix: this.providerOpts.customStoragePrefix,
			telemetryEnabled: this.providerOpts.telemetryEnabled
		}), this.providerOpts.session) try {
			this.session = this.client.session.get(this.providerOpts.session.topic);
		} catch (e) {
			throw this.logger.error(e, "Failed to get session"), /* @__PURE__ */ Error(`The provided session: ${this.providerOpts?.session?.topic} doesn't exist in the Sign client`);
		}
		else {
			let e = this.client.session.getAll();
			this.session = e[0];
		}
		this.logger.trace("SignClient Initialized");
	}
	createProviders() {
		if (!this.client) throw Error("Sign Client not initialized");
		if (!this.session) throw Error("Session not initialized. Please call connect() before enable()");
		let e = [...new Set(Object.keys(this.session.namespaces).map((e) => Ad(e)))];
		rg("client", this.client), rg("events", this.events), rg("disableProviderPing", this.disableProviderPing), e.forEach((e) => {
			if (!this.session) return;
			let t = qh(e, this.session);
			if (t?.length === 0) return;
			let n = Kh(t), r = {
				...Yh(this.namespaces, this.optionalNamespaces)[e],
				accounts: t,
				chains: n
			};
			e === "eip155" ? this.rpcProviders[e] = new vg({ namespace: r }) : this.rpcProviders[e] = new yg({ namespace: r });
		});
	}
	registerEventListeners() {
		if (typeof this.client > "u") throw Error("Sign Client is not initialized");
		this.client.on("session_ping", (e) => {
			let { topic: t } = e;
			t === this.session?.topic && this.events.emit("session_ping", e);
		}), this.client.on("session_event", (e) => {
			let { params: t, topic: n } = e;
			if (n !== this.session?.topic) return;
			let { event: r } = t;
			if (r.name === "accountsChanged") {
				let e = r.data;
				e && Fd(e) && this.events.emit("accountsChanged", e.map(Zh));
			} else if (r.name === "chainChanged") {
				let e = t.chainId, n = t.event.data, r = Ad(e), i = $h(e) === $h(n) ? e : `${r}:${$h(n)}`;
				this.onChainChanged({ currentCaipChainId: i });
			} else this.events.emit(r.name, r.data);
			this.events.emit("session_event", e);
		}), this.client.on("session_update", ({ topic: e, params: t }) => {
			if (e !== this.session?.topic) return;
			let { namespaces: n } = t, r = this.client?.session.get(e);
			this.session = {
				...r,
				namespaces: n
			}, this.onSessionUpdate(), this.events.emit("session_update", {
				topic: e,
				params: t
			});
		}), this.client.on("session_delete", async (e) => {
			e.topic === this.session?.topic && (await this.cleanup(), this.events.emit("session_delete", e), this.events.emit("disconnect", {
				...q("USER_DISCONNECTED"),
				data: e.topic
			}));
		}), this.on(Uh.DEFAULT_CHAIN_CHANGED, (e) => {
			this.onChainChanged({
				...e,
				internal: !0
			});
		});
	}
	getProvider(e) {
		return this.rpcProviders[e] || this.rpcProviders[zh];
	}
	onSessionUpdate() {
		Object.keys(this.rpcProviders).forEach((e) => {
			this.getProvider(e).updateNamespace(this.session?.namespaces[e]);
		});
	}
	setNamespaces(e) {
		let { namespaces: t = {}, optionalNamespaces: n = {}, sessionProperties: r, scopedProperties: i } = e;
		this.optionalNamespaces = Yh(t, n), this.sessionProperties = r, this.scopedProperties = i;
	}
	validateChain(e) {
		let [t, n] = e?.split(":") || ["", ""];
		if (!this.namespaces || !Object.keys(this.namespaces).length) return [t, n];
		if (t && !Object.keys(this.namespaces || {}).map((e) => Ad(e)).includes(t)) throw Error(`Namespace '${t}' is not configured. Please call connect() first with namespace config.`);
		if (t && n) return [t, n];
		let r = Ad(Object.keys(this.namespaces)[0]);
		return [r, this.rpcProviders[r].getDefaultChain()];
	}
	async requestAccounts() {
		let [e] = this.validateChain();
		return await this.getProvider(e).requestAccounts();
	}
	async onChainChanged({ currentCaipChainId: e, previousCaipChainId: t, internal: n = !1 }) {
		if (!this.namespaces) return;
		let [r, i] = this.validateChain(e);
		if (i) {
			if (this.updateNamespaceChain(r, i), n) this.events.emit("chainChanged", i), this.emitAccountsChangedOnChainChange({
				namespace: r,
				currentCaipChainId: e,
				previousCaipChainId: t
			});
			else {
				let e = this.getProvider(r);
				e ? e.setDefaultChain(i) : this.session && this.logger.warn(`Provider for namespace '${r}' not found during chain change`);
			}
			await this.persist("namespaces", this.namespaces);
		}
	}
	emitAccountsChangedOnChainChange({ namespace: e, currentCaipChainId: t, previousCaipChainId: n }) {
		try {
			if (n === t) return;
			let r = this.session?.namespaces[e]?.accounts;
			if (!r) return;
			let i = r.filter((e) => e.includes(`${t}:`)).map(Zh);
			if (!Fd(i)) return;
			this.events.emit("accountsChanged", i);
		} catch (e) {
			this.logger.warn(e, "Failed to emit accountsChanged on chain change");
		}
	}
	updateNamespaceChain(e, t) {
		if (!this.namespaces) return;
		let n = this.namespaces[e] ? e : `${e}:${t}`, r = {
			chains: [],
			methods: [],
			events: [],
			defaultChain: t
		};
		this.namespaces[n] ? this.namespaces[n] && (this.namespaces[n].defaultChain = t) : this.namespaces[n] = r;
	}
	onConnect() {
		this.createProviders(), this.events.emit("connect", { session: this.session });
	}
	async cleanup() {
		this.connectParams = void 0, this.namespaces = void 0, this.optionalNamespaces = void 0, this.sessionProperties = void 0, await this.deleteFromStore("namespaces"), await this.deleteFromStore("optionalNamespaces"), await this.deleteFromStore("sessionProperties"), this.session = void 0, this.cleanupPendingPairings({ deletePairings: !0 }), await this.cleanupStorage();
	}
	async persist(e, t) {
		let n = this.session?.topic || "";
		await this.client.core.storage.setItem(`${Lh}/${e}${n}`, t);
	}
	async getFromStore(e) {
		let t = this.session?.topic || "";
		return await this.client.core.storage.getItem(`${Lh}/${e}${t}`);
	}
	async deleteFromStore(e) {
		let t = this.session?.topic || "";
		await this.client.core.storage.removeItem(`${Lh}/${e}${t}`);
	}
	async cleanupStorage() {
		try {
			if (this.client?.session.length > 0) return;
			let e = await this.client.core.storage.getKeys();
			for (let t of e) t.startsWith(Lh) && await this.client.core.storage.removeItem(t);
		} catch (e) {
			this.logger.warn(e, "Failed to cleanup storage");
		}
	}
}, xg = "wc@2:ethereum_provider:", Sg = "https://rpc.walletconnect.org/v1/", Cg = ["eth_sendTransaction", "personal_sign"], wg = [
	"eth_accounts",
	"eth_requestAccounts",
	"eth_sendRawTransaction",
	"eth_sign",
	"eth_signTransaction",
	"eth_signTypedData",
	"eth_signTypedData_v3",
	"eth_signTypedData_v4",
	"eth_sendTransaction",
	"personal_sign",
	"wallet_switchEthereumChain",
	"wallet_addEthereumChain",
	"wallet_getPermissions",
	"wallet_requestPermissions",
	"wallet_registerOnboarding",
	"wallet_watchAsset",
	"wallet_scanQRCode",
	"wallet_sendCalls",
	"wallet_getCapabilities",
	"wallet_getCallsStatus",
	"wallet_showCallsStatus"
], Tg = ["chainChanged", "accountsChanged"], Eg = [
	"chainChanged",
	"accountsChanged",
	"message",
	"disconnect",
	"connect"
], Dg = async () => {
	let { createAppKit: e } = await import("./core-DPGSm0Yv.js");
	return e;
};
function Og(e) {
	return Number(e[0].split(":")[1]);
}
function kg(e) {
	return `0x${e.toString(16)}`;
}
function Ag(e) {
	let { chains: t, optionalChains: n, methods: r, optionalMethods: i, events: a, optionalEvents: o, rpcMap: s } = e;
	if (!Fd(t)) throw Error("Invalid chains");
	let c = {
		chains: t,
		methods: r || Cg,
		events: a || Tg,
		rpcMap: { ...t.length ? { [Og(t)]: s[Og(t)] } : {} }
	}, l = a?.filter((e) => !Tg.includes(e)), u = r?.filter((e) => !Cg.includes(e));
	if (!n && !o && !i && !l?.length && !u?.length) return { required: t.length ? c : void 0 };
	let d = l?.length && u?.length || !n, f = {
		chains: [...new Set(d ? c.chains.concat(n || []) : n)],
		methods: [...new Set(c.methods.concat(i?.length ? i : wg))],
		events: [...new Set(c.events.concat(o?.length ? o : Eg))],
		rpcMap: s
	};
	return {
		required: t.length ? c : void 0,
		optional: n.length ? f : void 0
	};
}
var jg = class e {
	constructor() {
		this.events = new Ee.EventEmitter(), this.namespace = "eip155", this.accounts = [], this.chainId = 1, this.STORAGE_KEY = xg, this.on = (e, t) => (this.events.on(e, t), this), this.once = (e, t) => (this.events.once(e, t), this), this.removeListener = (e, t) => (this.events.removeListener(e, t), this), this.off = (e, t) => (this.events.off(e, t), this), this.parseAccount = (e) => this.isCompatibleChainId(e) ? this.parseAccountId(e).address : e, this.signer = {}, this.rpc = {};
	}
	static async init(t) {
		let n = new e();
		return await n.initialize(t), n;
	}
	async request(e, t) {
		return await this.signer.request(e, this.formatChainId(this.chainId), t);
	}
	sendAsync(e, t, n) {
		this.signer.sendAsync(e, t, this.formatChainId(this.chainId), n);
	}
	get connected() {
		return this.signer.client ? this.signer.client.core.relayer.connected : !1;
	}
	get connecting() {
		return this.signer.client ? this.signer.client.core.relayer.connecting : !1;
	}
	async enable() {
		return this.session || await this.connect(), await this.request({ method: "eth_requestAccounts" });
	}
	async connect(e) {
		if (!this.signer.client) throw Error("Provider not initialized. Call init() first");
		this.loadConnectOpts(e);
		let { required: t, optional: n } = Ag(this.rpc);
		try {
			let r = await new Promise(async (r, i) => {
				this.rpc.showQrModal && (this.modal?.open(), this.modal?.subscribeState((e) => {
					!e.open && !this.signer.session && (this.signer.abortPairingAttempt(), i(/* @__PURE__ */ Error("Connection request reset. Please try again.")));
				}));
				let a = e?.scopedProperties ? { [this.namespace]: e.scopedProperties } : void 0;
				await this.signer.connect({
					namespaces: { ...t && { [this.namespace]: t } },
					...n && { optionalNamespaces: { [this.namespace]: n } },
					pairingTopic: e?.pairingTopic,
					scopedProperties: a
				}).then((e) => {
					r(e);
				}).catch((e) => {
					this.modal?.showErrorMessage("Unable to connect"), i(Error(e.message));
				});
			});
			if (!r) return;
			let i = Zc(r.namespaces, [this.namespace]);
			this.setChainIds(this.rpc.chains.length ? this.rpc.chains : i), this.setAccounts(i), this.events.emit("connect", { chainId: kg(this.chainId) });
		} catch (e) {
			throw this.signer.logger.error(e), e;
		} finally {
			this.modal?.close();
		}
	}
	async authenticate(e, t) {
		if (!this.signer.client) throw Error("Provider not initialized. Call init() first");
		this.loadConnectOpts({ chains: e?.chains });
		try {
			let n = await new Promise(async (n, r) => {
				this.rpc.showQrModal && (this.modal?.open(), this.modal?.subscribeState((e) => {
					!e.open && !this.signer.session && (this.signer.abortPairingAttempt(), r(/* @__PURE__ */ Error("Connection request reset. Please try again.")));
				})), await this.signer.authenticate({
					...e,
					chains: this.rpc.chains
				}, t).then((e) => {
					n(e);
				}).catch((e) => {
					this.modal?.showErrorMessage("Unable to connect"), r(Error(e.message));
				});
			}), r = n.session;
			if (r) {
				let e = Zc(r.namespaces, [this.namespace]);
				this.setChainIds(this.rpc.chains.length ? this.rpc.chains : e), this.setAccounts(e), this.events.emit("connect", { chainId: kg(this.chainId) });
			}
			return n;
		} catch (e) {
			throw this.signer.logger.error(e), e;
		} finally {
			this.modal?.close();
		}
	}
	async disconnect() {
		this.session && await this.signer.disconnect(), this.reset();
	}
	get isWalletConnect() {
		return !0;
	}
	get session() {
		return this.signer.session;
	}
	registerEventListeners() {
		this.signer.on("session_event", (e) => {
			let { params: t } = e, { event: n } = t;
			n.name === "accountsChanged" ? (this.accounts = this.parseAccounts(n.data), this.events.emit("accountsChanged", this.accounts)) : n.name === "chainChanged" ? this.setChainId(this.formatChainId(n.data)) : this.events.emit(n.name, n.data), this.events.emit("session_event", e);
		}), this.signer.on("accountsChanged", (e) => {
			this.accounts = this.parseAccounts(e), this.events.emit("accountsChanged", this.accounts);
		}), this.signer.on("chainChanged", (e) => {
			let t = parseInt(e);
			this.chainId = t, this.events.emit("chainChanged", kg(this.chainId)), this.persist();
		}), this.signer.on("session_update", (e) => {
			this.events.emit("session_update", e);
		}), this.signer.on("session_delete", (e) => {
			this.reset(), this.events.emit("session_delete", e), this.events.emit("disconnect", {
				...q("USER_DISCONNECTED"),
				data: e.topic,
				name: "USER_DISCONNECTED"
			});
		}), this.signer.on("display_uri", (e) => {
			this.events.emit("display_uri", e);
		});
	}
	switchEthereumChain(e) {
		this.request({
			method: "wallet_switchEthereumChain",
			params: [{ chainId: e.toString(16) }]
		});
	}
	isCompatibleChainId(e) {
		return typeof e == "string" && e.startsWith(`${this.namespace}:`);
	}
	formatChainId(e) {
		return `${this.namespace}:${e}`;
	}
	parseChainId(e) {
		return Number(e.split(":")[1]);
	}
	setChainIds(e) {
		let t = e.filter((e) => this.isCompatibleChainId(e)).map((e) => this.parseChainId(e));
		t.length && (this.chainId = t[0], this.events.emit("chainChanged", kg(this.chainId)), this.persist());
	}
	setChainId(e) {
		if (this.isCompatibleChainId(e)) {
			let t = this.parseChainId(e);
			this.chainId = t, this.switchEthereumChain(t);
		}
	}
	parseAccountId(e) {
		let [t, n, r] = e.split(":");
		return {
			chainId: `${t}:${n}`,
			address: r
		};
	}
	setAccounts(e) {
		this.accounts = e.filter((e) => this.parseChainId(this.parseAccountId(e).chainId) === this.chainId).map((e) => this.parseAccountId(e).address), this.events.emit("accountsChanged", this.accounts);
	}
	getRpcConfig(e) {
		let t = e?.chains ?? [], n = e?.optionalChains ?? [], r = t.concat(n);
		if (!r.length) throw Error("No chains specified in either `chains` or `optionalChains`");
		let i = t.length ? e?.methods || Cg : [], a = t.length ? e?.events || Tg : [], o = e?.optionalMethods || [], s = e?.optionalEvents || [], c = e?.rpcMap || this.buildRpcMap(r, e.projectId), l = e?.qrModalOptions || void 0;
		return {
			chains: t?.map((e) => this.formatChainId(e)),
			optionalChains: n.map((e) => this.formatChainId(e)),
			methods: i,
			events: a,
			optionalMethods: o,
			optionalEvents: s,
			rpcMap: c,
			showQrModal: !!e?.showQrModal,
			qrModalOptions: l,
			projectId: e.projectId,
			metadata: e.metadata
		};
	}
	buildRpcMap(e, t) {
		let n = {};
		return e.forEach((e) => {
			n[e] = this.getRpcUrl(e, t);
		}), n;
	}
	async initialize(e) {
		if (this.rpc = this.getRpcConfig(e), this.chainId = this.rpc.chains.length ? Og(this.rpc.chains) : Og(this.rpc.optionalChains), this.signer = await bg.init({
			projectId: this.rpc.projectId,
			metadata: this.rpc.metadata,
			disableProviderPing: e.disableProviderPing,
			relayUrl: e.relayUrl,
			storage: e.storage,
			storageOptions: e.storageOptions,
			customStoragePrefix: e.customStoragePrefix,
			telemetryEnabled: e.telemetryEnabled,
			logger: e.logger,
			client: e.client,
			core: e.core
		}), this.registerEventListeners(), await this.loadPersistedSession(), this.rpc.showQrModal) {
			let e;
			try {
				let t = await Dg(), { convertWCMToAppKitOptions: n } = await Promise.resolve().then(function() {
					return Ig;
				}), r = n({
					...this.rpc.qrModalOptions,
					chains: [.../* @__PURE__ */ new Set([...this.rpc.chains, ...this.rpc.optionalChains])],
					metadata: this.rpc.metadata,
					projectId: this.rpc.projectId
				});
				if (!r.networks.length) throw Error("No networks found for WalletConnect");
				e = t({
					...r,
					universalProvider: this.signer,
					manualWCControl: !0,
					enableMobileFullScreen: this.rpc.qrModalOptions?.enableMobileFullScreen === !0
				});
			} catch (e) {
				throw console.warn(e), /* @__PURE__ */ Error("To use QR modal, please install @reown/appkit package");
			}
			if (e) try {
				this.modal = e;
			} catch (e) {
				throw this.signer.logger.error(e), /* @__PURE__ */ Error("Could not generate WalletConnectModal Instance");
			}
		}
	}
	loadConnectOpts(e) {
		if (!e) return;
		let { chains: t, optionalChains: n, rpcMap: r } = e;
		t && Fd(t) && (this.rpc.chains = t.map((e) => this.formatChainId(e)), t.forEach((e) => {
			this.rpc.rpcMap[e] = r?.[e] || this.getRpcUrl(e);
		})), n && Fd(n) && (this.rpc.optionalChains = [], this.rpc.optionalChains = n?.map((e) => this.formatChainId(e)), n.forEach((e) => {
			this.rpc.rpcMap[e] = r?.[e] || this.getRpcUrl(e);
		}));
	}
	getRpcUrl(e, t) {
		return this.rpc.rpcMap?.[e] || `${Sg}?chainId=eip155:${e}&projectId=${t || this.rpc.projectId}`;
	}
	async loadPersistedSession() {
		if (this.session) try {
			let e = await this.signer.client.core.storage.getItem(`${this.STORAGE_KEY}/chainId`), t = this.session.namespaces[`${this.namespace}:${e}`] ? this.session.namespaces[`${this.namespace}:${e}`] : this.session.namespaces[this.namespace];
			this.setChainIds(e ? [this.formatChainId(e)] : t?.accounts), this.setAccounts(t?.accounts);
		} catch (e) {
			this.signer.logger.error("Failed to load persisted session, clearing state..."), this.signer.logger.error(e), await this.disconnect().catch((e) => this.signer.logger.warn(e));
		}
	}
	reset() {
		this.chainId = 1, this.accounts = [];
	}
	persist() {
		this.session && this.signer.client.core.storage.setItem(`${this.STORAGE_KEY}/chainId`, this.chainId);
	}
	parseAccounts(e) {
		return typeof e == "string" || e instanceof String ? [this.parseAccount(e)] : e.map((e) => this.parseAccount(e));
	}
};
function Mg(e) {
	if (e) return {
		"--w3m-font-family": e["--wcm-font-family"],
		"--w3m-accent": e["--wcm-accent-color"],
		"--w3m-color-mix": e["--wcm-background-color"],
		"--w3m-z-index": e["--wcm-z-index"] ? Number(e["--wcm-z-index"]) : void 0,
		"--w3m-qr-color": e["--wcm-accent-color"],
		"--w3m-font-size-master": e["--wcm-text-medium-regular-size"],
		"--w3m-border-radius-master": e["--wcm-container-border-radius"],
		"--w3m-color-mix-strength": 0
	};
}
var Ng = (e) => {
	let [t, n] = e.split(":");
	return Fg({
		id: n,
		caipNetworkId: e,
		chainNamespace: t,
		name: "",
		nativeCurrency: {
			name: "",
			symbol: "",
			decimals: 8
		},
		rpcUrls: { default: { http: ["https://rpc.walletconnect.org/v1"] } }
	});
};
function Pg(e) {
	let t = e.chains?.map(Ng).filter(Boolean);
	if (t.length === 0) throw Error("At least one chain must be specified");
	let n = t.find((t) => t.id === e.defaultChain?.id), r = {
		projectId: e.projectId,
		networks: t,
		themeMode: e.themeMode,
		themeVariables: Mg(e.themeVariables),
		chainImages: e.chainImages,
		connectorImages: e.walletImages,
		defaultNetwork: n,
		metadata: {
			...e.metadata,
			name: e.metadata?.name || "WalletConnect",
			description: e.metadata?.description || "Connect to WalletConnect-compatible wallets",
			url: e.metadata?.url || "https://walletconnect.org",
			icons: e.metadata?.icons || ["https://walletconnect.org/walletconnect-logo.png"]
		},
		showWallets: !0,
		featuredWalletIds: e.explorerRecommendedWalletIds === "NONE" ? [] : Array.isArray(e.explorerRecommendedWalletIds) ? e.explorerRecommendedWalletIds : [],
		excludeWalletIds: e.explorerExcludedWalletIds === "ALL" ? [] : Array.isArray(e.explorerExcludedWalletIds) ? e.explorerExcludedWalletIds : [],
		enableEIP6963: !1,
		enableInjected: !1,
		enableCoinbase: !0,
		enableWalletConnect: !0,
		features: {
			email: !1,
			socials: !1
		}
	};
	if (e.mobileWallets?.length || e.desktopWallets?.length) {
		let t = [...(e.mobileWallets || []).map((e) => ({
			id: e.id,
			name: e.name,
			links: e.links
		})), ...(e.desktopWallets || []).map((e) => ({
			id: e.id,
			name: e.name,
			links: {
				native: e.links.native,
				universal: e.links.universal
			}
		}))], n = [...r.featuredWalletIds || [], ...r.excludeWalletIds || []], i = t.filter((e) => !n.includes(e.id));
		i.length && (r.customWallets = i);
	}
	return r;
}
function Fg(e) {
	return {
		formatters: void 0,
		fees: void 0,
		serializers: void 0,
		...e
	};
}
var Ig = Object.freeze({
	__proto__: null,
	convertWCMToAppKitOptions: Pg,
	defineChain: Fg
}), Lg = /* @__PURE__ */ e(ce(), 1), Rg = class extends ve {
	async initialize() {
		ue.debug("Initializing WalletConnect V2 connector", { wallet: this.walletClientType });
		let e = await this.createProvider();
		if (this.provider = e, this.proxyProvider.setWalletProvider(e), this.subscribeListeners(), e.session) {
			let e = this.walletProvider?.session?.peer.metadata;
			ue.debug("Restoring existing WalletConnect session", {
				peerName: e?.name,
				accountsCount: this.walletProvider?.accounts?.length
			}), this.walletProvider?.session?.peer.metadata.url && (this.walletEntry = fe(this.walletProvider?.session?.peer.metadata.url), this.walletClientType = this.walletEntry?.slug || "unknown"), this.connected = !0, await this.syncAccounts();
		}
		this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		ue.connectionStart(this.walletClientType, "wallet_connect_v2", { showPrompt: e.showPrompt }), e.showPrompt && await this.promptConnection();
		let t = await this.getConnectedWallet();
		return t && ue.connectionSuccess(this.walletClientType), t;
	}
	async isConnected() {
		return !!this.walletProvider?.connected;
	}
	get walletBranding() {
		let e = this.walletProvider?.session?.peer.metadata.icons?.[0];
		return {
			name: me(this.walletProvider?.session?.peer.metadata.name || "") || "WalletConnect",
			icon: typeof e == "string" ? e : he,
			id: this.walletProvider?.session?.peer.metadata.name.toLowerCase() || "wallet_connect_v2"
		};
	}
	async resetConnection(e) {
		let t = this.walletClientType;
		ue.debug("Resetting WalletConnect connection for new wallet", {
			previousWallet: t,
			newWallet: e
		}), this.walletProvider && this.walletProvider.connected && (await this.walletProvider.disconnect(), this.walletProvider.signer.session = void 0, this.walletClientType = e, this.redirectUri = void 0, this.fallbackUniversalRedirectUri = void 0, Ce(), this.onDisconnect());
	}
	async promptConnection() {
		if (this.provider) return ue.debug("Prompting WalletConnect connection", { wallet: this.walletClientType }), new Promise(((e, t) => {
			(async () => {
				ue.debug("Enabling WalletConnect provider", {
					wallet: this.walletClientType,
					timeoutMs: this.proxyProvider.rpcTimeoutDuration
				});
				let t = "", n = await Promise.race([this.walletProvider?.enable(), this.proxyProvider.walletTimeout().then((() => {}))]);
				if (n?.length && (t = n[0], ue.debug("WalletConnect accounts received", {
					address: t,
					accountsCount: n.length
				})), !t || t === "") throw new le("Unable to retrieve address");
				this.walletProvider?.session?.peer.metadata.url && (this.walletEntry = fe(this.walletProvider?.session?.peer.metadata.url), this.walletClientType = this.walletEntry?.slug || "unknown", ue.debug("Identified wallet from session", { wallet: this.walletClientType }), this.proxyProvider.rpcTimeoutDuration = ge(this.rpcConfig, this.walletClientType)), this.connected = !0, await this.syncAccounts(n), e();
			})().catch(((e) => {
				ue.connectionFailed(this.walletClientType, e, { method: "wallet_connect_v2" }), t(e ? ye(e) : new le("Unknown error during connection"));
			}));
		}));
		ue.warn("WalletConnect provider not initialized");
	}
	disconnect() {
		this.walletProvider?.disconnect().then((() => {
			this.onDisconnect();
		})).catch((() => console.warn("Unable to disconnect WalletConnect provider")));
	}
	get walletProvider() {
		return this.proxyProvider.walletProvider;
	}
	setWalletProvider(e) {
		this.proxyProvider.setWalletProvider(e);
	}
	async createProvider() {
		ue.debug("Creating WalletConnect EthereumProvider", {
			chainsCount: this.chains.length,
			defaultChainId: this.defaultChain.id
		});
		let e = {};
		for (let t of this.chains) {
			let n = de(t.id, this.chains, this.rpcConfig, this.privyAppId);
			n && (e[t.id] = n);
		}
		let t = this.shouldEnforceDefaultChainOnConnect ? [this.defaultChain.id] : [], n = this.chains.map(((e) => e.id));
		ue.debug("Initializing WalletConnect EthereumProvider", {
			requiredChains: t.join(", ") || "none",
			optionalChainsCount: n.length
		});
		let r = await jg.init({
			projectId: this.walletConnectCloudProjectId,
			chains: t,
			optionalChains: n,
			optionalEvents: Eg,
			optionalMethods: wg,
			rpcMap: e,
			showQrModal: !1,
			metadata: {
				description: this.privyAppName,
				name: this.privyAppName,
				url: window.location.origin,
				icons: []
			}
		});
		return r.on("display_uri", ((e) => {
			if (ue.debug("WalletConnect URI generated", {
				wallet: this.walletClientType,
				isMobile: Lg.isMobile,
				hasWalletEntry: !!this.walletEntry
			}), ue.debug("Aborting WalletConnect pairing attempt"), r.signer.abortPairingAttempt(), xe(), !this.showPrivyQrModal) throw new le("WalletConnect modal not available - Privy handles wallet connections through its own UI");
			if (Lg.isMobile && this.walletEntry) {
				let { redirect: t, href: n } = we(e, this.walletEntry), r = t.startsWith("http");
				ue.debug("Opening mobile wallet via deep link", {
					wallet: this.walletEntry.name,
					redirectType: r ? "universal" : "native"
				}), Se(t, "_self"), Te({
					href: n,
					name: this.walletEntry.metadata?.shortName || this.walletEntry.name
				});
				let i = be(e, this.walletEntry);
				return this.redirectUri = t, this.fallbackUniversalRedirectUri = i?.redirect, this.showPrivyQrModal({
					native: t,
					universal: t
				});
			}
			if (ue.debug("Displaying WalletConnect QR code", { wallet: this.walletEntry?.name || "generic" }), this.redirectUri = void 0, this.walletEntry) {
				let t = be(e, this.walletEntry);
				this.fallbackUniversalRedirectUri = t?.redirect;
			}
			this.showPrivyQrModal({
				native: e,
				universal: void 0
			});
		})), r.on("connect", (() => {
			let e = r.session?.peer.metadata;
			ue.debug("WalletConnect session established", {
				peerName: e?.name,
				peerIcon: e?.icons?.[0] ? "present" : "none"
			}), r.session?.peer.metadata.url && (this.walletEntry = fe(r.session?.peer.metadata.url), this.walletClientType = this.walletEntry?.slug || "unknown");
		})), r;
	}
	async enableProvider() {
		return this.walletProvider?.connected ? Promise.resolve(this.walletProvider.accounts) : await this.walletProvider?.enable();
	}
	setWalletEntry(e, t) {
		this.walletEntry = e, this.showPrivyQrModal = t;
	}
	constructor({ walletConnectCloudProjectId: e, rpcConfig: t, chains: n, defaultChain: r, shouldEnforceDefaultChainOnConnect: i, privyAppId: a, privyAppName: o, walletClientType: s }) {
		super(s || "unknown", n, r, t), this.connectorType = "wallet_connect_v2", this.privyAppId = a, this.privyAppName = o, this.walletConnectCloudProjectId = e, this.rpcConfig = t, this.shouldEnforceDefaultChainOnConnect = i, this.proxyProvider = new _e(void 0, this.rpcTimeoutDuration), s && (this.walletEntry = pe(s), this.walletClientType = s);
	}
};
export { Rg as WalletConnectV2WalletConnector };
