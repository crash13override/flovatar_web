import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { C as r, _ as i, k as a, st as o, tt as s } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { a as c, p as l } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { l as u } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { n as d, t as f } from "./SetWalletPasswordForm-COPx0PKl-Dr9GRrCI.js";
// node_modules/@privy-io/react-auth/dist/esm/EmbeddedWalletPasswordUpdateScreen-DuV68pMQ.mjs
var p = n(), m = /* @__PURE__ */ e(t(), 1), h = { component: () => {
	let [e, t] = (0, m.useState)(null), [n, h] = (0, m.useState)(!1), [g, _] = (0, m.useState)(null), [v, y] = (0, m.useState)(""), { authenticated: b, user: x } = r(), { client: S, walletProxy: C, refreshSessionAndUser: w, closePrivyModal: T, createAnalyticsEvent: E } = o(), { navigate: D, data: O, onUserCloseViaDialogOrKeybindRef: k } = i(), A = a(), { onSuccess: j, onFailure: M } = O.setWalletPassword, N = s(x), P = e?.recoveryMethod === "user-passcode", F = N?.recoveryMethod === "user-passcode";
	(0, m.useEffect)((() => {
		b || (D("LandingScreen"), M(new c("User must be authenticated before setting a password on a Privy wallet")));
	}), [b]);
	let I = () => g ? (M(g), void T({ shouldCallAuthOnSuccess: !1 })) : P ? (j(e), void T({ shouldCallAuthOnSuccess: !1 })) : (M(new l("Exited before password was added to wallet")), void T({ shouldCallAuthOnSuccess: !1 }));
	/*#__PURE__*/ return k.current = I, (0, p.jsx)(d, {
		appName: A?.name || "privy",
		config: {
			initiatedBy: "user",
			onCancel: I
		},
		error: g ? "An error has occurred, please try again." : void 0,
		buttonLoading: n,
		buttonHideAnimations: !1,
		password: v,
		isResettingPassword: F,
		onPasswordGenerate: () => y(f()),
		onPasswordChange: y,
		onSubmit: async () => {
			P ? (j(e), T({ shouldCallAuthOnSuccess: !1 })) : (h(!0), _(null), await (async () => {
				let e = await S.getAccessToken();
				if (e && x && N?.address && v && C) try {
					E({
						eventName: "embedded_wallet_set_recovery_started",
						payload: {
							walletAddress: N.address,
							existingRecoveryMethod: N.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: F
						}
					});
					let { entropyId: n, entropyIdVerifier: r } = u(x);
					if (!(await C.setRecovery({
						accessToken: e,
						entropyId: n,
						entropyIdVerifier: r,
						recoveryPassword: v,
						recoveryMethod: "user-passcode"
					})).entropyId) return _(new l("Error setting password on privy wallet")), void E({
						eventName: "embedded_wallet_set_recovery_failed",
						payload: {
							walletAddress: N.address,
							existingRecoveryMethod: N.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: F,
							reason: "error setting password"
						}
					});
					let i = await w(), a = s(i);
					if (!a) return _(new l("Error setting password on privy wallet")), void E({
						eventName: "embedded_wallet_set_recovery_failed",
						payload: {
							walletAddress: N.address,
							existingRecoveryMethod: N.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: F,
							reason: "wallet disconnected"
						}
					});
					t(a), E({
						eventName: "embedded_wallet_set_recovery_completed",
						payload: {
							walletAddress: N.address,
							existingRecoveryMethod: N.recoveryMethod,
							targetRecoveryMethod: "user-passcode",
							isResettingPassword: F
						}
					});
				} catch (e) {
					console.warn(e), _(e instanceof Error ? e : Error("Error setting password on privy wallet")), E({
						eventName: "embedded_wallet_set_password_failed",
						payload: {
							walletAddress: N.address,
							reason: e
						}
					});
				}
			})(), h(!1));
		},
		onClose: I
	});
} };
export { h as EmbeddedWalletPasswordUpdateScreen, h as default };
