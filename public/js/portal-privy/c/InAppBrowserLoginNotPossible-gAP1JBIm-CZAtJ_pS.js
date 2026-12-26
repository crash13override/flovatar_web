import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { t } from "./external-link-DdsR1O1Z.js";
import { st as n } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as r } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/InAppBrowserLoginNotPossible-gAP1JBIm.mjs
var i = e(), a = ({ onClose: e }) => /*#__PURE__*/ (0, i.jsx)(r, {
	title: "Could not log in with provider",
	subtitle: "It looks like you're using an in-app browser. To log in, please try again using an external browser.",
	icon: t,
	primaryCta: {
		label: "Close",
		onClick: e
	},
	watermark: !0
}), o = { component: () => {
	let { closePrivyModal: e } = n();
	/*#__PURE__*/ return (0, i.jsx)(a, { onClose: () => e() });
} };
export { o as InAppBrowserLoginNotPossible, o as default, a as InAppBrowserLoginNotPossibleView };
