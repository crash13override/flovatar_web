import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { s as t } from "./Loader-UAZqxsnw-C--mkuMa.js";
// node_modules/@privy-io/react-auth/dist/esm/ScreenHeader-CHmc4-Lu.mjs
var n = e(), r = ({ title: e, description: t, children: r, ...i }) => /*#__PURE__*/ (0, n.jsx)(a, {
	...i,
	children: /*#__PURE__*/ (0, n.jsxs)(n.Fragment, { children: [
		/*#__PURE__*/ (0, n.jsx)("h3", { children: e }),
		typeof t == "string" ? /*#__PURE__*/ (0, n.jsx)("p", { children: t }) : t,
		r
	] })
});
t(r)`
  margin-bottom: 24px;
`;
var i = ({ title: e, description: t, icon: r, children: i, ...a }) => /*#__PURE__*/ (0, n.jsxs)(o, {
	...a,
	children: [
		r || null,
		/*#__PURE__*/ (0, n.jsx)("h3", { children: e }),
		t && typeof t == "string" ? /*#__PURE__*/ (0, n.jsx)("p", { children: t }) : t,
		i
	]
}), a = t.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
  gap: 8px;
  width: 100%;
  margin-bottom: 24px;

  && h3 {
    font-size: 17px;
    color: var(--privy-color-foreground);
  }

  /* Sugar assuming children are paragraphs. Otherwise, handling styling on your own */
  && p {
    color: var(--privy-color-foreground-2);
    font-size: 14px;
  }
`, o = t(a)`
  align-items: center;
  text-align: center;
  gap: 16px;

  h3 {
    margin-bottom: 24px;
  }
`;
export { i as n, r as t };
