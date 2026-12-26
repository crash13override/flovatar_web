import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./circle-alert-DqwuGl1R.js";
import { t as i } from "./circle-check-big-CjUiyx6k.js";
import { t as a } from "./createLucideIcon-ywsPumye.js";
import { M as o, _ as s, k as c, st as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { i as u } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as d } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
var f = a("ban", [["path", {
	d: "M4.929 4.929 19.07 19.071",
	key: "196cmz"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]), p = n(), m = /* @__PURE__ */ e(t(), 1), h = ({ appName: e, success: t, error: n, onRevoke: a, onDeny: o, onClose: s }) => /*#__PURE__*/ (0, p.jsx)(d, t || n ? {
	title: n ? "Something went wrong" : "Success!",
	subtitle: n ? "Please try again." : "You've successfully revoked permissions.",
	icon: n ? r : i,
	iconVariant: n ? "error" : "success",
	onBack: s,
	watermark: !0
} : {
	title: "Revoke offline access to wallet",
	subtitle: `By confirming, ${e} will no longer be able to use this wallet on your behalf when you are not online.`,
	icon: f,
	primaryCta: {
		label: "Confirm",
		onClick: a
	},
	secondaryCta: {
		label: "Deny",
		onClick: o
	},
	onBack: s,
	watermark: !0
}), g = { component: () => {
	let { data: e } = s(), t = c(), { closePrivyModal: n } = l(), [r, i] = (0, m.useState)(!1), [a, d] = (0, m.useState)(), { onRevoke: f, onSuccess: g, onError: _ } = e.delegatedActions.revoke, v = async () => {
		r ? g() : _(a ?? new u("User declined revoking access to their delegated wallet.")), n({ shouldCallAuthOnSuccess: !1 });
	};
	return (0, m.useEffect)((() => {
		if (!r && !a) return;
		let e = setTimeout(v, o);
		return () => clearTimeout(e);
	}), [r, a]), /*#__PURE__*/ (0, p.jsx)(h, {
		appName: t.name,
		success: r,
		error: a,
		onRevoke: async () => {
			try {
				await f(), i(!0);
			} catch (e) {
				d(e);
			}
		},
		onDeny: () => {
			v();
		},
		onClose: v
	});
} };
export { g as DelegatedActionsRevokeScreen, g as default, h as DelegatedActionsRevokeScreenView };
