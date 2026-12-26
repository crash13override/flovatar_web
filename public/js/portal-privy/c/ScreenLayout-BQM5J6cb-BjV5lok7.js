import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { s as t } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { i as n } from "./Screen-BtnmuRv2-0ezmJTxB.js";
// node_modules/@privy-io/react-auth/dist/esm/ScreenLayout-BQM5J6cb.mjs
var r = e(), i = ({ primaryCta: e, secondaryCta: i, helpText: a, footerText: o, watermark: s = !0, children: c, ...l }) => {
	let u = e || i ? /*#__PURE__*/ (0, r.jsxs)(r.Fragment, { children: [e && (() => {
		let { label: n, ...i } = e, a = i.variant || "primary";
		/*#__PURE__*/ return (0, r.jsx)(t, {
			...i,
			variant: a,
			style: {
				width: "100%",
				...i.style
			},
			children: n
		});
	})(), i && (() => {
		let { label: e, ...n } = i, a = n.variant || "secondary";
		/*#__PURE__*/ return (0, r.jsx)(t, {
			...n,
			variant: a,
			style: {
				width: "100%",
				...n.style
			},
			children: e
		});
	})()] }) : null;
	/*#__PURE__*/ return (0, r.jsxs)(n, {
		id: l.id,
		className: l.className,
		children: [
			/*#__PURE__*/ (0, r.jsx)(n.Header, { ...l }),
			c ? /*#__PURE__*/ (0, r.jsx)(n.Body, { children: c }) : null,
			a || u || s ? /*#__PURE__*/ (0, r.jsxs)(n.Footer, { children: [
				a ? /*#__PURE__*/ (0, r.jsx)(n.HelpText, { children: a }) : null,
				u ? /*#__PURE__*/ (0, r.jsx)(n.Actions, { children: u }) : null,
				s ? /*#__PURE__*/ (0, r.jsx)(n.Watermark, {}) : null
			] }) : null,
			o ? /*#__PURE__*/ (0, r.jsx)(n.FooterText, { children: o }) : null
		]
	});
};
export { i as t };
