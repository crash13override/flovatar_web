import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./LockClosedIcon-DLj8tuQX.js";
import { l as i, n as a, r as o, t as s } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { s as c } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { C as l, _ as u, k as d, st as f, tt as p } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { n as m } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { v as h } from "./index-Dds9DavK-QXoOBD8r.js";
import { i as g, n as _, r as v, t as y } from "./styles-BsotlekN-Dznz1yvp.js";
import { m as b } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
// node_modules/@heroicons/react/24/outline/esm/PencilSquareIcon.js
var x = n(), S = /* @__PURE__ */ e(t());
function C({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ S.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ S.createElement("title", { id: t }, e) : null, /*#__PURE__*/ S.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
	}));
}
var w = /*#__PURE__*/ S.forwardRef(C), T = c.div`
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
`, E = {
	"google-drive": "Google Drive",
	icloud: "iCloud",
	"user-passcode": "password",
	privy: "Privy",
	"privy-v2": "Privy"
}, D = ({ onClose: e }) => /*#__PURE__*/ (0, x.jsxs)(g, { children: [/*#__PURE__*/ (0, x.jsx)(m, {
	title: "Why do I need to secure my account?",
	icon: /*#__PURE__*/ (0, x.jsx)(a, { width: 48 }),
	description: /*#__PURE__*/ (0, x.jsxs)(x.Fragment, { children: [/*#__PURE__*/ (0, x.jsx)("p", { children: "Your app uses cryptography to secure your account. App secrets are split and encrypted so only you can access them." }), /*#__PURE__*/ (0, x.jsx)("p", { children: "To use this app on new devices, secure account secrets using a password, your Google or your Apple account. It’s important you don’t lose access to the method you choose." })] })
}), /*#__PURE__*/ (0, x.jsx)(i, {
	onClick: e,
	children: "Select backup method"
})] }), O = { component: () => {
	let [e, t] = (0, S.useState)(!1), { navigate: n, lastScreen: i, navigateBack: a, setModalData: c, data: g, onUserCloseViaDialogOrKeybindRef: C } = u(), { user: O } = l(), { embeddedWallets: k } = d(), { closePrivyModal: A } = f(), j = p(O), M = j === null, { isInAccountCreateFlow: N, isResettingPassword: P, shouldCreateEth: F, shouldCreateSol: I } = g.recoverySelection, L = j && j.recoveryMethod !== "privy", R = L ? /*#__PURE__*/ (0, x.jsxs)("span", { children: [
		"Your account is currently secured using",
		" ",
		/*#__PURE__*/ (0, x.jsx)("strong", { children: E[j?.recoveryMethod || "user-passcode"] }),
		"."
	] }) : "Select a method for logging in on new devices and recovering your account.";
	function z(e) {
		c({ recoveryOAuthStatus: {
			provider: e,
			action: M ? "create-wallet" : "set-recovery",
			isInAccountCreateFlow: N,
			shouldCreateEth: F,
			shouldCreateSol: I
		} }), n("RecoveryOAuthScreen");
	}
	function B() {
		g?.setWalletPassword?.onFailure(Error("User exited set recovery flow")), A({ shouldCallAuthOnSuccess: g?.setWalletPassword?.callAuthOnSuccessOnClose ?? !1 });
	}
	return C.current = B, /*#__PURE__*/ (0, x.jsxs)(x.Fragment, { children: [
		/*#__PURE__*/ (0, x.jsx)(s, {
			onClose: B,
			backFn: e ? () => t(!1) : i ? a : void 0,
			infoFn: i || e ? void 0 : () => t(!0)
		}, "header"),
		e ? /*#__PURE__*/ (0, x.jsx)(D, { onClose: () => t(!1) }) : /*#__PURE__*/ (0, x.jsxs)(x.Fragment, { children: [/*#__PURE__*/ (0, x.jsx)(m, {
			title: L ? "Update backup method" : "Secure your account",
			icon: /*#__PURE__*/ (0, x.jsx)(r, { width: 48 }),
			description: R
		}), /*#__PURE__*/ (0, x.jsx)(v, { children: k.userOwnedRecoveryOptions.filter(((e) => !["icloud", "google-drive"].includes(j?.recoveryMethod || "") || e !== j?.recoveryMethod)).sort().map(((e) => {
			switch (e) {
				case "google-drive": /*#__PURE__*/ return (0, x.jsxs)(b, {
					onClick: () => z("google-drive"),
					children: [/*#__PURE__*/ (0, x.jsx)(T, { children: /*#__PURE__*/ (0, x.jsx)(_, { style: { width: 18 } }) }), "Back up to Google Drive"]
				}, e);
				case "icloud": /*#__PURE__*/ return (0, x.jsxs)(b, {
					onClick: () => z("icloud"),
					children: [/*#__PURE__*/ (0, x.jsx)(T, { children: /*#__PURE__*/ (0, x.jsx)(y, { style: { width: 24 } }) }), "Back up to Apple iCloud"]
				}, e);
				case "user-passcode": /*#__PURE__*/ return (0, x.jsxs)(b, {
					onClick: () => {
						n(h({
							isCreatingWallet: M,
							skipSplashScreen: !0
						}));
					},
					children: [
						/*#__PURE__*/ (0, x.jsx)(T, { children: /*#__PURE__*/ (0, x.jsx)(w, { style: { width: 18 } }) }),
						P ? "Reset your" : "Set a",
						" password"
					]
				}, e);
				default: return null;
			}
		})) })] }),
		/*#__PURE__*/ (0, x.jsx)(o, {})
	] });
} };
export { O as RecoverySelectionScreen, O as default };
