import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { _ as r, k as i, st as a } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { f as o, s } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { a as c } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { n as l } from "./ConnectWalletView-B0q8r2aP-Bqz71Oe5.js";
// node_modules/@privy-io/react-auth/dist/esm/ConnectOnlyLandingScreen-Bh-LHHNu.mjs
var u = n(), d = /* @__PURE__ */ e(t(), 1), f = {
	component: () => {
		let { closePrivyModal: e } = a(), { data: t, navigate: n } = r(), f = i(), p = c(), m = t?.externalConnectWallet?.description, h = (0, d.useRef)(t?.externalConnectWallet?.walletList ?? f.appearance.walletList), g = (0, d.useRef)(t?.externalConnectWallet?.walletChainType ?? f.appearance.walletChainType);
		/*#__PURE__*/ return (0, u.jsx)(l, {
			walletList: h.current,
			walletChainType: g.current,
			preSelectedWalletId: t?.externalConnectWallet?.preSelectedWalletId,
			hideHeader: t?.externalConnectWallet?.hideHeader,
			onBack: t?.funding ? () => n("FundingMethodSelectionScreen") : void 0,
			onClose: () => {
				p("connectWallet", "onError", s.GENERIC_CONNECT_WALLET_ERROR), e();
			},
			onConnect: ({ connector: r, wallet: i }) => {
				p("connectWallet", "onSuccess", { wallet: i });
				let a = t?.externalConnectWallet?.onCompleteNavigateTo;
				a ? n(a({
					address: i.address,
					walletClientType: r?.walletClientType,
					walletChainType: r?.chainType
				})) : e();
			},
			onConnectError: (e) => {
				e instanceof o ? (console.warn(e.cause ? e.cause : e.message), p("connectWallet", "onError", e.privyErrorCode || s.GENERIC_CONNECT_WALLET_ERROR)) : (console.warn(e), p("connectWallet", "onError", s.UNKNOWN_CONNECT_WALLET_ERROR));
			},
			customDescription: m,
			app: f,
			connectOnly: !0
		});
	},
	isUnauthenticatedScreem: !0
};
export { f as ConnectOnlyLandingScreen, f as default };
