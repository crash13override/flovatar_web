import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./hourglass-MMdNRfiq.js";
import { t as i } from "./check-BWuWohDq.js";
import { t as a } from "./createLucideIcon-ywsPumye.js";
import { t as o } from "./chevron-up-yM_QZv1J.js";
import { t as s } from "./chevron-down-Gglq6u1n.js";
import { t as c } from "./triangle-alert-B46hLiLk.js";
import { s as l } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { _ as u, a as d, b as f, g as p, h as m, n as h, s as g, t as _, v, y } from "./styles-JTXu7A1M-iB-koIw3.js";
import { t as b } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { l as x } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as S } from "./QrCode-DfzyyKYn-tzqnp3km.js";
import { a as C, c as w, d as ee, f as te, g as ne, h as T, i as E, o as D, p as O, r as k, s as A, t as j, u as M, y as N } from "./floating-ui.react-B88Lo8zn.js";
import { n as P } from "./CopyableText-CQapvaMr-D1taQMxE.js";
import { d as F } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
var I = a("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]), L = a("qr-code", [
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "3",
		rx: "1",
		key: "1tu5fj"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "16",
		y: "3",
		rx: "1",
		key: "1v8r4q"
	}],
	["rect", {
		width: "5",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "1x03jg"
	}],
	["path", {
		d: "M21 16h-3a2 2 0 0 0-2 2v3",
		key: "177gqh"
	}],
	["path", {
		d: "M21 21v.01",
		key: "ents32"
	}],
	["path", {
		d: "M12 7v3a2 2 0 0 1-2 2H7",
		key: "8crl2c"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M12 3h.01",
		key: "n36tog"
	}],
	["path", {
		d: "M12 16v.01",
		key: "133mhm"
	}],
	["path", {
		d: "M16 12h1",
		key: "1slzba"
	}],
	["path", {
		d: "M21 12v.01",
		key: "1lwtk9"
	}],
	["path", {
		d: "M12 21v-1",
		key: "1880an"
	}]
]), R = /* @__PURE__ */ e(t(), 1), z = n(), B = class extends R.Component {
	static getDerivedStateFromError() {
		return { hasError: !0 };
	}
	componentDidCatch(e, t) {
		this.props.onError(e);
	}
	componentDidUpdate(e) {
		e.resetKey !== this.props.resetKey && this.state.hasError && this.setState({ hasError: !1 });
	}
	render() {
		return this.state.hasError ? null : this.props.children;
	}
	constructor(...e) {
		super(...e), this.state = { hasError: !1 };
	}
};
function V(e, t, n) {
	let r = Number(e);
	return !Number.isFinite(r) || r === 0 ? `1 ${t} ≈ ${e} ${n}` : r >= .01 ? `1 ${t} ≈ ${H(r)} ${n}` : `${H(1 / r)} ${t} ≈ 1 ${n}`;
}
function H(e) {
	return e >= 1e3 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(e)) : e >= 100 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(e) : e >= 1 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(e) : new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(e);
}
function U(e, t) {
	let n = Number(e);
	if (!Number.isFinite(n) || n === 0) return e;
	let r = t == null ? n : n / 10 ** t;
	return r >= 1e3 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(r) : r >= 1 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(r) : r >= 1e-4 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 }).format(r) : new Intl.NumberFormat("en-US", { maximumSignificantDigits: 4 }).format(r);
}
function W({ address: e, caip2: t, config: n }) {
	for (let r of n.currencies) {
		let n = r.chains.find(((n) => n.caip2 === t && n.address.toLowerCase() === e.toLowerCase()));
		if (n) return {
			symbol: r.symbol.toUpperCase(),
			decimals: n.decimals
		};
	}
	return {
		symbol: e,
		decimals: void 0
	};
}
function G(e, t) {
	let n = t[e];
	return n?.displayName ?? n?.display_name ?? e;
}
function K(e, t) {
	return e.chains.filter(((e) => !0 === e.can_be_relay_deposit_source)).map(((e) => {
		let n = t.chains[e.caip2];
		return n ? {
			caip2: e.caip2,
			displayName: n.displayName,
			iconUrl: n.iconUrl,
			vmType: n.vmType,
			currencyAddress: e.address,
			currencyDecimals: e.decimals
		} : null;
	})).filter(((e) => e !== null));
}
function q(e, t) {
	if (!e.chains[t.destinationChain]) return `Unsupported destination chain: "${t.destinationChain}". Check that the chain is in CAIP-2 format (e.g. "eip155:8453") and is supported for deposit addresses.`;
	let n = t.destinationCurrency.toLowerCase();
	return e.currencies.some(((e) => e.chains.some(((e) => e.caip2 === t.destinationChain && e.address.toLowerCase() === n)))) ? null : `Unsupported destination currency "${t.destinationCurrency}" on chain "${t.destinationChain}". Check that this token address is supported on the specified chain.`;
}
var J = /* @__PURE__ */ new Set([
	"ROUTE_UNAVAILABLE",
	"UNEXPECTED_STATE",
	"TIMEOUT_WAITING_FOR_NEXT_ORDER",
	"TIMEOUT_ORDER_COMPLETION",
	"DEPOSIT_FAILED",
	"DEPOSIT_REFUNDED",
	"USER_EXITED",
	"AMOUNT_TOO_LOW",
	"INSUFFICIENT_LIQUIDITY",
	"UNSUPPORTED_CHAIN",
	"UNSUPPORTED_CURRENCY",
	"UNSUPPORTED_ROUTE",
	"NO_SWAP_ROUTES_FOUND",
	"NO_INTERNAL_SWAP_ROUTES_FOUND",
	"NO_QUOTES",
	"SANCTIONED_WALLET_ADDRESS",
	"REFUND_WALLET_CREATION_FAILED",
	"DEPOSIT_ADDRESSES_NOT_ENABLED",
	"NOT_AUTHENTICATED"
]);
function Y(e) {
	return J.has(e);
}
function X(e) {
	return Y(e) ? e : "UNKNOWN_ERROR";
}
var Z = ({ trackingUrl: e, onViewBlockExplorer: t, onClose: n }) => {
	let a = e && t ? () => {
		t(), window.open(e, "_blank", "noopener,noreferrer");
	} : void 0;
	/*#__PURE__*/ return (0, z.jsx)(b, {
		icon: r,
		iconVariant: "subtle",
		title: "Transfer in progress",
		subtitle: "Your deposit was received and the transfer is now processing.",
		showClose: !0,
		onClose: n,
		secondaryCta: a ? {
			label: "View on block explorer ↗",
			onClick: a
		} : void 0,
		watermark: !1,
		children: /*#__PURE__*/ (0, z.jsxs)(u, { children: [
			/*#__PURE__*/ (0, z.jsxs)(d, { children: [/*#__PURE__*/ (0, z.jsx)(p, {
				$status: "done",
				children: /*#__PURE__*/ (0, z.jsx)(i, {
					size: 14,
					color: "var(--privy-color-icon-success)",
					strokeWidth: 2
				})
			}), /*#__PURE__*/ (0, z.jsx)(h, { children: "Deposit received" })] }),
			/*#__PURE__*/ (0, z.jsx)(g, {}),
			/*#__PURE__*/ (0, z.jsxs)(d, { children: [/*#__PURE__*/ (0, z.jsx)(p, {
				$status: "active",
				children: /*#__PURE__*/ (0, z.jsx)(re, {})
			}), /*#__PURE__*/ (0, z.jsx)(h, { children: "Bridging" })] }),
			/*#__PURE__*/ (0, z.jsx)(g, {}),
			/*#__PURE__*/ (0, z.jsxs)(d, { children: [/*#__PURE__*/ (0, z.jsx)(p, { $status: "pending" }), /*#__PURE__*/ (0, z.jsx)(h, { children: "Funds arrived" })] })
		] })
	});
}, re = l.span`
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--privy-color-foreground-3);
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
function ie({ address: e, onClick: t }) {
	let [n, r] = (0, R.useState)(!1);
	/*#__PURE__*/ return (0, z.jsx)(z.Fragment, { children: n ? /*#__PURE__*/ (0, z.jsx)(ae, {
		onClick: () => r(!1),
		style: { marginTop: "1.5rem" },
		children: /*#__PURE__*/ (0, z.jsx)(S, {
			url: e,
			size: 312,
			hideLogo: !0
		})
	}) : /*#__PURE__*/ (0, z.jsxs)(oe, {
		title: "Click to copy address",
		onClick: t,
		style: { marginTop: "1.5rem" },
		children: [/*#__PURE__*/ (0, z.jsxs)(se, { children: [/*#__PURE__*/ (0, z.jsx)(ce, { children: "Deposit address" }), /*#__PURE__*/ (0, z.jsx)(le, { children: e })] }), /*#__PURE__*/ (0, z.jsx)(ue, { children: /*#__PURE__*/ (0, z.jsx)(de, {
			type: "button",
			onClick: (e) => {
				e.stopPropagation(), r(!0);
			},
			children: /*#__PURE__*/ (0, z.jsx)(L, {
				size: 16,
				color: "var(--privy-color-icon-muted)"
			})
		}) })]
	}) });
}
var ae = l.div`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  overflow: hidden;
`, oe = l.div`
  display: flex;
  border-radius: var(--privy-border-radius-md);
  background: var(--privy-color-background-clicked);
  padding: 1rem;
  cursor: pointer;
  gap: 0.5rem;
