import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { t } from "./Link-BdDilT2T-DMIr4JeY.js";
import { n, t as r } from "./TodoList-DnyULl18-CPauCvJ9.js";
import { _ as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as a } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/InstallWalletScreen-8XRFN0TA.mjs
var o = e(), s = ({ walletName: e, installLink: i, title: s, subtitle: c = "Follow the instructions below to get started.", onReload: l, onBack: u }) => {
	let d = s || `Create a ${e} wallet`.replace(/wallet wallet/gi, "wallet");
	/*#__PURE__*/ return (0, o.jsx)(a, {
		title: d,
		subtitle: c,
		onBack: u,
		showBack: !0,
		primaryCta: {
			label: "Reload the page to use your wallet",
			onClick: l
		},
		helpText: /*#__PURE__*/ (0, o.jsxs)(o.Fragment, { children: [/*#__PURE__*/ (0, o.jsx)("span", { children: "Still not sure? " }), /*#__PURE__*/ (0, o.jsx)(t, {
			size: "sm",
			target: "_blank",
			href: "https://solana.com/docs/intro/wallets",
			children: "Learn more"
		})] }),
		watermark: !0,
		children: /*#__PURE__*/ (0, o.jsxs)(r, { children: [
			/*#__PURE__*/ (0, o.jsx)(n, { children: /*#__PURE__*/ (0, o.jsxs)("div", { children: [
				/*#__PURE__*/ (0, o.jsx)("span", { children: "Install the " }),
				" ",
				/*#__PURE__*/ (0, o.jsxs)(t, {
					href: i,
					target: "_blank",
					children: [e, " browser extension"]
				})
			] }) }),
			/*#__PURE__*/ (0, o.jsx)(n, { children: "Set up your first wallet" }),
			/*#__PURE__*/ (0, o.jsx)(n, { children: "Store your recovery phrase in a safe place!" })
		] })
	});
}, c = { component: () => {
	let { navigateBack: e, data: t } = i();
	if (!t?.installWalletModalData) throw Error("Wallet data is missing");
	let { walletConfig: n } = t.installWalletModalData;
	/*#__PURE__*/ return (0, o.jsx)(s, {
		walletName: n.name,
		installLink: n.installLink,
		onReload: () => {
			window.location.reload();
		},
		onBack: e
	});
} };
export { c as InstallWalletScreen, c as default, s as InstallWalletScreenView };
