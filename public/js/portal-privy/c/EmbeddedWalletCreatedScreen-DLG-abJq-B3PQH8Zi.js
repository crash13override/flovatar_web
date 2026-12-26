import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./circle-check-big-CjUiyx6k.js";
import { C as i, M as a, _ as o, a as s, et as c, k as l, st as u } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as d } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletCreatedScreen-DLG-abJq.mjs
var f = n(), p = /* @__PURE__ */ e(t(), 1), m = ({ title: e, description: t, onClose: n }) => /*#__PURE__*/ (0, f.jsx)(d, {
	title: e,
	subtitle: t,
	icon: r,
	iconVariant: "success",
	watermark: !0,
	onBack: n
}), h = { component: () => {
	let { user: e } = i(), { closePrivyModal: t, isNewUserThisSession: n, updateWallets: r } = u(), { data: d, onUserCloseViaDialogOrKeybindRef: h } = o(), g = l(), { onSuccess: _, onFailure: v, callAuthOnSuccessOnClose: y } = d.createWallet, b = () => {
		let n = c(e) ?? s(e);
		e && n ? (r(), _({
			user: e,
			account: n
		})) : v(Error("Failed to create wallet")), t({ shouldCallAuthOnSuccess: y });
	};
	(0, p.useEffect)((() => {
		let e = setTimeout(b, a);
		return () => clearTimeout(e);
	}), []), h.current = b;
	let x = n && !((e?.linkedAccounts?.length ?? 0) > 1);
	/*#__PURE__*/ return (0, f.jsx)(m, {
		title: x ? "Welcome" + (g?.name ? ` to ${g?.name}` : "") : "All set!",
		description: x ? "You've successfully created an account." : "Your account is secured.",
		onClose: b
	});
} };
export { h as EmbeddedWalletCreatedScreen, h as default, m as EmbeddedWalletCreatedScreenView };