`, se = l.div`
  flex: 1;
  min-width: 0;
  text-align: left;
`, ce = l.div`
  font-size: 0.75rem;
  color: var(--privy-color-icon-muted);
  line-height: 1rem;
  margin-bottom: 0.25rem;
`, le = l.div`
  word-break: break-all;
  font-size: 0.875rem;
  font-family: ui-monospace, monospace;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--privy-color-foreground);
`, ue = l.div`
  width: 1.5rem;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  padding-top: 0.25rem;
`, de = l.button`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: none;
    background: transparent;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    border-radius: var(--privy-border-radius-xs);

    &:hover {
      background: var(--privy-color-background);
    }

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`, Q = (e) => /^0x/i.test(e) || e.length > 16;
function fe({ quote: e, selectedCurrency: t, selectedChain: n, destinationSymbol: r, destinationChainName: i, destinationAsset: a }) {
	let [l, u] = (0, R.useState)(!1), d = t.symbol.toUpperCase(), p = n.displayName, m = (0, R.useRef)(null);
	/*#__PURE__*/ return (0, z.jsxs)(pe, { children: [
		/*#__PURE__*/ (0, z.jsxs)(me, {
			onClick: (0, R.useCallback)((() => {
				let e = document.getElementById("privy-modal-content");
				e && (m.current && clearTimeout(m.current), e.style.transition = "none", m.current = setTimeout((() => {
					e.style.transition = "", m.current = null;
				}), 160)), u(((e) => !e));
			}), []),
			children: [
				/*#__PURE__*/ (0, z.jsxs)(he, { children: [t.logoURI && /*#__PURE__*/ (0, z.jsx)(_, {
					src: t.logoURI,
					alt: d,
					style: {
						width: "2rem",
						height: "2rem"
					}
				}), n.iconUrl && /*#__PURE__*/ (0, z.jsx)(ge, {
					src: n.iconUrl,
					alt: p
				})] }),
				/*#__PURE__*/ (0, z.jsxs)(_e, { children: [/*#__PURE__*/ (0, z.jsx)(ve, { children: "You send" }), /*#__PURE__*/ (0, z.jsxs)(ye, { children: [
					d,
					" on ",
					p
				] })] }),
				/*#__PURE__*/ (0, z.jsx)(be, { children: /*#__PURE__*/ (0, z.jsx)(l ? o : s, { size: 16 }) })
			]
		}),
		/*#__PURE__*/ (0, z.jsx)(Ce, {
			$expanded: l,
			children: /*#__PURE__*/ (0, z.jsx)(we, { children: /*#__PURE__*/ (0, z.jsxs)($, { children: [
				e.indicative_rate && /*#__PURE__*/ (0, z.jsxs)(f, { children: [/*#__PURE__*/ (0, z.jsx)(y, { children: "Conversion rate" }), /*#__PURE__*/ (0, z.jsxs)(v, {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "0.25rem"
					},
					children: [V(e.indicative_rate, d, r.toUpperCase()), /*#__PURE__*/ (0, z.jsx)(Te, { content: "Estimated rate based on current market conditions. Final execution price may vary depending on transfer size and routing." })]
				})] }),
				/*#__PURE__*/ (0, z.jsxs)(f, { children: [/*#__PURE__*/ (0, z.jsx)(y, { children: "Receive" }), /*#__PURE__*/ (0, z.jsxs)(v, { children: [r && !Q(r) ? r.toUpperCase() : Q(a) ? F(a) : a.toUpperCase(), i ? ` on ${i}` : ""] })] }),
				e.slippage_bps != null && /*#__PURE__*/ (0, z.jsxs)(f, { children: [/*#__PURE__*/ (0, z.jsx)(y, { children: "Max slippage" }), /*#__PURE__*/ (0, z.jsxs)(v, { children: [(e.slippage_bps / 100).toFixed(1), "%"] })] }),
				e.refund_address && /*#__PURE__*/ (0, z.jsxs)(f, { children: [/*#__PURE__*/ (0, z.jsx)(y, { children: "Refund address" }), /*#__PURE__*/ (0, z.jsx)(v, { children: /*#__PURE__*/ (0, z.jsx)(P, {
					value: e.refund_address,
					iconOnly: !0,
					iconSize: 11,
					children: F(e.refund_address, 4, 4)
				}) })] })
			] }) })
		}),
		/*#__PURE__*/ (0, z.jsxs)(xe, { children: [/*#__PURE__*/ (0, z.jsx)(c, {
			size: 16,
			color: "var(--privy-color-icon-muted)",
			style: { flexShrink: 0 }
		}), /*#__PURE__*/ (0, z.jsxs)(Se, { children: [
			"Only send ",
			/*#__PURE__*/ (0, z.jsx)("strong", { children: d }),
			" on ",
			/*#__PURE__*/ (0, z.jsx)("strong", { children: p }),
			". Other assets may be lost."
		] })] })
	] });
}
var pe = l.div`
  border-radius: var(--privy-border-radius-md);
  border: 1px solid var(--privy-color-foreground-4);
  overflow: hidden;
