import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { t } from "./dist-DLpriDVM.js";
import { n } from "./jsx-runtime-DGf0nAQJ.js";
import { J as r, K as i, Q as a, _ as o, st as s, z as c } from "./user-BZiv2Qhr-HPXqvCkM.js";
import "./analytics-mkkvFRju-5Ahnq19M.js";
// node_modules/@privy-io/react-auth/dist/esm/index-fP4Hx82X.mjs
var l = /* @__PURE__ */ e(n(), 1), u = "moonpay";
function d(e) {
	return parseFloat(e);
}
function f(e, n = !1) {
	let [d, f] = (0, l.useState)(null), { createAnalyticsEvent: p } = s(), { data: m, navigate: h, setModalData: g } = o(), _ = m?.funding, v = (0, l.useRef)(0);
	return (0, l.useEffect)((() => {
		let o = setInterval((async () => {
			if (e) try {
				let [s] = await async function(e, n) {
					return t(`${n ? r : i}/transactions/ext/${e}`, { query: { apiKey: n ? c : a } });
				}(e, n), l = s.status === "waitingAuthorization" && s.paymentMethod === "credit_debit_card" ? "pending" : s.status;
				if ([
					"failed",
					"completed",
					"awaitingAuthorization"
				].includes(l) && (p({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						status: l,
						provider: u,
						paymentMethod: s.paymentMethod,
						cardPaymentType: s.cardPaymentType,
						currency: s.currency?.code,
						baseCurrencyAmount: s.baseCurrencyAmount,
						quoteCurrencyAmount: s.quoteCurrencyAmount,
						feeAmount: s.feeAmount,
						extraFeeAmount: s.extraFeeAmount,
						networkFeeAmount: s.networkFeeAmount,
						isSandbox: n
					}
				}), clearInterval(o)), l === "failed" || l === "serviceFailure") return g({
					funding: {
						..._,
						errorMessage: "Something went wrong adding funds from Moonpay. Please try again or use another method to fund your wallet."
					},
					solanaFundingData: m?.solanaFundingData
				}), void h("FundingMethodSelectionScreen");
				f(l);
			} catch (e) {
				e.response?.status !== 404 && (v.current += 1), v.current >= 3 && (p({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						status: "serviceFailure",
						provider: u
					}
				}), clearInterval(o), g({
					funding: {
						..._,
						errorMessage: "Something went wrong adding funds from Moonpay. Please try again or use another method to fund your wallet."
					},
					solanaFundingData: m?.solanaFundingData
				}), h("FundingMethodSelectionScreen"));
			}
		}), 3e3);
		return () => clearInterval(o);
	}), [e, v]), d;
}
export { f as n, d as t };
