import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { _ as r, k as i, st as a } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { f as o, s } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { a as c } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { n as l } from "./ConnectWalletView-B0q8r2aP-Bqz71Oe5.js";
// node_modules/@privy-io/react-auth/dist/esm/AuthenticateWithWalletScreen-CrTsQEkX.mjs
var u = n(), d = /* @__PURE__ */ e(t(), 1), f = {
	component: () => {
		let { setWalletConnectionStatus: e, closePrivyModal: t, inProgressAuthFlowRef: n } = a(), { data: f, navigate: p } = r(), m = i(), h = c(), g = f?.externalConnectWallet?.description, _ = (0, d.useRef)(f?.externalConnectWallet?.walletList ?? m.appearance.walletList), v = (0, d.useRef)(f?.externalConnectWallet?.walletChainType ?? m.appearance.walletChainType), y = _.current, b = v.current, x = n.current === "link" ? void 0 : () => p("LandingScreen");
		/*#__PURE__*/ return (0, u.jsx)(l, {
			walletList: y,
			walletChainType: b,
			onClose: t,
			onConnect: (0, d.useCallback)((({ connector: t, wallet: n }) => {
				h("connectWallet", "onSuccess", { wallet: n }), e({
					status: "connected",
					connectedWallet: n,
					connector: t,
					connectError: null,
					connectRetry: () => null
				}), p("ConnectionStatusScreen", !f?.externalConnectWallet?.preSelectedWalletId);
			}), [
				e,
				p,
				f?.login?.disableSignup,
				f?.externalConnectWallet?.preSelectedWalletId
			]),
			onConnectError: (e) => {
				e instanceof o ? (console.warn(e.cause ? e.cause : e.message), h("connectWallet", "onError", e.privyErrorCode || s.GENERIC_CONNECT_WALLET_ERROR)) : (console.warn(e), h("connectWallet", "onError", s.UNKNOWN_CONNECT_WALLET_ERROR));
			},
			onBack: x,
			customDescription: g || "",
			preSelectedWalletId: f?.externalConnectWallet?.preSelectedWalletId,
			app: m
		});
	},
	isUnauthenticatedScreem: !0
};
export { f as AuthenticateWithWalletScreen, f as default };
