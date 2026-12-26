import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./EnvelopeIcon-Drv-YdkX.js";
import { i } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { t as a } from "./mail-Bijuz8wl.js";
import { C as o, _ as s, k as c, st as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { b as u } from "./index-Dds9DavK-QXoOBD8r.js";
import { a as d } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { _ as f } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { l as p } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { n as m, r as h } from "./EmailInputForm-BBdeNs8i-D5pASSJ4.js";
import { t as g } from "./ErrorMessage-D8VaAP5m-H_S9qp2v.js";
import { t as _ } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/UpdateEmailScreen-DTBX6qXA.mjs
var v = n(), y = /* @__PURE__ */ e(t(), 1), b = () => {
	let [e, t] = (0, y.useState)(""), [n, r] = (0, y.useState)(""), [i, _] = (0, y.useState)(!1), { authenticated: b, user: x } = o(), { initUpdateEmail: S } = l(), { navigate: C, setModalData: w, currentScreen: T } = s(), { enabled: E, token: D } = u(), O = c(), k = f(e) && (O.disablePlusEmails && e.includes("+") ? (n || r("Please enter a valid email address without a '+'."), !1) : (n && r(""), !0)), A = i || !k, j = () => {
		A || (!E || D || b ? (async (t) => {
			if (!x?.email) throw Error("User is required to have an email address to update it.");
			_(!0);
			try {
				await S({
					oldAddress: x.email.address,
					newAddress: e,
					captchaToken: t
				}), C("AwaitingPasswordlessCodeScreen");
			} catch (e) {
				w({ errorModalData: {
					error: e,
					previousScreen: T || "LandingScreen"
				} }), C("ErrorScreen");
			}
			_(!1);
		})(D) : (w({ captchaModalData: {
			callback: (t) => {
				if (!x?.email) throw Error("User is required to have an email address to update it.");
				return S({
					oldAddress: x.email.address,
					newAddress: e,
					captchaToken: t
				});
			},
			userIntentRequired: !1,
			onSuccessNavigateTo: "AwaitingPasswordlessCodeScreen",
			onErrorNavigateTo: "ErrorScreen"
		} }), C("CaptchaScreen")));
	};
	/*#__PURE__*/ return (0, v.jsxs)(v.Fragment, { children: [/*#__PURE__*/ (0, v.jsxs)(h, { children: [n && /*#__PURE__*/ (0, v.jsx)(g, {
		style: {
			marginTop: "0.25rem",
			textAlign: "left"
		},
		children: n
	}), /*#__PURE__*/ (0, v.jsxs)(m, {
		$error: !!n,
		children: [/*#__PURE__*/ (0, v.jsx)(d, { children: /*#__PURE__*/ (0, v.jsx)(a, {}) }), /*#__PURE__*/ (0, v.jsx)("input", {
			id: "email-input",
			type: "email",
			placeholder: "your@email.com",
			onChange: (e) => t(e.target.value),
			onKeyUp: (e) => {
				e.key === "Enter" && j();
			},
			value: e,
			autoComplete: "email"
		})]
	})] }), /*#__PURE__*/ (0, v.jsx)(p, {
		loadingText: null,
		loading: i,
		disabled: A,
		onClick: j,
		style: { width: "100%" },
		children: "Submit"
	})] });
}, x = ({ title: e = "Update your email", subtitle: t = "Add the email address you'd like to use going forward. We'll send you a confirmation code" }) => /*#__PURE__*/ (0, v.jsx)(_, {
	title: e,
	subtitle: t,
	icon: r,
	watermark: !0,
	children: /*#__PURE__*/ (0, v.jsx)(i, { children: /*#__PURE__*/ (0, v.jsx)(b, {}) })
}), S = { component: () => /*#__PURE__*/ (0, v.jsx)(x, {}) };
export { S as UpdateEmailScreen, S as default, x as UpdateEmailScreenView };
