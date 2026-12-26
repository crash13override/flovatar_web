import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./check-BWuWohDq.js";
import { t as i } from "./copy-BjIp762P.js";
import { s as a } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { o } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as s } from "./ErrorMessage-D8VaAP5m-H_S9qp2v.js";
import { t as c } from "./LabelXs-oqZNqbm_-Dk9uNSKL.js";
import { t as l } from "./Address-CMil2hOW-DWrsXZ_2.js";
import { t as u } from "./shared-FM0rljBt-CxWLbtwz.js";
// node_modules/@privy-io/react-auth/dist/esm/WalletInfoCard-B8sIBpRh.mjs
var d = n(), f = /* @__PURE__ */ e(t(), 1), p = a(u)`
  && {
    padding: 0.75rem;
    height: 56px;
  }
`, m = a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`, h = a.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`, g = a.div`
  font-size: 12px;
  line-height: 1rem;
  color: var(--privy-color-foreground-3);
`, _ = a(c)`
  text-align: left;
  margin-bottom: 0.5rem;
`, v = a(s)`
  margin-top: 0.25rem;
`, y = a(o)`
  && {
    gap: 0.375rem;
    font-size: 14px;
  }
`, b = ({ errMsg: e, balance: t, address: n, className: a, title: o, showCopyButton: s = !1 }) => {
	let [c, u] = (0, f.useState)(!1);
	return (0, f.useEffect)((() => {
		if (c) {
			let e = setTimeout((() => u(!1)), 3e3);
			return () => clearTimeout(e);
		}
	}), [c]), /*#__PURE__*/ (0, d.jsxs)("div", { children: [
		o && /*#__PURE__*/ (0, d.jsx)(_, { children: o }),
		/*#__PURE__*/ (0, d.jsx)(p, {
			className: a,
			$state: e ? "error" : void 0,
			children: /*#__PURE__*/ (0, d.jsxs)(m, { children: [/*#__PURE__*/ (0, d.jsxs)(h, { children: [/*#__PURE__*/ (0, d.jsx)(l, {
				address: n,
				showCopyIcon: !1
			}), t !== void 0 && /*#__PURE__*/ (0, d.jsx)(g, { children: t })] }), s && /*#__PURE__*/ (0, d.jsx)(y, {
				onClick: function(e) {
					e.stopPropagation(), navigator.clipboard.writeText(n).then((() => u(!0))).catch(console.error);
				},
				size: "sm",
				children: /*#__PURE__*/ (0, d.jsxs)(d.Fragment, c ? { children: ["Copied", /*#__PURE__*/ (0, d.jsx)(r, { size: 14 })] } : { children: ["Copy", /*#__PURE__*/ (0, d.jsx)(i, { size: 14 })] })
			})] })
		}),
		e && /*#__PURE__*/ (0, d.jsx)(v, { children: e })
	] });
};
export { b as t };
