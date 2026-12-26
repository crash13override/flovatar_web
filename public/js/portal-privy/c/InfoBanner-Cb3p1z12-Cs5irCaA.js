import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { s as r } from "./Loader-UAZqxsnw-C--mkuMa.js";
// node_modules/@heroicons/react/24/outline/esm/InformationCircleIcon.js
var i = n(), a = /* @__PURE__ */ e(t());
function o({ title: e, titleId: t, ...n }, r) {
	return /*#__PURE__*/ a.createElement("svg", Object.assign({
		xmlns: "http://www.w3.org/2000/svg",
		fill: "none",
		viewBox: "0 0 24 24",
		strokeWidth: 1.5,
		stroke: "currentColor",
		"aria-hidden": "true",
		"data-slot": "icon",
		ref: r,
		"aria-labelledby": t
	}, n), e ? /*#__PURE__*/ a.createElement("title", { id: t }, e) : null, /*#__PURE__*/ a.createElement("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
	}));
}
var s = /*#__PURE__*/ a.forwardRef(o), c = ({ children: e, theme: t, className: n }) => /*#__PURE__*/ (0, i.jsxs)(l, {
	$theme: t,
	className: n,
	children: [/*#__PURE__*/ (0, i.jsx)(s, {
		width: "16px",
		height: "16px",
		color: "var(--privy-color-foreground-2)",
		strokeWidth: 2,
		style: { flexShrink: 0 }
	}), /*#__PURE__*/ (0, i.jsx)(u, {
		$theme: t,
		children: e
	})]
}), l = r.div`
  display: flex;
  gap: 0.5rem;
  background-color: var(--privy-color-info-bg);
  border: 1px solid var(--privy-color-border-info);
  align-items: flex-start;
  padding: 0.75rem;
  border-radius: 0.5rem;
  overflow: clip;
  width: 100%;
`, u = r.div`
  color: ${(e) => e.$theme === "dark" ? "var(--privy-color-foreground-2)" : "var(--privy-color-foreground)"};
  flex: 1;
  text-align: left;

  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  font-feature-settings:
    'calt' 0,
    'kern' 0;
`;
export { c as t };
