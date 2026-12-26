import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { l as r, r as i, t as a } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { n as o } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { C as s, P as c, _ as l, st as u, tt as d } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { G as f, K as p, R as m, S as h, a as g, p as _, q as v } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { i as y, n as b, s as x } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { l as S } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { a as C } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { g as w, n as T } from "./index-Dds9DavK-QXoOBD8r.js";
import { n as E, r as D, t as O } from "./styles-BsotlekN-Dznz1yvp.js";
// node_modules/@privy-io/react-auth/dist/esm/RecoveryOAuthStatusScreen-C9OVIM-F.mjs
var k = n(), A = /* @__PURE__ */ e(t(), 1);
async function j({ url: e, popup: t, provider: n }) {
	return t.location = e, new Promise(((e, n) => {
		function r() {
			t?.close(), window.removeEventListener("message", i);
		}
		function i(t) {
			t.data && (t.data.type === "PRIVY_OAUTH_RESPONSE" && t.data.stateCode && t.data.authorizationCode && (e(t.data), r()), t.origin === "https://cdn.apple-cloudkit.com" && t.data.ckSession && (e({
				type: "PRIVY_OAUTH_RESPONSE",
				ckWebAuthToken: t.data.ckSession
			}), r()), t.data.type === "PRIVY_OAUTH_ERROR" && (n(t.data.error), r()));
		}
		window.addEventListener("message", i);
	}));
}
async function M({ api: e, provider: t, stateCode: n, codeVerifier: r, authorizationCode: i }) {
	if (!i || !n) throw new y("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling authenicate.");
	if (i === "undefined") throw new y("User denied confirmation during OAuth flow");
	try {
		return (await e.post(v, {
			authorization_code: i,
			state_code: n,
			code_verifier: r,
			provider: t
		})).access_token;
	} catch (e) {
		let t = b(e);
		throw t.privyErrorCode ? new y(t.message || "Invalid code during OAuth flow.", void 0, t.privyErrorCode) : t.message === "User denied confirmation during OAuth flow" ? new y("Invalid code during oauth flow.", void 0, x.OAUTH_USER_DENIED) : new y("Invalid code during OAuth flow.", void 0, x.UNKNOWN_AUTH_ERROR);
	}
}
async function N({ api: e, provider: t }) {
	let n = g(), r = m(), i = await _(n);
	try {
		return t === "icloud" ? { url: (await e.post(p, { client_type: "web" })).url } : {
			url: (await e.post(f, {
				redirect_to: window.location.href,
				code_challenge: i,
				state_code: r
			})).url,
			codeVerifier: n,
			stateCode: r,
			provider: t
		};
	} catch (e) {
		throw b(e);
	}
}
var P = {
	"google-drive": {
		name: "Google Drive",
		component: E
	},
	icloud: {
		name: "iCloud",
		component: O
	}
}, F = { component: () => {
	let { logout: e } = s(), { navigate: t, setModalData: n, data: f } = l(), { closePrivyModal: p, createAnalyticsEvent: m } = u(), { execute: g } = (() => {
		let { client: e, walletProxy: t, refreshSessionAndUser: n } = u(), { data: r } = l(), { user: i } = s(), a = C(), { create: o } = T();
		return { execute: async ({ provider: s, action: c, popup: l, shouldCreateEth: u, shouldCreateSol: f }) => {
			let p, m;
			if (!e) throw new y("Missing client");
			function h(t) {
				if (!t && e) throw e.createAnalyticsEvent({
					eventName: "recovery_oauth_error",
					payload: {
						error: "Unable to open recovery OAuth popup",
						provider: s
					}
				}), new y("Recovery OAuth failed");
			}
			switch (s) {
				case "google-drive": {
					let t, n, { url: r, codeVerifier: i, stateCode: a } = await N({
						api: e.api,
						provider: s
					});
					h(r);
					try {
						let i = await j({
							url: r,
							popup: l,
							provider: s
						});
						if (t = i.stateCode, n = i.authorizationCode, t !== a) throw e.createAnalyticsEvent({
							eventName: "possible_phishing_attempt",
							payload: {
								provider: s,
								storedStateCode: a ?? "",
								returnedStateCode: t ?? ""
							}
						}), new y("Unexpected auth flow. This may be a phishing attempt.", void 0, x.OAUTH_UNEXPECTED);
					} catch (t) {
						throw e.createAnalyticsEvent({
							eventName: "recovery_oauth_error",
							payload: {
								error: t.toString(),
								provider: s
							}
						}), new y("Recovery OAuth failed");
					}
					[p, m] = await Promise.all([e.getAccessToken(), M({
						api: e.api,
						provider: s,
						codeVerifier: i,
						stateCode: t,
						authorizationCode: n
					})]);
					break;
				}
				case "icloud": {
					let { url: t } = await N({
						api: e.api,
						provider: s
					});
					h(t);
					let { ckWebAuthToken: n } = await j({
						url: t,
						popup: l,
						provider: s
					});
					m = n, p = await e.getAccessToken();
				}
			}
			if (!t) throw new y("Cannot connect to wallet proxy");
			if (!p) throw new y("Unable to authorize user");
			switch (c) {
				case "recover": {
					let n = r?.recoverWallet?.entropyId, i = r?.recoverWallet?.entropyIdVerifier;
					if (!n || !i) throw new y("Recovery OAuth failed");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_recovery_started",
						payload: {
							walletAddress: n,
							recoveryMethod: s
						}
					}), await t.recover({
						accessToken: p,
						entropyId: n,
						entropyIdVerifier: i,
						recoveryAccessToken: m
					}), e.createAnalyticsEvent({
						eventName: "embedded_wallet_recovery_completed",
						payload: {
							walletAddress: n,
							recoveryMethod: s
						}
					});
					break;
				}
				case "create-wallet": {
					let t;
					if (e.createAnalyticsEvent({ eventName: "embedded_wallet_creation_started" }), u && f) t = await o({
						recoveryMethod: s,
						recoveryAccessToken: m,
						chainType: "ethereum",
						walletIndex: 0,
						latestUser: i
					}), t = await o({
						chainType: "solana",
						walletIndex: 0,
						latestUser: t.user
					});
					else if (f) t = await o({
						recoveryMethod: s,
						recoveryAccessToken: m,
						chainType: "solana",
						walletIndex: 0,
						latestUser: i
					});
					else {
						if (!u) throw Error("Invalid args to create wallet");
						t = await o({
							recoveryMethod: s,
							recoveryAccessToken: m,
							chainType: "ethereum",
							walletIndex: 0,
							latestUser: i
						});
					}
					if (!t) throw a("createWallet", "onError", x.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to create wallet");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_creation_completed",
						payload: { walletAddress: t.account.address }
					}), a("createWallet", "onSuccess", { wallet: t.account });
					break;
				}
				case "set-recovery": {
					let r = d(i);
					if (!r) throw a("setWalletRecovery", "onError", x.EMBEDDED_WALLET_NOT_FOUND), Error("Embedded wallet not found");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_set_recovery_started",
						payload: {
							walletAddress: r.address,
							existingRecoveryMethod: r.recoveryMethod,
							targetRecoveryMethod: s
						}
					});
					let { entropyId: o, entropyIdVerifier: c } = S(i);
					await t.setRecovery({
						accessToken: p,
						entropyId: o,
						entropyIdVerifier: c,
						recoveryMethod: s,
						recoveryAccessToken: m
					});
					let l = d(await n());
					if (!l) throw a("createWallet", "onError", x.UNKNOWN_EMBEDDED_WALLET_ERROR), Error("Failed to set recovery on wallet");
					e.createAnalyticsEvent({
						eventName: "embedded_wallet_set_recovery_completed",
						payload: {
							walletAddress: r.address,
							existingRecoveryMethod: r.recoveryMethod,
							targetRecoveryMethod: s
						}
					}), a("setWalletRecovery", "onSuccess", {
						method: s,
						wallet: l
					});
					break;
				}
				default: throw new y("Unsupported recovery action");
			}
		} };
	})(), [_, v] = (0, A.useState)(!1), { provider: b, action: E, isInAccountCreateFlow: O, shouldCreateEth: F, shouldCreateSol: I } = f?.recoveryOAuthStatus ?? {}, [L, R] = (0, A.useState)(void 0), [z, B] = (0, A.useState)(E === "create-wallet");
	if (b === "user-passcode") throw Error("RecoveryOAuthScreen should never be called with a wallet that specifies recoveryMethod: `user-passcode`");
	let V = P[b].name, H = P[b].component, U = f?.recoverWallet?.onCompleteNavigateTo, W = new h((async (e = "create-wallet") => (B(!0), new Promise(((t, n) => {
		setTimeout((async () => {
			try {
				let n = window.open();
				await g({
					provider: b,
					action: e,
					popup: n,
					shouldCreateEth: F,
					shouldCreateSol: I
				}), v(!0), t();
			} catch {
				R({
					message: `${e === "recover" ? "Recovery" : "Back up"} with ${V} unsuccessful`,
					detail: E === "recover" ? `Please verify that you are selecting the ${V} account associated with your backup.` : "",
					retryable: !0
				}), n();
			}
		}), 0);
	})))));
	(0, A.useEffect)((() => {
		E !== "recover" && W.execute(O ? "create-wallet" : "set-recovery");
	}), []), (0, A.useEffect)((() => {
		if (!_) return;
		let r = setTimeout((() => {
			O ? (n({ createWallet: {
				onSuccess: () => {},
				onFailure: (t) => {
					m({
						eventName: "embedded_wallet_creation_failure_logout",
						payload: {
							error: t,
							screen: "RecoveryOAuthScreen"
						}
					}), e();
				},
				callAuthOnSuccessOnClose: !0,
				shouldCreateEth: !1,
				shouldCreateSol: !1
			} }), t("EmbeddedWalletCreatedScreen")) : p({ shouldCallAuthOnSuccess: !1 });
		}), c);
		return () => clearTimeout(r);
	}), [_]);
	let G = (0, A.useCallback)((async () => {
		await W.execute("recover"), U ? t(U) : v(!0);
	}), []), K = b === "google-drive" ? "Google Drive" : "Apple iCloud", q = _ && `Successfully ${E === "recover" ? "recovered" : "backed up"} with ${K}.` || L && L.message || `${E === "recover" ? "Recovering" : "Backing up"} with ${K}...`, J = L ? L.detail : "";
	/*#__PURE__*/ return (0, k.jsxs)(k.Fragment, { children: [
		/*#__PURE__*/ (0, k.jsx)(a, {}),
		z ? /*#__PURE__*/ (0, k.jsx)(k.Fragment, { children: /*#__PURE__*/ (0, k.jsxs)(D, { children: [/*#__PURE__*/ (0, k.jsx)(o, {
			title: q,
			icon: /*#__PURE__*/ (0, k.jsx)(H, { style: {
				width: "38px",
				height: "38px"
			} }),
			description: J
		}), L && L?.retryable ? /*#__PURE__*/ (0, k.jsx)(r, {
			onClick: () => {
				w(), R(void 0), E === "create-wallet" ? W.execute("create-wallet") : G();
			},
			disabled: !_ && !L?.retryable,
			children: "Try again"
		}) : null] }) }) : /*#__PURE__*/ (0, k.jsxs)(D, { children: [/*#__PURE__*/ (0, k.jsx)(o, {
			title: "Confirm it's really you",
			icon: /*#__PURE__*/ (0, k.jsx)(H, { style: {
				height: 42,
				width: 48
			} }),
			description: `To confirm your identity, please log in to ${K} where your account is backed up.`
		}), /*#__PURE__*/ (0, k.jsxs)(r, {
			onClick: G,
			children: ["Confirm with ", K]
		})] }),
		/*#__PURE__*/ (0, k.jsx)(i, {})
	] });
} };
export { F as RecoveryOAuthScreen, F as default };
