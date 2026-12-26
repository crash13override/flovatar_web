import { Dt as e, Et as t, Mn as n, c as r, ln as i, r as a, u as o } from "./call-CzYIhsR4.js";
import { _ as s, at as c, d as l, h as u, l as d, m as f, qt as p, u as m, ut as h } from "./AbiItem-DqXzfrn1.js";
import { P as g, i as _ } from "./getAddress-CHQ-dWP5.js";
// node_modules/viem/_esm/utils/chain/assertCurrentChain.js
function v({ chain: n, currentChainId: r }) {
	if (!n) throw new e();
	if (r !== n.id) throw new t({
		chain: n,
		currentChainId: r
	});
}
// node_modules/viem/_esm/actions/wallet/sendTransaction.js
var y = new _(128);
async function b(e, t) {
	let { account: _ = e.account, assertChainId: b = !0, chain: x = e.chain, accessList: S, authorizationList: C, blobs: w, data: T, dataSuffix: E = typeof e.dataSuffix == "string" ? e.dataSuffix : e.dataSuffix?.value, gas: D, gasPrice: O, maxFeePerBlobGas: k, maxFeePerGas: A, maxPriorityFeePerGas: j, nonce: M, type: N, value: P, ...F } = t;
	if (_ === void 0) throw new m({ docsPath: "/docs/actions/wallet/sendTransaction" });
	let I = _ ? n(_) : null, L;
	try {
		a(t);
		let n = await (async () => {
			if (t.to) return t.to;
			if (t.to !== null && C && C.length > 0) return await p({ authorization: C[0] }).catch(() => {
				throw new g("`to` is required. Could not infer from `authorizationList`.");
			});
		})();
		if (I?.type === "json-rpc" || I === null) {
			let t;
			x !== null && (t = await c(e, s, "getChainId")({}), b && v({
				currentChainId: t,
				chain: x
			}));
			let a = e.chain?.formatters?.transactionRequest?.format, l = (a || r)({
				...o(F, { format: a }),
				accessList: S,
				account: I,
				authorizationList: C,
				blobs: w,
				chainId: t,
				data: E ? i([T ?? "0x", E]) : T,
				gas: D,
				gasPrice: O,
				maxFeePerBlobGas: k,
				maxFeePerGas: A,
				maxPriorityFeePerGas: j,
				nonce: M,
				to: n,
				type: N,
				value: P
			}, "sendTransaction"), u = y.get(e.uid), d = u ? "wallet_sendTransaction" : "eth_sendTransaction";
			try {
				return await e.request({
					method: d,
					params: [l]
				}, { retryCount: 0 });
			} catch (t) {
				if (u === !1) throw t;
				let n = t;
				if (n.name === "InvalidInputRpcError" || n.name === "InvalidParamsRpcError" || n.name === "MethodNotFoundRpcError" || n.name === "MethodNotSupportedRpcError") return await e.request({
					method: "wallet_sendTransaction",
					params: [l]
				}, { retryCount: 0 }).then((t) => (y.set(e.uid, !0), t)).catch((t) => {
					let r = t;
					throw r.name === "MethodNotFoundRpcError" || r.name === "MethodNotSupportedRpcError" ? (y.set(e.uid, !1), n) : r;
				});
				throw n;
			}
		}
		if (I?.type === "local") {
			let t = (() => {
				if (!I.nonceManager || M !== void 0) return I.nonceManager;
				let e = I.nonceManager;
				return {
					async consume(t) {
						L = {
							address: t.address,
							chainId: t.chainId
						};
						let n = await e.consume(t);
						return L = {
							...L,
							nonce: n
						}, n;
					},
					get(t) {
						return e.get(t);
					},
					increment(t) {
						return e.increment(t);
					},
					reset(t) {
						return e.reset(t);
					}
				};
			})(), r = await c(e, u, "prepareTransactionRequest")({
				account: I,
				accessList: S,
				authorizationList: C,
				blobs: w,
				chain: x,
				data: E ? i([T ?? "0x", E]) : T,
				gas: D,
				gasPrice: O,
				maxFeePerBlobGas: k,
				maxFeePerGas: A,
				maxPriorityFeePerGas: j,
				nonce: M,
				nonceManager: t,
				parameters: [...f, "sidecars"],
				type: N,
				value: P,
				...F,
				to: n
			}), a = x?.serializers?.transaction, o = await I.signTransaction(r, { serializer: a }), s = (x ?? e.chain)?.serializers?.transactionEnvelope, l = s ? await s({
				serializedTransaction: o,
				transaction: r
			}) : o;
			return await c(e, d, "sendRawTransaction")({ serializedTransaction: l });
		}
		throw I?.type === "smart" ? new l({
			metaMessages: ["Consider using the `sendUserOperation` Action instead."],
			docsPath: "/docs/actions/bundler/sendUserOperation",
			type: "smart"
		}) : new l({
			docsPath: "/docs/actions/wallet/sendTransaction",
			type: I?.type
		});
	} catch (e) {
		throw e instanceof l ? e : (L && I?.nonceManager?.reset(L), h(e, {
			...t,
			account: I,
			chain: t.chain || void 0
		}));
	}
}
export { v as n, b as t };
