import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./check-BWuWohDq.js";
import { t as i } from "./copy-BjIp762P.js";
import { s as a } from "./Loader-UAZqxsnw-C--mkuMa.js";
// node_modules/@privy-io/react-auth/dist/esm/CopyableText-CQapvaMr.mjs
var o = n(), s = /* @__PURE__ */ e(t(), 1), c = a.button`
  display: flex;
  align-items: center;
  justify-content: end;
  gap: 0.5rem;

  && {
    color: var(--privy-color-foreground);
    font-weight: 500;
  }

  svg {
    width: 0.875rem;
    height: 0.875rem;
  }
`, l = a.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  color: var(--privy-color-foreground-2);
`, u = a(r)`
  color: var(--privy-color-icon-success);
  flex-shrink: 0;
`, d = a(i)`
  color: var(--privy-color-icon-muted);
  flex-shrink: 0;
`;
function f({ children: e, iconOnly: t, value: n, hideCopyIcon: r, onCopy: i, iconSize: a = 14, ...f }) {
	let [p, m] = (0, s.useState)(!1);
	/*#__PURE__*/ return (0, o.jsxs)(c, {
		...f,
		onClick: () => {
			navigator.clipboard.writeText(n || (typeof e == "string" ? e : "")).then((() => i?.())).catch(console.error), m(!0), setTimeout((() => m(!1)), 1500);
		},
		children: [
			e,
			" ",
			p ? /*#__PURE__*/ (0, o.jsxs)(l, { children: [
				/*#__PURE__*/ (0, o.jsx)(u, { size: a }),
				" ",
				!t && "Copied"
			] }) : !r && /*#__PURE__*/ (0, o.jsx)(d, { size: a })
		]
	});
}
var p = ({ value: e, includeChildren: t, children: n, ...r }) => {
	let [i, a] = (0, s.useState)(!1), f = () => {
		navigator.clipboard.writeText(e).catch(console.error), a(!0), setTimeout((() => a(!1)), 1500);
	};
	/*#__PURE__*/ return (0, o.jsxs)(o.Fragment, { children: [t ? /*#__PURE__*/ (0, o.jsx)(c, {
		...r,
		onClick: f,
		children: n
	}) : /*#__PURE__*/ (0, o.jsx)(o.Fragment, { children: n }), /*#__PURE__*/ (0, o.jsx)(c, {
		...r,
		onClick: f,
		children: i ? /*#__PURE__*/ (0, o.jsx)(l, { children: /*#__PURE__*/ (0, o.jsx)(u, {}) }) : /*#__PURE__*/ (0, o.jsx)(d, {})
	})] });
};
export { f as n, p as t };
