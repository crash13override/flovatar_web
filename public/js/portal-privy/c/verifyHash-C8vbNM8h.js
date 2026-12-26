import { B as e, D as t, I as n, It as r, Jt as i, N as a, O as o, Rt as s, S as c, T as l, Xt as u, Y as d, Zt as f, g as p, h as m, l as h, m as g, pt as _, q as v, t as ee, un as y, x as b } from "./call-CzYIhsR4.js";
import { F as te, Jt as x, L as S, O as C, P as w, Zt as T, at as E, ct as ne, f as D, j as re, lt as ie, qt as ae, w as O } from "./AbiItem-DqXzfrn1.js";
import { M as k, _ as A, d as j, f as M, g as N, n as P, s as F, v as I } from "./getAddress-CHQ-dWP5.js";
import { t as L } from "./secp256k1-14dBUPIg.js";
// node_modules/viem/_esm/utils/authorization/verifyAuthorization.js
async function R({ address: e, authorization: t, signature: n }) {
	let a = await (async () => {
		try {
			return await ae({
				authorization: t,
				signature: n
			});
		} catch (e) {
			if (e instanceof r) return;
			throw e;
		}
	})();
	return a ? i(P(e), a) : !1;
}
// node_modules/viem/_esm/utils/chain/defineChain.js
function z(e) {
	let t = {
		formatters: void 0,
		fees: void 0,
		serializers: void 0,
		...e
	};
	function n(e) {
		return (t) => {
			let r = typeof t == "function" ? t(e) : t, i = {
				...e,
				...r
			};
			return Object.assign(i, { extend: n(i) });
		};
	}
	return Object.assign(t, { extend: n(t) });
}
function B() {
	return {};
}
// node_modules/viem/_esm/utils/formatters/transactionReceipt.js
var V = {
	"0x0": "reverted",
	"0x1": "success"
};
function H(e, t) {
	let n = {
		...e,
		blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
		contractAddress: e.contractAddress ? e.contractAddress : null,
		cumulativeGasUsed: e.cumulativeGasUsed ? BigInt(e.cumulativeGasUsed) : null,
		effectiveGasPrice: e.effectiveGasPrice ? BigInt(e.effectiveGasPrice) : null,
		gasUsed: e.gasUsed ? BigInt(e.gasUsed) : null,
		logs: e.logs ? e.logs.map((e) => T(e)) : null,
		to: e.to ? e.to : null,
		transactionIndex: e.transactionIndex ? I(e.transactionIndex) : null,
		status: e.status ? V[e.status] : null,
		type: e.type ? ie[e.type] || e.type : null
	};
	return e.blobGasPrice && (n.blobGasPrice = BigInt(e.blobGasPrice)), e.blobGasUsed && (n.blobGasUsed = BigInt(e.blobGasUsed)), n;
}
var U = /*#__PURE__*/ h("transactionReceipt", H);
// node_modules/viem/node_modules/ox/_esm/core/Authorization.js
function W(e, t = {}) {
	return typeof e.chainId == "string" ? G(e) : {
		...e,
		...t.signature
	};
}
function G(e) {
	let { address: t, chainId: n, nonce: r } = e, i = C(e);
	return O({
		r: i.r,
		s: i.s
	}), Y(i.yParity), {
		address: t,
		chainId: Number(n),
		nonce: BigInt(r),
		...i
	};
}
function K(e) {
	return e.map(G);
}
function q(t) {
	let { address: n, chainId: r, nonce: i, ...a } = t;
	return Y(a.yParity), {
		address: n,
		chainId: e(r),
		nonce: e(i),
		...re(a),
		yParity: e(a.yParity)
	};
}
function J(e) {
	return e.map(q);
}
function Y(e) {
	if (!(Number.isInteger(e) && e >= 0 && e < 256)) throw new a({
		max: "255",
		min: "0",
		signed: !1,
		size: 1,
		value: `${e}`
	});
}
var oe = S("(uint256 chainId, address delegation, uint256 nonce, uint8 yParity, uint256 r, uint256 s), address to, bytes data");
function X(e) {
	if (typeof e == "string") {
		if (v(e, -32) !== "0x8010801080108010801080108010801080108010801080108010801080108010") throw new le(e);
	} else O(e.authorization);
}
function se(e) {
	X(e);
	let t = d(v(e, -64, -32)), n = v(e, -t - 64, -64), r = v(e, 0, -t - 64), [i, a, o] = w(oe, n);
	return {
		authorization: W({
			address: i.delegation,
			chainId: Number(i.chainId),
			nonce: i.nonce,
			yParity: i.yParity,
			r: i.r,
			s: i.s
		}),
		signature: r,
		...o && o !== "0x" ? {
			data: o,
			to: a
		} : {}
	};
}
function ce(e) {
	try {
		return X(e), !0;
	} catch {
		return !1;
	}
}
var le = class extends _ {
	constructor(e) {
		super(`Value \`${e}\` is an invalid ERC-8010 wrapped signature.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureErc8010.InvalidWrappedSignatureError"
		});
	}
};
// node_modules/viem/_esm/actions/public/getCode.js
async function Z(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a }) {
	let o = g({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	}), s = await e.request({
		method: "eth_getCode",
		params: [t, o]
	}, { dedupe: typeof r == "bigint" || n !== void 0 });
	if (s !== "0x") return s;
}
// node_modules/viem/_esm/actions/public/getTransaction.js
async function ue(e, { blockHash: t, blockNumber: n, blockTag: r, hash: i, index: a, sender: o, nonce: c }) {
	let l = r || "latest", u = n === void 0 ? void 0 : M(n), d = null;
	if (i ? d = await e.request({
		method: "eth_getTransactionByHash",
		params: [i]
	}, { dedupe: !0 }) : t ? d = await e.request({
		method: "eth_getTransactionByBlockHashAndIndex",
		params: [t, M(a)]
	}, { dedupe: !0 }) : (u || l) && typeof a == "number" ? d = await e.request({
		method: "eth_getTransactionByBlockNumberAndIndex",
		params: [u || l, M(a)]
	}, { dedupe: !!u }) : o && typeof c == "number" && (d = await e.request({
		method: "eth_getTransactionBySenderAndNonce",
		params: [o, M(c)]
	}, { dedupe: !0 })), !d) throw new s({
		blockHash: t,
		blockNumber: n,
		blockTag: l,
		hash: i,
		index: a
	});
	return (e.chain?.formatters?.transaction?.format || ne)(d, "getTransaction");
}
// node_modules/viem/node_modules/ox/_esm/erc6492/SignatureErc6492.js
var de = "0x6492649264926492649264926492649264926492649264926492649264926492";
function fe(e) {
	if (v(e, -32) !== "0x6492649264926492649264926492649264926492649264926492649264926492") throw new Q(e);
}
function pe(e) {
	let { data: t, signature: r, to: i } = e;
	return n(te(S("address, bytes, bytes"), [
		i,
		t,
		r
	]), de);
}
function me(e) {
	try {
		return fe(e), !0;
	} catch {
		return !1;
	}
}
var Q = class extends _ {
	constructor(e) {
		super(`Value \`${e}\` is an invalid ERC-6492 wrapped signature.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureErc6492.InvalidWrappedSignatureError"
		});
	}
};
// node_modules/viem/_esm/utils/signature/serializeSignature.js
function he({ r: e, s: t, to: n = "hex", v: r, yParity: i }) {
	let a = (() => {
		if (i === 0 || i === 1) return i;
		if (r && (r === 27n || r === 28n || r >= 35n)) return +(r % 2n == 0n);
		throw Error("Invalid `v` or `yParity` value");
	})(), o = `0x${new L.Signature(N(e), N(t)).toCompactHex()}${a === 0 ? "1b" : "1c"}`;
	return n === "hex" ? o : F(o);
}
// node_modules/viem/_esm/actions/public/verifyHash.js
async function ge(e, t) {
	let { address: n, chain: r = e.chain, hash: a, erc6492VerifierAddress: o = t.universalSignatureVerifierAddress ?? r?.contracts?.erc6492Verifier?.address, multicallAddress: s = t.multicallAddress ?? r?.contracts?.multicall3?.address, mode: c = "auto" } = t;
	if (r?.verifyHash) return await r.verifyHash(e, t);
	let l = (() => {
		let e = t.signature;
		return k(e) ? e : typeof e == "object" && "r" in e && "s" in e ? he(e) : j(e);
	})();
	try {
		if (c === "eoa") try {
			if (i(P(n), await x({
				hash: a,
				signature: l
			}))) return !0;
		} catch {}
		return ce(l) ? await _e(e, {
			...t,
			multicallAddress: s,
			signature: l
		}) : await ve(e, {
			...t,
			verifierAddress: o,
			signature: l
		});
	} catch (e) {
		if (c !== "eoa") try {
			if (i(P(n), await x({
				hash: a,
				signature: l
			}))) return !0;
		} catch {}
		if (e instanceof $) return !1;
		throw e;
	}
}
async function _e(e, t) {
	let { address: n, blockHash: r, blockNumber: i, blockTag: a, hash: s, multicallAddress: d, requireCanonical: f } = t, { authorization: p, data: m, signature: h, to: g } = se(t.signature);
	if (await Z(e, {
		address: n,
		blockHash: r,
		blockNumber: i,
		blockTag: a,
		requireCanonical: f
	}) === y(["0xef0100", p.address])) return await ye(e, {
		...t,
		signature: h
	});
	let _ = {
		address: p.address,
		chainId: Number(p.chainId),
		nonce: Number(p.nonce),
		r: M(p.r, { size: 32 }),
		s: M(p.s, { size: 32 }),
		yParity: p.yParity
	};
	if (!await R({
		address: n,
		authorization: _
	})) throw new $();
	let v = await E(e, D, "readContract")({
		...d ? { address: d } : { code: c },
		authorizationList: [_],
		abi: o,
		blockHash: r,
		blockNumber: i,
		blockTag: "pending",
		functionName: "aggregate3",
		requireCanonical: f,
		args: [[...m ? [{
			allowFailure: !0,
			target: g ?? n,
			callData: m
		}] : [], {
			allowFailure: !0,
			target: n,
			callData: u({
				abi: l,
				functionName: "isValidSignature",
				args: [s, h]
			})
		}]]
	});
	if ((v[v.length - 1]?.returnData)?.startsWith("0x1626ba7e")) return !0;
	throw new $();
}
async function ve(e, n) {
	let { address: r, factory: i, factoryData: a, hash: o, signature: s, verifierAddress: c, ...l } = n, d = await (async () => !i && !a || me(s) ? s : pe({
		data: a,
		signature: s,
		to: i
	}))(), p = c ? {
		to: c,
		data: u({
			abi: t,
			functionName: "isValidSig",
			args: [
				r,
				o,
				d
			]
		}),
		...l
	} : {
		data: f({
			abi: t,
			args: [
				r,
				o,
				d
			],
			bytecode: b
		}),
		...l
	}, { data: h } = await E(e, ee, "call")(p).catch((e) => {
		throw e instanceof m ? new $() : e;
	});
	if (A(h ?? "0x0")) return !0;
	throw new $();
}
async function ye(e, t) {
	let { address: n, blockHash: r, blockNumber: i, blockTag: a, hash: o, requireCanonical: s, signature: c } = t;
	if ((await E(e, D, "readContract")({
		address: n,
		abi: l,
		args: [o, c],
		blockHash: r,
		blockNumber: i,
		blockTag: a,
		functionName: "isValidSignature",
		requireCanonical: s
	}).catch((e) => {
		throw e instanceof p ? new $() : e;
	})).startsWith("0x1626ba7e")) return !0;
	throw new $();
}
var $ = class extends Error {};
export { J as a, V as c, K as i, z as l, ue as n, U as o, Z as r, H as s, ge as t, B as u };
