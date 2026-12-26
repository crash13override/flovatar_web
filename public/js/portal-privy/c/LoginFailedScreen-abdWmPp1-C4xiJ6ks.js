import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { t } from "./circle-x-Il1h_Fh_.js";
import { _ as n, st as r } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as i } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/LoginFailedScreen-abdWmPp1.mjs
var a = e(), o = ({ title: e = "Could not connect with wallet", subtitle: n = "Please check that Phantom multichain is enabled and try again.", primaryCtaText: r = "Try again", secondaryCtaText: o = "Cancel", onTryAgain: s, onCancel: c }) => /*#__PURE__*/ (0, a.jsx)(i, {
	title: e,
	subtitle: n,
	icon: t,
	iconVariant: "error",
	primaryCta: {
		label: r,
		onClick: s
	},
	secondaryCta: {
		label: o,
		onClick: c
	},
	watermark: !0
}), s = { component: () => {
	let { closePrivyModal: e } = r(), { navigate: t } = n();
	/*#__PURE__*/ return (0, a.jsx)(o, {
		onTryAgain: () => {
			t("LandingScreen");
		},
		onCancel: async () => {
			await e();
		}
	});
} };
export { s as LoginFailedScreen, s as default, o as LoginFailedScreenView };
