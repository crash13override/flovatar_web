import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./react-dom-AYXXukc-.js";
import { W as i, d as a } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { Bt as o, E as s, Mn as c, Vt as l, Zt as u, c as d, fn as f, ln as p, r as m, u as h } from "./call-CzYIhsR4.js";
import { C as g, Xt as _, Yt as v, _ as y, at as b, d as x, et as S, g as C, h as w, l as T, m as ee, nt as E, qt as te, tt as ne, u as D, ut as re } from "./AbiItem-DqXzfrn1.js";
import { P as ie, a as ae, f as O, i as oe, m as k, n as se, p as ce, t as le } from "./getAddress-CHQ-dWP5.js";
import { c as A, i as j, l as M, n as ue, o as de, r as fe, s as pe } from "./_esm-DvgOagL1.js";
import { n as me, t as he } from "./sendTransaction-DjCSBzw3.js";
import { n as ge, r as _e, t as ve } from "./writeContract-uLeQtx-j.js";
import { a as ye, c as be, f as xe, i as Se, p as Ce, r as N, t as we } from "./internal-gBb-LG73.js";
import { i as Te, n as Ee, r as De, t as Oe } from "./prepareAuthorization-6-h-QbQO.js";
import { s as ke } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { s as P } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { B as Ae, C as F, F as je, I as Me, M as I, O as Ne, P as L, R as Pe, T as R, b as z, j as B, n as Fe, o as V, p as Ie, t as H, w as Le, x as Re } from "./keyboard-TolTWQEP.js";
import { c as ze, i as Be, l as Ve, n as He, t as Ue, u as We } from "./use-resolve-button-type-CmrHy17d.js";
import { _ as Ge, a as U, c as Ke, d as qe, f as Je, g as Ye, h as W, i as Xe, l as Ze, m as Qe, n as $e, o as G, p as et, r as K, s as tt, t as nt, u as rt } from "./use-text-value-DqOxU0I0.js";
import { C as it, F as at, M as ot, N as st, O as ct, P as lt, S as ut, T as dt, b as ft, c as pt, d as mt, f as ht, h as gt, j as q, k as _t, m as vt, n as yt, o as bt, p as xt, s as St, u as Ct, w as wt, x as Tt } from "./portal-YJTa2IEt.js";
import { d as Et, r as Dt } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as Ot } from "./ChevronDownIcon-BA7P6nz9.js";
import { t as kt } from "./WalletIcon-DXw8tjxd.js";
import { t as At } from "./ErrorMessage-D8VaAP5m-H_S9qp2v.js";
import { n as jt, u as Mt } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { t as Nt } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as Pt } from "./getChainName-DjpPdUSc-D7nb3kMJ.js";
import { t as Ft } from "./getErc20Balance-ByUhZ_P--CUebyPX4.js";
import { i as It, n as Lt, t as Rt } from "./Value-DTgR824E-B6KnuKpo.js";
import { t as zt } from "./Subtitle-CV-2yKE4-CKh1Pt0m.js";
import { t as Bt } from "./Title-BnzYV3Is-Dms0zHVF.js";
import { t as Vt } from "./Chip-CZKIKt9K-C8LfYxFE.js";
import { n as Ht } from "./TransferOrBridgeLoadingScreen-lA-PrNzV-Bjutz5e6.js";
import { n as Ut, t as Wt } from "./shared-FM0rljBt-CxWLbtwz.js";
import { t as Gt } from "./formatErc20TokenAmount-BuPk9xcy-BqnIcPcC.js";
import { i as Kt } from "./ethers-P9w5yygA-DRgPCHlZ.js";
import { a as qt, c as Jt, l as Yt, n as Xt, t as Zt } from "./styles-BhovKzpI-ti3b5YE7.js";
// node_modules/viem/_esm/actions/token/approve.js
async function J(e, t) {
	return J.inner(ve, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		return await t(n, {
			...r,
			...e.call(n, r)
		});
	};
	function t(e, t) {
		return we(Qt(e, t));
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.estimateGas = async function(t, n) {
		return Ce(t, {
			...N(n),
			...e.call(t, n)
		});
	}, e.simulate = async function(t, n) {
		return xe(t, {
			...N(n),
			...e.call(t, n)
		});
	}, e.extractEvent = function(e) {
		let [t] = _({
			abi: s,
			logs: e,
			eventName: "Approval",
			strict: !0
		});
		if (!t) throw Error("`Approval` event not found.");
		return t;
	};
})(J ||= {});
function Qt(e, t) {
	let { amount: n, spender: r, token: i } = t, { address: a, decimals: o } = ye(e, { token: i });
	return {
		abi: s,
		address: a,
		args: [r, be(n, o)],
		functionName: "approve"
	};
}
// node_modules/viem/_esm/actions/wallet/sendTransactionSync.js
var $t = new oe(128);
async function en(e, t) {
	let { account: n = e.account, assertChainId: r = !0, chain: i = e.chain, accessList: a, authorizationList: s, blobs: u, data: g, dataSuffix: _ = typeof e.dataSuffix == "string" ? e.dataSuffix : e.dataSuffix?.value, gas: S, gasPrice: C, maxFeePerBlobGas: T, maxFeePerGas: E, maxPriorityFeePerGas: ne, nonce: O, pollingInterval: oe, throwOnReceiptRevert: k, type: se, value: ce, ...le } = t, A = t.timeout ?? Math.max((i?.blockTime ?? 0) * 3, 5e3);
	if (n === void 0) throw new D({ docsPath: "/docs/actions/wallet/sendTransactionSync" });
	let j = n ? c(n) : null, M;
	try {
		m(t);
		let n = await (async () => {
			if (t.to) return t.to;
			if (t.to !== null && s && s.length > 0) return await te({ authorization: s[0] }).catch(() => {
				throw new ie("`to` is required. Could not infer from `authorizationList`.");
			});
		})();
		if (j?.type === "json-rpc" || j === null) {
			let t;
			i !== null && (t = await b(e, y, "getChainId")({}), r && me({
				currentChainId: t,
				chain: i
			}));
			let c = e.chain?.formatters?.transactionRequest?.format, l = (c || d)({
				...h(le, { format: c }),
				accessList: a,
				account: j,
				authorizationList: s,
				blobs: u,
				chainId: t,
				data: _ ? p([g ?? "0x", _]) : g,
				gas: S,
				gasPrice: C,
				maxFeePerBlobGas: T,
				maxFeePerGas: E,
				maxPriorityFeePerGas: ne,
				nonce: O,
				to: n,
				type: se,
				value: ce
			}, "sendTransaction"), f = $t.get(e.uid), m = f ? "wallet_sendTransaction" : "eth_sendTransaction", v = await (async () => {
				try {
					return await e.request({
						method: m,
						params: [l]
					}, { retryCount: 0 });
				} catch (t) {
					if (f === !1) throw t;
					let n = t;
					if (n.name === "InvalidInputRpcError" || n.name === "InvalidParamsRpcError" || n.name === "MethodNotFoundRpcError" || n.name === "MethodNotSupportedRpcError") return await e.request({
						method: "wallet_sendTransaction",
						params: [l]
					}, { retryCount: 0 }).then((t) => ($t.set(e.uid, !0), t)).catch((t) => {
						let r = t;
						throw r.name === "MethodNotFoundRpcError" || r.name === "MethodNotSupportedRpcError" ? ($t.set(e.uid, !1), n) : r;
					});
					throw n;
				}
			})(), x = await b(e, pe, "waitForTransactionReceipt")({
				checkReplacement: !1,
				hash: v,
				pollingInterval: oe,
				timeout: A
			});
			if (k && x.status === "reverted") throw new o({ receipt: x });
			return x;
		}
		if (j?.type === "local") {
			let r = (() => {
				if (!j.nonceManager || O !== void 0) return j.nonceManager;
				let e = j.nonceManager;
				return {
					async consume(t) {
						M = {
							address: t.address,
							chainId: t.chainId
						};
						let n = await e.consume(t);
						return M = {
							...M,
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
			})(), c = await b(e, w, "prepareTransactionRequest")({
				account: j,
				accessList: a,
				authorizationList: s,
				blobs: u,
				chain: i,
				data: _ ? p([g ?? "0x", _]) : g,
				gas: S,
				gasPrice: C,
				maxFeePerBlobGas: T,
				maxFeePerGas: E,
				maxPriorityFeePerGas: ne,
				nonce: O,
				nonceManager: r,
				parameters: [...ee, "sidecars"],
				type: se,
				value: ce,
				...le,
				to: n
			}), d = i?.serializers?.transaction, m = await j.signTransaction(c, { serializer: d }), h = (i ?? e.chain)?.serializers?.transactionEnvelope, y = h ? await h({
				serializedTransaction: m,
				transaction: c
			}) : m, x = Date.now();
			try {
				return await b(e, de, "sendRawTransactionSync")({
					serializedTransaction: y,
					throwOnReceiptRevert: k,
					timeout: t.timeout
				});
			} catch (t) {
				let n = t instanceof ie ? t.walk((e) => e?.code === 4) : null;
				if (!n) throw t;
				M = void 0;
				let r = (() => {
					let { data: e } = n;
					if (typeof e == "string" && ge(e)) return e;
					if (f(y, 0, 1) === "0x03") {
						let e = _e(f(y, 1));
						if (e.length === 4 && Array.isArray(e[0])) return ae(p(["0x03", v(e[0])]));
					}
					return ae(y);
				})(), i = A - (Date.now() - x);
				if (i <= 0) throw new l({ hash: r });
				let a = await b(e, pe, "waitForTransactionReceipt")({
					checkReplacement: !1,
					hash: r,
					pollingInterval: oe,
					timeout: i
				});
				if (k && a.status === "reverted") throw new o({ receipt: a });
				return a;
			}
		}
		throw j?.type === "smart" ? new x({
			metaMessages: ["Consider using the `sendUserOperation` Action instead."],
			docsPath: "/docs/actions/bundler/sendUserOperation",
			type: "smart"
		}) : new x({
			docsPath: "/docs/actions/wallet/sendTransactionSync",
			type: j?.type
		});
	} catch (e) {
		throw e instanceof x ? e : (M && !(e instanceof o) && j?.nonceManager?.reset(M), re(e, {
			...t,
			account: j,
			chain: t.chain || void 0
		}));
	}
}
// node_modules/viem/_esm/actions/wallet/writeContractSync.js
async function tn(e, t) {
	return ve.internal(e, en, "sendTransactionSync", t);
}
// node_modules/viem/_esm/actions/token/approveSync.js
async function nn(e, t) {
	let { amount: n, token: r, throwOnReceiptRevert: i = !0 } = t, { decimals: a } = ye(e, { token: r }), o = Se(n, a), s = await J.inner(tn, e, {
		...t,
		throwOnReceiptRevert: i
	}), { args: c } = J.extractEvent(s.logs);
	return {
		...c,
		...o === void 0 ? {} : {
			decimals: o,
			formatted: g(c.value, o)
		},
		receipt: s
	};
}
// node_modules/viem/_esm/actions/token/transfer.js
async function Y(e, t) {
	return Y.inner(ve, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		return await t(n, {
			...r,
			...e.call(n, r)
		});
	};
	function t(e, t) {
		return we(rn(e, t));
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.estimateGas = async function(t, n) {
		return Ce(t, {
			...N(n),
			...e.call(t, n)
		});
	}, e.simulate = async function(t, n) {
		return xe(t, {
			...N(n),
			...e.call(t, n)
		});
	}, e.extractEvent = function(e) {
		let [t] = _({
			abi: s,
			logs: e,
			eventName: "Transfer",
			strict: !0
		});
		if (!t) throw Error("`Transfer` event not found.");
		return t;
	};
})(Y ||= {});
function rn(e, t) {
	let { amount: n, from: r, to: i, token: a } = t, { address: o, decimals: c } = ye(e, { token: a }), l = be(n, c);
	return r ? {
		abi: s,
		address: o,
		args: [
			r,
			i,
			l
		],
		functionName: "transferFrom"
	} : {
		abi: s,
		address: o,
		args: [i, l],
		functionName: "transfer"
	};
}
// node_modules/viem/_esm/actions/token/transferSync.js
async function an(e, t) {
	let { amount: n, token: r, throwOnReceiptRevert: i = !0 } = t, { decimals: a } = ye(e, { token: r }), o = Se(n, a), s = await Y.inner(tn, e, {
		...t,
		throwOnReceiptRevert: i
	}), { args: c } = Y.extractEvent(s.logs);
	return {
		...c,
		...o === void 0 ? {} : {
			decimals: o,
			formatted: g(c.value, o)
		},
		receipt: s
	};
}
// node_modules/viem/_esm/actions/wallet/addChain.js
async function on(e, { chain: t }) {
	let { id: n, name: r, nativeCurrency: i, rpcUrls: a, blockExplorers: o } = t;
	await e.request({
		method: "wallet_addEthereumChain",
		params: [{
			chainId: O(n),
			chainName: r,
			nativeCurrency: i,
			rpcUrls: a.default.http,
			blockExplorerUrls: o ? Object.values(o).map(({ url: e }) => e) : void 0
		}]
	}, {
		dedupe: !0,
		retryCount: 0
	});
}
// node_modules/viem/_esm/actions/wallet/deployContract.js
function sn(e, t) {
	let { abi: n, args: r, bytecode: i, ...a } = t, o = u({
		abi: n,
		args: r,
		bytecode: i
	});
	return he(e, {
		...a,
		...a.authorizationList ? { to: null } : {},
		data: o
	});
}
// node_modules/viem/_esm/actions/wallet/getAddresses.js
async function cn(e) {
	return e.account?.type === "local" ? [e.account.address] : (await e.request({ method: "eth_accounts" }, { dedupe: !0 })).map((e) => le(e));
}
// node_modules/viem/_esm/actions/wallet/getCapabilities.js
async function ln(e, t = {}) {
	let { account: n = e.account, chainId: r } = t, i = n ? c(n) : void 0, a = r ? [i?.address, [O(r)]] : [i?.address], o = await e.request({
		method: "wallet_getCapabilities",
		params: a
	}), s = {};
	for (let [e, t] of Object.entries(o)) {
		s[Number(e)] = {};
		for (let [n, r] of Object.entries(t)) n === "addSubAccount" && (n = "unstable_addSubAccount"), s[Number(e)][n] = r;
	}
	return typeof r == "number" ? s[r] : s;
}
// node_modules/viem/_esm/actions/wallet/getPermissions.js
async function un(e) {
	return await e.request({ method: "wallet_getPermissions" }, { dedupe: !0 });
}
// node_modules/viem/_esm/actions/wallet/requestAddresses.js
async function dn(e) {
	return (await e.request({ method: "eth_requestAccounts" }, {
		dedupe: !0,
		retryCount: 0
	})).map((e) => se(e));
}
// node_modules/viem/_esm/actions/wallet/requestPermissions.js
async function fn(e, t) {
	return e.request({
		method: "wallet_requestPermissions",
		params: [t]
	}, { retryCount: 0 });
}
// node_modules/viem/_esm/actions/wallet/sendCallsSync.js
async function pn(e, t) {
	let { chain: n = e.chain } = t, r = t.timeout ?? Math.max((n?.blockTime ?? 0) * 3, 5e3), i = await b(e, Te, "sendCalls")(t);
	return await b(e, Ee, "waitForCallsStatus")({
		...t,
		id: i.id,
		timeout: r
	});
}
// node_modules/viem/_esm/actions/wallet/showCallsStatus.js
async function mn(e, t) {
	let { id: n } = t;
	await e.request({
		method: "wallet_showCallsStatus",
		params: [n]
	});
}
// node_modules/viem/_esm/actions/wallet/signAuthorization.js
async function hn(e, t) {
	let { account: n = e.account } = t;
	if (!n) throw new D({ docsPath: "/docs/eip7702/signAuthorization" });
	let r = c(n);
	if (!r.signAuthorization) throw new x({
		docsPath: "/docs/eip7702/signAuthorization",
		metaMessages: ["The `signAuthorization` Action does not support JSON-RPC Accounts."],
		type: r.type
	});
	let i = await Oe(e, t);
	return r.signAuthorization(i);
}
// node_modules/viem/_esm/actions/wallet/signMessage.js
async function gn(e, { account: t = e.account, message: n }) {
	if (!t) throw new D({ docsPath: "/docs/actions/wallet/signMessage" });
	let r = c(t);
	if (r.signMessage) return r.signMessage({ message: n });
	let i = typeof n == "string" ? ce(n) : n.raw instanceof Uint8Array ? k(n.raw) : n.raw;
	return e.request({
		method: "personal_sign",
		params: [i, r.address]
	}, { retryCount: 0 });
}
// node_modules/viem/_esm/actions/wallet/signTransaction.js
async function _n(e, t) {
	let { account: n = e.account, chain: r = e.chain, ...i } = t;
	if (!n) throw new D({ docsPath: "/docs/actions/wallet/signTransaction" });
	let a = c(n);
	m({
		account: a,
		...t
	});
	let o = await b(e, y, "getChainId")({});
	r !== null && me({
		currentChainId: o,
		chain: r
	});
	let s = (r?.formatters || e.chain?.formatters)?.transactionRequest?.format || d;
	return a.signTransaction ? a.signTransaction({
		...i,
		account: a,
		chainId: o
	}, { serializer: e.chain?.serializers?.transaction }) : await e.request({
		method: "eth_signTransaction",
		params: [{
			...s({
				...i,
				account: a
			}, "signTransaction"),
			chainId: O(o),
			from: a.address
		}]
	}, { retryCount: 0 });
}
// node_modules/viem/_esm/actions/wallet/signTypedData.js
async function vn(e, t) {
	let { account: n = e.account, domain: r, message: i, primaryType: a } = t;
	if (!n) throw new D({ docsPath: "/docs/actions/wallet/signTypedData" });
	let o = c(n), s = {
		EIP712Domain: S({ domain: r }),
		...t.types
	};
	if (E({
		domain: r,
		message: i,
		primaryType: a,
		types: s
	}), o.signTypedData) return o.signTypedData({
		domain: r,
		message: i,
		primaryType: a,
		types: s
	});
	let l = ne({
		domain: r,
		message: i,
		primaryType: a,
		types: s
	});
	return e.request({
		method: "eth_signTypedData_v4",
		params: [o.address, l]
	}, { retryCount: 0 });
}
// node_modules/viem/_esm/actions/wallet/switchChain.js
async function yn(e, { id: t }) {
	await e.request({
		method: "wallet_switchEthereumChain",
		params: [{ chainId: O(t) }]
	}, { retryCount: 0 });
}
// node_modules/viem/_esm/actions/wallet/watchAsset.js
async function bn(e, t) {
	return await e.request({
		method: "wallet_watchAsset",
		params: t
	}, { retryCount: 0 });
}
// node_modules/viem/_esm/clients/decorators/wallet.js
function xn(e) {
	return {
		addChain: (t) => on(e, t),
		deployContract: (t) => sn(e, t),
		fillTransaction: (t) => C(e, t),
		getAddresses: () => cn(e),
		getCallsStatus: (t) => De(e, t),
		getCapabilities: (t) => ln(e, t),
		getChainId: () => y(e),
		getPermissions: () => un(e),
		prepareAuthorization: (t) => Oe(e, t),
		prepareTransactionRequest: (t) => w(e, t),
		requestAddresses: () => dn(e),
		requestPermissions: (t) => fn(e, t),
		sendCalls: (t) => Te(e, t),
		sendCallsSync: (t) => pn(e, t),
		sendRawTransaction: (t) => T(e, t),
		sendRawTransactionSync: (t) => de(e, t),
		sendTransaction: (t) => he(e, t),
		sendTransactionSync: (t) => en(e, t),
		showCallsStatus: (t) => mn(e, t),
		signAuthorization: (t) => hn(e, t),
		signMessage: (t) => gn(e, t),
		signTransaction: (t) => _n(e, t),
		signTypedData: (t) => vn(e, t),
		switchChain: (t) => yn(e, t),
		waitForCallsStatus: (t) => Ee(e, t),
		watchAsset: (t) => bn(e, t),
		writeContract: (t) => ve(e, t),
		writeContractSync: (t) => tn(e, t),
		token: {
			approve: A(e, J),
			approveSync: A(e, nn),
			transfer: A(e, Y),
			transferSync: A(e, an)
		}
	};
}
// node_modules/viem/_esm/clients/createWalletClient.js
function Sn(e) {
	let { key: t = "wallet", name: n = "Wallet Client", transport: r } = e;
	return M({
		...e,
		key: t,
		name: n,
		transport: r,
		type: "walletClient"
	}).extend(xn);
}
// node_modules/viem/_esm/clients/transports/custom.js
function Cn(e, t = {}) {
	let { key: n = "custom", methods: r, name: i = "Custom Provider", retryDelay: a } = t;
	return ({ retryCount: o }) => fe({
		key: n,
		methods: r,
		name: i,
		request: e.request.bind(e),
		retryCount: t.retryCount ?? o,
		retryDelay: a,
		type: "custom"
	});
}
// node_modules/@headlessui/react/dist/hooks/use-tree-walker.js
var wn = /* @__PURE__ */ e(r(), 1), X = /* @__PURE__ */ e(t(), 1);
function Tn(e, { container: t, accept: n, walk: r }) {
	let i = (0, X.useRef)(n), a = (0, X.useRef)(r);
	(0, X.useEffect)(() => {
		i.current = n, a.current = r;
	}, [n, r]), L(() => {
		if (!t || !e) return;
		let n = Ae(t);
		if (!n) return;
		let r = i.current, o = a.current, s = Object.assign((e) => r(e), { acceptNode: r }), c = n.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, s, !1);
		for (; c.nextNode();) o(c.currentNode);
	}, [
		t,
		e,
		i,
		a
	]);
}
// node_modules/@headlessui/react/dist/components/menu/menu-machine.js
var En = Object.defineProperty, Dn = (e, t, n) => t in e ? En(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, On = (e, t, n) => (Dn(e, typeof t == "symbol" ? t : t + "", n), n), Z = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Z || {}), kn = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Other = 1] = "Other", e))(kn || {}), Q = ((e) => (e[e.OpenMenu = 0] = "OpenMenu", e[e.CloseMenu = 1] = "CloseMenu", e[e.GoToItem = 2] = "GoToItem", e[e.Search = 3] = "Search", e[e.ClearSearch = 4] = "ClearSearch", e[e.RegisterItems = 5] = "RegisterItems", e[e.UnregisterItems = 6] = "UnregisterItems", e[e.SetButtonElement = 7] = "SetButtonElement", e[e.SetItemsElement = 8] = "SetItemsElement", e[e.SortItems = 9] = "SortItems", e[e.MarkButtonAsMoved = 10] = "MarkButtonAsMoved", e))(Q || {});
function An(e, t = (e) => e) {
	let n = e.activeItemIndex === null ? null : e.items[e.activeItemIndex], r = ft(t(e.items.slice()), (e) => e.dataRef.current.domRef.current), i = n ? r.indexOf(n) : null;
	return i === -1 && (i = null), {
		items: r,
		activeItemIndex: i
	};
}
var jn = {
	1(e) {
		if (e.menuState === 1) return e;
		let t = e.buttonElement ? K.Tracked($e(e.buttonElement)) : e.buttonPositionState;
		return {
			...e,
			activeItemIndex: null,
			pendingFocus: { focus: U.Nothing },
			menuState: 1,
			buttonPositionState: t
		};
	},
	0(e, t) {
		return e.menuState === 0 ? e : {
			...e,
			__demoMode: !1,
			pendingFocus: t.focus,
			menuState: 0,
			buttonPositionState: K.Idle
		};
	},
	2: (e, t) => {
		if (e.menuState === 1) return e;
		let n = {
			...e,
			searchQuery: "",
			activationTrigger: t.trigger ?? 1,
			__demoMode: !1
		};
		if (t.focus === U.Nothing) return {
			...n,
			activeItemIndex: null
		};
		if (t.focus === U.Specific) return {
			...n,
			activeItemIndex: e.items.findIndex((e) => e.id === t.id)
		};
		if (t.focus === U.Previous) {
			let r = e.activeItemIndex;
			if (r !== null) {
				let i = e.items[r].dataRef.current.domRef, a = G(t, {
					resolveItems: () => e.items,
					resolveActiveIndex: () => e.activeItemIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.items[a].dataRef.current.domRef;
					if (i.current?.previousElementSibling === t.current || t.current?.previousElementSibling === null) return {
						...n,
						activeItemIndex: a
					};
				}
			}
		} else if (t.focus === U.Next) {
			let r = e.activeItemIndex;
			if (r !== null) {
				let i = e.items[r].dataRef.current.domRef, a = G(t, {
					resolveItems: () => e.items,
					resolveActiveIndex: () => e.activeItemIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.items[a].dataRef.current.domRef;
					if (i.current?.nextElementSibling === t.current || t.current?.nextElementSibling === null) return {
						...n,
						activeItemIndex: a
					};
				}
			}
		}
		let r = An(e), i = G(t, {
			resolveItems: () => r.items,
			resolveActiveIndex: () => r.activeItemIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		});
		return {
			...n,
			...r,
			activeItemIndex: i
		};
	},
	3: (e, t) => {
		let n = +(e.searchQuery === ""), r = e.searchQuery + t.value.toLowerCase(), i = (e.activeItemIndex === null ? e.items : e.items.slice(e.activeItemIndex + n).concat(e.items.slice(0, e.activeItemIndex + n))).find((e) => e.dataRef.current.textValue?.startsWith(r) && !e.dataRef.current.disabled), a = i ? e.items.indexOf(i) : -1;
		return a === -1 || a === e.activeItemIndex ? {
			...e,
			searchQuery: r
		} : {
			...e,
			searchQuery: r,
			activeItemIndex: a,
			activationTrigger: 1
		};
	},
	4(e) {
		return e.searchQuery === "" ? e : {
			...e,
			searchQuery: "",
			searchActiveItemIndex: null
		};
	},
	5: (e, t) => {
		let n = e.items.concat(t.items.map((e) => e)), r = e.activeItemIndex;
		return e.pendingFocus.focus !== U.Nothing && (r = G(e.pendingFocus, {
			resolveItems: () => n,
			resolveActiveIndex: () => e.activeItemIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		})), {
			...e,
			items: n,
			activeItemIndex: r,
			pendingFocus: { focus: U.Nothing },
			pendingShouldSort: !0
		};
	},
	6: (e, t) => {
		let n = e.items, r = [], i = new Set(t.items);
		for (let [e, t] of n.entries()) if (i.has(t.id) && (r.push(e), i.delete(t.id), i.size === 0)) break;
		if (r.length > 0) {
			n = n.slice();
			for (let e of r.reverse()) n.splice(e, 1);
		}
		return {
			...e,
			items: n,
			activationTrigger: 1
		};
	},
	7: (e, t) => e.buttonElement === t.element ? e : {
		...e,
		buttonElement: t.element
	},
	8: (e, t) => e.itemsElement === t.element ? e : {
		...e,
		itemsElement: t.element
	},
	9: (e) => e.pendingShouldSort ? {
		...e,
		...An(e),
		pendingShouldSort: !1
	} : e,
	10(e) {
		return e.buttonPositionState.kind === "Tracked" ? {
			...e,
			buttonPositionState: K.Moved
		} : e;
	}
}, Mn = class e extends lt {
	constructor(e) {
		super(e), On(this, "actions", {
			registerItem: at(() => {
				let e = [], t = /* @__PURE__ */ new Set();
				return [(n, r) => {
					t.has(r) || (t.add(r), e.push({
						id: n,
						dataRef: r
					}));
				}, () => (t.clear(), this.send({
					type: 5,
					items: e.splice(0)
				}))];
			}),
			unregisterItem: at(() => {
				let e = [];
				return [(t) => e.push(t), () => this.send({
					type: 6,
					items: e.splice(0)
				})];
			})
		}), On(this, "selectors", {
			activeDescendantId(e) {
				var t;
				let n = e.activeItemIndex, r = e.items;
				return n === null || (t = r[n]) == null ? void 0 : t.id;
			},
			isActive(e, t) {
				let n = e.activeItemIndex, r = e.items;
				return n !== null && r[n]?.id === t;
			},
			shouldScrollIntoView(e, t) {
				return e.__demoMode || e.menuState !== 0 || e.activationTrigger === 0 ? !1 : this.isActive(e, t);
			},
			didButtonMove(e) {
				return e.buttonPositionState.kind === "Moved";
			}
		}), this.on(5, () => {
			this.disposables.requestAnimationFrame(() => {
				this.send({ type: 9 });
			});
		});
		{
			let e = this.state.id, t = st.get(null);
			this.disposables.add(t.on(ot.Push, (n) => {
				!t.selectors.isTop(n, e) && this.state.menuState === 0 && this.send({ type: 1 });
			})), this.on(0, () => t.actions.push(e)), this.on(1, () => t.actions.pop(e));
		}
		this.disposables.group((e) => {
			this.on(1, (t) => {
				t.buttonElement && (e.dispose(), e.add(Xe(t.buttonElement, t.buttonPositionState, () => {
					this.send({ type: 10 });
				})));
			});
		});
	}
	static new({ id: t, __demoMode: n = !1 }) {
		return new e({
			id: t,
			__demoMode: n,
			menuState: +!n,
			buttonElement: null,
			itemsElement: null,
			items: [],
			searchQuery: "",
			activeItemIndex: null,
			activationTrigger: 1,
			pendingShouldSort: !1,
			pendingFocus: { focus: U.Nothing },
			buttonPositionState: K.Idle
		});
	}
	reduce(e, t) {
		return Ne(t.type, jn, e, t);
	}
}, Nn = (0, X.createContext)(null);
function Pn(e) {
	let t = (0, X.useContext)(Nn);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Menu /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, Fn), t;
	}
	return t;
}
function Fn({ id: e, __demoMode: t = !1 }) {
	let n = (0, X.useMemo)(() => Mn.new({
		id: e,
		__demoMode: t
	}), []);
	return bt(() => n.dispose()), n;
}
// node_modules/@headlessui/react/dist/components/menu/menu.js
var In = X.Fragment;
function Ln(e, t) {
	let n = (0, z.useId)(), { __demoMode: r = !1, ...i } = e, a = Fn({
		id: n,
		__demoMode: r
	}), [o, s, c] = q(a, (e) => [
		e.menuState,
		e.itemsElement,
		e.buttonElement
	]), l = V(t), u = st.get(null), d = q(u, (0, X.useCallback)((e) => u.selectors.isTop(e, n), [u, n]));
	gt(d, [c, s], (e, t) => {
		var n;
		a.send({ type: Q.CloseMenu }), Tt(t, ut.Loose) || (e.preventDefault(), (n = a.state.buttonElement) == null || n.focus());
	});
	let f = I(() => {
		a.send({ type: Q.CloseMenu });
	}), p = B({
		open: o === Z.Open,
		close: f
	}), m = { ref: l }, h = F();
	return X.createElement(tt, null, X.createElement(Nn.Provider, { value: a }, X.createElement(St, { value: Ne(o, {
		[Z.Open]: pt.Open,
		[Z.Closed]: pt.Closed
	}) }, h({
		ourProps: m,
		theirProps: i,
		slot: p,
		defaultTag: In,
		name: "Menu"
	}))));
}
var Rn = "button";
function zn(e, t) {
	let n = Pn("Menu.Button"), r = (0, z.useId)(), { id: i = `headlessui-menu-button-${r}`, disabled: a = !1, autoFocus: o = !1, ...s } = e, c = (0, X.useRef)(null), l = qe(), u = V(t, c, Ke(), I((e) => n.send({
		type: Q.SetButtonElement,
		element: e
	}))), d = I((e) => {
		switch (e.key) {
			case H.Space:
			case H.Enter:
			case H.ArrowDown:
				e.preventDefault(), e.stopPropagation(), n.send({
					type: Q.OpenMenu,
					focus: { focus: U.First }
				});
				break;
			case H.ArrowUp: e.preventDefault(), e.stopPropagation(), n.send({
				type: Q.OpenMenu,
				focus: { focus: U.Last }
			});
		}
	}), f = I((e) => {
		switch (e.key) {
			case H.Space: e.preventDefault();
		}
	}), [p, m, h] = q(n, (e) => [
		e.menuState,
		e.buttonElement,
		e.itemsElement
	]), g = p === Z.Open;
	Qe(g, {
		trigger: m,
		action: (0, X.useCallback)((e) => {
			if (m != null && m.contains(e.target)) return W.Ignore;
			let t = e.target.closest("[role=\"menuitem\"]:not([data-disabled])");
			return Ie(t) ? W.Select(t) : h != null && h.contains(e.target) ? W.Ignore : W.Close;
		}, [m, h]),
		close: (0, X.useCallback)(() => n.send({ type: Q.CloseMenu }), []),
		select: (0, X.useCallback)((e) => e.click(), [])
	});
	let _ = Ye((e) => {
		var t;
		a || (p === Z.Open ? ((0, wn.flushSync)(() => n.send({ type: Q.CloseMenu })), (t = c.current) == null || t.focus({ preventScroll: !0 })) : (e.preventDefault(), n.send({
			type: Q.OpenMenu,
			focus: { focus: U.Nothing },
			trigger: kn.Pointer
		})));
	}), { isFocusVisible: v, focusProps: y } = We({ autoFocus: o }), { isHovered: b, hoverProps: x } = Ve({ isDisabled: a }), { pressed: S, pressProps: C } = ze({ disabled: a }), w = B({
		open: p === Z.Open,
		active: S || p === Z.Open,
		disabled: a,
		hover: b,
		focus: v,
		autofocus: o
	}), T = Le(l(), {
		ref: u,
		id: i,
		type: Ue(e, c.current),
		"aria-haspopup": "menu",
		"aria-controls": h?.id,
		"aria-expanded": p === Z.Open,
		disabled: a || void 0,
		autoFocus: o,
		onKeyDown: d,
		onKeyUp: f
	}, _, y, x, C);
	return F()({
		ourProps: T,
		theirProps: s,
		slot: w,
		defaultTag: Rn,
		name: "Menu.Button"
	});
}
var Bn = "div", Vn = Re.RenderStrategy | Re.Static;
function Hn(e, t) {
	let n = (0, z.useId)(), { id: r = `headlessui-menu-items-${n}`, anchor: i, portal: a = !1, modal: o = !0, transition: s = !1, ...c } = e, l = Je(i), u = Pn("Menu.Items"), [d, f] = Ze(l), p = rt(), [m, h] = (0, X.useState)(null), g = V(t, l ? d : null, I((e) => u.send({
		type: Q.SetItemsElement,
		element: e
	})), h), [_, v] = q(u, (e) => [e.menuState, e.buttonElement]), y = vt(v), b = vt(m);
	l && (a = !0);
	let x = Ct(), [S, C] = mt(s, m, x === null ? _ === Z.Open : (x & pt.Open) === pt.Open);
	ct(S, v, () => {
		u.send({ type: Q.CloseMenu });
	});
	let w = q(u, (e) => e.__demoMode), T = !w && o && _ === Z.Open;
	xt(T, b);
	let ee = !w && o && _ === Z.Open;
	_t(ee, { allowed: (0, X.useCallback)(() => [v, m], [v, m]) });
	let E = !q(u, u.selectors.didButtonMove) && S;
	(0, X.useEffect)(() => {
		let e = m;
		e && _ === Z.Open && (Pe(e) || e.focus({ preventScroll: !0 }));
	}, [_, m]), Tn(_ === Z.Open, {
		container: m,
		accept(e) {
			return e.getAttribute("role") === "menuitem" ? NodeFilter.FILTER_REJECT : e.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT;
		},
		walk(e) {
			e.setAttribute("role", "none");
		}
	});
	let te = je(), ne = I((e) => {
		var t, n;
		switch (te.dispose(), e.key) {
			case H.Space: if (u.state.searchQuery !== "") return e.preventDefault(), e.stopPropagation(), u.send({
				type: Q.Search,
				value: e.key
			});
			case H.Enter:
				if (e.preventDefault(), e.stopPropagation(), u.state.activeItemIndex !== null) {
					let { dataRef: e } = u.state.items[u.state.activeItemIndex];
					(t = e.current?.domRef.current) == null || t.click();
				}
				u.send({ type: Q.CloseMenu }), it(u.state.buttonElement);
				break;
			case H.ArrowDown: return e.preventDefault(), e.stopPropagation(), u.send({
				type: Q.GoToItem,
				focus: U.Next
			});
			case H.ArrowUp: return e.preventDefault(), e.stopPropagation(), u.send({
				type: Q.GoToItem,
				focus: U.Previous
			});
			case H.Home:
			case H.PageUp: return e.preventDefault(), e.stopPropagation(), u.send({
				type: Q.GoToItem,
				focus: U.First
			});
			case H.End:
			case H.PageDown: return e.preventDefault(), e.stopPropagation(), u.send({
				type: Q.GoToItem,
				focus: U.Last
			});
			case H.Escape:
				e.preventDefault(), e.stopPropagation(), (0, wn.flushSync)(() => u.send({ type: Q.CloseMenu })), (n = u.state.buttonElement) == null || n.focus({ preventScroll: !0 });
				break;
			case H.Tab:
				e.preventDefault(), e.stopPropagation(), (0, wn.flushSync)(() => u.send({ type: Q.CloseMenu })), wt(u.state.buttonElement, e.shiftKey ? dt.Previous : dt.Next);
				break;
			default: e.key.length === 1 && (u.send({
				type: Q.Search,
				value: e.key
			}), te.setTimeout(() => u.send({ type: Q.ClearSearch }), 350));
		}
	}), D = I((e) => {
		switch (e.key) {
			case H.Space: e.preventDefault();
		}
	}), re = B({ open: _ === Z.Open }), ie = Le(l ? p() : {}, {
		"aria-activedescendant": q(u, u.selectors.activeDescendantId),
		"aria-labelledby": q(u, (e) => e.buttonElement?.id),
		id: r,
		onKeyDown: ne,
		onKeyUp: D,
		role: "menu",
		tabIndex: _ === Z.Open ? 0 : void 0,
		ref: g,
		style: {
			...c.style,
			...f,
			"--button-width": Ge(S, v, !0).width
		},
		...ht(C)
	}), ae = F();
	return X.createElement(yt, {
		enabled: a ? e.static || S : !1,
		ownerDocument: y
	}, ae({
		ourProps: ie,
		theirProps: c,
		slot: re,
		defaultTag: Bn,
		features: Vn,
		visible: E,
		name: "Menu.Items"
	}));
}
var Un = X.Fragment;
function Wn(e, t) {
	let n = (0, z.useId)(), { id: r = `headlessui-menu-item-${n}`, disabled: i = !1, ...a } = e, o = Pn("Menu.Item"), s = q(o, (e) => o.selectors.isActive(e, r)), c = (0, X.useRef)(null), l = V(t, c), u = q(o, (e) => o.selectors.shouldScrollIntoView(e, r));
	L(() => {
		if (u) return Me().requestAnimationFrame(() => {
			var e, t;
			(t = (e = c.current)?.scrollIntoView) == null || t.call(e, { block: "nearest" });
		});
	}, [u, c]);
	let d = nt(c), f = (0, X.useRef)({
		disabled: i,
		domRef: c,
		get textValue() {
			return d();
		}
	});
	L(() => {
		f.current.disabled = i;
	}, [f, i]), L(() => (o.actions.registerItem(r, f), () => o.actions.unregisterItem(r)), [f, r]);
	let p = I(() => {
		o.send({ type: Q.CloseMenu });
	}), m = I((e) => {
		if (i) return e.preventDefault();
		o.send({ type: Q.CloseMenu }), it(o.state.buttonElement);
	}), h = I(() => {
		if (i) return o.send({
			type: Q.GoToItem,
			focus: U.Nothing
		});
		o.send({
			type: Q.GoToItem,
			focus: U.Specific,
			id: r
		});
	}), g = et(), _ = I((e) => g.update(e)), v = I((e) => {
		g.wasMoved(e) && (i || s || o.send({
			type: Q.GoToItem,
			focus: U.Specific,
			id: r,
			trigger: kn.Pointer
		}));
	}), y = I((e) => {
		g.wasMoved(e) && (i || s && o.state.activationTrigger === kn.Pointer && o.send({
			type: Q.GoToItem,
			focus: U.Nothing
		}));
	}), [b, x] = Be(), [S, C] = Fe(), w = B({
		active: s,
		focus: s,
		disabled: i,
		close: p
	}), T = {
		id: r,
		ref: l,
		role: "menuitem",
		tabIndex: i === !0 ? void 0 : -1,
		"aria-disabled": i === !0 || void 0,
		"aria-labelledby": b,
		"aria-describedby": S,
		disabled: void 0,
		onClick: m,
		onFocus: h,
		onPointerEnter: _,
		onMouseEnter: _,
		onPointerMove: v,
		onMouseMove: v,
		onPointerLeave: y,
		onMouseLeave: y
	}, ee = F();
	return X.createElement(x, null, X.createElement(C, null, ee({
		ourProps: T,
		theirProps: a,
		slot: w,
		defaultTag: Un,
		name: "Menu.Item"
	})));
}
var Gn = "div";
function Kn(e, t) {
	let [n, r] = Be(), i = e, a = {
		ref: t,
		"aria-labelledby": n,
		role: "group"
	}, o = F();
	return X.createElement(r, null, o({
		ourProps: a,
		theirProps: i,
		slot: {},
		defaultTag: Gn,
		name: "Menu.Section"
	}));
}
var qn = "header";
function Jn(e, t) {
	let n = (0, z.useId)(), { id: r = `headlessui-menu-heading-${n}`, ...i } = e, a = He();
	L(() => a.register(r), [r, a.register]);
	let o = {
		id: r,
		ref: t,
		role: "presentation",
		...a.props
	};
	return F()({
		ourProps: o,
		theirProps: i,
		slot: {},
		defaultTag: qn,
		name: "Menu.Heading"
	});
}
var Yn = "div";
function Xn(e, t) {
	let n = e, r = {
		ref: t,
		role: "separator"
	};
	return F()({
		ourProps: r,
		theirProps: n,
		slot: {},
		defaultTag: Yn,
		name: "Menu.Separator"
	});
}
var Zn = R(Ln), Qn = R(zn), $n = R(Hn), er = R(Wn), tr = R(Kn), nr = R(Jn), rr = R(Xn), ir = Object.assign(Zn, {
	Button: Qn,
	Items: $n,
	Item: er,
	Section: tr,
	Heading: nr,
	Separator: rr
}), $ = n(), ar = ({ chains: e, appId: t, address: n, rpcConfig: r }) => Promise.all(e.map((async (e) => {
	let i = await j({
		chain: e,
		transport: ue(ke(e, r, t))
	}).getBalance({ address: n }).catch((() => 0n)), o = null, s = a[e.id];
	if (s) {
		let { balance: i } = await Ft({
			address: n,
			chain: e,
			rpcConfig: r,
			appId: t,
			erc20Address: s
		});
		o = i;
	}
	return {
		balance: i,
		erc20Balance: o,
		erc20Address: s,
		chain: e
	};
}))), or = ({ balance: e, className: t, chain: n }) => /*#__PURE__*/ (0, $.jsx)(Wt, {
	className: t,
	$state: void 0,
	children: /*#__PURE__*/ (0, $.jsx)(sr, {
		balance: e,
		chain: n
	})
}), sr = ({ balance: e, chain: t }) => /*#__PURE__*/ (0, $.jsxs)($.Fragment, { children: [/*#__PURE__*/ (0, $.jsxs)(cr, { children: [/*#__PURE__*/ (0, $.jsx)(ur, { chainId: typeof t == "object" ? t.id : "solana" }), /*#__PURE__*/ (0, $.jsx)(Lt, { children: typeof t == "object" ? t.name : Pt(t) })] }), /*#__PURE__*/ (0, $.jsxs)(Vt, {
	isLoading: !1,
	isPulsing: !1,
	color: "gray",
	children: [/*#__PURE__*/ (0, $.jsx)(lr, { children: /*#__PURE__*/ (0, $.jsx)(kt, {}) }), e]
})] }), cr = P.div`
  display: flex;
  align-items: center;
`, lr = P.div`
  height: 0.75rem;
  width: 0.75rem;
  margin-right: 0.2rem;
`, ur = P(Ht)`
  height: 1.25rem;
  width: 1.25rem;
  display: inline-block;
  margin-right: 0.5rem;
  border-radius: 4px;
`, dr = ({ options: e, onSelect: t, selected: n, className: r }) => /*#__PURE__*/ (0, $.jsxs)(ir, {
	as: fr,
	children: [/*#__PURE__*/ (0, $.jsxs)(Qn, {
		as: gr,
		children: [/*#__PURE__*/ (0, $.jsx)(sr, {
			balance: n.balance,
			chain: n.chain
		}), /*#__PURE__*/ (0, $.jsx)(hr, { height: 16 })]
	}), /*#__PURE__*/ (0, $.jsx)($n, {
		as: pr,
		className: r,
		children: e.map(((e, n) => /*#__PURE__*/ (0, $.jsx)(er, {
			as: mr,
			onClick: () => t(n),
			children: /*#__PURE__*/ (0, $.jsx)(sr, {
				balance: e.balance,
				chain: e.chain
			})
		}, n)))
	})]
}), fr = P.div`
  width: 100%;
  position: relative;
`, pr = P.div`
  width: 100%;
  margin-top: 0.5rem;
  position: absolute;
  background-color: var(--privy-color-background);
  border-radius: var(--privy-border-radius-md);
  overflow: hidden auto;
  box-shadow: var(--privy-shadow-popover);
  max-height: 11.75rem;

  && {
    border: solid 1px var(--privy-color-foreground-4);
  }

  z-index: 1;
`, mr = P.button`
  width: 100%;
  display: flex;
  justify-content: space-between;

  && {
    padding: 1rem;
  }

  :not(:last-child) {
    border-bottom: solid 1px var(--privy-color-foreground-4);
  }

  :hover {
    background: var(--privy-color-background-2);
  }
`, hr = P(Ot)`
  height: 1rem;
  margin-left: 0.5rem;
`, gr = P.button`
  ${Ut}

  /* Push the chip all the way to the right */
  span {
    margin-left: auto;
  }

  ${hr} {
    transition: rotate 100ms ease-in;
  }

  &[aria-expanded='true'] {
    ${hr} {
      rotate: -180deg;
    }
  }
`, _r = ({ displayName: e, errorMessage: t, configuredFundingChain: n, formattedBalance: r, fundingAmount: a, fundingCurrency: o, fundingAmountInUsd: s, options: c, selectedOption: l, isPreparing: u, isSubmitting: d, addressToFund: f, fundingWalletAddress: p, onSubmit: m, onSelect: h, onAmountChange: g }) => {
	let _ = (0, X.useRef)(null);
	/*#__PURE__*/ return (0, $.jsxs)($.Fragment, { children: [
		/*#__PURE__*/ (0, $.jsx)(Nt, {}),
		/*#__PURE__*/ (0, $.jsx)(jt, {}),
		/*#__PURE__*/ (0, $.jsx)(Bt, { children: "Transfer from another network" }),
		/*#__PURE__*/ (0, $.jsxs)(zt, { children: [
			"You need more funds on the",
			" ",
			typeof n == "object" ? n.name : Pt(n),
			" ",
			"network. Bridge from another blockchain network."
		] }),
		/*#__PURE__*/ (0, $.jsxs)(Zt, {
			style: { marginTop: "2rem" },
			children: [/*#__PURE__*/ (0, $.jsxs)(Jt, {
				onClick: () => _.current?.focus(),
				children: [/*#__PURE__*/ (0, $.jsx)(Yt, {
					ref: _,
					value: a,
					onChange: (e) => {
						let t = e.target.value;
						if (/^[0-9.]*$/.test(t) && t.split(".").length - 1 <= 1) {
							let e = /\.$/.test(t) ? "." : "", n = Number(t.replace(/\.$/, "") || "0");
							if (Number.isNaN(n)) return void g("0");
							g(n.toString() + e);
						}
					}
				}), /*#__PURE__*/ (0, $.jsx)(Xt, { children: o })]
			}), s && /*#__PURE__*/ (0, $.jsx)(qt, { children: s })]
		}),
		/*#__PURE__*/ (0, $.jsxs)(It, {
			style: { marginTop: "1.5rem" },
			children: [/*#__PURE__*/ (0, $.jsx)(Rt, { children: "From" }), /*#__PURE__*/ (0, $.jsx)(Rt, { children: i(p) })]
		}),
		/*#__PURE__*/ (0, $.jsx)(dr, {
			selected: {
				chain: l.chain,
				balance: l.isErc20Quote ? Gt({
					amount: l.erc20Balance ?? 0n,
					decimals: 6
				}) + " USDC" : Kt(l.balance, l.chain.nativeCurrency.symbol, 3, !0)
			},
			options: c.map((({ chain: e, balance: t, isErc20Quote: n, erc20Balance: r }) => ({
				chain: e,
				balance: n ? Gt({
					amount: r ?? 0n,
					decimals: 6
				}) + " USDC" : Kt(t, e.nativeCurrency.symbol, 3, !0)
			}))),
			onSelect: h
		}),
		/*#__PURE__*/ (0, $.jsxs)(It, {
			style: { marginTop: "1.5rem" },
			children: [/*#__PURE__*/ (0, $.jsx)(Rt, { children: "To" }), /*#__PURE__*/ (0, $.jsx)(Rt, { children: i(f) })]
		}),
		/*#__PURE__*/ (0, $.jsx)(or, {
			chain: n,
			balance: r
		}),
		/*#__PURE__*/ (0, $.jsx)(At, {
			style: { marginTop: "1rem" },
			children: t
		}),
		/*#__PURE__*/ (0, $.jsxs)(Et, {
			style: { marginTop: "1rem" },
			loading: d || u,
			disabled: u || d,
			onClick: m,
			children: ["Confirm with ", e]
		}),
		/*#__PURE__*/ (0, $.jsx)(Mt, {}),
		/*#__PURE__*/ (0, $.jsx)(Dt, {})
	] });
};
export { Sn as i, ar as n, Cn as r, _r as t };
