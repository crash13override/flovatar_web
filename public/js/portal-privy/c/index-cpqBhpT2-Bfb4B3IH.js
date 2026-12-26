import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { i as r, n as i } from "./_esm-DvgOagL1.js";
import { m as a } from "./getAddress-CHQ-dWP5.js";
import { c as o } from "./withTimeout-C6rI5oR8.js";
import { Wt as s, in as c } from "./call-CzYIhsR4.js";
import { B as l, E as u, w as d } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { t as f } from "./Address-CMil2hOW-DWrsXZ_2.js";
import { C as p, P as m, _ as ee, k as te, st as ne } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { D as h, g as re, i as ie } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { t as ae } from "./useGetTokenPrice-BI1Qc_Tm-BI-tqHmr.js";
import { t as oe } from "./useWalletBalance-Cmnm33sH-D5TKLRtT.js";
import { t as se } from "./getErc20TokenInfo-C24pqCAe-BNEvXZ0J.js";
import { t as ce } from "./formatErc20TokenAmount-BuPk9xcy-BqnIcPcC.js";
import { i as le, o as g, t as ue } from "./ethers-P9w5yygA-DRgPCHlZ.js";
import { d as de } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { a as fe, n as pe, o as me, r as he, t as ge } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { n as _e } from "./ErrorScreen-BTsjwQfD-5NZNnjQY.js";
import { s as _ } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { l as ve, r as v, t as ye } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as y } from "./JsonTree-BHzNC-ic-BRAIlQ-U.js";
import { r as be, t as xe } from "./TransactionErrorView-dZrwcKr_-Cy6SrgKR.js";
import { u as b } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { t as Se } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { t as x } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { t as S } from "./TransactionDetails-BTRyne2P-cAc0jCzM.js";
import { n as C } from "./transfer-6YztDh-t-DtFxIH2q.js";
// node_modules/@privy-io/react-auth/dist/esm/index-cpqBhpT2.mjs
var w = n(), T = /* @__PURE__ */ e(t(), 1), Ce = [{
	constant: !0,
	inputs: [{
		name: "_owner",
		type: "address"
	}],
	name: "balanceOf",
	outputs: [{
		name: "balance",
		type: "uint256"
	}],
	payable: !1,
	stateMutability: "view",
	type: "function"
}], E = _.div`
  display: flex;
  flex-direction: column;
  min-height: 72px;
`, we = ({ onBack: e, details: t }) => /*#__PURE__*/ (0, w.jsxs)(E, { children: [
	/*#__PURE__*/ (0, w.jsx)(ye, { backFn: e }),
	/*#__PURE__*/ (0, w.jsx)(y, { data: t }),
	/*#__PURE__*/ (0, w.jsx)(v, {})
] }), Te = ({ gasUsed: e, effectiveGasPrice: t }) => {
	if (e && t) try {
		return a(e * t);
	} catch {
		return;
	}
}, Ee = ({ txn: e, receipt: t, transactionInfo: n, onClose: r, tokenPrice: i, tokenSymbol: a, receiptHeader: o, receiptDescription: s }) => /*#__PURE__*/ (0, w.jsxs)(w.Fragment, { children: [
	/*#__PURE__*/ (0, w.jsx)(ye, { onClose: r }),
	/*#__PURE__*/ (0, w.jsx)(Se, {
		title: o ?? "Transaction complete!",
		description: s ?? "You're all set."
	}),
	/*#__PURE__*/ (0, w.jsx)(S, {
		tokenPrice: i,
		from: t.from,
		to: t.to,
		gas: Te(t),
		txn: e,
		transactionInfo: n,
		tokenSymbol: a
	}),
	/*#__PURE__*/ (0, w.jsx)(x, {}),
	/*#__PURE__*/ (0, w.jsx)(D, {
		loading: !1,
		onClick: r,
		children: "All Done"
	}),
	/*#__PURE__*/ (0, w.jsx)(b, {}),
	/*#__PURE__*/ (0, w.jsx)(v, {})
] }), D = _(ve)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`, O = [{
	constant: !1,
	inputs: [{
		name: "_salt",
		type: "bytes32"
	}, {
		name: "_initializer",
		type: "bytes"
	}],
	name: "deployAccount",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], k = [
	{
		name: "from",
		type: "address"
	},
	{
		name: "param2",
		type: "address"
	},
	{
		name: "param3",
		type: "bytes"
	},
	{
		name: "param4",
		type: "tuple",
		components: []
	},
	{
		type: "tuple",
		components: [
			{
				name: "param5",
				type: "address"
			},
			{
				name: "param6",
				type: "uint256"
			},
			{
				name: "param7",
				type: "uint256"
			},
			{
				name: "encodedInitData",
				type: "bytes"
			}
		]
	}
], A = [{
	constant: !1,
	inputs: [{
		name: "spender",
		type: "address"
	}, {
		name: "value",
		type: "uint256"
	}],
	name: "approve",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], j = [{
	inputs: [
		{
			name: "to",
			type: "address"
		},
		{
			name: "amount",
			type: "uint256"
		},
		{
			name: "memo",
			type: "bytes32"
		}
	],
	name: "transferWithMemo",
	outputs: [{
		name: "",
		type: "bool"
	}],
	stateMutability: "nonpayable",
	type: "function"
}], De = [
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "mint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "uint256",
				name: "quantity",
				type: "uint256"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "uint256",
				name: "quantity",
				type: "uint256"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256[]",
				name: "tokenIds",
				type: "uint256[]"
			},
			{
				internalType: "uint256[]",
				name: "quantities",
				type: "uint256[]"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mintBatch",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256[]",
				name: "tokenIds",
				type: "uint256[]"
			},
			{
				internalType: "uint256[]",
				name: "quantities",
				type: "uint256[]"
			},
			{
				internalType: "bytes",
				name: "data",
				type: "bytes"
			}
		],
		name: "mintBatch",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "uint256",
			name: "quantity",
			type: "uint256"
		}],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "uint256",
			name: "quantity",
			type: "uint256"
		}],
		name: "mint",
		outputs: [{
			internalType: "bool",
			name: "",
			type: "bool"
		}],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "string",
			name: "uri",
			type: "string"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "string",
			name: "uri",
			type: "string"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "tokenId",
			type: "uint256"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "tokenId",
			type: "uint256"
		}],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "string",
				name: "uri",
				type: "string"
			}
		],
		name: "safeMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [
			{
				internalType: "address",
				name: "to",
				type: "address"
			},
			{
				internalType: "uint256",
				name: "tokenId",
				type: "uint256"
			},
			{
				internalType: "string",
				name: "uri",
				type: "string"
			}
		],
		name: "safeMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "batchMint",
		outputs: [],
		stateMutability: "nonpayable",
		type: "function"
	},
	{
		inputs: [{
			internalType: "address",
			name: "to",
			type: "address"
		}, {
			internalType: "uint256",
			name: "amount",
			type: "uint256"
		}],
		name: "batchMint",
		outputs: [],
		stateMutability: "payable",
		type: "function"
	}
], M = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenId",
			type: "uint256"
		}
	],
	name: "safeTransferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], Oe = [{
	constant: !1,
	inputs: [{
		name: "_operator",
		type: "address"
	}, {
		name: "_approved",
		type: "bool"
	}],
	name: "setApprovalForAll",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], N = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenId",
			type: "uint256"
		}
	],
	name: "transferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], P = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenIds",
			type: "uint256[]"
		},
		{
			name: "_amounts",
			type: "uint256[]"
		},
		{
			name: "_data",
			type: "bytes"
		}
	],
	name: "safeBatchTransferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], F = [{
	constant: !1,
	inputs: [
		{
			name: "_from",
			type: "address"
		},
		{
			name: "_to",
			type: "address"
		},
		{
			name: "_tokenId",
			type: "uint256"
		},
		{
			name: "_amount",
			type: "uint256"
		},
		{
			name: "_data",
			type: "bytes"
		}
	],
	name: "safeTransferFrom",
	outputs: [{
		name: "",
		type: "bool"
	}],
	payable: !1,
	stateMutability: "nonpayable",
	type: "function"
}], ke = (e, t) => {
	let n = I(A, e);
	if (n) return {
		action: "approve",
		functionName: "approve",
		isErc20Ish: !0,
		isNFTIsh: !1,
		spender: n.args[0],
		amount: n.args[1]
	};
	let r = I(C, e);
	if (r) return {
		action: "transfer",
		functionName: "transfer",
		isErc20Ish: !0,
		isNFTIsh: !1,
		transferTo: r.args[0],
		amount: r.args[1]
	};
	let i = I(j, e);
	if (i) return {
		action: "transfer",
		functionName: "transferWithMemo",
		isErc20Ish: !0,
		isNFTIsh: !1,
		transferTo: i.args[0],
		amount: i.args[1]
	};
	if (!t) return {
		action: "transaction",
		functionName: "",
		isErc20Ish: !1,
		isNFTIsh: !1
	};
	let a = I(O, e);
	if (a && typeof a.args[1] == "string") {
		let e = Ae(a.args[1]);
		if (e && e[4].encodedInitData) return ke(e[4].encodedInitData, t);
	}
	let o = I(Oe, e);
	if (o) return {
		action: "approve",
		functionName: "setApprovalForAll",
		isNFTIsh: !0,
		isErc20Ish: !1,
		operator: o.args[0],
		approved: o.args[1]
	};
	let s = I(N, e);
	if (s) return {
		action: "transfer",
		functionName: "transferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: s.args[0],
		transferTo: s.args[1],
		tokenId: s.args[2]
	};
	let c = I(M, e);
	if (c) return {
		action: "transfer",
		functionName: "safeTransferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: c.args[0],
		transferTo: c.args[1],
		tokenId: c.args[2]
	};
	let l = I(F, e);
	if (l) return {
		action: "transfer",
		functionName: "safeTransferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: l.args[0],
		transferTo: l.args[1],
		tokenId: l.args[2],
		amount: l.args[3]
	};
	let u = I(P, e);
	if (u) return {
		action: "batch transfer",
		functionName: "safeBatchTransferFrom",
		isNFTIsh: !0,
		isErc20Ish: !1,
		transferFrom: u.args[0],
		transferTo: u.args[1],
		tokenIds: u.args[2],
		amounts: u.args[3]
	};
	let d = I(De, e);
	return d ? {
		action: "mint",
		functionName: d.functionName,
		isNFTIsh: !0,
		isErc20Ish: !1,
		args: d.args
	} : {
		action: "transaction",
		isErc20Ish: !1,
		isNFTIsh: !1
	};
}, I = (e, t) => {
	try {
		let n = o({
			abi: e,
			data: t
		});
		return {
			functionName: n.functionName,
			args: n.args || []
		};
	} catch {
		return null;
	}
}, Ae = (e) => {
	try {
		if (typeof e == "string") return c(k, `0x${e.slice(10)}`);
	} catch {
		return null;
	}
}, L = (e) => `${parseFloat(e).toFixed(2)}`;
function je(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	if (e) {
		for (let t of e) if (t.in[0]) {
			let e;
			e = t.asset.type === "ERC721" || t.in[0].value === "approve_for_all" ? {
				id: `nft:${t.asset.name}`,
				nftName: t.asset.name,
				nftCount: t.in.length
			} : {
				id: `token:${t.asset.type}:${t.asset.symbol}:${t.asset.name}`,
				iconUrl: t.asset.logo_url,
				value: t.in[0].value,
				symbol: t.asset.symbol,
				usdValue: t.in[0].usd_price ? L(t.in[0].usd_price) : void 0,
				decimals: t.asset.decimals
			}, n.push(e);
		} else if (t.out[0]?.value) {
			let e;
			e = t.asset.type === "ERC721" || t.out[0].value === "approve_for_all" ? {
				id: `nft:${t.asset.name}`,
				nftName: t.asset.name
			} : {
				id: `token:${t.asset.type}:${t.asset.symbol}:${t.asset.name}`,
				iconUrl: t.asset.logo_url,
				value: t.out[0].value,
				symbol: t.asset.symbol,
				usdValue: t.out[0].usd_price ? L(t.out[0].usd_price) : void 0,
				decimals: t.asset.decimals
			}, r.has(e.id) || r.set(e.id, e);
		}
	}
	for (let e of t) for (let t of Object.keys(e.spenders)) {
		let n;
		n = e.asset.type === "ERC721" || e.spenders[t]?.value === "approve_for_all" ? {
			id: `nft:${e.asset.name}`,
			nftName: e.asset.name
		} : {
			id: `token:${e.asset.type}:${e.asset.symbol}:${e.asset.name}`,
			iconUrl: e.asset.logo_url,
			value: e.spenders[t]?.value,
			symbol: e.asset.symbol,
			usdValue: e.spenders[t]?.usd_price ? L(e.spenders[t]?.usd_price) : void 0,
			decimals: e.asset.decimals
		}, r.has(n.id) || r.set(n.id, n);
	}
	return {
		assetsIn: n,
		assetsOut: Array.from(r.values())
	};
}
var Me = (e, t, n, r) => {
	let [i, a] = (0, T.useState)(null), { walletProxy: o } = ne();
	return (0, T.useEffect)((() => {
		i && a(null), (async () => {
			if (!o || !t || !n) return null;
			let i = [], a = !0, s = await h(e, n, t, r).catch(((t) => (t.message && t.message.includes("Insufficient balance for transaction") || t.message && t.message.includes("Insufficient funds for gas * price + value") || t.details && t.details.includes("insufficient funds") || t.details && t.details.includes("gas required exceeds allowance") ? a = !1 : i.push(t), e)));
			return {
				tx: s,
				totalGasEstimate: s.gas,
				hasFunds: a,
				errors: i
			};
		})().then(a);
	}), [e, n === void 0]), i;
}, Ne = new re(new ie("There was an issue preparing your transaction", u.E32603_DEFAULT_INTERNAL_ERROR.eipCode)), Pe = (e, t) => e?.sendTransaction ? "transactionRequest" in e.sendTransaction ? e.sendTransaction.transactionRequest : e.sendTransaction.transactionRequests[t] : void 0, R = { component: () => {
	let { data: e, onUserCloseViaDialogOrKeybindRef: t, setModalData: n, navigate: a } = ee(), { client: o, rpcConfig: c, chains: h, closePrivyModal: _, walletProxy: ve, showFiatPrices: v } = ne(), { user: ye } = p(), y = te(), [b, Se] = (0, T.useState)(0), x = ((e) => e?.sendTransaction ? "transactionRequest" in e.sendTransaction ? 0 : e.sendTransaction.transactionRequests.length - 1 : 0)(e), [S, C] = (0, T.useState)(Pe(e, b)), [E, Te] = (0, T.useState)(null), [D, O] = (0, T.useState)(), [k, A] = (0, T.useState)(!1), [j, De] = (0, T.useState)(null), [M, Oe] = (0, T.useState)(null), [N, P] = (0, T.useState)(null), [F, I] = (0, T.useState)(void 0), [Ae, L] = (0, T.useState)(void 0), [R, Fe] = (0, T.useState)(!1), [Ie, Le] = (0, T.useState)(!1), [Re, z] = (0, T.useState)([]), [ze, Be] = (0, T.useState)([]), [B, V] = (0, T.useState)("uninitiated"), [Ve, He] = (0, T.useState)(void 0);
	if (!S || !e?.sendTransaction || !e?.sendTransaction) /*#__PURE__*/ return (0, w.jsx)(_e, {
		error: Error("Invalid transaction request"),
		allowlistConfig: y.allowlistConfig,
		onRetry: () => {
			e?.sendTransaction?.onFailure(Ne), _({ shouldCallAuthOnSuccess: !1 });
		}
	});
	let { transactingWalletAddress: H } = e.sendTransaction, U = (0, T.useMemo)((() => h.find(((e) => Number(e.id) === Number(S.chainId)))), [S.chainId]), W = U?.nativeCurrency.symbol ?? "ETH", G = (0, T.useMemo)((() => ke(S.data, !!y.embeddedWallets.extendedCalldataDecoding)), [S.data]), { action: K, isErc20Ish: q, isNFTIsh: Ue, functionName: J } = G, { toAddress: We, tokenAddress: Ge } = (0, T.useMemo)((() => ({
		toAddress: G.isErc20Ish ? G.transferTo : S.to ?? void 0,
		tokenAddress: G.isErc20Ish ? S.to : void 0
	})), [G]);
	(0, T.useEffect)((() => {
		S.to && U && q && se({
			address: S.to,
			chain: U,
			rpcConfig: y.rpcConfig,
			privyAppId: y.id
		}).then(Te).catch(console.error);
	}), [S.to, U]);
	let { tokenPrice: Y, isTokenPriceLoading: Ke } = ae(S.chainId), { balance: qe } = oe({
		rpcConfig: y.rpcConfig,
		appId: y.id,
		address: H,
		chain: U
	}), Je = function({ rpcConfig: e, appId: t, address: n, chain: a, tokenInfo: o }) {
		let { chains: s } = ne(), [c, u] = (0, T.useState)(null), [f, p] = (0, T.useState)(!1), m = (0, T.useMemo)((() => {
			let n = a || s[0];
			if (n) return r({
				chain: a,
				transport: i(d(n, e, t))
			});
		}), [
			a,
			e,
			t
		]), ee = (0, T.useCallback)((async () => {
			if (n && m && o.address) try {
				return p(!0), await m.readContract({
					address: o.address,
					abi: Ce,
					functionName: "balanceOf",
					args: [n]
				});
			} catch (e) {
				console.error(e);
			} finally {
				p(!1);
			}
		}), [
			m,
			n,
			o?.address,
			a
		]);
		return (0, T.useEffect)((() => {
			ee().then(((e) => e != null && u(e)));
		}), [ee]), {
			balance: c,
			isLoading: f && c == null,
			formattedBalance: l({
				amount: c ?? BigInt(0),
				decimals: o.decimals
			})
		};
	}({
		rpcConfig: y.rpcConfig,
		appId: y.id,
		address: H,
		tokenInfo: {
			address: Ge || "",
			decimals: E?.decimals ?? 18
		},
		chain: U
	}), [Ye, Xe] = (0, T.useState)(fe), [X, Ze] = (0, T.useState)(null), Z = he(S.chainId) && !Ye;
	(0, T.useEffect)((() => {
		Z && pe().then((() => Xe(!0))).catch(((e) => {
			console.error(e), Ze(e instanceof Error ? e : Error("Unable to load Tempo chains"));
		}));
	}), [Z]);
	let Qe = (0, T.useMemo)((() => Z ? void 0 : me(Number(S.chainId), h, c, { appId: y.id })), [
		S.chainId,
		c,
		Z
	]), Q = Me(S, H, Qe, e?.sendTransaction?.prepareTransactionRequest);
	(0, T.useEffect)((() => {
		C(Pe(e, b));
	}), [b]), (0, T.useEffect)((() => {
		e.sendTransaction?.getIsSponsored ? e.sendTransaction.getIsSponsored().then(O).catch(console.error) : O(!1);
	}), [e.sendTransaction.getIsSponsored]);
	let $ = () => {
		if (!k) return j ? e?.sendTransaction?.onSuccess({ hash: j }) : N || X || Q?.errors[0] ? e?.sendTransaction?.onFailure(N ?? X ?? Q?.errors[0] ?? Ne) : e?.sendTransaction?.onFailure(new re(new ie("The user rejected the request", u.E4001_USER_REJECTED_REQUEST.eipCode))), _({ shouldCallAuthOnSuccess: !1 });
	};
	t.current = $;
	let $e = !!(e.funding && e.funding.supportedOptions.length > 0), et = le(BigInt(Q?.totalGasEstimate ?? 0n), W), tt = v && Y ? g(BigInt(Q?.totalGasEstimate ?? 0n), Y) : void 0, nt = le(qe ?? 0n, W, void 0, !0), rt = v && Y ? g(qe ?? 0n, Y) : void 0, it = E && !Je.isLoading && q && K !== "approve" ? `${Je.formattedBalance} ${E.symbol}` : void 0, at = e.sendTransaction?.uiOptions?.transactionInfo?.title;
	at ||= K === "approve" ? q ? "Confirm address" : "Confirm action" : `Approve ${K}`;
	let ot = (0, T.useMemo)((() => {
		if (e.sendTransaction?.uiOptions?.description) return e.sendTransaction?.uiOptions?.description;
		if (K === "approve" && J === "setApprovalForAll" && G.approved) {
			let e = /*#__PURE__*/ (0, w.jsx)(f, {
				address: G.operator || "",
				url: U?.blockExplorers?.default?.url
			});
			/*#__PURE__*/ return (0, w.jsxs)(w.Fragment, { children: [
				y.name,
				" would like your permission for ",
				e,
				" to transfer tokens on your behalf."
			] });
		}
		if (K === "approve" && J === "setApprovalForAll" && !G.approved) {
			let e = /*#__PURE__*/ (0, w.jsx)(f, {
				address: G.operator || "",
				url: U?.blockExplorers?.default?.url
			});
			/*#__PURE__*/ return (0, w.jsxs)(w.Fragment, { children: [
				y.name,
				" would like your permission to revoke permissions of ",
				e,
				" from transferring tokens on your behalf."
			] });
		}
		return q && K === "approve" || q && K === "approve" ? `${y.name} would like your permission for ${de(G.spender)} to spend tokens on your behalf.` : `${y.name} wants your permission to approve the following transaction.`;
	}), [
		y.name,
		q,
		G,
		e.sendTransaction?.uiOptions.description,
		J
	]), st = e.sendTransaction?.uiOptions?.transactionInfo?.contractInfo?.imgUrl ? /*#__PURE__*/ (0, w.jsx)("img", {
		src: e.sendTransaction.uiOptions.transactionInfo.contractInfo.imgUrl,
		alt: e.sendTransaction.uiOptions.transactionInfo.contractInfo.imgAltText
	}) : null, ct = !(!Q || Q.errors[0] || Q.hasFunds || !1 !== D), lt = ct && $e, ut = lt ? "Add funds" : e.sendTransaction?.uiOptions?.buttonText || (b < x ? "Continue" : "Approve"), dt = (e) => {
		if (!e) throw Error("Transaction scan failed");
		if (e.validation.status === "Success" && (e.validation.result_type === "Benign" ? L("safe") : e.validation.result_type === "Warning" ? L("warn") : e.validation.result_type === "Malicious" && (L("error"), Le(!0))), e.simulation.status !== "Success") throw Error("Simulation failed");
		{
			I(e.simulation.params);
			let { assetsIn: t, assetsOut: n } = je(e.simulation.assets_diffs, e.simulation.exposures);
			if (n.length === 0 && t.length === 0) throw Error("No tokens found");
			z(n), Be(t);
		}
	};
	return (0, T.useEffect)((() => {
		e.sendTransaction?.scanTransaction && y.embeddedWallets.transactionScanning.enabled && B === "uninitiated" && (V("in progress"), e.sendTransaction.scanTransaction().then(((e) => {
			dt(e), V("completed");
		})).catch((() => V("failed"))));
	}), [!!e.sendTransaction?.scanTransaction]), (0, T.useEffect)((() => {
		e.sendTransaction?.scanTransaction && B !== "failed" || ((e, t, n) => {
			if (t.isErc20Ish && t.amount && n) {
				let e = ce({
					amount: t.amount,
					decimals: n.decimals
				});
				He(e), z([{
					value: e,
					symbol: n?.symbol,
					decimals: n?.decimals
				}]);
			} else if (e.value) {
				let t = BigInt(e.value), n = Y ? g(t, Y) : void 0;
				z(v && n ? [{ value: n }] : [{
					value: ue(t),
					symbol: W,
					decimals: 18,
					usdValue: n
				}]);
			} else z(v ? [{ value: "$0" }] : [{
				value: "0",
				symbol: W,
				decimals: 18
			}]);
		})(Q?.tx ?? S, G, E);
	}), [
		S,
		Q?.tx,
		G,
		E,
		B
	]), M ? (0, w.jsx)(Ee, {
		txn: Q?.tx ?? S,
		onClose: $,
		receipt: M,
		transactionInfo: e.sendTransaction?.uiOptions.transactionInfo,
		tokenPrice: Y,
		tokenSymbol: W,
		receiptHeader: e.sendTransaction?.uiOptions.successHeader,
		receiptDescription: e.sendTransaction?.uiOptions.successDescription
	}) : N ? (0, w.jsx)(xe, {
		transactionError: N,
		transactionHash: j ?? void 0,
		chainType: "ethereum",
		chainId: Q?.tx.chainId ?? S.chainId,
		onClose: $,
		onRetry: ({ resetNonce: e }) => {
			P(null);
			let t = { ...Q?.tx ?? S };
			e && (t.nonce = void 0), C(t);
		}
	}) : R && F ? /*#__PURE__*/ (0, w.jsx)(we, {
		details: F,
		onBack: () => Fe(!1)
	}) : /*#__PURE__*/ (0, w.jsx)(be, {
		transactionIndex: b,
		onBack: x !== 0 && typeof b == "number" && b !== 0 ? () => {
			Se(b - 1);
		} : void 0,
		maxIndex: x,
		disabled: ct && !$e || Ie,
		isSubmitting: k,
		submitError: N,
		isPreparing: !Q && !X,
		isTokenPriceLoading: Ke,
		isTokenContractInfoLoading: !Ue && !E,
		prepareError: X ?? Q?.errors[0],
		symbol: E?.symbol,
		chain: U,
		img: st,
		title: at,
		subtitle: ot,
		txValue: S.value,
		rawTransaction: Q?.tx ?? S,
		fee: tt ?? et,
		isSponsored: D,
		from: H ?? "",
		to: We,
		tokenAddress: Ge ?? void 0,
		network: y.chains.find(((e) => e.id === S.chainId))?.name ?? "",
		transactionDetails: {
			...G,
			formattedAmount: Ve
		},
		cta: ut,
		missingFunds: ct,
		action: K,
		balance: it ?? rt ?? nt,
		onClose: $,
		onClick: lt ? async () => {
			if (!H) return;
			if (!$e) throw Error("Funding wallet is not enabled");
			let t = "FundingMethodSelectionScreen";
			n({
				...e,
				funding: {
					...e.funding,
					methodScreen: t,
					chainType: "ethereum",
					amount: s(BigInt(Q?.tx.value ?? 0) + BigInt(Q?.totalGasEstimate?.toString() ?? 0)),
					chain: U
				},
				solanaFundingData: e?.solanaFundingData
			}), a(t);
		} : async () => {
			if (b < x) Se(b + 1);
			else {
				A(!0);
				try {
					let t = await o.getAccessToken();
					if (k || !t || !ve || !ye) return;
					let n = await e.sendTransaction.onConfirm({ transactionRequest: Q?.tx ?? S });
					if (De(n), e.sendTransaction?.signOnly) return await new Promise(((e) => setTimeout(e, m))), e?.sendTransaction?.onSuccess({ hash: n }), _({ shouldCallAuthOnSuccess: !1 });
					let r = await (Qe ?? await ge(Number(S.chainId), h, c, { appId: y.id })).waitForTransactionReceipt({ hash: n });
					if (r.status === "reverted") throw Error("Transaction failed");
					Oe(r);
				} catch (e) {
					console.warn({
						transaction: Q?.tx ?? S,
						error: e
					}), P(e);
				} finally {
					A(!1);
				}
			}
		},
		validation: Ae,
		hasScanDetails: !!F,
		setIsScanDetailsOpen: Fe,
		preventMaliciousTransaction: Ie,
		setPreventMaliciousTransaction: Le,
		tokensSent: Re,
		tokensReceived: ze,
		isScanning: B === "in progress",
		isCancellable: e.sendTransaction?.uiOptions?.isCancellable ?? !1,
		functionName: J
	});
} };
export { R as SendTransactionScreen, R as default };
