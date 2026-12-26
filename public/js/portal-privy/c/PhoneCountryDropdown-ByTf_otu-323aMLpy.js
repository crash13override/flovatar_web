import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { h as t } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
// node_modules/@privy-io/react-auth/dist/esm/PhoneCountryDropdown-ByTf_otu.mjs
var n = e(), r = ({ value: e, onChange: r, "aria-label": i }) => /*#__PURE__*/ (0, n.jsx)("select", {
	value: e,
	onChange: r,
	"aria-label": i,
	children: t.map(((e) => /*#__PURE__*/ (0, n.jsxs)("option", {
		value: e.code,
		children: [
			e.code,
			" +",
			e.callCode
		]
	}, e.code)))
});
export { r as t };
