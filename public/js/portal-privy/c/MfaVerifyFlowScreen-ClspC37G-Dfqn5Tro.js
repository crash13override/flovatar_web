import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { C as r, k as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { k as a } from "./index-Dds9DavK-QXoOBD8r.js";
import { i as o, n as s, r as c, t as l } from "./to-ui-error-CKUhMb_w-DMIvL-Ao.js";
// node_modules/@privy-io/react-auth/dist/esm/MfaVerifyFlowScreen-ClspC37G.mjs
var u = n(), d = /* @__PURE__ */ e(t(), 1), f = ({ onClose: e }) => {
	let { user: t } = r(), n = i(), f = (0, d.useMemo)((() => t?.mfaMethods.filter(((e) => e !== "passkey" || !n.globalDisablePasskeys)) ?? []), [t?.mfaMethods, n.globalDisablePasskeys]), [p, m] = (0, d.useState)(f[0] ?? null), { init: h, cancel: g, submit: _ } = a(), [v, y] = (0, d.useState)(!1), [b, x] = (0, d.useState)(null), [S, C] = (0, d.useState)();
	(0, d.useEffect)((() => {
		m(f[0] ?? null);
	}), [f]);
	let w = (0, d.useRef)(!1);
	async function T(t) {
		C(void 0);
		try {
			if (!t || !p) return;
			await _(p, t), y(!0), C(void 0), e();
		} catch (e) {
			throw o(e).error;
		}
	}
	async function E(t) {
		if (t !== "passkey") try {
			m(t), await h(t);
		} catch (e) {
			console.error(e);
		}
		else try {
			m(t);
			let n = await h(t);
			if (!n) throw Error("something went wrong");
			x(n), await _(t, n), y(!0), C(void 0), e();
		} catch (e) {
			C(o(e));
		}
	}
	(0, d.useEffect)((() => {
		!w.current && p && (w.current = !0, E(p).finally((() => {
			w.current = !1;
		})));
	}), []);
	let D = () => {
		m(null), C(void 0), g(), e();
	};
	return t ? p === "passkey" ? /*#__PURE__*/ (0, u.jsx)(s, {
		account: t.linkedAccounts.filter(((e) => e.type === "passkey" && e.enrolledInMfa)).sort(((e, t) => t.firstVerifiedAt.valueOf() - e.firstVerifiedAt.valueOf()))[0],
		submitSuccess: v,
		hasBlockingError: S?.isBlocking ?? !1,
		error: S?.error,
		onClose: D,
		onBack: () => {
			m(null), C(void 0);
		},
		handleSubmit: () => T(b).catch(C)
	}) : p ? /*#__PURE__*/ (0, u.jsx)(c, {
		submitSuccess: v,
		hasBlockingError: S?.isBlocking ?? !1,
		handleSubmitCode: T,
		selectedMethod: p,
		onClose: D,
		onBack: f.length > 1 ? () => m(null) : void 0
	}) : /*#__PURE__*/ (0, u.jsx)(l, {
		mfaMethods: f,
		onSelect: E,
		handleClose: D
	}) : null;
};
export { f as MfaVerifyFlowScreen, f as default };
