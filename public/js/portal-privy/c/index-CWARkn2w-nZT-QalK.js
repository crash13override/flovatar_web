import { t as e } from "./jsx-runtime-DGf0nAQJ.js";
import { s as t } from "./Loader-UAZqxsnw-C--mkuMa.js";
// node_modules/@privy-io/react-auth/dist/esm/index-CWARkn2w.mjs
var n = e(), r = ({ size: e, centerIcon: t }) => /*#__PURE__*/ (0, n.jsx)(i, {
	$size: e,
	children: /*#__PURE__*/ (0, n.jsxs)(a, { children: [
		/*#__PURE__*/ (0, n.jsx)(s, {}),
		/*#__PURE__*/ (0, n.jsx)(c, {}),
		t ? /*#__PURE__*/ (0, n.jsx)(o, { children: t }) : null
	] })
}), i = t.div`
  --spinner-size: ${(e) => e.$size ? e.$size : "96px"};

  display: inline-flex;
  justify-content: center;
  align-items: center;

  @media all and (display-mode: standalone) {
    margin-bottom: 30px;
  }
`, a = t.div`
  position: relative;
  height: var(--spinner-size);
  width: var(--spinner-size);

  opacity: 1;
  animation: fadein 200ms ease;
`, o = t.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  svg,
  img {
    width: calc(var(--spinner-size) * 0.4);
    height: calc(var(--spinner-size) * 0.4);
    border-radius: var(--privy-border-radius-full);
  }
`, s = t.div`
  position: absolute;
  inset: 0;
  width: var(--spinner-size);
  height: var(--spinner-size);

  && {
    border: 4px solid var(--privy-color-border-default);
    border-radius: 50%;
  }
`, c = t.div`
  position: absolute;
  inset: 0;
  width: var(--spinner-size);
  height: var(--spinner-size);
  animation: spin 1200ms linear infinite;

  && {
    border: 4px solid;
    border-color: var(--privy-color-icon-subtle) transparent transparent transparent;
    border-radius: 50%;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
export { r as t };