`, me = l.button`
  && {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--privy-color-foreground);
    outline: none;
    box-shadow: none;

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`, he = l.span`
  position: relative;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
`, ge = l(m)`
  && {
    position: absolute;
    top: -0.125rem;
    right: -0.25rem;
    width: 0.75rem;
    height: 0.75rem;
    box-sizing: content-box;
    border: 1.5px solid var(--privy-color-background);
    background-color: var(--privy-color-background);
  }
`, _e = l.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`, ve = l.span`
  font-size: 0.75rem;
  color: var(--privy-color-foreground-3);
  line-height: 1rem;
`, ye = l.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
`, be = l.span`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-clicked);
  color: var(--privy-color-foreground-3);
`, $ = l.div`
  display: flex;
  flex-direction: column;
  padding: 0 1rem 0.75rem;

  & > * {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--privy-color-foreground-4);
  }

  & > *:last-child {
    border-bottom: none;
  }
`, xe = l.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0.75rem 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--privy-border-radius-sm);
  background: var(--privy-color-background-2);
`, Se = l.span`
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-icon-muted);
  text-align: left;
`, Ce = l.div`
  display: grid;
  grid-template-rows: ${({ $expanded: e }) => e ? "1fr" : "0fr"};
  transition: grid-template-rows 150ms ease-out;
`, we = l.div`
  overflow: hidden;
`;
function Te({ content: e }) {
	let [t, n] = (0, R.useState)(!1), { refs: r, floatingStyles: i, context: a } = D({
		open: t,
		onOpenChange: n,
		placement: "top",
		whileElementsMounted: N,
		middleware: [
			T(6),
			O(),
			ne({ padding: 8 })
		]
	}), o = w(a, {
		move: !1,
		handleClose: k()
	}), s = A(a), { getReferenceProps: c, getFloatingProps: l } = M([
		o,
		s,
		E(a),
		C(a),
		ee(a, { role: "tooltip" })
	]), { isMounted: u, styles: d } = te(a, { duration: 150 });
	/*#__PURE__*/ return (0, z.jsxs)(z.Fragment, { children: [/*#__PURE__*/ (0, z.jsx)("button", {
		ref: r.setReference,
		type: "button",
		"aria-label": "More information about conversion rate",
		style: {
			display: "inline-flex",
			alignItems: "center",
			justifyContent: "center",
			padding: 0,
			border: "none",
			background: "none",
			color: "var(--privy-color-icon-muted)",
			cursor: "pointer"
		},
		...c(),
		children: /*#__PURE__*/ (0, z.jsx)(I, { size: 14 })
	}), u && /*#__PURE__*/ (0, z.jsx)(j, {
		root: document.getElementById("privy-modal-content") ?? void 0,
		children: /*#__PURE__*/ (0, z.jsx)(Ee, {
			ref: r.setFloating,
			style: {
				...i,
				...d
			},
			...l(),
			children: e
		})
	})] });
}
var Ee = l.div`
  max-width: 13rem;
  padding: 0.5rem 0.625rem;
  border-radius: var(--privy-border-radius-sm, 0.375rem);
  background: var(--privy-color-foreground);
  color: var(--privy-color-background);
  font-size: 0.6875rem;
  line-height: 1rem;
  font-weight: 400;
  text-align: left;
  z-index: 10;
`, De = ({ quote: e, selectedCurrency: t, selectedChain: n, destinationSymbol: r, destinationChainName: a, destinationAsset: o, onBack: s, onClose: c }) => {
	let [l, u] = (0, R.useState)(!1), d = t?.symbol?.toUpperCase() ?? "funds", f = n?.displayName ?? "", p = async () => {
		l || (await navigator.clipboard.writeText(e.deposit_address), u(!0), setTimeout((() => u(!1)), 2e3));
	};
	/*#__PURE__*/ return (0, z.jsxs)(b, {
		title: `Send ${d}${f ? ` on ${f}` : ""}`,
		subtitle: "Send funds to the address below. Conversion and routing handled by Relay.",
		showBack: !0,
		onBack: s,
		showClose: !0,
		onClose: c,
		watermark: !1,
		children: [
			/*#__PURE__*/ (0, z.jsx)(fe, {
				quote: e,
				selectedCurrency: t,
				selectedChain: n,
				destinationSymbol: r,
				destinationChainName: a,
				destinationAsset: o
			}),
			/*#__PURE__*/ (0, z.jsx)(ie, {
				address: e.deposit_address,
				onClick: p
			}),
			/*#__PURE__*/ (0, z.jsx)(x, {
				style: {
					marginTop: "1rem",
					marginBottom: "0.5rem",
					...l ? {
						backgroundColor: "var(--privy-color-icon-success)",
						borderColor: "var(--privy-color-icon-success)"
					} : {}
				},
				onClick: p,
				children: l ? /*#__PURE__*/ (0, z.jsxs)(z.Fragment, { children: ["Copied ", /*#__PURE__*/ (0, z.jsx)(i, {
					size: 16,
					style: { marginLeft: "0.25rem" }
				})] }) : "Copy address"
			}),
			/*#__PURE__*/ (0, z.jsx)(Oe, { children: "Routing and bridging are handled by Relay. Privy does not control execution timing, liquidity, or transaction outcomes." })
		]
	});
}, Oe = l.p`
  && {
    margin: 0.5rem 0 0;
    font-size: 0.6875rem;
    line-height: 1.125rem;
    color: var(--privy-color-icon-muted);
    text-align: center;
  }
`;
export { De as a, X as c, B as i, Z as l, K as n, G as o, W as r, U as s, q as t, L as u };
