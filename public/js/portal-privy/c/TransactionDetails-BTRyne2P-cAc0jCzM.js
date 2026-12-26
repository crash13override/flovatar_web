import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { s as r } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { i, r as a, t as o } from "./WalletLink-CDGnnJuc-BlXnB0j0.js";
import { i as s } from "./ethers-P9w5yygA-DRgPCHlZ.js";
import { t as c } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { t as l } from "./ChevronDownIcon-BA7P6nz9.js";
import { k as u } from "./user-BZiv2Qhr-HPXqvCkM.js";
// node_modules/@privy-io/react-auth/dist/esm/TransactionDetails-BTRyne2P.mjs
var d = n(), f = /* @__PURE__ */ e(t(), 1), p = ({ label: e, children: t, valueStyles: n }) => /*#__PURE__*/ (0, d.jsxs)(m, { children: [/*#__PURE__*/ (0, d.jsx)("div", { children: e }), /*#__PURE__*/ (0, d.jsx)(h, {
	style: { ...n },
	children: t
})] }), m = r.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  > :first-child {
    color: var(--privy-color-foreground-3);
    text-align: left;
  }

  > :last-child {
    color: var(--privy-color-foreground-2);
    text-align: right;
  }
`, h = r.div`
  font-size: 14px;
  line-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-2);
  padding: 4px 8px;
`, g = ({ gas: e, tokenPrice: t, tokenSymbol: n }) => /*#__PURE__*/ (0, d.jsxs)(c, {
	style: { paddingBottom: "12px" },
	children: [/*#__PURE__*/ (0, d.jsxs)(v, { children: [/*#__PURE__*/ (0, d.jsx)(b, { children: "Est. Fees" }), /*#__PURE__*/ (0, d.jsx)("div", { children: /*#__PURE__*/ (0, d.jsx)(a, {
		weiQuantities: [BigInt(e)],
		tokenPrice: t,
		tokenSymbol: n
	}) })] }), t && /*#__PURE__*/ (0, d.jsx)(y, { children: `${s(BigInt(e), n)}` })]
}), _ = ({ value: e, gas: t, tokenPrice: n, tokenSymbol: r }) => {
	let i = BigInt(e ?? 0) + BigInt(t);
	/*#__PURE__*/ return (0, d.jsxs)(c, { children: [/*#__PURE__*/ (0, d.jsxs)(v, { children: [/*#__PURE__*/ (0, d.jsx)(b, { children: "Total (including fees)" }), /*#__PURE__*/ (0, d.jsx)("div", { children: /*#__PURE__*/ (0, d.jsx)(a, {
		weiQuantities: [BigInt(e || 0), BigInt(t)],
		tokenPrice: n,
		tokenSymbol: r
	}) })] }), n && /*#__PURE__*/ (0, d.jsx)(y, { children: s(i, r) })] });
}, v = r.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-top: 4px;
`, y = r.div`
  display: flex;
  flex-direction: row;
  height: 12px;

  font-size: 12px;
  line-height: 12px;
  color: var(--privy-color-foreground-3);
  font-weight: 400;
`, b = r.div`
  font-size: 14px;
  line-height: 22.4px;
  font-weight: 400;
`, x = /*#__PURE__*/ (0, f.createContext)(void 0), S = /*#__PURE__*/ (0, f.createContext)(void 0), C = ({ defaultValue: e, children: t }) => {
	let [n, r] = (0, f.useState)(e || null);
	/*#__PURE__*/ return (0, d.jsx)(x.Provider, {
		value: {
			activePanel: n,
			togglePanel: (e) => {
				r(n === e ? null : e);
			}
		},
		children: /*#__PURE__*/ (0, d.jsx)(O, { children: t })
	});
}, w = ({ value: e, children: t }) => {
	let { activePanel: n, togglePanel: r } = (0, f.useContext)(x), i = n === e;
	/*#__PURE__*/ return (0, d.jsx)(S.Provider, {
		value: {
			onToggle: () => r(e),
			value: e
		},
		children: /*#__PURE__*/ (0, d.jsx)(M, {
			isActive: i ? "true" : "false",
			"data-open": String(i),
			children: t
		})
	});
}, T = ({ children: e }) => {
	let { activePanel: t } = (0, f.useContext)(x), { onToggle: n, value: r } = (0, f.useContext)(S), i = t === r;
	/*#__PURE__*/
	return (0, d.jsxs)(d.Fragment, { children: [/*#__PURE__*/ (0, d.jsxs)(k, {
		onClick: n,
		"data-open": String(i),
		children: [/*#__PURE__*/ (0, d.jsx)(j, { children: e }), /*#__PURE__*/ (0, d.jsx)(F, {
			isactive: i ? "true" : "false",
			children: /*#__PURE__*/ (0, d.jsx)(l, {
				height: "16px",
				width: "16px",
				strokeWidth: "2"
			})
		})]
	}), /*#__PURE__*/ (0, d.jsx)(A, {})] });
}, E = ({ children: e }) => {
	let { activePanel: t } = (0, f.useContext)(x), { value: n } = (0, f.useContext)(S);
	/*#__PURE__*/ return (0, d.jsx)(N, {
		"data-open": String(t === n),
		children: /*#__PURE__*/ (0, d.jsx)(P, { children: e })
	});
}, D = ({ children: e }) => {
	let { activePanel: t } = (0, f.useContext)(x), { value: n } = (0, f.useContext)(S);
	/*#__PURE__*/ return (0, d.jsx)(P, { children: typeof e == "function" ? e({ isActive: t === n }) : e });
}, O = r.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
`, k = r.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  cursor: pointer;
  padding-bottom: 8px;
`, A = r.div`
  width: 100%;

  && {
    border-top: 1px solid;
    border-color: var(--privy-color-foreground-4);
  }
  padding-bottom: 12px;
`, j = r.div`
  font-size: 14px;
  font-weight: 500;
  line-height: 19.6px;
  width: 100%;
  padding-right: 8px;
`, M = r.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  padding: 12px;

  && {
    border: 1px solid;
    border-color: var(--privy-color-foreground-4);
    border-radius: var(--privy-border-radius-md);
  }
