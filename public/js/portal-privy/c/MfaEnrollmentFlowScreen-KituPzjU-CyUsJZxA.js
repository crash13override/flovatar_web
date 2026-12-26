import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { i as r, l as i, n as a, o, t as s } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as c } from "./ShieldCheckIcon-DYXjrdQy.js";
import { t as l } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { C as u, _ as d, k as f, st as p } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { h as m } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { a as h, c as g, k as _, p as v, r as y } from "./index-Dds9DavK-QXoOBD8r.js";
import { i as b, n as x, r as S, t as C } from "./EnrollTotp-Cm4ijLJL-BOk86uqB.js";
import { t as w } from "./CheckCircleIcon-CWgfh47C.js";
import { t as T } from "./PhoneIcon-DYpikT1f.js";
import { q as E } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { t as D } from "./ConnectPhoneForm-DNo3THGd-DBvErygm.js";
import { d as O, f as k, h as A, m as j, o as M, p as ee, r as N, s as P, t as F, v as I, y as L } from "./PinInput-CXvP_1mz-BKqVF8cL.js";
import { n as R } from "./ErrorScreen-BTsjwQfD-5NZNnjQY.js";
// node_modules/@heroicons/react/24/solid/esm/CheckBadgeIcon.js
var z = n(), B = /* @__PURE__ */ e(t());
function V({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ B.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ B.createElement("title", { id: t }, e) : null, /*#__PURE__*/ B.createElement("path", {
		fillRule: "evenodd",
		d: "M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
		clipRule: "evenodd"
	}));
}
var te = /*#__PURE__*/ B.forwardRef(V);
// node_modules/@heroicons/react/24/solid/esm/IdentificationIcon.js
function H({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ B.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ B.createElement("title", { id: t }, e) : null, /*#__PURE__*/ B.createElement("path", {
		fillRule: "evenodd",
		d: "M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm4.125 3a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Zm-3.873 8.703a4.126 4.126 0 0 1 7.746 0 .75.75 0 0 1-.351.92 7.47 7.47 0 0 1-3.522.877 7.47 7.47 0 0 1-3.522-.877.75.75 0 0 1-.351-.92ZM15 8.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15ZM14.25 12a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H15a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15Z",
		clipRule: "evenodd"
	}));
}
var ne = /*#__PURE__*/ B.forwardRef(H), re = ({ appName: e, onComplete: t, onReset: n, onClose: a, initEnrollmentWithSms: o, submitEnrollmentWithSms: c }) => {
	let [l, u] = (0, B.useState)(""), [d, p] = (0, B.useState)(!1), [m, b] = (0, B.useState)(null), [x, S] = (0, B.useState)("enroll"), { promptMfa: C } = _(), A = f();
	function M() {
		t();
	}
	return m ? /*#__PURE__*/ (0, z.jsx)(R, {
		allowlistConfig: A.allowlistConfig,
		error: m,
		onBack: () => b(null),
		onRetry: () => b(null)
	}) : /*#__PURE__*/ (0, z.jsxs)(z.Fragment, x === "enroll" ? { children: [
		/*#__PURE__*/ (0, z.jsx)(s, {
			backFn: n,
			onClose: a
		}, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(T, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "Set up SMS verification" }),
		/*#__PURE__*/ (0, z.jsxs)(P, { children: [
			"We'll text a verification code to this mobile device whenever you use your ",
			e,
			" ",
			"wallet."
		] }),
		/*#__PURE__*/ (0, z.jsxs)(j, { children: [/*#__PURE__*/ (0, z.jsx)(D, {
			onSubmit: async function({ qualifiedPhoneNumber: e }) {
				try {
					await C(), await o({ phoneNumber: e }), u(e), S("verify");
				} catch (e) {
					if (y(e)) return;
					b(e);
				}
			},
			hideRecent: !0
		}), /*#__PURE__*/ (0, z.jsxs)(F, { children: [
			"By providing your mobile number, you agree to receive text messages from ",
			A?.name,
			". Some carrier charges may apply"
		] })] }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] } : d ? { children: [
		/*#__PURE__*/ (0, z.jsx)(s, { onClose: M }, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(w, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "SMS verification added" }),
		/*#__PURE__*/ (0, z.jsxs)(P, { children: [
			"From now on, you'll enter the verification code sent to your mobile device whenever you use your ",
			e,
			" wallet."
		] }),
		/*#__PURE__*/ (0, z.jsx)(k, { children: /*#__PURE__*/ (0, z.jsx)(i, {
			onClick: M,
			children: "Done"
		}) }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] } : { children: [
		/*#__PURE__*/ (0, z.jsx)(s, {
			backFn: function() {
				x === "verify" ? S("enroll") : n();
			},
			onClose: a
		}, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(T, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "Enter enrollment code" }),
		/*#__PURE__*/ (0, z.jsxs)(j, { children: [/*#__PURE__*/ (0, z.jsx)(N, { onChange: async function(e) {
			try {
				if (!e) return;
				await c({
					phoneNumber: l,
					mfaCode: e
				}), p(!0);
			} catch (e) {
				throw g(e) ? Error("You have exceeded the maximum number of attempts. Please close this window and try again in 10 seconds.") : v(e) ? Error("The code you entered is not valid") : h(e) ? Error("You have exceeded the time limit for code entry. Please try again in 30 seconds.") : y(e) ? Error("Verification canceled") : Error("Unknown error");
			}
		} }), /*#__PURE__*/ (0, z.jsxs)(P, { children: ["To continue, enter the 6-digit code sent to ", /*#__PURE__*/ (0, z.jsx)("strong", { children: E(l) })] })] }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] });
}, U = ({ onClose: e, onSuccess: t = e, mfaMethods: n, shouldUnlinkOnUnenrollMfa: d }) => {
	let { user: p, ready: h } = u(), [g, v] = (0, B.useState)(null), y = f(), { promptMfa: w } = _(), [T, E] = (0, B.useState)(!1), [D, N] = (0, B.useState)(null), [F, R] = (0, B.useState)(null), V = () => {
		setTimeout((() => {
			v(null), N(null);
		}), 500);
	}, H = () => {
		e(), V();
	}, [U, W] = (0, B.useState)(!1), [G, K] = (0, B.useState)(), ie = p?.mfaMethods.includes("sms"), ae = !!p?.phone, oe = p?.mfaMethods.includes("totp"), se = p?.mfaMethods.includes("passkey"), q = ie || oe || se, J = p?.linkedAccounts.filter(((e) => e.type === "passkey")).map(((e) => e.credentialId)) ?? [];
	(0, B.useEffect)((() => {
		q && E(!0);
	}), [q]);
	let { unenroll: Y, initEnrollmentWithSms: ce, submitEnrollmentWithSms: le, submitEnrollmentWithTotp: ue, initEnrollmentWithPasskey: de, submitEnrollmentWithPasskey: fe, initEnrollmentWithTotp: pe } = m(), X = () => {
		t(), V();
	};
	function Z() {
		v(null), N(null);
	}
	async function Q() {
		try {
			return await w(), !0;
		} catch (e) {
			return K(e), !1;
		}
	}
	async function $(e = J) {
		W(!0);
		try {
			return !!await Q() && (await de(), await fe({ credentialIds: e }, { removeForLogin: d }), X(), !0);
		} catch (e) {
			return K(e), !1;
		} finally {
			W(!1);
		}
	}
	if (!h || !p || !y) /*#__PURE__*/ return (0, z.jsxs)(z.Fragment, { children: [
		/*#__PURE__*/ (0, z.jsx)(s, { onClose: H }, "header"),
		/*#__PURE__*/ (0, z.jsx)(ee, { children: /*#__PURE__*/ (0, z.jsx)(b, {}) }),
		/*#__PURE__*/ (0, z.jsx)(j, { children: /*#__PURE__*/ (0, z.jsx)(l, {}) }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] });
	if (g === "sms") /*#__PURE__*/ return (0, z.jsxs)(z.Fragment, { children: [
		/*#__PURE__*/ (0, z.jsx)(s, {
			backFn: Z,
			onClose: H
		}, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(a, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "Remove SMS verification?" }),
		/*#__PURE__*/ (0, z.jsxs)(P, { children: [
			"MFA adds an extra layer of security to your ",
			y?.name,
			" account. Make sure you have other methods to secure your account."
		] }),
		/*#__PURE__*/ (0, z.jsx)(k, { children: /*#__PURE__*/ (0, z.jsx)(i, {
			$warn: !0,
			onClick: async function() {
				if (v(null), await Q()) try {
					await Y("sms");
				} catch {
					v(null);
				}
			},
			children: "Remove"
		}) }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] });
	if (g === "totp") /*#__PURE__*/ return (0, z.jsxs)(z.Fragment, { children: [
		/*#__PURE__*/ (0, z.jsx)(s, {
			backFn: Z,
			onClose: H
		}, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(a, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "Remove authenticator app verification?" }),
		/*#__PURE__*/ (0, z.jsxs)(P, { children: [
			"MFA adds an extra layer of security to your ",
			y?.name,
			" account. Make sure you have other methods to secure your account."
		] }),
		/*#__PURE__*/ (0, z.jsx)(k, { children: /*#__PURE__*/ (0, z.jsx)(i, {
			$warn: !0,
			onClick: async function() {
				if (v(null), await Q()) try {
					await Y("totp");
				} catch {
					v(null);
				}
			},
			children: "Remove"
		}) }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] });
	if (g === "passkey") /*#__PURE__*/ return (0, z.jsxs)(z.Fragment, { children: [
		/*#__PURE__*/ (0, z.jsx)(s, {
			backFn: Z,
			onClose: H
		}, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(a, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "Are you sure you want to remove this passkey?" }),
		/*#__PURE__*/ (0, z.jsx)(P, { children: d ?? !0 ? "Removing your passkey will remove as both a verification method and a login method." : "Removing your passkey will remove as a verification method." }),
		/*#__PURE__*/ (0, z.jsx)(k, { children: /*#__PURE__*/ (0, z.jsx)(i, {
			$warn: !0,
			onClick: async function() {
				if (v(null), await Q()) try {
					await Y("passkey", { removeForLogin: d });
				} catch {
					v(null);
				}
			},
			children: "Remove"
		}) }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] });
	if (n.length === 0 && !q) /*#__PURE__*/ return (0, z.jsxs)(z.Fragment, { children: [
		/*#__PURE__*/ (0, z.jsx)(s, { onClose: H }, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(c, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "Add more security" }),
		/*#__PURE__*/ (0, z.jsxs)(P, { children: [y?.name, " does not have any verification methods enabled."] }),
		/*#__PURE__*/ (0, z.jsx)(k, { children: /*#__PURE__*/ (0, z.jsx)(i, {
			onClick: H,
			children: "Close"
		}) }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] });
	let me = !q && !T;
	return me ? /*#__PURE__*/ (0, z.jsxs)(z.Fragment, { children: [
		/*#__PURE__*/ (0, z.jsx)(s, { onClose: H }, "header"),
		/*#__PURE__*/ (0, z.jsx)(I, {
			style: { marginBottom: "1.5rem" },
			children: /*#__PURE__*/ (0, z.jsx)(c, {})
		}),
		/*#__PURE__*/ (0, z.jsx)(O, { children: "Transaction Protection" }),
		/*#__PURE__*/ (0, z.jsx)(P, { children: "Set up transaction protection to add an extra layer of security to your account" }),
		/*#__PURE__*/ (0, z.jsxs)(A, { children: [/*#__PURE__*/ (0, z.jsxs)(L, { children: [
			/*#__PURE__*/ (0, z.jsx)(M, { children: /*#__PURE__*/ (0, z.jsx)(te, {}) }),
			"Enable 2-Step verification for your ",
			y?.name,
			" wallet."
		] }), /*#__PURE__*/ (0, z.jsxs)(L, { children: [/*#__PURE__*/ (0, z.jsx)(M, { children: /*#__PURE__*/ (0, z.jsx)(ne, {}) }), "You'll be prompted to authenticate to complete transactions."] })] }),
		/*#__PURE__*/ (0, z.jsxs)(k, { children: [/*#__PURE__*/ (0, z.jsx)(i, {
			onClick: () => E(!0),
			children: "Continue"
		}), /*#__PURE__*/ (0, z.jsx)(o, {
			onClick: H,
			children: "Not now"
		})] }),
		/*#__PURE__*/ (0, z.jsx)(r, {})
	] }) : D === "sms" ? /*#__PURE__*/ (0, z.jsx)(re, {
		initEnrollmentWithSms: ce,
		submitEnrollmentWithSms: le,
		appName: y?.name || "Privy",
		onComplete: X,
		onReset: Z,
		onClose: H
	}) : D === "totp" && F ? /*#__PURE__*/ (0, z.jsx)(x, {
		onClose: H,
		onReset: Z,
		error: G,
		submitEnrollmentWithTotp: ({ mfaCode: e }) => async function(e) {
			try {
				return K(void 0), await ue({ mfaCode: e }), X();
			} catch (e) {
				K(e);
			} finally {
				v(null);
			}
		}(e),
		totpInfo: {
			...F,
			appName: y?.name || "Privy"
		}
	}) : D === "passkey" ? /*#__PURE__*/ (0, z.jsx)(C, {
		onReset: Z,
		onClose: H,
		submitEnrollmentWithPasskey: $
	}) : /*#__PURE__*/ (0, z.jsx)(S, {
		showIntro: me,
		userMfaMethods: p.mfaMethods,
		appMfaMethods: n,
		userHasAuthSms: ae,
		backFn: function() {
			E(!1);
		},
		handleSelectMethod: async function(e) {
			if (e !== "totp" || await Q()) {
				if (e === "totp") return N(e), R(null), void pe().then(((e) => {
					R(e);
				})).catch((() => {
					R(null), Z();
				}));
				if (e === "passkey" && J.length === 1) return await $();
				N(e);
			}
		},
		isTotpLoading: D === "totp" && !F,
		isPasskeyLoading: U,
		error: G,
		onClose: H,
		setRemovingMfaMethod: v
	});
}, W = { component: () => {
	let { data: e, onUserCloseViaDialogOrKeybindRef: t } = d(), { closePrivyModal: n } = p(), r = () => {
		n({ shouldCallAuthOnSuccess: !0 }), e?.mfaEnrollmentFlow?.onClose?.();
	};
	t.current = r;
	let i = e?.mfaEnrollmentFlow;
	return i ? /*#__PURE__*/ (0, z.jsx)(U, {
		onClose: r,
		onSuccess: () => {
			e?.mfaEnrollmentFlow?.onSuccess(), r();
		},
		mfaMethods: i.mfaMethods,
		shouldUnlinkOnUnenrollMfa: i.shouldUnlinkOnUnenrollMfa
	}) : null;
} };
export { U as MfaEnrollmentFlow, W as MfaEnrollmentFlowScreen, W as default };
