import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { s as t } from "./Loader-UAZqxsnw-C--mkuMa.js";
// node_modules/@privy-io/react-auth/dist/esm/JsonTree-BHzNC-ic.mjs
var n = e(), r = ({ data: e }) => {
	let t = (e) => typeof e == "object" && e ? /*#__PURE__*/ (0, n.jsx)(a, { children: Object.entries(e).map((([e, r]) => /*#__PURE__*/ (0, n.jsxs)("li", { children: [
		/*#__PURE__*/ (0, n.jsxs)("strong", { children: [e, ":"] }),
		" ",
		t(r)
	] }, e))) }) : /*#__PURE__*/ (0, n.jsx)("span", { children: String(e) });
	/*#__PURE__*/ return (0, n.jsx)("div", { children: t(e) });
}, i = t.div`
  margin-top: 1.5rem;
  background-color: var(--privy-color-background-2);
  border-radius: var(--privy-border-radius-md);
  padding: 12px;
  text-align: left;
  max-height: 310px;
  overflow: scroll;
  white-space: pre-wrap;
  width: 100%;
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--privy-color-foreground);
  line-height: 1.5;

  /* hide the scrollbars */
  -ms-overflow-style: none; /* Internet Explorer 10+ */
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Safari and Chrome */
  }
`, a = t.ul`
  margin-left: 12px !important;
  white-space: nowrap;

  &:first-child {
    margin-left: 0 !important;
  }

  strong {
    font-weight: 500 !important;
  }
`, o = ({ data: e, className: t }) => /*#__PURE__*/ (0, n.jsx)(i, {
	className: t,
	children: /*#__PURE__*/ (0, n.jsx)(r, { data: e })
});
export { i as n, o as t };
