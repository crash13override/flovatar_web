import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./ArrowsRightLeftIcon-wNzEFLor.js";
import { t as i } from "./CheckCircleIcon-XqJ93f9g.js";
import { i as a, s as o, t as s } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { l as c, r as l, t as u } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { r as d } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { _ as f, st as p } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as m } from "./analytics-mkkvFRju-5Ahnq19M.js";
import { m as h } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
// node_modules/@privy-io/react-auth/dist/esm/CoinbaseOnrampStatusScreen-Cjkq3HJn.mjs
var g = n(), _ = /* @__PURE__ */ e(t(), 1), v = "If you've completed your purchase in Coinbase, your funds are on the way and may take a few minutes to appear.", y = { component: () => {
	let { data: e, setModalData: t, navigate: n, navigateBack: r } = f(), { closePrivyModal: i, createAnalyticsEvent: a, client: o } = p(), [s, c] = (0, _.useState)("pending-in-flow"), [d, h] = (0, _.useState)(!1), v = (0, _.useRef)(0), y = {
		...e?.funding,
		showAlternateFundingMethod: !0
	};
	y.usingDefaultFundingMethod &&= !1;
	let { partnerUserId: b, popup: S } = e?.coinbaseOnrampStatus ?? {};
	return (0, _.useEffect)((() => {
		if (s === "pending-in-flow" || s === "pending-after-flow") {
			let r = setInterval((async () => {
				if (b) try {
					let { status: r } = await o.getCoinbaseOnRampStatus({ partnerUserId: b });
					if (r === "success") return void c("success");
					if (r === "failure") throw Error("There was an error completing Coinbase Onramp flow.");
					if (v.current >= 3) return t({
						funding: y,
						solanaFundingData: e?.solanaFundingData
					}), void n("FundingMethodSelectionScreen");
					S?.closed && (v.current += 1, c("pending-after-flow"));
				} catch (r) {
					console.error(r), c("error"), a({
						eventName: m,
						payload: {
							status: "failure",
							provider: "coinbase-onramp",
							error: r.message
						}
					}), t({
						funding: {
							...y,
							errorMessage: "Something went wrong adding funds. Please try again or use another method."
						},
						solanaFundingData: e?.solanaFundingData
					}), n("FundingMethodSelectionScreen");
				}
			}), 1500);
			return () => clearInterval(r);
		}
	}), [
		b,
		S,
		s
	]), (0, _.useEffect)((() => {
		let e = setTimeout((() => h(!0)), 3e4);
		return () => clearTimeout(e);
	}), []), /*#__PURE__*/ (0, g.jsxs)(g.Fragment, { children: [
		/*#__PURE__*/ (0, g.jsx)(u, {
			title: "Fund account",
			backFn: () => {
				t({
					funding: y,
					solanaFundingData: e?.solanaFundingData
				}), r();
			}
		}, "header"),
		/*#__PURE__*/ (0, g.jsx)(x, {
			status: s,
			hasPendingTimedOut: d,
			onClickCta: i
		}),
		/*#__PURE__*/ (0, g.jsx)(l, {})
	] });
} }, b = (e, t) => {
	switch (e) {
		case "success": return {
			title: "You've funded your account!",
			body: "It may take a few minutes for the assets to appear.",
			cta: "Continue"
		};
		case "pending-after-flow": return {
			title: "In progress",
			body: t ? v : "Almost done. Retrieving transaction status from Coinbase",
			cta: "Done"
		};
		case "error":
		case "pending-in-flow": return {
			title: "In progress",
			body: t ? v : "Go back to Coinbase Onramp to finish funding your account.",
			cta: "Done"
		};
	}
}, x = ({ status: e, hasPendingTimedOut: t, onClickCta: n }) => {
	let { title: r, body: i, cta: a } = (0, _.useMemo)((() => b(e, t)), [e, t]);
	/*#__PURE__*/ return (0, g.jsxs)(g.Fragment, { children: [/*#__PURE__*/ (0, g.jsxs)(T, { children: [/*#__PURE__*/ (0, g.jsx)(C, { isSucccess: e === "success" }), /*#__PURE__*/ (0, g.jsxs)(d, { children: [/*#__PURE__*/ (0, g.jsx)("h3", { children: r }), /*#__PURE__*/ (0, g.jsx)(w, { children: i })] })] }), a && /*#__PURE__*/ (0, g.jsx)(c, {
		onClick: n,
		children: a
	})] });
}, S = (e) => e ? i : () => /*#__PURE__*/ (0, g.jsx)(r, {
	width: "3rem",
	height: "3rem",
	style: {
		backgroundColor: "var(--privy-color-foreground-4)",
		color: "var(--privy-color-background)",
		borderRadius: "100%",
		padding: "0.5rem",
		margin: "0.5rem"
	}
}), C = ({ isSucccess: e }) => {
	if (!e) {
		let e = "var(--privy-color-foreground-4)";
		/*#__PURE__*/ return (0, g.jsxs)("div", {
			style: { position: "relative" },
			children: [
				/*#__PURE__*/ (0, g.jsx)(s, {
					color: e,
					style: { position: "absolute" }
				}),
				/*#__PURE__*/ (0, g.jsx)(a, { color: e }),
				/*#__PURE__*/ (0, g.jsx)(h, { style: {
					position: "absolute",
					width: "2.8rem",
					height: "2.8rem",
					top: "1.2rem",
					left: "1.2rem"
				} })
			]
		});
	}
	let t = S(e), n = e ? "var(--privy-color-success)" : "var(--privy-color-foreground-4)";
	/*#__PURE__*/ return (0, g.jsx)("div", {
		style: {
			borderColor: n,
			display: "flex",
			justifyContent: "center",
			alignItems: "center",
			borderRadius: "100%",
			borderWidth: 2,
			padding: "0.5rem",
			marginBottom: "0.5rem"
		},
		children: t && /*#__PURE__*/ (0, g.jsx)(t, {
			width: "4rem",
			height: "4rem",
			color: n
		})
	});
}, w = o.p`
  font-size: 1rem;
  color: var(--privy-color-foreground-3);
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`, T = o.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-left: 1.75rem;
  margin-right: 1.75rem;
  padding: 2rem 0;
`;
export { y as CoinbaseOnrampStatusScreen, y as default, v as PENDING_TIMED_OUT_BODY, b as getStatusCopy };
