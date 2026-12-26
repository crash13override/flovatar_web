import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { a as r, d as i, g as a, h as o, i as s, m as c, n as l, o as u, r as d, s as f, v as p, x as m, y as h } from "./PinInput-CXvP_1mz-BKqVF8cL.js";
import { t as g } from "./FingerPrintIcon-DDMrNUcp.js";
import { t as _ } from "./PhoneIcon-DYpikT1f.js";
import { t as v } from "./ShieldCheckIcon-DYXjrdQy.js";
import { i as y, l as b, o as x, t as S } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as C } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { a as w, m as T } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { t as E } from "./ExclamationTriangleIcon-D-jzI6b0.js";
import { n as D, s as O } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { t as k } from "./StackedContainer-B2vaEl56-Dap3GJzl.js";
import { k as A, st as j } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { m as M } from "./getAddress-CHQ-dWP5.js";
import { t as N } from "./useGetTokenPrice-BI1Qc_Tm-BI-tqHmr.js";
import { y as P } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { D as F } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { t as I } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { t as L } from "./TransactionDetails-BTRyne2P-cAc0jCzM.js";
import { a as R, l as z, p as B } from "./index-Dds9DavK-QXoOBD8r.js";
// node_modules/@heroicons/react/24/outline/esm/CalendarIcon.js
var V = n(), H = /* @__PURE__ */ e(t());
function U({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ H.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ H.createElement("title", { id: t }, e) : null, /*#__PURE__*/ H.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
	}));
}
var W = /*#__PURE__*/ H.forwardRef(U), G = ({ handleClose: e, mfaMethods: t, onSelect: n }) => /*#__PURE__*/ (0, V.jsxs)(C, {
	title: "Verify your identity",
	subtitle: "Choose a verification method",
	icon: v,
	iconVariant: "subtle",
	onClose: e,
	showClose: !0,
	watermark: !0,
	children: [/*#__PURE__*/ (0, V.jsxs)(a, { children: [
		t.includes("totp") && /*#__PURE__*/ (0, V.jsxs)(T, {
			onClick: () => n("totp"),
			children: [/*#__PURE__*/ (0, V.jsx)(w, { children: /*#__PURE__*/ (0, V.jsx)(m, {}) }), "Authenticator app"]
		}, "totp"),
		t.includes("sms") && /*#__PURE__*/ (0, V.jsxs)(T, {
			onClick: () => n("sms"),
			children: [/*#__PURE__*/ (0, V.jsx)(w, { children: /*#__PURE__*/ (0, V.jsx)(_, {}) }), "SMS"]
		}, "sms"),
		t.includes("passkey") && /*#__PURE__*/ (0, V.jsxs)(T, {
			onClick: () => n("passkey"),
			children: [/*#__PURE__*/ (0, V.jsx)(w, { children: /*#__PURE__*/ (0, V.jsx)(g, {}) }), "Passkey"]
		}, "passkey")
	] }), /*#__PURE__*/ (0, V.jsx)(y, {})]
}), K = ({ pendingTransaction: e }) => {
	let { wallets: t } = P(), { walletProxy: n, rpcConfig: r, chains: i, appId: a, nativeTokenSymbolForChainId: o } = j(), [s, c] = (0, H.useState)(null), [l, u] = (0, H.useState)(e), { tokenPrice: d } = N(l.chainId), f = o(e.chainId) || "ETH", p = (0, H.useMemo)((() => t.find(((e) => e.walletClientType === "privy"))), [t]);
	return (0, H.useEffect)((() => {
		(async function() {
			if (!n || !p) return l;
			let e = await I(l.chainId, i, r, { appId: a }), t = await F(l, e, p.address);
			return c(M(BigInt(t.gas ?? 0))), t;
		})().then(u).catch(console.error);
	}), [n]), p ? /*#__PURE__*/ (0, V.jsx)(q, { children: /*#__PURE__*/ (0, V.jsx)(L, {
		from: p.address,
		to: l.to,
		txn: l,
		gas: s ?? void 0,
		tokenPrice: d,
		tokenSymbol: f
	}) }) : null;
}, q = O.div`
  width: 100%;
  padding: 1rem 0;
`, J = ({ hasBlockingError: e, error: t, onClose: n, onBack: a, handleSubmit: d, account: f, submitSuccess: p }) => {
	let { pendingTransaction: m } = j();
	/*#__PURE__*/ return (0, V.jsxs)(V.Fragment, { children: [
		/*#__PURE__*/ (0, V.jsx)(S, { onClose: n }, "header"),
		/*#__PURE__*/ (0, V.jsx)(k, { children: /*#__PURE__*/ (0, V.jsxs)("div", { children: [/*#__PURE__*/ (0, V.jsx)(D, {
			success: p,
			fail: !!t
		}), /*#__PURE__*/ (0, V.jsx)(t ? E : l, { style: {
			width: "38px",
			height: "38px"
		} })] }) }),
		/*#__PURE__*/ (0, V.jsx)(i, {
			style: { marginTop: "1rem" },
			children: "Verifying with passkey"
		}),
		/*#__PURE__*/ (0, V.jsxs)(o, { children: [/*#__PURE__*/ (0, V.jsxs)(h, { children: [/*#__PURE__*/ (0, V.jsx)(u, { children: /*#__PURE__*/ (0, V.jsx)(v, {}) }), "Approve this action using your touch, face, PIN, or hardware key."] }), /*#__PURE__*/ (0, V.jsxs)(h, { children: [
			/*#__PURE__*/ (0, V.jsx)(u, { children: /*#__PURE__*/ (0, V.jsx)(W, {}) }),
			"You last added a passkey on",
			" ",
			f?.firstVerifiedAt?.toLocaleDateString(void 0, {
				month: "short",
				day: "numeric",
				year: "numeric"
			}),
			"."
		] })] }),
		m && /*#__PURE__*/ (0, V.jsx)(c, { children: /*#__PURE__*/ (0, V.jsx)(K, { pendingTransaction: m }) }),
		t && /*#__PURE__*/ (0, V.jsxs)(V.Fragment, { children: [/*#__PURE__*/ (0, V.jsx)(s, {
			style: { marginTop: "1.25rem" },
			children: t.message
		}), /*#__PURE__*/ (0, V.jsx)(b, {
			disabled: e,
			onClick: d,
			style: { margin: "1.25rem auto 0" },
			children: "Try again"
		})] }),
		a && /*#__PURE__*/ (0, V.jsx)(r, {
			style: { marginTop: "1rem" },
			onClick: a,
			children: "Choose another method"
		}),
		/*#__PURE__*/ (0, V.jsx)(y, {})
	] });
}, Y = ({ selectedMethod: e, submitSuccess: t, hasBlockingError: n, onClose: a, onBack: o, handleSubmitCode: s }) => {
	let l = A(), { pendingTransaction: u } = j();
	switch (e) {
		case "sms": /*#__PURE__*/ return (0, V.jsxs)(V.Fragment, { children: [
			/*#__PURE__*/ (0, V.jsx)(S, { onClose: a }, "header"),
			/*#__PURE__*/ (0, V.jsx)(p, {
				style: { marginBottom: "1.5rem" },
				children: /*#__PURE__*/ (0, V.jsx)(_, {})
			}),
			/*#__PURE__*/ (0, V.jsx)(i, { children: "Enter verification code" }),
			/*#__PURE__*/ (0, V.jsxs)(c, { children: [
				/*#__PURE__*/ (0, V.jsx)(d, {
					success: t,
					disabled: n,
					onChange: s
				}),
				/*#__PURE__*/ (0, V.jsxs)(f, { children: ["To continue, please enter the 6-digit code sent to your ", /*#__PURE__*/ (0, V.jsx)("strong", { children: "mobile device" })] }),
				u && /*#__PURE__*/ (0, V.jsx)(K, { pendingTransaction: u })
			] }),
			o && /*#__PURE__*/ (0, V.jsx)(r, {
				theme: l?.appearance.palette.colorScheme,
				onClick: o,
				children: "Choose another method"
			}),
			/*#__PURE__*/ (0, V.jsx)(x, {
				onClick: a,
				children: "Cancel"
			}),
			/*#__PURE__*/ (0, V.jsx)(y, {})
		] });
		case "totp": /*#__PURE__*/ return (0, V.jsxs)(V.Fragment, { children: [
			/*#__PURE__*/ (0, V.jsx)(S, { onClose: a }, "header"),
			/*#__PURE__*/ (0, V.jsx)(p, {
				style: { marginBottom: "1.5rem" },
				children: /*#__PURE__*/ (0, V.jsx)(m, {})
			}),
			/*#__PURE__*/ (0, V.jsx)(i, { children: "Enter verification code" }),
			/*#__PURE__*/ (0, V.jsxs)(c, { children: [
				/*#__PURE__*/ (0, V.jsx)(d, {
					success: t,
					disabled: n,
					onChange: s
				}),
				/*#__PURE__*/ (0, V.jsxs)(f, { children: [
					"To continue, please enter the 6-digit code generated from your",
					" ",
					/*#__PURE__*/ (0, V.jsx)("strong", { children: "authenticator app" })
				] }),
				u && /*#__PURE__*/ (0, V.jsx)(K, { pendingTransaction: u })
			] }),
			o && /*#__PURE__*/ (0, V.jsx)(r, {
				theme: l?.appearance.palette.colorScheme,
				onClick: o,
				children: "Choose another method"
			}),
			/*#__PURE__*/ (0, V.jsx)(x, {
				onClick: a,
				children: "Cancel"
			}),
			/*#__PURE__*/ (0, V.jsx)(y, {})
		] });
		default: return null;
	}
}, X = (e) => z(e) ? {
	isBlocking: !0,
	error: Error("You have exceeded the maximum number of attempts. Please close this window and try again in 10 seconds.")
} : B(e) ? {
	isBlocking: !1,
	error: Error("The code you entered is not valid")
} : R(e) ? {
	isBlocking: !0,
	error: Error("You have exceeded the time limit for code entry. Please try again in 30 seconds.")
} : (console.error(e), {
	isBlocking: !1,
	error: Error("Something went wrong.")
});
export { X as i, J as n, Y as r, G as t };
