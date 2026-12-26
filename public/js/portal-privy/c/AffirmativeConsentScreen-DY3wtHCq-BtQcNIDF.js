import "./rolldown-runtime-Dio7Ijwn.js";
import { n as e, t } from "./jsx-runtime-DGf0nAQJ.js";
import { t as n } from "./file-check-CUNIvGE2.js";
import { t as r } from "./external-link-DdsR1O1Z.js";
import { s as i } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { s as a } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { C as o, _ as s, k as c, st as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as u } from "./shouldProceedtoEmbeddedWalletCreationFlow-CoX4qRaK-CEzef-Vj.js";
import { t as d } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/AffirmativeConsentScreen-DY3wtHCq.mjs
var f = t();
e();
var p = { component: () => {
	let { user: e, logout: t } = o(), { onUserCloseViaDialogOrKeybindRef: n, setModalData: r, navigate: i } = s(), a = c(), { acceptTerms: d, closePrivyModal: p, createAnalyticsEvent: h } = l(), g = (e) => {
		e?.preventDefault(), p({ shouldCallAuthOnSuccess: !1 }), t();
	};
	/*#__PURE__*/ return n.current = g, (0, f.jsx)(m, {
		termsAndConditionsUrl: a?.legal.termsAndConditionsUrl,
		privacyPolicyUrl: a?.legal.privacyPolicyUrl,
		onAccept: async (n) => {
			n?.preventDefault(), await d(), e && u(e, a.embeddedWallets) ? (r({ createWallet: {
				onSuccess: () => {},
				onFailure: (e) => {
					console.error(e), h({
						eventName: "embedded_wallet_creation_failure_logout",
						payload: {
							error: e,
							screen: "AffirmativeConsentScreen"
						}
					}), t();
				},
				callAuthOnSuccessOnClose: !0
			} }), i("EmbeddedWalletOnAccountCreateScreen")) : p();
		},
		onDecline: g
	});
} }, m = ({ termsAndConditionsUrl: e, privacyPolicyUrl: t, onAccept: i, onDecline: o, title: s = "One last step", subtitle: c = "By signing up, you agree to our terms and privacy policy." }) => /*#__PURE__*/ (0, f.jsx)(d, {
	title: s,
	subtitle: c,
	icon: n,
	primaryCta: {
		label: "Accept",
		onClick: i
	},
	secondaryCta: {
		label: "No thanks",
		onClick: o
	},
	watermark: !0,
	children: (e || t) && /*#__PURE__*/ (0, f.jsxs)(h, { children: [e && /*#__PURE__*/ (0, f.jsxs)(a, {
		variant: "muted",
		href: e,
		target: "_blank",
		size: "lg",
		style: { justifyContent: "space-between" },
		as: "a",
		children: ["View Terms", /*#__PURE__*/ (0, f.jsx)(r, {
			width: 16,
			height: 16,
			strokeWidth: 2.25
		})]
	}), t && /*#__PURE__*/ (0, f.jsxs)(a, {
		variant: "muted",
		href: t,
		target: "_blank",
		size: "lg",
		style: { justifyContent: "space-between" },
		as: "a",
		children: ["View Privacy Policy", /*#__PURE__*/ (0, f.jsx)(r, {
			width: 16,
			height: 16,
			strokeWidth: 2.25
		})]
	})] })
}), h = i.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: var(--screen-space);
`;
export { p as AffirmativeConsentScreen, p as default, m as AffirmativeConsentScreenView };
