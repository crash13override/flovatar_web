import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { C as r, P as i, _ as a, k as o, q as s, st as c } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { a as l, c as u, d, i as f, l as p, n as m, o as h, r as g, s as _, t as v, u as y } from "./twitch-5IOe4sIQ-2aUiIusT.js";
import { t as b } from "./GlobeAltIcon-t8d7svPW.js";
import { t as x } from "./telegram-B-JqnkqZ-CLVbfMYb.js";
import { s as S, t as C } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as w } from "./shouldProceedtoEmbeddedWalletCreationFlow-CoX4qRaK-CEzef-Vj.js";
import { t as T } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { t as E } from "./capitalizeFirstLetter-DmLYqXsO-0tbVmz-m.js";
import { g as D } from "./index-Dds9DavK-QXoOBD8r.js";
// node_modules/@privy-io/react-auth/dist/esm/OAuthStatusScreen-CDLvBr1q.mjs
var O = n(), k = /* @__PURE__ */ e(t(), 1), A = ({ style: e }) => /*#__PURE__*/ (0, O.jsx)(b, { style: {
	color: "var(--privy-color-error)",
	...e
} }), j = {
	google: {
		name: "Google",
		component: y
	},
	discord: {
		name: "Discord",
		component: f
	},
	github: {
		name: "Github",
		component: _
	},
	linkedin: {
		name: "LinkedIn",
		component: u
	},
	twitter: {
		name: "Twitter",
		component: g
	},
	spotify: {
		name: "Spotify",
		component: d
	},
	instagram: {
		name: "Instagram",
		component: l
	},
	tiktok: {
		name: "Tiktok",
		component: p
	},
	line: {
		name: "LINE",
		component: m
	},
	twitch: {
		name: "Twitch",
		component: v
	},
	apple: {
		name: "Apple",
		component: h
	},
	telegram: {
		name: "Telegram",
		component: x
	}
}, M = ({ iconUrl: e, ...t }) => k.createElement("svg", {
	width: "33",
	height: "32",
	viewBox: "0 0 33 32",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...t
}, k.createElement("foreignObject", {
	x: "2",
	y: "2",
	width: "29",
	height: "28"
}, k.createElement("img", {
	src: e,
	width: "29",
	height: "28",
	style: {
		display: "block",
		objectFit: "contain",
		borderRadius: "4px"
	},
	alt: "Provider icon"
}))), N = (e, t) => {
	if (e in j) return j[e];
	if (s(e) && t) {
		let n = t.find(((t) => t.provider === e));
		if (n) return {
			name: n.provider_display_name,
			component: (e) => k.createElement(M, {
				...e,
				iconUrl: n.provider_icon_url
			})
		};
	}
	return {
		name: "Unknown",
		component: A
	};
};
function P(e, t, n) {
	let r = {
		detail: "",
		retryable: !1
	}, i = E(t);
	return e?.privyErrorCode === S.LINKED_TO_ANOTHER_USER && (r.detail = "This account has already been linked to another user."), e?.privyErrorCode === S.INVALID_CREDENTIALS && (r.retryable = !0, r.detail = "Something went wrong. Try again."), e.privyErrorCode === S.OAUTH_USER_DENIED && (r.detail = `Retry and check ${i} to finish connecting your account.`, r.retryable = !0), e?.privyErrorCode === S.TOO_MANY_REQUESTS && (r.detail = "Too many requests. Please wait before trying again."), e?.privyErrorCode === S.TOO_MANY_REQUESTS && e.message.includes("provider rate limit") && (r.detail = `Request limit reached for ${N(t, n).name}. Please wait a moment and try again.`), e?.privyErrorCode === S.OAUTH_ACCOUNT_SUSPENDED && (r.detail = `Your ${N(t, n).name} account is suspended. Please try another login method.`), e?.privyErrorCode === S.CANNOT_LINK_MORE_OF_TYPE && (r.detail = "You cannot authorize more than one account for this user."), e?.privyErrorCode === S.OAUTH_UNEXPECTED && t.startsWith("privy:") && (r.detail = "Something went wrong. Please try again."), r;
}
var F = ({ providerName: e, ProviderLogo: t, success: n, errorMessage: r, onRetry: i }) => {
	let a = n ? `Successfully connected with ${e}` : r ? r.message : `Verifying connection to ${e}`;
	/*#__PURE__*/ return (0, O.jsx)(T, {
		title: a,
		subtitle: n ? "You're good to go!" : r ? r.detail : "Just a few moments more",
		icon: t,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: n,
			fail: !!r
		},
		secondaryCta: r?.retryable && i ? {
			label: "Retry",
			onClick: i
		} : void 0,
		watermark: !0
	});
}, I = {
	component: () => {
		let { authenticated: e, logout: t, ready: n, user: s } = r(), { setModalData: l, navigate: u, resetNavigation: d } = a(), f = o(), { getAuthMeta: p, initLoginWithOAuth: m, loginWithOAuth: h, updateWallets: g, setReadyToTrue: _, closePrivyModal: v, createAnalyticsEvent: y } = c(), [b, x] = (0, k.useState)(!1), [T, E] = (0, k.useState)(void 0), A = p()?.provider || "google", { name: j, component: M } = N(A, f.customOAuthProviders);
		return (0, k.useEffect)((() => {
			h(A).then((() => {
				x(!0), _(!0);
			})).catch(((e) => {
				if (_(!1), e?.privyErrorCode === S.ALLOWLIST_REJECTED) return E(void 0), d(), void u("AllowlistRejectionScreen");
				if (e?.privyErrorCode === S.USER_LIMIT_REACHED) return console.error(new C(e).toString()), E(void 0), d(), void u("UserLimitReachedScreen");
				if (e?.privyErrorCode === S.USER_DOES_NOT_EXIST) return E(void 0), d(), void u("AccountNotFoundScreen");
				if (e?.privyErrorCode === S.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce) return E(void 0), d(), l({ accountTransfer: {
					nonce: e.data?.data?.nonce,
					account: e.data?.data?.subject,
					displayName: e.data?.data?.account?.displayName,
					linkMethod: p()?.provider,
					embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress,
					oAuthUserInfo: e.data?.data?.otherUser?.oAuthUserInfo
				} }), void u("LinkConflictScreen");
				let { retryable: t, detail: n } = P(e, A, f.customOAuthProviders);
				E({
					retryable: t,
					detail: n,
					message: "Authentication failed"
				});
			})).finally((() => {
				D();
			}));
		}), [j, A]), (0, k.useEffect)((() => {
			if (n && e && b && s) {
				if (f?.legal.requireUsersAcceptTerms && !s.hasAcceptedTerms) {
					let e = setTimeout((() => {
						u("AffirmativeConsentScreen");
					}), i);
					return () => clearTimeout(e);
				}
				if (w(s, f.embeddedWallets)) {
					let e = setTimeout((() => {
						l({ createWallet: {
							onSuccess: () => {},
							onFailure: (e) => {
								console.error(e), y({
									eventName: "embedded_wallet_creation_failure_logout",
									payload: {
										error: e,
										provider: A,
										screen: "OAuthStatusScreen"
									}
								}), t();
							},
							callAuthOnSuccessOnClose: !0
						} }), u("EmbeddedWalletOnAccountCreateScreen");
					}), i);
					return () => clearTimeout(e);
				}
				{
					let e = setTimeout((() => v({
						shouldCallAuthOnSuccess: !0,
						isSuccess: !0
					})), i);
					return g(), () => clearTimeout(e);
				}
			}
		}), [
			n,
			e,
			b,
			s
		]), /*#__PURE__*/ (0, O.jsx)(F, {
			providerName: j,
			ProviderLogo: M,
			success: b,
			errorMessage: T,
			onRetry: T?.retryable ? () => {
				D(), m(A), E(void 0);
			} : void 0
		});
	},
	isShownBeforeReady: !0
};
export { I as OAuthStatusScreen, I as default, F as OAuthStatusScreenView };
