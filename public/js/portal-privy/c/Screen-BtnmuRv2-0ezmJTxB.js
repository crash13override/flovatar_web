import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { n as r, s as i } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { r as a, t as o } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as s } from "./index-CWARkn2w-nZT-QalK.js";
// node_modules/@privy-io/react-auth/dist/esm/Screen-BtnmuRv2.mjs
var c = n(), l = /* @__PURE__ */ e(t(), 1), u = i.div`
  /* spacing tokens */
  --screen-space: 16px; /* base 1x = 16 */
  --screen-space-lg: calc(var(--screen-space) * 1.5); /* 24px */

  position: relative;
  overflow: hidden;
  margin: 0 calc(-1 * var(--screen-space)); /* extends over modal padding */
  height: 100%;
  border-radius: var(--privy-border-radius-lg);
`, d = i.div`
  display: flex;
  flex-direction: column;
  gap: calc(var(--screen-space) * 1.5);
  width: 100%;
  background: var(--privy-color-background);
  padding: 0 var(--screen-space-lg) var(--screen-space);
  height: 100%;
  border-radius: var(--privy-border-radius-lg);
`, f = i.div`
  position: relative;
  display: flex;
  flex-direction: column;
`, p = i(o)`
  margin: 0 -8px;
`, m = i.div`
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;

  /* Enable scrolling */
  overflow-y: auto;

  /* Hide scrollbar but keep functionality when scrollable */
  /* Add padding for focus outline space, offset with negative margin */
  padding: 3px;
  margin: -3px;

  &::-webkit-scrollbar {
    display: none;
  }
  scrollbar-gutter: stable both-edges;
  scrollbar-width: none;
  -ms-overflow-style: none;

  /* Gradient effect for scroll indication */
  ${({ $colorScheme: e }) => e === "light" ? "background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;" : e === "dark" ? "background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;" : void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
`, h = i.div`
  display: flex;
  flex-direction: column;
  gap: var(--screen-space-lg);
  margin-top: 1.5rem;
`, g = i.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--screen-space);
`, _ = i.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`, v = i.h3`
  && {
    font-size: 20px;
    line-height: 32px;
    font-weight: 500;
    color: var(--privy-color-foreground);
    margin: 0;
  }
`, y = i.p`
  && {
    margin: 0;
    font-size: 16px;
    font-weight: 300;
    line-height: 24px;
    color: var(--privy-color-foreground);
  }
`, b = i.div`
  background: ${({ $variant: e }) => {
	switch (e) {
		case "success": return "var(--privy-color-success-bg)";
		case "warning": return "var(--privy-color-warn)";
		case "error": return "var(--privy-color-error-bg)";
		case "loading":
		case "logo": return "transparent";
		default: return "var(--privy-color-background-2)";
	}
}};

  border-radius: 50%;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
`, x = i.div`
  display: flex;
  align-items: center;
  justify-content: center;

  img,
  svg {
    max-height: 90px;
    max-width: 180px;
  }
`, S = i.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 82px;

  > div {
    position: relative;
  }

  > div > :first-child {
    position: relative;
  }

  > div > :last-child {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
`, C = ({ children: e, ...t }) => /*#__PURE__*/ (0, c.jsx)(u, { children: /*#__PURE__*/ (0, c.jsx)(d, {
	...t,
	children: e
}) }), w = i.div`
  position: absolute;
  top: 0;
  left: calc(-1 * var(--screen-space-lg));
  width: calc(100% + calc(var(--screen-space-lg) * 2));
  height: 4px;
  background: var(--privy-color-background-2);
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
  overflow: hidden;
`, T = i(a)`
  padding: 0;
  && a {
    padding: 0;
    color: var(--privy-color-foreground-3);
  }
`, E = i.div`
  height: 100%;
  width: ${({ pct: e }) => e}%;
  background: var(--privy-color-foreground-3);
  border-radius: 2px;
  transition: width 300ms ease-in-out;
`, D = ({ step: e }) => e ? /*#__PURE__*/ (0, c.jsx)(w, { children: /*#__PURE__*/ (0, c.jsx)(E, { pct: Math.min(100, e.current / e.total * 100) }) }) : null;
C.Header = ({ title: e, subtitle: t, icon: n, iconVariant: r, iconLoadingStatus: i, showBack: a, onBack: o, showInfo: s, onInfo: l, showClose: u, onClose: d, step: m, headerTitle: h, eyebrow: g, ..._ }) => /*#__PURE__*/ (0, c.jsxs)(f, {
	..._,
	children: [
		/*#__PURE__*/ (0, c.jsx)(p, {
			backFn: a ? o : void 0,
			infoFn: s ? l : void 0,
			onClose: d,
			title: h,
			eyebrow: g,
			closeable: u
		}),
		/*#__PURE__*/ (0, c.jsx)(C.Title, {
			title: e,
			subtitle: t,
			icon: n,
			iconVariant: r,
			iconLoadingStatus: i
		}),
		m && /*#__PURE__*/ (0, c.jsx)(D, { step: m })
	]
}), C.Title = ({ title: e, subtitle: t, icon: n, iconVariant: r, iconLoadingStatus: i }) => n || r || e || t ? /*#__PURE__*/ (0, c.jsxs)(g, { children: [n || r ? /*#__PURE__*/ (0, c.jsx)(C.Icon, {
	icon: n,
	variant: r,
	loadingStatus: i
}) : null, !(!e && !t) && /*#__PURE__*/ (0, c.jsxs)(_, { children: [e && /*#__PURE__*/ (0, c.jsx)(v, { children: e }), t && /*#__PURE__*/ (0, c.jsx)(y, { children: t })] })] }) : null, (C.Body = /*#__PURE__*/ l.forwardRef((({ children: e, ...t }, n) => /*#__PURE__*/ (0, c.jsx)(m, {
	ref: n,
	...t,
	children: e
})))).displayName = "Screen.Body", C.Footer = ({ children: e, ...t }) => /*#__PURE__*/ (0, c.jsx)(h, {
	id: "privy-content-footer-container",
	...t,
	children: e
}), C.Actions = ({ children: e, ...t }) => /*#__PURE__*/ (0, c.jsx)(O, {
	...t,
	children: e
}), C.HelpText = ({ children: e, ...t }) => /*#__PURE__*/ (0, c.jsx)(k, {
	...t,
	children: e
}), C.FooterText = ({ children: e, ...t }) => /*#__PURE__*/ (0, c.jsx)(A, {
	...t,
	children: e
}), C.Watermark = () => /*#__PURE__*/ (0, c.jsx)(T, {}), C.Icon = ({ icon: e, variant: t = "subtle", loadingStatus: n }) => t === "logo" && e ? /*#__PURE__*/ (0, c.jsx)(x, typeof e == "string" ? { children: /*#__PURE__*/ (0, c.jsx)("img", {
	src: e,
	alt: ""
}) } : /*#__PURE__*/ l.isValidElement(e) ? { children: e } : { children: /*#__PURE__*/ l.createElement(e) }) : t === "loading" ? e ? /*#__PURE__*/ (0, c.jsx)(S, { children: /*#__PURE__*/ (0, c.jsxs)("div", {
	style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center"
	},
	children: [/*#__PURE__*/ (0, c.jsx)(r, {
		success: n?.success,
		fail: n?.fail
	}), typeof e == "string" ? /*#__PURE__*/ (0, c.jsx)("span", { style: {
		background: `url('${e}') 0 0 / contain`,
		height: "38px",
		width: "38px",
		borderRadius: "6px",
		margin: "auto",
		backgroundSize: "contain"
	} }) : /*#__PURE__*/ l.isValidElement(e) ? /*#__PURE__*/ l.cloneElement(e, { style: {
		width: "38px",
		height: "38px"
	} }) : /*#__PURE__*/ l.createElement(e, { style: {
		width: "38px",
		height: "38px"
	} })]
}) }) : /*#__PURE__*/ (0, c.jsx)(b, {
	$variant: t,
	children: /*#__PURE__*/ (0, c.jsx)(s, { size: "64px" })
}) : /*#__PURE__*/ (0, c.jsx)(b, {
	$variant: t,
	children: e && (typeof e == "string" ? /*#__PURE__*/ (0, c.jsx)("img", {
		src: e,
		alt: "",
		style: {
			width: "32px",
			height: "32px",
			borderRadius: "6px"
		}
	}) : /*#__PURE__*/ l.isValidElement(e) ? e : /*#__PURE__*/ l.createElement(e, {
		width: 32,
		height: 32,
		stroke: (() => {
			switch (t) {
				case "success": return "var(--privy-color-icon-success)";
				case "warning": return "var(--privy-color-icon-warning)";
				case "error": return "var(--privy-color-icon-error)";
				default: return "var(--privy-color-icon-muted)";
			}
		})(),
		strokeWidth: 2
	}))
});
var O = i.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: calc(var(--screen-space) / 2);
`, k = i.div`
  && {
    margin: 0;
    width: 100%;
    text-align: center;
    color: var(--privy-color-foreground-2);
    font-size: 13px;
    line-height: 20px;

    & a {
      text-decoration: underline;
    }
  }
`, A = i.div`
  && {
    margin-top: -1rem;
    width: 100%;
    text-align: center;
    color: var(--privy-color-foreground-2);
    font-size: 0.6875rem; /* 11px */
    line-height: 1rem; /* 16px */
  }
`;
export { C as i, d as n, g as r, u as t };
