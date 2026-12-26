import { $ as e, A as t, B as n, Bt as r, C as i, D as a, E as o, F as s, Gt as c, H as l, Ht as u, J as d, K as f, Kt as p, L as m, M as h, O as g, Q as _, R as v, U as y, Ut as b, V as x, Vt as ee, W as S, Wt as te, X as C, Xt as ne, Y as re, Yt as ie, Z as ae, f as oe, i as se, j as ce, k as le, q as ue, rt as de, s as fe, w as pe, z as me, zt as he } from "./AbiItem-DqXzfrn1.js";
import { $ as ge, B as w, Ct as _e, F as ve, Ft as ye, Ht as be, I as T, It as xe, J as E, Jt as Se, K as D, L as Ce, Mn as O, Nt as we, Ot as Te, P as Ee, Pt as De, Q as k, U as Oe, V as A, X as ke, Xt as Ae, Y as je, Z as Me, dn as Ne, et as Pe, fn as Fe, ft as Ie, jn as Le, jt as Re, kt as ze, nt as Be, pt as j, q as M, rt as Ve, tt as He, un as Ue, wt as We, z as Ge } from "./call-CzYIhsR4.js";
import { t as Ke } from "./sendTransaction-DjCSBzw3.js";
import { n as qe, r as Je, t as Ye } from "./writeContract-uLeQtx-j.js";
import { a as Xe, i as Ze, o as Qe, r as $e, s as et, t as tt } from "./secp256k1-14dBUPIg.js";
import { M as N, N as nt, P as rt, a as it, b as at, d as ot, f as P, g as F, k as st, m as ct, r as lt, v as I, x as ut } from "./getAddress-CHQ-dWP5.js";
// node_modules/viem/_esm/utils/transaction/assertTransaction.js
function dt(e) {
	let { authorizationList: t } = e;
	if (t) for (let e of t) {
		let { chainId: t } = e, n = e.address;
		if (!lt(n)) throw new nt({ address: n });
		if (t < 0) throw new Te({ chainId: t });
	}
	pt(e);
}
function ft(e) {
	let { blobVersionedHashes: t } = e;
	if (t) {
		if (t.length === 0) throw new ee();
		for (let e of t) {
			let t = ut(e), n = I(Ne(e, 0, 1));
			if (t !== 32) throw new u({
				hash: e,
				size: t
			});
			if (n !== 1) throw new b({
				hash: e,
				version: n
			});
		}
	}
	pt(e);
}
function pt(e) {
	let { chainId: t, maxPriorityFeePerGas: n, maxFeePerGas: r, to: i } = e;
	if (t <= 0) throw new Te({ chainId: t });
	if (i && !lt(i)) throw new nt({ address: i });
	if (r && r > ze) throw new _e({ maxFeePerGas: r });
	if (typeof n == "bigint" && typeof r == "bigint" && n > r) throw new We({
		maxFeePerGas: r,
		maxPriorityFeePerGas: n
	});
}
function mt(e) {
	let { chainId: t, maxPriorityFeePerGas: n, gasPrice: r, maxFeePerGas: i, to: a } = e;
	if (t <= 0) throw new Te({ chainId: t });
	if (a && !lt(a)) throw new nt({ address: a });
	if (n || i) throw new rt("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid EIP-2930 Transaction attribute.");
	if (r && r > ze) throw new _e({ maxFeePerGas: r });
}
function ht(e) {
	let { chainId: t, maxPriorityFeePerGas: n, gasPrice: r, maxFeePerGas: i, to: a } = e;
	if (a && !lt(a)) throw new nt({ address: a });
	if (t !== void 0 && t <= 0) throw new Te({ chainId: t });
	if (n || i) throw new rt("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid Legacy Transaction attribute.");
	if (r && r > ze) throw new _e({ maxFeePerGas: r });
}
// node_modules/viem/_esm/utils/transaction/serializeAccessList.js
function gt(e) {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let { address: r, storageKeys: i } = e[n];
		for (let e = 0; e < i.length; e++) if (i[e].length - 2 != 64) throw new ye({ storageKey: i[e] });
		if (!lt(r, { strict: !1 })) throw new nt({ address: r });
		t.push([r, i]);
	}
	return t;
}
// node_modules/viem/_esm/utils/transaction/serializeTransaction.js
function _t(e, t) {
	let n = he(e);
	return n === "eip1559" ? bt(e, t) : n === "eip2930" ? xt(e, t) : n === "eip4844" ? yt(e, t) : n === "eip7702" ? vt(e, t) : St(e, t);
}
function vt(e, t) {
	let { authorizationList: n, chainId: r, gas: i, nonce: a, to: o, value: s, maxFeePerGas: c, maxPriorityFeePerGas: l, accessList: u, data: d } = e;
	dt(e);
	let f = gt(u), p = wt(n);
	return Ue(["0x04", ie([
		P(r),
		a ? P(a) : "0x",
		l ? P(l) : "0x",
		c ? P(c) : "0x",
		i ? P(i) : "0x",
		o ?? "0x",
		s ? P(s) : "0x",
		d ?? "0x",
		f,
		p,
		...Ct(e, t)
	])]);
}
function yt(e, t) {
	let { chainId: n, gas: i, nonce: a, to: o, value: s, maxFeePerBlobGas: l, maxFeePerGas: u, maxPriorityFeePerGas: d, accessList: f, data: m } = e;
	ft(e);
	let h = e.blobVersionedHashes, g = e.sidecars;
	if (e.blobs && (h === void 0 || g === void 0)) {
		let t = typeof e.blobs[0] == "string" ? e.blobs : e.blobs.map((e) => ot(e)), n = e.kzg, i = p({
			blobs: t,
			kzg: n
		});
		if (h === void 0 && (h = te({ commitments: i })), g === void 0) {
			let e = c({
				blobs: t,
				commitments: i,
				kzg: n
			});
			g = r({
				blobs: t,
				commitments: i,
				proofs: e
			});
		}
	}
	let _ = gt(f), v = [
		P(n),
		a ? P(a) : "0x",
		d ? P(d) : "0x",
		u ? P(u) : "0x",
		i ? P(i) : "0x",
		o ?? "0x",
		s ? P(s) : "0x",
		m ?? "0x",
		_,
		l ? P(l) : "0x",
		h ?? [],
		...Ct(e, t)
	], y = [], b = [], x = [];
	if (g) for (let e = 0; e < g.length; e++) {
		let { blob: t, commitment: n, proof: r } = g[e];
		y.push(t), b.push(n), x.push(r);
	}
	return Ue(["0x03", ie(g ? [
		v,
		y,
		b,
		x
	] : v)]);
}
function bt(e, t) {
	let { chainId: n, gas: r, nonce: i, to: a, value: o, maxFeePerGas: s, maxPriorityFeePerGas: c, accessList: l, data: u } = e;
	pt(e);
	let d = gt(l), f = [
		P(n),
		i ? P(i) : "0x",
		c ? P(c) : "0x",
		s ? P(s) : "0x",
		r ? P(r) : "0x",
		a ?? "0x",
		o ? P(o) : "0x",
		u ?? "0x",
		d,
		...Ct(e, t)
	];
	return Ue(["0x02", ie(f)]);
}
function xt(e, t) {
	let { chainId: n, gas: r, data: i, nonce: a, to: o, value: s, accessList: c, gasPrice: l } = e;
	mt(e);
	let u = gt(c), d = [
		P(n),
		a ? P(a) : "0x",
		l ? P(l) : "0x",
		r ? P(r) : "0x",
		o ?? "0x",
		s ? P(s) : "0x",
		i ?? "0x",
		u,
		...Ct(e, t)
	];
	return Ue(["0x01", ie(d)]);
}
function St(e, t) {
	let { chainId: n = 0, gas: r, data: i, nonce: a, to: o, value: s, gasPrice: c } = e;
	ht(e);
	let l = [
		a ? P(a) : "0x",
		c ? P(c) : "0x",
		r ? P(r) : "0x",
		o ?? "0x",
		s ? P(s) : "0x",
		i ?? "0x"
	];
	if (t) {
		let e = (() => {
			if (t.v >= 35n) return (t.v - 35n) / 2n > 0 ? t.v : 27n + (t.v === 35n ? 0n : 1n);
			if (n > 0) return BigInt(n * 2) + BigInt(35n + t.v - 27n);
			let e = 27n + (t.v === 27n ? 0n : 1n);
			if (t.v !== e) throw new Re({ v: t.v });
			return e;
		})(), r = at(t.r), i = at(t.s);
		l = [
			...l,
			P(e),
			r === "0x00" ? "0x" : r,
			i === "0x00" ? "0x" : i
		];
	} else n > 0 && (l = [
		...l,
		P(n),
		"0x",
		"0x"
	]);
	return ie(l);
}
function Ct(e, t) {
	let n = t ?? e, { v: r, yParity: i } = n;
	if (n.r === void 0 || n.s === void 0 || r === void 0 && i === void 0) return [];
	let a = at(n.r), o = at(n.s);
	return [
		typeof i == "number" ? i ? P(1) : "0x" : r === 0n ? "0x" : r === 1n ? P(1) : r === 27n ? "0x" : P(1),
		a === "0x00" ? "0x" : a,
		o === "0x00" ? "0x" : o
	];
}
// node_modules/viem/_esm/utils/authorization/serializeAuthorizationList.js
function wt(e) {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n of e) {
		let { chainId: e, nonce: r, ...i } = n, a = n.address, o = Ct({}, i);
		o.length > 0 && i.yParity && (o[0] = ct(i.yParity)), t.push([
			e ? ct(e) : "0x",
			a,
			r ? ct(r) : "0x",
			...o
		]);
	}
	return t;
}
// node_modules/viem/node_modules/ox/_esm/core/Rlp.js
function Tt(e) {
	return Et(e, "Hex");
}
function Et(e, t) {
	let n = t ?? (typeof e == "string" ? "Hex" : "Bytes"), r = (() => {
		if (typeof e == "string") {
			if (e.length > 3 && e.length % 2 != 0) throw new Ee(e);
			return He(e);
		}
		return e;
	})();
	return Dt(v(r, { recursiveReadLimit: 1e400 }), n);
}
function Dt(e, t = "Hex") {
	if (e.bytes.length === 0) return t === "Hex" ? Ge(e.bytes) : e.bytes;
	let n = e.readByte();
	if (n < 128 && e.decrementPosition(1), n < 192) {
		let r = Ot(e, n, 128), i = e.readBytes(r);
		return t === "Hex" ? Ge(i) : i;
	}
	return kt(e, Ot(e, n, 192), t);
}
function Ot(e, t, n) {
	if (n === 128 && t < 128) return 1;
	if (t <= n + 55) return t - n;
	if (t === n + 55 + 1) return e.readUint8();
	if (t === n + 55 + 2) return e.readUint16();
	if (t === n + 55 + 3) return e.readUint24();
	if (t === n + 55 + 4) return e.readUint32();
	throw new j("Invalid RLP prefix");
}
function kt(e, t, n) {
	let r = e.position, i = [];
	for (; e.position - r < t;) i.push(Dt(e, n));
	return i;
}
function At(e, t) {
	let { as: n } = t, r = Mt(e), i = v(new Uint8Array(r.length));
	return r.encode(i), n === "Hex" ? Ge(i.bytes) : i.bytes;
}
function jt(e, t = {}) {
	let { as: n = "Hex" } = t;
	return At(e, { as: n });
}
function Mt(e) {
	return Array.isArray(e) ? Nt(e.map((e) => Mt(e))) : Pt(e);
}
function Nt(e) {
	let t = e.reduce((e, t) => e + t.length, 0), n = Ft(t);
	return {
		length: t <= 55 ? 1 + t : 1 + n + t,
		encode(r) {
			t <= 55 ? r.pushByte(192 + t) : (r.pushByte(247 + n), n === 1 ? r.pushUint8(t) : n === 2 ? r.pushUint16(t) : n === 3 ? r.pushUint24(t) : r.pushUint32(t));
			for (let { encode: t } of e) t(r);
		}
	};
}
function Pt(e) {
	let t = typeof e == "string" ? He(e) : e, n = Ft(t.length);
	return {
		length: t.length === 1 && t[0] < 128 ? 1 : t.length <= 55 ? 1 + t.length : 1 + n + t.length,
		encode(e) {
			t.length === 1 && t[0] < 128 ? e.pushBytes(t) : t.length <= 55 ? (e.pushByte(128 + t.length), e.pushBytes(t)) : (e.pushByte(183 + n), n === 1 ? e.pushUint8(t.length) : n === 2 ? e.pushUint16(t.length) : n === 3 ? e.pushUint24(t.length) : e.pushUint32(t.length), e.pushBytes(t));
		}
	};
}
function Ft(e) {
	if (e <= 255) return 1;
	if (e <= 65535) return 2;
	if (e <= 0xffffff) return 3;
	if (e <= 0xffffffff) return 4;
	throw new j("Length is too large.");
}
// node_modules/viem/node_modules/ox/_esm/core/Secp256k1.js
function It(e) {
	return l(Lt(e));
}
function Lt(e) {
	let { payload: t, signature: n } = e, { r, s: i, yParity: a } = n, o = new tt.Signature(BigInt(r), BigInt(i)).addRecoveryBit(a).recoverPublicKey(Ce(t).substring(2));
	return f(o);
}
function Rt(e) {
	let { hash: t, payload: n } = e;
	return e.address ? y(e.address, It({
		payload: n,
		signature: e.signature
	})) : tt.verify(e.signature, Pe(n), d(e.publicKey), ...t ? [{
		prehash: !0,
		lowS: !0
	}] : []);
}
Be("ox.secp256k1.fromSeed.v1");
// node_modules/viem/_esm/utils/transaction/getSerializedTransactionType.js
function zt(e) {
	let t = Fe(e, 0, 1);
	if (t === "0x04") return "eip7702";
	if (t === "0x03") return "eip4844";
	if (t === "0x02") return "eip1559";
	if (t === "0x01") return "eip2930";
	if (t !== "0x" && I(t) >= 192) return "legacy";
	throw new De({ serializedType: t });
}
// node_modules/viem/_esm/utils/transaction/parseTransaction.js
function Bt(e) {
	let t = zt(e);
	return t === "eip1559" ? Ut(e) : t === "eip2930" ? Wt(e) : t === "eip4844" ? Ht(e) : t === "eip7702" ? Vt(e) : Gt(e);
}
function Vt(e) {
	let t = Kt(e), [n, r, i, a, o, s, c, l, u, d, f, p, m] = t;
	if (t.length !== 10 && t.length !== 13) throw new we({
		attributes: {
			chainId: n,
			nonce: r,
			maxPriorityFeePerGas: i,
			maxFeePerGas: a,
			gas: o,
			to: s,
			value: c,
			data: l,
			accessList: u,
			authorizationList: d,
			...t.length > 9 ? {
				v: f,
				r: p,
				s: m
			} : {}
		},
		serializedTransaction: e,
		type: "eip7702"
	});
	let h = {
		chainId: I(n),
		type: "eip7702"
	};
	return N(s) && s !== "0x" && (h.to = s), N(o) && o !== "0x" && (h.gas = F(o)), N(l) && l !== "0x" && (h.data = l), N(r) && (h.nonce = r === "0x" ? 0 : I(r)), N(c) && c !== "0x" && (h.value = F(c)), N(i) && i !== "0x" && (h.maxPriorityFeePerGas = F(i)), N(a) && (a !== "0x" || h.maxPriorityFeePerGas) && (h.maxFeePerGas = a === "0x" ? 0n : F(a)), u.length !== 0 && u !== "0x" && (h.accessList = qt(u)), d.length !== 0 && d !== "0x" && (h.authorizationList = Jt(d)), dt(h), {
		...t.length === 13 ? Yt(t) : void 0,
		...h
	};
}
function Ht(e) {
	let t = Kt(e), n = t.length === 4, i = n ? t[0] : t, a = n ? t.slice(1) : [], [o, s, c, l, u, d, f, p, m, h, g, _, v, y] = i, [b, x, ee] = a;
	if (i.length !== 11 && i.length !== 14) throw new we({
		attributes: {
			chainId: o,
			nonce: s,
			maxPriorityFeePerGas: c,
			maxFeePerGas: l,
			gas: u,
			to: d,
			value: f,
			data: p,
			accessList: m,
			...i.length > 9 ? {
				v: _,
				r: v,
				s: y
			} : {}
		},
		serializedTransaction: e,
		type: "eip4844"
	});
	let S = {
		blobVersionedHashes: g,
		chainId: I(o),
		to: d,
		type: "eip4844"
	};
	return N(u) && u !== "0x" && (S.gas = F(u)), N(p) && p !== "0x" && (S.data = p), N(s) && (S.nonce = s === "0x" ? 0 : I(s)), N(f) && f !== "0x" && (S.value = F(f)), N(h) && h !== "0x" && (S.maxFeePerBlobGas = F(h)), N(c) && c !== "0x" && (S.maxPriorityFeePerGas = F(c)), N(l) && (l !== "0x" || S.maxPriorityFeePerGas) && (S.maxFeePerGas = l === "0x" ? 0n : F(l)), m.length !== 0 && m !== "0x" && (S.accessList = qt(m)), b && x && ee && (S.sidecars = r({
		blobs: b,
		commitments: x,
		proofs: ee
	})), ft(S), {
		...i.length === 14 ? Yt(i) : void 0,
		...S
	};
}
function Ut(e) {
	let t = Kt(e), [n, r, i, a, o, s, c, l, u, d, f, p] = t;
	if (t.length !== 9 && t.length !== 12) throw new we({
		attributes: {
			chainId: n,
			nonce: r,
			maxPriorityFeePerGas: i,
			maxFeePerGas: a,
			gas: o,
			to: s,
			value: c,
			data: l,
			accessList: u,
			...t.length > 9 ? {
				v: d,
				r: f,
				s: p
			} : {}
		},
		serializedTransaction: e,
		type: "eip1559"
	});
	let m = {
		chainId: I(n),
		type: "eip1559"
	};
	return N(s) && s !== "0x" && (m.to = s), N(o) && o !== "0x" && (m.gas = F(o)), N(l) && l !== "0x" && (m.data = l), N(r) && (m.nonce = r === "0x" ? 0 : I(r)), N(c) && c !== "0x" && (m.value = F(c)), N(i) && i !== "0x" && (m.maxPriorityFeePerGas = F(i)), N(a) && (a !== "0x" || m.maxPriorityFeePerGas) && (m.maxFeePerGas = a === "0x" ? 0n : F(a)), u.length !== 0 && u !== "0x" && (m.accessList = qt(u)), pt(m), {
		...t.length === 12 ? Yt(t) : void 0,
		...m
	};
}
function Wt(e) {
	let t = Kt(e), [n, r, i, a, o, s, c, l, u, d, f] = t;
	if (t.length !== 8 && t.length !== 11) throw new we({
		attributes: {
			chainId: n,
			nonce: r,
			gasPrice: i,
			gas: a,
			to: o,
			value: s,
			data: c,
			accessList: l,
			...t.length > 8 ? {
				v: u,
				r: d,
				s: f
			} : {}
		},
		serializedTransaction: e,
		type: "eip2930"
	});
	let p = {
		chainId: I(n),
		type: "eip2930"
	};
	return N(o) && o !== "0x" && (p.to = o), N(a) && a !== "0x" && (p.gas = F(a)), N(c) && c !== "0x" && (p.data = c), N(r) && (p.nonce = r === "0x" ? 0 : I(r)), N(s) && s !== "0x" && (p.value = F(s)), N(i) && i !== "0x" && (p.gasPrice = F(i)), l.length !== 0 && l !== "0x" && (p.accessList = qt(l)), mt(p), {
		...t.length === 11 ? Yt(t) : void 0,
		...p
	};
}
function Gt(e) {
	let t = Je(e, "hex"), [n, r, i, a, o, s, c, l, u] = t;
	if (t.length !== 6 && t.length !== 9) throw new we({
		attributes: {
			nonce: n,
			gasPrice: r,
			gas: i,
			to: a,
			value: o,
			data: s,
			...t.length > 6 ? {
				v: c,
				r: l,
				s: u
			} : {}
		},
		serializedTransaction: e,
		type: "legacy"
	});
	let d = { type: "legacy" };
	if (N(a) && a !== "0x" && (d.to = a), N(i) && i !== "0x" && (d.gas = F(i)), N(s) && s !== "0x" && (d.data = s), N(n) && (d.nonce = n === "0x" ? 0 : I(n)), N(o) && o !== "0x" && (d.value = F(o)), N(r) && r !== "0x" && (d.gasPrice = F(r)), ht(d), t.length === 6) return d;
	let f = N(c) && c !== "0x" ? F(c) : 0n;
	if (u === "0x" && l === "0x") return f > 0 && (d.chainId = Number(f)), d;
	let p = f, m = Number((p - 35n) / 2n);
	if (m > 0) d.chainId = m;
	else if (p !== 27n && p !== 28n) throw new Re({ v: p });
	return d.v = p, d.s = u, d.r = l, d.yParity = +(p % 2n == 0n), d;
}
function Kt(e) {
	return Je(`0x${e.slice(4)}`, "hex");
}
function qt(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let [r, i] = e[n];
		if (!lt(r, { strict: !1 })) throw new nt({ address: r });
		t.push({
			address: r,
			storageKeys: i.map((e) => qe(e) ? e : at(e))
		});
	}
	return t;
}
function Jt(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let [r, i, a, o, s, c] = e[n], l = o === "0x" ? 0n : F(o), u = l > 1n && l < 256n ? {
			r: st(s, { size: 32 }),
			s: st(c, { size: 32 }),
			yParity: Number(l)
		} : Yt([
			o,
			s,
			c
		]);
		t.push({
			address: i,
			chainId: r === "0x" ? 0 : I(r),
			nonce: a === "0x" ? 0 : I(a),
			...u
		});
	}
	return t;
}
function Yt(e) {
	let t = e.slice(-3), n = t[0] === "0x" ? 0n : F(t[0]);
	if (n !== 0n && n !== 1n) throw new xe({ yParity: n });
	let r = n === 0n ? 27n : 28n;
	return {
		r: st(t[1], { size: 32 }),
		s: st(t[2], { size: 32 }),
		v: r,
		yParity: r === 27n ? 0 : 1
	};
}
// node_modules/viem/node_modules/@noble/curves/esm/nist.js
var Xt = Ze(BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff")), Zt = Xt.create(BigInt("-3")), Qt = $e({
	a: Zt,
	b: BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),
	Fp: Xt,
	n: BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"),
	Gx: BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),
	Gy: BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5"),
	h: BigInt(1),
	lowS: !1
}, Xe), $t = Ze(BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff")), en = $t.create(BigInt("-3"));
$e({
	a: en,
	b: BigInt("0xb3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef"),
	Fp: $t,
	n: BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973"),
	Gx: BigInt("0xaa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7"),
	Gy: BigInt("0x3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f"),
	h: BigInt(1),
	lowS: !1
}, Qe);
var tn = Ze(BigInt("0x1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff")), nn = tn.create(BigInt("-3"));
$e({
	a: nn,
	b: BigInt("0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00"),
	Fp: tn,
	n: BigInt("0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409"),
	Gx: BigInt("0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66"),
	Gy: BigInt("0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650"),
	h: BigInt(1),
	lowS: !1,
	allowedPrivateKeyLengths: [
		130,
		131,
		132
	]
}, et);
// node_modules/viem/node_modules/@noble/curves/esm/p256.js
var rn = Qt;
// node_modules/viem/node_modules/ox/_esm/core/P256.js
function an(e) {
	let { hash: t, payload: n, publicKey: r, signature: i } = e;
	return rn.verify(i, n instanceof Uint8Array ? n : He(n), re(r).substring(2), {
		lowS: !0,
		...t ? { prehash: !0 } : {}
	});
}
Be("ox.p256.fromSeed.v1");
function on(e) {
	let { challenge: t, metadata: n, origin: r, publicKey: i, rpId: a, signature: o } = e, { authenticatorData: s, clientDataJSON: c, userVerificationRequired: l } = n, u = He(s);
	if (u.length < 37) return !1;
	if (a !== void 0) {
		let e = u.slice(0, 32), t = ae(A(a), { as: "Bytes" });
		if (!Ve(e, t)) return !1;
	}
	let d = u[32];
	if ((d & 1) != 1 || l && (d & 4) != 4 || (d & 8) != 8 && (d & 16) == 16) return !1;
	let f = JSON.parse(c);
	if (f.type !== "webauthn.get" || !f.challenge || Ge(fe(f.challenge)) !== t || r !== void 0 && !(Array.isArray(r) ? r : [r]).includes(f.origin)) return !1;
	let p = ae(Be(c), { as: "Bytes" });
	return an({
		hash: !0,
		payload: ge(u, p),
		publicKey: i,
		signature: o
	});
}
// node_modules/viem/node_modules/ox/_esm/core/WebAuthnP256.js
function sn(e) {
	return on(e);
}
// node_modules/viem/node_modules/ox/_esm/tempo/AccountConfig.js
var cn = 2049, ln = 2n ** 64n - 1n, un = `0x${"00".repeat(32)}`, dn = "tempo:configurable-account:account", fn = "tempo:configurable-account:signature", pn = "tempo:configurable-account:upgrade";
function mn(e) {
	let { owners: t, salt: n, threshold: r, version: i = 0n } = e;
	if (n !== void 0 && D(n) !== 32) throw new R({ reason: "salt must be 32 bytes" });
	if (Sn(i), t.length === 0) throw new R({ reason: "owners cannot be empty" });
	if (t.length > 48) throw new R({ reason: "too many owners" });
	if (!Number.isInteger(Number(r))) throw new R({ reason: "threshold must be an integer" });
	if (Number(r) < 1) throw new R({ reason: "threshold cannot be zero" });
	if (Number(r) > 255) throw new R({ reason: "threshold exceeds max threshold" });
	let a = 0, o = [], s;
	for (let e of t) {
		if (!S(e.owner) || E(e.owner) === 0n) throw new R({ reason: "owner cannot be zero" });
		if (!Number.isInteger(Number(e.weight))) throw new R({ reason: "owner weight must be an integer" });
		if (Number(e.weight) < 1) throw new R({ reason: "owner weight cannot be zero" });
		let t = E(e.owner);
		if (s !== void 0 && s >= t) throw new R({ reason: "owners must be strictly ascending" });
		s = t;
		let n = Number(e.weight);
		a += n, o.push(n);
	}
	if (a > 255) throw new R({ reason: "total owner weight exceeds u8 max" });
	if (Number(r) > a) throw new R({ reason: "threshold exceeds total owner weight" });
	let c = o.sort((e, t) => t - e).slice(0, 8).reduce((e, t) => e + t, 0);
	if (Number(r) > c) throw new R({ reason: "threshold exceeds weight reachable by 8 owner signatures" });
}
function L(e) {
	let t = e.version ?? 0n;
	Sn(t);
	let n = {
		owners: [...e.owners].sort((e, t) => E(e.owner) < E(t.owner) ? -1 : 1),
		salt: e.salt ? Oe(e.salt, 32) : un,
		threshold: e.threshold,
		version: BigInt(t)
	};
	return mn(n), n;
}
function hn(e) {
	return L({
		...e,
		version: E(e.version)
	});
}
function gn(e) {
	let [t, n, r, i] = e;
	if (e.length !== 4 || typeof t != "string" || D(t) !== 32 || typeof n != "string" || D(n) > 8 || n.startsWith("0x00") || typeof r != "string" || D(r) > 1 || r.startsWith("0x00") || !Array.isArray(i) || i.some((e) => !Array.isArray(e) || e.length !== 2 || typeof e[0] != "string" || !S(e[0]) || typeof e[1] != "string" || D(e[1]) > 1 || e[1].startsWith("0x00"))) throw new R({ reason: "invalid config RLP tuple" });
	let a = {
		salt: t && t !== "0x" ? Oe(t, 32) : un,
		version: n === "0x" ? 0n : E(n),
		threshold: r === "0x" ? 0 : je(r),
		owners: i.map((e) => {
			let [t, n] = e;
			return {
				owner: t,
				weight: !n || n === "0x" ? 0 : je(n)
			};
		})
	};
	return mn(a), a;
}
function _n(e, t) {
	return me(e), L({
		owners: t.owners,
		salt: C(T(A(pn), e)),
		threshold: t.threshold,
		version: 1n
	});
}
function vn(e) {
	if (mn(e), BigInt(e.version ?? 0) !== 0n) throw new R({ reason: "account address requires version zero" });
	let t = C(T(A(dn), Oe(e.salt ?? un, 32), w(e.threshold, { size: 1 }), w(e.owners.length, { size: 1 }), ...e.owners.flatMap((e) => [e.owner, w(e.weight, { size: 1 })]))), n = M(t, 12);
	if (E(n) === 0n) throw new R({ reason: "derived account cannot be zero" });
	if (e.owners.some((e) => y(e.owner, n))) throw new R({ reason: "derived account cannot be an owner" });
	return n;
}
function yn(e) {
	let { account: t, config: n, payload: r } = e;
	if (Sn(n.version), me(t), D(Ce(r)) !== 32) throw new R({ reason: "payload must be 32 bytes" });
	return C(T(A(fn), Ce(r), t, w(n.version ?? 0n, { size: 8 })));
}
function bn(e) {
	mn(e);
	let t = e.owners.map((e) => [e.owner, w(e.weight)]), n = e.salt ? Oe(e.salt, 32) : un, r = BigInt(e.version ?? 0);
	return [
		n,
		r === 0n ? "0x" : w(r),
		w(e.threshold),
		t
	];
}
function xn(e, t) {
	let n = L(e);
	if (n.version === ln) throw new R({ reason: "version overflow" });
	return L({
		owners: t.owners,
		salt: n.salt,
		threshold: t.threshold,
		version: n.version + 1n
	});
}
var R = class extends j {
	constructor({ reason: e }) {
		super(`Invalid account config: ${e}.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AccountConfig.InvalidConfigError"
		});
	}
};
function Sn(e) {
	if (typeof e != "bigint" && typeof e != "number" || typeof e == "number" && !Number.isSafeInteger(e) || BigInt(e) < 0n || BigInt(e) > ln) throw new R({ reason: "version must be an unsigned 64-bit integer" });
}
// node_modules/viem/node_modules/ox/_esm/tempo/SignatureEnvelope.js
var Cn = "0x01", wn = "0x02", Tn = "0x03", En = "0x04", Dn = "0x05", On = "0x7777777777777777777777777777777777777777777777777777777777777777";
function z(e) {
	let t = H(e);
	if (t === "secp256k1") pe(e.signature);
	else if (t === "p256") {
		let t = e, n = [];
		if (typeof t.signature?.r != "bigint" && n.push("signature.r"), typeof t.signature?.s != "bigint" && n.push("signature.s"), typeof t.prehash != "boolean" && n.push("prehash"), t.publicKey ? (typeof t.publicKey.x != "bigint" && n.push("publicKey.x"), typeof t.publicKey.y != "bigint" && n.push("publicKey.y")) : n.push("publicKey"), n.length > 0) throw new Rn({
			envelope: e,
			missing: n,
			type: "p256"
		});
	} else if (t === "webAuthn") {
		let t = e, n = [];
		if (typeof t.signature?.r != "bigint" && n.push("signature.r"), typeof t.signature?.s != "bigint" && n.push("signature.s"), t.metadata ? (t.metadata.authenticatorData || n.push("metadata.authenticatorData"), t.metadata.clientDataJSON || n.push("metadata.clientDataJSON")) : n.push("metadata"), t.publicKey ? (typeof t.publicKey.x != "bigint" && n.push("publicKey.x"), typeof t.publicKey.y != "bigint" && n.push("publicKey.y")) : n.push("publicKey"), n.length > 0) throw new Rn({
			envelope: e,
			missing: n,
			type: "webAuthn"
		});
	} else if (t === "keychain") {
		let t = e;
		kn(t), z(t.inner);
	} else t === "configurable" && An(e);
}
function kn(e) {
	if (e.version !== "v1") return;
	let t = e.inner;
	for (; H(t) === "keychain";) t = t.inner;
	if (H(t) === "configurable") throw new K({ reason: "configurable access keys require keychain V2" });
}
function An(e) {
	let t = [];
	if (e.account || t.push("account"), e.config || t.push("config"), Array.isArray(e.signatures) || t.push("signatures"), t.length > 0) throw new Rn({
		envelope: e,
		missing: t,
		type: "configurable"
	});
	if (!S(e.account)) throw new K({ reason: "configurable account is invalid" });
	if (E(e.account) === 0n) throw new K({ reason: "configurable account cannot be zero" });
	if (e.signatures.length === 0) throw new K({ reason: "configurable signatures cannot be empty" });
	if (e.signatures.length > 8) throw new K({ reason: "configurable signatures exceed 8" });
	if (mn(e.config), (e.config.version ?? 0n) === 0n && e.config.owners.some((t) => y(t.owner, e.account))) throw new K({ reason: "initial account cannot be an owner" });
	for (let t of e.signatures) {
		let e = H(t);
		if (e === "keychain" || e === "configurable") throw new K({ reason: "owner approvals must be primitive signatures" });
		if (z(t), D(U(t)) > 2049) throw new K({ reason: `configurable owner signature exceeds ${cn} bytes` });
	}
}
function jn(e) {
	let { signature: t, root: n } = e;
	return t.type === "keychain" ? n ? t.userAddress : jn({
		...e,
		signature: t.inner
	}) : t.type === "configurable" ? t.account : l(Mn(e));
}
function Mn(e) {
	let { payload: t, signature: n } = e;
	switch (n.type) {
		case "secp256k1": return Lt({
			payload: t,
			signature: n.signature
		});
		case "p256":
		case "webAuthn": return n.publicKey;
		case "keychain": return Mn({
			payload: t,
			signature: n.inner
		});
		case "configurable": throw new W({ envelope: n });
	}
}
function B(e) {
	return Nn(e);
}
function Nn(e) {
	let t = e.endsWith("7777777777777777777777777777777777777777777777777777777777777777") ? M(e, 0, -D(On)) : e;
	if (D(t) === 65) {
		let e = a(t);
		return pe(e), {
			signature: e,
			type: "secp256k1"
		};
	}
	let n = M(t, 0, 1), r = M(t, 1), i = D(r);
	if (n === Cn) {
		if (i !== 129) throw new G({
			reason: `Invalid P256 signature envelope size: expected 129 bytes, got ${i} bytes`,
			serialized: t
		});
		return {
			publicKey: {
				prefix: 4,
				x: E(M(r, 64, 96)),
				y: E(M(r, 96, 128))
			},
			prehash: je(M(r, 128, 129)) !== 0,
			signature: {
				r: E(M(r, 0, 32)),
				s: E(M(r, 32, 64))
			},
			type: "p256"
		};
	}
	if (n === wn) {
		if (i < 128) throw new G({
			reason: `Invalid WebAuthn signature envelope size: expected at least 128 bytes, got ${i} bytes`,
			serialized: t
		});
		let e = i - 128, n = M(r, 0, e), a, o;
		for (let t = 37; t < e; t++) {
			let e = ke(M(n, t));
			if (e.startsWith("{") && e.endsWith("}")) try {
				JSON.parse(e), a = M(n, 0, t), o = e;
				break;
			} catch {}
		}
		if (!a || !o) throw new G({
			reason: "Unable to parse WebAuthn metadata: could not extract valid authenticatorData and clientDataJSON",
			serialized: t
		});
		return {
			publicKey: {
				prefix: 4,
				x: E(M(r, e + 64, e + 96)),
				y: E(M(r, e + 96, e + 128))
			},
			metadata: {
				authenticatorData: a,
				clientDataJSON: o
			},
			signature: {
				r: E(M(r, e, e + 32)),
				s: E(M(r, e + 32, e + 64))
			},
			type: "webAuthn"
		};
	}
	if (n === Tn || n === En) {
		let e = {
			userAddress: M(r, 0, 20),
			inner: Nn(M(r, 20)),
			type: "keychain",
			version: n === En ? "v2" : "v1"
		};
		return z(e), e;
	}
	if (n === Dn) {
		let e = Tt(r);
		if (!Array.isArray(e) || e.length !== 3) throw new G({
			reason: "invalid configurable wire shape: expected exactly three fields",
			serialized: t
		});
		let [n, i, a] = e;
		if (typeof n != "string" || !S(n)) throw new G({
			reason: "invalid configurable account",
			serialized: t
		});
		if (!Array.isArray(i)) throw new G({
			reason: "invalid account config",
			serialized: t
		});
		if (!Array.isArray(a) || a.length === 0 || a.length > 8) throw new G({
			reason: "invalid configurable signatures list",
			serialized: t
		});
		let o = {
			type: "configurable",
			account: n,
			config: gn(i),
			signatures: a.map((e) => {
				if (!k(e) || D(e) > 2049) throw new G({
					reason: "invalid configurable owner signature",
					serialized: t
				});
				if (D(e) !== 65 && !["0x01", "0x02"].includes(M(e, 0, 1))) throw new G({
					reason: "owner approvals must be primitive signatures",
					serialized: t
				});
				return B(e);
			})
		};
		return An(o), o;
	}
	throw new G({
		reason: `Unknown signature type identifier: ${n}. Expected ${Cn} (P256), ${wn} (WebAuthn), ${Tn} (Keychain V1), ${En} (Keychain V2), or ${Dn} (Configurable)`,
		serialized: t
	});
}
function V(e, t) {
	if (typeof e == "string") return B(e);
	if (typeof e == "object" && e && "r" in e && "s" in e && "yParity" in e) return {
		signature: e,
		type: "secp256k1"
	};
	let n = H(e);
	if (n === "configurable") {
		let t = e;
		return {
			...t,
			config: L(t.config),
			signatures: t.signatures.map((e) => V(e)),
			type: n
		};
	}
	return {
		...e,
		...n === "p256" ? { prehash: e.prehash } : {},
		...n === "keychain" ? {
			...typeof e == "object" && e && "version" in e && e.version ? {} : { version: "v2" },
			...typeof e == "object" && "keyId" in e && e.keyId ? {} : (() => {
				let n = e.inner;
				return n.type === "p256" || n.type === "webAuthn" ? { keyId: l(n.publicKey) } : n.type === "secp256k1" && t?.payload ? { keyId: l(Lt({
					payload: t.payload,
					signature: n.signature
				})) } : {};
			})()
		} : {},
		type: n
	};
}
function Pn(e) {
	if (typeof e == "string") {
		let t = B(T(Dn, e));
		if (t.type !== "configurable") throw new W({ envelope: e });
		return t;
	}
	if (e.type === "secp256k1") return {
		signature: g(e),
		type: "secp256k1"
	};
	if (e.type === "p256") return {
		prehash: e.preHash,
		publicKey: {
			prefix: 4,
			x: E(e.pubKeyX),
			y: E(e.pubKeyY)
		},
		signature: {
			r: E(e.r),
			s: E(e.s)
		},
		type: "p256"
	};
	if (e.type === "webAuthn") {
		let t = e.webauthnData, n = D(t), r, i;
		for (let e = 37; e < n; e++) {
			let n = ke(M(t, e));
			if (n.startsWith("{") && n.endsWith("}")) try {
				JSON.parse(n), r = M(t, 0, e), i = n;
				break;
			} catch {}
		}
		if (!r || !i) throw new G({
			reason: "Unable to parse WebAuthn metadata: could not extract valid authenticatorData and clientDataJSON",
			serialized: t
		});
		return {
			metadata: {
				authenticatorData: r,
				clientDataJSON: i
			},
			publicKey: {
				prefix: 4,
				x: E(e.pubKeyX),
				y: E(e.pubKeyY)
			},
			signature: {
				r: E(e.r),
				s: E(e.s)
			},
			type: "webAuthn"
		};
	}
	if (e.type === "keychain" || "userAddress" in e && "signature" in e) {
		let t = e, n = {
			type: "keychain",
			userAddress: t.userAddress,
			inner: Pn(t.signature),
			...t.keyId ? { keyId: t.keyId } : {},
			...t.version ? { version: t.version } : {}
		};
		return z(n), n;
	}
	throw new W({ envelope: e });
}
function H(e) {
	if (typeof e != "object" || !e) throw new W({ envelope: e });
	if ("type" in e && e.type) return e.type;
	if ("signature" in e && !("publicKey" in e) && typeof e.signature == "object" && e.signature !== null && "r" in e.signature && "s" in e.signature && "yParity" in e.signature || "r" in e && "s" in e && "yParity" in e) return "secp256k1";
	if ("signature" in e && "prehash" in e && "publicKey" in e && typeof e.prehash == "boolean") return "p256";
	if ("signature" in e && "metadata" in e && "publicKey" in e) return "webAuthn";
	if ("userAddress" in e && "inner" in e) return "keychain";
	if ("account" in e && "config" in e && "signatures" in e) return "configurable";
	throw new W({ envelope: e });
}
function U(e, n = {}) {
	let r = H(e);
	if (r === "secp256k1") return T(t(e.signature), n.magic ? On : "0x");
	if (r === "p256") {
		let t = e;
		return T(Cn, w(t.signature.r, { size: 32 }), w(t.signature.s, { size: 32 }), w(t.publicKey.x, { size: 32 }), w(t.publicKey.y, { size: 32 }), w(+!!t.prehash, { size: 1 }), n.magic ? On : "0x");
	}
	if (r === "webAuthn") {
		let t = e, r = T(t.metadata.authenticatorData, A(t.metadata.clientDataJSON));
		return T(wn, r, w(t.signature.r, { size: 32 }), w(t.signature.s, { size: 32 }), w(t.publicKey.x, { size: 32 }), w(t.publicKey.y, { size: 32 }), n.magic ? On : "0x");
	}
	if (r === "keychain") {
		let t = e;
		z(t);
		let r = t.version === "v1" ? Tn : En;
		return T(r, t.userAddress, U(t.inner), n.magic ? On : "0x");
	}
	if (r === "configurable") {
		let t = e;
		return z(t), T(Dn, jt([
			t.account,
			bn(t.config),
			t.signatures.map((e) => U(e))
		]), n.magic ? On : "0x");
	}
	throw new W({ envelope: e });
}
function Fn(e) {
	let { signatures: t } = e, n = yn(e);
	return t.map((e) => ({
		key: E(jn({
			payload: n,
			signature: e
		})),
		signature: e
	})).sort((e, t) => e.key < t.key ? -1 : +(e.key > t.key)).map((e) => e.signature);
}
function In(e) {
	let t = H(e);
	if (t === "secp256k1") return {
		...ce(e.signature),
		type: "secp256k1"
	};
	if (t === "p256") {
		let t = e;
		return {
			preHash: t.prehash,
			pubKeyX: w(t.publicKey.x, { size: 32 }),
			pubKeyY: w(t.publicKey.y, { size: 32 }),
			r: w(t.signature.r, { size: 32 }),
			s: w(t.signature.s, { size: 32 }),
			type: "p256"
		};
	}
	if (t === "webAuthn") {
		let t = e, n = T(t.metadata.authenticatorData, A(t.metadata.clientDataJSON));
		return {
			pubKeyX: w(t.publicKey.x, { size: 32 }),
			pubKeyY: w(t.publicKey.y, { size: 32 }),
			r: w(t.signature.r, { size: 32 }),
			s: w(t.signature.s, { size: 32 }),
			type: "webAuthn",
			webauthnData: n
		};
	}
	if (t === "keychain") {
		let t = e;
		return kn(t), {
			type: "keychain",
			userAddress: t.userAddress,
			signature: In(t.inner),
			...t.keyId ? { keyId: t.keyId } : {},
			...t.version ? { version: t.version } : {}
		};
	}
	if (t === "configurable") return M(U(e), 1);
	throw new W({ envelope: e });
}
function Ln(e, t) {
	let { payload: n } = t, r = (() => {
		if (t.address) return t.address;
		if (t.publicKey) return l(t.publicKey);
	})();
	if (!r) return !1;
	let i = V(e);
	if (i.type === "secp256k1") return r ? Rt({
		address: r,
		payload: n,
		signature: i.signature
	}) : !1;
	if (i.type === "p256") {
		let e = l(i.publicKey);
		return y(e, r) ? an({
			hash: i.prehash,
			publicKey: i.publicKey,
			payload: n,
			signature: i.signature
		}) : !1;
	}
	if (i.type === "webAuthn") {
		let e = l(i.publicKey);
		return y(e, r) ? sn({
			challenge: Ce(n),
			metadata: i.metadata,
			publicKey: i.publicKey,
			signature: i.signature
		}) : !1;
	}
	throw new zn(`Unable to verify signature envelope of type "${i.type}".`);
}
var W = class extends j {
	constructor({ envelope: e }) {
		super(`Unable to coerce value (\`${Ie(e)}\`) to a valid signature envelope.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureEnvelope.CoercionError"
		});
	}
}, Rn = class extends j {
	constructor({ envelope: e, missing: t, type: n }) {
		super(`Signature envelope of type "${n}" is missing required properties: ${t.map((e) => `\`${e}\``).join(", ")}.\n\nProvided: ${Ie(e)}`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureEnvelope.MissingPropertiesError"
		});
	}
}, G = class extends j {
	constructor({ reason: e, serialized: t }) {
		super(`Unable to deserialize signature envelope: ${e}`, { metaMessages: [`Serialized: ${t}`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureEnvelope.InvalidSerializedError"
		});
	}
}, K = class extends j {
	constructor({ reason: e }) {
		super(`Invalid owner approval: ${e}.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureEnvelope.InvalidApprovalError"
		});
	}
}, zn = class extends j {
	constructor() {
		super(...arguments), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureEnvelope.VerificationError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/tempo/TempoAddress.js
function q(e) {
	return e.startsWith("tempo") ? Bn(e).address : e;
}
function Bn(e) {
	if (!e.startsWith("tempox")) throw new Vn({ address: e });
	let t = e.slice(6);
	return ve(t, { strict: !0 }), { address: n(t) };
}
var Vn = class extends j {
	constructor({ address: e }) {
		super(`Tempo address "${e}" has an invalid prefix. Expected "tempox".`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "TempoAddress.InvalidPrefixError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/tempo/KeyAuthorization.js
function Hn(e, t = {}) {
	if ("keyId" in e) return Un(e);
	let n = e;
	n.witness !== void 0 && rr(n.witness), n.signature && ir(n.signature);
	let r = {
		...n,
		...n.account === void 0 ? {} : { account: q(n.account) },
		address: q(n.address),
		...n.limits ? { limits: n.limits.map((e) => ({
			...e,
			token: q(e.token)
		})) } : {},
		...n.scopes ? { scopes: n.scopes.map((e) => ({
			...e,
			address: q(e.address),
			selector: nr(e.selector),
			...e.recipients ? { recipients: e.recipients.map((e) => q(e)) } : {}
		})) } : {}
	};
	if (t.signature) {
		let e = V(t.signature);
		return ir(e), {
			...r,
			signature: e
		};
	}
	return r;
}
function Un(e) {
	let { allowedCalls: t, chainId: n, keyId: r, expiry: i, limits: a, keyType: o } = e, s = e.witness ?? void 0, c = e.isAdmin ?? void 0, l = e.account ?? void 0, u = o === "configurableAccount" ? "configurable" : o, d = Pn(e.signature);
	ir(d), s !== void 0 && rr(s);
	let f = t ? t.flatMap((e) => !e.selectorRules || e.selectorRules.length === 0 ? [{ address: e.target }] : e.selectorRules.map((t) => ({
		address: e.target,
		selector: tr(t.selector),
		...t.recipients && t.recipients.length > 0 ? { recipients: t.recipients } : {}
	}))) : void 0;
	return {
		address: r,
		chainId: n === "0x" ? 0n : E(n),
		...i == null ? {} : { expiry: Number(i) },
		limits: a?.map((e) => ({
			token: e.token,
			limit: BigInt(e.limit),
			...e.period && er(e.period) > 0 ? { period: er(e.period) } : {}
		})),
		...f ? { scopes: f } : {},
		signature: d,
		...u === "configurable" ? {
			account: l,
			type: u
		} : { type: u },
		...s === void 0 ? {} : { witness: s },
		...l === void 0 ? {} : { account: l },
		...c ? { isAdmin: !0 } : {}
	};
}
function Wn(e) {
	let [t, n] = e, [r, i, a, ...o] = t, s = (() => {
		switch (i) {
			case "0x":
			case "0x00": return "secp256k1";
			case "0x01": return "p256";
			case "0x02": return "webAuthn";
			case "0x03": return "configurable";
			default: throw Error(`Invalid key type: ${i}`);
		}
	})(), [c, l, u, d, f, p] = o, m = ar(c) ? void 0 : er(c) || void 0, h = Array.isArray(l) ? l.map((e) => {
		let [t, n, r] = e;
		return {
			token: t,
			limit: $n(n),
			...r === void 0 ? {} : { period: er(r) }
		};
	}) : void 0, g = Array.isArray(u) ? u.flatMap((e) => {
		let [t, n] = e;
		return !Array.isArray(n) || n.length === 0 ? [{ address: t }] : n.map((e) => {
			let [n, r] = e;
			return {
				address: t,
				selector: n,
				...Array.isArray(r) && r.length > 0 ? { recipients: r } : {}
			};
		});
	}) : void 0, _ = ar(d) ? void 0 : d;
	_ !== void 0 && rr(_);
	let v = (() => {
		if (!ar(f)) {
			if (f !== "0x01") throw new sr(f);
			return !0;
		}
	})(), y = ar(p) ? void 0 : p, b = {
		address: a,
		chainId: r === "0x" ? 0n : E(r),
		...s === "configurable" ? {
			account: y,
			type: s
		} : { type: s },
		...m === void 0 ? {} : { expiry: m },
		...h === void 0 ? {} : { limits: h },
		...g === void 0 ? {} : { scopes: g },
		..._ === void 0 ? {} : { witness: _ },
		...y === void 0 ? {} : { account: y },
		...v ? { isAdmin: !0 } : {}
	};
	if (n) {
		let e = B(n);
		ir(e), b.signature = e;
	}
	return Hn(b);
}
function Gn(e) {
	return qn(e);
}
function Kn(e) {
	return Wn(Tt(e));
}
function qn(e) {
	let [t] = Xn(e), n = jt(t);
	return C(n);
}
function Jn(e) {
	return jt(Xn(e));
}
function Yn(e) {
	let { address: t, scopes: n, chainId: r, expiry: i, limits: a, type: o, signature: s, witness: c, isAdmin: l, account: u } = e;
	ir(s), c !== void 0 && rr(c);
	let d = (() => {
		if (!n) return;
		let e = /* @__PURE__ */ new Map();
		for (let t of n) {
			let n = t.address;
			e.has(n) || e.set(n, []), t.selector && e.get(n).push({
				selector: nr(t.selector),
				...t.recipients && t.recipients.length > 0 ? { recipients: t.recipients } : {}
			});
		}
		return [...e.entries()].map(([e, t]) => ({
			target: e,
			...t.length > 0 ? { selectorRules: t } : {}
		}));
	})();
	return {
		chainId: r === 0n ? "0x" : w(r),
		expiry: typeof i == "number" ? w(i) : null,
		keyId: q(t),
		...o === "configurable" ? {
			account: u,
			keyType: "configurableAccount"
		} : { keyType: o },
		limits: a?.map(({ token: e, limit: t, period: n }) => ({
			token: e,
			limit: w(t),
			...n ? { period: Qn(n) } : {}
		})),
		signature: In(s),
		...d ? { allowedCalls: d } : {},
		...c === void 0 ? {} : { witness: c },
		...l ? { isAdmin: !0 } : {},
		...u === void 0 ? {} : { account: u }
	};
}
function Xn(e) {
	let { address: t, chainId: n, scopes: r, expiry: i, limits: a, witness: o, isAdmin: s, account: c } = e;
	o !== void 0 && rr(o);
	let l = (() => {
		if (e.signature) return ir(e.signature), U(e.signature);
	})(), u = e.type, d = (() => {
		switch (u) {
			case "secp256k1": return "0x";
			case "p256": return "0x01";
			case "webAuthn": return "0x02";
			case "configurable": return "0x03";
			default: throw Error(`Invalid key type: ${u}`);
		}
	})(), f = a?.map((e) => {
		let t = [e.token, Zn(e.limit)];
		return e.period && e.period > 0 && t.push(Qn(e.period)), t;
	}), p = (() => {
		if (!r) return;
		let e = /* @__PURE__ */ new Map();
		for (let t of r) {
			let n = t.address;
			e.has(n) || e.set(n, []), t.selector && e.get(n).push([nr(t.selector), t.recipients ?? []]);
		}
		return [...e.entries()].map(([e, t]) => [e, t.map(([e, t]) => [e, t])]);
	})(), m = [
		{
			value: i != null && i !== 0 ? Qn(i) : void 0,
			placeholder: "0x"
		},
		{
			value: f,
			placeholder: "0x"
		},
		{
			value: p,
			placeholder: "0x"
		},
		{
			value: o,
			placeholder: "0x"
		},
		{
			value: s ? "0x01" : void 0,
			placeholder: "0x"
		},
		{
			value: c,
			placeholder: "0x"
		}
	], h = -1;
	for (let e = m.length - 1; e >= 0; e--) if (m[e].value !== void 0) {
		h = e;
		break;
	}
	let g = m.slice(0, h + 1).map(({ value: e, placeholder: t }) => e ?? t);
	return [[
		Zn(n),
		d,
		t,
		...g
	], ...l ? [l] : []];
}
function Zn(e) {
	return e === 0n ? "0x" : w(e);
}
function Qn(e) {
	return e === 0 ? "0x" : w(e);
}
function $n(e) {
	return e === "0x" ? 0n : BigInt(e);
}
function er(e) {
	return e === "0x" ? 0 : je(e);
}
function tr(e) {
	return typeof e == "string" ? e : Array.isArray(e) ? Ge(new Uint8Array(e)) : e;
}
function nr(e) {
	if (e) return e.startsWith("0x") ? e : se(e);
}
function rr(e) {
	if (D(e) !== 32) throw new or(e);
}
function ir(e) {
	if (e.type === "keychain") throw new cr(e.type);
}
function ar(e) {
	return e === void 0 || e === "0x";
}
var or = class extends Error {
	constructor(e) {
		super(`Witness \`${e}\` must be exactly 32 bytes (got ${D(e)} bytes).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "KeyAuthorization.InvalidWitnessSizeError"
		});
	}
}, sr = class extends Error {
	constructor(e) {
		super(`Admin marker \`${e}\` is invalid; expected \`0x01\` (TIP-1049).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "KeyAuthorization.InvalidAdminMarkerError"
		});
	}
}, cr = class extends Error {
	constructor(e) {
		super(`Signature type \`${e}\` is invalid for key authorizations; expected \`secp256k1\`, \`p256\`, \`webAuthn\`, or \`configurable\`.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "KeyAuthorization.InvalidSignatureTypeError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/core/AccessList.js
function lr(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let [r, i] = e[n];
		r && me(r, { strict: !1 }), t.push({
			address: r,
			storageKeys: i.map((e) => _(e) ? e : Me(e))
		});
	}
	return t;
}
function ur(e) {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let { address: n, storageKeys: r } of e) {
		for (let e = 0; e < r.length; e++) if (D(r[e]) !== 32) throw new dr({ storageKey: r[e] });
		n && me(n, { strict: !1 }), t.push([n, r]);
	}
	return t;
}
var dr = class extends j {
	constructor({ storageKey: e }) {
		super(`Size for storage key "${e}" is invalid. Expected 32 bytes. Got ${D(e)} bytes.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AccessList.InvalidStorageKeySizeError"
		});
	}
}, fr = {
	wei: 0,
	gwei: 9,
	szabo: 12,
	finney: 15,
	ether: 18
}, pr = /(0+)$/;
function mr(e, t = 0) {
	let n = e.toString(), r = n.startsWith("-");
	r && (n = n.slice(1)), n = n.padStart(t, "0");
	let [i, a] = [n.slice(0, n.length - t), n.slice(n.length - t)];
	return a = a.replace(pr, ""), `${r ? "-" : ""}${i || "0"}${a ? `.${a}` : ""}`;
}
function hr(e, t = "wei") {
	return mr(e, fr.gwei - fr[t]);
}
// node_modules/viem/node_modules/ox/_esm/core/TxEnvelope.js
var gr = class extends j {
	constructor({ feeCap: e } = {}) {
		super(`The fee cap (\`maxFeePerGas\`/\`maxPriorityFeePerGas\`${typeof e == "bigint" ? ` = ${hr(e)} gwei` : ""}) cannot be higher than the maximum allowed value (2^256-1).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "TransactionEnvelope.FeeCapTooHighError"
		});
	}
}, _r = class extends j {
	constructor({ chainId: e }) {
		super(e === void 0 ? "Chain ID is invalid." : `Chain ID "${e}" is invalid.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "TransactionEnvelope.InvalidChainIdError"
		});
	}
}, vr = class extends j {
	constructor({ attributes: e, serialized: t, type: n }) {
		let r = Object.entries(e).map(([e, t]) => t === void 0 ? e : void 0).filter(Boolean);
		super(`Invalid serialized transaction of type "${n}" was provided.`, { metaMessages: [`Serialized Transaction: "${t}"`, r.length > 0 ? `Missing Attributes: ${r.join(", ")}` : ""].filter(Boolean) }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "TransactionEnvelope.InvalidSerializedError"
		});
	}
}, yr = class extends j {
	constructor({ maxPriorityFeePerGas: e, maxFeePerGas: t } = {}) {
		super([`The provided tip (\`maxPriorityFeePerGas\`${typeof e == "bigint" ? ` = ${hr(e)} gwei` : ""}) cannot be higher than the fee cap (\`maxFeePerGas\`${typeof t == "bigint" ? ` = ${hr(t)} gwei` : ""}).`].join("\n")), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "TransactionEnvelope.TipAboveFeeCapError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/tempo/AuthorizationTempo.js
function br(e, t = {}) {
	if (typeof e.chainId == "string") return xr(e);
	let n = {
		...e,
		address: q(e.address)
	};
	return t.signature ? {
		...n,
		signature: t.signature
	} : n;
}
function xr(e) {
	let { address: t, chainId: n, nonce: r } = e, i = Pn(e.signature);
	return {
		address: t,
		chainId: Number(n),
		nonce: BigInt(r),
		signature: i
	};
}
function Sr(e) {
	return e.map((e) => xr(e));
}
function Cr(e) {
	let [t, n, r, i] = e, a = {
		address: n,
		chainId: t === "0x" ? 0 : Number(t),
		nonce: r === "0x" ? 0n : BigInt(r)
	};
	return i && (a.signature = B(i)), br(a);
}
function wr(e) {
	let t = [];
	for (let n of e) t.push(Cr(n));
	return t;
}
function Tr(e) {
	let { address: t, chainId: n, nonce: r, signature: i } = e;
	return {
		address: t,
		chainId: w(n),
		nonce: w(r),
		signature: In(i)
	};
}
function Er(e) {
	return e.map((e) => Tr(e));
}
function Dr(e) {
	let { address: t, chainId: n, nonce: r } = e, i = e.signature ? U(e.signature) : void 0;
	return [
		n ? w(n) : "0x",
		t,
		r ? w(r) : "0x",
		...i ? [i] : []
	];
}
function Or(e) {
	if (!e || e.length === 0) return [];
	let t = [];
	for (let n of e) t.push(Dr(n));
	return t;
}
// node_modules/viem/node_modules/ox/_esm/tempo/TokenId.js
var kr = "0x20c0";
function Ar(e) {
	let t = q(e);
	if (!t.toLowerCase().startsWith(kr)) throw Error("invalid tip20 address.");
	return E(M(t, 6));
}
function jr(e) {
	if (typeof e == "string") {
		let t = q(e);
		return me(t), t;
	}
	let t = w(e, { size: 18 });
	return T(kr, t);
}
// node_modules/viem/node_modules/ox/_esm/tempo/TxEnvelopeTempo.js
var Mr = "0x78", Nr = "0x76", Pr = "tempo";
function Fr(e) {
	let { calls: t, chainId: n, maxFeePerGas: r, maxPriorityFeePerGas: i, validBefore: a, validAfter: o } = e;
	if (!t || t.length === 0) throw new Hr();
	if (typeof a == "number" && typeof o == "number" && a <= o) throw new Ur({
		validBefore: a,
		validAfter: o
	});
	if (t) for (let e of t) e.to && me(e.to, { strict: !1 });
	if (n <= 0) throw new _r({ chainId: n });
	if (r && BigInt(r) > 2n ** 256n - 1n) throw new gr({ feeCap: r });
	if (typeof i == "bigint" && typeof r == "bigint" && i > r) throw new yr({
		maxFeePerGas: r,
		maxPriorityFeePerGas: i
	});
}
function Ir(e) {
	let t = Tt(M(e, 1)), [n, r, i, a, o, s, c, l, u, d, f, p, m, h, g] = t, _ = Array.isArray(h) ? h : void 0, v = _ ? g : h;
	if (t.length !== 13 && t.length !== 14 && t.length !== 15) throw new vr({
		attributes: {
			authorizationList: m,
			chainId: n,
			maxPriorityFeePerGas: r,
			maxFeePerGas: i,
			gas: a,
			calls: o,
			accessList: s,
			keyAuthorization: _,
			nonceKey: c,
			nonce: l,
			validBefore: u,
			validAfter: d,
			feeToken: f,
			feePayerSignatureOrSender: p,
			...t.length > 12 ? { signature: v } : {}
		},
		serialized: e,
		type: Pr
	});
	let y = {
		chainId: Number(n),
		type: Pr
	};
	k(a) && a !== "0x" && (y.gas = BigInt(a)), k(l) && (y.nonce = l === "0x" ? 0n : BigInt(l)), k(i) && i !== "0x" && (y.maxFeePerGas = BigInt(i)), k(r) && r !== "0x" && (y.maxPriorityFeePerGas = BigInt(r)), y.maxPriorityFeePerGas && y.maxFeePerGas === void 0 && (y.maxFeePerGas = 0n), k(c) && (y.nonceKey = c === "0x" ? 0n : BigInt(c)), k(u) && u !== "0x" && (y.validBefore = Number(u)), k(d) && d !== "0x" && (y.validAfter = Number(d)), k(f) && f !== "0x" && (y.feeToken = f), o && o !== "0x" && (y.calls = o.map((e) => {
		let [t, n, r] = e, i = {};
		return t && t !== "0x" && (i.to = t), n && n !== "0x" && (i.value = BigInt(n)), r && r !== "0x" && (i.data = r), i;
	})), s?.length !== 0 && s !== "0x" && (y.accessList = lr(s)), m?.length !== 0 && m !== "0x" && (y.authorizationList = wr(m)), p !== "0x" && p !== void 0 && (p === "0x00" || S(p) ? (y.feePayerSignature = null, S(p) && (y.from = p)) : y.feePayerSignature = le(p)), _ && (y.keyAuthorization = Wn(_));
	let b = v ? B(v) : void 0;
	if (b && (y = {
		...y,
		signature: b
	}), !y.from && b) try {
		y.from = jn({
			payload: zr(Lr(y)),
			signature: b,
			root: !0
		});
	} catch {}
	return Fr(y), y;
}
function Lr(e, t = {}) {
	let { feePayerSignature: n, signature: r } = t, i = typeof e == "string" ? Ir(e) : e;
	return i.from &&= q(i.from), i.calls &&= i.calls.map((e) => ({
		...e,
		...e.to ? { to: q(e.to) } : {}
	})), Fr(i), {
		...i,
		...r ? { signature: V(r) } : {},
		...n ? { feePayerSignature: o(n) } : {},
		type: "tempo"
	};
}
function J(e, t = {}) {
	let { accessList: n, authorizationList: r, calls: i, chainId: a, feeToken: o, gas: s, keyAuthorization: c, nonce: u, nonceKey: d, maxFeePerGas: f, maxPriorityFeePerGas: p, validBefore: m, validAfter: g } = e;
	Fr(e);
	let _ = ur(n), v = t.signature || e.signature, y = Or(r), b = i.map((e) => [
		e.to ? q(e.to) : "0x",
		e.value ? w(e.value) : "0x",
		e.data ?? "0x"
	]), x = !1, ee = (() => {
		if (t.sender) return t.sender;
		if (t.format === "feePayer" && v) {
			let t = V(v);
			if (t.type === "keychain") return t.userAddress;
			if (t.type === "p256" || t.type === "webAuthn") return l(t.publicKey);
			if (t.type === "secp256k1") return It({
				payload: zr(Lr(e)),
				signature: t.signature
			});
		}
		let n = t.feePayerSignature === void 0 ? e.feePayerSignature : t.feePayerSignature;
		return n === null ? (x = !0, "0x00") : n ? h(n) : "0x";
	})(), S = [
		w(a),
		p ? w(p) : "0x",
		f ? w(f) : "0x",
		s ? w(s) : "0x",
		b,
		_,
		d ? w(d) : "0x",
		u ? w(u) : "0x",
		typeof m == "number" ? w(m) : "0x",
		typeof g == "number" ? w(g) : "0x",
		!x && (typeof o == "bigint" || typeof o == "string") ? jr(o) : "0x",
		ee,
		y,
		...c ? [Xn(c)] : [],
		...v ? [U(V(v))] : []
	];
	return T(t.format === "feePayer" ? Mr : Nr, jt(S));
}
function Rr(e) {
	return J({
		...e,
		signature: void 0,
		...e.feePayerSignature === void 0 ? {} : { feePayerSignature: null }
	});
}
function zr(e, t = {}) {
	let n = Br(e, { presign: !0 });
	return t.from ? C(T("0x04", n, q(t.from))) : n;
}
function Br(e, t = {}) {
	let n = t.presign ? Rr(e) : J(e);
	return C(n);
}
function Vr(e, t) {
	let n = q(t.sender), r = J({
		...e,
		signature: void 0
	}, {
		sender: n,
		format: "feePayer"
	});
	return C(r);
}
var Hr = class extends j {
	constructor() {
		super("Calls list cannot be empty."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "TxEnvelopeTempo.CallsEmptyError"
		});
	}
}, Ur = class extends j {
	constructor({ validBefore: e, validAfter: t }) {
		super(`validBefore (${e}) must be greater than validAfter (${t}).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "TxEnvelopeTempo.InvalidValidityWindowError"
		});
	}
}, Wr = m("address, address, address, address, bytes32, address, bytes32, address, uint256"), Gr = m("bytes32, bytes32, bytes32, uint256, address"), Kr = m("bytes32, bytes32, uint96"), qr = C(A("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)")), Jr = C(A("TIP20 Channel Reserve")), Yr = C(A("1")), Xr = "0x0000000000000000000000000000000000000000", Zr = "0x4d50500000000000000000000000000000000000", Qr = C(A("Voucher(bytes32 channelId,uint96 cumulativeAmount)"));
function $r(e) {
	let { authorizedSigner: t = Xr, expiringNonceHash: n, operator: r = Xr, payee: i, payer: a, salt: o, token: s } = e;
	return {
		authorizedSigner: ri(t),
		expiringNonceHash: n,
		operator: ri(r),
		payee: ri(i),
		payer: ri(a),
		salt: o,
		token: typeof s == "string" ? ri(s) : jr(s)
	};
}
function ei(e, t) {
	let n = $r(e);
	return C(s(Wr, [
		n.payer,
		n.payee,
		n.operator,
		n.token,
		n.salt,
		n.authorizedSigner,
		n.expiringNonceHash,
		Zr,
		BigInt(t.chainId)
	]));
}
function ti(e) {
	return C(s(Gr, [
		qr,
		Jr,
		Yr,
		BigInt(e.chainId),
		Zr
	]));
}
function ni(e) {
	let t = C(s(Kr, [
		Qr,
		e.channelId,
		e.cumulativeAmount
	]));
	return C(T("0x1901", ti({ chainId: e.chainId }), t));
}
function ri(e) {
	return x(e);
}
// node_modules/viem/node_modules/ox/_esm/tempo/ZoneId.js
var ii = {
	4217: {
		base: 4217e5,
		range: 100261e4
	},
	42431: {
		base: 142431e4,
		range: 723173648
	}
}, ai = 4217;
ii[ai].base;
function oi(e, t = ai) {
	let { base: n, range: r } = ci(t);
	return n + e % r;
}
var si = class extends j {
	constructor({ sourceId: e }) {
		super(`Source chain ID "${e}" is not supported.`, { metaMessages: ["Supported source chain IDs: 4217, 42431."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "ZoneId.UnsupportedSourceIdError"
		});
	}
};
function ci(e) {
	if (e === 4217 || e === 42431) return ii[e];
	throw new si({ sourceId: e });
}
// node_modules/viem/_esm/tempo/Abis.js
var Y = [
	{
		name: "authorizeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "uint64",
				name: "expiry"
			},
			{
				type: "bool",
				name: "enforceLimits"
			},
			{
				type: "tuple[]",
				name: "limits",
				components: [{
					type: "address",
					name: "token"
				}, {
					type: "uint256",
					name: "amount"
				}]
			}
		],
		outputs: []
	},
	{
		name: "authorizeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "tuple",
				name: "config",
				components: [
					{
						type: "uint64",
						name: "expiry"
					},
					{
						type: "bool",
						name: "enforceLimits"
					},
					{
						type: "tuple[]",
						name: "limits",
						components: [
							{
								type: "address",
								name: "token"
							},
							{
								type: "uint256",
								name: "amount"
							},
							{
								type: "uint64",
								name: "period"
							}
						]
					},
					{
						type: "bool",
						name: "allowAnyCalls"
					},
					{
						type: "tuple[]",
						name: "allowedCalls",
						components: [{
							type: "address",
							name: "target"
						}, {
							type: "tuple[]",
							name: "selectorRules",
							components: [{
								type: "bytes4",
								name: "selector"
							}, {
								type: "address[]",
								name: "recipients"
							}]
						}]
					}
				]
			}
		],
		outputs: []
	},
	{
		name: "authorizeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "tuple",
				name: "config",
				components: [
					{
						type: "uint64",
						name: "expiry"
					},
					{
						type: "bool",
						name: "enforceLimits"
					},
					{
						type: "tuple[]",
						name: "limits",
						components: [
							{
								type: "address",
								name: "token"
							},
							{
								type: "uint256",
								name: "amount"
							},
							{
								type: "uint64",
								name: "period"
							}
						]
					},
					{
						type: "bool",
						name: "allowAnyCalls"
					},
					{
						type: "tuple[]",
						name: "allowedCalls",
						components: [{
							type: "address",
							name: "target"
						}, {
							type: "tuple[]",
							name: "selectorRules",
							components: [{
								type: "bytes4",
								name: "selector"
							}, {
								type: "address[]",
								name: "recipients"
							}]
						}]
					}
				]
			},
			{
				type: "bytes32",
				name: "witness"
			}
		],
		outputs: []
	},
	{
		name: "authorizeAdminKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "bytes32",
				name: "witness"
			}
		],
		outputs: []
	},
	{
		name: "burnKeyAuthorizationWitness",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "witness"
		}],
		outputs: []
	},
	{
		name: "revokeKey",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "keyId"
		}],
		outputs: []
	},
	{
		name: "updateSpendingLimit",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint256",
				name: "newLimit"
			}
		],
		outputs: []
	},
	{
		name: "setAllowedCalls",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "keyId"
		}, {
			type: "tuple[]",
			name: "scopes",
			components: [{
				type: "address",
				name: "target"
			}, {
				type: "tuple[]",
				name: "selectorRules",
				components: [{
					type: "bytes4",
					name: "selector"
				}, {
					type: "address[]",
					name: "recipients"
				}]
			}]
		}],
		outputs: []
	},
	{
		name: "removeAllowedCalls",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "keyId"
		}, {
			type: "address",
			name: "target"
		}],
		outputs: []
	},
	{
		name: "getKey",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "address",
			name: "keyId"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "uint8",
					name: "signatureType"
				},
				{
					type: "address",
					name: "keyId"
				},
				{
					type: "uint64",
					name: "expiry"
				},
				{
					type: "bool",
					name: "enforceLimits"
				},
				{
					type: "bool",
					name: "isRevoked"
				}
			]
		}]
	},
	{
		name: "getRemainingLimit",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "address",
				name: "token"
			}
		],
		outputs: [{
			type: "uint256",
			name: "remaining"
		}]
	},
	{
		name: "getRemainingLimitWithPeriod",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "address",
				name: "keyId"
			},
			{
				type: "address",
				name: "token"
			}
		],
		outputs: [{
			type: "uint256",
			name: "remaining"
		}, {
			type: "uint64",
			name: "periodEnd"
		}]
	},
	{
		name: "getAllowedCalls",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "address",
			name: "keyId"
		}],
		outputs: [{
			type: "bool",
			name: "isScoped"
		}, {
			type: "tuple[]",
			name: "scopes",
			components: [{
				type: "address",
				name: "target"
			}, {
				type: "tuple[]",
				name: "selectorRules",
				components: [{
					type: "bytes4",
					name: "selector"
				}, {
					type: "address[]",
					name: "recipients"
				}]
			}]
		}]
	},
	{
		name: "isKeyAuthorizationWitnessBurned",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "bytes32",
			name: "witness"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAdminKey",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "address",
			name: "keyId"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "getTransactionKey",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "KeyAuthorized",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "address",
				name: "publicKey",
				indexed: !0
			},
			{
				type: "uint8",
				name: "signatureType"
			},
			{
				type: "uint64",
				name: "expiry"
			}
		]
	},
	{
		name: "AdminKeyAuthorized",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: !0
		}, {
			type: "address",
			name: "publicKey",
			indexed: !0
		}]
	},
	{
		name: "KeyRevoked",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: !0
		}, {
			type: "address",
			name: "publicKey",
			indexed: !0
		}]
	},
	{
		name: "SpendingLimitUpdated",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "address",
				name: "publicKey",
				indexed: !0
			},
			{
				type: "address",
				name: "token",
				indexed: !0
			},
			{
				type: "uint256",
				name: "newLimit"
			}
		]
	},
	{
		name: "AccessKeySpend",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "address",
				name: "publicKey",
				indexed: !0
			},
			{
				type: "address",
				name: "token",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "uint256",
				name: "remainingLimit"
			}
		]
	},
	{
		name: "KeyAuthorizationWitness",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: !0
		}, {
			type: "bytes32",
			name: "witness",
			indexed: !0
		}]
	},
	{
		name: "KeyAuthorizationWitnessBurned",
		type: "event",
		inputs: [{
			type: "address",
			name: "account",
			indexed: !0
		}, {
			type: "bytes32",
			name: "witness",
			indexed: !0
		}]
	},
	{
		name: "UnauthorizedCaller",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "KeyNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "KeyExpired",
		type: "error",
		inputs: []
	},
	{
		name: "SpendingLimitExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSpendingLimit",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignatureType",
		type: "error",
		inputs: []
	},
	{
		name: "ZeroPublicKey",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiryInPast",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAlreadyRevoked",
		type: "error",
		inputs: []
	},
	{
		name: "SignatureTypeMismatch",
		type: "error",
		inputs: [{
			type: "uint8",
			name: "expected"
		}, {
			type: "uint8",
			name: "actual"
		}]
	},
	{
		name: "CallNotAllowed",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidCallScope",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidKeyId",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidKeyAuthorizationWitness",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAuthorizationWitnessAlreadyBurned",
		type: "error",
		inputs: []
	},
	{
		name: "LegacyAuthorizeKeySelectorChanged",
		type: "error",
		inputs: [{
			type: "bytes4",
			name: "newSelector"
		}]
	}
], li = [
	{
		name: "deriveAccount",
		type: "function",
		stateMutability: "pure",
		inputs: [
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "uint8",
				name: "threshold"
			},
			{
				type: "tuple[]",
				name: "owners",
				components: [{
					type: "address",
					name: "owner"
				}, {
					type: "uint8",
					name: "weight"
				}]
			}
		],
		outputs: [{
			type: "address",
			name: "account"
		}]
	},
	{
		name: "getConfigCommitment",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [{
			type: "bytes32",
			name: "commitment"
		}]
	},
	{
		name: "updateConfig",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "tuple",
				name: "current",
				components: [
					{
						type: "bytes32",
						name: "salt"
					},
					{
						type: "uint64",
						name: "version"
					},
					{
						type: "uint8",
						name: "threshold"
					},
					{
						type: "tuple[]",
						name: "owners",
						components: [{
							type: "address",
							name: "owner"
						}, {
							type: "uint8",
							name: "weight"
						}]
					}
				]
			},
			{
				type: "uint8",
				name: "threshold"
			},
			{
				type: "tuple[]",
				name: "owners",
				components: [{
					type: "address",
					name: "owner"
				}, {
					type: "uint8",
					name: "weight"
				}]
			}
		],
		outputs: []
	},
	{
		name: "upgradeAccount",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint8",
			name: "threshold"
		}, {
			type: "tuple[]",
			name: "owners",
			components: [{
				type: "address",
				name: "owner"
			}, {
				type: "uint8",
				name: "weight"
			}]
		}],
		outputs: [{
			type: "bytes32",
			name: "commitment"
		}]
	},
	{
		name: "ConfigurableAccountConfigUpdated",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "uint64",
				name: "version"
			},
			{
				type: "uint8",
				name: "threshold"
			},
			{
				type: "tuple[]",
				name: "owners",
				components: [{
					type: "address",
					name: "owner"
				}, {
					type: "uint8",
					name: "weight"
				}]
			}
		]
	},
	{
		name: "AccountUpgraded",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "bytes32",
				name: "commitment",
				indexed: !0
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "uint8",
				name: "threshold"
			},
			{
				type: "tuple[]",
				name: "owners",
				components: [{
					type: "address",
					name: "owner"
				}, {
					type: "uint8",
					name: "weight"
				}]
			}
		]
	},
	{
		name: "InvalidAccount",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidConfig",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidThreshold",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidConfigurableAccountOwner",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidWeight",
		type: "error",
		inputs: []
	},
	{
		name: "TooManyOwners",
		type: "error",
		inputs: []
	},
	{
		name: "DuplicateOwner",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidOwnerOrder",
		type: "error",
		inputs: []
	},
	{
		name: "UnauthorizedConfigurableAccountCaller",
		type: "error",
		inputs: []
	},
	{
		name: "PrimitiveRootRequired",
		type: "error",
		inputs: []
	},
	{
		name: "UpgradeMustBeDirectCall",
		type: "error",
		inputs: []
	},
	{
		name: "AccountAlreadyConfigurable",
		type: "error",
		inputs: []
	},
	{
		name: "AccountHasCode",
		type: "error",
		inputs: []
	}
], ui = [
	{
		name: "getNonce",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "uint256",
			name: "nonceKey"
		}],
		outputs: [{
			type: "uint64",
			name: "nonce"
		}]
	},
	{
		name: "NonceIncremented",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "uint256",
				name: "nonceKey",
				indexed: !0
			},
			{
				type: "uint64",
				name: "newNonce"
			}
		]
	},
	{
		name: "ProtocolNonceNotSupported",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidNonceKey",
		type: "error",
		inputs: []
	},
	{
		name: "NonceOverflow",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceReplay",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceSetFull",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidExpiringNonceExpiry",
		type: "error",
		inputs: []
	}
], di = [
	{
		name: "recover",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "hash"
		}, {
			type: "bytes",
			name: "signature"
		}],
		outputs: [{
			type: "address",
			name: "signer"
		}]
	},
	{
		name: "verify",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "signer"
			},
			{
				type: "bytes32",
				name: "hash"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "verifyKeychain",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "bytes32",
				name: "hash"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "verifyKeychainAdmin",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "bytes32",
				name: "hash"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "verifyConfigurableAccount",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "account"
			},
			{
				type: "bytes32",
				name: "hash"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "InvalidFormat",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	}
], fi = [
	{
		name: "createPair",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "base"
		}],
		outputs: [{
			type: "bytes32",
			name: "key"
		}]
	},
	{
		name: "place",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			}
		],
		outputs: [{
			type: "uint128",
			name: "orderId"
		}]
	},
	{
		name: "placeFlip",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "int16",
				name: "flipTick"
			}
		],
		outputs: [{
			type: "uint128",
			name: "orderId"
		}]
	},
	{
		name: "cancel",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint128",
			name: "orderId"
		}],
		outputs: []
	},
	{
		name: "cancelStaleOrder",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint128",
			name: "orderId"
		}],
		outputs: []
	},
	{
		name: "swapExactAmountIn",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountIn"
			},
			{
				type: "uint128",
				name: "minAmountOut"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountOut"
		}]
	},
	{
		name: "swapExactAmountOut",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountOut"
			},
			{
				type: "uint128",
				name: "maxAmountIn"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountIn"
		}]
	},
	{
		name: "quoteSwapExactAmountIn",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountIn"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountOut"
		}]
	},
	{
		name: "quoteSwapExactAmountOut",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "tokenIn"
			},
			{
				type: "address",
				name: "tokenOut"
			},
			{
				type: "uint128",
				name: "amountOut"
			}
		],
		outputs: [{
			type: "uint128",
			name: "amountIn"
		}]
	},
	{
		name: "balanceOf",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "user"
		}, {
			type: "address",
			name: "token"
		}],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "withdraw",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "token"
		}, {
			type: "uint128",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "getOrder",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint128",
			name: "orderId"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "uint128",
					name: "orderId"
				},
				{
					type: "address",
					name: "maker"
				},
				{
					type: "bytes32",
					name: "bookKey"
				},
				{
					type: "bool",
					name: "isBid"
				},
				{
					type: "int16",
					name: "tick"
				},
				{
					type: "uint128",
					name: "amount"
				},
				{
					type: "uint128",
					name: "remaining"
				},
				{
					type: "uint128",
					name: "prev"
				},
				{
					type: "uint128",
					name: "next"
				},
				{
					type: "bool",
					name: "isFlip"
				},
				{
					type: "int16",
					name: "flipTick"
				}
			]
		}]
	},
	{
		name: "getTickLevel",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "base"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "bool",
				name: "isBid"
			}
		],
		outputs: [
			{
				type: "uint128",
				name: "head"
			},
			{
				type: "uint128",
				name: "tail"
			},
			{
				type: "uint128",
				name: "totalLiquidity"
			}
		]
	},
	{
		name: "pairKey",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "tokenA"
		}, {
			type: "address",
			name: "tokenB"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "nextOrderId",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "books",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "pairKey"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "address",
					name: "base"
				},
				{
					type: "address",
					name: "quote"
				},
				{
					type: "int16",
					name: "bestBidTick"
				},
				{
					type: "int16",
					name: "bestAskTick"
				}
			]
		}]
	},
	{
		name: "bookIndexForKey",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "bookKey"
		}],
		outputs: [{
			type: "bool",
			name: "set"
		}, {
			type: "uint32",
			name: "index"
		}]
	},
	{
		name: "bookKeyForIndex",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint32",
			name: "index"
		}],
		outputs: [{
			type: "bytes32",
			name: "bookKey"
		}]
	},
	{
		name: "setBookIndex",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint32",
			name: "index"
		}],
		outputs: []
	},
	{
		name: "storageCredits",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "user"
		}],
		outputs: [{
			type: "uint64",
			name: "credits"
		}]
	},
	{
		name: "MIN_TICK",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "int16" }]
	},
	{
		name: "MAX_TICK",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "int16" }]
	},
	{
		name: "TICK_SPACING",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "int16" }]
	},
	{
		name: "PRICE_SCALE",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint32" }]
	},
	{
		name: "MIN_ORDER_AMOUNT",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "MIN_PRICE",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint32" }]
	},
	{
		name: "MAX_PRICE",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint32" }]
	},
	{
		name: "tickToPrice",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "int16",
			name: "tick"
		}],
		outputs: [{
			type: "uint32",
			name: "price"
		}]
	},
	{
		name: "priceToTick",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "uint32",
			name: "price"
		}],
		outputs: [{
			type: "int16",
			name: "tick"
		}]
	},
	{
		name: "PairCreated",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "key",
				indexed: !0
			},
			{
				type: "address",
				name: "base",
				indexed: !0
			},
			{
				type: "address",
				name: "quote",
				indexed: !0
			}
		]
	},
	{
		name: "OrderPlaced",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: !0
			},
			{
				type: "address",
				name: "maker",
				indexed: !0
			},
			{
				type: "address",
				name: "token",
				indexed: !0
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "bool",
				name: "isFlipOrder"
			},
			{
				type: "int16",
				name: "flipTick"
			}
		]
	},
	{
		name: "OrderFilled",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: !0
			},
			{
				type: "address",
				name: "maker",
				indexed: !0
			},
			{
				type: "address",
				name: "taker",
				indexed: !0
			},
			{
				type: "uint128",
				name: "amountFilled"
			},
			{
				type: "bool",
				name: "partialFill"
			}
		]
	},
	{
		name: "OrderFlipped",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: !0
			},
			{
				type: "address",
				name: "maker",
				indexed: !0
			},
			{
				type: "address",
				name: "token",
				indexed: !0
			},
			{
				type: "uint128",
				name: "amount"
			},
			{
				type: "bool",
				name: "isBid"
			},
			{
				type: "int16",
				name: "tick"
			},
			{
				type: "int16",
				name: "flipTick"
			}
		]
	},
	{
		name: "FlipFailed",
		type: "event",
		inputs: [
			{
				type: "uint128",
				name: "orderId",
				indexed: !0
			},
			{
				type: "address",
				name: "maker",
				indexed: !0
			},
			{
				type: "bytes4",
				name: "reason"
			}
		]
	},
	{
		name: "OrderCancelled",
		type: "event",
		inputs: [{
			type: "uint128",
			name: "orderId",
			indexed: !0
		}]
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "PairDoesNotExist",
		type: "error",
		inputs: []
	},
	{
		name: "PairAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "OrderDoesNotExist",
		type: "error",
		inputs: []
	},
	{
		name: "IdenticalTokens",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "TickOutOfBounds",
		type: "error",
		inputs: [{
			type: "int16",
			name: "tick"
		}]
	},
	{
		name: "InvalidTick",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidFlipTick",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientBalance",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientLiquidity",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientOutput",
		type: "error",
		inputs: []
	},
	{
		name: "MaxInputExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "BelowMinimumOrderSize",
		type: "error",
		inputs: [{
			type: "uint128",
			name: "amount"
		}]
	},
	{
		name: "InvalidBaseToken",
		type: "error",
		inputs: []
	},
	{
		name: "OrderNotStale",
		type: "error",
		inputs: []
	},
	{
		name: "IndexAlreadySet",
		type: "error",
		inputs: []
	}
], pi = [
	{
		name: "userTokens",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "validatorTokens",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "validator"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "setUserToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "token"
		}],
		outputs: []
	},
	{
		name: "setValidatorToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "token"
		}],
		outputs: []
	},
	{
		name: "distributeFees",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "validator"
		}, {
			type: "address",
			name: "token"
		}],
		outputs: []
	},
	{
		name: "collectedFees",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "validator"
		}, {
			type: "address",
			name: "token"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "UserTokenSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "user",
			indexed: !0
		}, {
			type: "address",
			name: "token",
			indexed: !0
		}]
	},
	{
		name: "ValidatorTokenSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "validator",
			indexed: !0
		}, {
			type: "address",
			name: "token",
			indexed: !0
		}]
	},
	{
		name: "FeesDistributed",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "validator",
				indexed: !0
			},
			{
				type: "address",
				name: "token",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientFeeTokenBalance",
		type: "error",
		inputs: []
	},
	{
		name: "CannotChangeWithinBlock",
		type: "error",
		inputs: []
	}
], mi = [
	{
		name: "M",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "N",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "SCALE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "MIN_LIQUIDITY",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "getPoolId",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "userToken"
		}, {
			type: "address",
			name: "validatorToken"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "getPool",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "userToken"
		}, {
			type: "address",
			name: "validatorToken"
		}],
		outputs: [{
			type: "tuple",
			components: [{
				type: "uint128",
				name: "reserveUserToken"
			}, {
				type: "uint128",
				name: "reserveValidatorToken"
			}]
		}]
	},
	{
		name: "pools",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "poolId"
		}],
		outputs: [{
			type: "tuple",
			components: [{
				type: "uint128",
				name: "reserveUserToken"
			}, {
				type: "uint128",
				name: "reserveValidatorToken"
			}]
		}]
	},
	{
		name: "mint",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "userToken"
			},
			{
				type: "address",
				name: "validatorToken"
			},
			{
				type: "uint256",
				name: "amountValidatorToken"
			},
			{
				type: "address",
				name: "to"
			}
		],
		outputs: [{
			type: "uint256",
			name: "liquidity"
		}]
	},
	{
		name: "burn",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "userToken"
			},
			{
				type: "address",
				name: "validatorToken"
			},
			{
				type: "uint256",
				name: "liquidity"
			},
			{
				type: "address",
				name: "to"
			}
		],
		outputs: [{
			type: "uint256",
			name: "amountUserToken"
		}, {
			type: "uint256",
			name: "amountValidatorToken"
		}]
	},
	{
		name: "totalSupply",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "poolId"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "liquidityBalances",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "poolId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "rebalanceSwap",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "userToken"
			},
			{
				type: "address",
				name: "validatorToken"
			},
			{
				type: "uint256",
				name: "amountOut"
			},
			{
				type: "address",
				name: "to"
			}
		],
		outputs: [{
			type: "uint256",
			name: "amountIn"
		}]
	},
	{
		name: "Mint",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "sender"
			},
			{
				type: "address",
				name: "to",
				indexed: !0
			},
			{
				type: "address",
				name: "userToken",
				indexed: !0
			},
			{
				type: "address",
				name: "validatorToken",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amountValidatorToken"
			},
			{
				type: "uint256",
				name: "liquidity"
			}
		]
	},
	{
		name: "Burn",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "sender",
				indexed: !0
			},
			{
				type: "address",
				name: "userToken",
				indexed: !0
			},
			{
				type: "address",
				name: "validatorToken",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amountUserToken"
			},
			{
				type: "uint256",
				name: "amountValidatorToken"
			},
			{
				type: "uint256",
				name: "liquidity"
			},
			{
				type: "address",
				name: "to"
			}
		]
	},
	{
		name: "RebalanceSwap",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "userToken",
				indexed: !0
			},
			{
				type: "address",
				name: "validatorToken",
				indexed: !0
			},
			{
				type: "address",
				name: "swapper",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amountIn"
			},
			{
				type: "uint256",
				name: "amountOut"
			}
		]
	},
	{
		name: "IdenticalAddresses",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientLiquidity",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientReserves",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidAmount",
		type: "error",
		inputs: []
	},
	{
		name: "DivisionByZero",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSwapCalculation",
		type: "error",
		inputs: []
	}
], hi = [
	{
		name: "CLOSE_GRACE_PERIOD",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "VOUCHER_TYPEHASH",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "open",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "payee"
			},
			{
				type: "address",
				name: "operator"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "uint96",
				name: "deposit"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "address",
				name: "authorizedSigner"
			}
		],
		outputs: [{
			type: "bytes32",
			name: "channelId"
		}]
	},
	{
		name: "settle",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "tuple",
				name: "descriptor",
				components: [
					{
						type: "address",
						name: "payer"
					},
					{
						type: "address",
						name: "payee"
					},
					{
						type: "address",
						name: "operator"
					},
					{
						type: "address",
						name: "token"
					},
					{
						type: "bytes32",
						name: "salt"
					},
					{
						type: "address",
						name: "authorizedSigner"
					},
					{
						type: "bytes32",
						name: "expiringNonceHash"
					}
				]
			},
			{
				type: "uint96",
				name: "cumulativeAmount"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: []
	},
	{
		name: "topUp",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}, {
			type: "uint96",
			name: "additionalDeposit"
		}],
		outputs: []
	},
	{
		name: "close",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "tuple",
				name: "descriptor",
				components: [
					{
						type: "address",
						name: "payer"
					},
					{
						type: "address",
						name: "payee"
					},
					{
						type: "address",
						name: "operator"
					},
					{
						type: "address",
						name: "token"
					},
					{
						type: "bytes32",
						name: "salt"
					},
					{
						type: "address",
						name: "authorizedSigner"
					},
					{
						type: "bytes32",
						name: "expiringNonceHash"
					}
				]
			},
			{
				type: "uint96",
				name: "cumulativeAmount"
			},
			{
				type: "uint96",
				name: "captureAmount"
			},
			{
				type: "bytes",
				name: "signature"
			}
		],
		outputs: []
	},
	{
		name: "requestClose",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}],
		outputs: []
	},
	{
		name: "withdraw",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}],
		outputs: []
	},
	{
		name: "getChannel",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "tuple",
			name: "descriptor",
			components: [
				{
					type: "address",
					name: "payer"
				},
				{
					type: "address",
					name: "payee"
				},
				{
					type: "address",
					name: "operator"
				},
				{
					type: "address",
					name: "token"
				},
				{
					type: "bytes32",
					name: "salt"
				},
				{
					type: "address",
					name: "authorizedSigner"
				},
				{
					type: "bytes32",
					name: "expiringNonceHash"
				}
			]
		}],
		outputs: [{
			type: "tuple",
			components: [{
				type: "tuple",
				name: "descriptor",
				components: [
					{
						type: "address",
						name: "payer"
					},
					{
						type: "address",
						name: "payee"
					},
					{
						type: "address",
						name: "operator"
					},
					{
						type: "address",
						name: "token"
					},
					{
						type: "bytes32",
						name: "salt"
					},
					{
						type: "address",
						name: "authorizedSigner"
					},
					{
						type: "bytes32",
						name: "expiringNonceHash"
					}
				]
			}, {
				type: "tuple",
				name: "state",
				components: [
					{
						type: "uint96",
						name: "settled"
					},
					{
						type: "uint96",
						name: "deposit"
					},
					{
						type: "uint32",
						name: "closeRequestedAt"
					}
				]
			}]
		}]
	},
	{
		name: "getChannelState",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "channelId"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "uint96",
					name: "settled"
				},
				{
					type: "uint96",
					name: "deposit"
				},
				{
					type: "uint32",
					name: "closeRequestedAt"
				}
			]
		}]
	},
	{
		name: "getChannelStatesBatch",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32[]",
			name: "channelIds"
		}],
		outputs: [{
			type: "tuple[]",
			components: [
				{
					type: "uint96",
					name: "settled"
				},
				{
					type: "uint96",
					name: "deposit"
				},
				{
					type: "uint32",
					name: "closeRequestedAt"
				}
			]
		}]
	},
	{
		name: "computeChannelId",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "payer"
			},
			{
				type: "address",
				name: "payee"
			},
			{
				type: "address",
				name: "operator"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "address",
				name: "authorizedSigner"
			},
			{
				type: "bytes32",
				name: "expiringNonceHash"
			}
		],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "getVoucherDigest",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "channelId"
		}, {
			type: "uint96",
			name: "cumulativeAmount"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "domainSeparator",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "storageCredits",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "payer"
		}],
		outputs: [{
			type: "uint64",
			name: "credits"
		}]
	},
	{
		name: "ChannelOpened",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: !0
			},
			{
				type: "address",
				name: "payer",
				indexed: !0
			},
			{
				type: "address",
				name: "payee",
				indexed: !0
			},
			{
				type: "address",
				name: "operator"
			},
			{
				type: "address",
				name: "token"
			},
			{
				type: "address",
				name: "authorizedSigner"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "bytes32",
				name: "expiringNonceHash"
			},
			{
				type: "uint96",
				name: "deposit"
			}
		]
	},
	{
		name: "Settled",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: !0
			},
			{
				type: "address",
				name: "payer",
				indexed: !0
			},
			{
				type: "address",
				name: "payee",
				indexed: !0
			},
			{
				type: "uint96",
				name: "cumulativeAmount"
			},
			{
				type: "uint96",
				name: "deltaPaid"
			},
			{
				type: "uint96",
				name: "newSettled"
			}
		]
	},
	{
		name: "TopUp",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: !0
			},
			{
				type: "address",
				name: "payer",
				indexed: !0
			},
			{
				type: "address",
				name: "payee",
				indexed: !0
			},
			{
				type: "uint96",
				name: "additionalDeposit"
			},
			{
				type: "uint96",
				name: "newDeposit"
			}
		]
	},
	{
		name: "CloseRequested",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: !0
			},
			{
				type: "address",
				name: "payer",
				indexed: !0
			},
			{
				type: "address",
				name: "payee",
				indexed: !0
			},
			{
				type: "uint256",
				name: "closeGraceEnd"
			}
		]
	},
	{
		name: "ChannelClosed",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: !0
			},
			{
				type: "address",
				name: "payer",
				indexed: !0
			},
			{
				type: "address",
				name: "payee",
				indexed: !0
			},
			{
				type: "uint96",
				name: "settledToPayee"
			},
			{
				type: "uint96",
				name: "refundedToPayer"
			}
		]
	},
	{
		name: "CloseRequestCancelled",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "channelId",
				indexed: !0
			},
			{
				type: "address",
				name: "payer",
				indexed: !0
			},
			{
				type: "address",
				name: "payee",
				indexed: !0
			}
		]
	},
	{
		name: "ChannelAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "ChannelNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "NotPayer",
		type: "error",
		inputs: []
	},
	{
		name: "NotPayeeOrOperator",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPayee",
		type: "error",
		inputs: []
	},
	{
		name: "ZeroDeposit",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceHashNotSet",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	},
	{
		name: "AmountExceedsDeposit",
		type: "error",
		inputs: []
	},
	{
		name: "AmountNotIncreasing",
		type: "error",
		inputs: []
	},
	{
		name: "CaptureAmountInvalid",
		type: "error",
		inputs: []
	},
	{
		name: "CloseNotReady",
		type: "error",
		inputs: []
	},
	{
		name: "DepositOverflow",
		type: "error",
		inputs: []
	},
	{
		name: "RootKeyRetired",
		type: "error",
		inputs: [{
			type: "address",
			name: "account"
		}]
	}
], gi = [
	{
		name: "createToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "string",
				name: "name"
			},
			{
				type: "string",
				name: "symbol"
			},
			{
				type: "string",
				name: "currency"
			},
			{
				type: "address",
				name: "quoteToken"
			},
			{
				type: "address",
				name: "admin"
			},
			{
				type: "bytes32",
				name: "salt"
			}
		],
		outputs: [{ type: "address" }]
	},
	{
		name: "createToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "string",
				name: "name"
			},
			{
				type: "string",
				name: "symbol"
			},
			{
				type: "string",
				name: "currency"
			},
			{
				type: "address",
				name: "quoteToken"
			},
			{
				type: "address",
				name: "admin"
			},
			{
				type: "bytes32",
				name: "salt"
			},
			{
				type: "string",
				name: "logoURI"
			}
		],
		outputs: [{ type: "address" }]
	},
	{
		name: "isTIP20",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "token"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "getTokenAddress",
		type: "function",
		stateMutability: "pure",
		inputs: [{
			type: "address",
			name: "sender"
		}, {
			type: "bytes32",
			name: "salt"
		}],
		outputs: [{ type: "address" }]
	},
	{
		name: "TokenCreated",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "token",
				indexed: !0
			},
			{
				type: "string",
				name: "name"
			},
			{
				type: "string",
				name: "symbol"
			},
			{
				type: "string",
				name: "currency"
			},
			{
				type: "address",
				name: "quoteToken"
			},
			{
				type: "address",
				name: "admin"
			},
			{
				type: "bytes32",
				name: "salt"
			}
		]
	},
	{
		name: "AddressReserved",
		type: "error",
		inputs: []
	},
	{
		name: "AddressNotReserved",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidQuoteToken",
		type: "error",
		inputs: []
	},
	{
		name: "TokenAlreadyExists",
		type: "error",
		inputs: [{
			type: "address",
			name: "token"
		}]
	}
], _i = [
	{
		name: "name",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "symbol",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "decimals",
		type: "function",
		stateMutability: "pure",
		inputs: [],
		outputs: [{ type: "uint8" }]
	},
	{
		name: "totalSupply",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "quoteToken",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "nextQuoteToken",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "address" }]
	},
	{
		name: "balanceOf",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "transfer",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "to"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "approve",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "spender"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "allowance",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "owner"
		}, {
			type: "address",
			name: "spender"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "transferFrom",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "from"
			},
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "mint",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "to"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "burn",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "currency",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "supplyCap",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "paused",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bool" }]
	},
	{
		name: "transferPolicyId",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "logoURI",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		name: "setLogoURI",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "string",
			name: "newLogoURI"
		}],
		outputs: []
	},
	{
		name: "burnBlocked",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "from"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "burnAt",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "from"
		}, {
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "mintWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo"
			}
		],
		outputs: []
	},
	{
		name: "burnWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "amount"
		}, {
			type: "bytes32",
			name: "memo"
		}],
		outputs: []
	},
	{
		name: "transferWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo"
			}
		],
		outputs: []
	},
	{
		name: "transferFromWithMemo",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "from"
			},
			{
				type: "address",
				name: "to"
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo"
			}
		],
		outputs: [{ type: "bool" }]
	},
	{
		name: "changeTransferPolicyId",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "newPolicyId"
		}],
		outputs: []
	},
	{
		name: "setSupplyCap",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "newSupplyCap"
		}],
		outputs: []
	},
	{
		name: "pause",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: []
	},
	{
		name: "unpause",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: []
	},
	{
		name: "setNextQuoteToken",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "newQuoteToken"
		}],
		outputs: []
	},
	{
		name: "completeQuoteTokenUpdate",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: []
	},
	{
		name: "PAUSE_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "UNPAUSE_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "ISSUER_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "BURN_BLOCKED_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "BURN_AT_ROLE",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "permit",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "owner"
			},
			{
				type: "address",
				name: "spender"
			},
			{
				type: "uint256",
				name: "value"
			},
			{
				type: "uint256",
				name: "deadline"
			},
			{
				type: "uint8",
				name: "v"
			},
			{
				type: "bytes32",
				name: "r"
			},
			{
				type: "bytes32",
				name: "s"
			}
		],
		outputs: []
	},
	{
		name: "nonces",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "owner"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "DOMAIN_SEPARATOR",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "distributeReward",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint256",
			name: "amount"
		}],
		outputs: []
	},
	{
		name: "setRewardRecipient",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "recipient"
		}],
		outputs: []
	},
	{
		name: "claimRewards",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "optedInSupply",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "globalRewardPerToken",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		name: "userRewardInfo",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [{
			type: "tuple",
			components: [
				{
					type: "address",
					name: "rewardRecipient"
				},
				{
					type: "uint256",
					name: "rewardPerToken"
				},
				{
					type: "uint256",
					name: "rewardBalance"
				}
			]
		}]
	},
	{
		name: "getPendingRewards",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [{ type: "uint128" }]
	},
	{
		name: "Transfer",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "from",
				indexed: !0
			},
			{
				type: "address",
				name: "to",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "Approval",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "owner",
				indexed: !0
			},
			{
				type: "address",
				name: "spender",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amount"
			}
		]
	},
	{
		name: "Mint",
		type: "event",
		inputs: [{
			type: "address",
			name: "to",
			indexed: !0
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "Burn",
		type: "event",
		inputs: [{
			type: "address",
			name: "from",
			indexed: !0
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "BurnBlocked",
		type: "event",
		inputs: [{
			type: "address",
			name: "from",
			indexed: !0
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "BurnAt",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "burner",
				indexed: !0
			},
			{
				type: "address",
				name: "from",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amount",
				indexed: !0
			}
		]
	},
	{
		name: "TransferWithMemo",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "from",
				indexed: !0
			},
			{
				type: "address",
				name: "to",
				indexed: !0
			},
			{
				type: "uint256",
				name: "amount"
			},
			{
				type: "bytes32",
				name: "memo",
				indexed: !0
			}
		]
	},
	{
		name: "TransferPolicyUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: !0
		}, {
			type: "uint64",
			name: "newPolicyId",
			indexed: !0
		}]
	},
	{
		name: "SupplyCapUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: !0
		}, {
			type: "uint256",
			name: "newSupplyCap",
			indexed: !0
		}]
	},
	{
		name: "PauseStateUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: !0
		}, {
			type: "bool",
			name: "isPaused"
		}]
	},
	{
		name: "NextQuoteTokenSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: !0
		}, {
			type: "address",
			name: "nextQuoteToken",
			indexed: !0
		}]
	},
	{
		name: "QuoteTokenUpdate",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: !0
		}, {
			type: "address",
			name: "newQuoteToken",
			indexed: !0
		}]
	},
	{
		name: "RewardDistributed",
		type: "event",
		inputs: [{
			type: "address",
			name: "funder",
			indexed: !0
		}, {
			type: "uint256",
			name: "amount"
		}]
	},
	{
		name: "RewardRecipientSet",
		type: "event",
		inputs: [{
			type: "address",
			name: "holder",
			indexed: !0
		}, {
			type: "address",
			name: "recipient",
			indexed: !0
		}]
	},
	{
		name: "LogoURIUpdated",
		type: "event",
		inputs: [{
			type: "address",
			name: "updater",
			indexed: !0
		}, {
			type: "string",
			name: "newLogoURI"
		}]
	},
	{
		name: "InsufficientBalance",
		type: "error",
		inputs: [
			{
				type: "uint256",
				name: "available"
			},
			{
				type: "uint256",
				name: "required"
			},
			{
				type: "address",
				name: "token"
			}
		]
	},
	{
		name: "InsufficientAllowance",
		type: "error",
		inputs: []
	},
	{
		name: "SupplyCapExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSupplyCap",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPayload",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyForbids",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidRecipient",
		type: "error",
		inputs: []
	},
	{
		name: "ContractPaused",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidCurrency",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidQuoteToken",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidAmount",
		type: "error",
		inputs: []
	},
	{
		name: "NoOptedInSupply",
		type: "error",
		inputs: []
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "ProtectedAddress",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "Uninitialized",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidTransferPolicyId",
		type: "error",
		inputs: []
	},
	{
		name: "PermitExpired",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	},
	{
		name: "LogoURITooLong",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidLogoURI",
		type: "error",
		inputs: []
	},
	{
		name: "RootKeyRetired",
		type: "error",
		inputs: [{
			type: "address",
			name: "account"
		}]
	},
	{
		name: "hasRole",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}, {
			type: "bytes32",
			name: "role"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "getRoleAdmin",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "bytes32",
			name: "role"
		}],
		outputs: [{ type: "bytes32" }]
	},
	{
		name: "grantRole",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}, {
			type: "address",
			name: "account"
		}],
		outputs: []
	},
	{
		name: "revokeRole",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}, {
			type: "address",
			name: "account"
		}],
		outputs: []
	},
	{
		name: "renounceRole",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}],
		outputs: []
	},
	{
		name: "setRoleAdmin",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "bytes32",
			name: "role"
		}, {
			type: "bytes32",
			name: "adminRole"
		}],
		outputs: []
	},
	{
		name: "RoleMembershipUpdated",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "role",
				indexed: !0
			},
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "address",
				name: "sender",
				indexed: !0
			},
			{
				type: "bool",
				name: "hasRole"
			}
		]
	},
	{
		name: "RoleAdminUpdated",
		type: "event",
		inputs: [
			{
				type: "bytes32",
				name: "role",
				indexed: !0
			},
			{
				type: "bytes32",
				name: "newAdminRole",
				indexed: !0
			},
			{
				type: "address",
				name: "sender",
				indexed: !0
			}
		]
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	}
], vi = [
	{
		name: "policyIdCounter",
		type: "function",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "policyExists",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "tokenTransferPolicyId",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "token"
		}],
		outputs: [{
			type: "bool",
			name: "isSet"
		}, {
			type: "uint64",
			name: "policyId"
		}]
	},
	{
		name: "policyData",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}],
		outputs: [{
			type: "uint8",
			name: "policyType"
		}, {
			type: "address",
			name: "admin"
		}]
	},
	{
		name: "isAuthorized",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAuthorizedSender",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAuthorizedRecipient",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "isAuthorizedMintRecipient",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "user"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		name: "compoundPolicyData",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}],
		outputs: [
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "recipientPolicyId"
			},
			{
				type: "uint64",
				name: "mintRecipientPolicyId"
			}
		]
	},
	{
		name: "receivePolicy",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "address",
			name: "account"
		}],
		outputs: [
			{
				type: "bool",
				name: "hasReceivePolicy"
			},
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint8",
				name: "senderPolicyType"
			},
			{
				type: "uint64",
				name: "tokenFilterId"
			},
			{
				type: "uint8",
				name: "tokenFilterType"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			}
		]
	},
	{
		name: "validateReceivePolicy",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "address",
				name: "token"
			},
			{
				type: "address",
				name: "sender"
			},
			{
				type: "address",
				name: "receiver"
			}
		],
		outputs: [{
			type: "bool",
			name: "authorized"
		}, {
			type: "uint8",
			name: "blockedReason"
		}]
	},
	{
		name: "createPolicy",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address",
			name: "admin"
		}, {
			type: "uint8",
			name: "policyType"
		}],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "createPolicyWithAccounts",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "address",
				name: "admin"
			},
			{
				type: "uint8",
				name: "policyType"
			},
			{
				type: "address[]",
				name: "accounts"
			}
		],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "setPolicyAdmin",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "uint64",
			name: "policyId"
		}, {
			type: "address",
			name: "admin"
		}],
		outputs: []
	},
	{
		name: "modifyPolicyWhitelist",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "policyId"
			},
			{
				type: "address",
				name: "account"
			},
			{
				type: "bool",
				name: "allowed"
			}
		],
		outputs: []
	},
	{
		name: "modifyPolicyBlacklist",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "policyId"
			},
			{
				type: "address",
				name: "account"
			},
			{
				type: "bool",
				name: "restricted"
			}
		],
		outputs: []
	},
	{
		name: "createCompoundPolicy",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "recipientPolicyId"
			},
			{
				type: "uint64",
				name: "mintRecipientPolicyId"
			}
		],
		outputs: [{ type: "uint64" }]
	},
	{
		name: "setReceivePolicy",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "tokenFilterId"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			}
		],
		outputs: []
	},
	{
		name: "migrateTransferPolicyIds",
		type: "function",
		stateMutability: "nonpayable",
		inputs: [{
			type: "address[]",
			name: "tokens"
		}],
		outputs: [{
			type: "uint256",
			name: "migrated"
		}]
	},
	{
		name: "PolicyAdminUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: !0
			},
			{
				type: "address",
				name: "updater",
				indexed: !0
			},
			{
				type: "address",
				name: "admin",
				indexed: !0
			}
		]
	},
	{
		name: "PolicyCreated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: !0
			},
			{
				type: "address",
				name: "updater",
				indexed: !0
			},
			{
				type: "uint8",
				name: "policyType"
			}
		]
	},
	{
		name: "WhitelistUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: !0
			},
			{
				type: "address",
				name: "updater",
				indexed: !0
			},
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "bool",
				name: "allowed"
			}
		]
	},
	{
		name: "BlacklistUpdated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: !0
			},
			{
				type: "address",
				name: "updater",
				indexed: !0
			},
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "bool",
				name: "restricted"
			}
		]
	},
	{
		name: "CompoundPolicyCreated",
		type: "event",
		inputs: [
			{
				type: "uint64",
				name: "policyId",
				indexed: !0
			},
			{
				type: "address",
				name: "creator",
				indexed: !0
			},
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "recipientPolicyId"
			},
			{
				type: "uint64",
				name: "mintRecipientPolicyId"
			}
		]
	},
	{
		name: "ReceivePolicyUpdated",
		type: "event",
		inputs: [
			{
				type: "address",
				name: "account",
				indexed: !0
			},
			{
				type: "uint64",
				name: "senderPolicyId"
			},
			{
				type: "uint64",
				name: "tokenFilterId"
			},
			{
				type: "address",
				name: "recoveryAuthority"
			}
		]
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyNotSimple",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "IncompatiblePolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "VirtualAddressNotAllowed",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidReceivePolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidRecoveryAuthority",
		type: "error",
		inputs: []
	}
], yi = [
	{
		name: "UnauthorizedCaller",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "KeyNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "KeyExpired",
		type: "error",
		inputs: []
	},
	{
		name: "SpendingLimitExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSpendingLimit",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignatureType",
		type: "error",
		inputs: []
	},
	{
		name: "ZeroPublicKey",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiryInPast",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAlreadyRevoked",
		type: "error",
		inputs: []
	},
	{
		name: "SignatureTypeMismatch",
		type: "error",
		inputs: [{
			type: "uint8",
			name: "expected"
		}, {
			type: "uint8",
			name: "actual"
		}]
	},
	{
		name: "CallNotAllowed",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidCallScope",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidKeyId",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidKeyAuthorizationWitness",
		type: "error",
		inputs: []
	},
	{
		name: "KeyAuthorizationWitnessAlreadyBurned",
		type: "error",
		inputs: []
	},
	{
		name: "LegacyAuthorizeKeySelectorChanged",
		type: "error",
		inputs: [{
			type: "bytes4",
			name: "newSelector"
		}]
	},
	{
		name: "MasterIdCollision",
		type: "error",
		inputs: [{
			type: "address",
			name: "master"
		}]
	},
	{
		name: "InvalidMasterAddress",
		type: "error",
		inputs: []
	},
	{
		name: "ProofOfWorkFailed",
		type: "error",
		inputs: []
	},
	{
		name: "VirtualAddressUnregistered",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidAccount",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidConfig",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidThreshold",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidConfigurableAccountOwner",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidWeight",
		type: "error",
		inputs: []
	},
	{
		name: "TooManyOwners",
		type: "error",
		inputs: []
	},
	{
		name: "DuplicateOwner",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidOwnerOrder",
		type: "error",
		inputs: []
	},
	{
		name: "UnauthorizedConfigurableAccountCaller",
		type: "error",
		inputs: []
	},
	{
		name: "PrimitiveRootRequired",
		type: "error",
		inputs: []
	},
	{
		name: "UpgradeMustBeDirectCall",
		type: "error",
		inputs: []
	},
	{
		name: "AccountAlreadyConfigurable",
		type: "error",
		inputs: []
	},
	{
		name: "AccountHasCode",
		type: "error",
		inputs: []
	},
	{
		name: "Unauthorized",
		type: "error",
		inputs: []
	},
	{
		name: "IdenticalAddresses",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidToken",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientLiquidity",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientReserves",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidAmount",
		type: "error",
		inputs: []
	},
	{
		name: "DivisionByZero",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSwapCalculation",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientFeeTokenBalance",
		type: "error",
		inputs: []
	},
	{
		name: "CannotChangeWithinBlock",
		type: "error",
		inputs: []
	},
	{
		name: "ProtocolNonceNotSupported",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidNonceKey",
		type: "error",
		inputs: []
	},
	{
		name: "NonceOverflow",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceReplay",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceSetFull",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidExpiringNonceExpiry",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidReceipt",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidClaimAddress",
		type: "error",
		inputs: []
	},
	{
		name: "UnauthorizedClaimer",
		type: "error",
		inputs: []
	},
	{
		name: "AddressReserved",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidFormat",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignature",
		type: "error",
		inputs: []
	},
	{
		name: "PairDoesNotExist",
		type: "error",
		inputs: []
	},
	{
		name: "PairAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "OrderDoesNotExist",
		type: "error",
		inputs: []
	},
	{
		name: "IdenticalTokens",
		type: "error",
		inputs: []
	},
	{
		name: "TickOutOfBounds",
		type: "error",
		inputs: [{
			type: "int16",
			name: "tick"
		}]
	},
	{
		name: "InvalidTick",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidFlipTick",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientBalance",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientOutput",
		type: "error",
		inputs: []
	},
	{
		name: "MaxInputExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "BelowMinimumOrderSize",
		type: "error",
		inputs: [{
			type: "uint128",
			name: "amount"
		}]
	},
	{
		name: "InvalidBaseToken",
		type: "error",
		inputs: []
	},
	{
		name: "OrderNotStale",
		type: "error",
		inputs: []
	},
	{
		name: "IndexAlreadySet",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidMode",
		type: "error",
		inputs: []
	},
	{
		name: "OnlyDirectCall",
		type: "error",
		inputs: []
	},
	{
		name: "InsufficientBalance",
		type: "error",
		inputs: [
			{
				type: "uint256",
				name: "available"
			},
			{
				type: "uint256",
				name: "required"
			},
			{
				type: "address",
				name: "token"
			}
		]
	},
	{
		name: "InsufficientAllowance",
		type: "error",
		inputs: []
	},
	{
		name: "SupplyCapExceeded",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSupplyCap",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPayload",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyForbids",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidRecipient",
		type: "error",
		inputs: []
	},
	{
		name: "ContractPaused",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidCurrency",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidQuoteToken",
		type: "error",
		inputs: []
	},
	{
		name: "NoOptedInSupply",
		type: "error",
		inputs: []
	},
	{
		name: "ProtectedAddress",
		type: "error",
		inputs: []
	},
	{
		name: "Uninitialized",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidTransferPolicyId",
		type: "error",
		inputs: []
	},
	{
		name: "PermitExpired",
		type: "error",
		inputs: []
	},
	{
		name: "LogoURITooLong",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidLogoURI",
		type: "error",
		inputs: []
	},
	{
		name: "RootKeyRetired",
		type: "error",
		inputs: [{
			type: "address",
			name: "account"
		}]
	},
	{
		name: "ChannelAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "ChannelNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "NotPayer",
		type: "error",
		inputs: []
	},
	{
		name: "NotPayeeOrOperator",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPayee",
		type: "error",
		inputs: []
	},
	{
		name: "ZeroDeposit",
		type: "error",
		inputs: []
	},
	{
		name: "ExpiringNonceHashNotSet",
		type: "error",
		inputs: []
	},
	{
		name: "AmountExceedsDeposit",
		type: "error",
		inputs: []
	},
	{
		name: "AmountNotIncreasing",
		type: "error",
		inputs: []
	},
	{
		name: "CaptureAmountInvalid",
		type: "error",
		inputs: []
	},
	{
		name: "CloseNotReady",
		type: "error",
		inputs: []
	},
	{
		name: "DepositOverflow",
		type: "error",
		inputs: []
	},
	{
		name: "AddressNotReserved",
		type: "error",
		inputs: []
	},
	{
		name: "TokenAlreadyExists",
		type: "error",
		inputs: [{
			type: "address",
			name: "token"
		}]
	},
	{
		name: "PolicyNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "PolicyNotSimple",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "IncompatiblePolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "VirtualAddressNotAllowed",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidReceivePolicyType",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidRecoveryAuthority",
		type: "error",
		inputs: []
	},
	{
		name: "ValidatorAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "ValidatorNotFound",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidPublicKey",
		type: "error",
		inputs: []
	},
	{
		name: "NotHostPort",
		type: "error",
		inputs: [
			{
				type: "string",
				name: "field"
			},
			{
				type: "string",
				name: "input"
			},
			{
				type: "string",
				name: "backtrace"
			}
		]
	},
	{
		name: "NotIpPort",
		type: "error",
		inputs: [
			{
				type: "string",
				name: "field"
			},
			{
				type: "string",
				name: "input"
			},
			{
				type: "string",
				name: "backtrace"
			}
		]
	},
	{
		name: "AlreadyInitialized",
		type: "error",
		inputs: []
	},
	{
		name: "IngressAlreadyExists",
		type: "error",
		inputs: [{
			type: "string",
			name: "ingress"
		}]
	},
	{
		name: "EmptyV1ValidatorSet",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidMigrationIndex",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidOwner",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSignatureFormat",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidValidatorAddress",
		type: "error",
		inputs: []
	},
	{
		name: "MigrationNotComplete",
		type: "error",
		inputs: []
	},
	{
		name: "NotInitialized",
		type: "error",
		inputs: []
	},
	{
		name: "NotIp",
		type: "error",
		inputs: [{
			type: "string",
			name: "input"
		}, {
			type: "string",
			name: "backtrace"
		}]
	},
	{
		name: "NotIpPort",
		type: "error",
		inputs: [{
			type: "string",
			name: "input"
		}, {
			type: "string",
			name: "backtrace"
		}]
	},
	{
		name: "PublicKeyAlreadyExists",
		type: "error",
		inputs: []
	},
	{
		name: "AddressAlreadyHasValidator",
		type: "error",
		inputs: []
	},
	{
		name: "ValidatorAlreadyDeactivated",
		type: "error",
		inputs: []
	},
	{
		name: "TokenTransferPolicyNotSet",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidClosedLoopConfig",
		type: "error",
		inputs: []
	},
	{
		name: "NotOwner",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidAdmin",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidSequencerSet",
		type: "error",
		inputs: []
	},
	{
		name: "TokenMetadataTooLong",
		type: "error",
		inputs: []
	},
	{
		name: "DuplicateAllowedAccount",
		type: "error",
		inputs: []
	},
	{
		name: "DuplicateZoneGateway",
		type: "error",
		inputs: []
	},
	{
		name: "NotSequencer",
		type: "error",
		inputs: []
	},
	{
		name: "NotAdmin",
		type: "error",
		inputs: []
	},
	{
		name: "NotPauseAuthority",
		type: "error",
		inputs: []
	},
	{
		name: "CapabilityAbdicated",
		type: "error",
		inputs: [{
			type: "uint8",
			name: "capability"
		}]
	},
	{
		name: "AbdicationAlreadyScheduled",
		type: "error",
		inputs: [{
			type: "uint8",
			name: "capability"
		}]
	},
	{
		name: "PortalIsPaused",
		type: "error",
		inputs: []
	},
	{
		name: "NotPendingAdmin",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidProof",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidTempoBlockNumber",
		type: "error",
		inputs: []
	},
	{
		name: "NotFactory",
		type: "error",
		inputs: []
	},
	{
		name: "NotSelf",
		type: "error",
		inputs: []
	},
	{
		name: "MustDelegateCall",
		type: "error",
		inputs: []
	},
	{
		name: "CallbackRejected",
		type: "error",
		inputs: []
	},
	{
		name: "TransferFailed",
		type: "error",
		inputs: []
	},
	{
		name: "ReentrantWithdrawal",
		type: "error",
		inputs: []
	},
	{
		name: "EncryptionKeyExpired",
		type: "error",
		inputs: [
			{
				type: "uint256",
				name: "keyIndex"
			},
			{
				type: "uint64",
				name: "activationBlock"
			},
			{
				type: "uint64",
				name: "supersededAtBlock"
			}
		]
	},
	{
		name: "InvalidEncryptionKeyIndex",
		type: "error",
		inputs: [{
			type: "uint256",
			name: "keyIndex"
		}]
	},
	{
		name: "NoEncryptionKeySet",
		type: "error",
		inputs: []
	},
	{
		name: "NoEncryptionKeyAtBlock",
		type: "error",
		inputs: [{
			type: "uint64",
			name: "blockNumber"
		}]
	},
	{
		name: "InvalidEphemeralPubkey",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidCiphertextLength",
		type: "error",
		inputs: [{
			type: "uint256",
			name: "actual"
		}, {
			type: "uint256",
			name: "expected"
		}]
	},
	{
		name: "InvalidProofOfPossession",
		type: "error",
		inputs: []
	},
	{
		name: "DepositTooSmall",
		type: "error",
		inputs: []
	},
	{
		name: "TokenEnablementBlockCapacityExceeded",
		type: "error",
		inputs: [{
			type: "uint64",
			name: "maximum"
		}]
	},
	{
		name: "GasFeeRateTooHigh",
		type: "error",
		inputs: []
	},
	{
		name: "DepositsNotActive",
		type: "error",
		inputs: []
	},
	{
		name: "TokenAlreadyEnabled",
		type: "error",
		inputs: []
	},
	{
		name: "TokenEnablementCursorNotInitialized",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidDepositTransition",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidTokenEnablementTransition",
		type: "error",
		inputs: []
	},
	{
		name: "SequencerConfigurationUnchanged",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidQuorumCertificate",
		type: "error",
		inputs: []
	},
	{
		name: "CallbackDidNotReturnToZone",
		type: "error",
		inputs: []
	},
	{
		name: "InvalidBouncebackRecipient",
		type: "error",
		inputs: []
	},
	{
		name: "TokenNotEnabled",
		type: "error",
		inputs: []
	},
	{
		name: "DepositBlockCapacityExceeded",
		type: "error",
		inputs: [{
			type: "uint64",
			name: "maximum"
		}]
	},
	{
		name: "InvalidCallbackTarget",
		type: "error",
		inputs: []
	},
	{
		name: "AccountNotAllowed",
		type: "error",
		inputs: [{
			type: "address",
			name: "account"
		}]
	},
	{
		name: "InvalidLeader",
		type: "error",
		inputs: []
	},
	{
		name: "ActiveLeaderRemoved",
		type: "error",
		inputs: []
	},
	{
		name: "LeaderAlreadyUpdatedThisBlock",
		type: "error",
		inputs: []
	},
	{
		name: "StaleLeadershipEpoch",
		type: "error",
		inputs: [{
			type: "uint64",
			name: "expected"
		}, {
			type: "uint64",
			name: "actual"
		}]
	}
];
// node_modules/viem/_esm/tempo/accounts/Signature.js
function bi(e) {
	let t = V(e);
	if (t.type === "configurable" || t.type === "keychain") throw Error("Configurable account owners must use primitive signatures.");
	return t;
}
// node_modules/viem/_esm/tempo/Transaction.js
function xi(e) {
	let t = e.account;
	return t?.keyType && t.keyType !== "secp256k1" || t?.source === "accessKey" || t?.source === "configurable" || e.calls !== void 0 || e.feePayer !== void 0 || e.feePayerSignature !== void 0 || e.feeToken !== void 0 || e.keyAuthorization !== void 0 || e.accountSimulation !== void 0 || e.keyAuthorizationSimulation !== void 0 || e.nonceKey !== void 0 || e.owner !== void 0 || e.signature !== void 0 || e.signatures !== void 0 || e.validBefore !== void 0 || e.validAfter !== void 0 ? "tempo" : e.type ? e.type : he(e);
}
function Si(e) {
	try {
		return xi(e) === "tempo";
	} catch {
		return !1;
	}
}
function Ci(e) {
	let t = M(e, 0, 1);
	return t === "0x76" || t === "0x78" ? Ti(e) : Bt(e);
}
async function wi(e, t) {
	if (!Si(e)) {
		if (t && "type" in t && t.type !== "secp256k1") throw Error("Unsupported signature type. Expected `secp256k1` but got `" + t.type + "`.");
		if (t && "type" in t) {
			let { r: n, s: r, yParity: i } = t?.signature;
			return _t(e, {
				r: w(n, { size: 32 }),
				s: w(r, { size: 32 }),
				yParity: i
			});
		}
		return _t(e, t);
	}
	if (xi(e) === "tempo") return Ei(e, t);
	throw Error("Unsupported transaction type");
}
function Ti(e) {
	let { feePayerSignature: t, nonce: n, ...r } = Ir(e);
	return {
		...r,
		nonce: Number(n ?? 0n),
		feePayerSignature: t && {
			r: w(t.r, { size: 32 }),
			s: w(t.s, { size: 32 }),
			yParity: t.yParity
		}
	};
}
async function Ei(e, t) {
	let n = (() => {
		if (e.signature) return e.signature;
		if (t && "type" in t) return t;
		if (t) return V({
			r: BigInt(t.r),
			s: BigInt(t.s),
			yParity: Number(t.yParity)
		});
	})(), { chainId: r, feePayer: i, accountSimulation: a, keyAuthorizationSimulation: s, nonce: c, owner: l, ...u } = e, d = (() => {
		let t = e.feePayerSignature;
		if (t) return {
			r: BigInt(t.r),
			s: BigInt(t.s),
			yParity: Number(t.yParity)
		};
		if (t === null || i) return null;
	})(), f = e.feePayerSignature !== void 0 && e.feePayerSignature !== null, p = n !== void 0 || !!(a && e.signatures), m = i === !0 && (!p || !d) || typeof i == "object" && !p || !p && f, h = {
		...u,
		calls: u.calls?.length ? u.calls : [{
			to: u.to || (!u.data || u.data === "0x" ? "0x0000000000000000000000000000000000000000" : void 0),
			value: u.value,
			data: u.data
		}],
		chainId: Number(r),
		feePayerSignature: d,
		type: "tempo",
		...c ? { nonce: BigInt(c) } : {}
	}, g = { ...h };
	m && delete g.feeToken;
	let _ = (() => {
		if (n) return n;
		if (!a || !e.signatures) return;
		let t = e.signatures.map((e) => bi(e)), r = L(a.config), i = e.from;
		if (!i) throw Error("A configurable account sender is required for signing.");
		let { signer: o = i } = a, s = o.toLowerCase() !== i.toLowerCase(), c = V({
			account: o,
			config: r,
			signatures: Fn({
				account: o,
				config: r,
				payload: zr(Lr(g), s ? { from: i } : {}),
				signatures: t
			})
		});
		return s ? V({
			inner: c,
			type: "keychain",
			userAddress: i,
			version: "v2"
		}) : c;
	})();
	if (_ && typeof e.feePayer == "object") {
		let t = Lr(h, { signature: _ }), n = Vr(t, { sender: e.from ?? jn({
			payload: zr(t),
			root: !0,
			signature: _
		}) }), r = await e.feePayer.sign({ hash: n });
		return J(t, { feePayerSignature: o(r) });
	}
	return i === !0 || !_ && f ? _ && d ? J(g, { signature: _ }) : _ ? J(g, {
		format: "feePayer",
		sender: e.from,
		signature: _
	}) : J(g, { feePayerSignature: null }) : J(g, {
		feePayerSignature: void 0,
		signature: _
	});
}
// node_modules/viem/_esm/tempo/Account.js
function Di(t, r = {}) {
	let i = (() => {
		if (typeof t == "string") return;
		if ("upgrade" in t) return t.upgrade;
		let { address: e, ...n } = t;
		return n;
	})(), a = (() => {
		if (!i) return;
		let e = i.owners.map((e) => typeof e == "string" || "address" in e ? {
			owner: e,
			weight: 1
		} : e).map(({ owner: e, weight: t }) => ({
			owner: typeof e == "string" ? e : e.address,
			weight: t
		})), n = i.threshold ?? 1;
		return typeof t != "string" && "upgrade" in t ? _n(t.address, {
			owners: e,
			threshold: n
		}) : L({
			...i,
			owners: e,
			threshold: n
		});
	})();
	if (typeof t != "string" && !("upgrade" in t)) {
		if ((t.address === void 0 || t.address === "infer") && a.version !== 0n) throw Error("An initial account config must have version zero.");
		if (t.address !== void 0 && t.address !== "infer" && a.version === 0n) throw Error("A current account config must have a version.");
	}
	let o = n(typeof t == "string" ? t : t.address === void 0 || t.address === "infer" ? vn(a) : t.address), s = i ? i.owners.flatMap((e) => {
		let t = typeof e == "string" || "address" in e ? e : e.owner;
		return typeof t == "string" ? [] : [O(t)];
	}) : [];
	if (s.some((e) => e.source === "configurable" || Mi(e))) throw Error("Configurable account owners must use primitive signatures.");
	let c = a?.owners.flatMap(({ owner: e }) => {
		let t = s.find((t) => y(t.address, e));
		return t ? [t] : [];
	}) ?? [], l = {
		address: o,
		config: a,
		owners: c,
		publicKey: "0x",
		source: "configurable",
		type: "local",
		async sign({ hash: e }) {
			return U(await Ai(l, { payload: e }));
		},
		async signMessage({ message: e }) {
			return await l.sign({ hash: de(e) });
		},
		async signTransaction(e, t) {
			let { serializer: n = wi } = t ?? {}, r = e;
			if (r.owner) {
				let e = O(r.owner);
				if (e.type !== "local") throw Error("A local owner account is required to approve a configurable account transaction.");
				if (e.source !== "root") throw Error("A Tempo owner account is required to approve a configurable account transaction.");
				let { owner: n, ...i } = r;
				return await e.signTransaction(i, t);
			}
			if (c.length === 0) return await n(e);
			let i = {
				...r,
				signatures: void 0,
				...r.feePayerSignature === void 0 ? {} : { feePayerSignature: null }
			}, a = it(await n(i)), s = r.accountSimulation;
			if (r.from && !y(r.from, o)) throw Error("Configurable account does not match the transaction sender.");
			return await n(e, await Ai(l, {
				config: s?.config,
				payload: a,
				signatures: r.signatures?.map((e) => bi(e))
			}));
		},
		async signTypedData(t) {
			return await l.sign({ hash: e(t) });
		}
	};
	return r.access ? Oi(l, {
		...r,
		access: r.access
	}) : l;
}
function Oi(t, r) {
	let { access: i, keyAuthorization: a } = r, { address: o } = O(i), s = t.address;
	if (y(o, s)) throw Error("A configurable account cannot be its own access key.");
	if (a && (a.type !== "configurable" || !y(a.address, s))) throw Error("Key authorization does not authorize this access key.");
	let c = r.keyAuthorizationManager ?? (a ? Fi(a) : void 0);
	async function l(e) {
		let { hash: n, raw: r } = e;
		return r ? await t.sign({ hash: n }) : U(V({
			inner: await Ai(t, { payload: it(T("0x04", n, o)) }),
			type: "keychain",
			userAddress: o,
			version: "v2"
		}));
	}
	return {
		accessKeyAddress: s,
		address: n(o),
		delegate: t,
		keyAuthorizationManager: c,
		keyType: "configurable",
		publicKey: "0x",
		sign: l,
		async signAuthorization() {
			throw Error("A configurable access key cannot sign authorizations.");
		},
		async signMessage({ message: e }) {
			return await l({ hash: de(e) });
		},
		async signTransaction(e, n) {
			let { serializer: r = wi } = n ?? {}, i = e;
			if (i.owner) {
				let e = O(i.owner);
				if (e.type !== "local") throw Error("A local owner account is required to approve a configurable account transaction.");
				if (e.source !== "root") throw Error("A Tempo owner account is required to approve a configurable account transaction.");
				let { owner: t, ...r } = i;
				return await e.signTransaction(r, n);
			}
			if (i.from && !y(i.from, o)) throw Error("Access key account does not match the transaction sender.");
			if (t.owners.length === 0) return await r(e);
			let a = {
				...i,
				signatures: void 0,
				...i.feePayerSignature === void 0 ? {} : { feePayerSignature: null }
			}, s = it(await r(a));
			return await r(e, V({
				inner: await Ai(t, {
					config: i.accountSimulation?.config,
					payload: it(T("0x04", s, o)),
					signatures: i.signatures?.map((e) => bi(e))
				}),
				type: "keychain",
				userAddress: o,
				version: "v2"
			}));
		},
		async signTypedData(t) {
			return await l({ hash: e(t) });
		},
		async signVoucher(e) {
			return await l({
				hash: ji(e),
				raw: !0
			});
		},
		source: "accessKey",
		type: "local"
	};
}
function ki(e) {
	return e.source === "configurable";
}
async function Ai(e, t) {
	let { config: n, payload: r, signatures: i = [] } = t, a = n ?? e.config;
	if (!a) throw Error("A current account config is required for local signing.");
	let o = yn({
		account: e.address,
		config: a,
		payload: r
	}), s = [...i], c = /* @__PURE__ */ new Set(), l = 0;
	for (let e of i) {
		let t = jn({
			payload: o,
			signature: e
		}).toLowerCase(), n = a.owners.find((e) => y(e.owner, t));
		n && !c.has(t) && (c.add(t), l += Number(n.weight));
	}
	let u = [...a.owners].sort((e, t) => Number(t.weight) - Number(e.weight) || e.owner.toLowerCase().localeCompare(t.owner.toLowerCase()));
	for (let t of u) {
		if (l >= Number(a.threshold)) break;
		let n = t.owner.toLowerCase();
		if (c.has(n)) continue;
		let r = e.owners.find((e) => y(e.address, t.owner));
		if (r) {
			if (!r.sign) throw Error("Configurable account owner account cannot sign.");
			if (s.push(bi(await r.sign({ hash: o }))), c.add(n), l += Number(t.weight), l >= Number(a.threshold)) break;
		}
	}
	if (l < Number(a.threshold)) throw Error("Local owners do not meet the threshold.");
	return V({
		account: e.address,
		config: a,
		signatures: Fn({
			account: e.address,
			config: a,
			payload: r,
			signatures: s
		})
	});
}
function ji(e) {
	let { chainId: t, channel: n, cumulativeAmount: r } = e;
	return ni({
		chainId: t,
		channelId: typeof n == "string" ? n : ei(n, { chainId: t }),
		cumulativeAmount: r
	});
}
function Mi(e) {
	return e.source === "accessKey" && "accessKeyAddress" in e;
}
function Ni(e, t) {
	let { chainId: n, expiry: r, key: i, limits: a, scopes: o, witness: s } = t, { accessKeyAddress: c, keyType: l } = Ii(i);
	if (Mi(e)) throw Error("An access key cannot sign key authorizations.");
	return Gn({
		address: c,
		chainId: n,
		expiry: r,
		limits: a,
		scopes: o,
		type: l,
		witness: s,
		...ki(e) ? { account: e.address } : {}
	});
}
async function Pi(e, t) {
	let { chainId: n, expiry: r, key: i, limits: a, configurable: o, scopes: s, signatures: c, witness: l } = t, { accessKeyAddress: u, keyType: d } = Ii(i), f = ki(e), p = f ? { account: e.address } : {}, m = Ni(e, t);
	return Hn({
		address: u,
		chainId: n,
		expiry: r,
		limits: a,
		scopes: s,
		signature: V(await (async () => {
			if (f) {
				if (!o) throw Error("Configurable account state is required to sign a key authorization.");
				return U(await Ai(e, {
					config: o.config,
					payload: m,
					signatures: c?.map((e) => bi(e))
				}));
			}
			return e.sign({ hash: m });
		})()),
		type: d,
		...l ? { witness: l } : {},
		...p
	});
}
function Fi(e) {
	let t = e, n = (t) => y(t.accessKey, e.address) && BigInt(t.chainId) === BigInt(e.chainId);
	return {
		get: (e) => n(e) ? t : void 0,
		remove(e) {
			n(e) && (t = void 0);
		},
		set(e, r) {
			n(e) && (t = r);
		}
	};
}
function Ii(e) {
	return "accessKeyAddress" in e ? {
		accessKeyAddress: e.accessKeyAddress,
		keyType: e.keyType
	} : "publicKey" in e && e.publicKey ? {
		accessKeyAddress: l(ue(e.publicKey)),
		keyType: e.type
	} : {
		accessKeyAddress: e.address,
		keyType: e.type
	};
}
oi(0), oi(0, 42431);
var X = "0xaAAAaaAA00000000000000000000000000000000", Li = "0xAACC000000000000000000000000000000000000", Ri = "0xfeec000000000000000000000000000000000000", zi = "0x4e4F4E4345000000000000000000000000000000", Bi = "0x20c0000000000000000000000000000000000000", Vi = "0x5165300000000000000000000000000000000000", Hi = "0xdec0000000000000000000000000000000000000", Ui = "0x4d50500000000000000000000000000000000000", Wi = "0x20fc000000000000000000000000000000000000", Gi = "0x403c000000000000000000000000000000000000", Ki = class extends rt {
	constructor({ cause: e, error: t, hints: n }, { details: r, docsPath: i, name: a = "TempoExecutionError", shortMessage: o = t.message } = {}) {
		let s = e.metaMessages?.findIndex((e) => /^(Contract Call|Request Arguments):/.test(e));
		super(o, {
			cause: e,
			docsPath: i,
			metaMessages: [
				...r ? [be(r), " "] : [],
				...n.length ? [
					"How to fix:",
					...n.map((e) => `- ${e}`),
					" "
				] : [],
				...s !== void 0 && s >= 0 ? e.metaMessages.slice(s) : []
			],
			name: a
		}), Object.defineProperty(this, "abiItem", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "args", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "data", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "errorName", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "hints", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.abiItem = t.abiItem, this.args = t.args, this.data = t.data, this.errorName = t.errorName, this.hints = n;
	}
}, qi = [
	"genesis",
	"t0",
	"t1",
	"t1a",
	"t1b",
	"t1c",
	"t2",
	"t3",
	"t4",
	"t5",
	"t6",
	"t7",
	"t8",
	"t9",
	"t10",
	"t11",
	"t12",
	"t13",
	"t14"
];
function Ji(e, t) {
	let n = qi.indexOf(e);
	return n !== -1 && n < qi.indexOf(t);
}
// node_modules/viem/_esm/tempo/internal/errors.js
function Z(e, t = {}) {
	return (async (n, r) => {
		try {
			return await e(n, r);
		} catch (e) {
			let { toExecutionError: i } = await import("./resolveError-C4czsJLH.js");
			throw await i(e, {
				...t,
				client: n,
				parameters: r
			});
		}
	});
}
function Yi(e) {
	let t = e.parameters.feeToken ?? e.client.chain?.feeToken;
	return t == null ? void 0 : jr(t);
}
function Xi(e, t) {
	if (e !== void 0) return t === void 0 ? e.toString() : `${i(e, t)} (${e})`;
}
function Q(e) {
	if (!e) return;
	let t = Number(e) * 1e3;
	return Math.abs(t) <= 864e13 ? new Date(t).toISOString() : e.toString();
}
// node_modules/viem/_esm/tempo/internal/utils.js
function Zi(e, t) {
	let { decimals: n, token: r } = t;
	if (e && typeof r == "string") {
		let t = Qi(e, r);
		if (t) return {
			address: t.address,
			decimals: n ?? t.decimals
		};
	}
	let i = jr(r);
	return {
		address: i,
		decimals: n ?? (e ? ea(e, i) : void 0)
	};
}
function Qi(e, t) {
	let n = e.tokens, r = e.chain?.id;
	if (!n || r === void 0) return;
	let i = t.toLowerCase();
	for (let e of n) if (e.symbol?.toLowerCase() === i) return $i(e, r);
}
function $i(e, t) {
	let n = e.addresses[t];
	if (n) return {
		address: n,
		currency: e.currency,
		decimals: e.decimals,
		name: e.name,
		popular: e.popular,
		symbol: e.symbol
	};
}
function ea(e, t) {
	let n = e.tokens, r = e.chain?.id;
	if (n && r !== void 0) for (let e of n) {
		let n = $i(e, r);
		if (n && Se(n.address, t)) return n.decimals;
	}
}
async function ta(e, t) {
	let { address: n, decimals: r } = Zi(e, t);
	return r === void 0 ? {
		address: n,
		decimals: await oe(e, {
			abi: _i,
			address: n,
			functionName: "decimals"
		})
	} : {
		address: n,
		decimals: r
	};
}
function na(e) {
	let { account: t, chain: n, feePayer: r, feeToken: i, gas: a, keyAuthorization: o, maxFeePerGas: s, maxPriorityFeePerGas: c, nonce: l, nonceKey: u, owner: d, validAfter: f, validBefore: p } = e;
	return {
		account: t,
		chain: n,
		feePayer: r,
		feeToken: i,
		gas: a,
		keyAuthorization: o,
		maxFeePerGas: s,
		maxPriorityFeePerGas: c,
		nonce: l,
		nonceKey: u,
		owner: d,
		validAfter: f,
		validBefore: p
	};
}
function ra(e) {
	return e.length === 2 ? e : [void 0, e[0]];
}
function $(e) {
	return {
		...e,
		abi: [...e.abi, ...yi],
		data: Ae(e),
		to: e.address
	};
}
var ia = "0x20c000000000000000000000";
function aa(e) {
	return !!e?.toLowerCase().startsWith(ia);
}
// node_modules/viem/_esm/tempo/actions/accessKey.js
var oa = {
	0: "secp256k1",
	1: "p256",
	2: "webAuthn",
	3: "configurable"
}, sa = {
	true: "limited",
	false: "unlimited"
};
async function ca(e, t) {
	return ca.inner(Ke, e, t);
}
(function(e) {
	e.inner = async function(e, t, n) {
		let { accessKey: r, chainId: i = t.chain?.id, expiry: a, limits: o, scopes: s, witness: c, ...l } = n, u = l.account ?? t.account;
		if (!u) throw Error("account is required.");
		if (!i) throw Error("chainId is required.");
		let d = await ha(t, {
			account: u,
			accessKey: r,
			chainId: i,
			expiry: a,
			limits: o,
			scopes: s,
			witness: c
		});
		return await Z(e, { hints: { KeyAlreadyExists: ["This access key is already authorized. Update its spending limits instead."] } })(t, {
			...l,
			keyAuthorization: d
		});
	}, e.extractEvent = function(e) {
		let [t] = ne({
			abi: Y,
			logs: e,
			eventName: "KeyAuthorized",
			strict: !0
		});
		if (!t) throw Error("`KeyAuthorized` event not found.");
		return t;
	};
})(ca ||= {});
async function la(e, t) {
	return la.inner(Ye, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { witness: i, ...a } = r, o = e.call({ witness: i });
		return await Z(t)(n, {
			...a,
			...o
		});
	};
	function t(e) {
		let { witness: t } = e;
		return $({
			address: X,
			abi: Y,
			functionName: "burnKeyAuthorizationWitness",
			args: [t]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = ne({
			abi: Y,
			logs: e,
			eventName: "KeyAuthorizationWitnessBurned",
			strict: !0
		});
		if (!t) throw Error("`KeyAuthorizationWitnessBurned` event not found.");
		return t;
	};
})(la ||= {});
async function ua(e, t) {
	let { account: n = e.account, accessKey: r, ...i } = t;
	if (!n) throw Error("account is required.");
	let a = O(n), o = await Z(oe)(e, {
		...i,
		account: null,
		...ua.call({
			account: a.address,
			accessKey: r
		})
	});
	return {
		address: o.keyId,
		keyType: oa[o.signatureType] ?? "secp256k1",
		expiry: o.expiry,
		spendPolicy: sa[`${o.enforceLimits}`],
		isRevoked: o.isRevoked
	};
}
(function(e) {
	function t(e) {
		let { account: t, accessKey: n } = e;
		return $({
			address: X,
			abi: Y,
			functionName: "getKey",
			args: [t, va(n)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(ua ||= {});
async function da(e, t) {
	let { account: n = e.account, accessKey: r, token: i, ...a } = t;
	if (!n) throw Error("account is required.");
	let o = O(n), s = e.chain?.hardfork;
	if (s && Ji(s, "t3")) return {
		remaining: await Z(oe)(e, {
			...a,
			...da.call({
				account: o.address,
				accessKey: r,
				token: i
			})
		}),
		periodEnd: void 0
	};
	let [c, l] = await Z(oe)(e, {
		...a,
		...da.callWithPeriod({
			account: o.address,
			accessKey: r,
			token: i
		})
	});
	return {
		remaining: c,
		periodEnd: l
	};
}
(function(e) {
	function t(e) {
		let { account: t, accessKey: n, token: r } = e;
		return $({
			address: X,
			abi: Y,
			functionName: "getRemainingLimit",
			args: [
				t,
				va(n),
				r
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.callWithPeriod = function(e) {
		let { account: t, accessKey: n, token: r } = e;
		return $({
			address: X,
			abi: Y,
			functionName: "getRemainingLimitWithPeriod",
			args: [
				t,
				va(n),
				r
			]
		});
	};
})(da ||= {});
async function fa(e, t) {
	let { account: n = e.account, witness: r, ...i } = t;
	if (!n) throw Error("account is required.");
	let a = O(n);
	return Z(oe)(e, {
		...i,
		account: null,
		...fa.call({
			account: a.address,
			witness: r
		})
	});
}
(function(e) {
	function t(e) {
		let { account: t, witness: n } = e;
		return $({
			address: X,
			abi: Y,
			functionName: "isKeyAuthorizationWitnessBurned",
			args: [t, n]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(fa ||= {});
async function pa(e, t) {
	return pa.inner(Ye, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { accessKey: i, ...a } = r, o = e.call({ accessKey: i });
		return await Z(t)(n, {
			...a,
			...o
		});
	};
	function t(e) {
		let { accessKey: t } = e;
		return $({
			address: X,
			abi: Y,
			functionName: "revokeKey",
			args: [va(t)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = ne({
			abi: Y,
			logs: e,
			eventName: "KeyRevoked",
			strict: !0
		});
		if (!t) throw Error("`KeyRevoked` event not found.");
		return t;
	};
})(pa ||= {});
async function ma(e, t) {
	let { chainId: n = e.chain?.id } = t, r = t.account ?? e.account;
	if (!r) throw Error("account is required.");
	if (!n) throw Error("chainId is required.");
	let i = O(r), a = await (async () => {
		if ("configurable" in t) return t.configurable;
		if (i.source !== "configurable") return;
		let e = i;
		if (!e.config) throw Error("An account config is required to prepare a key authorization.");
		return { config: e.config };
	})(), o = Ni(i, {
		...t,
		chainId: BigInt(n),
		key: t.accessKey
	}), s = i.source === "configurable" && a ? yn({
		account: i.address,
		config: a.config,
		payload: o
	}) : o;
	return {
		...t,
		account: i,
		chainId: n,
		configurable: a,
		signPayload: s
	};
}
async function ha(e, t) {
	let { accessKey: n, account: r, chainId: i, configurable: a, signPayload: o, ...s } = "signPayload" in t ? t : await ma(e, t);
	return Pi(r, {
		chainId: BigInt(i),
		key: n,
		configurable: a,
		...s
	});
}
async function ga(e, t) {
	return ga.inner(Ye, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { accessKey: i, token: a, limit: o, ...s } = r, c = e.call({
			accessKey: i,
			token: a,
			limit: o
		});
		return await Z(t)(n, {
			...s,
			...c
		});
	};
	function t(e) {
		let { accessKey: t, token: n, limit: r } = e;
		return $({
			address: X,
			abi: Y,
			functionName: "updateSpendingLimit",
			args: [
				va(t),
				n,
				r
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = ne({
			abi: Y,
			logs: e,
			eventName: "SpendingLimitUpdated",
			strict: !0
		});
		if (!t) throw Error("`SpendingLimitUpdated` event not found.");
		return t;
	};
})(ga ||= {});
async function _a(e, t) {
	let { account: n, admin: r, hash: i, signature: a, ...o } = t;
	return Z(oe)(e, {
		...o,
		..._a.call({
			account: n,
			admin: r,
			hash: i,
			signature: a
		})
	});
}
(function(e) {
	function t(e) {
		let { account: t, admin: n = !0, hash: r, signature: i } = e;
		return $({
			address: Vi,
			abi: di,
			functionName: n ? "verifyKeychainAdmin" : "verifyKeychain",
			args: [
				t,
				r,
				i
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(_a ||= {});
function va(e) {
	return typeof e == "string" ? e : e.accessKeyAddress;
}
var ya = class extends Ki {
	constructor(e, t = {}) {
		let { account: n, accessKey: r } = e;
		super(e, {
			shortMessage: `Access key "${r}" failed: ${e.error.message}`,
			...t,
			details: {
				account: n,
				"access key": r,
				...t.details
			},
			docsPath: "/tempo/guides/access-keys/manage",
			name: t.name ?? "AccessKeyError"
		}), Object.defineProperty(this, "account", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "accessKey", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.account = n, this.accessKey = r;
	}
}, ba = class extends ya {
	constructor(e) {
		let { amount: t, decimals: n, fee: r, periodEnd: i, remaining: a, token: o } = e;
		super(e, {
			details: {
				token: o,
				amount: Xi(t, n),
				remaining: Xi(a, n),
				"exceeded by": t !== void 0 && a !== void 0 ? Xi(t - a, n) : void 0,
				"resets at": Q(i)
			},
			name: "AccessKeySpendingLimitExceededError",
			shortMessage: `Access key "${e.accessKey}" exceeded its spending limit${o ? ` for token "${o}"` : ""}${r ? " while paying fees" : ""}.`
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "decimals", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "fee", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "periodEnd", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "remaining", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amount = t, this.decimals = n, this.fee = r, this.periodEnd = i, this.remaining = a, this.token = o;
	}
}, xa = class extends ya {
	constructor(e) {
		super(e, {
			details: { "expired at": Q(e.expiry) },
			name: "AccessKeyExpiredError",
			shortMessage: `Access key "${e.accessKey}" has expired.`
		}), Object.defineProperty(this, "expiry", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.expiry = e.expiry;
	}
}, Sa = class extends ya {
	constructor(e) {
		let { selector: t, target: n } = e;
		super(e, {
			details: {
				target: n,
				selector: t
			},
			name: "AccessKeyCallNotAllowedError",
			shortMessage: `Access key "${e.accessKey}" is not allowed to make this call.`
		}), Object.defineProperty(this, "selector", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "target", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.selector = t, this.target = n;
	}
}, Ca = class extends ya {
	constructor(e) {
		let { expiry: t, limited: n } = e;
		super(e, {
			details: {
				expires: Q(t),
				"spending limits": n === void 0 ? void 0 : n ? "enforced" : "none"
			},
			name: "AccessKeyAlreadyExistsError",
			shortMessage: `Access key "${e.accessKey}" is already authorized on account "${e.account}".`
		}), Object.defineProperty(this, "expiry", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "limited", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.expiry = t, this.limited = n;
	}
}, wa = class extends ya {
	constructor(e) {
		let [t, n] = (e.error.args ?? []).map((e) => oa[Number(e)]);
		super(e, {
			details: {
				expected: t,
				actual: n
			},
			name: "AccessKeySignatureTypeMismatchError",
			shortMessage: `Access key "${e.accessKey}" signed with a ${n ?? "different"} key, but was authorized as a ${t ?? "different"} key.`
		}), Object.defineProperty(this, "expected", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "actual", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.expected = t, this.actual = n;
	}
}, Ta = class extends ya {
	constructor(e) {
		let { expiry: t, minimum: n } = e;
		super(e, {
			details: {
				expiry: Q(t),
				minimum: Q(n)
			},
			name: "AccessKeyExpiryInPastError",
			shortMessage: `Access key "${e.accessKey}" expiry must be later${n ? ` than ${Q(n)}` : ""}.`
		}), Object.defineProperty(this, "expiry", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "minimum", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.expiry = t, this.minimum = n;
	}
}, Ea = {
	address: X,
	abi: Y
};
function Da(e) {
	let { call: t, parameters: n, signer: r } = e;
	if (!r?.accessKey || t && Se(t.address, "0xaAAAaaAA00000000000000000000000000000000")) return;
	let i = n.keyAuthorization?.address;
	if (!i || Se(i, r.accessKey)) return {
		...e.base,
		account: r.address,
		accessKey: r.accessKey
	};
}
function Oa(e) {
	let { feePayer: t } = e.parameters;
	if (typeof t != "object") return;
	let n = O(t);
	if (n.source === "accessKey" && "accessKeyAddress" in n) return {
		...e.base,
		account: n.address,
		accessKey: n.accessKeyAddress
	};
}
function ka(e) {
	let { call: t, parameters: n, signer: r } = e, i = n.keyAuthorization?.address ?? t?.arg("keyId");
	if (r && i) return {
		...e.base,
		account: r.address,
		accessKey: i
	};
}
var Aa = {
	...Object.fromEntries(Y.flatMap((e) => e.type === "error" ? [[Le(e), (e) => {
		let t = Da(e);
		return t && new ya(t);
	}]] : [])),
	"CallNotAllowed()": (e) => {
		let t = Da(e);
		if (t) return new Sa({
			...t,
			selector: e.parameters.data?.slice(0, 10),
			target: e.call?.address ?? e.parameters.to
		});
	},
	"ExpiryInPast()": (e) => {
		let t = ka(e);
		if (!t) return;
		let [, n, r] = /expiry (\d+) <= min allowed (\d+)/.exec(e.details) ?? [], i = e.parameters.keyAuthorization?.expiry ?? e.call?.arg("expiry") ?? e.call?.arg("config")?.expiry;
		return new Ta({
			...t,
			expiry: n ? BigInt(n) : i == null ? void 0 : BigInt(i),
			minimum: r ? BigInt(r) : void 0
		});
	},
	"KeyAlreadyExists()": async (e) => {
		let t = ka(e);
		if (!t) return;
		let [n] = await e.read([{
			...Ea,
			functionName: "getKey",
			args: [t.account, t.accessKey]
		}]);
		return new Ca({
			...t,
			expiry: n?.result?.expiry,
			limited: n?.result?.enforceLimits
		});
	},
	"KeyExpired()": async (e) => {
		let t = Da(e);
		if (!t) return;
		let [n] = await e.read([{
			...Ea,
			functionName: "getKey",
			args: [t.account, t.accessKey]
		}]);
		return new xa({
			...t,
			expiry: n?.result?.expiry
		});
	},
	"SignatureTypeMismatch(uint8,uint8)": (e) => {
		let t = Da(e) ?? ka(e);
		return t && new wa(t);
	},
	"SpendingLimitExceeded()": async (e) => {
		let t = e.validation, n = t && e.parameters.feePayer ? Oa(e) : Da(e);
		if (!n) return;
		let r = t ? Yi(e) : aa(e.call?.address) ? e.call.address : void 0;
		if (!r) return new ba({
			...n,
			fee: t,
			hints: t ? [...n.hints, "Pay fees with another token."] : n.hints
		});
		let i = [
			n.account,
			n.accessKey,
			r
		], [a, o, s] = await e.read([
			{
				...Ea,
				functionName: "getRemainingLimitWithPeriod",
				args: i
			},
			{
				...Ea,
				functionName: "getRemainingLimit",
				args: i
			},
			{
				address: r,
				abi: _i,
				functionName: "decimals"
			}
		]);
		return new ba({
			...n,
			amount: t ? void 0 : e.call?.arg("amount"),
			decimals: s?.result,
			fee: t,
			periodEnd: a?.result?.[1] || void 0,
			remaining: a?.result?.[0] ?? o?.result,
			token: r
		});
	}
};
export { Un as $, mi as A, ei as B, Gi as C, wi as D, Si as E, _i as F, Lr as G, Ir as H, hi as I, Ar as J, zr as K, gi as L, ui as M, di as N, li as O, fi as P, Kn as Q, vi as R, Wi as S, Ci as T, Rr as U, $r as V, Mr as W, Sr as X, jr as Y, Er as Z, zi as _, aa as a, B as at, Hi as b, Zi as c, U as ct, Q as d, hn as dt, Gn as et, Yi as f, yn as ft, Ri as g, jt as gt, Li as h, un as ht, $ as i, z as it, pi as j, yi as k, ta as l, Ln as lt, Ki as m, xn as mt, ua as n, Yn as nt, na as o, jn as ot, Z as p, bn as pt, J as q, _a as r, q as rt, ra as s, Pn as st, Aa as t, Jn as tt, Xi as u, L as ut, Bi as v, Di as w, Ui as x, Vi as y, Zr as z };
