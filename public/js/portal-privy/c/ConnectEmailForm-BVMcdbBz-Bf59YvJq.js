import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./mail-Bijuz8wl.js";
import { s as i } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { C as a, _ as o, k as s, st as c } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { b as l } from "./index-Dds9DavK-QXoOBD8r.js";
import { a as u, s as d } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { _ as f } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { c as p, l as m } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as h } from "./Chip-CZKIKt9K-C8LfYxFE.js";
import { r as g, t as _ } from "./EmailInputForm-BBdeNs8i-D5pASSJ4.js";
import { t as v } from "./ErrorMessage-D8VaAP5m-H_S9qp2v.js";
// node_modules/@privy-io/react-auth/dist/esm/ConnectEmailForm-BVMcdbBz.mjs
var y = n(), b = /* @__PURE__ */ e(t(), 1), x = /*#__PURE__*/ (0, b.forwardRef)(((e, t) => {
	let [n, i] = (0, b.useState)(e.defaultValue || ""), [u, g] = (0, b.useState)(""), [_, x] = (0, b.useState)(!1), { authenticated: T } = a(), { initLoginWithEmail: E } = c(), { navigate: D, setModalData: O, currentScreen: k, data: A } = o(), { enabled: j, token: M } = l(), [N, P] = (0, b.useState)(!1), { accountType: F } = d(), I = s(), L = f(n) && (I.disablePlusEmails && n.includes("+") ? (u || g("Please enter a valid email address without a '+'."), !1) : (u && g(""), !0)), R = _ || !L, z = () => {
		var e;
		R || (O({
			login: A?.login,
			inlineError: void 0
		}), !j || M || T ? (e = M, x(!0), E({
			email: n,
			captchaToken: e,
			disableSignup: A?.login?.disableSignup,
			withPrivyUi: !0
		}).then((() => {
			D("AwaitingPasswordlessCodeScreen");
		})).catch(((e) => {
			O({ errorModalData: {
				error: e,
				previousScreen: k || "LandingScreen"
			} }), D("ErrorScreen");
		})).finally((() => {
			x(!1);
		}))) : (O({ captchaModalData: {
			callback: (e) => E({
				email: n,
				captchaToken: e,
				withPrivyUi: !0
			}),
			userIntentRequired: !1,
			onSuccessNavigateTo: "AwaitingPasswordlessCodeScreen",
			onErrorNavigateTo: "ErrorScreen"
		} }), D("CaptchaScreen")));
	};
	/*#__PURE__*/ return (0, y.jsxs)(y.Fragment, { children: [/*#__PURE__*/ (0, y.jsxs)(S, { children: [u && /*#__PURE__*/ (0, y.jsx)(v, {
		style: {
			display: "block",
			marginTop: "0.25rem",
			textAlign: "left"
		},
		children: u
	}), /*#__PURE__*/ (0, y.jsxs)(C, {
		stacked: e.stacked,
		$error: !!u,
		children: [
			/*#__PURE__*/ (0, y.jsx)(w, { children: /*#__PURE__*/ (0, y.jsx)(r, {}) }),
			/*#__PURE__*/ (0, y.jsx)("input", {
				ref: t,
				id: "email-input",
				className: "login-method-button",
				type: "email",
				placeholder: "your@email.com",
				onFocus: () => P(!0),
				onChange: (e) => i(e.target.value),
				onKeyUp: (e) => {
					e.key === "Enter" && z();
				},
				value: n,
				autoComplete: "email"
			}),
			F !== "email" || N ? e.stacked ? /*#__PURE__*/ (0, y.jsx)("span", {}) : /*#__PURE__*/ (0, y.jsx)(p, {
				isSubmitting: _,
				onClick: z,
				disabled: R,
				children: "Submit"
			}) : /*#__PURE__*/ (0, y.jsx)(h, {
				color: "gray",
				children: "Recent"
			})
		]
	})] }), e.stacked ? /*#__PURE__*/ (0, y.jsx)(m, {
		loadingText: null,
		loading: _,
		disabled: R,
		onClick: z,
		style: { width: "100%" },
		children: "Submit"
	}) : null] });
})), S = g, C = _, w = i(u)`
  display: inline-flex;
`;
export { x as t };
