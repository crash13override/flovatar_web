import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { t } from "./lock-Dj3kek_5.js";
import { p as n } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { _ as r, st as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as a } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletPasswordUpdateSplashScreen-By-Gj9M6.mjs
var o = e(), s = ({ onClose: e, onProceed: n }) => /*#__PURE__*/ (0, o.jsx)(a, {
	title: "Secure Your Account",
	subtitle: /*#__PURE__*/ (0, o.jsxs)(o.Fragment, { children: [
		"Please set a password to secure your account.",
		/*#__PURE__*/ (0, o.jsx)("br", {}),
		"Losing access to this password and this device will make your account inaccessible."
	] }),
	icon: t,
	primaryCta: {
		label: "Add password",
		onClick: n
	},
	onClose: e,
	watermark: !0
}), c = { component: () => {
	let { closePrivyModal: e } = i(), { data: t, navigate: a, onUserCloseViaDialogOrKeybindRef: c } = r(), { onFailure: l } = t.setWalletPassword, u = () => {
		l(new n("Exited before password was added to wallet")), e({ shouldCallAuthOnSuccess: !1 });
	};
	return c.current = u, /*#__PURE__*/ (0, o.jsx)(s, {
		onClose: u,
		onProceed: () => {
			a("EmbeddedWalletPasswordUpdateScreen");
		}
	});
} };
export { c as EmbeddedWalletPasswordUpdateSplashScreen, c as default, s as EmbeddedWalletPasswordUpdateSplashView };
