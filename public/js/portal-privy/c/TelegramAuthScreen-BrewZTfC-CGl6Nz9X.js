import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { O as r, b as i, s as a } from "./index-Dds9DavK-QXoOBD8r.js";
import { C as o, P as s, _ as c, k as l, st as u } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { s as d, t as f } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as p } from "./shouldProceedtoEmbeddedWalletCreationFlow-CoX4qRaK-CEzef-Vj.js";
import { t as m } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { t as h } from "./telegram-B-JqnkqZ-CLVbfMYb.js";
// node_modules/@privy-io/react-auth/dist/esm/TelegramAuthScreen-BrewZTfC.mjs
var g = n(), _ = /* @__PURE__ */ e(t(), 1), v = ({ success: e, errorMessage: t, onRetry: n }) => {
	let r = e ? "Successfully connected with Telegram" : t ? t.message : "Verifying connection to Telegram";
	/*#__PURE__*/ return (0, g.jsx)(m, {
		title: r,
		subtitle: e ? "You're good to go!" : t ? t.detail : "Just a few moments more",
		icon: h,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: e,
			fail: !!t
		},
		secondaryCta: t?.retryable && n ? {
			label: "Retry",
			onClick: n
		} : void 0,
		watermark: !0
	});
}, y = {
	component: () => {
		let { authenticated: e, logout: t, ready: n, user: m } = o(), { setModalData: h, navigate: y, resetNavigation: b, data: x } = c(), S = l(), { initLoginWithTelegram: C, loginWithTelegram: w, updateWallets: T, setReadyToTrue: E, closePrivyModal: D, createAnalyticsEvent: O, getAuthMeta: k } = u(), [A, j] = (0, _.useState)(!1), [M, N] = (0, _.useState)(void 0), P = i();
		async function F() {
			try {
				let t = await async function() {
					let t;
					if (!e) {
						if (P.enabled && P.status === "error") throw new a(P.error, null, d.CAPTCHA_FAILURE);
						return P.enabled && P.status !== "success" && (P.execute(), t = await P.waitForResult()), t;
					}
				}();
				await w({ captchaToken: t }), j(!0), E(!0);
			} catch (e) {
				if (e?.privyErrorCode === d.ALLOWLIST_REJECTED) return N(void 0), b(), void y("AllowlistRejectionScreen");
				if (e?.privyErrorCode === d.USER_LIMIT_REACHED) return console.error(new f(e).toString()), N(void 0), b(), void y("UserLimitReachedScreen");
				if (e?.privyErrorCode === d.USER_DOES_NOT_EXIST) return N(void 0), b(), void y("AccountNotFoundScreen");
				if (e?.privyErrorCode === d.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return N(void 0), b(), h({ accountTransfer: {
					nonce: e.data?.data?.nonce,
					account: e.data?.data?.subject,
					telegramAuthResult: k()?.telegramAuthResult,
					telegramWebAppData: k()?.telegramWebAppData,
					displayName: e.data?.data?.account?.displayName,
					linkMethod: "telegram",
					embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress
				} }), void y("LinkConflictScreen");
				let { retryable: t, detail: n } = r(e);
				N({
					retryable: t,
					detail: n,
					message: "Authentication failed"
				});
			}
		}
		/*#__PURE__*/ return (0, _.useEffect)((() => {
			F();
		}), []), (0, _.useEffect)((() => {
			if (!(n && e && A && m)) return;
			if (S?.legal.requireUsersAcceptTerms && !m.hasAcceptedTerms) {
				let e = setTimeout((() => {
					y("AffirmativeConsentScreen");
				}), s);
				return () => clearTimeout(e);
			}
			if (p(m, S.embeddedWallets)) {
				let e = setTimeout((() => {
					h({ createWallet: {
						onSuccess: () => {},
						onFailure: (e) => {
							console.error(e), O({
								eventName: "embedded_wallet_creation_failure_logout",
								payload: {
									error: e,
									provider: "telegram",
									screen: "TelegramAuthScreen"
								}
							}), t();
						},
						callAuthOnSuccessOnClose: !0
					} }), y("EmbeddedWalletOnAccountCreateScreen");
				}), s);
				return () => clearTimeout(e);
			}
			T();
			let r = setTimeout((() => D({
				shouldCallAuthOnSuccess: !0,
				isSuccess: !0
			})), s);
			return () => clearTimeout(r);
		}), [
			n,
			e,
			A,
			m
		]), (0, g.jsx)(v, {
			success: A,
			errorMessage: M,
			onRetry: M?.retryable ? async () => {
				try {
					N(void 0), x?.telegramAuthModalData?.seamlessAuth || await C(void 0, x?.login?.disableSignup), await F();
				} catch (e) {
					let { retryable: t, detail: n } = r(e);
					N({
						retryable: t,
						detail: n,
						message: "Authentication failed"
					});
				}
			} : void 0
		});
	},
	isCaptchaRequired: !0,
	isShownBeforeReady: !0
};
export { y as TelegramAuthScreen, y as default, v as TelegramAuthScreenView };
