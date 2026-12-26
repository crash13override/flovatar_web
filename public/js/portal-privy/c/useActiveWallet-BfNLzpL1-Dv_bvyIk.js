import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { c as r, s as i } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { m as a } from "./getAddress-CHQ-dWP5.js";
import { P as o, S as s, T as c } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { f as l, it as u, k as d, st as f } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { u as p } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
// node_modules/@privy-io/react-auth/dist/esm/useActiveWallet-BfNLzpL1.mjs
var m = /* @__PURE__ */ e(t(), 1), h = n(), g = (e) => {
	let [t, n] = (0, m.useState)("auto");
	return (0, m.useEffect)((() => {
		let t = new ResizeObserver(((e) => {
			n(e[0]?.contentRect.height ?? "auto");
		}));
		return e.current && t.observe(e.current), () => {
			e.current && t.unobserve(e.current);
		};
	}), [e.current]), t;
}, _ = i.div`
  text-align: left;
  flex-grow: 1;
`, v = i.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex-grow: 1;
`, y = i.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  /* for Internet Explorer, Edge */
  -ms-overflow-style: none;

  /* for Firefox */
  scrollbar-width: none;

  /* for Chrome, Safari, and Opera */
  &::-webkit-scrollbar {
    display: none;
  }
`, b = i(y)`
  ${(e) => e.$colorScheme === "light" ? "background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;" : e.$colorScheme === "dark" ? "background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;" : void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
  max-height: 400px;
  overflow-y: auto;
  scrollbar-width: none;
  padding: 3px;
`, x = r`
  && {
    width: 100%;
    font-size: 16px;
    line-height: 24px;
    min-height: 56px;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    align-items: center;
    color: var(--privy-color-foreground);

    padding: 10px 12px;
    border: 1px solid var(--privy-color-foreground-4) !important;
    border-radius: var(--privy-border-radius-md);
    transition: background-color 200ms ease;

    cursor: pointer;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      cursor: pointer;
      background-color: var(--privy-color-background-2);
    }
  }
`, S = i.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`, C = i.button.attrs({ className: "login-method-button" })`
  ${x}
`;
i.a`
  ${x}
`;
var w = i.div`
  width: 32px;
  height: 32px;
  border-radius: ${(e) => e.$fullSize ? "0" : "4px"};
  background: ${(e) => e.$fullSize ? "transparent" : "var(--privy-color-background-2)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: ${(e) => e.$fullSize ? "32px" : "18px"};
    height: ${(e) => e.$fullSize ? "32px" : "18px"};
    color: ${(e) => e.$fullSize ? "inherit" : "var(--privy-color-icon-muted)"};
  }
`, T = i.div`
  width: 100%;
  height: 100%;
  min-height: inherit;
  display: flex;
  flex-direction: column;
  ${(e) => e.$if ? "display: none;" : ""}
`, E = i.div`
  width: 100%;
  height: 100%;
  padding: ${(e) => e.$withPadding ? "64px 0px" : "0px"};
`, D = i.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  gap: 12px;
  & h3 {
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px;
  }
  & p {
    max-width: 300px;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }
`;
async function O(e, t, n) {
	if (!t.shouldEnforceDefaultChainOnConnect) return;
	let r = Number(e.chainId.replace("eip155:", ""));
	if (!t.chains.find(((e) => e.id === r)) && (e.connectorType !== "wallet_connect_v2" || e.walletClientType !== "metamask")) {
		n?.();
		try {
			await e.switchChain(t.defaultChain.id), e.chainId = o(a(t.defaultChain.id));
		} catch {
			c.warn("Unable to switch to default chain after connect", { chainId: t.defaultChain.id });
		}
	}
}
var k = /*#__PURE__*/ (0, m.createContext)({}), A = ({ children: e }) => {
	let t = d(), [n, r] = (0, m.useState)({});
	return p("login", { onComplete: ({ loginAccount: e }) => {
		e && e.type !== "passkey" && e.type !== "cross_app" && (e.type !== "wallet" || e.walletClientType !== "privy") && (s.put(j(t.id), e.type), e.type === "wallet" ? (s.put(M(t.id), e.walletClientType), s.put(N(t.id), e.chainType), r({
			accountType: e.type,
			walletClientType: e.walletClientType,
			chainType: e.chainType
		})) : (s.del(M(t.id)), s.del(N(t.id)), r({ accountType: e.type })));
	} }), (0, m.useEffect)((() => {
		if (!t.id) return;
		let e = s.get(j(t.id)), n = s.get(M(t.id)), i = s.get(N(t.id));
		e && r(e === "wallet" ? {
			accountType: e,
			walletClientType: n,
			chainType: i
		} : { accountType: e });
	}), [t.id]), /*#__PURE__*/ (0, h.jsx)(k.Provider, {
		value: n,
		children: e
	});
}, j = (e) => `privy:${e}:recent-login-method`, M = (e) => `privy:${e}:recent-login-wallet-client`, N = (e) => `privy:${e}:recent-login-chain-type`, P = () => (0, m.useContext)(k), F = (e) => {
	p("fundWallet", e);
	let { fundWallet: t } = f();
	return { fundWallet: ({ address: e, options: n }) => t(e, n) };
};
function I(e) {
	let { logout: t } = (0, m.useContext)(l);
	return p("logout", e), { logout: t };
}
var L = u((() => ({
	isModalOpen: !1,
	resolvers: null
})));
u((() => ({})));
var R = ({ address: e, client: t, appId: n }) => {
	let r = `${t}:${e}`;
	n && s.put(z(n), r), L.setState({ wallet: r });
}, z = (e) => `privy:${e}:active-wallet-connection`;
export { S as _, w as a, T as c, v as d, y as f, g, R as h, I as i, O as l, C as m, b as n, E as o, F as p, D as r, P as s, _ as t, A as u };
