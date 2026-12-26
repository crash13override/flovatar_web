import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./check-BWuWohDq.js";
import { t as i } from "./copy-BjIp762P.js";
import { s as a } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { d as o } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { o as s } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
// node_modules/@privy-io/react-auth/dist/esm/Address-CMil2hOW.mjs
var c = n(), l = /* @__PURE__ */ e(t(), 1), u = ({ address: e, showCopyIcon: t, url: n, className: a }) => {
	let [u, m] = (0, l.useState)(!1);
	function h(t) {
		t.stopPropagation(), navigator.clipboard.writeText(e).then((() => m(!0))).catch(console.error);
	}
	return (0, l.useEffect)((() => {
		if (u) {
			let e = setTimeout((() => m(!1)), 3e3);
			return () => clearTimeout(e);
		}
	}), [u]), /*#__PURE__*/ (0, c.jsxs)(d, n ? { children: [/*#__PURE__*/ (0, c.jsx)(p, {
		title: e,
		className: a,
		href: `${n}/address/${e}`,
		target: "_blank",
		children: o(e)
	}), t && /*#__PURE__*/ (0, c.jsx)(s, {
		onClick: h,
		size: "sm",
		style: { gap: "0.375rem" },
		children: /*#__PURE__*/ (0, c.jsxs)(c.Fragment, u ? { children: ["Copied", /*#__PURE__*/ (0, c.jsx)(r, { size: 16 })] } : { children: ["Copy", /*#__PURE__*/ (0, c.jsx)(i, { size: 16 })] })
	})] } : { children: [/*#__PURE__*/ (0, c.jsx)(f, {
		title: e,
		className: a,
		children: o(e)
	}), t && /*#__PURE__*/ (0, c.jsx)(s, {
		onClick: h,
		size: "sm",
		style: {
			gap: "0.375rem",
			fontSize: "14px"
		},
		children: /*#__PURE__*/ (0, c.jsxs)(c.Fragment, u ? { children: ["Copied", /*#__PURE__*/ (0, c.jsx)(r, { size: 14 })] } : { children: ["Copy", /*#__PURE__*/ (0, c.jsx)(i, { size: 14 })] })
	})] });
}, d = a.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`, f = a.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`, p = a.a`
  font-size: 14px;
  color: var(--privy-color-foreground);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
export { u as t };
