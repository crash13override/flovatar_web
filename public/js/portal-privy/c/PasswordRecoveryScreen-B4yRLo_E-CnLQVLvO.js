import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./ShieldCheckIcon-DYXjrdQy.js";
import { c as i, s as a } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { C as o, _ as s, st as c, v as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { l as u } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { a as d } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { a as f, h as p, i as m, p as h, s as g } from "./shared-DHCXBpBN-Bi75xYzw.js";
import { u as _ } from "./index-Dds9DavK-QXoOBD8r.js";
import { p as v } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { i as y } from "./Screen-BtnmuRv2-0ezmJTxB.js";
// node_modules/@privy-io/react-auth/dist/esm/PasswordRecoveryScreen-B4yRLo_E.mjs
var b = n(), x = /* @__PURE__ */ e(t(), 1), S = { component: () => {
	let [e, t] = (0, x.useState)(!0), { authenticated: n, user: i } = o(), { walletProxy: a, closePrivyModal: u, createAnalyticsEvent: S, client: E } = c(), { navigate: D, data: O, onUserCloseViaDialogOrKeybindRef: k } = s(), [A, j] = (0, x.useState)(void 0), [M, N] = (0, x.useState)(""), [P, F] = (0, x.useState)(!1), { entropyId: I, entropyIdVerifier: L, onCompleteNavigateTo: R, onSuccess: z, onFailure: B } = O.recoverWallet, V = (e = "User exited before their wallet could be recovered") => {
		u({ shouldCallAuthOnSuccess: !1 }), B(typeof e == "string" ? new v(e) : e);
	};
	/*#__PURE__*/ return k.current = V, (0, x.useEffect)((() => {
		if (!n) return V("User must be authenticated and have a Privy wallet before it can be recovered");
	}), [n]), (0, b.jsxs)(y, { children: [
		/*#__PURE__*/ (0, b.jsx)(y.Header, {
			icon: r,
			title: "Enter your password",
			subtitle: "Please provision your account on this new device. To continue, enter your recovery password.",
			showClose: !0,
			onClose: V
		}),
		/*#__PURE__*/ (0, b.jsx)(y.Body, { children: /*#__PURE__*/ (0, b.jsx)(C, { children: /*#__PURE__*/ (0, b.jsxs)("div", { children: [/*#__PURE__*/ (0, b.jsxs)(m, { children: [/*#__PURE__*/ (0, b.jsx)(f, {
			type: e ? "password" : "text",
			onChange: (e) => ((e) => {
				e && j(e);
			})(e.target.value),
			disabled: P,
			style: { paddingRight: "2.3rem" }
		}), /*#__PURE__*/ (0, b.jsx)(p, {
			style: { right: "0.75rem" },
			children: e ? /*#__PURE__*/ (0, b.jsx)(h, { onClick: () => t(!1) }) : /*#__PURE__*/ (0, b.jsx)(g, { onClick: () => t(!0) })
		})] }), !!M && /*#__PURE__*/ (0, b.jsx)(w, { children: M })] }) }) }),
		/*#__PURE__*/ (0, b.jsxs)(y.Footer, { children: [
			/*#__PURE__*/ (0, b.jsx)(y.HelpText, { children: /*#__PURE__*/ (0, b.jsxs)(d, { children: [/*#__PURE__*/ (0, b.jsx)("h4", { children: "Why is this necessary?" }), /*#__PURE__*/ (0, b.jsx)("p", { children: "You previously set a password for this wallet. This helps ensure only you can access it" })] }) }),
			/*#__PURE__*/ (0, b.jsx)(y.Actions, { children: /*#__PURE__*/ (0, b.jsx)(T, {
				loading: P || !a,
				disabled: !A,
				onClick: async () => {
					F(!0);
					let e = await E.getAccessToken(), t = l(i, I);
					if (!e || !t || A === null) return V("User must be authenticated and have a Privy wallet before it can be recovered");
					try {
						S({
							eventName: "embedded_wallet_recovery_started",
							payload: { walletAddress: t.address }
						}), await a?.recover({
							accessToken: e,
							entropyId: I,
							entropyIdVerifier: L,
							recoveryPassword: A
						}), N(""), R ? D(R) : u({ shouldCallAuthOnSuccess: !1 }), z?.(t), S({
							eventName: "embedded_wallet_recovery_completed",
							payload: { walletAddress: t.address }
						});
					} catch (e) {
						_(e) ? N("Invalid recovery password, please try again.") : N("An error has occurred, please try again.");
					} finally {
						F(!1);
					}
				},
				$hideAnimations: !I && P,
				children: "Recover your account"
			}) }),
			/*#__PURE__*/ (0, b.jsx)(y.Watermark, {})
		] })
	] });
} }, C = a.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`, w = a.div`
  line-height: 20px;
  height: 20px;
  font-size: 13px;
  color: var(--privy-color-error);
  text-align: left;
  margin-top: 0.5rem;
`, T = a(u)`
  ${({ $hideAnimations: e }) => e && i`
      && {
        /* Remove animations because the recoverWallet task on the iframe partially
           blocks the renderer, so the animation stutters and doesn't look good */
        transition: none;
      }
    `}
`;
export { S as PasswordRecoveryScreen, S as default };