`, N = r.div`
  position: relative;
  overflow: hidden;
  transition: max-height 25ms ease-out;

  &[data-open='true'] {
    max-height: 700px;
  }

  &[data-open='false'] {
    max-height: 0;
  }
`, P = r.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  min-height: 1px;
`, F = r.div`
  transform: ${(e) => e.isactive === "true" ? "rotate(180deg)" : "rotate(0deg)"};
`, I = ({ from: e, to: t, txn: n, transactionInfo: r, tokenPrice: a, gas: s, tokenSymbol: c }) => {
	let l = BigInt(n?.value || 0);
	/*#__PURE__*/
	return (0, d.jsx)(C, {
		...u().render.standalone ? { defaultValue: "details" } : {},
		children: /*#__PURE__*/ (0, d.jsxs)(w, {
			value: "details",
			children: [
				/*#__PURE__*/ (0, d.jsx)(T, { children: /*#__PURE__*/ (0, d.jsxs)(L, { children: [/*#__PURE__*/ (0, d.jsx)("div", { children: r?.title || "Details" }), /*#__PURE__*/ (0, d.jsx)(R, { children: /*#__PURE__*/ (0, d.jsx)(i, {
					weiQuantities: [l],
					tokenPrice: a,
					tokenSymbol: c
				}) })] }) }),
				/*#__PURE__*/ (0, d.jsxs)(E, { children: [
					/*#__PURE__*/ (0, d.jsx)(p, {
						label: "From",
						children: /*#__PURE__*/ (0, d.jsx)(o, {
							walletAddress: e,
							chainId: n.chainId || 1,
							chainType: "ethereum"
						})
					}),
					/*#__PURE__*/ (0, d.jsx)(p, {
						label: "To",
						children: /*#__PURE__*/ (0, d.jsx)(o, {
							walletAddress: t,
							chainId: n.chainId || 1,
							chainType: "ethereum"
						})
					}),
					r && r.action && /*#__PURE__*/ (0, d.jsx)(p, {
						label: "Action",
						children: r.action
					}),
					s && /*#__PURE__*/ (0, d.jsx)(g, {
						value: n.value,
						gas: s,
						tokenPrice: a,
						tokenSymbol: c
					})
				] }),
				/*#__PURE__*/ (0, d.jsx)(D, { children: ({ isActive: e }) => /*#__PURE__*/ (0, d.jsx)(_, {
					value: n.value,
					displayFee: e,
					gas: s || "0x0",
					tokenPrice: a,
					tokenSymbol: c
				}) })
			]
		})
	});
}, L = r.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`, R = r.div`
  flex-shrink: 0;
  padding-left: 8px;
`;
export { I as t };
