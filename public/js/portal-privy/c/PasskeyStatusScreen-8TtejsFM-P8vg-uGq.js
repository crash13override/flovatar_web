import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./fingerprint-pattern-DmOy5n-y.js";
import { s as i } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { C as a, P as o, _ as s, k as c, st as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { f as u, s as d } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as f } from "./shouldProceedtoEmbeddedWalletCreationFlow-CoX4qRaK-CEzef-Vj.js";
import { t as p } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/PasskeyStatusScreen-8TtejsFM.mjs
var m = n(), h = /* @__PURE__ */ e(t(), 1), g = ({ status: e, passkeySignupFlow: t = !1, error: n, onRetry: i }) => /*#__PURE__*/ (0, m.jsx)(p, {
	title: (() => {
		switch (e) {
			case "loading": return "Waiting for passkey";
			case "success": return "Success";
			case "error": return "Something went wrong";
		}
	})(),
	subtitle: /*#__PURE__*/ (0, m.jsx)(v, { children: (() => {
		switch (e) {
			case "loading": return t ? "Please follow prompts to register your passkey." : "Please follow prompts to verify your passkey.\nYou will have to sign up with another method first to register a passkey for your account.";
			case "success": return "You've successfully logged in with your passkey.";
			case "error":
				if (n instanceof u) {
					if (n.privyErrorCode === d.CANNOT_LINK_MORE_OF_TYPE) return "Cannot link more passkeys to account.";
					if (n.privyErrorCode === d.PASSKEY_NOT_ALLOWED) return "Passkey request timed out or rejected by user.\nYou will have to sign up with another method first to register a passkey for your account.";
				}
				return "An unknown error occurred.\nYou will have to sign up with another method first to register a passkey for your account.";
		}
	})() }),
	icon: r,
	iconVariant: "loading",
	iconLoadingStatus: {
		success: e === "success",
		fail: e === "error"
	},
	primaryCta: e === "error" && i ? {
		label: "Retry",
		onClick: i
	} : e === "success" ? {
		label: "Continue",
		disabled: !0
	} : void 0,
	watermark: !0
}), _ = { component: () => {
	let { data: e, setModalData: t, navigate: n } = s(), r = c(), { loginWithPasskey: i, signupWithPasskey: u, closePrivyModal: p, createAnalyticsEvent: _ } = l(), { user: v, logout: y, ready: b, authenticated: x } = a(), { passkeySignupFlow: S } = e?.passkeyAuthModalData ?? {}, C = o - 500, [w, T] = (0, h.useState)("loading"), [E, D] = (0, h.useState)(null), O = (0, h.useRef)([]), k = (e) => {
		O.current = [e, ...O.current];
	};
	(0, h.useEffect)((() => () => {
		O.current.forEach(((e) => clearTimeout(e))), O.current = [];
	}), []);
	let A = async () => {
		T("loading");
		try {
			S ? await u() : await i(), T("success");
		} catch (e) {
			if (e?.privyErrorCode === d.USER_DOES_NOT_EXIST) return void n("AccountNotFoundScreen");
			if (e?.privyErrorCode === d.ALLOWLIST_REJECTED) return void n("AllowlistRejectionScreen");
			if (e?.privyErrorCode === d.USER_LIMIT_REACHED) return void n("UserLimitReachedScreen");
			D(e), T("error");
		}
	};
	return (0, h.useEffect)((() => {
		if (b && x && w === "success" && v) {
			if (r?.legal.requireUsersAcceptTerms && !v.hasAcceptedTerms) return void k(setTimeout((() => {
				n("AffirmativeConsentScreen");
			}), C));
			if (!f(v, r?.embeddedWallets)) return void k(setTimeout((() => {
				p({
					shouldCallAuthOnSuccess: !0,
					isSuccess: !0
				});
			}), o));
			k(setTimeout((() => {
				t({ createWallet: {
					onSuccess: () => {},
					onFailure: (e) => {
						console.error(e), _({
							eventName: "embedded_wallet_creation_failure_logout",
							payload: {
								error: e,
								screen: "PasskeyStatusScreen"
							}
						}), y();
					},
					callAuthOnSuccessOnClose: !0
				} }), n("EmbeddedWalletOnAccountCreateScreen");
			}), C));
		}
	}), [
		b,
		x,
		v,
		w
	]), (0, h.useEffect)((() => {
		A();
	}), []), /*#__PURE__*/ (0, m.jsx)(g, {
		status: w,
		passkeySignupFlow: S,
		error: E,
		onRetry: A
	});
} }, v = i.span`
  white-space: pre-wrap;
`;
export { _ as PasskeyStatusScreen, _ as default, g as PasskeyStatusScreenView };
