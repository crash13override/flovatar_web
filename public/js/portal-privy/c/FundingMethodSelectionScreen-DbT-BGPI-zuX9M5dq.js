import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./ArrowsRightLeftIcon-wNzEFLor.js";
import { n as i } from "./getAddress-CHQ-dWP5.js";
import { r as a } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as o } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as s } from "./ErrorBanner-BcpGRt0h-C4I9yjyt.js";
import { t as c } from "./InfoBanner-Cb3p1z12-Cs5irCaA.js";
import { n as l, t as u } from "./GooglePay-B53WnudL-C6XEnQ5r.js";
import { Dt as d, Et as f, Mt as p, Ot as m, _ as h, jt as g, k as _, st as v, ut as y, vt as b } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { m as x, w as S } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as C } from "./useAsyncValue-sCQ_EAT9-nK7-NB6D.js";
import { y as w } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { t as T } from "./WalletCards-DH1rqayz-CRUMfETC.js";
import { t as E } from "./getErc20TokenInfo-C24pqCAe-BNEvXZ0J.js";
import { M as D, V as O, f as k, j as A, z as j } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { t as M } from "./esm-CAs-TvtG.js";
import { i as N } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as P } from "./index-fP4Hx82X-yaHE6skn.js";
import { o as F, p as I } from "./use-headless-crypto-deposit-uuX95P8P-BpGun96a.js";
import { m as L } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { i as R, o as z, s as B } from "./styles-BhovKzpI-ti3b5YE7.js";
// node_modules/@heroicons/react/24/outline/esm/CreditCardIcon.js
var V = n(), H = /* @__PURE__ */ e(t());
function U({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ H.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ H.createElement("title", { id: t }, e) : null, /*#__PURE__*/ H.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"
	}));
}
var W = /*#__PURE__*/ H.forwardRef(U);
// node_modules/@heroicons/react/24/outline/esm/QrCodeIcon.js
function G({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ H.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ H.createElement("title", { id: t }, e) : null, /*#__PURE__*/ H.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
	}), /*#__PURE__*/ H.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z"
	}));
}
var K = /*#__PURE__*/ H.forwardRef(G);
// node_modules/@privy-io/react-auth/dist/esm/FundingMethodSelectionScreen-DbT-BGPI.mjs
function q(e) {
	let t = J[e];
	if (!t) throw new N(`Unsupported chainId: ${e} for Coinbase Onramp`);
	return t;
}
var J = {
	[p.id]: "ethereum",
	[b.id]: "base",
	[g.id]: "optimism",
	[y.id]: "polygon",
	[m.id]: "arbitrum",
	[d.id]: "avacchain",
	[f.id]: "monad"
}, Y = (e, t, n, r, i, a) => new Promise((async (o, s) => {
	let c = M();
	if (!c) return void s(Error("Unable to initialize flow"));
	let l = t.chainType === "ethereum" ? q(t.chain.id) : "solana", u = t.isUSDC ? "USDC" : t.chainType === "ethereum" ? A(t.chain.id, "native-currency") : "SOL", d = await e.initCoinbaseOnRamp({
		addresses: [{
			address: t.address,
			blockchains: [l]
		}],
		assets: [u]
	}), { url: f } = k({
		appId: e.getAppId(),
		input: d,
		amount: t.amount,
		blockchain: l,
		asset: u,
		experience: a
	});
	c.location = f.toString();
	let p = {
		...i?.funding,
		showAlternateFundingMethod: !0
	};
	t.usingDefaultFundingMethod && (p.usingDefaultFundingMethod = !1), n({
		funding: p,
		solanaFundingData: i?.solanaFundingData,
		coinbaseOnrampStatus: { popup: c }
	}), r("CoinbaseOnrampStatusScreen"), e.createAnalyticsEvent({
		eventName: "sdk_fiat_on_ramp_started",
		payload: {
			provider: "coinbase-onramp",
			value: t.amount,
			chainType: t.chainType,
			chainId: t.chainType === "ethereum" ? t.chain.id : t.chain
		}
	}), setTimeout((() => {
		n({
			funding: p,
			solanaFundingData: i?.solanaFundingData,
			coinbaseOnrampStatus: {
				partnerUserId: d.partner_user_id,
				popup: c
			}
		});
	}), 5e3), o();
})), X = async (e, t, n, r, i, a, o, s) => {
	let c = M();
	if (!c) throw Error("Unable to initialize flow");
	let l = t.chainType === "ethereum" ? O(t.chain.id, r) : t.isUSDC ? "USDC_SOL" : "SOL", { signedUrl: u, externalTransactionId: d } = await e.signMoonpayOnRampUrl({
		address: t.address,
		useSandbox: n.fundingMethodConfig.moonpay.useSandbox ?? !1,
		config: {
			uiConfig: {
				accentColor: n.appearance.palette.accent,
				theme: n.appearance.palette.colorScheme
			},
			paymentMethod: s,
			currencyCode: l,
			quoteCurrencyAmount: P(t.amount)
		}
	});
	e.createAnalyticsEvent({
		eventName: "sdk_fiat_on_ramp_started",
		payload: {
			provider: "moonpay",
			value: t.amount,
			chainType: t.chainType,
			chainId: t.chainType === "ethereum" ? t.chain.id : t.chain
		}
	}), c.location = u;
	let f = {
		...o?.funding,
		showAlternateFundingMethod: !0
	};
	t.usingDefaultFundingMethod && (f.usingDefaultFundingMethod = !1), i({
		moonpayStatus: {},
		funding: f,
		solanaFundingData: o?.solanaFundingData
	}), a("MoonpayStatusScreen"), setTimeout((() => {
		i({
			moonpayStatus: { externalTransactionId: d },
			funding: f,
			solanaFundingData: o?.solanaFundingData
		});
	}), 8e3);
}, Z = { component: () => {
	let { wallets: e } = w(), { connectors: t } = v(), n = t.filter(S).flatMap(((e) => e.wallets)), { navigate: d, data: f, setModalData: p } = h(), { client: m } = v(), g = _(), y = f?.funding, b = I(), O = C(F), k = y.chainType === "solana", A = k ? void 0 : y, M = (0, H.useMemo)((() => ((e, t, n, r, i, a) => {
		let o, s, c = n.chainType === "solana", l = c ? void 0 : n, u = n.isUSDC ? "USDC" : l?.erc20Address ? void 0 : "native-currency", d = !!c || u && j(Number(n.chain.id), u), f = !!c || u && D(Number(n.chain.id), u), p = [];
		for (let o of (n.preferredCardProvider && n.supportedOptions.sort(((e) => e.provider === n.preferredCardProvider ? -1 : 1)), n.supportedOptions)) o.method === "card" && o.provider === "coinbase" && f && p.push((() => Y(t, n, r, i, a, "buy"))), o.method === "card" && o.provider === "moonpay" && d && u && p.push((() => X(t, n, e, u, r, i, a, "credit_debit_card")));
		for (let e of n.supportedOptions) e.method === "exchange" && e.provider === "coinbase" && f && (o = () => Y(t, n, r, i, a, "buy"));
		for (let e of a?.funding?.supportedOptions ?? []) e.method === "wallets" && (s = () => i("TransferFromWalletScreen"));
		return {
			onFundWithCard: p,
			onFundWithExchange: o,
			onFundWithWallet: s
		};
	})(g, m, y, p, d, f)), [
		g,
		m,
		y,
		f,
		p,
		d
	]), N = k ? n.find((({ address: e }) => e === y.address)) : e.find((({ address: e }) => i(e) === i(y.address))), P = x(N?.walletClientType || "unknown")?.name || "wallet", U = N && N.walletClientType !== "privy" ? P : g.name, G = (0, H.useMemo)((() => y.uiConfig?.landing?.title ? y.uiConfig?.landing?.title : `Add funds to your ${U?.toLowerCase().endsWith("wallet") ? U : U + " wallet"}`), [y.uiConfig?.landing?.title, U]);
	(0, H.useEffect)((() => {
		if (y?.defaultFundingMethod && y.usingDefaultFundingMethod) switch (p({
			funding: {
				...y,
				usingDefaultFundingMethod: !1
			},
			solanaFundingData: f?.solanaFundingData
		}), y?.defaultFundingMethod) {
			case "card":
				M.onFundWithCard[0] && M.onFundWithCard[0]();
				break;
			case "exchange":
				M.onFundWithExchange && M.onFundWithExchange();
				break;
			case "wallet":
				M.onFundWithWallet && M.onFundWithWallet();
				break;
			case "manual": d("ManualTransferScreen");
		}
	}), []), (0, H.useEffect)((() => {
		A?.erc20Address && !A.erc20ContractInfo && E({
			address: A.erc20Address,
			chain: A.chain,
			rpcConfig: g.rpcConfig,
			privyAppId: g.id
		}).then(((e) => {
			p({
				...f,
				funding: {
					...A,
					erc20ContractInfo: e ? {
						symbol: e.symbol,
						decimals: e.decimals
					} : void 0
				}
			});
		})).catch(console.error);
	}), [A?.erc20Address, A?.chain]);
	let q = !(!A?.erc20Address || A?.erc20ContractInfo);
	/*#__PURE__*/ return (0, V.jsxs)(V.Fragment, { children: [
		/*#__PURE__*/ (0, V.jsx)(o, {}),
		/*#__PURE__*/ (0, V.jsx)("h3", { children: G }),
		/*#__PURE__*/ (0, V.jsxs)(R, { children: [
			y.errorMessage && /*#__PURE__*/ (0, V.jsx)(s, {
				theme: g.appearance.palette.colorScheme,
				children: y.errorMessage
			}),
			M.onFundWithCard?.[0] && /*#__PURE__*/ (0, V.jsxs)(L, {
				disabled: q,
				onClick: M.onFundWithCard[0],
				children: [
					/*#__PURE__*/ (0, V.jsx)(B, { children: /*#__PURE__*/ (0, V.jsx)(W, { style: { width: 24 } }) }),
					"Pay with card",
					b ? /*#__PURE__*/ (0, V.jsx)(l, { style: {
						marginLeft: "auto",
						maxWidth: "100%",
						width: "auto",
						height: "0.875rem"
					} }) : O ? /*#__PURE__*/ (0, V.jsx)(u, { style: {
						marginLeft: "auto",
						maxWidth: "100%",
						width: "auto",
						height: "0.875rem"
					} }) : null
				]
			}),
			M.onFundWithExchange && /*#__PURE__*/ (0, V.jsxs)(L, {
				disabled: q,
				onClick: M.onFundWithExchange,
				children: [/*#__PURE__*/ (0, V.jsx)(B, { children: /*#__PURE__*/ (0, V.jsx)(r, { style: { width: 24 } }) }), "Transfer from an exchange"]
			}),
			M.onFundWithWallet && /*#__PURE__*/ (0, V.jsxs)(L, {
				disabled: q,
				onClick: M.onFundWithWallet,
				children: [/*#__PURE__*/ (0, V.jsx)(B, { children: /*#__PURE__*/ (0, V.jsx)(T, { style: { width: 24 } }) }), "Transfer from wallet"]
			}),
			/*#__PURE__*/ (0, V.jsxs)(L, {
				disabled: q,
				onClick: () => d("ManualTransferScreen"),
				children: [/*#__PURE__*/ (0, V.jsx)(B, { children: /*#__PURE__*/ (0, V.jsx)(K, { style: { width: 24 } }) }), "Receive funds"]
			}),
			y?.showAlternateFundingMethod && M.onFundWithCard?.[1] && /*#__PURE__*/ (0, V.jsxs)(c, {
				theme: g.appearance.palette.colorScheme,
				children: [
					"Having trouble or facing location restrictions?",
					" ",
					/*#__PURE__*/ (0, V.jsx)(z, {
						onClick: M.onFundWithCard[1],
						children: "Try a different provider."
					})
				]
			})
		] }),
		/*#__PURE__*/ (0, V.jsx)(a, {})
	] });
} };
export { Z as FundingMethodSelectionScreen, Z as default };
