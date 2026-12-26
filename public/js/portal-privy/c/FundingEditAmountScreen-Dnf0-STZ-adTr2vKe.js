import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { d as r, r as i } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as a } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { t as o } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as s } from "./index-CWARkn2w-nZT-QalK.js";
import { t as c } from "./Title-BnzYV3Is-Dms0zHVF.js";
import { _ as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as u } from "./useGetTokenPrice-BI1Qc_Tm-BI-tqHmr.js";
import { a as d } from "./ethers-P9w5yygA-DRgPCHlZ.js";
import { a as f, c as p, n as m, r as h, t as g } from "./styles-BhovKzpI-ti3b5YE7.js";
// node_modules/@privy-io/react-auth/dist/esm/FundingEditAmountScreen-Dnf0-STZ.mjs
var _ = n(), v = /* @__PURE__ */ e(t(), 1), y = { component: () => {
	let { data: e, setModalData: t } = l(), n = e?.funding, y = n.chainType === "solana", b = (0, v.useRef)(null), { tokenPrice: x } = u(y ? "solana" : n.chain.id), S = y ? void 0 : n, C = !(!S?.erc20Address || S?.erc20ContractInfo), w = y ? n.isUSDC ? "USDC" : "SOL" : n.erc20Address ? n.erc20ContractInfo?.symbol : n.chain.nativeCurrency.symbol || "ETH", T = parseFloat(n.amount), E = !isNaN(T) && T > 0, D = x ? d(n.amount, x) : void 0;
	/*#__PURE__*/ return (0, _.jsxs)(_.Fragment, { children: [
		/*#__PURE__*/ (0, _.jsx)(o, {}),
		/*#__PURE__*/ (0, _.jsx)(c, { children: "Confirm or edit amount" }),
		/*#__PURE__*/ (0, _.jsxs)(a, {
			style: { marginTop: "32px" },
			children: [/*#__PURE__*/ (0, _.jsx)(g, { children: C ? /*#__PURE__*/ (0, _.jsx)(s, { size: "50px" }) : /*#__PURE__*/ (0, _.jsxs)(_.Fragment, { children: [/*#__PURE__*/ (0, _.jsxs)(p, {
				onClick: () => b.current?.focus(),
				children: [/*#__PURE__*/ (0, _.jsx)(h, {
					ref: b,
					value: n.amount,
					onChange: (r) => {
						let i = r.target.value;
						/^[0-9.]*$/.test(i) && i.split(".").length - 1 <= 1 && t({
							...e,
							funding: {
								...n,
								amount: i
							},
							solanaFundingData: e?.solanaFundingData ? {
								...e.solanaFundingData,
								amount: i
							} : void 0
						});
					}
				}), /*#__PURE__*/ (0, _.jsx)(m, { children: w })]
			}), !S?.erc20Address && !(y && n.isUSDC) && /*#__PURE__*/ (0, _.jsx)(f, { children: D && E ? `${D} USD` : "" })] }) }), /*#__PURE__*/ (0, _.jsx)(r, {
				style: { marginTop: "1rem" },
				disabled: !E,
				onClick: n.onContinueWithExternalWallet,
				children: "Continue"
			})]
		}),
		/*#__PURE__*/ (0, _.jsx)(i, {})
	] });
} };
export { y as FundingAmountEditScreen, y as default };
