import { B as e, F as t, G as n, H as r, I as i, J as a, Jt as o, K as s, Mn as c, Q as l, Y as u, _ as d, c as f, kt as p, pt as m, q as h, s as g, z as _ } from "./call-CzYIhsR4.js";
import { D as v, G as ee, N as y, O as te, Q as b, T as ne, U as re, W as ie, Xt as ae, at as x, ct as oe, f as S, ot as se, st as ce, w as le, z as C } from "./AbiItem-DqXzfrn1.js";
import { P as ue, a as de } from "./getAddress-CHQ-dWP5.js";
import { $ as fe, D as pe, E as me, G as he, H as ge, K as _e, N as ve, O as w, Q as ye, T as be, U as xe, W as Se, X as Ce, Y as we, Z as Te, at as T, ct as E, dt as Ee, et as D, ft as O, gt as De, h as k, ht as Oe, i as A, it as ke, lt as Ae, mt as je, n as j, nt as Me, ot as M, p as N, pt as Ne, q as Pe, r as Fe, rt as Ie, st as Le, tt as P, ut as F, w as Re, y as ze } from "./accessKey-DSfvu_f4.js";
import { a as Be, i as Ve, l as He, n as Ue, o as We, r as Ge, s as Ke, t as qe, u as Je } from "./verifyHash-C8vbNM8h.js";
import { t as Ye } from "./writeContract-uLeQtx-j.js";
// node_modules/viem/node_modules/ox/_esm/core/internal/quantity.js
function I(t, n) {
	return typeof t == "string" ? t : e(t, n);
}
// node_modules/viem/node_modules/ox/_esm/tempo/AccountOperation.js
function Xe(e) {
	let { account: t, config: n } = e, r = e.type === "transaction" ? _e(ge(e.transaction), { from: e.userAddress }) : D(ye(e.keyAuthorization));
	return O({
		account: t,
		config: n,
		payload: r
	});
}
function Ze(e) {
	try {
		let t = F(e.config);
		if (typeof t.threshold != "number" || t.owners.some((e) => typeof e.weight != "number")) throw new R({ reason: "config threshold and owner weights must be numbers" });
		let n = {
			...e,
			config: t
		};
		if ($e(n, t), n.type === "transaction") et(n);
		else if (n.type === "keyAuthorization") tt(n, t);
		else throw new R({ reason: "unknown operation type" });
		return n;
	} catch (e) {
		throw e instanceof R ? e : new R({ cause: e });
	}
}
function Qe(t) {
	try {
		let n = t.config?.version;
		if (typeof n != "string" || !l(n)) throw new R({ reason: "config.version must be a hexadecimal quantity" });
		let r = a(n);
		if (e(r) !== n) throw new R({ reason: "config.version must use canonical quantity encoding" });
		return Ze({
			...t,
			config: Ee(t.config)
		});
	} catch (e) {
		throw e instanceof R ? e : new R({ cause: e });
	}
}
function $e(e, t) {
	if (!ie(e.account)) throw new R({ reason: "account is invalid" });
	if (a(e.account) === 0n) throw new R({ reason: "account cannot be zero" });
	if (!b(e.hash)) throw new R({ reason: "hash is invalid" });
	if (L(e.createdAt, "createdAt"), L(e.updatedAt, "updatedAt"), e.updatedAt < e.createdAt) throw new R({ reason: "updatedAt cannot precede createdAt" });
	if (L(e.signatureCount, "signatureCount"), L(e.threshold, "threshold"), L(e.weight, "weight"), e.threshold !== Number(t.threshold)) throw new R({ reason: "threshold must equal config.threshold" });
	if (e.weight > 255) throw new R({ reason: "weight exceeds u8 max" });
	if (e.signatureCount > 8) throw new R({ reason: "too many selected signatures" });
	if (!Array.isArray(e.approvals)) throw new R({ reason: "approvals must be an array" });
	if (e.approvals.length > t.owners.length) throw new R({ reason: "too many retained approvals" });
	if (e.signatureCount > e.approvals.length) throw new R({ reason: "signatureCount exceeds retained approvals" });
	if (e.signatureCount === 0 != (e.weight === 0)) throw new R({ reason: "signatureCount and weight must both be zero or nonzero" });
	let n = new Map(t.owners.map((e) => [e.owner.toLowerCase(), Number(e.weight)])), r = [], i = /* @__PURE__ */ new Set();
	for (let a of e.approvals) {
		if (typeof a != "string" || !l(a, { strict: !0 })) throw new R({ reason: "approval is invalid" });
		let o = nt(e.account, a, t), s = M({
			payload: e.hash,
			signature: o
		}).toLowerCase(), c = n.get(s);
		if (c === void 0) throw new R({ reason: "approval is from a non-owner" });
		if (i.has(s)) throw new R({ reason: e.type === "keyAuthorization" ? "key authorization contains duplicate owner approvals" : "duplicate owner approval" });
		i.add(s), r.push(c);
	}
	if (!it(r, e.signatureCount, e.weight)) throw new R({ reason: "weight is not reachable by signatureCount retained owner approvals" });
}
function et(e) {
	if ("keyAuthorization" in e && e.keyAuthorization !== void 0) throw new R({ reason: "transaction operations cannot contain keyAuthorization" });
	let t = e.expiresAt, n = e.submissionId, r = e.transactionHash;
	if (e.status === "pending") {
		if (t !== void 0 || n !== void 0 || r !== void 0) throw new R({ reason: "pending transactions cannot contain submission fields" });
	} else if (e.status === "submitting") {
		if (L(t, "expiresAt"), !b(n ?? "")) throw new R({ reason: "submissionId is invalid" });
		if (n.toLowerCase() === e.hash.toLowerCase()) throw new R({ reason: "submissionId must differ from the operation hash" });
		if (r !== void 0) throw new R({ reason: "submitting transactions cannot contain transactionHash" });
	} else if (e.status === "success") {
		if (!b(r ?? "")) throw new R({ reason: "transactionHash is invalid" });
		if (t !== void 0 || n !== void 0) throw new R({ reason: "successful transactions cannot contain submission fields" });
	} else throw new R({ reason: "invalid transaction status" });
	if (e.status !== "pending" && (e.weight < e.threshold || e.signatureCount === 0)) throw new R({ reason: "submitted transactions must have quorum" });
	if (typeof e.transaction != "string") throw new R({ reason: "transaction is invalid" });
	let i = ge(e.transaction);
	if (i.signature) throw new R({ reason: "transaction must not contain an outer sender signature" });
	let { userAddress: o } = e;
	if (o !== void 0) {
		if (!ie(o) || a(o) === 0n) throw new R({ reason: "userAddress is invalid" });
		if (o.toLowerCase() === e.account.toLowerCase()) throw new R({ reason: "a configurable account cannot be its own access key" });
	}
	let s = o ?? e.account;
	if (i.from && i.from.toLowerCase() !== s.toLowerCase()) throw new R({ reason: "transaction sender does not match the operation account" });
	at(e, _e(i, { from: o }));
	let c = e.transaction.startsWith(Se);
	if (Pe(i, c ? i.from ? {
		format: "feePayer",
		sender: i.from
	} : { format: "feePayer" } : {}).toLowerCase() !== e.transaction.toLowerCase()) throw new R({ reason: "transaction is not canonically serialized" });
}
function tt(e, t) {
	let n = e;
	if (n.expiresAt !== void 0 || n.submissionId !== void 0 || n.transaction !== void 0 || n.transactionHash !== void 0 || n.userAddress !== void 0) throw new R({ reason: "key authorization operations cannot contain transaction fields" });
	if (e.status !== "pending" && e.status !== "success") throw new R({ reason: "invalid key authorization status" });
	if (e.status === "success" && (e.weight < e.threshold || e.signatureCount === 0)) throw new R({ reason: "successful key authorizations must have quorum" });
	if (e.status === "pending" && e.weight >= e.threshold) throw new R({ reason: "pending key authorizations cannot have quorum" });
	if (typeof e.keyAuthorization != "string") throw new R({ reason: "keyAuthorization is invalid" });
	let r = ye(e.keyAuthorization);
	if (!r.account || r.account.toLowerCase() !== e.account.toLowerCase()) throw new R({ reason: "key authorization account does not match the operation account" });
	let i = r.signature;
	if (e.status === "pending" && i) throw new R({ reason: "pending key authorizations must be unsigned" });
	if (e.status === "success") {
		if (i?.type !== "configurable") throw new R({ reason: "successful key authorizations require a configurable account signature" });
		if (i.account.toLowerCase() !== e.account.toLowerCase()) throw new R({ reason: "key authorization signature account does not match" });
		if (i.signatures.length !== e.signatureCount) throw new R({ reason: "key authorization signatureCount does not match its signature" });
		if (rt(e, i.signatures, r), !ot(i.config, t)) throw new R({ reason: "key authorization config does not match" });
	}
	if (at(e, D(r)), P(r).toLowerCase() !== e.keyAuthorization.toLowerCase()) throw new R({ reason: "keyAuthorization is not canonically serialized" });
}
function nt(e, t, n) {
	let r = T(t);
	if (r.type === "keychain" || r.type === "configurable") throw new R({ reason: "only primitive owner approvals are allowed" });
	if (ke({
		account: e,
		config: n,
		signatures: [r],
		type: "configurable"
	}), E(r).toLowerCase() !== t.toLowerCase()) throw new R({ reason: "approval is not canonical" });
	return r;
}
function rt(e, t, n) {
	let r = e.approvals.map((e) => T(e));
	for (let e of t) {
		let t = r.findIndex((t) => E(t).toLowerCase() === E(e).toLowerCase());
		if (t === -1) throw new R({ reason: "key authorization signature is not a retained approval" });
		r.splice(t, 1);
	}
	let i = O({
		account: e.account,
		config: e.config,
		payload: D(n)
	}), o = t.map((e) => M({
		payload: i,
		signature: e
	}));
	for (let e = 1; e < o.length; e++) {
		let t = a(o[e - 1]), n = a(o[e]);
		if (t === n) throw new R({ reason: "key authorization contains duplicate owner approvals" });
		if (t > n) throw new R({ reason: "key authorization approvals are not canonically ordered" });
	}
}
function it(e, t, n) {
	let r = Array.from({ length: t + 1 }, () => /* @__PURE__ */ new Set());
	r[0].add(0);
	for (let n of e) for (let e = t; e > 0; e--) for (let t of r[e - 1]) r[e].add(t + n);
	return r[t].has(n);
}
function at(e, t) {
	if (O({
		account: e.account,
		config: e.config,
		payload: t
	}).toLowerCase() !== e.hash.toLowerCase()) throw new R({ reason: "hash does not match the operation payload" });
}
function L(e, t) {
	if (typeof e != "number" || !Number.isSafeInteger(e) || e < 0) throw new R({ reason: `${t} must be a nonnegative safe integer` });
}
function ot(e, t) {
	let n = F(e), i = F(t);
	return r(n.salt ?? Oe, i.salt ?? Oe) && n.threshold === i.threshold && n.version === i.version && n.owners.length === i.owners.length && n.owners.every((e, t) => {
		let n = i.owners[t];
		return re(e.owner, n.owner) && e.weight === n.weight;
	});
}
var R = class extends m {
	constructor(e = {}) {
		super(e.reason ? `Invalid account operation: ${e.reason}.` : "Invalid account operation.", { cause: e.cause }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AccountOperation.InvalidOperationError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/tempo/AccountSimulation.js
function st(e) {
	let { approvals: t, config: n, signer: r } = e;
	return ct(t), r !== void 0 && C(r), {
		approvals: t.map(({ keyData: e, keyType: t, owner: n }) => ({
			...e === void 0 ? {} : { keyData: ut(e) },
			...t === void 0 ? {} : { keyType: t },
			owner: n
		})),
		config: lt(n),
		...r === void 0 ? {} : { signer: r }
	};
}
function ct(e) {
	if (e.some((e) => typeof e != "object" || !e || "spec" in e || "type" in e)) throw new dt({ reason: "only untagged primitive owner approvals are allowed" });
	if (e.length > 8) throw new dt({ reason: "approval count exceeds 8" });
}
function lt(e) {
	return De(Ne(e));
}
function ut(t) {
	let n = s(t);
	return n === 1 || n === 2 || n === 4 ? t : e(n, { size: 2 });
}
var dt = class extends m {
	constructor(e) {
		super(`Invalid account simulation: ${e.reason}.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AccountSimulation.InvalidSimulationError"
		});
	}
}, z = {
	default: 0,
	sender: 2,
	verify: 1
}, B = {
	approveExecution: 2,
	approveExecutionAndPayment: 3,
	approvePayment: 1,
	atomicBatch: 4,
	none: 0
};
function ft(e) {
	let { data: n = "0x", executionGas: r = 0n, flags: i = 0, mode: a = 0, stateGas: o = 0n, value: s = 0n } = e, c = typeof a == "string" ? z[a] : a;
	if (!Number.isInteger(c) || c < 0 || c > 2) throw new V("mode must be a supported name or 0, 1, or 2.");
	let l = typeof i == "string" ? B[i] : i;
	if (!Number.isInteger(l) || l < 0 || l > 7) throw new V("flags must be a supported name or an integer from 0 to 7.");
	if (l & B.atomicBatch) {
		if (c === z.verify) throw new V("VERIFY frames cannot belong to an atomic batch.");
		if (l & B.approveExecutionAndPayment) throw new V("Atomic batch frames cannot approve execution or payment.");
	}
	e.to !== void 0 && C(e.to, { strict: !1 });
	for (let [e, t] of [["executionGas", r], ["stateGas", o]]) if (typeof t != "bigint" || t < 0n || t >= 2n ** 64n) throw new V(`${e} must be an unsigned 64-bit integer.`);
	if (r + o >= 2n ** 64n) throw new V("Combined frame gas must be less than 2^64.");
	if (typeof s != "bigint" || s < 0n || s >= 2n ** 256n) throw new V("value must be an unsigned 256-bit integer.");
	if (c !== z.sender && s !== 0n) throw new V("Only SENDER frames can transfer value.");
	if (t(n, { strict: !0 }), n.length % 2 != 0) throw new V("data must contain whole bytes.");
}
function pt(e) {
	return ft(e), { ...e };
}
function mt(e) {
	return pt({
		data: e.data,
		executionGas: a(e.executionGas),
		flags: u(e.flags),
		mode: u(e.mode),
		stateGas: a(e.stateGas),
		...e.target == null ? {} : { to: e.target },
		value: a(e.value)
	});
}
function ht(t) {
	let { flags: n = 0, mode: r = 0 } = t;
	return {
		data: t.data ?? "0x",
		executionGas: I(t.executionGas ?? 0n),
		flags: e(typeof n == "string" ? B[n] : n),
		mode: e(typeof r == "string" ? z[r] : r),
		stateGas: I(t.stateGas ?? 0n),
		...t.to === void 0 ? {} : { target: t.to },
		value: I(t.value ?? 0n)
	};
}
var V = class extends m {
	constructor(e) {
		super("Invalid frame.", { details: e }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Frame.InvalidError"
		});
	}
}, gt = 115792089210356248762697446949407573529996955224135760342422259061068512044369n, _t = 115792089237316195423570985008687907852837564279074904382605163141518161494337n, vt = {
	arbitrary: 0,
	p256: 2,
	secp256k1: 1
};
function yt(e, n = {}) {
	let r = typeof e.scheme == "string" ? vt[e.scheme] : e.scheme;
	if (!Number.isInteger(r) || r < 0 || r > 2) throw new U("Unsupported signature scheme.");
	if (r === 0 && e.signer !== void 0) throw new U("Arbitrary signatures cannot specify a signer.");
	e.signer !== void 0 && C(e.signer, { strict: !1 });
	let i = e.payload ?? "0x";
	if (t(i, { strict: !0 }), i !== "0x" && (i.length !== 66 || a(i) === 0n)) throw new U("payload must be empty or a nonzero 32-byte digest.");
	switch (e.scheme) {
		case 0:
		case "arbitrary":
			if (t(e.signature, { strict: !0 }), e.signature.length % 2 != 0) throw new U("signature must contain whole bytes.");
			return;
	}
	if (e.scheme === 2 || e.scheme === "p256") {
		if (e.publicKey !== void 0) {
			ee(e.publicKey, { compressed: !1 });
			for (let t of [e.publicKey.x, e.publicKey.y]) if (typeof t != "bigint" || t < 0n || t >= 2n ** 256n) throw new U("Public key coordinates must fit in 32 bytes.");
		}
		if (e.signature !== void 0 && e.signature !== "0x" && e.publicKey === void 0) throw new U("P-256 signatures require a public key.");
	}
	if (e.signature === void 0 || e.signature === "0x") {
		if (n.signed) throw new U("Signature is required.");
		return;
	}
	typeof e.signature == "string" && t(e.signature, { strict: !0 });
	let o = typeof e.signature == "string" ? v(e.signature) : e.signature;
	if (typeof o.r != "bigint" || typeof o.s != "bigint") throw new U("Signature scalars must be bigint.");
	if ((r === 1 || o.yParity !== void 0) && o.yParity !== 0 && o.yParity !== 1) throw new U("Signature parity must be 0 or 1.");
	le(o, { recovered: r === 1 });
	let s = o.r, c = o.s, l = r === 1 ? _t : gt;
	if (s === 0n || s >= l || c === 0n || c >= l || r === 1 && c > l / 2n) throw new U("Signature scalars must be in range; secp256k1 requires low-s.");
}
function H(e) {
	let t = typeof e == "string" ? {
		payload: "0x",
		scheme: "arbitrary",
		signature: e
	} : {
		...e,
		payload: e.payload ?? "0x",
		scheme: e.scheme ?? "arbitrary"
	};
	return yt(t), t;
}
function bt(t) {
	return St([
		t.scheme === "0x0" ? "0x" : e(u(t.scheme), { size: 1 }),
		t.signer ?? "0x",
		t.msg ?? "0x",
		t.signature ?? "0x"
	]);
}
function xt(t) {
	let [n, r, i, a] = Ct(t);
	return {
		msg: i,
		scheme: n === "0x" ? "0x0" : e(u(n)),
		...a === "0x" && n !== "0x" ? {} : { signature: a },
		...r === "0x" ? {} : { signer: r }
	};
}
function St(e) {
	if (!Array.isArray(e) || e.length !== 4) throw new U("Expected [scheme, signer, payload, signature].");
	let [n, r, i, o] = e;
	if (t(r, { strict: !0 }), t(o, { strict: !0 }), o.length % 2 != 0) throw new U("signature must contain whole bytes.");
	if (n !== "0x" && n !== "0x01" && n !== "0x02") throw new U("Expected a canonical scheme encoding: empty bytes, 0x01, or 0x02.");
	let c = {
		...r === "0x" ? {} : { signer: r },
		payload: i
	};
	if (n === "0x") {
		if (r !== "0x") throw new U("Arbitrary signatures cannot specify a signer.");
		return H({
			payload: i,
			scheme: "arbitrary",
			signature: o
		});
	}
	if (o === "0x") return H(n === "0x01" ? {
		...c,
		scheme: "secp256k1"
	} : {
		...c,
		scheme: "p256"
	});
	if (s(o) !== (n === "0x01" ? 65 : 128)) throw new U("Invalid protocol signature length.");
	if (n === "0x01") {
		if (u(h(o, 0, 1)) > 1) throw new U("Recovery parity must be 0 or 1.");
		return H({
			...c,
			scheme: "secp256k1",
			signature: {
				r: a(h(o, 1, 33)),
				s: a(h(o, 33, 65)),
				yParity: u(h(o, 0, 1))
			}
		});
	}
	let l = a(h(o, 32, 64));
	if (l > 115792089210356248762697446949407573529996955224135760342422259061068512044369n / 2n) throw new U("P-256 wire signatures require low-s.");
	return H({
		...c,
		publicKey: {
			prefix: 4,
			x: a(h(o, 64, 96)),
			y: a(h(o, 96, 128))
		},
		scheme: "p256",
		signature: {
			r: a(h(o, 0, 32)),
			s: l
		}
	});
}
function Ct(t) {
	yt(t);
	let n = typeof t.scheme == "string" ? vt[t.scheme] : t.scheme, r = (() => {
		switch (t.scheme) {
			case 0:
			case "arbitrary": return t.signature;
			case 1:
			case "secp256k1": {
				if (t.signature === void 0 || t.signature === "0x") return "0x";
				let n = typeof t.signature == "string" ? v(t.signature) : t.signature;
				return i(e(n.yParity, { size: 1 }), e(n.r, { size: 32 }), e(n.s, { size: 32 }));
			}
			case 2:
			case "p256": {
				if (t.signature === void 0 || t.signature === "0x") return "0x";
				let n = t.publicKey, r = typeof t.signature == "string" ? v(t.signature) : t.signature, a = r.s;
				return i(e(r.r, { size: 32 }), e(a > 115792089210356248762697446949407573529996955224135760342422259061068512044369n / 2n ? gt - a : a, { size: 32 }), e(n.x, { size: 32 }), e(n.y, { size: 32 }));
			}
		}
	})();
	return [
		n ? e(n, { size: 1 }) : "0x",
		t.signer ?? "0x",
		t.payload ?? "0x",
		r
	];
}
var U = class extends m {
	constructor(e) {
		super("Invalid frame signature.", { details: e }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "FrameSignature.InvalidError"
		});
	}
}, wt = /^0x(?:0|[1-9a-fA-F][0-9a-fA-F]*)$/;
function Tt(e, t) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 16) throw new W("Expected between 1 and 16 nonce keys.");
	for (let [t, n] of e.entries()) {
		if (typeof n != "bigint" || n < 0n || n >= 2n ** 256n) throw new W("Nonce keys must be unsigned 256-bit integers.");
		if (t > 0 && n <= e[t - 1]) throw new W("Nonce keys must be strictly increasing.");
	}
	if (e.length > 1 && e[0] === 0n) throw new W("The zero nonce key cannot be combined with other keys.");
	if (t !== void 0 && (typeof t != "bigint" || t < 0n || t >= 2n ** 64n - 1n)) throw new W("Nonce must be less than 2^64 - 1 and nonnegative.");
}
function Et(e, t) {
	if (!Array.isArray(e)) throw new W("Expected a nonce key list.");
	let n = (e) => {
		if (typeof e != "string" || !wt.test(e)) throw new W("Expected a canonical RPC nonce quantity.");
		return a(e);
	}, r = e.map(n);
	return Tt(r, t === void 0 ? void 0 : n(t)), r;
}
function Dt(e, t) {
	if (!Array.isArray(e)) throw new W("Expected a nonce key list.");
	let n = e.map((e) => I(e));
	return Et(n, t === void 0 ? void 0 : I(t)), n;
}
var W = class extends m {
	constructor() {
		super(...arguments), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "FrameNonce.InvalidError"
		});
	}
}, Ot = {
	legacy: "0x0",
	eip2930: "0x1",
	eip1559: "0x2",
	eip4844: "0x3",
	eip7702: "0x4",
	eip8141: "0x6"
}, kt = {
	"0x0": "legacy",
	"0x1": "eip2930",
	"0x2": "eip1559",
	"0x3": "eip4844",
	"0x4": "eip7702",
	"0x6": "eip8141"
};
function At(e, t = {}) {
	if (!e) return null;
	let n = e.type === "0x6" ? void 0 : ne(e), r = {
		...e,
		...n
	};
	if (r.blockNumber = e.blockNumber ? BigInt(e.blockNumber) : null, "blockTimestamp" in e && (r.blockTimestamp = e.blockTimestamp ? BigInt(e.blockTimestamp) : e.blockTimestamp === null ? null : void 0), r.data = e.input, r.gas = BigInt(e.gas ?? 0n), r.nonce = BigInt(e.nonce ?? 0n), r.transactionIndex = e.transactionIndex ? Number(e.transactionIndex) : null, r.value = BigInt(e.value ?? 0n), e.type === "0x6" && e.nonceKeys !== void 0) {
		if (e.nonce === void 0) throw new W("A keyed transaction result requires nonce.");
		r.nonceKeys = Et(e.nonceKeys, e.nonce);
	}
	return e.frames && (r.frames = e.frames.map(mt)), e.signatures && (r.signatures = e.signatures.map(bt)), e.authorizationList && (r.authorizationList = Ve(e.authorizationList)), e.chainId && (r.chainId = e.type === "0x6" && BigInt(e.chainId) > BigInt(2 ** 53 - 1) ? BigInt(e.chainId) : Number(e.chainId)), e.gasPrice && (r.gasPrice = BigInt(e.gasPrice)), e.maxFeePerBlobGas && (r.maxFeePerBlobGas = BigInt(e.maxFeePerBlobGas)), e.maxFeePerGas && (r.maxFeePerGas = BigInt(e.maxFeePerGas)), e.maxPriorityFeePerGas && (r.maxPriorityFeePerGas = BigInt(e.maxPriorityFeePerGas)), e.type && (r.type = kt[e.type] ?? e.type), n && (r.v = y(n.yParity)), r;
}
// node_modules/viem/node_modules/ox/_esm/tempo/Transaction.js
var jt = {
	...Ot,
	tempo: "0x76"
}, Mt = {
	...kt,
	"0x76": "tempo"
};
function Nt(e, t = {}) {
	if (!e) return null;
	let n = At(e);
	return n.type = Mt[e.type], e.aaAuthorizationList && (n.authorizationList = Ce(e.aaAuthorizationList), delete n.aaAuthorizationList), e.calls && (n.calls = e.calls.map((e) => ({
		to: e.to,
		value: e.value && e.value !== "0x" ? BigInt(e.value) : void 0,
		data: e.input || e.data || "0x"
	}))), e.feeToken && (n.feeToken = e.feeToken), e.nonceKey && (n.nonceKey = BigInt(e.nonceKey)), e.signature && (n.signature = Le(e.signature)), e.validAfter && (n.validAfter = Number(e.validAfter)), e.validBefore && (n.validBefore = Number(e.validBefore)), e.keyAuthorization && (n.keyAuthorization = fe(e.keyAuthorization)), e.feePayerSignature && (n.feePayerSignature = te(e.feePayerSignature), n.feePayerSignature.v = y(n.feePayerSignature.yParity)), n;
}
// node_modules/viem/node_modules/ox/_esm/core/FrameRequest.js
function Pt(e) {
	let { executionGas: t, stateGas: n, ...r } = ht(e);
	return {
		...r,
		...e.executionGas === void 0 ? {} : { executionGas: t },
		...e.stateGas === void 0 ? {} : { stateGas: n }
	};
}
// node_modules/viem/node_modules/ox/_esm/core/TransactionRequest.js
function Ft(t) {
	let n = {};
	return t.accessList !== void 0 && (n.accessList = t.accessList), t.authorizationList !== void 0 && (n.authorizationList = Be(t.authorizationList)), t.blobVersionedHashes !== void 0 && (n.blobVersionedHashes = t.blobVersionedHashes), t.blobs !== void 0 && (n.blobs = t.blobs), t.chainId !== void 0 && (n.chainId = e(t.chainId)), t.data === void 0 ? t.input !== void 0 && (n.data = t.input, n.input = t.input) : (n.data = t.data, n.input = t.data), t.from !== void 0 && (n.from = t.from), t.frames && (n.frames = t.frames.map(Pt)), t.signatures && (n.signatures = t.signatures.map(xt)), t.gas !== void 0 && (n.gas = e(t.gas)), t.gasPrice !== void 0 && (n.gasPrice = e(t.gasPrice)), t.maxFeePerBlobGas !== void 0 && (n.maxFeePerBlobGas = e(t.maxFeePerBlobGas)), t.maxFeePerGas !== void 0 && (n.maxFeePerGas = e(t.maxFeePerGas)), t.maxPriorityFeePerGas !== void 0 && (n.maxPriorityFeePerGas = e(t.maxPriorityFeePerGas)), t.maxPriorityFeePerGas !== void 0 && (n.maxPriorityFeePerGas = e(t.maxPriorityFeePerGas)), t.nonce !== void 0 && (n.nonce = e(t.nonce)), t.nonceKeys !== void 0 && (n.nonceKeys = Dt(t.nonceKeys, t.nonce)), t.to !== void 0 && (n.to = t.to), t.type !== void 0 && (n.type = Ot[t.type] || t.type), t.value !== void 0 && (n.value = e(t.value)), n;
}
// node_modules/viem/node_modules/ox/_esm/tempo/TransactionRequest.js
function It(t) {
	let r = Ft({
		...t,
		authorizationList: void 0
	});
	t.authorizationList && (r.authorizationList = Te(t.authorizationList)), t.calls ? r.calls = t.calls.map((t) => ({
		to: t.to ? Ie(t.to) : t.to,
		value: t.value ? e(t.value) : "0x",
		data: t.data ?? "0x"
	})) : (t.to || t.data || t.value) && (r.calls = [{
		to: t.to ? Ie(t.to) : void 0,
		value: t.value ? e(t.value) : "0x",
		data: t.data ?? "0x"
	}]), t.feeToken !== void 0 && (r.feeToken = we(t.feeToken)), t.keyAuthorization && (r.keyAuthorization = Me(t.keyAuthorization)), t.keyAuthorizationSimulation && (r.keyAuthorizationSimulation = st(t.keyAuthorizationSimulation)), t.accountSimulation && (r.configurableAccountSimulation = st(t.accountSimulation)), t.validBefore !== void 0 && (r.validBefore = e(t.validBefore)), t.validAfter !== void 0 && (r.validAfter = e(t.validAfter));
	let i = (() => {
		if (t.nonceKey === "random") return n(6);
		if (typeof t.nonceKey == "bigint") return e(t.nonceKey);
	})();
	return i && (r.nonceKey = i), (t.accountSimulation !== void 0 || t.calls !== void 0 || t.feePayer !== void 0 || t.feeToken !== void 0 || t.keyAuthorization !== void 0 || t.nonceKey !== void 0 || t.validBefore !== void 0 || t.validAfter !== void 0 || t.type === "tempo") && (r.type = jt.tempo, delete r.data, delete r.input, delete r.to, delete r.value), r;
}
// node_modules/viem/_esm/tempo/actions/accounts.js
async function Lt(e, t) {
	let { owners: n, salt: r, threshold: i, ...a } = t;
	return N(S)(e, {
		...a,
		...Lt.call({
			owners: n,
			salt: r,
			threshold: i
		})
	});
}
(function(e) {
	function t(e) {
		let { owners: t, salt: n, threshold: r } = F(e);
		return A({
			address: k,
			abi: w,
			args: [
				n,
				r,
				t
			],
			functionName: "deriveAccount"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Lt ||= {});
async function G(e, t) {
	let n = await e.request({
		method: "account_getConfig",
		params: [{ address: t.address }]
	});
	return n ? Ee(n) : null;
}
async function K(e, t) {
	let { account: n, ...r } = t;
	return N(S)(e, {
		...r,
		...K.call({ account: n })
	});
}
(function(e) {
	function t(e) {
		return A({
			address: k,
			abi: w,
			args: [e.account],
			functionName: "getConfigCommitment"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(K ||= {});
async function Rt(e, t) {
	return Rt.inner(Ye, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { account: i, currentConfig: a, nextConfig: o, ...s } = r, c = i ?? n.account, l = (() => {
			if (typeof c == "object" && c.source === "configurable") return c;
		})(), u = (() => {
			if (a) return a;
			if (l?.config) return l.config;
		})(), d = (() => {
			if (l) return l.address;
			if (typeof c == "string") return c;
			if (c) return c.address;
		})(), f = await (async () => {
			if (u) return F(u);
			if (!d) throw Error("A configurable account address or current config is required.");
			let e = await G(n, { address: d });
			if (!e) throw Error(`No current account config is cached for account ${d}. Provide the current config.`);
			return e;
		})(), p = (() => {
			if (l) return {
				...l,
				config: f
			};
			if (typeof c == "object") return c;
			if (d) return Re({
				address: d,
				...f
			});
		})();
		return await N(t)(n, {
			...s,
			...p ? { account: p } : {},
			...e.call({
				currentConfig: f,
				nextConfig: o
			})
		});
	};
	function t(e) {
		let t = F(e.currentConfig), n = je(t, e.nextConfig);
		return A({
			address: k,
			abi: w,
			args: [
				t,
				n.threshold,
				n.owners
			],
			functionName: "updateConfig"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let t = ae({
			abi: w,
			logs: e,
			eventName: "ConfigurableAccountConfigUpdated",
			strict: !0
		}).at(-1);
		if (!t) throw Error("`ConfigurableAccountConfigUpdated` event not found.");
		return t;
	};
})(Rt ||= {});
async function zt(e, t) {
	return zt.inner(Ye, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { owners: i, threshold: a, ...o } = r;
		if (o.authorizationList !== void 0) throw Error("`authorizationList` is not supported: an upgrade transaction cannot carry an authorization list.");
		for (let e of [
			"calls",
			"data",
			"to"
		]) if (o[e] !== void 0) throw Error(`\`${e}\` is not supported: send \`upgrade.call\` in \`calls\` to batch the upgrade with other calls.`);
		let s = o.account ?? n.account;
		if (typeof s == "object") {
			if (s.source === "configurable") throw Error("The account is already a configurable account.");
			if (s.source === "accessKey") throw Error("The root key must sign the upgrade, not an access key.");
		}
		return await N(t)(n, {
			...o,
			...e.call({
				owners: i,
				threshold: a
			}),
			type: "tempo"
		});
	};
	function t(e) {
		let { owners: t, threshold: n } = F(e);
		return A({
			address: k,
			abi: w,
			args: [n, t],
			functionName: "upgradeAccount"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = ae({
			abi: w,
			logs: e,
			eventName: "AccountUpgraded",
			strict: !0
		});
		if (!t) throw Error("`AccountUpgraded` event not found.");
		return t;
	};
})(zt ||= {});
async function q(e, t) {
	let { account: n, hash: r, signature: i, ...a } = t;
	return N(S)(e, {
		...a,
		...q.call({
			account: n,
			hash: r,
			signature: i
		})
	});
}
(function(e) {
	function t(e) {
		let { account: t, hash: n, signature: r } = e;
		return A({
			address: ze,
			abi: ve,
			args: [
				t,
				n,
				r
			],
			functionName: "verifyConfigurableAccount"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(q ||= {});
// node_modules/viem/_esm/tempo/Formatters.js
function Bt(e) {
	let { transactions: t = [], ...n } = e;
	return {
		...se({
			...n,
			transactions: []
		}),
		transactions: t.map((e) => typeof e == "string" ? e : J(e))
	};
}
function J(t) {
	if (!me(t)) return oe(t);
	let n = t.blockTimestamp == null ? void 0 : BigInt(t.blockTimestamp), r = t.operation, { feePayerSignature: i, nonce: a, ...o } = Nt(t);
	return {
		...o,
		accessList: o.accessList,
		...n !== void 0 && { blockTimestamp: n },
		feePayerSignature: i ? {
			r: e(i.r, { size: 32 }),
			s: e(i.s, { size: 32 }),
			v: BigInt(i.v ?? 27),
			yParity: i.yParity
		} : void 0,
		nonce: a ?? 0n,
		operation: Ht(r),
		typeHex: jt[o.type],
		type: o.type
	};
}
function Vt(e) {
	return {
		...Ke(e),
		operation: Ht(e.operation),
		...e.status === "pending" ? {
			status: "pending",
			type: "tempo"
		} : {}
	};
}
function Ht(e) {
	if (!e) return;
	let t = Qe(e);
	if (t.type !== "transaction") throw Error("Expected an account transaction operation.");
	return t;
}
function Ut(e, t) {
	let n = e, r = n.account ? c(n.account) : void 0, i = n.owner ? c(n.owner) : void 0;
	if (i?.type === "json-rpc") throw Error("A local owner account is required to approve a configurable account transaction.");
	if (!me(n)) return {
		...f(e, t),
		...n.capabilities ? { capabilities: n.capabilities } : {}
	};
	t && (n.calls = n.calls ?? [{
		to: e.to || (!e.data || e.data === "0x" ? "0x0000000000000000000000000000000000000000" : void 0),
		value: e.value,
		data: e.data
	}]), n.feePayer === !0 && !n.feePayerSignature && delete n.feeToken;
	let { owner: a, signatures: o, ...s } = n, l = It({
		...s,
		type: "tempo"
	});
	t === "estimateGas" && (l.maxFeePerGas = void 0, l.maxPriorityFeePerGas = void 0), (t === "sendTransaction" || t === "signTransaction") && (l.configurableAccountSimulation = void 0, l.keyAuthorizationSimulation = void 0), l.to = void 0, l.data = void 0, l.value = void 0;
	let u = t === "call", d = !u && r && "accessKeyAddress" in r && r.keyType === "configurable" ? r : void 0, p = u ? void 0 : d ?? i ?? r, m = n.keyType === "configurable" ? "configurableAccount" : n.keyType, [h, g] = (() => {
		if (d) return ["configurableAccount", void 0];
		let e = p && "keyType" in p ? p.keyType : p?.source;
		return e ? e === "webAuthn" ? ["webAuthn", "0x0578"] : ["p256", "secp256k1"].includes(e) ? [e, void 0] : [m, Y(n.keyData)] : [m, Y(n.keyData)];
	})(), _ = p && "accessKeyAddress" in p ? p.accessKeyAddress : n.keyId;
	return r && (l.from = r.address), {
		...l,
		...n.capabilities ? { capabilities: n.capabilities } : {},
		...g ? { keyData: g } : {},
		..._ ? { keyId: _ } : {},
		...h ? { keyType: h } : {},
		...n.accountSimulation ? { accountSimulation: void 0 } : {},
		...n.owner ? { owner: void 0 } : {},
		...n.feePayer === void 0 ? {} : { feePayer: typeof n.feePayer == "object" ? c(n.feePayer) : n.feePayer },
		..."feePayerSignature" in n && n.feePayerSignature !== void 0 ? { feePayerSignature: n.feePayerSignature } : {}
	};
}
function Y(t) {
	if (!t) return t;
	let n = (t.length - 2) / 2;
	return n <= 4 ? t : e(n, { size: 2 });
}
// node_modules/viem/_esm/tempo/internal/concurrent.js
var X = /* @__PURE__ */ new Map();
async function Wt(e) {
	X.set(e, (X.get(e) ?? 0) + 1), await Promise.resolve();
	let t = (X.get(e) ?? 0) > 1;
	return queueMicrotask(() => {
		let t = X.get(e) ?? 0;
		t <= 1 ? X.delete(e) : X.set(e, t - 1);
	}), t;
}
// node_modules/viem/_esm/tempo/internal/replacement.js
var Gt = {
	getKey(e) {
		let t = e;
		if (t.type !== "tempo") return `0:${t.nonce}`;
		let n = t.nonceKey ?? 0n;
		return n === p ? `expiring:${Kt(t)}` : `${n}:${t.nonce}`;
	},
	getReason({ replaced: e, replacement: t }) {
		return qt(e, t);
	}
};
function Kt(e) {
	let t = e, n = he({
		accessList: t.accessList,
		authorizationList: t.authorizationList,
		calls: t.calls,
		chainId: t.chainId,
		feePayerSignature: t.feePayerSignature ? null : void 0,
		feeToken: t.feeToken,
		gas: t.gas,
		keyAuthorization: t.keyAuthorization ?? void 0,
		maxFeePerGas: t.maxFeePerGas,
		maxPriorityFeePerGas: t.maxPriorityFeePerGas,
		nonce: BigInt(t.nonce),
		nonceKey: t.nonceKey,
		validAfter: t.validAfter,
		validBefore: t.validBefore
	});
	return de(i(xe(n), t.from));
}
function qt(e, t) {
	let n = Jt(t), r = Jt(e);
	return n.length === r.length && n.every((e, t) => Yt(e, r[t])) ? "repriced" : n.every((e) => e.to && o(e.to, t.from) && !e.value && Z(e.data)) ? "cancelled" : "replaced";
}
function Jt(e) {
	return e.type === "tempo" ? e.calls : [{
		data: e.input,
		to: e.to,
		value: e.value
	}];
}
function Yt(e, t) {
	return (e.to && t.to ? o(e.to, t.to) : !e.to && !t.to) && (e.value ?? 0n) === (t.value ?? 0n) && (Z(e.data) ? Z(t.data) : e.data === t.data);
}
function Z(e) {
	return !e || e === "0x";
}
// node_modules/viem/_esm/tempo/chainConfig.js
var Xt = 270, Zt = ((e, t) => pe(e, t)), Qt = {
	blockTime: 1e3,
	extendSchema: Je(),
	formatters: {
		block: {
			format: (e) => Bt(e),
			type: "block"
		},
		transaction: {
			...ce({
				exclude: ["aaAuthorizationList"],
				format: J
			}),
			format: (e) => J(e)
		},
		transactionReceipt: We({ format: Vt }),
		transactionRequest: g({ format: Ut })
	},
	prepareTransactionRequest: [async (e, { client: t, error: r, phase: i }) => {
		let s = e;
		if (i === "afterFillTransactionError") {
			let e = r instanceof ue && r.walk((e) => e.details?.includes("KeyAlreadyExists")) ? await $t(s) : void 0;
			if (!e) return;
			await e.manager.remove(e.key);
			let { keyAuthorization: t, ...n } = s;
			return n;
		}
		if (i === "beforeFillParameters") {
			if (s.gas !== void 0 || !s.parameters?.includes("gas")) return s;
			let e = await $t(s);
			return e && await en(t, e.key) && (await e.manager.remove(e.key), delete s.keyAuthorization), s;
		}
		if (s.hash) {
			let e = (() => {
				let e = s.account;
				if (e && typeof e != "string") {
					if (e.source === "configurable") return e;
					if (e.source === "accessKey") return e.delegate;
				}
			})();
			if (!s.account || typeof s.account == "string" || !e) throw Error("A local configurable account is required to approve a stored configurable account transaction.");
			if (!s.owner || typeof s.owner == "string") throw Error("A local owner account is required to approve a stored configurable account transaction.");
			if (s.owner.source !== "root") throw Error("A Tempo owner account is required to approve a stored configurable account transaction.");
			let n = await x(t, Ue, "getTransaction")({ hash: s.hash }), r = "operation" in n ? n.operation : void 0;
			if (!r) throw Error("Expected an account operation transaction.");
			let i = e === s.account ? void 0 : s.account;
			if (!o(r.account, e.address) || (i ? !r.userAddress || !o(r.userAddress, i.address) : r.userAddress)) throw Error("Account operation account does not match the requested account.");
			let a = be(r.transaction);
			if (Xe({
				account: r.account,
				config: r.config,
				transaction: r.transaction,
				type: "transaction",
				userAddress: r.userAddress
			}).toLowerCase() !== s.hash.toLowerCase()) throw Error("Account operation hash does not match transaction.");
			return {
				...a,
				gas: a.gas ?? 0n,
				maxFeePerGas: a.maxFeePerGas ?? 0n,
				maxPriorityFeePerGas: a.maxPriorityFeePerGas ?? 0n,
				account: s.account,
				from: r.userAddress ?? r.account,
				accountSimulation: {
					...Q({
						config: r.config,
						local: e
					}),
					...i ? { signer: e.address } : {}
				},
				owner: s.owner
			};
		}
		if (i === "afterFillParameters") {
			let e = Array.isArray(s.signatures) && s.signatures.length > 0;
			return s.gas !== void 0 && s.feePayer && !s.feePayerSignature && !e && (s.gas = (s.gas ?? 0n) + on, s.keyAuthorization?.signature.type === "webAuthn" ? s.gas = (s.gas ?? 0n) + 20000n : s.account?.source === "accessKey" && (s.gas = (s.gas ?? 0n) + 10000n)), s;
		}
		let c = (() => {
			if (s.account?.source === "configurable") return {
				account: s.account.address,
				config: s.account.config,
				local: s.account
			};
		})(), l = s.account?.source === "accessKey" ? s.account.delegate : void 0;
		if (s.owner && !c && !l) throw Error("A configurable account is required when an owner is provided.");
		if (s.owner && typeof s.owner == "string") throw Error("A local owner account is required to approve a configurable account transaction.");
		if (s.owner && s.owner.source !== "root") throw Error("A Tempo owner account is required to approve a configurable account transaction.");
		let d = (!!c || !!l) && !!s.owner && t.transport.accounts === !0;
		if (c) {
			let { account: e, local: n } = c;
			if (!c.config && !d) throw Error("An account config is required to prepare a transaction.");
			let r = c.config ?? await x(t, G, "getConfig")({ address: e });
			if (!r) throw Error(`No current account config is cached for account ${e}. Provide the current config.`);
			s.from = e, s.accountSimulation = Q({
				config: r,
				local: n
			});
		}
		if (l) {
			let e = l.config ?? (t.transport.accounts === !0 ? await x(t, G, "getConfig")({ address: l.address }) : void 0);
			if (!e) throw Error("An account config is required to prepare a transaction.");
			s.accountSimulation = {
				...Q({
					config: e,
					local: l
				}),
				signer: l.address
			};
		}
		if (d && s.nonceKey === void 0 ? (s.nonceKey = a(n(31)) + 1n, s.nonce = 0) : await tn(s, !!c) ? (s.nonceKey = p, s.nonce ??= u(n(6)), s.validBefore === void 0 && (s.validBefore = Math.floor(Date.now() / 1e3) + Xt)) : s.nonceKey !== void 0 && BigInt(s.nonceKey) !== 0n && (s.nonce = typeof s.nonce == "number" ? s.nonce : 0), !s.keyAuthorization && s.account?.source === "accessKey") {
			let e = s.account.keyAuthorizationManager;
			if (e) {
				let n = s.chainId ?? s.chain?.id;
				if (n !== void 0) {
					let r = {
						address: s.account.address,
						accessKey: s.account.accessKeyAddress,
						chainId: n
					}, i = await e.get(r);
					if (i) {
						let n = BigInt(Math.floor(Date.now() / 1e3));
						i.expiry != null && BigInt(i.expiry) <= n ? await e.remove(r) : s.parameters?.includes("gas") && s.gas === void 0 || !await en(t, r) ? s.keyAuthorization = i : await e.remove(r);
					}
				}
			}
		}
		let f = nn(s.keyAuthorization);
		return f && (s.keyAuthorizationSimulation = f), !s.feeToken && s.chain?.feeToken && (s.feeToken = s.chain.feeToken), s;
	}, { runAt: [
		"beforeFillTransaction",
		"afterFillTransactionError",
		"beforeFillParameters",
		"afterFillParameters"
	] }],
	serializers: {
		transaction: Zt,
		async transactionEnvelope({ serializedTransaction: e, transaction: t }) {
			let n = t;
			if (!n.accountSimulation) return e;
			try {
				T(e);
			} catch {
				let t = be(e);
				if (t.signature?.type === "configurable" || t.signature?.type === "keychain") return e;
				throw Error("A Tempo owner account is required to approve a configurable account transaction.");
			}
			return await Zt({
				...n,
				signatures: [...n.signatures ?? [], e]
			});
		}
	},
	transactionReplacement: Gt,
	async verifyHash(e, t) {
		let { address: n, hash: r, signature: a, mode: s } = t, c = (() => {
			if (typeof a == "string") return a;
			if (a instanceof Uint8Array) return _(a);
		})(), l = (() => {
			if (c) try {
				return T(c);
			} catch {
				return;
			}
		})();
		if (l) {
			if (l?.type === "keychain" && s === "allowAccessKey") {
				let { inner: a, userAddress: s, version: u } = l;
				if (!o(s, n)) return !1;
				let d = {
					blockHash: t.blockHash,
					blockNumber: t.blockNumber,
					blockTag: t.blockTag,
					requireCanonical: t.requireCanonical
				};
				if (a.type === "configurable") {
					if (u !== "v2") return !1;
					let [t, o] = await Promise.all([j(e, {
						...d,
						account: n,
						accessKey: a.account
					}), S(e, {
						...d,
						...q.call({
							account: a.account,
							hash: de(i("0x04", r, n)),
							signature: E(a)
						})
					}).catch($)]);
					if (t.isRevoked || t.expiry <= BigInt(Math.floor(Date.now() / 1e3))) return !1;
					if (!o || t.keyType === "configurable") return o;
					let s = await S(e, {
						...d,
						...K.call({ account: a.account })
					});
					return BigInt(s) !== 0n;
				}
				if (u === "v2") return await S(e, {
					...d,
					...Fe.call({
						account: n,
						admin: !1,
						hash: r,
						signature: c
					})
				}).catch($);
				let f = (() => {
					try {
						return M({
							payload: r,
							signature: a
						});
					} catch {
						return;
					}
				})();
				if (!f) return !1;
				let p = await j(e, {
					...d,
					account: n,
					accessKey: f
				});
				return p.isRevoked || p.expiry <= BigInt(Math.floor(Date.now() / 1e3)) ? !1 : Ae(a, {
					address: f,
					payload: r
				});
			}
			if (l.type === "configurable") return await S(e, {
				blockHash: t.blockHash,
				blockNumber: t.blockNumber,
				blockTag: t.blockTag,
				requireCanonical: t.requireCanonical,
				...q.call({
					account: n,
					hash: r,
					signature: c
				})
			}).catch($);
			if (l.type === "p256" || l.type === "webAuthn") {
				let i = await Ge(e, {
					address: n,
					blockHash: t.blockHash,
					blockNumber: t.blockNumber,
					blockTag: t.blockTag,
					requireCanonical: t.requireCanonical
				});
				if (!i || i === "0xef01007702c00000000000000000000000000000000000") return Ae(l, {
					address: n,
					payload: r
				});
			}
		}
		return await x(e, qe, "verifyHash")({
			...t,
			chain: null
		});
	}
};
async function $t(e) {
	let { account: t, keyAuthorization: n } = e;
	if (!n || t?.source !== "accessKey") return;
	let r = t.keyAuthorizationManager, i = e.chainId ?? e.chain?.id;
	if (!r || i === void 0) return;
	let a = {
		address: t.address,
		accessKey: t.accessKeyAddress,
		chainId: i
	}, o = await r.get(a);
	if (o && P(o) === P(n)) return {
		key: a,
		manager: r
	};
}
async function en(e, t) {
	let n = await x(e, j, "getMetadata")({
		account: t.address,
		accessKey: t.accessKey
	});
	return o(n.address, t.accessKey) && !n.isRevoked && n.expiry > BigInt(Math.floor(Date.now() / 1e3));
}
async function tn(e, t) {
	let { account: n, feePayer: r, nonceKey: i } = e;
	if (i === "expiring" || i === p) return !0;
	if (i !== void 0 || t) return !1;
	if (r) return !0;
	let a = typeof n == "string" ? n : n?.address;
	return a ? await Wt(a.toLowerCase()) : !1;
}
function Q(e) {
	let { config: t, local: n } = e;
	return {
		approvals: an(t).map((e) => ({
			...rn(n?.owners.find((t) => o(t.address, e.owner))),
			owner: e.owner
		})),
		config: t
	};
}
function nn(e) {
	if (e?.signature.type !== "configurable") return;
	let { account: t, signatures: n } = e.signature, r = F(e.signature.config), i = O({
		account: t,
		config: r,
		payload: D(e)
	}), a = /* @__PURE__ */ new Set(), s = 0;
	for (let e of n) {
		let t = (() => {
			try {
				return M({
					payload: i,
					signature: e
				});
			} catch {
				return;
			}
		})(), n = t ? r.owners.find((e) => o(e.owner, t)) : void 0;
		n && !a.has(n.owner.toLowerCase()) && (a.add(n.owner.toLowerCase()), s += Number(n.weight));
	}
	if (!(s >= Number(r.threshold))) return {
		...Q({ config: r }),
		signer: t
	};
}
function $(e) {
	if (e instanceof ue && e.walk((e) => e instanceof d)) return !1;
	throw e;
}
function rn(e) {
	let t = (() => {
		if (e && typeof e == "object" && "keyType" in e && typeof e.keyType == "string") return e.keyType;
	})();
	return !t || t === "webAuthn" ? {
		keyData: "0x0578",
		keyType: "webAuthn"
	} : t === "p256" || t === "secp256k1" ? { keyType: t } : {
		keyData: "0x0578",
		keyType: "webAuthn"
	};
}
function an(e) {
	let t = [...e.owners].sort((e, t) => Number(t.weight) - Number(e.weight) || e.owner.toLowerCase().localeCompare(t.owner.toLowerCase())), n = [], r = 0;
	for (let i of t.slice(0, 8)) {
		if (r >= Number(e.threshold)) break;
		n.push(i), r += Number(i.weight);
	}
	return n.sort((e, t) => e.owner.toLowerCase().localeCompare(t.owner.toLowerCase()));
}
var on = 5000n, sn = /*#__PURE__*/ He({
	...Qt,
	id: 4217,
	blockExplorers: { default: {
		name: "Tempo Explorer",
		url: "https://explore.tempo.xyz"
	} },
	contracts: {
		earnFactory: { address: "0x3085A8003f340CD51C72D9e1a1298CDafB171B02" },
		erc4626EngineFactory: { address: "0xd43D00981222a8db444A528E69f19E3cE5A7D2Ff" },
		multicall3: {
			address: "0xcA11bde05977b3631167028862bE2a173976CA11",
			blockCreated: 0
		}
	},
	name: "Tempo Mainnet",
	nativeCurrency: {
		name: "USD",
		symbol: "USD",
		decimals: 6
	},
	rpcUrls: { default: {
		http: ["https://rpc.tempo.xyz"],
		webSocket: ["wss://rpc.tempo.xyz"]
	} }
}), cn = /*#__PURE__*/ He({
	...Qt,
	id: 42431,
	hardfork: "t5",
	blockExplorers: { default: {
		name: "Tempo Explorer",
		url: "https://explore.testnet.tempo.xyz"
	} },
	contracts: {
		earnFactory: { address: "0x1de6B233984583F4d936ae4265f3b60282b70cc6" },
		erc4626EngineFactory: { address: "0x0d57c10249eb3a92b7d81bBA6221F80F2865448A" },
		multicall3: {
			address: "0xcA11bde05977b3631167028862bE2a173976CA11",
			blockCreated: 0
		}
	},
	name: "Tempo Testnet (Moderato)",
	nativeCurrency: {
		name: "USD",
		symbol: "USD",
		decimals: 6
	},
	rpcUrls: { default: {
		http: ["https://rpc.moderato.tempo.xyz"],
		webSocket: ["wss://rpc.moderato.tempo.xyz"]
	} },
	testnet: !0
});
export { sn as n, cn as t };
