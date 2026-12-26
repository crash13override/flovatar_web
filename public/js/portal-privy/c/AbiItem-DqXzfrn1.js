import { At as e, B as t, Bn as n, Dn as r, En as i, Fn as a, Gt as o, Hn as s, Ht as c, I as l, In as u, It as d, Jt as f, K as p, L as m, Ln as h, Lt as g, Mn as _, Mt as v, N as y, On as b, Pn as x, Q as S, Qt as C, R as w, Rn as ee, Sn as te, Tt as ne, U as T, Un as re, Ut as E, V as ie, Vn as ae, W as D, Wt as oe, Xt as se, Yt as ce, Z as le, _ as ue, _t as de, an as fe, at as pe, c as me, cn as he, ct as O, dt as ge, en as _e, et as ve, f as ye, ft as be, g as xe, gn as Se, hn as Ce, i as we, in as Te, it as k, jn as Ee, l as De, ln as Oe, lt as ke, m as Ae, mn as je, nt as Me, ot as Ne, pn as Pe, pt as A, q as j, r as Fe, sn as Ie, st as Le, t as Re, tt as ze, u as Be, un as Ve, ut as He, v as Ue, xn as We, y as Ge, z as M, zn as Ke } from "./call-CzYIhsR4.js";
import { M as qe, N as Je, P as N, a as P, c as Ye, d as F, f as I, g as Xe, i as Ze, l as Qe, m as L, o as $e, p as et, r as tt, s as R, t as nt, v as z, x as B } from "./getAddress-CHQ-dWP5.js";
import { a as rt } from "./secp256k1-14dBUPIg.js";
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/parseAbiItem.js
function it(e) {
	let t;
	if (typeof e == "string") t = u(e);
	else {
		let r = x(e), i = e.length;
		for (let a = 0; a < i; a++) {
			let i = e[a];
			if (!n(i)) {
				t = u(i, r);
				break;
			}
		}
	}
	if (!t) throw new Ke({ signature: e });
	return t;
}
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/parseAbiParameters.js
function at(e) {
	let t = [];
	if (typeof e == "string") {
		let n = h(e), r = n.length;
		for (let e = 0; e < r; e++) t.push(a(n[e], { modifiers: ae }));
	} else {
		let r = x(e), i = e.length;
		for (let o = 0; o < i; o++) {
			let i = e[o];
			if (n(i)) continue;
			let s = h(i), c = s.length;
			for (let e = 0; e < c; e++) t.push(a(s[e], {
				modifiers: ae,
				structs: r
			}));
		}
	}
	if (t.length === 0) throw new ee({ params: e });
	return t;
}
// node_modules/viem/_esm/accounts/utils/publicKeyToAddress.js
function ot(e) {
	let t = P(`0x${e.substring(4)}`).substring(26);
	return nt(`0x${t}`);
}
// node_modules/viem/_esm/utils/abi/decodeEventLog.js
var st = "/docs/contract/decodeEventLog";
function ct(e) {
	let { abi: t, data: n, eventName: r, strict: i, topics: a } = e, o = i ?? !0, s = t.filter((e) => e.type === "event" && "name" in e), c = a[0], l = c ? s.find((e) => !e.anonymous && c === _e(Ee(e))) : void 0, u = l ? [l] : lt(s, a.length, r);
	if (u.length > 1) throw new pt(u.map((e) => e.name));
	let d = u[0];
	if (!d) throw c ? new te(c, { docsPath: st }) : new We({ docsPath: st });
	return dt({
		abiItem: d,
		argTopics: d.anonymous ? a : a.slice(1),
		data: n,
		strict: o
	});
}
function lt(e, t, n) {
	return (n ? e.filter((e) => e.name === n) : e.every((e) => e.anonymous) ? e : []).filter((e) => e.anonymous && ut(e) === t);
}
function ut(e) {
	return e.inputs?.filter((e) => e.indexed).length ?? 0;
}
function dt({ abiItem: e, argTopics: t, data: n, strict: i }) {
	let { name: a, inputs: o } = e, s = o?.some((e) => !("name" in e && e.name)), c = s ? [] : {}, l = o.map((e, t) => [e, t]).filter(([e]) => "indexed" in e && e.indexed), u = [];
	for (let n = 0; n < l.length; n++) {
		let [r, a] = l[n], o = t[n];
		if (o) c[s ? a : r.name || a] = ft({
			param: r,
			value: o
		});
		else {
			if (i) throw new b({
				abiItem: e,
				param: r
			});
			u.push([r, a]);
		}
	}
	let d = o.filter((e) => !("indexed" in e && e.indexed)), f = i ? d : [...u.map(([e]) => e), ...d];
	if (f.length > 0) {
		if (n && n !== "0x") try {
			let e = Te(f, n);
			if (e) {
				let t = 0;
				if (!i) for (let [n, r] of u) c[s ? r : n.name || r] = e[t++];
				if (s) for (let n = 0; n < o.length; n++) c[n] === void 0 && t < e.length && (c[n] = e[t++]);
				else for (let n = 0; n < d.length; n++) c[d[n].name] = e[t++];
			}
		} catch (t) {
			if (i) throw t instanceof Ce || t instanceof je ? new r({
				abiItem: e,
				data: n,
				params: f,
				size: B(n)
			}) : t;
		}
		else if (i) throw new r({
			abiItem: e,
			data: "0x",
			params: f,
			size: 0
		});
	}
	return {
		eventName: a,
		args: Object.values(c).length > 0 ? c : void 0
	};
}
function ft({ param: e, value: t }) {
	return e.type === "string" || e.type === "bytes" || e.type === "tuple" || e.type.match(/^(.*)\[(\d+)?\]$/) ? t : (Te([e], t) || [])[0];
}
var pt = class extends N {
	constructor(e) {
		let t = new Set(e).size === e.length;
		super("Ambiguous anonymous event log.", {
			docsPath: st,
			metaMessages: [
				`Matched ${e.map((e) => `\`${e}\``).join(", ")}.`,
				"These events take the same number of indexed topics.",
				t ? "Pass `eventName` to choose one." : "Pass an `abi` that holds only the event to decode."
			],
			name: "AbiEventAmbiguityError"
		});
	}
};
// node_modules/viem/_esm/utils/formatters/log.js
function mt(e, { args: t, eventName: n } = {}) {
	return {
		...e,
		blockHash: e.blockHash ? e.blockHash : null,
		blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
		blockTimestamp: e.blockTimestamp ? BigInt(e.blockTimestamp) : e.blockTimestamp === null ? null : void 0,
		logIndex: e.logIndex ? Number(e.logIndex) : null,
		transactionHash: e.transactionHash ? e.transactionHash : null,
		transactionIndex: e.transactionIndex ? Number(e.transactionIndex) : null,
		...n ? {
			args: t,
			eventName: n
		} : {}
	};
}
// node_modules/viem/_esm/utils/abi/parseEventLogs.js
function ht(e) {
	let { abi: t, args: n, logs: r, strict: i = !0 } = e, a = (() => {
		if (e.eventName) return Array.isArray(e.eventName) ? e.eventName : [e.eventName];
	})(), o = t.filter((e) => e.type === "event").map((e) => ({
		abi: e,
		selector: _e(e)
	})), s = a ? o.filter((e) => e.abi.anonymous && a.includes(e.abi.name)) : o.every((e) => e.abi.anonymous) ? o : [];
	return r.map((e) => {
		let t = typeof e.blockNumber == "string" ? mt(e) : e, r = o.filter((e) => !e.abi.anonymous && t.topics[0] === e.selector), c = (() => {
			if (r.length > 0) return a ? r.filter((e) => a.includes(e.abi.name)) : r;
			let e = s.filter((e) => (e.abi.inputs?.filter((e) => e.indexed).length ?? 0) === t.topics.length);
			return e.length === 1 ? e : [];
		})();
		if (c.length === 0) return null;
		let l, u;
		for (let e of c) try {
			l = ct({
				...t,
				abi: [e.abi],
				strict: !0
			}), u = e;
			break;
		} catch {}
		if (!l && !i) {
			let e = c[0];
			if (!e || e.abi.anonymous) return null;
			u = e;
			try {
				l = ct({
					data: t.data,
					topics: t.topics,
					abi: [u.abi],
					strict: !1
				});
			} catch {
				let e = u.abi.inputs?.some((e) => !("name" in e && e.name));
				l = {
					eventName: u.abi.name,
					args: e ? [] : {}
				};
			}
		}
		return !l || !u || a && !a.includes(l.eventName) || !gt({
			anonymous: u.abi.anonymous,
			args: l.args,
			inputs: u.abi.inputs,
			matchArgs: n,
			topics: t.topics
		}) ? null : {
			...l,
			...t
		};
	}).filter(Boolean);
}
function gt(e) {
	let { anonymous: t, args: n, inputs: r, matchArgs: i, topics: a } = e;
	if (!i) return !0;
	if (!n) return !1;
	let o = r.filter((e) => e.indexed).slice(0, t ? a.length : a.length - 1);
	function s(e, t, n) {
		try {
			if (e.type === "address") return f(t, n);
			if (o.includes(e) && (e.type === "string" || e.type === "bytes")) {
				let r = e.type === "string" ? Ye(t) : Qe(t);
				return P(r) === n;
			}
			return typeof t == "string" && typeof n == "string" && Ie.test(e.type) ? t.toLowerCase() === n.toLowerCase() : he.test(e.type) && (typeof t == "number" || typeof t == "bigint") && (typeof n == "number" || typeof n == "bigint") ? BigInt(t) === BigInt(n) : t === n;
		} catch {
			return !1;
		}
	}
	return Array.isArray(n) && Array.isArray(i) ? i.every((e, t) => {
		if (e == null) return !0;
		let i = r[t];
		return i ? (Array.isArray(e) ? e : [e]).some((e) => s(i, e, n[t])) : !1;
	}) : typeof n == "object" && !Array.isArray(n) && typeof i == "object" && !Array.isArray(i) && Object.entries(i).every(([e, t]) => {
		if (t == null) return !0;
		let i = r.find((t) => t.name === e);
		return i ? (Array.isArray(t) ? t : [t]).some((t) => s(i, t, n[e])) : !1;
	});
}
// node_modules/viem/_esm/utils/encoding/toRlp.js
function _t(e, t = "hex") {
	let n = vt(e), r = Pe(new Uint8Array(n.length));
	return n.encode(r), t === "hex" ? F(r.bytes) : r.bytes;
}
function vt(e) {
	return Array.isArray(e) ? yt(e.map((e) => vt(e))) : bt(e);
}
function yt(e) {
	let t = e.reduce((e, t) => e + t.length, 0), n = xt(t);
	return {
		length: t <= 55 ? 1 + t : 1 + n + t,
		encode(r) {
			t <= 55 ? r.pushByte(192 + t) : (r.pushByte(247 + n), n === 1 ? r.pushUint8(t) : n === 2 ? r.pushUint16(t) : n === 3 ? r.pushUint24(t) : r.pushUint32(t));
			for (let { encode: t } of e) t(r);
		}
	};
}
function bt(e) {
	let t = typeof e == "string" ? R(e) : e, n = xt(t.length);
	return {
		length: t.length === 1 && t[0] < 128 ? 1 : t.length <= 55 ? 1 + t.length : 1 + n + t.length,
		encode(e) {
			t.length === 1 && t[0] < 128 ? e.pushBytes(t) : t.length <= 55 ? (e.pushByte(128 + t.length), e.pushBytes(t)) : (e.pushByte(183 + n), n === 1 ? e.pushUint8(t.length) : n === 2 ? e.pushUint16(t.length) : n === 3 ? e.pushUint24(t.length) : e.pushUint32(t.length), e.pushBytes(t));
		}
	};
}
function xt(e) {
	if (e < 256) return 1;
	if (e < 2 ** 16) return 2;
	if (e < 2 ** 24) return 3;
	if (e < 2 ** 32) return 4;
	throw new N("Length is too large.");
}
// node_modules/viem/_esm/utils/authorization/hashAuthorization.js
function St(e) {
	let { chainId: t, nonce: n, to: r } = e, i = e.contractAddress ?? e.address, a = P(Ve(["0x05", _t([
		t ? I(t) : "0x",
		i,
		n ? I(n) : "0x"
	])]));
	return r === "bytes" ? R(a) : a;
}
// node_modules/viem/_esm/utils/signature/recoverPublicKey.js
async function Ct({ hash: e, signature: t }) {
	let n = qe(e) ? e : L(e), { secp256k1: r } = await import("./secp256k1-14dBUPIg.js").then((e) => e.n);
	return `0x${(() => {
		if (typeof t == "object" && "r" in t && "s" in t) {
			let { r: e, s: n, v: i, yParity: a } = t, o = a === void 0 && i !== void 0 && i >= 35n ? +(i % 2n == 0n) : wt(Number(a ?? i));
			return new r.Signature(Xe(e), Xe(n)).addRecoveryBit(o);
		}
		let e = qe(t) ? t : L(t);
		if (B(e) !== 65) throw Error("invalid signature length");
		let n = wt(z(`0x${e.slice(130)}`));
		return r.Signature.fromCompact(e.substring(2, 130)).addRecoveryBit(n);
	})().recoverPublicKey(n.substring(2)).toHex(!1)}`;
}
function wt(e) {
	if (e === 0 || e === 1) return e;
	if (e === 27) return 0;
	if (e === 28) return 1;
	throw Error("Invalid yParityOrV value");
}
// node_modules/viem/_esm/utils/signature/recoverAddress.js
async function Tt({ hash: e, signature: t }) {
	return ot(await Ct({
		hash: e,
		signature: t
	}));
}
// node_modules/viem/_esm/utils/authorization/recoverAuthorizationAddress.js
async function Et(e) {
	let { authorization: t } = e, n = e.signature ?? t;
	if (typeof n == "object" && typeof n.yParity == "number" && n.yParity !== 0 && n.yParity !== 1) throw new d({ yParity: BigInt(n.yParity) });
	return Tt({
		hash: St(t),
		signature: n
	});
}
// node_modules/viem/_esm/utils/blob/blobsToCommitments.js
function Dt(e) {
	let { kzg: t } = e, n = e.to ?? (typeof e.blobs[0] == "string" ? "hex" : "bytes"), r = typeof e.blobs[0] == "string" ? e.blobs.map((e) => R(e)) : e.blobs, i = [];
	for (let e of r) i.push(Uint8Array.from(t.blobToKzgCommitment(e)));
	return n === "bytes" ? i : i.map((e) => F(e));
}
// node_modules/viem/_esm/utils/blob/blobsToProofs.js
function Ot(e) {
	let { kzg: t } = e, n = e.to ?? (typeof e.blobs[0] == "string" ? "hex" : "bytes"), r = typeof e.blobs[0] == "string" ? e.blobs.map((e) => R(e)) : e.blobs, i = typeof e.commitments[0] == "string" ? e.commitments.map((e) => R(e)) : e.commitments, a = [];
	for (let e = 0; e < r.length; e++) {
		let n = r[e], o = i[e];
		a.push(Uint8Array.from(t.computeBlobKzgProof(n, o)));
	}
	return n === "bytes" ? a : a.map((e) => F(e));
}
// node_modules/viem/node_modules/@noble/hashes/esm/sha256.js
var kt = rt;
// node_modules/viem/_esm/utils/hash/sha256.js
function At(e, t) {
	let n = t || "hex", r = kt(qe(e, { strict: !1 }) ? Qe(e) : e);
	return n === "bytes" ? r : L(r);
}
// node_modules/viem/_esm/utils/blob/commitmentToVersionedHash.js
function jt(e) {
	let { commitment: t, version: n = 1 } = e, r = e.to ?? (typeof t == "string" ? "hex" : "bytes"), i = At(t, "bytes");
	return i.set([n], 0), r === "bytes" ? i : F(i);
}
// node_modules/viem/_esm/utils/blob/commitmentsToVersionedHashes.js
function Mt(e) {
	let { commitments: t, version: n } = e, r = e.to ?? (typeof t[0] == "string" ? "hex" : "bytes"), i = [];
	for (let e of t) i.push(jt({
		commitment: e,
		to: r,
		version: n
	}));
	return i;
}
// node_modules/viem/_esm/constants/blob.js
var Nt = 6, Pt = 4096, Ft = 32 * Pt, It = Ft * Nt - 1 - +Pt * Nt, Lt = class extends N {
	constructor({ maxSize: e, size: t }) {
		super("Blob size is too large.", {
			metaMessages: [`Max: ${e} bytes`, `Given: ${t} bytes`],
			name: "BlobSizeTooLargeError"
		});
	}
}, Rt = class extends N {
	constructor() {
		super("Blob data must not be empty.", { name: "EmptyBlobError" });
	}
}, zt = class extends N {
	constructor({ hash: e, size: t }) {
		super(`Versioned hash "${e}" size is invalid.`, {
			metaMessages: ["Expected: 32", `Received: ${t}`],
			name: "InvalidVersionedHashSizeError"
		});
	}
}, Bt = class extends N {
	constructor({ hash: e, version: t }) {
		super(`Versioned hash "${e}" version is invalid.`, {
			metaMessages: ["Expected: 1", `Received: ${t}`],
			name: "InvalidVersionedHashVersionError"
		});
	}
};
// node_modules/viem/_esm/utils/blob/toBlobs.js
function Vt(e) {
	let t = e.to ?? (typeof e.data == "string" ? "hex" : "bytes"), n = typeof e.data == "string" ? R(e.data) : e.data, r = B(n);
	if (!r) throw new Rt();
	if (r > 761855) throw new Lt({
		maxSize: It,
		size: r
	});
	let i = [], a = !0, o = 0;
	for (; a;) {
		let e = Pe(new Uint8Array(Ft)), t = 0;
		for (; t < Pt;) {
			let r = n.slice(o, o + 31);
			if (e.pushByte(0), e.pushBytes(r), r.length < 31) {
				e.pushByte(128), a = !1;
				break;
			}
			t++, o += 31;
		}
		i.push(e);
	}
	return t === "bytes" ? i.map((e) => e.bytes) : i.map((e) => F(e.bytes));
}
// node_modules/viem/_esm/utils/blob/toBlobSidecars.js
function Ht(e) {
	let { data: t, kzg: n, to: r } = e, i = e.blobs ?? Vt({
		data: t,
		to: r
	}), a = e.commitments ?? Dt({
		blobs: i,
		kzg: n,
		to: r
	}), o = e.proofs ?? Ot({
		blobs: i,
		commitments: a,
		kzg: n,
		to: r
	}), s = [];
	for (let e = 0; e < i.length; e++) s.push({
		blob: i[e],
		commitment: a[e],
		proof: o[e]
	});
	return s;
}
// node_modules/viem/_esm/utils/transaction/getTransactionType.js
function Ut(e) {
	if (e.type) return e.type;
	if (e.authorizationList !== void 0) return "eip7702";
	if (e.blobs !== void 0 || e.blobVersionedHashes !== void 0 || e.maxFeePerBlobGas !== void 0 || e.sidecars !== void 0) return "eip4844";
	if (e.maxFeePerGas !== void 0 || e.maxPriorityFeePerGas !== void 0) return "eip1559";
	if (e.gasPrice !== void 0) return e.accessList === void 0 ? "legacy" : "eip2930";
	throw new v({ transaction: e });
}
// node_modules/viem/_esm/errors/rpc.js
var Wt = -1, V = class extends N {
	constructor(e, { code: t, docsPath: n, metaMessages: r, name: i, shortMessage: a }) {
		super(a, {
			cause: e,
			docsPath: n,
			metaMessages: r || e?.metaMessages,
			name: i || "RpcError"
		}), Object.defineProperty(this, "code", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.name = i || e.name, this.code = e instanceof de ? e.code : t ?? Wt;
	}
}, H = class extends V {
	constructor(e, t) {
		super(e, t), Object.defineProperty(this, "data", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.data = t.data;
	}
}, Gt = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "ParseRpcError",
			shortMessage: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
		});
	}
};
Object.defineProperty(Gt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32700
});
var Kt = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "InvalidRequestRpcError",
			shortMessage: "JSON is not a valid request object."
		});
	}
};
Object.defineProperty(Kt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32600
});
var qt = class e extends V {
	constructor(t, { method: n } = {}) {
		super(t, {
			code: e.code,
			name: "MethodNotFoundRpcError",
			shortMessage: `The method${n ? ` "${n}"` : ""} does not exist / is not available.`
		});
	}
};
Object.defineProperty(qt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32601
});
var Jt = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "InvalidParamsRpcError",
			shortMessage: "Invalid parameters were provided to the RPC method.\nDouble check you have provided the correct parameters."
		});
	}
};
Object.defineProperty(Jt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32602
});
var Yt = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "InternalRpcError",
			shortMessage: "An internal error was received."
		});
	}
};
Object.defineProperty(Yt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32603
});
var Xt = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "InvalidInputRpcError",
			shortMessage: "Missing or invalid parameters.\nDouble check you have provided the correct parameters."
		});
	}
};
Object.defineProperty(Xt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32e3
});
var Zt = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "ResourceNotFoundRpcError",
			shortMessage: "Requested resource not found."
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "ResourceNotFoundRpcError"
		});
	}
};
Object.defineProperty(Zt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32001
});
var Qt = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "ResourceUnavailableRpcError",
			shortMessage: "Requested resource not available."
		});
	}
};
Object.defineProperty(Qt, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32002
});
var $t = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "TransactionRejectedRpcError",
			shortMessage: "Transaction creation failed."
		});
	}
};
Object.defineProperty($t, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32003
});
var en = class e extends V {
	constructor(t, { method: n } = {}) {
		super(t, {
			code: e.code,
			name: "MethodNotSupportedRpcError",
			shortMessage: `Method${n ? ` "${n}"` : ""} is not supported.`
		});
	}
};
Object.defineProperty(en, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32004
});
var tn = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "LimitExceededRpcError",
			shortMessage: "Request exceeds defined limit."
		});
	}
};
Object.defineProperty(tn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32005
});
var nn = class e extends V {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "JsonRpcVersionUnsupportedError",
			shortMessage: "Version of JSON-RPC protocol is not supported."
		});
	}
};
Object.defineProperty(nn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: -32006
});
var rn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "UserRejectedRequestError",
			shortMessage: "User rejected the request."
		});
	}
};
Object.defineProperty(rn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 4001
});
var an = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "UnauthorizedProviderError",
			shortMessage: "The requested method and/or account has not been authorized by the user."
		});
	}
};
Object.defineProperty(an, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 4100
});
var on = class e extends H {
	constructor(t, { method: n } = {}) {
		super(t, {
			code: e.code,
			name: "UnsupportedProviderMethodError",
			shortMessage: `The Provider does not support the requested method${n ? ` " ${n}"` : ""}.`
		});
	}
};
Object.defineProperty(on, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 4200
});
var sn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "ProviderDisconnectedError",
			shortMessage: "The Provider is disconnected from all chains."
		});
	}
};
Object.defineProperty(sn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 4900
});
var cn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "ChainDisconnectedError",
			shortMessage: "The Provider is not connected to the requested chain."
		});
	}
};
Object.defineProperty(cn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 4901
});
var ln = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "SwitchChainError",
			shortMessage: "An error occurred when attempting to switch chain."
		});
	}
};
Object.defineProperty(ln, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 4902
});
var un = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "UnsupportedNonOptionalCapabilityError",
			shortMessage: "This Wallet does not support a capability that was not marked as optional."
		});
	}
};
Object.defineProperty(un, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 5700
});
var dn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "UnsupportedChainIdError",
			shortMessage: "This Wallet does not support the requested chain ID."
		});
	}
};
Object.defineProperty(dn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 5710
});
var fn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "DuplicateIdError",
			shortMessage: "There is already a bundle submitted with this ID."
		});
	}
};
Object.defineProperty(fn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 5720
});
var pn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "UnknownBundleIdError",
			shortMessage: "This bundle id is unknown / has not been submitted"
		});
	}
};
Object.defineProperty(pn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 5730
});
var mn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "BundleTooLargeError",
			shortMessage: "The call bundle is too large for the Wallet to process."
		});
	}
};
Object.defineProperty(mn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 5740
});
var hn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "AtomicReadyWalletRejectedUpgradeError",
			shortMessage: "The Wallet can support atomicity after an upgrade, but the user rejected the upgrade."
		});
	}
};
Object.defineProperty(hn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 5750
});
var gn = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "AtomicityNotSupportedError",
			shortMessage: "The wallet does not support atomic execution but the request requires it."
		});
	}
};
Object.defineProperty(gn, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 5760
});
var _n = class e extends H {
	constructor(t) {
		super(t, {
			code: e.code,
			name: "WalletConnectSessionSettlementError",
			shortMessage: "WalletConnect session settlement failed."
		});
	}
};
Object.defineProperty(_n, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 7e3
});
var vn = class extends V {
	constructor(e) {
		super(e, {
			name: "UnknownRpcError",
			shortMessage: "An unknown RPC error occurred."
		});
	}
}, yn = 3;
function bn(e, { abi: t, address: n, args: r, docsPath: i, functionName: a, sender: o }) {
	let s = e instanceof Ge ? e : e instanceof N ? e.walk((e) => typeof e == "object" && !!e && "data" in e) || e.walk() : {}, { code: c, data: l, details: u, message: d, shortMessage: f } = s, p = e instanceof Se ? new Ue({
		functionName: a,
		cause: e
	}) : [yn, Yt.code].includes(c) && (l || u || d || f) || c === Xt.code && u === "execution reverted" && l ? new ue({
		abi: t,
		data: typeof l == "object" ? l.data : l,
		functionName: a,
		message: s instanceof de ? u : f ?? d,
		cause: e
	}) : e;
	return new xe(p, {
		abi: t,
		args: r,
		contractAddress: n,
		docsPath: i,
		functionName: a,
		sender: o
	});
}
// node_modules/viem/_esm/errors/estimateGas.js
var xn = class extends N {
	constructor(e, { account: t, docsPath: n, chain: r, data: i, gas: a, gasPrice: o, maxFeePerGas: s, maxPriorityFeePerGas: l, nonce: u, to: d, value: f }) {
		let p = c({
			from: t?.address,
			to: d,
			value: f !== void 0 && `${oe(f)} ${r?.nativeCurrency?.symbol || "ETH"}`,
			data: i,
			gas: a,
			gasPrice: o !== void 0 && `${E(o)} gwei`,
			maxFeePerGas: s !== void 0 && `${E(s)} gwei`,
			maxPriorityFeePerGas: l !== void 0 && `${E(l)} gwei`,
			nonce: u
		});
		super(e.shortMessage, {
			cause: e,
			docsPath: n,
			metaMessages: [
				...e.metaMessages ? [...e.metaMessages, " "] : [],
				"Estimate Gas Arguments:",
				p
			].filter(Boolean),
			name: "EstimateGasExecutionError"
		}), Object.defineProperty(this, "cause", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.cause = e;
	}
};
// node_modules/viem/_esm/utils/errors/getEstimateGasError.js
function Sn(e, { docsPath: t, ...n }) {
	return new xn((() => {
		let t = ye(e, n);
		return t instanceof ne ? e : t;
	})(), {
		docsPath: t,
		...n
	});
}
// node_modules/viem/_esm/utils/errors/getTransactionError.js
function Cn(e, { docsPath: t, ...n }) {
	let r = (() => {
		let t = ye(e, n);
		return t instanceof ne ? e : t;
	})();
	return new g(r, {
		docsPath: t,
		...n
	});
}
// node_modules/viem/_esm/utils/formatters/transaction.js
var wn = {
	"0x0": "legacy",
	"0x1": "eip2930",
	"0x2": "eip1559",
	"0x3": "eip4844",
	"0x4": "eip7702"
};
function U(e, t) {
	let n = {
		...e,
		blockHash: e.blockHash ? e.blockHash : null,
		blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
		...e.blockTimestamp != null && { blockTimestamp: BigInt(e.blockTimestamp) },
		chainId: e.chainId ? z(e.chainId) : void 0,
		gas: e.gas ? BigInt(e.gas) : void 0,
		gasPrice: e.gasPrice ? BigInt(e.gasPrice) : void 0,
		maxFeePerBlobGas: e.maxFeePerBlobGas ? BigInt(e.maxFeePerBlobGas) : void 0,
		maxFeePerGas: e.maxFeePerGas ? BigInt(e.maxFeePerGas) : void 0,
		maxPriorityFeePerGas: e.maxPriorityFeePerGas ? BigInt(e.maxPriorityFeePerGas) : void 0,
		nonce: e.nonce ? z(e.nonce) : void 0,
		to: e.to ? e.to : null,
		transactionIndex: e.transactionIndex ? Number(e.transactionIndex) : null,
		type: e.type ? wn[e.type] : void 0,
		typeHex: e.type ? e.type : void 0,
		value: e.value ? BigInt(e.value) : void 0,
		v: e.v ? BigInt(e.v) : void 0
	};
	return e.authorizationList && (n.authorizationList = En(e.authorizationList)), n.yParity = (() => {
		if (e.yParity) return Number(e.yParity);
		if (typeof n.v == "bigint") {
			if (n.v === 0n || n.v === 27n) return 0;
			if (n.v === 1n || n.v === 28n) return 1;
			if (n.v >= 35n) return +(n.v % 2n == 0n);
		}
	})(), n.type === "legacy" && (delete n.accessList, delete n.maxFeePerBlobGas, delete n.maxFeePerGas, delete n.maxPriorityFeePerGas, delete n.yParity), n.type === "eip2930" && (delete n.maxFeePerBlobGas, delete n.maxFeePerGas, delete n.maxPriorityFeePerGas), n.type === "eip1559" && delete n.maxFeePerBlobGas, n;
}
var Tn = /*#__PURE__*/ De("transaction", U);
function En(e) {
	return e.map((e) => ({
		address: e.address,
		chainId: Number(e.chainId),
		nonce: Number(e.nonce),
		r: e.r,
		s: e.s,
		yParity: Number(e.yParity)
	}));
}
// node_modules/viem/_esm/utils/formatters/block.js
function Dn(e, t) {
	let n = (e.transactions ?? []).map((e) => typeof e == "string" ? e : U(e));
	return {
		...e,
		baseFeePerGas: e.baseFeePerGas ? BigInt(e.baseFeePerGas) : null,
		blobGasUsed: e.blobGasUsed ? BigInt(e.blobGasUsed) : void 0,
		difficulty: e.difficulty ? BigInt(e.difficulty) : void 0,
		excessBlobGas: e.excessBlobGas ? BigInt(e.excessBlobGas) : void 0,
		gasLimit: e.gasLimit ? BigInt(e.gasLimit) : void 0,
		gasUsed: e.gasUsed ? BigInt(e.gasUsed) : void 0,
		hash: e.hash ? e.hash : null,
		logsBloom: e.logsBloom ? e.logsBloom : null,
		nonce: e.nonce ? e.nonce : null,
		number: e.number ? BigInt(e.number) : null,
		size: e.size ? BigInt(e.size) : void 0,
		timestamp: e.timestamp ? BigInt(e.timestamp) : void 0,
		transactions: n,
		totalDifficulty: e.totalDifficulty ? BigInt(e.totalDifficulty) : null
	};
}
// node_modules/viem/_esm/utils/getAction.js
function W(e, t, n) {
	let r = e[t.name];
	if (typeof r == "function") return r;
	let i = e[n];
	return typeof i == "function" ? i : (n) => t(e, n);
}
// node_modules/viem/_esm/actions/public/getTransactionCount.js
async function On(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a }) {
	let o = Ae({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	}), s = await e.request({
		method: "eth_getTransactionCount",
		params: [t, o]
	}, { dedupe: typeof r == "bigint" || n !== void 0 });
	return z(s);
}
// node_modules/viem/_esm/constants/strings.js
var kn = "Ethereum Signed Message:\n";
// node_modules/viem/_esm/utils/signature/toPrefixedMessage.js
function An(e) {
	let t = typeof e == "string" ? et(e) : typeof e.raw == "string" ? e.raw : F(e.raw), n = et(`${kn}${B(t)}`);
	return Oe([n, t]);
}
// node_modules/viem/_esm/utils/signature/hashMessage.js
function jn(e, t) {
	return P(An(e), t);
}
// node_modules/viem/_esm/errors/typedData.js
var Mn = class extends N {
	constructor({ domain: e }) {
		super(`Invalid domain "${ce(e)}".`, { metaMessages: ["Must be a valid EIP-712 domain."] });
	}
}, Nn = class extends N {
	constructor({ primaryType: e, types: t }) {
		super(`Invalid primary type \`${e}\` must be one of \`${JSON.stringify(Object.keys(t))}\`.`, {
			docsPath: "/api/glossary/Errors#typeddatainvalidprimarytypeerror",
			metaMessages: ["Check that the primary type is a key in `types`."]
		});
	}
}, Pn = class extends N {
	constructor({ type: e }) {
		super(`Struct type "${e}" is invalid.`, {
			metaMessages: ["Struct type must contain only letters, digits, \"_\", \"$\" and \":\", and must not be a Solidity type."],
			name: "InvalidStructTypeError"
		});
	}
}, Fn = class extends N {
	constructor({ type: e }) {
		let t = /^u?int(\[[0-9]*\])*$/.test(e);
		super(`Type "${e}" is not a valid EIP-712 type.`, {
			metaMessages: t ? [`Use "${e.replace(/^(u?int)/, "$&256")}" instead.`] : void 0,
			name: "InvalidTypedDataTypeError"
		});
	}
};
// node_modules/viem/_esm/utils/typedData.js
function In(e) {
	let { domain: t, message: n, primaryType: r, types: i } = e, a = (e, t) => {
		let n = { ...t };
		for (let t of e) {
			let { name: e, type: r } = t;
			r === "address" && (n[e] = n[e].toLowerCase());
		}
		return n;
	}, o = !i.EIP712Domain || !t ? {} : a(i.EIP712Domain, t), s = (() => {
		if (r !== "EIP712Domain") return a(i[r], n);
	})();
	return ce({
		domain: o,
		message: s,
		primaryType: r,
		types: i
	});
}
function Ln(e) {
	let { domain: t, message: n, primaryType: r, types: a } = e, o = (e, t) => {
		for (let n of e) {
			let { name: e, type: r } = n, s = t[e], c = r.match(he);
			if (c && (typeof s == "number" || typeof s == "bigint")) {
				let [e, t, n] = c;
				I(s, {
					signed: t === "int",
					size: Number.parseInt(n, 10) / 8
				});
			}
			if (r === "address" && typeof s == "string" && !tt(s)) throw new Je({ address: s });
			let l = r.match(Ie);
			if (l) {
				let [e, t] = l;
				if (t && B(s) !== Number.parseInt(t, 10)) throw new i({
					expectedSize: Number.parseInt(t, 10),
					givenSize: B(s)
				});
			}
			Object.hasOwn(a, r) && o(a[r], s);
		}
	};
	for (let e of Object.keys(a)) Vn(e);
	for (let e of Object.values(a)) for (let t of e ?? []) zn(t.type, a);
	if (a.EIP712Domain && t) {
		if (typeof t != "object") throw new Mn({ domain: t });
		o(a.EIP712Domain, t);
	}
	if (r !== "EIP712Domain") {
		if (a[r]) o(a[r], n);
		else throw new Nn({
			primaryType: r,
			types: a
		});
	}
}
function Rn({ domain: e }) {
	return [
		typeof e?.name == "string" && {
			name: "name",
			type: "string"
		},
		typeof e?.version == "string" && {
			name: "version",
			type: "string"
		},
		(typeof e?.chainId == "number" || typeof e?.chainId == "bigint") && {
			name: "chainId",
			type: "uint256"
		},
		e?.verifyingContract && {
			name: "verifyingContract",
			type: "address"
		},
		e?.salt && {
			name: "salt",
			type: "bytes32"
		}
	].filter(Boolean);
}
function zn(e, t) {
	let n = e.replace(/(\[[0-9]*\])+$/, "");
	if (n === "int" || n === "uint" || !Object.hasOwn(t, n) && !Bn(n)) throw new Fn({ type: e });
}
function Bn(e) {
	return e === "address" || e === "bool" || e === "string" || Ie.test(e) || he.test(e);
}
function Vn(e) {
	if (!/^[A-Za-z0-9_$:]+$/.test(e) || e === "address" || e === "bool" || e === "string" || /^(u?int|bytes)[0-9]*$/.test(e)) throw new Pn({ type: e });
}
// node_modules/viem/_esm/utils/signature/hashTypedData.js
function Hn(e) {
	let { domain: t = {}, message: n, primaryType: r } = e, i = {
		EIP712Domain: Rn({ domain: t }),
		...e.types
	};
	Ln({
		domain: t,
		message: n,
		primaryType: r,
		types: i
	});
	let a = ["0x1901"];
	return t && a.push(Un({
		domain: t,
		types: i
	})), r !== "EIP712Domain" && a.push(Wn({
		data: n,
		primaryType: r,
		types: i
	})), P(Oe(a));
}
function Un({ domain: e, types: t }) {
	return Wn({
		data: e,
		primaryType: "EIP712Domain",
		types: t
	});
}
function Wn({ data: e, primaryType: t, types: n }) {
	let r = Gn({
		data: e,
		primaryType: t,
		types: n
	});
	return P(r);
}
function Gn({ data: e, primaryType: t, types: n }) {
	let r = [{ type: "bytes32" }], i = [Kn({
		primaryType: t,
		types: n
	})];
	for (let a of n[t]) {
		let [t, o] = Yn({
			types: n,
			name: a.name,
			type: a.type,
			value: e[a.name]
		});
		r.push(t), i.push(o);
	}
	return fe(r, i);
}
function Kn({ primaryType: e, types: t }) {
	let n = L(qn({
		primaryType: e,
		types: t
	}));
	return P(n);
}
function qn({ primaryType: e, types: t }) {
	let n = "", r = Jn({
		primaryType: e,
		types: t
	});
	r.delete(e);
	let i = [e, ...Array.from(r).sort()];
	for (let e of i) n += `${e}(${t[e].map(({ name: e, type: t }) => `${t} ${e}`).join(",")})`;
	return n;
}
function Jn({ primaryType: e, types: t }, n = /* @__PURE__ */ new Set()) {
	let r = e.replace(/(\[[0-9]*\])+$/, "");
	if (n.has(r) || t[r] === void 0) return n;
	n.add(r);
	for (let e of t[r]) Jn({
		primaryType: e.type,
		types: t
	}, n);
	return n;
}
function Yn({ types: e, name: t, type: n, value: r }) {
	if (e[n] !== void 0) return [{ type: "bytes32" }, P(Gn({
		data: r,
		primaryType: n,
		types: e
	}))];
	if (n === "bytes") return [{ type: "bytes32" }, P(r)];
	if (n === "string") return [{ type: "bytes32" }, P(L(r))];
	if (n.lastIndexOf("]") === n.length - 1) {
		let i = n.slice(0, n.lastIndexOf("[")), a = r.map((n) => Yn({
			name: t,
			type: i,
			types: e,
			value: n
		}));
		return [{ type: "bytes32" }, P(fe(a.map(([e]) => e), a.map(([, e]) => e)))];
	}
	return [{ type: n }, r];
}
// node_modules/viem/node_modules/ox/_esm/core/internal/lru.js
var Xn = class extends Map {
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
}, Zn = {
	checksum: /*#__PURE__*/ new Xn(8192),
	signatureHash: /*#__PURE__*/ new Xn(8192)
}, Qn = Zn.checksum;
// node_modules/viem/node_modules/ox/_esm/core/Hash.js
function G(e, t = {}) {
	let { as: n = typeof e == "string" ? "Hex" : "Bytes" } = t, r = $e(ve(e));
	return n === "Bytes" ? r : M(r);
}
function $n(e, t = {}) {
	let { as: n = typeof e == "string" ? "Hex" : "Bytes" } = t, r = kt(ve(e));
	return n === "Bytes" ? r : M(r);
}
function er(e) {
	return e.length === 66 && S(e, { strict: !0 });
}
// node_modules/viem/node_modules/ox/_esm/core/PublicKey.js
function tr(e, t = {}) {
	let { compressed: n } = t, { prefix: r, x: i, y: a } = e;
	if (n === !1 || typeof i == "bigint" && typeof a == "bigint") {
		if (r !== 4) throw new cr({
			prefix: r,
			cause: new ur()
		});
	} else if (n === !0 || typeof i == "bigint" && a === void 0) {
		if (r !== 3 && r !== 2) throw new cr({
			prefix: r,
			cause: new lr()
		});
	} else throw new sr({ publicKey: e });
}
function nr(e) {
	let t = (() => {
		if (S(e)) return ir(e);
		if (ge(e)) return rr(e);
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
	return tr(t), t;
}
function rr(e) {
	return ir(M(e));
}
function ir(e) {
	if (e.length !== 132 && e.length !== 130 && e.length !== 68) throw new dr({ publicKey: e });
	return e.length === 130 ? {
		prefix: 4,
		x: BigInt(j(e, 0, 32)),
		y: BigInt(j(e, 32, 64))
	} : e.length === 132 ? {
		prefix: Number(j(e, 0, 1)),
		x: BigInt(j(e, 1, 33)),
		y: BigInt(j(e, 33, 65))
	} : {
		prefix: Number(j(e, 0, 1)),
		x: BigInt(j(e, 1, 33))
	};
}
function ar(e, t = {}) {
	return ze(or(e, t));
}
function or(e, n = {}) {
	tr(e);
	let { prefix: r, x: i, y: a } = e, { includePrefix: o = !0 } = n;
	return l(o ? t(r, { size: 1 }) : "0x", t(i, { size: 32 }), typeof a == "bigint" ? t(a, { size: 32 }) : "0x");
}
var sr = class extends A {
	constructor({ publicKey: e }) {
		super(`Value \`${be(e)}\` is not a valid public key.`, { metaMessages: [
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
}, cr = class extends A {
	constructor({ prefix: e, cause: t }) {
		super(`Prefix "${e}" is invalid.`, { cause: t }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidPrefixError"
		});
	}
}, lr = class extends A {
	constructor() {
		super("Prefix must be 2 or 3 for compressed public keys."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidCompressedPrefixError"
		});
	}
}, ur = class extends A {
	constructor() {
		super("Prefix must be 4 for uncompressed public keys."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidUncompressedPrefixError"
		});
	}
}, dr = class extends A {
	constructor({ publicKey: e }) {
		super(`Value \`${e}\` is an invalid public key size.`, { metaMessages: ["Expected: 33 bytes (compressed + prefix), 64 bytes (uncompressed) or 65 bytes (uncompressed + prefix).", `Received ${p(m(e))} bytes.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidSerializedSizeError"
		});
	}
}, fr = /^0x[a-fA-F0-9]{40}$/;
function K(e, t = {}) {
	let { strict: n = !0 } = t;
	if (!fr.test(e)) throw new _r({
		address: e,
		cause: new vr()
	});
	if (n) {
		if (e.toLowerCase() === e) return;
		if (q(e) !== e) throw new _r({
			address: e,
			cause: new yr()
		});
	}
}
function q(e) {
	if (Qn.has(e)) return Qn.get(e);
	K(e, { strict: !1 });
	let t = e.substring(2).toLowerCase(), n = G(Me(t), { as: "Bytes" }), r = t.split("");
	for (let e = 0; e < 40; e += 2) n[e >> 1] >> 4 >= 8 && r[e] && (r[e] = r[e].toUpperCase()), (n[e >> 1] & 15) >= 8 && r[e + 1] && (r[e + 1] = r[e + 1].toUpperCase());
	let i = `0x${r.join("")}`;
	return Qn.set(e, i), i;
}
function pr(e, t = {}) {
	let { checksum: n = !1 } = t;
	return K(e), n ? q(e) : e;
}
function mr(e, t = {}) {
	return pr(`0x${G(`0x${or(e).slice(4)}`).substring(26)}`, t);
}
function hr(e, t) {
	return K(e, { strict: !1 }), K(t, { strict: !1 }), e.toLowerCase() === t.toLowerCase();
}
function gr(e, t = {}) {
	let { strict: n = !0 } = t ?? {};
	try {
		return K(e, { strict: n }), !0;
	} catch {
		return !1;
	}
}
var _r = class extends A {
	constructor({ address: e, cause: t }) {
		super(`Address "${e}" is invalid.`, { cause: t }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidAddressError"
		});
	}
}, vr = class extends A {
	constructor() {
		super("Address is not a 20 byte (40 hexadecimal character) value."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidInputError"
		});
	}
}, yr = class extends A {
	constructor() {
		super("Address does not match its checksum counterpart."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidChecksumError"
		});
	}
}, br = /^(.*)\[([0-9]*)\]$/, xr = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, Sr = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
2n ** (8n - 1n) - 1n, 2n ** (16n - 1n) - 1n, 2n ** (24n - 1n) - 1n, 2n ** (32n - 1n) - 1n, 2n ** (40n - 1n) - 1n, 2n ** (48n - 1n) - 1n, 2n ** (56n - 1n) - 1n, 2n ** (64n - 1n) - 1n, 2n ** (72n - 1n) - 1n, 2n ** (80n - 1n) - 1n, 2n ** (88n - 1n) - 1n, 2n ** (96n - 1n) - 1n, 2n ** (104n - 1n) - 1n, 2n ** (112n - 1n) - 1n, 2n ** (120n - 1n) - 1n, 2n ** (128n - 1n) - 1n, 2n ** (136n - 1n) - 1n, 2n ** (144n - 1n) - 1n, 2n ** (152n - 1n) - 1n, 2n ** (160n - 1n) - 1n, 2n ** (168n - 1n) - 1n, 2n ** (176n - 1n) - 1n, 2n ** (184n - 1n) - 1n, 2n ** (192n - 1n) - 1n, 2n ** (200n - 1n) - 1n, 2n ** (208n - 1n) - 1n, 2n ** (216n - 1n) - 1n, 2n ** (224n - 1n) - 1n, 2n ** (232n - 1n) - 1n, 2n ** (240n - 1n) - 1n, 2n ** (248n - 1n) - 1n, 2n ** (256n - 1n) - 1n, -(2n ** (8n - 1n)), -(2n ** (16n - 1n)), -(2n ** (24n - 1n)), -(2n ** (32n - 1n)), -(2n ** (40n - 1n)), -(2n ** (48n - 1n)), -(2n ** (56n - 1n)), -(2n ** (64n - 1n)), -(2n ** (72n - 1n)), -(2n ** (80n - 1n)), -(2n ** (88n - 1n)), -(2n ** (96n - 1n)), -(2n ** (104n - 1n)), -(2n ** (112n - 1n)), -(2n ** (120n - 1n)), -(2n ** (128n - 1n)), -(2n ** (136n - 1n)), -(2n ** (144n - 1n)), -(2n ** (152n - 1n)), -(2n ** (160n - 1n)), -(2n ** (168n - 1n)), -(2n ** (176n - 1n)), -(2n ** (184n - 1n)), -(2n ** (192n - 1n)), -(2n ** (200n - 1n)), -(2n ** (208n - 1n)), -(2n ** (216n - 1n)), -(2n ** (224n - 1n)), -(2n ** (232n - 1n)), -(2n ** (240n - 1n)), -(2n ** (248n - 1n)), -(2n ** (256n - 1n));
var Cr = 2n ** 256n - 1n;
// node_modules/viem/node_modules/ox/_esm/core/internal/abiParameters.js
function J(e, t, n) {
	let { checksumAddress: r, staticPosition: i } = n, a = Y(t.type);
	if (a) {
		let [n, o] = a;
		return Dr(e, {
			...t,
			type: o
		}, {
			checksumAddress: r,
			length: n,
			staticPosition: i
		});
	}
	if (t.type === "tuple") return jr(e, t, {
		checksumAddress: r,
		staticPosition: i
	});
	if (t.type === "address") return Er(e, { checksum: r });
	if (t.type === "bool") return Or(e);
	if (t.type.startsWith("bytes")) return kr(e, t, { staticPosition: i });
	if (t.type.startsWith("uint") || t.type.startsWith("int")) return Ar(e, t);
	if (t.type === "string") return Mr(e, { staticPosition: i });
	throw new ai(t.type);
}
var wr = 32, Tr = 32;
function Er(e, t = {}) {
	let { checksum: n = !1 } = t, r = e.readBytes(32);
	for (let e = 0; e < 12; e++) if (r[e] !== 0) throw new _r({
		address: M(r),
		cause: new vr()
	});
	return [((e) => n ? q(e) : e)(M(pe(r, -20))), 32];
}
function Dr(e, t, n) {
	let { checksumAddress: r, length: i, staticPosition: a } = n;
	if (i === null) {
		let n = a + O(e.readBytes(Tr)), i = n + wr;
		e.setPosition(n);
		let o = O(e.readBytes(wr)), s = X(t), c = 0, l = [];
		for (let n = 0; n < o; ++n) {
			e.setPosition(i + (s ? n * 32 : c));
			let [a, o] = J(e, t, {
				checksumAddress: r,
				staticPosition: i
			});
			c += o, l.push(a), o === 0 && (e.assertReadLimit(), e._touch());
		}
		return e.setPosition(a + 32), [l, 32];
	}
	if (X(t)) {
		let n = a + O(e.readBytes(Tr)), o = [];
		for (let a = 0; a < i; ++a) {
			e.setPosition(n + a * 32);
			let [i] = J(e, t, {
				checksumAddress: r,
				staticPosition: n
			});
			o.push(i);
		}
		return e.setPosition(a + 32), [o, 32];
	}
	let o = 0, s = [];
	for (let n = 0; n < i; ++n) {
		let [n, i] = J(e, t, {
			checksumAddress: r,
			staticPosition: a + o
		});
		o += i, s.push(n), i === 0 && (e.assertReadLimit(), e._touch());
	}
	return [s, o];
}
function Or(e) {
	return [Le(e.readBytes(32), { size: 32 }), 32];
}
function kr(e, t, { staticPosition: n }) {
	let [r, i] = t.type.split("bytes");
	if (!i) {
		let t = O(e.readBytes(32));
		e.setPosition(n + t);
		let r = O(e.readBytes(32));
		if (r === 0) return e.setPosition(n + 32), ["0x", 32];
		let i = e.readBytes(r);
		return e.setPosition(n + 32), [M(i), 32];
	}
	return [M(e.readBytes(Number.parseInt(i, 10), 32)), 32];
}
function Ar(e, t) {
	let n = t.type.startsWith("int"), r = Number.parseInt(t.type.split("int")[1] || "256", 10), i = Ne(e.readBytes(32), { signed: n });
	if (r < 256) {
		let e = (1n << BigInt(n ? r - 1 : r)) - 1n, t = n ? -e - 1n : 0n;
		if (i > e || i < t) throw new y({
			max: e.toString(),
			min: t.toString(),
			signed: n,
			size: r / 8,
			value: i.toString()
		});
	}
	return [r > 48 ? i : Number(i), 32];
}
function jr(e, t, n) {
	let { checksumAddress: r, staticPosition: i } = n, a = t.components.length === 0 || t.components.some(({ name: e }) => !e), o = a ? [] : {}, s = 0;
	if (X(t)) {
		let n = i + O(e.readBytes(Tr));
		for (let i = 0; i < t.components.length; ++i) {
			let c = t.components[i];
			e.setPosition(n + s);
			let [l, u] = J(e, c, {
				checksumAddress: r,
				staticPosition: n
			});
			s += u, o[a ? i : c?.name] = l;
		}
		return e.setPosition(i + 32), [o, 32];
	}
	for (let n = 0; n < t.components.length; ++n) {
		let c = t.components[n], [l, u] = J(e, c, {
			checksumAddress: r,
			staticPosition: i
		});
		o[a ? n : c?.name] = l, s += u;
	}
	return [o, s];
}
function Mr(e, { staticPosition: t }) {
	let n = t + O(e.readBytes(32));
	e.setPosition(n);
	let r = O(e.readBytes(32));
	if (r === 0) return e.setPosition(t + 32), ["", 32];
	let i = e.readBytes(r, 32), a = ke(He(i));
	return e.setPosition(t + 32), [a, 32];
}
function Nr({ checksumAddress: e, parameters: t, values: n }) {
	let r = [];
	for (let i = 0; i < t.length; i++) r.push(Pr({
		checksumAddress: e,
		parameter: t[i],
		value: n[i]
	}));
	return r;
}
function Pr({ checksumAddress: e = !1, parameter: t, value: n }) {
	let r = t, i = Y(r.type);
	if (i) {
		let [t, a] = i;
		return Lr(n, {
			checksumAddress: e,
			length: t,
			parameter: {
				...r,
				type: a
			}
		});
	}
	if (r.type === "tuple") return Hr(n, {
		checksumAddress: e,
		parameter: r
	});
	if (r.type === "address") return Ir(n, { checksum: e });
	if (r.type === "bool") return zr(n);
	if (r.type.startsWith("uint") || r.type.startsWith("int")) {
		let e = r.type.startsWith("int"), [, , t = "256"] = Sr.exec(r.type) ?? [];
		return Br(n, {
			signed: e,
			size: Number(t)
		});
	}
	if (r.type.startsWith("bytes")) return Rr(n, { type: r.type });
	if (r.type === "string") return Vr(n);
	throw new ai(r.type);
}
function Fr(e) {
	let n = 0;
	for (let t = 0; t < e.length; t++) {
		let { dynamic: r, encoded: i } = e[t];
		n += r ? 32 : p(i);
	}
	let r = [], i = [], a = 0;
	for (let o = 0; o < e.length; o++) {
		let { dynamic: s, encoded: c } = e[o];
		s ? (r.push(t(n + a, { size: 32 })), i.push(c), a += p(c)) : r.push(c);
	}
	return l(...r, ...i);
}
function Ir(e, t) {
	let { checksum: n = !1 } = t;
	return K(e, { strict: n }), {
		dynamic: !1,
		encoded: T(e.toLowerCase())
	};
}
function Lr(e, n) {
	let { checksumAddress: r, length: i, parameter: a } = n, o = i === null;
	if (!Array.isArray(e)) throw new ii(e);
	if (!o && e.length !== i) throw new ti({
		expectedLength: i,
		givenLength: e.length,
		type: `${a.type}[${i}]`
	});
	let s = e.length === 0 && X(a), c = [];
	for (let t = 0; t < e.length; t++) {
		let n = Pr({
			checksumAddress: r,
			parameter: a,
			value: e[t]
		});
		n.dynamic && (s = !0), c.push(n);
	}
	if (o || s) {
		let e = Fr(c);
		if (o) {
			let n = t(c.length, { size: 32 });
			return {
				dynamic: !0,
				encoded: c.length > 0 ? l(n, e) : n
			};
		}
		if (s) return {
			dynamic: !0,
			encoded: e
		};
	}
	return {
		dynamic: !1,
		encoded: l(...c.map(({ encoded: e }) => e))
	};
}
function Rr(e, { type: n }) {
	let [, r] = n.split("bytes"), i = p(e);
	if (!r) {
		let n = e;
		return i % 32 != 0 && (n = D(n, Math.ceil((e.length - 2) / 2 / 32) * 32)), {
			dynamic: !0,
			encoded: l(T(t(i, { size: 32 })), n)
		};
	}
	if (i !== Number.parseInt(r, 10)) throw new ni({
		expectedSize: Number.parseInt(r, 10),
		value: e
	});
	return {
		dynamic: !1,
		encoded: D(e)
	};
}
function zr(e) {
	if (typeof e != "boolean") throw new A(`Invalid boolean value: "${e}" (type: ${typeof e}). Expected: \`true\` or \`false\`.`);
	return {
		dynamic: !1,
		encoded: T(w(e))
	};
}
function Br(e, { signed: n, size: r }) {
	if (typeof r == "number") {
		let t = 2n ** (BigInt(r) - (n ? 1n : 0n)) - 1n, i = n ? -t - 1n : 0n;
		if (e > t || e < i) throw new y({
			max: t.toString(),
			min: i.toString(),
			signed: n,
			size: r / 8,
			value: e.toString()
		});
	}
	return {
		dynamic: !1,
		encoded: t(e, {
			size: 32,
			signed: n
		})
	};
}
function Vr(e) {
	let n = ie(e), r = Math.ceil(p(n) / 32), i = [];
	for (let e = 0; e < r; e++) i.push(D(j(n, e * 32, (e + 1) * 32)));
	return {
		dynamic: !0,
		encoded: l(D(t(p(n), { size: 32 })), ...i)
	};
}
function Hr(e, t) {
	let { checksumAddress: n, parameter: r } = t, i = !1, a = [];
	for (let t = 0; t < r.components.length; t++) {
		let o = r.components[t], s = Pr({
			checksumAddress: n,
			parameter: o,
			value: e[Array.isArray(e) ? t : o.name]
		});
		a.push(s), s.dynamic && (i = !0);
	}
	return {
		dynamic: i,
		encoded: i ? Fr(a) : l(...a.map(({ encoded: e }) => e))
	};
}
function Y(e) {
	let t = e.match(/^(.*)\[(\d+)?\]$/);
	return t ? [t[2] ? Number(t[2]) : null, t[1]] : void 0;
}
function X(e) {
	let { type: t } = e;
	if (t === "string" || t === "bytes" || t.endsWith("[]")) return !0;
	if (t === "tuple") return e.components?.some(X);
	let n = Y(e.type);
	return !!(n && X({
		...e,
		type: n[1]
	}));
}
// node_modules/viem/node_modules/ox/_esm/core/internal/cursor.js
var Ur = {
	bytes: /* @__PURE__ */ new Uint8Array(),
	dataView: /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(0)),
	position: 0,
	positionReadCount: /* @__PURE__ */ new Map(),
	recursiveReadCount: 0,
	recursiveReadLimit: 1e400,
	assertReadLimit() {
		if (this.recursiveReadCount >= this.recursiveReadLimit) throw new qr({
			count: this.recursiveReadCount + 1,
			limit: this.recursiveReadLimit
		});
	},
	assertPosition(e) {
		if (e < 0 || e > this.bytes.length - 1) throw new Kr({
			length: this.bytes.length,
			position: e
		});
	},
	decrementPosition(e) {
		if (e < 0) throw new Gr({ offset: e });
		let t = this.position - e;
		this.assertPosition(t), this.position = t;
	},
	getReadCount(e) {
		return this.positionReadCount.get(e || this.position) || 0;
	},
	incrementPosition(e) {
		if (e < 0) throw new Gr({ offset: e });
		let t = this.position + e;
		this.assertPosition(t), this.position = t;
	},
	inspectByte(e) {
		let t = e ?? this.position;
		return this.assertPosition(t), this.bytes[t];
	},
	inspectBytes(e, t) {
		let n = t ?? this.position;
		return this.assertPosition(n + e - 1), this.bytes.subarray(n, n + e);
	},
	inspectUint8(e) {
		let t = e ?? this.position;
		return this.assertPosition(t), this.bytes[t];
	},
	inspectUint16(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 1), this.dataView.getUint16(t);
	},
	inspectUint24(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 2), (this.dataView.getUint16(t) << 8) + this.dataView.getUint8(t + 2);
	},
	inspectUint32(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 3), this.dataView.getUint32(t);
	},
	pushByte(e) {
		this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
	},
	pushBytes(e) {
		this.assertPosition(this.position + e.length - 1), this.bytes.set(e, this.position), this.position += e.length;
	},
	pushUint8(e) {
		this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
	},
	pushUint16(e) {
		this.assertPosition(this.position + 1), this.dataView.setUint16(this.position, e), this.position += 2;
	},
	pushUint24(e) {
		this.assertPosition(this.position + 2), this.dataView.setUint16(this.position, e >> 8), this.dataView.setUint8(this.position + 2, e & 255), this.position += 3;
	},
	pushUint32(e) {
		this.assertPosition(this.position + 3), this.dataView.setUint32(this.position, e), this.position += 4;
	},
	readByte() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectByte();
		return this.position++, e;
	},
	readBytes(e, t) {
		this.assertReadLimit(), this._touch();
		let n = this.inspectBytes(e);
		return this.position += t ?? e, n;
	},
	readUint8() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint8();
		return this.position += 1, e;
	},
	readUint16() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint16();
		return this.position += 2, e;
	},
	readUint24() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint24();
		return this.position += 3, e;
	},
	readUint32() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint32();
		return this.position += 4, e;
	},
	get remaining() {
		return this.bytes.length - this.position;
	},
	setPosition(e) {
		let t = this.position;
		return this.assertPosition(e), this.position = e, () => this.position = t;
	},
	_touch() {
		if (this.recursiveReadLimit === 1e400) return;
		let e = this.getReadCount();
		this.positionReadCount.set(this.position, e + 1), e > 0 && this.recursiveReadCount++;
	}
};
function Wr(e, { recursiveReadLimit: t = 8192 } = {}) {
	let n = Object.create(Ur);
	return n.bytes = e, n.dataView = new DataView(e.buffer, e.byteOffset, e.byteLength), n.positionReadCount = /* @__PURE__ */ new Map(), n.recursiveReadLimit = t, n;
}
var Gr = class extends A {
	constructor({ offset: e }) {
		super(`Offset \`${e}\` cannot be negative.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Cursor.NegativeOffsetError"
		});
	}
}, Kr = class extends A {
	constructor({ length: e, position: t }) {
		super(`Position \`${t}\` is out of bounds (\`0 < position < ${e}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Cursor.PositionOutOfBoundsError"
		});
	}
}, qr = class extends A {
	constructor({ count: e, limit: t }) {
		super(`Recursive read limit of \`${t}\` exceeded (recursive read count: \`${e}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Cursor.RecursiveReadLimitExceededError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/core/AbiParameters.js
function Jr(e, t, n = {}) {
	let { as: r = "Array", checksumAddress: i = !1 } = n, a = typeof t == "string" ? ze(t) : t, o = Wr(a);
	if (k(a) === 0 && e.length > 0) throw new ei();
	if (k(a) && k(a) < 32) throw new $r({
		data: typeof t == "string" ? t : M(t),
		parameters: e,
		size: k(a)
	});
	let s = 0, c = r === "Array" ? [] : {};
	for (let t = 0; t < e.length; ++t) {
		let n = e[t];
		s < a.length && o.setPosition(s);
		let [l, u] = J(o, n, {
			checksumAddress: i,
			staticPosition: 0
		});
		s += u, r === "Array" ? c.push(l) : c[n.name ?? t] = l;
	}
	return c;
}
function Yr(e, t, n) {
	let { checksumAddress: r = !1 } = n ?? {};
	if (e.length !== t.length) throw new ri({
		expectedLength: e.length,
		givenLength: t.length
	});
	let i = Fr(Nr({
		checksumAddress: r,
		parameters: e,
		values: t
	}));
	return i.length === 0 ? "0x" : i;
}
function Xr(e, t) {
	if (e.length !== t.length) throw new ri({
		expectedLength: e.length,
		givenLength: t.length
	});
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = t[r];
		n.push(Xr.encode(i, a));
	}
	return l(...n);
}
(function(e) {
	function n(e, r, i = !1) {
		if (e === "address") {
			let e = r;
			return K(e), T(e.toLowerCase(), i ? 32 : 0);
		}
		if (e === "string") return ie(r);
		if (e === "bytes") return r;
		if (e === "bool") return T(w(r), i ? 32 : 1);
		let a = e.match(Sr);
		if (a) {
			let [e, n, o = "256"] = a, s = Number.parseInt(o, 10) / 8;
			return t(r, {
				size: i ? 32 : s,
				signed: n === "int"
			});
		}
		let o = e.match(xr);
		if (o) {
			let [e, t] = o;
			if (Number.parseInt(t, 10) !== (r.length - 2) / 2) throw new ni({
				expectedSize: Number.parseInt(t, 10),
				value: r
			});
			return D(r, i ? 32 : 0);
		}
		let s = e.match(br);
		if (s && Array.isArray(r)) {
			let [e, t] = s, i = [];
			for (let e = 0; e < r.length; e++) i.push(n(t, r[e], !0));
			return i.length === 0 ? "0x" : l(...i);
		}
		throw new ai(e);
	}
	e.encode = n;
})(Xr ||= {});
function Zr(e) {
	return re(e);
}
function Qr(e) {
	return Array.isArray(e) && typeof e[0] == "string" || typeof e == "string" ? at(e) : e;
}
var $r = class extends A {
	constructor({ data: e, parameters: t, size: n }) {
		super(`Data size of ${n} bytes is too small for given parameters.`, { metaMessages: [`Params: (${re(t)})`, `Data:   ${e} (${n} bytes)`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.DataSizeTooSmallError"
		});
	}
}, ei = class extends A {
	constructor() {
		super("Cannot decode zero data (\"0x\") with ABI parameters."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.ZeroDataError"
		});
	}
}, ti = class extends A {
	constructor({ expectedLength: e, givenLength: t, type: n }) {
		super(`Array length mismatch for type \`${n}\`. Expected: \`${e}\`. Given: \`${t}\`.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.ArrayLengthMismatchError"
		});
	}
}, ni = class extends A {
	constructor({ expectedSize: e, value: t }) {
		super(`Size of bytes "${t}" (bytes${p(t)}) does not match expected size (bytes${e}).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.BytesSizeMismatchError"
		});
	}
}, ri = class extends A {
	constructor({ expectedLength: e, givenLength: t }) {
		super([
			"ABI encoding parameters/values length mismatch.",
			`Expected length (parameters): ${e}`,
			`Given length (values): ${t}`
		].join("\n")), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.LengthMismatchError"
		});
	}
}, ii = class extends A {
	constructor(e) {
		super(`Value \`${e}\` is not a valid array.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.InvalidArrayError"
		});
	}
}, ai = class extends A {
	constructor(e) {
		super(`Type \`${e}\` is not a valid ABI Type.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.InvalidTypeError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/core/Signature.js
function oi(e, t = {}) {
	let { recovered: n } = t;
	if (e.r === void 0 || e.s === void 0 || n && e.yParity === void 0) throw new bi({ signature: e });
	if (e.r < 0n || e.r > Cr) throw new xi({ value: e.r });
	if (e.s < 0n || e.s > Cr) throw new Si({ value: e.s });
	if (typeof e.yParity == "number" && e.yParity !== 0 && e.yParity !== 1) throw new Z({ value: e.yParity });
}
function si(e) {
	return ci(M(e));
}
function ci(e) {
	if (e.length !== 130 && e.length !== 132) throw new yi({ signature: e });
	let t = BigInt(j(e, 0, 32)), n = BigInt(j(e, 32, 64)), r = (() => {
		let t = Number(`0x${e.slice(130)}`);
		if (!Number.isNaN(t)) try {
			return _i(t);
		} catch {
			throw new Z({ value: t });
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
function li(e) {
	if (e.r !== void 0 && e.s !== void 0) return ui(e);
}
function ui(e) {
	let t = typeof e == "string" ? ci(e) : e instanceof Uint8Array ? si(e) : typeof e.r == "string" ? fi(e) : e.v ? di(e) : {
		r: e.r,
		s: e.s,
		...e.yParity === void 0 ? {} : { yParity: e.yParity }
	};
	return oi(t), t;
}
function di(e) {
	return {
		r: e.r,
		s: e.s,
		yParity: _i(e.v)
	};
}
function fi(e) {
	let t = (() => {
		let t = e.v ? Number(e.v) : void 0, n = e.yParity ? Number(e.yParity) : void 0;
		if (typeof t == "number" && typeof n != "number" && (n = _i(t)), typeof n != "number") throw new Z({ value: e.yParity });
		return n;
	})();
	return {
		r: BigInt(e.r),
		s: BigInt(e.s),
		yParity: t
	};
}
function pi(e) {
	let [t, n, r] = e;
	return ui({
		r: n === "0x" ? 0n : BigInt(n),
		s: r === "0x" ? 0n : BigInt(r),
		yParity: t === "0x" ? 0 : Number(t)
	});
}
function mi(e) {
	oi(e);
	let n = e.r, r = e.s;
	return l(t(n, { size: 32 }), t(r, { size: 32 }), typeof e.yParity == "number" ? t(vi(e.yParity), { size: 1 }) : "0x");
}
function hi(e) {
	let { r: n, s: r, yParity: i } = e;
	return {
		r: t(n, { size: 32 }),
		s: t(r, { size: 32 }),
		yParity: i === 0 ? "0x0" : "0x1"
	};
}
function gi(e) {
	let { r: n, s: r, yParity: i } = e;
	return [
		i ? "0x01" : "0x",
		n === 0n ? "0x" : le(t(n)),
		r === 0n ? "0x" : le(t(r))
	];
}
function _i(e) {
	if (e === 0 || e === 27) return 0;
	if (e === 1 || e === 28) return 1;
	if (e >= 35) return +(e % 2 == 0);
	throw new Ci({ value: e });
}
function vi(e) {
	if (e === 0) return 27;
	if (e === 1) return 28;
	throw new Z({ value: e });
}
var yi = class extends A {
	constructor({ signature: e }) {
		super(`Value \`${e}\` is an invalid signature size.`, { metaMessages: ["Expected: 64 bytes or 65 bytes.", `Received ${p(m(e))} bytes.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidSerializedSizeError"
		});
	}
}, bi = class extends A {
	constructor({ signature: e }) {
		super(`Signature \`${be(e)}\` is missing either an \`r\`, \`s\`, or \`yParity\` property.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.MissingPropertiesError"
		});
	}
}, xi = class extends A {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid r value. r must be a positive integer less than 2^256.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidRError"
		});
	}
}, Si = class extends A {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid s value. s must be a positive integer less than 2^256.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidSError"
		});
	}
}, Z = class extends A {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid y-parity value. Y-parity must be 0 or 1.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidYParityError"
		});
	}
}, Ci = class extends A {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid v value. v must be 27, 28 or >=35.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidVError"
		});
	}
};
// node_modules/viem/_esm/utils/unit/formatUnits.js
function wi(e, t) {
	return o(e, t);
}
// node_modules/viem/_esm/errors/fee.js
var Ti = class extends N {
	constructor() {
		super("`baseFeeMultiplier` must be greater than 1.", { name: "BaseFeeScalarError" });
	}
}, Ei = class extends N {
	constructor() {
		super("Chain does not support EIP-1559 fees.", { name: "Eip1559FeesNotSupportedError" });
	}
}, Di = class extends N {
	constructor({ maxPriorityFeePerGas: e }) {
		super(`\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${E(e)} gwei).`, { name: "MaxFeePerGasTooLowError" });
	}
}, Oi = class extends N {
	constructor({ blockHash: e, blockNumber: t }) {
		let n = "Block";
		e && (n = `Block at hash "${e}"`), t && (n = `Block at number "${t}"`), super(`${n} could not be found.`, { name: "BlockNotFoundError" });
	}
};
// node_modules/viem/_esm/actions/public/getBlock.js
async function Q(e, { blockHash: t, blockNumber: n, blockTag: r = e.experimental_blockTag ?? "latest", includeTransactions: i } = {}) {
	let a = i ?? !1, o = n === void 0 ? void 0 : I(n), s = null;
	if (s = t ? await e.request({
		method: "eth_getBlockByHash",
		params: [t, a]
	}, { dedupe: !0 }) : await e.request({
		method: "eth_getBlockByNumber",
		params: [o || r, a]
	}, { dedupe: !!o }), !s) throw new Oi({
		blockHash: t,
		blockNumber: n
	});
	return (e.chain?.formatters?.block?.format || Dn)(s, "getBlock");
}
// node_modules/viem/_esm/actions/public/getGasPrice.js
async function ki(e) {
	let t = await e.request({ method: "eth_gasPrice" });
	return BigInt(t);
}
// node_modules/viem/_esm/actions/public/estimateMaxPriorityFeePerGas.js
async function Ai(e, t) {
	return ji(e, t);
}
async function ji(e, t) {
	let { block: n, chain: r = e.chain, request: i } = t || {};
	try {
		let t = r?.fees?.maxPriorityFeePerGas ?? r?.fees?.defaultPriorityFee;
		if (typeof t == "function") {
			let r = await t({
				block: n || await W(e, Q, "getBlock")({}),
				client: e,
				request: i
			});
			if (r === null) throw Error();
			return r;
		}
		if (t !== void 0) return t;
		let a = await e.request({ method: "eth_maxPriorityFeePerGas" });
		return Xe(a);
	} catch {
		let [t, r] = await Promise.all([n ? Promise.resolve(n) : W(e, Q, "getBlock")({}), W(e, ki, "getGasPrice")({})]);
		if (typeof t.baseFeePerGas != "bigint") throw new Ei();
		let i = r - t.baseFeePerGas;
		return i < 0n ? 0n : i;
	}
}
// node_modules/viem/_esm/actions/public/estimateFeesPerGas.js
async function Mi(e, t) {
	return Ni(e, t);
}
async function Ni(e, t) {
	let { block: n, chain: r = e.chain, request: i, type: a = "eip1559" } = t || {}, o = await (async () => typeof r?.fees?.baseFeeMultiplier == "function" ? r.fees.baseFeeMultiplier({
		block: n,
		client: e,
		request: i
	}) : r?.fees?.baseFeeMultiplier ?? 1.2)();
	if (o < 1) throw new Ti();
	let s = 10 ** (o.toString().split(".")[1]?.length ?? 0), c = (e) => e * BigInt(Math.round(o * s)) / BigInt(s), l = n || await W(e, Q, "getBlock")({});
	if (typeof r?.fees?.estimateFeesPerGas == "function") {
		let t = await r.fees.estimateFeesPerGas({
			block: n,
			client: e,
			multiply: c,
			request: i,
			type: a
		});
		if (t !== null) return t;
	}
	if (a === "eip1559") {
		if (typeof l.baseFeePerGas != "bigint") throw new Ei();
		let t = typeof i?.maxPriorityFeePerGas == "bigint" ? i.maxPriorityFeePerGas : await ji(e, {
			block: l,
			chain: r,
			request: i
		}), n = c(l.baseFeePerGas);
		return {
			maxFeePerGas: i?.maxFeePerGas ?? n + t,
			maxPriorityFeePerGas: t
		};
	}
	return { gasPrice: i?.gasPrice ?? c(await W(e, ki, "getGasPrice")({})) };
}
// node_modules/viem/_esm/actions/public/getChainId.js
async function Pi(e) {
	let t = await e.request({ method: "eth_chainId" }, { dedupe: !0 });
	return z(t);
}
// node_modules/viem/_esm/actions/public/fillTransaction.js
async function Fi(t, n) {
	let { account: r = t.account, accessList: i, authorizationList: a, chain: o = t.chain, blobVersionedHashes: s, blobs: c, data: l, gas: u, gasPrice: d, maxFeePerBlobGas: f, maxFeePerGas: p, maxPriorityFeePerGas: m, nonce: h, nonceManager: g, to: v, type: y, value: b, ...x } = n, S = await (async () => {
		if (!r || !g || h !== void 0) return h;
		let e = _(r), n = o ? o.id : await W(t, Pi, "getChainId")({});
		return await g.consume({
			address: e.address,
			chainId: n,
			client: t
		});
	})();
	Fe(n);
	let C = o?.formatters?.transactionRequest?.format, w = (C || me)({
		...Be(x, { format: C }),
		account: r ? _(r) : void 0,
		accessList: i,
		authorizationList: a,
		blobs: c,
		blobVersionedHashes: s,
		data: l,
		gas: u,
		gasPrice: d,
		maxFeePerBlobGas: f,
		maxFeePerGas: p,
		maxPriorityFeePerGas: m,
		nonce: S,
		to: v,
		type: y,
		value: b
	}, "fillTransaction");
	try {
		let r = await t.request({
			method: "eth_fillTransaction",
			params: [w]
		}), i = (o?.formatters?.transaction?.format || U)(r.tx);
		delete i.blockHash, delete i.blockNumber, delete i.r, delete i.s, delete i.transactionIndex, delete i.v, delete i.yParity, i.maxFeePerGas !== void 0 && delete i.gasPrice, i.data = i.input;
		let a = i.feePayerSignature !== void 0 && i.feePayerSignature !== null;
		if (a && S !== void 0 && BigInt(i.nonce) !== BigInt(S)) throw new e({
			filledNonce: i.nonce,
			requestedNonce: S
		});
		if (!a) {
			i.gas &&= n.gas ?? i.gas, i.gasPrice &&= n.gasPrice ?? i.gasPrice, i.maxFeePerBlobGas &&= n.maxFeePerBlobGas ?? i.maxFeePerBlobGas, i.maxFeePerGas &&= n.maxFeePerGas ?? i.maxFeePerGas, i.maxPriorityFeePerGas &&= n.maxPriorityFeePerGas ?? i.maxPriorityFeePerGas, i.nonce !== void 0 && n.nonce !== void 0 && (i.nonce = typeof i.nonce == "bigint" ? BigInt(n.nonce) : n.nonce);
			let e = await (async () => {
				if (typeof o?.fees?.baseFeeMultiplier == "function") {
					let e = await W(t, Q, "getBlock")({});
					return o.fees.baseFeeMultiplier({
						block: e,
						client: t,
						request: n
					});
				}
				return o?.fees?.baseFeeMultiplier ?? 1.2;
			})();
			if (e < 1) throw new Ti();
			let r = 10 ** (e.toString().split(".")[1]?.length ?? 0), a = (t) => t * BigInt(Math.round(e * r)) / BigInt(r);
			i.maxFeePerGas && !n.maxFeePerGas && (i.maxFeePerGas = a(i.maxFeePerGas)), i.gasPrice && !n.gasPrice && (i.gasPrice = a(i.gasPrice));
		}
		return {
			raw: r.raw,
			transaction: {
				from: w.from,
				...i
			},
			...r.capabilities ? { capabilities: r.capabilities } : {}
		};
	} catch (e) {
		throw Cn(e, {
			...n,
			chain: t.chain
		});
	}
}
// node_modules/viem/_esm/actions/wallet/prepareTransactionRequest.js
var Ii = [
	"blobVersionedHashes",
	"chainId",
	"fees",
	"gas",
	"nonce",
	"type"
], Li = /*#__PURE__*/ new Map(), Ri = /*#__PURE__*/ new Ze(128);
async function zi(t, n) {
	let r = n;
	r.account ??= t.account, r.parameters ??= Ii;
	let { account: i, chain: a = t.chain, nonceManager: o, parameters: s } = r, c = (() => {
		if (typeof a?.prepareTransactionRequest == "function") return {
			fn: a.prepareTransactionRequest,
			runAt: ["beforeFillTransaction"]
		};
		if (Array.isArray(a?.prepareTransactionRequest)) return {
			fn: a.prepareTransactionRequest[0],
			runAt: a.prepareTransactionRequest[1].runAt
		};
	})(), l;
	async function u() {
		return l || (r.chainId === void 0 ? a ? a.id : (l = await W(t, Pi, "getChainId")({}), l) : r.chainId);
	}
	let d = i && _(i), f = r.nonce;
	if (c?.fn && c.runAt?.includes("beforeFillTransaction")) {
		r = await c.fn({
			...r,
			chain: a
		}, {
			client: t,
			phase: "beforeFillTransaction"
		}) ?? r, f ??= r.nonce;
		let e = r.account ?? r.from;
		d = e ? _(e) : void 0;
	}
	if (s.includes("nonce") && f === void 0 && d && o) {
		let e = await u();
		f = await o.consume({
			address: d.address,
			chainId: e,
			client: t
		});
	}
	let p = (s.includes("blobVersionedHashes") || s.includes("sidecars")) && r.kzg && r.blobs ? !1 : s.length > 0 && "feePayer" in r && r.feePayer && !("feePayerSignature" in r && r.feePayerSignature) ? !0 : Ri.get(t.uid) === !1 || !["fees", "gas"].some((e) => s.includes(e)) ? !1 : !!(s.includes("chainId") && typeof r.chainId != "number" || s.includes("nonce") && typeof f != "number" || s.includes("fees") && typeof r.gasPrice != "bigint" && (typeof r.maxFeePerGas != "bigint" || typeof r.maxPriorityFeePerGas != "bigint") || s.includes("gas") && typeof r.gas != "bigint"), m = (e) => W(t, Fi, "fillTransaction")({
		...e,
		nonce: f
	}).then((n) => {
		let { chainId: r, from: i, gas: a, gasPrice: o, nonce: s, maxFeePerBlobGas: c, maxFeePerGas: l, maxPriorityFeePerGas: u, type: d, ...f } = n.transaction, p = "feeToken" in f ? f.feeToken : void 0, m = "feePayerSignature" in f && f.feePayerSignature !== null && f.feePayerSignature !== void 0, h = p != null && (!("feeToken" in e) || m);
		Ri.set(t.uid, !0);
		let { feeToken: g, ..._ } = e;
		return {
			...m ? _ : e,
			...i ? { from: i } : {},
			...d && !e.type ? { type: d } : {},
			...r === void 0 ? {} : { chainId: r },
			...a === void 0 ? {} : { gas: a },
			...o === void 0 ? {} : { gasPrice: o },
			...s === void 0 ? {} : { nonce: s },
			...c !== void 0 && e.type !== "legacy" && e.type !== "eip2930" ? { maxFeePerBlobGas: c } : {},
			...l !== void 0 && e.type !== "legacy" && e.type !== "eip2930" ? { maxFeePerGas: l } : {},
			...u !== void 0 && e.type !== "legacy" && e.type !== "eip2930" ? { maxPriorityFeePerGas: u } : {},
			..."nonceKey" in f && f.nonceKey !== void 0 ? { nonceKey: f.nonceKey } : {},
			..."validBefore" in f && f.validBefore !== null && f.validBefore !== void 0 ? { validBefore: f.validBefore } : {},
			..."validAfter" in f && f.validAfter !== null && f.validAfter !== void 0 ? { validAfter: f.validAfter } : {},
			..."keyAuthorization" in f && f.keyAuthorization !== void 0 && f.keyAuthorization !== null && !("keyAuthorization" in e) ? { keyAuthorization: f.keyAuthorization } : {},
			..."feePayerSignature" in f && f.feePayerSignature !== void 0 && f.feePayerSignature !== null ? { feePayerSignature: f.feePayerSignature } : {},
			...h ? { feeToken: p } : {},
			...n.capabilities ? { _capabilities: n.capabilities } : {}
		};
	}), h = (n, r) => {
		let i = n;
		if (i.name !== "TransactionExecutionError") return r;
		if (i.walk?.((t) => t instanceof e) || i.walk?.((e) => e.name === "ExecutionRevertedError")) throw n;
		return i.walk?.((e) => {
			let t = e;
			return t.name === "MethodNotFoundRpcError" || t.name === "MethodNotSupportedRpcError" || t.message?.includes("eth_fillTransaction is not available");
		}) && Ri.set(t.uid, !1), r;
	}, g = p ? await m(r).catch(async (e) => {
		let n = c?.fn && c.runAt?.includes("afterFillTransactionError") ? await c.fn({
			...r,
			chain: a
		}, {
			client: t,
			error: e,
			phase: "afterFillTransactionError"
		}) : void 0;
		return n ? m(n).catch((e) => h(e, n)) : h(e, r);
	}) : r;
	f ??= g.nonce, r = {
		...g,
		...d ? { from: d?.address } : {},
		...f === void 0 ? {} : { nonce: f }
	};
	let { blobs: v, gas: y, kzg: b, type: x } = r;
	c?.fn && c.runAt?.includes("beforeFillParameters") && (r = await c.fn({
		...r,
		chain: a
	}, {
		client: t,
		phase: "beforeFillParameters"
	}) ?? r);
	let S;
	async function C() {
		return S || (S = await W(t, Q, "getBlock")({ blockTag: "latest" }), S);
	}
	if (s.includes("nonce") && f === void 0 && d && !o && (r.nonce = await W(t, On, "getTransactionCount")({
		address: d.address,
		blockTag: "pending"
	})), (s.includes("blobVersionedHashes") || s.includes("sidecars")) && v && b) {
		let e = Dt({
			blobs: v,
			kzg: b
		});
		if (s.includes("blobVersionedHashes")) {
			let t = Mt({
				commitments: e,
				to: "hex"
			});
			r.blobVersionedHashes = t;
		}
		if (s.includes("sidecars")) {
			let t = Ht({
				blobs: v,
				commitments: e,
				proofs: Ot({
					blobs: v,
					commitments: e,
					kzg: b
				}),
				to: "hex"
			});
			r.sidecars = t;
		}
	}
	if (s.includes("chainId") && (r.chainId = await u()), (s.includes("fees") || s.includes("type")) && x === void 0) try {
		r.type = Ut(r);
	} catch {
		let e = Li.get(t.uid);
		e === void 0 && (e = typeof (await C())?.baseFeePerGas == "bigint", Li.set(t.uid, e)), r.type = e ? "eip1559" : "legacy";
	}
	if (s.includes("fees")) {
		if (r.type !== "legacy" && r.type !== "eip2930") {
			if (r.maxFeePerGas === void 0 || r.maxPriorityFeePerGas === void 0) {
				let { maxFeePerGas: e, maxPriorityFeePerGas: n } = await Ni(t, {
					block: await C(),
					chain: a,
					request: r
				});
				if (r.maxPriorityFeePerGas === void 0 && typeof r.maxFeePerGas == "bigint" && r.maxFeePerGas < n) throw new Di({ maxPriorityFeePerGas: n });
				r.maxPriorityFeePerGas = n, r.maxFeePerGas = e;
			}
		} else {
			if (r.maxFeePerGas !== void 0 || r.maxPriorityFeePerGas !== void 0) throw new Ei();
			if (r.gasPrice === void 0) {
				let { gasPrice: e } = await Ni(t, {
					block: await C(),
					chain: a,
					request: r,
					type: "legacy"
				});
				r.gasPrice = e;
			}
		}
	}
	return s.includes("gas") && y === void 0 && (r.gas = await W(t, Bi, "estimateGas")({
		...r,
		account: d,
		prepare: d?.type === "local" ? [] : ["blobVersionedHashes"]
	})), c?.fn && c.runAt?.includes("afterFillParameters") && (r = await c.fn({
		...r,
		chain: a
	}, {
		client: t,
		phase: "afterFillParameters"
	}) ?? r), Fe(r), delete r.parameters, r;
}
// node_modules/viem/_esm/actions/public/estimateGas.js
async function Bi(e, t) {
	let { account: n = e.account, prepare: r = !0 } = t, i = n ? _(n) : void 0, a = t.stateOverride !== void 0 || typeof t.blockNumber == "bigint" || t.blockTag !== void 0, o = (() => {
		if (Array.isArray(r)) return r;
		if (i?.type !== "local" || a) return ["blobVersionedHashes"];
	})();
	try {
		let n = await (async () => {
			if (t.to) return t.to;
			if (t.authorizationList && t.authorizationList.length > 0) return await Et({ authorization: t.authorizationList[0] }).catch(() => {
				throw new N("`to` is required. Could not infer from `authorizationList`");
			});
		})(), { accessList: s, authorizationList: c, blobs: l, blobVersionedHashes: u, blockNumber: d, blockTag: f, data: p, gas: m, gasPrice: h, maxFeePerBlobGas: g, maxFeePerGas: _, maxPriorityFeePerGas: v, nonce: y, value: b, stateOverride: x, ...S } = r ? await zi(e, {
			...t,
			parameters: o,
			to: n
		}) : t;
		if (m && t.gas !== m && !a) return m;
		let C = (typeof d == "bigint" ? I(d) : void 0) || f, w = we(x);
		Fe(t);
		let ee = e.chain?.formatters?.transactionRequest?.format, te = (ee || me)({
			...Be(S, { format: ee }),
			account: i,
			accessList: s,
			authorizationList: c,
			blobs: l,
			blobVersionedHashes: u,
			data: p,
			gasPrice: h,
			maxFeePerBlobGas: g,
			maxFeePerGas: _,
			maxPriorityFeePerGas: v,
			nonce: y,
			to: n,
			value: b
		}, "estimateGas");
		return BigInt(await e.request({
			method: "eth_estimateGas",
			params: w ? [
				te,
				C ?? e.experimental_blockTag ?? "latest",
				w
			] : C ? [te, C] : [te]
		}));
	} catch (n) {
		throw Sn(n, {
			...t,
			account: i,
			chain: e.chain
		});
	}
}
// node_modules/viem/_esm/actions/public/readContract.js
async function Vi(e, t) {
	let { abi: n, address: r, args: i, functionName: a, ...o } = t, s = se({
		abi: n,
		args: i,
		functionName: a
	});
	try {
		let { data: t } = await W(e, Re, "call")({
			...o,
			data: s,
			to: r
		});
		return C({
			abi: n,
			args: i,
			functionName: a,
			data: t || "0x"
		});
	} catch (e) {
		throw bn(e, {
			abi: n,
			address: r,
			args: i,
			docsPath: "/docs/contract/readContract",
			functionName: a
		});
	}
}
// node_modules/viem/_esm/errors/account.js
var Hi = class extends N {
	constructor({ docsPath: e } = {}) {
		super("Could not find an Account to execute with this Action.\nPlease provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client.", {
			docsPath: e,
			docsSlug: "account",
			name: "AccountNotFoundError"
		});
	}
}, Ui = class extends N {
	constructor({ docsPath: e, metaMessages: t, type: n }) {
		super(`Account type "${n}" is not supported.`, {
			docsPath: e,
			metaMessages: t,
			name: "AccountTypeNotSupportedError"
		});
	}
};
// node_modules/viem/_esm/actions/wallet/sendRawTransaction.js
async function Wi(e, { serializedTransaction: t }) {
	return e.request({
		method: "eth_sendRawTransaction",
		params: [t]
	}, { retryCount: 0 });
}
// node_modules/viem/node_modules/ox/_esm/core/Base64.js
var Gi = /*#__PURE__*/ new TextEncoder(), Ki = /*#__PURE__*/ new TextDecoder(), qi = /*#__PURE__*/ Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((e, t) => [t, e.charCodeAt(0)])), Ji = {
	...Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((e, t) => [e.charCodeAt(0), t])),
	61: 0,
	45: 62,
	95: 63
};
function Yi(e, t = {}) {
	let { pad: n = !0, url: r = !1 } = t, i = new Uint8Array(Math.ceil(e.length / 3) * 4);
	for (let t = 0, n = 0; n < e.length; t += 4, n += 3) {
		let r = (e[n] << 16) + (e[n + 1] << 8) + (e[n + 2] | 0);
		i[t] = qi[r >> 18], i[t + 1] = qi[r >> 12 & 63], i[t + 2] = qi[r >> 6 & 63], i[t + 3] = qi[r & 63];
	}
	let a = e.length % 3, o = Math.floor(e.length / 3) * 4 + (a && a + 1), s = Ki.decode(new Uint8Array(i.buffer, 0, o));
	return n && a === 1 && (s += "=="), n && a === 2 && (s += "="), r && (s = s.replaceAll("+", "-").replaceAll("/", "_")), s;
}
function Xi(e, t = {}) {
	return Yi(Me(e), t);
}
function Zi(e) {
	let t = e.replace(/=+$/, ""), n = t.length, r = new Uint8Array(n + 3);
	Gi.encodeInto(t + "===", r);
	for (let e = 0, n = 0; e < t.length; e += 4, n += 3) {
		let t = (Ji[r[e]] << 18) + (Ji[r[e + 1]] << 12) + (Ji[r[e + 2]] << 6) + Ji[r[e + 3]];
		r[n] = t >> 16, r[n + 1] = t >> 8 & 255, r[n + 2] = t & 255;
	}
	let i = (n >> 2) * 3 + (n % 4 && n % 4 - 1);
	return new Uint8Array(r.buffer, 0, i);
}
function Qi(e) {
	return ke(Zi(e));
}
// node_modules/viem/node_modules/ox/_esm/core/internal/abiItem.js
function $i(e) {
	let t = !0, n = "", r = 0, i = "", a = !1;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if ([
			"(",
			")",
			","
		].includes(s) && (t = !0), s === "(" && r++, s === ")" && r--, t) {
			if (r === 0) {
				if (s === " " && [
					"event",
					"function",
					"error",
					""
				].includes(i)) i = "";
				else if (i += s, s === ")") {
					a = !0;
					break;
				}
			} else s === " " ? !n.endsWith(",") && !n.endsWith("(") && (n = "", t = !1) : (i += s, n += s);
		}
	}
	if (!a) throw new A("Unable to normalize signature.");
	return i;
}
var ea = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/, ta = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;
function na(e, t) {
	let n = typeof e, r = t.type;
	switch (r) {
		case "address": return gr(e, { strict: !1 });
		case "bool": return n === "boolean";
		case "function":
		case "string": return n === "string";
		default: {
			if (r === "tuple" && "components" in t) return Object.values(t.components).every((t, r) => n === "object" && na(ia(e, t, r), t));
			let i = ea.exec(r);
			if (i) {
				if (typeof e != "bigint" && typeof e != "number" || typeof e == "number" && !Number.isInteger(e)) return !1;
				let t = r.startsWith("int"), n = Number.parseInt(i[1] ?? "256", 10), a = 2n ** (BigInt(n) - (t ? 1n : 0n)) - 1n;
				return e >= (t ? -a - 1n : 0n) && e <= a;
			}
			if (ta.test(r)) {
				if (typeof e != "string" && !(e instanceof Uint8Array)) return !1;
				let t = r.slice(5);
				return t ? e instanceof Uint8Array ? e.length === Number.parseInt(t, 10) : S(e) ? p(e) === Number.parseInt(t, 10) : !1 : !0;
			}
			let a = Y(r);
			if (a) {
				let [n, r] = a;
				return Array.isArray(e) && (n === null || e.length === n) && e.every((e) => na(e, {
					...t,
					type: r
				}));
			}
			return !1;
		}
	}
}
function ra(e, t, n) {
	for (let r in e) {
		let i = e[r], a = t[r];
		if (!a) continue;
		if (i.type === "tuple" && a.type === "tuple" && "components" in i && "components" in a) {
			let e = n[r], t = ra(i.components, a.components, i.components.map((t, n) => ia(e, t, n)));
			if (t) return t;
			continue;
		}
		let o = Y(i.type), s = Y(a.type);
		if (o && s) {
			let e = ra([{
				...i,
				type: o[1]
			}], [{
				...a,
				type: s[1]
			}], [n[r]?.[0]]);
			if (e) return e;
			if (o[1] === s[1] && i.type !== a.type) return [i.type, a.type];
			continue;
		}
		let c = [i.type, a.type], l = n[r];
		if (c.includes("address") && (c.includes("string") || c.includes("bytes")) ? l === void 0 || gr(l, { strict: !1 }) : i.type !== a.type) return c;
	}
}
function ia(e, t, n) {
	return Array.isArray(e) ? e[n] : e?.[t.name];
}
// node_modules/viem/node_modules/ox/_esm/core/AbiItem.js
function aa(e, t = {}) {
	let { prepare: n = !0 } = t, r = Array.isArray(e) || typeof e == "string" ? it(e) : e;
	return {
		...r,
		...n ? { hash: $(r) } : {}
	};
}
function oa(e, t, n) {
	let { args: r = [], prepare: i = !0 } = n ?? {}, a = S(t, { strict: !1 }), o = e.filter((e) => a ? e.type === "function" || e.type === "error" ? sa(e) === j(t, 0, 4) : e.type === "event" && $(e) === t : "name" in e && e.name === t);
	if (o.length === 0) throw new ua({ name: t });
	if (o.length === 1) return {
		...o[0],
		...i ? { hash: $(o[0]) } : {}
	};
	let s;
	for (let e of o) if ("inputs" in e) {
		if (!r || r.length === 0) {
			if (!e.inputs || e.inputs.length === 0) return {
				...e,
				...i ? { hash: $(e) } : {}
			};
		} else if (e.inputs && e.inputs.length !== 0 && e.inputs.length === r.length && r.every((t, n) => {
			let r = "inputs" in e && e.inputs[n];
			return r ? na(t, r) : !1;
		})) {
			if (s && "inputs" in s && s.inputs) {
				let t = ra(e.inputs, s.inputs, r);
				if (t) throw new la({
					abiItem: e,
					type: t[0]
				}, {
					abiItem: s,
					type: t[1]
				});
			}
			s = e;
		}
	}
	let c = (() => {
		if (s) return s;
		let [e, ...t] = o;
		return {
			...e,
			overloads: t
		};
	})();
	if (!c) throw new ua({ name: t });
	return {
		...c,
		...i ? { hash: $(c) } : {}
	};
}
function sa(...e) {
	let t = (() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return oa(t, n);
		}
		return e[0];
	})();
	return j($(t), 0, 4);
}
function ca(...e) {
	let t = (() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return oa(t, n);
		}
		return e[0];
	})();
	return $i(typeof t == "string" ? t : s(t));
}
function $(...e) {
	let t = (() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return oa(t, n);
		}
		return e[0];
	})();
	if (typeof t != "string" && "hash" in t && t.hash) return t.hash;
	let n = ca(t), r = Zn.signatureHash.get(n);
	if (r) return r;
	let i = G(ie(n));
	return Zn.signatureHash.set(n, i), i;
}
var la = class extends A {
	constructor(e, t) {
		super("Found ambiguous types in overloaded ABI Items.", { metaMessages: [
			`\`${e.type}\` in \`${$i(s(e.abiItem))}\`, and`,
			`\`${t.type}\` in \`${$i(s(t.abiItem))}\``,
			"",
			"These types encode differently and cannot be distinguished at runtime.",
			"Remove one of the ambiguous items in the ABI."
		] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiItem.AmbiguityError"
		});
	}
}, ua = class extends A {
	constructor({ name: e, data: t, type: n = "item" }) {
		let r = e ? ` with name "${e}"` : t ? ` with data "${t}"` : "";
		super(`ABI ${n}${r} not found.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiItem.NotFoundError"
		});
	}
};
export { Hn as $, ct as $t, mi as A, $t as At, q as B, Ht as Bt, wi as C, qt as Ct, ci as D, Zt as Dt, ui as E, sn as Et, Yr as F, un as Ft, tr as G, Ot as Gt, mr as H, zt as Ht, Zr as I, on as It, ar as J, Tt as Jt, nr as K, Dt as Kt, Qr as L, rn as Lt, gi as M, pn as Mt, vi as N, vn as Nt, fi as O, Qt as Ot, Jr as P, dn as Pt, er as Q, pt as Qt, Wr as R, _n as Rt, Oi as S, tn as St, li as T, Gt as Tt, hr as U, Bt as Ut, pr as V, Rt as Vt, gr as W, Mt as Wt, G as X, ht as Xt, or as Y, _t as Yt, $n as Z, mt as Zt, Pi as _, Yt as _t, $ as a, W as at, ki as b, Kt as bt, Qi as c, U as ct, Ui as d, bn as dt, Rn as et, Vi as f, hn as ft, Fi as g, fn as gt, zi as h, cn as ht, sa as i, On as it, hi as j, an as jt, pi as k, ln as kt, Wi as l, wn as lt, Ii as m, mn as mt, aa as n, Ln as nt, Xi as o, Dn as ot, Bi as p, gn as pt, ir as q, Et as qt, oa as r, jn as rt, Zi as s, Tn as st, ua as t, In as tt, Hi as u, Cn as ut, Mi as v, Xt as vt, oi as w, en as wt, Q as x, nn as xt, Ai as y, Jt as yt, K as z, Ut as zt };
