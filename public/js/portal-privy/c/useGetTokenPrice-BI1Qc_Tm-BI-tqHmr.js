import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t } from "./jsx-runtime-DGf0nAQJ.js";
import { ht as n, st as r } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as i } from "./useGetSolPrice-U8kMOjRK-DalcWQlY.js";
// node_modules/@privy-io/react-auth/dist/esm/useGetTokenPrice-BI1Qc_Tm.mjs
var a = /* @__PURE__ */ e(t(), 1);
function o(e) {
	let { tokenPrice: t, isTokenPriceLoading: o, tokenPriceError: s } = ((e) => {
		let { showFiatPrices: t, getUsdTokenPrice: i, chains: o } = r(), [s, c] = (0, a.useState)(!0), [l, u] = (0, a.useState)(void 0), [d, f] = (0, a.useState)(void 0);
		return (0, a.useEffect)((() => {
			e ||= 1;
			let r = n(o).find(((t) => t.id === Number(e)));
			(async () => {
				if (t) {
					if (!r) return c(!1), void u(Error(`Unable to fetch token price on chain id ${e}`));
					try {
						c(!0);
						let e = await i(r);
						e ? f(e) : u(Error(`Unable to fetch token price on chain id ${r.id}`));
					} catch (e) {
						u(e);
					} finally {
						c(!1);
					}
				} else c(!1);
			})();
		}), [e]), {
			tokenPrice: d,
			isTokenPriceLoading: s,
			tokenPriceError: l
		};
	})(e === "solana" ? -1 : e), { solPrice: c, isSolPriceLoading: l, solPriceError: u } = i({ enabled: e === "solana" });
	return e === "solana" ? {
		tokenPrice: c,
		isTokenPriceLoading: l,
		tokenPriceError: u
	} : {
		tokenPrice: t,
		isTokenPriceLoading: o,
		tokenPriceError: s
	};
}
export { o as t };
