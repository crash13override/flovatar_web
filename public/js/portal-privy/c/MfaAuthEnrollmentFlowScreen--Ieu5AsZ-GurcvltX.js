import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { i as r, l as i, n as a, t as o } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as s } from "./ShieldCheckIcon-DYXjrdQy.js";
import { t as c } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { C as l, _ as u, k as d } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { i as ee, n as f, r as p, t as m } from "./EnrollTotp-Cm4ijLJL-BOk86uqB.js";
import { d as h, f as g, m as _, p as v, s as y, v as b } from "./PinInput-CXvP_1mz-BKqVF8cL.js";
// node_modules/@privy-io/react-auth/dist/esm/MfaAuthEnrollmentFlowScreen--Ieu5AsZ.mjs
var x = n(), S = /* @__PURE__ */ e(t(), 1), C = { component: () => {
	let { user: e, ready: t } = l(), { data: n, onUserCloseViaDialogOrKeybindRef: C } = u(), w = d(), [T, E] = (0, S.useState)(null), [D, O] = (0, S.useState)(null), [k, A] = (0, S.useState)(null), [j, M] = (0, S.useState)(!1), [N, P] = (0, S.useState)(!1), [F, I] = (0, S.useState)(), L = async () => {
		F ? R(F) : e ? await z({ user: e }) : R(Error("Must be logged in to manage MFA")), setTimeout((() => {
			E(null), O(null);
		}), 500);
	};
	if (C.current = L, !n?.mfaEnroll) throw Error("Missing modal data for MFA enrollment screen.");
	let { onFailure: R, onSuccess: z, onBack: B, mfaMethods: V, verify: H, generateTotpSecret: U, enrollTotp: W, unenrollTotp: G, enrollPasskey: K } = n.mfaEnroll, q = e?.mfaMethods.includes("sms"), J = e?.mfaMethods.includes("totp"), Y = e?.mfaMethods.includes("passkey"), X = !!e?.phone, Z = e?.linkedAccounts.filter(((e) => e.type === "passkey")).map(((e) => e.credentialId)) ?? [];
	function Q() {
		E(null), O(null), I(void 0);
	}
	async function $(e = Z) {
		try {
			I(void 0), P(!0);
			let t = await K(e);
			return await z({ user: t });
		} catch (e) {
			I(e);
		} finally {
			P(!1), M(!1);
		}
	}
	if (!t || !e || !w) /*#__PURE__*/ return (0, x.jsxs)(x.Fragment, { children: [
		/*#__PURE__*/ (0, x.jsx)(o, {
			onClose: L,
			backFn: B
		}, "header"),
		/*#__PURE__*/ (0, x.jsx)(v, { children: /*#__PURE__*/ (0, x.jsx)(ee, {}) }),
		/*#__PURE__*/ (0, x.jsx)(_, { children: /*#__PURE__*/ (0, x.jsx)(c, {}) }),
		/*#__PURE__*/ (0, x.jsx)(r, {})
	] });
	if (T === "sms") return null;
	if (T === "totp") /*#__PURE__*/ return (0, x.jsxs)(x.Fragment, { children: [
		/*#__PURE__*/ (0, x.jsx)(o, {
			backFn: Q,
			onClose: L
		}, "header"),
		/*#__PURE__*/ (0, x.jsx)(b, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, x.jsx)(a, {})
		}),
		/*#__PURE__*/ (0, x.jsx)(h, { children: "Remove authenticator app verification?" }),
		/*#__PURE__*/ (0, x.jsxs)(y, { children: [
			"MFA adds an extra layer of security to your ",
			w?.name,
			" account. Make sure you have other methods to secure your account."
		] }),
		/*#__PURE__*/ (0, x.jsx)(g, { children: /*#__PURE__*/ (0, x.jsx)(i, {
			$warn: !0,
			onClick: async function() {
				try {
					I(void 0), P(!0);
					let e = await G();
					return await z({ user: e });
				} catch (e) {
					I(e);
				} finally {
					P(!1), E(null);
				}
			},
			loading: N,
			children: "Remove"
		}) }),
		/*#__PURE__*/ (0, x.jsx)(r, {})
	] });
	if (T === "passkey") {
		let e = n.mfaEnroll.shouldUnlinkOnUnenrollMfa ?? !0;
		/*#__PURE__*/ return (0, x.jsxs)(x.Fragment, { children: [
			/*#__PURE__*/ (0, x.jsx)(o, {
				backFn: Q,
				onClose: L
			}, "header"),
			/*#__PURE__*/ (0, x.jsx)(b, {
				style: { marginBottom: "1.5rem" },
				children: /*#__PURE__*/ (0, x.jsx)(a, {})
			}),
			/*#__PURE__*/ (0, x.jsx)(h, { children: "Are you sure you want to remove this passkey?" }),
			/*#__PURE__*/ (0, x.jsx)(y, { children: e ? "Removing your passkey will remove as both a verification method and a login method." : "Removing your passkey will remove as a verification method." }),
			/*#__PURE__*/ (0, x.jsx)(g, { children: /*#__PURE__*/ (0, x.jsx)(i, {
				$warn: !0,
				onClick: async function() {
					try {
						I(void 0), P(!0);
						let e = await K([]);
						return await z({ user: e });
					} catch (e) {
						I(e);
					} finally {
						P(!1), E(null);
					}
				},
				loading: N,
				children: "Remove"
			}) }),
			/*#__PURE__*/ (0, x.jsx)(r, {})
		] });
	}
	return V.length !== 0 || q || J || Y ? D === "sms" ? null : D === "totp" && k ? /*#__PURE__*/ (0, x.jsx)(f, {
		onClose: L,
		onReset: Q,
		submitEnrollmentWithTotp: (e) => async function(e) {
			try {
				I(void 0), P(!0);
				let t = await W(e);
				return await z({ user: t });
			} catch (e) {
				I(e);
			} finally {
				P(!1), E(null);
			}
		}(e.mfaCode),
		error: F,
		totpInfo: {
			...k,
			appName: w?.name || "Privy"
		}
	}) : D === "passkey" ? /*#__PURE__*/ (0, x.jsx)(m, {
		onReset: Q,
		onClose: L,
		submitEnrollmentWithPasskey: $
	}) : /*#__PURE__*/ (0, x.jsx)(p, {
		showIntro: !0,
		userMfaMethods: e.mfaMethods,
		appMfaMethods: w.mfa.methods,
		userHasAuthSms: X,
		backFn: B,
		handleSelectMethod: async function(e) {
			I(void 0);
			try {
				await H();
			} catch (e) {
				I(e);
				return;
			}
			return e === "totp" ? (O(e), A(null), void U().then((({ totpSecret: e, totpAuthUrl: t }) => {
				A({
					authUrl: t,
					secret: e
				});
			})).catch((() => {
				A(null), Q();
			}))) : e === "passkey" && Z.length === 1 ? await $() : void O(e);
		},
		isTotpLoading: D === "totp" && !k,
		isPasskeyLoading: j,
		error: F,
		onClose: L,
		setRemovingMfaMethod: async function(e) {
			I(void 0);
			try {
				await H();
			} catch (e) {
				I(e);
				return;
			}
			E(e);
		}
	}) : /*#__PURE__*/ (0, x.jsxs)(x.Fragment, { children: [
		/*#__PURE__*/ (0, x.jsx)(o, {
			onClose: L,
			backFn: B
		}, "header"),
		/*#__PURE__*/ (0, x.jsx)(b, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, x.jsx)(s, {})
		}),
		/*#__PURE__*/ (0, x.jsx)(h, { children: "Add more security" }),
		/*#__PURE__*/ (0, x.jsxs)(y, { children: [w?.name, " does not have any verification methods enabled."] }),
		/*#__PURE__*/ (0, x.jsx)(g, { children: /*#__PURE__*/ (0, x.jsx)(i, {
			onClick: L,
			children: "Close"
		}) }),
		/*#__PURE__*/ (0, x.jsx)(r, {})
	] });
} };
export { C as MfaAuthEnrollmentFlowScreen, C as default };
