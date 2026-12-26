import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./circle-alert-DqwuGl1R.js";
import { t as i } from "./circle-check-big-CjUiyx6k.js";
import { t as a } from "./createLucideIcon-ywsPumye.js";
import { t as o } from "./WalletInfoCard-B8sIBpRh-BzFlY4xd.js";
import { M as s, _ as c, k as l, st as u } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { i as d } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as f } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
var p = a("cloud-upload", [
	["path", {
		d: "M12 13v8",
		key: "1l5pq0"
	}],
	["path", {
		d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
		key: "1pljnt"
	}],
	["path", {
		d: "m8 17 4-4 4 4",
		key: "1quai1"
	}]
]), m = n(), h = /* @__PURE__ */ e(t(), 1), g = ({ appName: e, address: t, success: n, error: a, onAccept: s, onDecline: c, onClose: l }) => /*#__PURE__*/ (0, m.jsx)(f, n || a ? {
	title: a ? "Something went wrong" : "Success!",
	subtitle: a ? "Please try again." : `You've successfully granted delegated action permissions to ${e}.`,
	icon: a ? r : i,
	iconVariant: a ? "error" : "success",
	onBack: l,
	watermark: !0
} : {
	title: "Enable offline access",
	subtitle: `By confirming, ${e} will be able to use your wallet for you even when you're not around. You can revoke this later.`,
	icon: p,
	primaryCta: {
		label: "Accept",
		onClick: s
	},
	secondaryCta: {
		label: "Not now",
		onClick: c
	},
	onBack: l,
	watermark: !0,
	children: /*#__PURE__*/ (0, m.jsx)(o, {
		address: t,
		title: "Wallet"
	})
}), _ = { component: () => {
	let { data: e } = c(), t = l(), { closePrivyModal: n } = u(), [r, i] = (0, h.useState)(!1), [a, o] = (0, h.useState)(), { address: f, onDelegate: p, onSuccess: _, onError: v } = e.delegatedActions.consent, y = async () => {
		r ? _() : v(a ?? new d("User declined delegating actions.")), n({ shouldCallAuthOnSuccess: !1 });
	};
	return (0, h.useEffect)((() => {
		if (!r && !a) return;
		let e = setTimeout(y, s);
		return () => clearTimeout(e);
	}), [r, a]), /*#__PURE__*/ (0, m.jsx)(g, {
		appName: t.name,
		address: f,
		success: r,
		error: a,
		onAccept: async () => {
			try {
				await p(), i(!0);
			} catch (e) {
				o(e);
			}
		},
		onDecline: () => {
			y();
		},
		onClose: y
	});
} };
export { _ as DelegatedActionsConsentScreen, _ as default, g as DelegatedActionsConsentScreenView };
