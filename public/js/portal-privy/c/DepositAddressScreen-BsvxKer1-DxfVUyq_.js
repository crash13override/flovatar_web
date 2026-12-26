import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { _ as r, st as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { a, c as o, i as s, l as c, n as l, o as u, r as d, s as f, t as p, u as m } from "./DepositAddressAddressStepView-BLJJY4jj-BdIZCPow.js";
import { a as h, r as g, v as _ } from "./use-headless-crypto-deposit-uuX95P8P-BpGun96a.js";
import { t as v } from "./check-BWuWohDq.js";
import { t as y } from "./triangle-alert-B46hLiLk.js";
import { t as b } from "./createLucideIcon-ywsPumye.js";
import { c as x, f as S, h as C, l as w, m as T, o as E, p as D, t as O, u as k } from "./styles-JTXu7A1M-iB-koIw3.js";
import { s as A, t as j } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { t as M } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { r as N } from "./styles-BxakkdS2-BeVg2Jyh.js";
import { K as P, g as F, ot as I } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
var L = b("undo-2", [["path", {
	d: "M9 14 4 9l5-5",
	key: "102s5s"
}], ["path", {
	d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
	key: "f3b9sd"
}]]), R = n(), z = /* @__PURE__ */ e(t(), 1);
function B() {
	let { params: e, setModalState: t } = h(), { privy: n } = i(), r = function() {
		let { privy: e, refreshSessionAndUser: t } = i();
		return (0, z.useCallback)(((n, r) => r ? Promise.resolve({
			ok: !0,
			address: r
		}) : F.resolveRefundAddress({
			privy: e,
			caip2: n,
			onWalletCreated: t
		})), [e, t]);
	}(), [a, s] = (0, z.useState)(!1);
	return {
		fetchQuote: (0, z.useCallback)((async (i, a, c) => {
			if (e) {
				s(!0);
				try {
					let s = await r(i.caip2, e.refundAddress);
					if (!s.ok) return void t({
						step: "error",
						code: o(s.error)
					});
					let l = await n.fetchPrivyRoute(I, { body: {
						source_chain: i.caip2,
						source_currency: i.currencyAddress,
						destination_chain: e.destinationChain,
						destination_currency: e.destinationCurrency,
						destination_address: e.destinationAddress,
						refund_address: s.address,
						...e.slippageBps == null ? {} : { slippage_bps: e.slippageBps }
					} });
					t({
						step: "address",
						selectedCurrency: a,
						selectedChain: i,
						availableChains: c,
						quote: l
					});
				} catch (e) {
					let n = e instanceof Error ? e : Error(String(e)), r = "status" in n && typeof n.status == "number" ? n.status : void 0;
					t({
						step: "error",
						code: n instanceof P && n.code === "feature_not_enabled" ? "DEPOSIT_ADDRESSES_NOT_ENABLED" : r && r >= 500 ? "UNKNOWN_ERROR" : o(n.message),
						message: n.message
					});
				} finally {
					s(!1);
				}
			}
		}), [
			e,
			n,
			r,
			t
		]),
		isFetching: a
	};
}
function V(e, t) {
	switch (e.status) {
		case "completed": return t({
			step: "complete",
			order: e
		});
		case "refunded": return t({
			step: "refunded",
			order: e
		});
		case "failed": return t({
			step: "failed",
			order: e
		});
		case "executing": return t({
			step: "processing",
			order: e
		});
		default: return;
	}
}
var H = ({ sourceAmount: e, sourceSymbol: t, sourceChainName: n, sourceDecimals: r, destinationAmount: i, destSymbol: a, destChainName: o, destDecimals: s, onClose: c }) => /*#__PURE__*/ (0, R.jsx)(x, {
	icon: v,
	iconVariant: "success",
	title: "Transfer complete",
	subtitle: i ? `Received ${f(e, r)} ${t} on ${n} and converted it to ${f(i, s)} ${a} on ${o}. Funds are available to use.` : `Your ${t} has been received and is now available in your wallet.`,
	showClose: !0,
	onClose: c,
	primaryCta: {
		label: "Done",
		onClick: c
	},
	watermark: !1
});
function U() {
	let { state: e, configData: t, close: n } = g("complete"), { order: r } = e, { sourceSymbol: i, sourceChainName: a, sourceDecimals: o, destSymbol: s, destChainName: c, destDecimals: l } = (0, z.useMemo)((() => {
		let e = d({
			address: r.source_currency,
			caip2: r.source_chain,
			config: t
		}), n = d({
			address: r.destination_currency,
			caip2: r.destination_chain,
			config: t
		});
		return {
			sourceSymbol: e.symbol,
			sourceChainName: u(r.source_chain, t.chains),
			sourceDecimals: e.decimals,
			destSymbol: n.symbol,
			destChainName: u(r.destination_chain, t.chains),
			destDecimals: n.decimals
		};
	}), [r, t]);
	/*#__PURE__*/ return (0, R.jsx)(H, {
		sourceAmount: r.source_amount,
		sourceSymbol: i,
		sourceChainName: a,
		sourceDecimals: o,
		destinationAmount: r.destination_amount,
		destSymbol: s,
		destChainName: c,
		destDecimals: l,
		onClose: n
	});
}
function W() {
	let { modalState: e, setModalState: t, config: n, retryConfig: r, close: i, createDepositAddressEvent: a } = h();
	if (e.step !== "error") throw Error("UNEXPECTED_STATE");
	let { code: o } = e, { title: s, subtitle: c, detail: l, iconVariant: u } = ((e) => {
		switch (e) {
			case "AMOUNT_TOO_LOW": return {
				title: "Amount too low",
				subtitle: "The deposit amount is below the minimum for this route.",
				detail: "Try a larger amount or a different token.",
				iconVariant: "warning"
			};
			case "INSUFFICIENT_LIQUIDITY": return {
				title: "Insufficient liquidity",
				subtitle: "There isn't enough liquidity for this route right now.",
				detail: "Try a smaller amount or a different network.",
				iconVariant: "warning"
			};
			case "UNSUPPORTED_CHAIN": return {
				title: "Unsupported chain",
				subtitle: "Deposits from this chain type aren't supported yet. Try a different network.",
				iconVariant: "warning"
			};
			case "UNSUPPORTED_CURRENCY":
			case "UNSUPPORTED_ROUTE":
			case "ROUTE_UNAVAILABLE":
			case "NO_SWAP_ROUTES_FOUND":
			case "NO_INTERNAL_SWAP_ROUTES_FOUND":
			case "NO_QUOTES": return {
				title: "Route not available",
				subtitle: "This deposit route isn't supported right now. Try a different token or network.",
				iconVariant: "warning"
			};
			case "SANCTIONED_WALLET_ADDRESS": return {
				title: "Address restricted",
				subtitle: "This address cannot be used for deposits due to compliance restrictions.",
				iconVariant: "warning"
			};
			case "REFUND_WALLET_CREATION_FAILED": return {
				title: "Unable to set up refund address",
				subtitle: "We couldn't create a wallet to receive refunds on this chain. Please try again or select a different network.",
				iconVariant: "warning"
			};
			case "DEPOSIT_ADDRESSES_NOT_ENABLED": return {
				title: "Not enabled",
				subtitle: "Deposit addresses are not enabled for this app.",
				iconVariant: "warning"
			};
			case "NOT_AUTHENTICATED": return {
				title: "Not signed in",
				subtitle: "Please sign in to continue with your deposit.",
				iconVariant: "warning"
			};
			case "TIMEOUT_WAITING_FOR_NEXT_ORDER":
			case "TIMEOUT_ORDER_COMPLETION": return {
				title: "Taking longer than expected",
				subtitle: "Your funds are safe. The deposit is still being processed — check back later.",
				iconVariant: "subtle"
			};
			default: return {
				title: "Something went wrong",
				subtitle: "We couldn't complete your request. Please try again.",
				iconVariant: "subtle"
			};
		}
	})(o), [d, f] = (0, z.useState)(!1);
	/*#__PURE__*/ return (0, R.jsx)(x, {
		icon: y,
		iconVariant: u,
		title: s,
		subtitle: l ? `${c} ${l}` : c,
		showClose: !0,
		onClose: i,
		primaryCta: {
			label: "Try again",
			onClick: async () => {
				if (a({
					eventName: "sdk_deposit_address_action",
					payload: {
						action: "retry",
						step: "error",
						errorCode: o
					}
				}), n.status !== "ready") {
					f(!0);
					try {
						await r(), t({ step: "token" });
					} catch {
						f(!1);
					}
				} else t({ step: "token" });
			},
			loading: d
		},
		watermark: !0
	});
}
function G() {
	let { state: e, close: t, createDepositAddressEvent: n } = g("failed"), { order: r } = e;
	/*#__PURE__*/ return (0, R.jsx)(M, {
		icon: y,
		iconVariant: "error",
		title: "Transfer failed",
		subtitle: "Something went wrong processing your transfer.",
		showClose: !0,
		onClose: t,
		primaryCta: {
			label: "Done",
			onClick: t
		},
		secondaryCta: {
			label: "Learn about manual recovery",
			onClick: () => {
				n({
					eventName: "sdk_deposit_address_action",
					payload: {
						action: "link_opened",
						step: "failed",
						target: "recovery_docs"
					}
				}), window.open("https://docs.privy.io", "_blank", "noopener,noreferrer");
			}
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, R.jsxs)(K, {
			href: r.tracking_url,
			target: "_blank",
			rel: "noopener noreferrer",
			onClick: () => {
				n({
					eventName: "sdk_deposit_address_action",
					payload: {
						action: "link_opened",
						step: "failed",
						target: "relay_reference"
					}
				});
			},
			children: ["Reference: ", r.provider_request_id]
		})
	});
}
var K = A.a`
  text-align: center;
  font-size: 0.75rem;
  opacity: 0.7;
  text-decoration: underline;
  cursor: pointer;
  color: var(--privy-color-foreground-3);
`;
function q() {
	let { close: e, setModalState: t, config: n, params: r, onBack: i, createDepositAddressEvent: a } = h(), [o, s] = (0, z.useState)(!1);
	return (0, z.useEffect)((() => {
		if (o && r) {
			if (n.status === "ready") {
				let e = p(n.data, r);
				t(e ? {
					step: "error",
					code: "ROUTE_UNAVAILABLE",
					message: e
				} : { step: "token" });
			}
			n.status === "error" && t({
				step: "error",
				code: "ROUTE_UNAVAILABLE"
			});
		}
	}), [
		o,
		n,
		r,
		t
	]), /*#__PURE__*/ (0, R.jsx)(x, {
		icon: m,
		iconVariant: "subtle",
		title: "Add funds",
		subtitle: "Top up your account by sending crypto from any wallet. Conversion and routing handled by Relay.",
		showClose: !0,
		onClose: e,
		showBack: !!i,
		onBack: i ? () => {
			a({
				eventName: "sdk_deposit_address_action",
				payload: {
					action: "back",
					step: "intro"
				}
			}), i();
		} : void 0,
		primaryCta: {
			label: "Continue",
			onClick: () => {
				if (a({
					eventName: "sdk_deposit_address_action",
					payload: {
						action: "continue",
						step: "intro"
					}
				}), n.status === "ready" && r) {
					let e = p(n.data, r);
					t(e ? {
						step: "error",
						code: "ROUTE_UNAVAILABLE",
						message: e
					} : { step: "token" });
				} else n.status === "error" ? t({
					step: "error",
					code: "ROUTE_UNAVAILABLE"
				}) : s(!0);
			},
			loading: o && n.status === "loading",
			loadingText: null
		},
		watermark: !0
	});
}
function J() {
	let { state: e, setModalState: t, close: n, createDepositAddressEvent: r } = g("network"), [i, a] = (0, z.useState)(-1), { availableChains: o } = e, { confirm: s, isFetching: c } = function() {
		let e = _(), { params: t } = h(), { fetchQuote: n, isFetching: r } = B();
		return {
			confirm: (0, z.useCallback)((async (r) => {
				if (!r || !t) return;
				let i = e?.modalState;
				i && i.step === "network" && await n(r, i.selectedCurrency, i.availableChains);
			}), [
				t,
				e,
				n
			]),
			isFetching: r
		};
	}();
	/*#__PURE__*/ return (0, R.jsx)(M, {
		title: "Select network",
		eyebrow: /*#__PURE__*/ (0, R.jsxs)("span", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: "0.375rem"
			},
			children: [
				/*#__PURE__*/ (0, R.jsx)("img", {
					src: e.selectedCurrency.logoURI,
					alt: "",
					style: {
						width: "1rem",
						height: "1rem",
						borderRadius: "50%"
					}
				}),
				"Send ",
				e.selectedCurrency.symbol
			]
		}),
		showBack: !0,
		onBack: () => {
			r({
				eventName: "sdk_deposit_address_action",
				payload: {
					action: "back",
					step: "network"
				}
			}), t({ step: "token" });
		},
		showClose: !0,
		onClose: n,
		watermark: !0,
		children: /*#__PURE__*/ (0, R.jsx)(N, {
			style: {
				marginTop: "1rem",
				height: "22rem"
			},
			$colorScheme: "light",
			children: o.map(((e, t) => /*#__PURE__*/ (0, R.jsxs)(E, {
				$selected: i === t,
				disabled: c,
				onClick: () => {
					r({
						eventName: "sdk_deposit_address_action",
						payload: {
							action: "network_selected",
							step: "network",
							network: e.caip2
						}
					}), a(t), s(e);
				},
				children: [
					/*#__PURE__*/ (0, R.jsx)(C, {
						src: e.iconUrl,
						alt: e.displayName
					}),
					/*#__PURE__*/ (0, R.jsx)(k, { children: e.displayName }),
					c && t === i && /*#__PURE__*/ (0, R.jsx)(w, {})
				]
			}, e.caip2)))
		})
	});
}
function Y() {
	let { state: e, close: t, createDepositAddressEvent: n } = g("processing");
	return function({ orderId: e, enabled: t }) {
		let { privy: n } = i(), { setModalState: r } = h();
		(0, z.useEffect)((() => {
			let t = new AbortController();
			return F.waitForCompletion({
				privy: n,
				orderId: e,
				signal: t.signal
			}).then(((e) => {
				t.signal.aborted || (e.status === "success" ? V(e.order, r) : e.status === "timeout" && r({
					step: "error",
					code: "TIMEOUT_ORDER_COMPLETION"
				}));
			})), () => {
				t.abort();
			};
		}), [
			t,
			e,
			n,
			r
		]);
	}({
		orderId: e.order.id,
		enabled: !0
	}), /*#__PURE__*/ (0, R.jsx)(c, {
		trackingUrl: e.order.tracking_url,
		onViewBlockExplorer: () => {
			n({
				eventName: "sdk_deposit_address_action",
				payload: {
					action: "link_opened",
					step: "processing",
					target: "block_explorer"
				}
			});
		},
		onClose: t
	});
}
function X() {
	let { state: e, close: t, createDepositAddressEvent: n } = g("refunded"), { order: r } = e;
	/*#__PURE__*/ return (0, R.jsx)(x, {
		icon: L,
		iconVariant: "subtle",
		title: "Transfer refunded",
		subtitle: "Your transfer was received, but the swap couldn't be completed. A refund has been started automatically.",
		showClose: !0,
		onClose: t,
		primaryCta: {
			label: "Done",
			onClick: t
		},
		secondaryCta: {
			label: "View transaction details",
			onClick: () => {
				n({
					eventName: "sdk_deposit_address_action",
					payload: {
						action: "link_opened",
						step: "refunded",
						target: "transaction_details"
					}
				}), window.open(r.tracking_url, "_blank", "noopener,noreferrer");
			}
		},
		watermark: !0
	});
}
function Z() {
	let { close: e, setModalState: t, config: n, createDepositAddressEvent: r } = h(), { confirm: i, currencies: a, isFetching: o } = function() {
		let { config: e, setModalState: t } = h(), { fetchQuote: n, isFetching: r } = B(), i = e.status === "ready" ? e.data.currencies.filter(((t) => l(t, e.data).length > 0)) : [];
		return {
			confirm: (0, z.useCallback)((async (r) => {
				if (e.status !== "ready" || !r) return;
				let i = l(r, e.data);
				if (i.length !== 1) t({
					step: "network",
					selectedCurrency: r,
					availableChains: i
				});
				else {
					let e = i[0];
					await n(e, r, i);
				}
			}), [
				e,
				n,
				t
			]),
			currencies: i,
			isFetching: r
		};
	}(), [s, c] = (0, z.useState)(-1);
	/*#__PURE__*/ return (0, R.jsx)(M, {
		title: "Select token",
		subtitle: "Choose the asset you'll send.",
		showBack: !0,
		onBack: () => {
			r({
				eventName: "sdk_deposit_address_action",
				payload: {
					action: "back",
					step: "token"
				}
			}), t({ step: "intro" });
		},
		showClose: !0,
		onClose: e,
		watermark: !0,
		children: n.status === "error" ? /*#__PURE__*/ (0, R.jsx)(D, { children: /*#__PURE__*/ (0, R.jsx)(S, { children: "Failed to load tokens" }) }) : n.status === "loading" ? /*#__PURE__*/ (0, R.jsx)(D, { children: /*#__PURE__*/ (0, R.jsx)(j, {}) }) : /*#__PURE__*/ (0, R.jsx)(N, {
			style: {
				marginTop: "1rem",
				height: "22rem"
			},
			$colorScheme: "light",
			children: a.map(((e, t) => /*#__PURE__*/ (0, R.jsxs)(E, {
				$selected: s === t,
				disabled: o,
				onClick: () => {
					r({
						eventName: "sdk_deposit_address_action",
						payload: {
							action: "token_selected",
							step: "token",
							token: e.symbol
						}
					}), c(t), i(e);
				},
				children: [
					/*#__PURE__*/ (0, R.jsx)(O, {
						src: e.logoURI,
						alt: e.symbol
					}),
					/*#__PURE__*/ (0, R.jsx)(k, { children: e.name }),
					o && t === s ? /*#__PURE__*/ (0, R.jsx)(w, {}) : /*#__PURE__*/ (0, R.jsx)(T, { children: e.symbol })
				]
			}, e.symbol)))
		})
	});
}
function Q() {
	let { state: e, configData: t, setModalState: n, close: r, params: o, createDepositAddressEvent: s } = g("address"), { quote: c, selectedCurrency: l, selectedChain: f, availableChains: p } = e;
	return function({ depositAddressId: e, enabled: t, quoteCreatedAt: n }) {
		let { privy: r } = i(), { setModalState: a } = h();
		(0, z.useEffect)((() => {
			if (!e) return;
			let t = new AbortController();
			return F.waitForDeposit({
				privy: r,
				depositAddressId: e,
				quoteCreatedAt: n,
				signal: t.signal
			}).then(((e) => {
				t.signal.aborted || (e.status === "success" ? V(e.order, a) : e.status === "timeout" && a({
					step: "error",
					code: "TIMEOUT_WAITING_FOR_NEXT_ORDER"
				}));
			})), () => {
				t.abort();
			};
		}), [
			t,
			e,
			r,
			n,
			a
		]);
	}({
		depositAddressId: c.id,
		enabled: !0,
		quoteCreatedAt: c.created_at
	}), /*#__PURE__*/ (0, R.jsx)(a, {
		quote: c,
		selectedCurrency: l,
		selectedChain: f,
		destinationSymbol: (0, z.useMemo)((() => d({
			address: o.destinationCurrency,
			caip2: o.destinationChain,
			config: t
		}).symbol), [o, t]),
		destinationChainName: u(o.destinationChain, t.chains),
		destinationAsset: o.destinationCurrency,
		onBack: () => {
			s({
				eventName: "sdk_deposit_address_action",
				payload: {
					action: "back",
					step: "address"
				}
			}), n({
				step: "network",
				selectedCurrency: l,
				availableChains: p
			});
		},
		onClose: r
	});
}
function $() {
	let { modalState: e, setModalState: t } = h();
	/*#__PURE__*/ return (0, R.jsx)(s, {
		onError: (e) => t({
			step: "error",
			code: "UNEXPECTED_STATE",
			message: e.message
		}),
		resetKey: e.step,
		children: /*#__PURE__*/ (0, R.jsx)(ee, {})
	});
}
function ee() {
	let { modalState: e } = h();
	switch (e.step) {
		case "intro": /*#__PURE__*/ return (0, R.jsx)(q, {});
		case "token": /*#__PURE__*/ return (0, R.jsx)(Z, {});
		case "network": /*#__PURE__*/ return (0, R.jsx)(J, {});
		case "address": /*#__PURE__*/ return (0, R.jsx)(Q, {});
		case "processing": /*#__PURE__*/ return (0, R.jsx)(Y, {});
		case "complete": /*#__PURE__*/ return (0, R.jsx)(U, {});
		case "refunded": /*#__PURE__*/ return (0, R.jsx)(X, {});
		case "failed": /*#__PURE__*/ return (0, R.jsx)(G, {});
		case "error": /*#__PURE__*/ return (0, R.jsx)(W, {});
		default: return null;
	}
}
var te = { component: () => {
	let { onUserCloseViaDialogOrKeybindRef: e } = r(), t = _(), { close: n, config: i } = h();
	return (0, z.useEffect)((() => {
		e.current = n;
	}), [e, n]), (0, z.useEffect)((() => {
		if (i.status === "ready") {
			for (let e of i.data.currencies) new Image().src = e.logoURI;
			for (let e of Object.values(i.data.chains)) new Image().src = e.iconUrl;
		}
	}), [i]), t ? /*#__PURE__*/ (0, R.jsx)($, {}) : null;
} };
export { te as default };
