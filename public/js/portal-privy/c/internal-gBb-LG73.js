import { E as e, Jt as t, Kt as n, Mn as r, O as i, Qt as a, S as o, Xt as s, Yt as c, a as l, gn as u, p as d, t as f, y as p } from "./call-CzYIhsR4.js";
import { C as m, at as h, dt as g, f as _, p as v } from "./AbiItem-DqXzfrn1.js";
import { P as y, r as b } from "./getAddress-CHQ-dWP5.js";
// node_modules/viem/_esm/utils/unit/parseUnits.js
function x(e, t) {
	return n(e, t);
}
// node_modules/viem/_esm/actions/public/estimateContractGas.js
async function S(e, t) {
	let { abi: n, address: i, args: a, functionName: o, dataSuffix: c = typeof e.dataSuffix == "string" ? e.dataSuffix : e.dataSuffix?.value, ...l } = t, u = s({
		abi: n,
		args: a,
		functionName: o
	});
	try {
		return await h(e, v, "estimateGas")({
			data: `${u}${c ? c.replace("0x", "") : ""}`,
			to: i,
			...l
		});
	} catch (e) {
		let t = l.account ? r(l.account) : void 0;
		throw g(e, {
			abi: n,
			address: i,
			args: a,
			docsPath: "/docs/contract/estimateContractGas",
			functionName: o,
			sender: t?.address
		});
	}
}
// node_modules/viem/_esm/actions/public/simulateContract.js
async function C(e, t) {
	let { abi: n, address: i, args: o, functionName: c, dataSuffix: l = typeof e.dataSuffix == "string" ? e.dataSuffix : e.dataSuffix?.value, ...u } = t, d = u.account ? r(u.account) : e.account, p = s({
		abi: n,
		args: o,
		functionName: c
	});
	try {
		let { data: r } = await h(e, f, "call")({
			batch: !1,
			data: `${p}${l ? l.replace("0x", "") : ""}`,
			to: i,
			...u,
			account: d
		});
		return {
			result: a({
				abi: n,
				args: o,
				functionName: c,
				data: r || "0x"
			}),
			request: {
				abi: n.filter((e) => "name" in e && e.name === t.functionName),
				address: i,
				args: o,
				dataSuffix: l,
				functionName: c,
				...u,
				account: d
			}
		};
	} catch (e) {
		throw g(e, {
			abi: n,
			address: i,
			args: o,
			docsPath: "/docs/contract/simulateContract",
			functionName: c,
			sender: d?.address
		});
	}
}
// node_modules/viem/_esm/actions/public/multicall.js
async function w(e, t) {
	let { account: n, authorizationList: r, allowFailure: c = !0, blockHash: l, blockNumber: f, blockOverrides: m, blockTag: v, requireCanonical: b, stateOverride: x } = t, S = t.contracts, C = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, w = t.batchSize ?? C.batchSize ?? 1024, E = t.deployless ?? C.deployless ?? !1, D = (() => {
		if (t.multicallAddress) return t.multicallAddress;
		if (E) return null;
		if (e.chain) return d({
			blockNumber: f,
			chain: e.chain,
			contract: "multicall3"
		});
		throw Error("client chain not configured. multicallAddress is required.");
	})(), O = [[]], k = 0, A = 0;
	for (let e = 0; e < S.length; e++) {
		let { abi: t, address: r, args: i, functionName: a } = S[e];
		try {
			let e = s({
				abi: t,
				args: i,
				functionName: a
			});
			A += (e.length - 2) / 2, w > 0 && A > w && O[k].length > 0 && (k++, A = (e.length - 2) / 2, O[k] = []), O[k] = [...O[k], {
				allowFailure: !0,
				callData: e,
				target: r
			}];
		} catch (e) {
			let o = g(e, {
				abi: t,
				address: r,
				args: i,
				docsPath: "/docs/contract/multicall",
				functionName: a,
				sender: n
			});
			if (!c) throw o;
			O[k] = [...O[k], {
				allowFailure: !0,
				callData: "0x",
				target: r
			}];
		}
	}
	let j = !!e.batch?.multicall, M = j ? O.flatMap((e) => e.map((e) => [e])) : O, N = await Promise.allSettled(M.map((t) => j ? T(e, {
		account: n,
		authorizationList: r,
		batchSize: w,
		blockHash: l,
		blockNumber: f,
		blockOverrides: m,
		blockTag: v,
		call: t[0],
		multicallAddress: D,
		requireCanonical: b,
		stateOverride: x
	}).then((e) => [e]) : h(e, _, "readContract")({
		...D === null ? { code: o } : { address: D },
		abi: i,
		account: n,
		args: [t],
		authorizationList: r,
		blockHash: l,
		blockNumber: f,
		blockOverrides: m,
		blockTag: v,
		functionName: "aggregate3",
		requireCanonical: b,
		stateOverride: x
	}))), P = [];
	for (let e = 0; e < N.length; e++) {
		let t = N[e];
		if (t.status === "rejected") {
			if (!c) throw t.reason;
			for (let n = 0; n < M[e].length; n++) P.push({
				status: "failure",
				error: t.reason,
				result: void 0
			});
			continue;
		}
		let n = t.value;
		for (let t = 0; t < n.length; t++) {
			let { returnData: r, success: i } = n[t], { callData: o } = M[e][t], { abi: s, address: l, functionName: d, args: f } = S[P.length];
			try {
				if (o === "0x") throw new u();
				if (!i) throw new p({ data: r });
				let e = a({
					abi: s,
					args: f,
					data: r,
					functionName: d
				});
				P.push(c ? {
					result: e,
					status: "success"
				} : e);
			} catch (e) {
				let t = g(e, {
					abi: s,
					address: l,
					args: f,
					docsPath: "/docs/contract/multicall",
					functionName: d
				});
				if (!c) throw t;
				P.push({
					error: t,
					result: void 0,
					status: "failure"
				});
			}
		}
	}
	if (P.length !== S.length) throw new y("multicall results mismatch");
	return P;
}
async function T(e, t) {
	let { batchSize: n, call: r, multicallAddress: a, ...s } = t, { wait: u = 0 } = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, { schedule: d } = l({
		id: c([
			"multicall",
			e.uid,
			n,
			a,
			s
		]),
		wait: u,
		shouldSplitBatch(e) {
			return n !== 0 && e.reduce((e, { callData: t }) => e + (t.length - 2) / 2, 0) > n;
		},
		fn: (t) => h(e, _, "readContract")({
			...a === null ? { code: o } : { address: a },
			...s,
			abi: i,
			args: [t],
			functionName: "aggregate3"
		})
	}), [f] = await d(r);
	return f;
}
// node_modules/viem/_esm/constants/address.js
var E = "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", D = "0x0000000000000000000000000000000000000000";
// node_modules/viem/_esm/actions/token/internal.js
function O(e, t) {
	return {
		amount: e,
		decimals: t,
		formatted: m(e, t)
	};
}
function k(e, t) {
	if (typeof e == "bigint") return e;
	let n = e.decimals ?? t;
	return x(e.formatted, A(n));
}
function A(e) {
	if (e === void 0) throw Error("Token decimals are required. Pass `amount.decimals` or select a declared token.");
	return e;
}
function j(e, t) {
	return typeof e == "bigint" ? t : e.decimals ?? t;
}
function M(e, t) {
	let { decimals: n, token: r } = t, i = N(e, r);
	if (i) return {
		address: i.address,
		decimals: n ?? i.decimals
	};
	if (b(r, { strict: !1 })) return {
		address: r,
		decimals: n ?? I(e, r)
	};
	throw Error(`Token "${r}" is not a declared ERC-20 token on the client's \`tokens\` array (with an address for the client's chain), and is not a valid address.`);
}
function N(e, n) {
	let r = e.tokens, i = e.chain?.id;
	if (!r || i === void 0) return;
	let a = F(r, n);
	if (a) return P(a, i);
	if (b(n, { strict: !1 })) for (let e of r) {
		let r = P(e, i);
		if (r && t(r.address, n)) return r;
	}
}
function P(e, t) {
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
function F(e, t) {
	let n = t.toLowerCase();
	for (let t of e) if (t.symbol?.toLowerCase() === n) return t;
}
function I(e, n) {
	let r = e.tokens, i = e.chain?.id;
	if (r && i !== void 0) for (let e of r) {
		let r = P(e, i);
		if (r && t(r.address, n)) return r.decimals;
	}
}
async function L(t, n) {
	let { address: r, decimals: i } = M(t, n);
	return i === void 0 ? {
		address: r,
		decimals: await _(t, {
			abi: e,
			address: r,
			functionName: "decimals"
		})
	} : {
		address: r,
		decimals: i
	};
}
function R(e) {
	let { account: t, chain: n, gas: r, maxFeePerGas: i, maxPriorityFeePerGas: a, nonce: o } = e;
	return {
		account: t,
		chain: n,
		gas: r,
		maxFeePerGas: i,
		maxPriorityFeePerGas: a,
		nonce: o
	};
}
function z(e) {
	return {
		...e,
		data: s(e),
		to: e.address
	};
}
export { M as a, k as c, w as d, C as f, j as i, E as l, x as m, N as n, L as o, S as p, R as r, O as s, z as t, D as u };
