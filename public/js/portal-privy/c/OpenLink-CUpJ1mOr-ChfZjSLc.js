import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { s as r } from "./Loader-UAZqxsnw-C--mkuMa.js";
// node_modules/@privy-io/react-auth/dist/esm/OpenLink-CUpJ1mOr.mjs
var i = n(), a = /* @__PURE__ */ e(t(), 1), o = (e) => {
	let [t, n] = (0, a.useState)(!1);
	/*#__PURE__*/ return (0, i.jsx)(s, {
		color: e.color,
		href: e.url,
		target: "_blank",
		rel: "noreferrer noopener",
		onClick: () => {
			n(!0), setTimeout((() => n(!1)), 1500);
		},
		justOpened: t,
		children: e.text
	});
}, s = r.a`
  display: flex;
  align-items: center;
  gap: 6px;

  && {
    margin: 8px 2px;
    font-size: 14px;
    color: ${(e) => e.justOpened ? "var(--privy-color-foreground)" : e.color || "var(--privy-color-foreground-3)"};
    font-weight: ${(e) => e.justOpened ? 500 : "normal"};
    transition: color 350ms ease;

    :focus,
    :active {
      background-color: transparent;
      border: none;
      outline: none;
      box-shadow: none;
    }

    :hover {
      color: ${(e) => e.justOpened ? "var(--privy-color-foreground)" : "var(--privy-color-foreground-2)"};
    }

    :active {
      color: var(--privy-color-foreground);
      font-weight: 500;
    }

    @media (max-width: 440px) {
      margin: 12px 2px;
    }
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;
export { o as t };
