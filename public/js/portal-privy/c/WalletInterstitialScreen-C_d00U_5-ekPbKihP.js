import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { C as r, _ as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as a } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/WalletInterstitialScreen-C_d00U_5.mjs
var o = n(), s = /* @__PURE__ */ e(t(), 1), c = ({ title: e, subtitle: t, buttonText: n, buttonHref: r, isLoading: i = !1, helpText: s, onButtonClick: c }) => /*#__PURE__*/ (0, o.jsx)(a, {
	title: e,
	subtitle: t,
	primaryCta: {
		label: n,
		onClick: () => {
			r && window.open(r, "_self"), c?.();
		},
		disabled: i
	},
	helpText: s,
	watermark: !0
}), l = { component: () => {
	let { ready: e } = r(), { data: t } = i(), [n, a] = (0, s.useState)(!1);
	if (!t?.installWalletModalData) throw Error("Wallet data is missing");
	let { walletConfig: l, connectOnly: u, chainType: d } = t.installWalletModalData, f = l.getMobileRedirect({
		useUniversalLink: !n,
		isSolana: d === "solana",
		connectOnly: u
	}), p = l.name.replace(/ wallet/gi, ""), m = {
		title: `Redirecting to ${p} Mobile Wallet`,
		description: `We'll take you to the ${p} Mobile Wallet app to continue your login experience.`,
		footnote: ""
	};
	return e && (m.description = `For the best experience, we'll automatically log you into the ${p} Mobile Wallet in-app browser.`, m.footnote = "You can always return here to login via other methods."), n && (m.title = "Still here?", m.description = `You may need to install the ${l.name} mobile app.`, m.footnote = `Once you're done, you can connect with ${l.name} wallet to complete the login.`), /*#__PURE__*/ (0, o.jsx)(c, {
		title: m.title,
		subtitle: m.description,
		buttonText: n ? "Go to App Store" : "Continue",
		buttonHref: f,
		isLoading: e && !f,
		helpText: m.footnote || void 0,
		onButtonClick: () => {
			setTimeout((() => a(!0)), 1e3);
		}
	});
} };
export { l as WalletInterstitialScreen, l as default, c as WalletInterstitialScreenView };
