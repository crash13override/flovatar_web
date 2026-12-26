import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./lib-CvC0QcIM.js";
import { f as i, s as a } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { P as o, _ as s, st as c } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { m as l } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as u } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { getErrorDetails as d } from "./ConnectionStatusScreen-CWD8ZlhE-BpjszlJn.js";
// node_modules/@privy-io/react-auth/dist/esm/ConnectOnlyStatusScreen-KkWBjENt.mjs
var f = n(), p = /* @__PURE__ */ e(t(), 1), m = /* @__PURE__ */ e(r(), 1), h = ({ walletLogo: e, success: t, errorMessage: n, title: r, subtitle: a, onRetry: o, onUseDifferentWallet: s, onBack: c, numRetries: l, maxRetries: d }) => /*#__PURE__*/ (0, f.jsx)(u, {
	title: r,
	subtitle: a,
	icon: e,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: t,
		fail: !!n
	},
	primaryCta: n === i.ERROR_USER_EXISTS ? {
		label: "Use a different wallet",
		onClick: s
	} : !t && n?.retryable && l < d ? {
		label: "Retry",
		onClick: o,
		disabled: !n?.retryable || l >= d
	} : !t && n && l >= d ? {
		label: "Use a different wallet",
		onClick: s
	} : void 0,
	onBack: c,
	watermark: !0
}), g = { component: () => {
	let e, { navigateBack: t, navigate: n, lastScreen: r, currentScreen: i, data: u, setModalData: g } = s(), { walletConnectionStatus: _, closePrivyModal: v } = c(), [y, b] = (0, p.useState)(void 0), [x, S] = (0, p.useState)(0), C = l(_?.connector?.walletClientType || "unknown"), w = _?.status === "connected", T = _?.status === "switching_to_supported_chain";
	(0, p.useEffect)((() => {
		if (w) {
			let e;
			if (u?.externalConnectWallet?.onCompleteNavigateTo) {
				let t = u.externalConnectWallet.onCompleteNavigateTo, r = _.connectedWallet?.address;
				e = setTimeout((() => {
					if (u.funding && _.connector) {
						let e = _.connector.wallets.find(((e) => e.address === r));
						g({
							...u,
							funding: {
								...u.funding,
								connectedWallet: e
							}
						});
					}
					n(t({
						address: r,
						walletClientType: _.connector?.walletClientType,
						walletChainType: _.connector?.chainType
					}));
				}), o);
			} else e = setTimeout(v, o);
			return () => clearTimeout(e);
		}
	}), [w]), (0, p.useEffect)((() => {
		var e;
		_?.connectError && (e = _?.connectError, b(d(e)));
	}), [_]);
	let E = _?.connector?.connectorType || "injected", D = _?.connector?.walletClientType || "unknown", O = C?.metadata?.shortName || C?.name || _?.connector?.walletBranding.name || "Browser Extension", k = C?.image_url?.md || _?.connector?.walletBranding.icon || ((e) => /*#__PURE__*/ (0, f.jsx)(a, { ...e })), A = O === "Browser Extension" ? O.toLowerCase() : O;
	e = w ? `Successfully connected with ${A}` : y ? y.message : T ? "Switching networks" : `Waiting for ${A}`;
	let j = "Don’t see your wallet? Check your other browser windows.";
	return w ? j = E === "coinbase_wallet" ? "This Coinbase Wallet address is not your Coinbase.com deposit address." : "You’re good to go!" : x >= 2 && y ? j = "Unable to connect wallet" : y ? j = y.detail : T ? j = "Switch your wallet to the requested network." : D === "metamask" && m.isMobile ? j = "Click to continue to open and connect MetaMask." : D === "metamask" ? j = "For the best experience, connect only one wallet at a time." : E === "wallet_connect_v2" ? j = "Open your mobile wallet app to continue" : E === "coinbase_wallet" && (j = "This connects Coinbase Wallet, not your Coinbase.com account."), /*#__PURE__*/ (0, f.jsx)(h, {
		walletName: O,
		walletLogo: k,
		success: w,
		errorMessage: y,
		title: e,
		subtitle: j,
		onRetry: () => {
			S(x + 1), b(void 0), _?.connectRetry();
		},
		onUseDifferentWallet: t,
		onBack: i === r ? void 0 : t,
		numRetries: x,
		maxRetries: 2
	});
} };
export { g as ConnectOnlyStatusScreen, g as default, h as ConnectOnlyStatusScreenView };
