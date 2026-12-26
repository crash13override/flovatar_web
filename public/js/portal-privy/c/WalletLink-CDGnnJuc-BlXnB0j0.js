import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { s as t } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { C as n } from "./AbiItem-DqXzfrn1.js";
import { i as r, n as i, o as a, r as o } from "./ethers-P9w5yygA-DRgPCHlZ.js";
import { t as s } from "./getFormattedUsdFromLamports-De3U9GlO-CnP_X-cG.js";
import { n as c } from "./transaction-BNTP-bFm-Ty5jzsSq.js";
import { d as l } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
// node_modules/@privy-io/react-auth/dist/esm/WalletLink-CDGnnJuc.mjs
var u = e(), d = ({ weiQuantities: e, tokenPrice: t, tokenSymbol: n }) => {
	let o = i(e), s = t ? a(o, t) : void 0, c = r(o, n);
	/*#__PURE__*/ return (0, u.jsx)(m, { children: s || c });
}, f = ({ weiQuantities: e, tokenPrice: t, tokenSymbol: n }) => {
	let o = i(e), s = t ? a(o, t) : void 0, c = r(o, n);
	/*#__PURE__*/ return (0, u.jsx)(m, { children: s ? /*#__PURE__*/ (0, u.jsxs)(u.Fragment, { children: [/*#__PURE__*/ (0, u.jsx)(h, { children: "USD" }), s === "<$0.01" ? /*#__PURE__*/ (0, u.jsxs)(_, { children: [/*#__PURE__*/ (0, u.jsx)(g, { children: "<" }), "$0.01"] }) : s] }) : c });
}, p = ({ quantities: e, tokenPrice: t, tokenSymbol: r = "SOL", tokenDecimals: i = 9 }) => {
	let a = e.reduce(((e, t) => e + t), 0n), o = t && r === "SOL" && i === 9 ? s(a, t) : void 0, l = r === "SOL" && i === 9 ? c(a) : `${n(a, i)} ${r}`;
	/*#__PURE__*/ return (0, u.jsx)(m, { children: o ? /*#__PURE__*/ (0, u.jsx)(u.Fragment, { children: o === "<$0.01" ? /*#__PURE__*/ (0, u.jsxs)(_, { children: [/*#__PURE__*/ (0, u.jsx)(g, { children: "<" }), "$0.01"] }) : o }) : l });
}, m = t.span`
  font-size: 14px;
  line-height: 140%;
  display: flex;
  gap: 4px;
  align-items: center;
`, h = t.span`
  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
`, g = t.span`
  font-size: 10px;
`, _ = t.span`
  display: flex;
  align-items: center;
`;
function v(e, t) {
	return `https://explorer.solana.com/account/${e}?chain=${t}`;
}
var y = (e) => /*#__PURE__*/ (0, u.jsx)(b, {
	href: e.chainType === "ethereum" ? o(e.chainId, e.walletAddress) : v(e.walletAddress, e.chainId),
	target: "_blank",
	children: l(e.walletAddress)
}), b = t.a`
  &:hover {
    text-decoration: underline;
  }
`;
export { d as i, p as n, f as r, y as t };
