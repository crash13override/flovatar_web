import "./rolldown-runtime-Dio7Ijwn.js";
import { n as e, t } from "./jsx-runtime-DGf0nAQJ.js";
import { t as n } from "./lock-Dj3kek_5.js";
import { _ as r, k as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as a } from "./safe-url-D7SRPu33-B86PXZR3.js";
import { t as o } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/AllowlistRejectionScreen-Cmrg3qW_.mjs
var s = t();
e();
var c = ({ title: e = "You don't have access to this app", subtitle: t = "Have you been invited?", ctaText: r = "Try another account", ctaLink: i, onCtaClick: c }) => /*#__PURE__*/ (0, s.jsx)(o, {
	title: e,
	subtitle: t,
	icon: n,
	iconVariant: "warning",
	primaryCta: {
		label: r,
		onClick: () => {
			let e = a(i);
			e ? window.open(e, "_blank", "noopener,noreferrer") : c?.();
		}
	},
	watermark: !0
}), l = { component: () => {
	let { navigate: e } = r(), t = i(), n = t?.allowlistConfig.errorTitle || "You don't have access to this app", a = t?.allowlistConfig.errorDetail || "Have you been invited?", o = t?.allowlistConfig.errorCtaText || "Try another account", l = t?.allowlistConfig.errorCtaLink;
	/*#__PURE__*/ return (0, s.jsx)(c, {
		title: n,
		subtitle: a,
		ctaText: o,
		ctaLink: l ?? void 0,
		onCtaClick: () => {
			e("LandingScreen");
		}
	});
} };
export { l as AllowlistRejectionScreen, l as default, c as AllowlistRejectionScreenView };
