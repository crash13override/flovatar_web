import { Jt as e, Mn as t, Xt as n, Yt as r, fn as i, ln as a, o } from "./call-CzYIhsR4.js";
import { Ft as s, _ as c, at as l, it as u, pt as d, u as f, ut as p } from "./AbiItem-DqXzfrn1.js";
import { P as m, b as h, f as g, g as _, v } from "./getAddress-CHQ-dWP5.js";
import { d as y, f as b, u as x } from "./_esm-DvgOagL1.js";
import { c as S } from "./verifyHash-C8vbNM8h.js";
import { t as C } from "./sendTransaction-DjCSBzw3.js";
// node_modules/viem/_esm/errors/calls.js
var w = class extends m {
	constructor(e) {
		super(`Call bundle failed with status: ${e.statusCode}`, { name: "BundleFailedError" }), Object.defineProperty(this, "result", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.result = e;
	}
}, T = "0x5792579257925792579257925792579257925792579257925792579257925792", E = g(0, { size: 32 });
async function D(e, r) {
	let { account: i = e.account, chain: o = e.chain, experimental_fallback: c, experimental_fallbackDelay: l = 32, forceAtomic: u = !1, id: f, version: h = "2.0.0" } = r, v = i ? t(i) : null, y = r.capabilities;
	e.dataSuffix && !r.capabilities?.dataSuffix && (y = typeof e.dataSuffix == "string" ? {
		...r.capabilities,
		dataSuffix: {
			value: e.dataSuffix,
			optional: !0
		}
	} : {
		...r.capabilities,
		dataSuffix: {
			value: e.dataSuffix.value,
			...e.dataSuffix.required ? {} : { optional: !0 }
		}
	});
	let b = r.calls.map((e) => {
		let t = e, r = t.abi ? n({
			abi: t.abi,
			functionName: t.functionName,
			args: t.args
		}) : t.data;
		return {
			data: t.dataSuffix ? a([r ?? "0x", t.dataSuffix]) : r,
			to: t.to,
			value: t.value ? g(t.value) : void 0
		};
	});
	try {
		let t = await e.request({
			method: "wallet_sendCalls",
			params: [{
				atomicRequired: u,
				calls: b,
				capabilities: y,
				chainId: g(o.id),
				from: v?.address,
				id: f,
				version: h
			}]
		}, { retryCount: 0 });
		return typeof t == "string" ? { id: t } : t;
	} catch (t) {
		let n = t;
		if (c && (n.name === "MethodNotFoundRpcError" || n.name === "MethodNotSupportedRpcError" || n.name === "UnknownRpcError" || n.details.toLowerCase() === "this request method is not supported" || n.details.toLowerCase().includes("does not exist / is not available") || n.details.toLowerCase().includes("missing or invalid. request()") || n.details.toLowerCase().includes("did not match any variant of untagged enum") || n.details.toLowerCase().includes("account upgraded to unsupported contract") || n.details.toLowerCase().includes("eip-7702 not supported") || n.details.toLowerCase().includes("unsupported wc_ method") || n.details.toLowerCase().includes("feature toggled misconfigured") || n.details.toLowerCase().includes("jsonrpcengine: response has no error or result for request"))) {
			if (y && Object.values(y).some((e) => !e.optional)) {
				let e = "non-optional `capabilities` are not supported on fallback to `eth_sendTransaction`.";
				throw new s(new m(e, { details: e }));
			}
			if (u && b.length > 1) {
				let e = "`forceAtomic` is not supported on fallback to `eth_sendTransaction`.";
				throw new d(new m(e, { details: e }));
			}
			let t = [];
			for (let n of b) {
				try {
					let r = await C(e, {
						account: v,
						chain: o,
						data: n.data,
						to: n.to,
						value: n.value ? _(n.value) : void 0
					});
					t.push({
						status: "fulfilled",
						value: r
					});
				} catch (e) {
					t.push({
						reason: e,
						status: "rejected"
					});
				}
				l > 0 && await new Promise((e) => setTimeout(e, l));
			}
			if (t.every((e) => e.status === "rejected")) throw t[0].reason;
			let n = t.map((e) => e.status === "fulfilled" ? e.value : E);
			return { id: a([
				...n,
				g(o.id, { size: 32 }),
				T
			]) };
		}
		throw p(t, {
			...r,
			account: v,
			chain: r.chain
		});
	}
}
// node_modules/viem/_esm/actions/wallet/getCallsStatus.js
async function O(e, t) {
	async function n(t) {
		if (t.endsWith("5792579257925792579257925792579257925792579257925792579257925792")) {
			let n = h(i(t, -64, -32)), r = i(t, 0, -64).slice(2).match(/.{1,64}/g), a = await Promise.all(r.map((t) => E.slice(2) === t ? void 0 : e.request({
				method: "eth_getTransactionReceipt",
				params: [`0x${t}`]
			}, { dedupe: !0 }))), o = a.some((e) => e === null) ? 100 : a.every((e) => e?.status === "0x1") ? 200 : a.every((e) => e?.status === "0x0") ? 500 : 600;
			return {
				atomic: !1,
				chainId: v(n),
				receipts: a.filter(Boolean),
				status: o,
				version: "2.0.0"
			};
		}
		return e.request({
			method: "wallet_getCallsStatus",
			params: [t]
		});
	}
	let { atomic: r = !1, chainId: a, receipts: o, version: s = "2.0.0", ...c } = await n(t.id), [l, u] = (() => {
		let e = c.status;
		return e >= 100 && e < 200 ? ["pending", e] : e >= 200 && e < 300 ? ["success", e] : e >= 300 && e < 700 ? ["failure", e] : e === "CONFIRMED" ? ["success", 200] : e === "PENDING" ? ["pending", 100] : [void 0, e];
	})();
	return {
		...c,
		atomic: r,
		chainId: a ? v(a) : void 0,
		receipts: o?.map((e) => ({
			...e,
			blockNumber: _(e.blockNumber),
			gasUsed: _(e.gasUsed),
			status: S[e.status]
		})) ?? [],
		statusCode: u,
		status: l,
		version: s
	};
}
// node_modules/viem/_esm/actions/wallet/waitForCallsStatus.js
var k = /*#__PURE__*/ new WeakMap(), A = 0;
function j(e) {
	let t = k.get(e);
	return t === void 0 && (t = ++A, k.set(e, t)), t;
}
async function M(e, t) {
	let { id: n, pollingInterval: i = e.pollingInterval, status: a = ({ statusCode: e }) => e === 200 || e >= 300, retryCount: s = 4, retryDelay: c = ({ count: e }) => ~~(1 << e) * 200, timeout: u = 6e4, throwOnFailure: d = !1 } = t, f = r([
		"waitForCallsStatus",
		e.uid,
		n,
		{
			pollingInterval: i,
			retryCount: s,
			retryDelay: typeof t.retryDelay == "function" ? ["function", j(t.retryDelay)] : t.retryDelay,
			status: t.status ? j(t.status) : void 0,
			throwOnFailure: d
		}
	]), { promise: p, resolve: m, reject: h } = o(), g, _ = y(f, {
		resolve: m,
		reject: h
	}, (t) => {
		let r = x(async () => {
			let i = (e) => {
				clearTimeout(g), r(), e(), _();
			};
			try {
				let r = await b(async () => {
					let t = await l(e, O, "getCallsStatus")({ id: n });
					if (d && t.status === "failure") throw new w(t);
					return t;
				}, {
					retryCount: s,
					delay: c
				});
				if (!a(r)) return;
				i(() => t.resolve(r));
			} catch (e) {
				i(() => t.reject(e));
			}
		}, {
			interval: i,
			emitOnBegin: !0
		});
		return r;
	});
	return g = u ? setTimeout(() => {
		_(), clearTimeout(g), h(new N({ id: n }));
	}, u) : void 0, await p.finally(() => _());
}
var N = class extends m {
	constructor({ id: e }) {
		super(`Timed out while waiting for call bundle with id "${e}" to be confirmed.`, { name: "WaitForCallsStatusTimeoutError" });
	}
};
// node_modules/viem/_esm/actions/wallet/prepareAuthorization.js
async function P(n, r) {
	let { account: i = n.account, chainId: a, nonce: o } = r;
	if (!i) throw new f({ docsPath: "/docs/eip7702/prepareAuthorization" });
	let s = t(i), d = (() => {
		if (r.executor) return r.executor === "self" ? r.executor : t(r.executor);
	})(), p = {
		address: r.contractAddress ?? r.address,
		chainId: a,
		nonce: o
	};
	return p.chainId === void 0 && (p.chainId = n.chain?.id ?? await l(n, c, "getChainId")({})), p.nonce === void 0 && (p.nonce = await l(n, u, "getTransactionCount")({
		address: s.address,
		blockTag: "pending"
	}), (d === "self" || d?.address && e(d.address, s.address)) && (p.nonce += 1)), p;
}
export { D as i, M as n, O as r, P as t };
