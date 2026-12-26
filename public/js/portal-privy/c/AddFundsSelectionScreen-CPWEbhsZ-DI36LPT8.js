import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { n as r, t as i } from "./landmark-B5Gxw__E.js";
import { t as a } from "./wallet-X8ZsupGh.js";
import { s as o } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { t as s } from "./index-CWARkn2w-nZT-QalK.js";
import { n as c, t as l } from "./GooglePay-B53WnudL-C6XEnQ5r.js";
import { _ as u, k as d } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as f } from "./useAsyncValue-sCQ_EAT9-nK7-NB6D.js";
import { C as p, E as m, o as h, p as g } from "./use-headless-crypto-deposit-uuX95P8P-BpGun96a.js";
import { r as _ } from "./styles-BxakkdS2-BeVg2Jyh.js";
import { c as v, d as y, i as b, o as x, r as S, u as C } from "./styles-JTXu7A1M-iB-koIw3.js";
// node_modules/@privy-io/react-auth/dist/esm/AddFundsSelectionScreen-CPWEbhsZ.mjs
var w = n(), T = /* @__PURE__ */ e(t(), 1), E = { component: () => {
	let e = p(), { onUserCloseViaDialogOrKeybindRef: t } = u(), n = d(), o = (0, T.useRef)(!1), E = g(), O = f(h), [k, A] = (0, T.useState)(!1), j = E ? "APPLE_PAY" : !1 === E && O ? "GOOGLE_PAY" : null, M = !0 === E || !1 === E && O !== void 0, N = !e?.startFiat || M || k;
	(0, T.useEffect)((() => {
		let e = window.setTimeout((() => A(!0)), 2e3);
		return () => window.clearTimeout(e);
	}), []), (0, T.useEffect)((() => {
		e && (o.current = !1);
	}), [e]);
	let P = (0, T.useRef)(null);
	(0, T.useEffect)((() => {
		e && !e.error && N && P.current !== e && (P.current = e, e.recordRowsViewed?.({
			walletPay: e.startFiat ? j : void 0,
			walletPayTimedOut: e.startFiat ? !M : void 0
		}));
	}), [
		N,
		e,
		j,
		M
	]);
	let F = (0, T.useCallback)((async () => {
		!o.current && e && (o.current = !0, m(), await e.onCancel());
	}), [e]);
	if ((0, T.useEffect)((() => (t.current = F, () => {
		t.current === F && (t.current = null);
	})), [F, t]), !e) return null;
	if (e.error) /*#__PURE__*/ return (0, w.jsx)(v, {
		title: "Unable to add funds",
		subtitle: e.error,
		showClose: !0,
		onClose: F,
		primaryCta: {
			label: "Close",
			onClick: F
		}
	});
	let I = async (t) => {
		o.current || (o.current = !0, await e.startFiat?.(t));
	};
	/*#__PURE__*/ return (0, w.jsx)(v, {
		title: "Pay with",
		subtitle: "Debit cards typically have higher success rates than credit cards, even with Apple Pay or Google Pay.",
		showClose: !0,
		onClose: F,
		children: N ? /*#__PURE__*/ (0, w.jsxs)(_, {
			style: { marginTop: "1rem" },
			$colorScheme: n.appearance.palette.colorScheme,
			children: [
				e.startFiat && /*#__PURE__*/ (0, w.jsxs)(x, {
					onClick: () => I("CREDIT_DEBIT_CARD"),
					children: [/*#__PURE__*/ (0, w.jsx)(b, { children: /*#__PURE__*/ (0, w.jsx)(r, {}) }), /*#__PURE__*/ (0, w.jsxs)(S, { children: [/*#__PURE__*/ (0, w.jsx)(C, { children: "Debit or credit card" }), /*#__PURE__*/ (0, w.jsx)(y, { children: "Less than 10 minutes" })] })]
				}),
				e.startFiat && j === "APPLE_PAY" && /*#__PURE__*/ (0, w.jsxs)(x, {
					onClick: () => I("APPLE_PAY"),
					children: [/*#__PURE__*/ (0, w.jsx)(b, { children: /*#__PURE__*/ (0, w.jsx)(c, {
						width: 18,
						height: 18
					}) }), /*#__PURE__*/ (0, w.jsxs)(S, { children: [/*#__PURE__*/ (0, w.jsx)(C, { children: "Apple Pay" }), /*#__PURE__*/ (0, w.jsx)(y, { children: "Less than 10 minutes" })] })]
				}),
				e.startFiat && j === "GOOGLE_PAY" && /*#__PURE__*/ (0, w.jsxs)(x, {
					onClick: () => I("GOOGLE_PAY"),
					children: [/*#__PURE__*/ (0, w.jsx)(b, { children: /*#__PURE__*/ (0, w.jsx)(l, {
						width: 18,
						height: 18
					}) }), /*#__PURE__*/ (0, w.jsxs)(S, { children: [/*#__PURE__*/ (0, w.jsx)(C, { children: "Google Pay" }), /*#__PURE__*/ (0, w.jsx)(y, { children: "Less than 10 minutes" })] })]
				}),
				e.startFiat && /*#__PURE__*/ (0, w.jsxs)(x, {
					onClick: () => I("BANK"),
					children: [/*#__PURE__*/ (0, w.jsx)(b, { children: /*#__PURE__*/ (0, w.jsx)(i, {}) }), /*#__PURE__*/ (0, w.jsxs)(S, { children: [/*#__PURE__*/ (0, w.jsx)(C, { children: "Bank account" }), /*#__PURE__*/ (0, w.jsx)(y, { children: "1–2 days" })] })]
				}),
				e.startCrypto && /*#__PURE__*/ (0, w.jsxs)(x, {
					onClick: async () => {
						o.current || (o.current = !0, await e.startCrypto?.());
					},
					children: [/*#__PURE__*/ (0, w.jsx)(b, { children: /*#__PURE__*/ (0, w.jsx)(a, {}) }), /*#__PURE__*/ (0, w.jsxs)(S, { children: [/*#__PURE__*/ (0, w.jsx)(C, { children: "Crypto wallet or exchange" }), /*#__PURE__*/ (0, w.jsx)(y, { children: "Instant" })] })]
				})
			]
		}) : /*#__PURE__*/ (0, w.jsx)(D, { children: /*#__PURE__*/ (0, w.jsx)(s, { size: "50px" }) })
	});
} }, D = o.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 1rem;
  min-height: 8rem;
`;
export { E as AddFundsSelectionScreen, E as default };
