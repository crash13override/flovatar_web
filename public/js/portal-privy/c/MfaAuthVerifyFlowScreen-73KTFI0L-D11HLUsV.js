import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { C as r, _ as i, k as a } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { i as o, n as s, r as c, t as l } from "./to-ui-error-CKUhMb_w-DMIvL-Ao.js";
// node_modules/@privy-io/react-auth/dist/esm/MfaAuthVerifyFlowScreen-73KTFI0L.mjs
var u = n(), d = /* @__PURE__ */ e(t(), 1), f = { component: () => {
	let { user: e } = r(), t = a(), n = (0, d.useMemo)((() => e?.mfaMethods.filter(((e) => e !== "passkey" || !t.globalDisablePasskeys)) ?? []), [e?.mfaMethods, t.globalDisablePasskeys]), { data: f } = i(), [p, m] = (0, d.useState)(n[0]), [h, g] = (0, d.useState)(!1), [_, v] = (0, d.useState)(), [y, b] = (0, d.useState)();
	if ((0, d.useEffect)((() => {
		m(n[0]);
	}), [n]), !f?.mfaVerify) throw Error("Missing modal data for MFA verification screen.");
	let { onFailure: x, onSuccess: S, generateOptions: C, verifyTotpCode: w, verifyPasskey: T, verifySmsCode: E, sendSmsCode: D } = f.mfaVerify, O = async (e) => {
		if (e !== "passkey") try {
			m(e), e === "sms" && (m(e), await D()), e === "totp" && m(e);
		} catch (e) {
			console.error(e);
		}
		else try {
			m(e);
			let t = await C();
			if (!t) throw Error("something went wrong");
			v(t), await T(t), g(!0), b(void 0), S();
		} catch (e) {
			b(o(e));
		}
	}, k = async (e) => {
		b(void 0);
		try {
			if (!e || !p) return;
			if (p === "passkey") {
				if (!_) throw Error("Missing passkey challenge");
				await T(_);
			} else p === "sms" ? await E(e) : p === "totp" && await w(e);
			b(void 0), g(!0), S();
		} catch (e) {
			throw o(e).error;
		}
	}, A = () => {
		y || !h ? x(y?.error ?? Error("Canceled MFA verification.")) : S();
	}, j = (0, d.useRef)(!1);
	return (0, d.useEffect)((() => {
		!j.current && p && (j.current = !0, O(p).finally((() => {
			j.current = !1;
		})));
	}), [open]), e ? p === "passkey" ? /*#__PURE__*/ (0, u.jsx)(s, {
		account: e.linkedAccounts.filter(((e) => e.type === "passkey" && e.enrolledInMfa)).sort(((e, t) => t.firstVerifiedAt.valueOf() - e.firstVerifiedAt.valueOf()))[0],
		submitSuccess: h,
		hasBlockingError: y?.isBlocking ?? !1,
		error: y?.error,
		onClose: A,
		onBack: () => {
			m(void 0), b(void 0);
		},
		handleSubmit: () => k(_).catch(b)
	}) : p === "sms" || p === "totp" ? /*#__PURE__*/ (0, u.jsx)(c, {
		selectedMethod: p,
		submitSuccess: h,
		hasBlockingError: y?.isBlocking ?? !1,
		handleSubmitCode: k,
		onClose: A,
		onBack: n.length > 1 ? () => m(void 0) : void 0
	}) : /*#__PURE__*/ (0, u.jsx)(l, {
		mfaMethods: n,
		onSelect: O,
		handleClose: A
	}) : null;
} };
export { f as MfaAuthVerifyFlowScreen, f as default };
