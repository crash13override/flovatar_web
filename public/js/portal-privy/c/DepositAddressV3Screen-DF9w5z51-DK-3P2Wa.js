import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { _ as r, st as i } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { a, c as o, i as s, l as c, o as l, u } from "./DepositAddressAddressStepView-BLJJY4jj-BdIZCPow.js";
import { S as d, b as f, c as p, h as m, n as h, w as g } from "./use-headless-crypto-deposit-uuX95P8P-BpGun96a.js";
import { K as _, P as v, Y as y } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { t as b } from "./check-BWuWohDq.js";
import { t as x } from "./triangle-alert-B46hLiLk.js";
import { c as S, f as C, h as w, l as T, m as E, o as D, p as O, t as k, u as A } from "./styles-JTXu7A1M-iB-koIw3.js";
import { t as j } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { r as M } from "./styles-BxakkdS2-BeVg2Jyh.js";
import { t as N } from "./use-wallet-mfa-DlNfbrFv-BI2h29Xx.js";
import { t as ee } from "./use-sign-with-user-signer-CBBx1z2N-D-loc6lK.js";
import { t as P } from "./Loader-UAZqxsnw-C--mkuMa.js";
// node_modules/@privy-io/react-auth/dist/esm/DepositAddressV3Screen-DF9w5z51.mjs
var F = n(), I = /* @__PURE__ */ e(t(), 1);
function L() {
	let e = h(), { closePrivyModal: t, privy: n, createAnalyticsEvent: r } = i(), a = e?.flowId, o = (0, I.useMemo)((() => a ? m(r, a) : () => {}), [r, a]), s = e?.params ?? null, c = e?.config ?? { status: "loading" }, l = (0, I.useCallback)(((e) => {
		let t = R(a);
		if (!t || (d({ modalState: e }, a), t.modalState.step === e.step)) return;
		o({
			eventName: "sdk_deposit_address_step_viewed",
			payload: {
				step: e.step,
				...e.step === "error" ? { errorCode: e.code } : {}
			}
		});
		let n = g(e);
		n && o({
			eventName: "sdk_deposit_address_concluded",
			payload: n
		});
	}), [o, a]), u = (0, I.useCallback)((async () => {
		let t = e?.controller, r = e?.flowId;
		if (s && t && r && !t.signal.aborted) {
			d({ config: { status: "loading" } }, r);
			try {
				await f(n, t.signal, r);
			} catch (e) {
				if (t.signal.aborted) return;
				throw d({ config: {
					status: "error",
					error: e instanceof Error ? e : Error("Failed to load deposit config")
				} }, r), e;
			}
		}
	}), [
		s,
		n,
		e?.controller,
		e?.flowId
	]), _ = (0, I.useCallback)((() => {
		let e = R(a);
		if (!e) return;
		let { modalState: n } = e;
		if (o({
			eventName: "sdk_deposit_address_exited",
			payload: {
				step: n.step,
				...n.step === "error" ? { errorCode: n.code } : {}
			}
		}), n.step === "complete") e.onComplete("completed");
		else if (n.step === "address") o({
			eventName: "sdk_deposit_address_concluded",
			payload: {
				outcome: "address_shown",
				step: "address"
			}
		}), e.onComplete("address_shown");
		else if (n.step === "failed") e.onError(Error("DEPOSIT_FAILED"));
		else if (n.step === "error") e.onError(Error(n.code));
		else {
			let t = p({ step: n.step });
			t && o({
				eventName: "sdk_deposit_address_concluded",
				payload: t
			}), e.onError(Error("USER_EXITED"));
		}
		t({ shouldCallAuthOnSuccess: !1 });
	}), [
		a,
		t,
		o
	]);
	return {
		modalState: e?.modalState ?? { step: "intro" },
		setModalState: l,
		config: c,
		retryConfig: u,
		params: s,
		close: _,
		onBack: e?.onBack,
		createDepositAddressEvent: o
	};
}
function R(e) {
	let t = h.getState();
	return t && t.flowId === e ? t : null;
}
function z(e) {
	let { modalState: t, config: n, params: r, ...i } = L();
	if (function(e, t) {
		if (e.step !== t) throw Error("UNEXPECTED_STATE");
	}(t, e), !r || n.status !== "ready") throw Error("UNEXPECTED_STATE");
	return {
		state: t,
		configData: n.data,
		params: r,
		...i
	};
}
function B(e, t) {
	return Math.ceil(t / e);
}
function V(e, t) {
	switch (e.status) {
		case "succeeded": return {
			step: "complete",
			selectedCurrency: t.selectedCurrency,
			selectedChain: t.selectedChain,
			quote: t.quote,
			order: e
		};
		case "failed":
		case "rejected": return {
			step: "failed",
			selectedCurrency: t.selectedCurrency,
			selectedChain: t.selectedChain,
			quote: t.quote,
			order: e
		};
		case "pending": return {
			step: "processing",
			selectedCurrency: t.selectedCurrency,
			selectedChain: t.selectedChain,
			availableChains: t.availableChains,
			quote: t.quote,
			depositAddress: t.depositAddress,
			order: e
		};
		default: return e.status, {
			step: "error",
			code: "UNEXPECTED_STATE"
		};
	}
}
function H({ enabled: e }) {
	let { privy: t } = i(), { setModalState: n } = L(), { state: r, params: a } = z("address"), { walletId: o } = a, s = r.quote.created_at, c = h(((e) => e?.flowId));
	(0, I.useEffect)((() => {
		t.track({
			name: "sdk_deposit_address_order_poll_started",
			properties: {
				version: "v3",
				action: "next_order",
				walletId: o
			}
		});
		let e = new AbortController(), i = !1;
		return v({
			operation: async () => (await y.getCryptoDepositAccountNextOrder(t, {
				walletId: o,
				after: s
			})).order ?? void 0,
			until: (e) => e !== void 0,
			delay: 2e3,
			interval: 2e3,
			attempts: B(2e3, 18e5),
			signal: e.signal
		}).then(((a) => {
			if (e.signal.aborted) return;
			let s = h.getState();
			s && s.flowId === c && s.modalState.step === "address" && (i = !0, t.track({
				name: "sdk_deposit_address_order_poll_stopped",
				properties: {
					version: "v3",
					action: "next_order",
					walletId: o,
					reason: a.status === "success" && a.result ? "found" : "timeout"
				}
			}), a.status === "success" && a.result ? n(V(a.result, r)) : a.status === "max_attempts" && n({
				step: "error",
				code: "TIMEOUT_WAITING_FOR_NEXT_ORDER"
			}));
		})), () => {
			e.abort(), i || t.track({
				name: "sdk_deposit_address_order_poll_stopped",
				properties: {
					version: "v3",
					action: "next_order",
					walletId: o,
					reason: "aborted"
				}
			});
		};
	}), [
		s,
		e,
		c,
		t,
		n,
		o
	]);
}
function U() {
	let { state: e, setModalState: t, close: n, params: r, configData: i, createDepositAddressEvent: o } = z("address"), { quote: s, selectedCurrency: c, selectedChain: u, availableChains: d, depositAddress: f } = e;
	return H({ enabled: !0 }), /*#__PURE__*/ (0, F.jsx)(a, {
		quote: {
			deposit_address: f,
			indicative_rate: y.indicativeRateFromQuote(s),
			...r.slippageBps == null ? {} : { slippage_bps: r.slippageBps }
		},
		selectedCurrency: c,
		selectedChain: u,
		destinationSymbol: y.findCatalogSymbol({
			config: i,
			chain: r.destination.chain,
			asset: r.destination.asset
		}),
		destinationChainName: r.destination.chain ? l(y.resolveChainAlias(r.destination.chain), i.chains) : "",
		destinationAsset: r.destination.asset,
		onBack: () => {
			o({
				eventName: "sdk_deposit_address_action",
				payload: {
					action: "back",
					step: "address"
				}
			}), d.length === 1 ? t({ step: "token" }) : t({
				step: "network",
				selectedCurrency: c,
				availableChains: d
			});
		},
		onClose: n
	});
}
function W() {
	let { close: e } = z("complete");
	/*#__PURE__*/ return (0, F.jsx)(S, {
		icon: b,
		iconVariant: "success",
		title: "Transfer complete",
		subtitle: "Your deposit was received and the funds are now available in your wallet.",
		showClose: !0,
		onClose: e,
		primaryCta: {
			label: "Done",
			onClick: e
		},
		watermark: !1
	});
}
function G(e) {
	return {
		symbol: e.symbol,
		name: e.name,
		logoURI: e.logo_uri,
		chains: e.chains
	};
}
function K(e, t) {
	return e.chains.flatMap(((e) => {
		let n = t.chains[e.caip2];
		return n ? [{
			caip2: e.caip2,
			displayName: n.display_name,
			iconUrl: n.icon_url,
			vmType: n.vm_type,
			currencyAddress: e.address,
			currencyDecimals: e.decimals
		}] : [];
	}));
}
function q(e, t) {
	return y.filterDepositConfig(e, t).currencies.filter(((t) => K(G(t), e).length > 0)).map(G);
}
function J({ config: e, source: t }) {
	return q(e, t).length === 0 ? {
		step: "error",
		code: "ROUTE_UNAVAILABLE",
		message: "No source tokens match the provided filter"
	} : { step: "token" };
}
function Y() {
	let e = h.getState();
	return !!e && e.config.status === "ready" && q(e.config.data, e.params.source).length > 0;
}
function X() {
	let { modalState: e, setModalState: t, config: n, params: r, retryConfig: i, close: a, createDepositAddressEvent: o } = L();
	if (e.step !== "error") throw Error("UNEXPECTED_STATE");
	let { code: s } = e, { title: c, subtitle: l, detail: u, iconVariant: d } = ((e) => {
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
			default: return {
				title: "Something went wrong",
				subtitle: "We couldn't complete your request. Please try again.",
				iconVariant: "subtle"
			};
		}
	})(s), [f, p] = (0, I.useState)(!1), m = n.status !== "ready" || r != null && q(n.data, r.source).length > 0;
	/*#__PURE__*/ return (0, F.jsx)(S, {
		icon: x,
		iconVariant: d,
		title: c,
		subtitle: u ? `${l} ${u}` : l,
		showClose: !0,
		onClose: a,
		primaryCta: m ? {
			label: "Try again",
			onClick: async () => {
				if (o({
					eventName: "sdk_deposit_address_action",
					payload: {
						action: "retry",
						step: "error",
						errorCode: s
					}
				}), n.status !== "ready") {
					p(!0);
					try {
						if (await i(), Y()) return void t({ step: "token" });
					} catch {}
					p(!1);
				} else Y() && t({ step: "token" });
			},
			loading: f
		} : void 0,
		watermark: !0
	});
}
function Z() {
	let { close: e } = z("failed");
	/*#__PURE__*/ return (0, F.jsx)(j, {
		icon: x,
		iconVariant: "error",
		title: "Transfer failed",
		subtitle: "Something went wrong processing your transfer.",
		showClose: !0,
		onClose: e,
		primaryCta: {
			label: "Done",
			onClick: e
		},
		watermark: !0
	});
}
function Q() {
	let { close: e, setModalState: t, config: n, params: r, onBack: i, createDepositAddressEvent: a } = L(), [o, s] = (0, I.useState)(!1);
	return (0, I.useEffect)((() => {
		o && r && (n.status === "ready" && t(J({
			config: n.data,
			source: r.source
		})), n.status === "error" && t({
			step: "error",
			code: "ROUTE_UNAVAILABLE"
		}));
	}), [
		o,
		n,
		r,
		t
	]), /*#__PURE__*/ (0, F.jsx)(S, {
		icon: u,
		iconVariant: "subtle",
		title: "Add funds",
		subtitle: "Top up your account by sending crypto from any wallet.",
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
				a({
					eventName: "sdk_deposit_address_action",
					payload: {
						action: "continue",
						step: "intro"
					}
				}), n.status === "ready" && r ? t(J({
					config: n.data,
					source: r.source
				})) : n.status === "error" ? t({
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
function $() {
	let { params: e, setModalState: t } = L(), { privy: n } = i(), { signWithUserSigner: r } = ee(), a = N(), [s, c] = (0, I.useState)(!1);
	return {
		confirm: (0, I.useCallback)((async (i, s, l) => {
			if (!e) return;
			let u = h.getState();
			if (!u || u.controller.signal.aborted) return;
			let { flowId: f } = u, p = e.destination.chain;
			if (!p) return void t({
				step: "error",
				code: "UNSUPPORTED_CHAIN",
				message: "Destination chain is required"
			});
			c(!0);
			let m = h.getState()?.depositAccounts;
			try {
				let o = m?.status === "ready" ? Promise.resolve(m.data) : a((() => y.createCryptoDepositAccount(n, r, {
					walletId: e.walletId,
					type: "inline_route",
					source: e.source,
					destination: e.destination,
					depositAddressStrategy: e.depositAddressStrategy
				})));
				m?.status !== "ready" && d({ depositAccounts: { status: "loading" } }, f);
				let [c, u] = await Promise.all([y.getCryptoDepositAccountQuote(n, {
					source: {
						chain: i.caip2,
						asset: y.quoteSourceAsset({
							symbol: s.symbol,
							address: i.currencyAddress
						})
					},
					destination: {
						chain: p,
						asset: e.destination.asset
					},
					...e.slippageBps == null ? {} : { slippageBps: e.slippageBps }
				}), o]);
				d({ depositAccounts: {
					status: "ready",
					data: u
				} }, f);
				let h = y.pickDepositAddressForChain({
					accounts: u.deposit_accounts,
					selectedChain: i
				});
				if (!h) return void t({
					step: "error",
					code: "ROUTE_UNAVAILABLE",
					message: "No deposit address is available for the selected chain"
				});
				t({
					step: "address",
					selectedCurrency: s,
					selectedChain: i,
					availableChains: l,
					quote: c,
					depositAddress: h
				});
			} catch (e) {
				let n, r = e instanceof Error ? e : Error(String(e)), i = "status" in r && typeof r.status == "number" ? r.status : void 0;
				n = r instanceof _ && r.code === "feature_not_enabled" ? "DEPOSIT_ADDRESSES_NOT_ENABLED" : i && i >= 500 ? "UNKNOWN_ERROR" : o(r.message), m?.status !== "ready" && d({ depositAccounts: {
					status: "error",
					error: r
				} }, f), t({
					step: "error",
					code: n,
					message: r.message
				});
			} finally {
				c(!1);
			}
		}), [
			e,
			n,
			t,
			r,
			a
		]),
		isFetching: s
	};
}
function te() {
	let { state: e, setModalState: t, close: n, createDepositAddressEvent: r } = z("network"), [i, a] = (0, I.useState)(-1), { availableChains: o } = e, { confirm: s, isFetching: c } = function() {
		let e = h(), { params: t } = L(), { confirm: n, isFetching: r } = $();
		return {
			confirm: (0, I.useCallback)((async (r) => {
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
	/*#__PURE__*/ return (0, F.jsx)(j, {
		title: "Select network",
		eyebrow: /*#__PURE__*/ (0, F.jsxs)("span", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: "0.375rem"
			},
			children: [
				/*#__PURE__*/ (0, F.jsx)("img", {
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
		children: /*#__PURE__*/ (0, F.jsx)(M, {
			style: {
				marginTop: "1rem",
				maxHeight: "22rem"
			},
			$colorScheme: "light",
			children: o.map(((e, t) => /*#__PURE__*/ (0, F.jsxs)(D, {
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
					/*#__PURE__*/ (0, F.jsx)(w, {
						src: e.iconUrl,
						alt: e.displayName
					}),
					/*#__PURE__*/ (0, F.jsx)(A, { children: e.displayName }),
					c && t === i && /*#__PURE__*/ (0, F.jsx)(T, {})
				]
			}, e.caip2)))
		})
	});
}
function ne() {
	let { close: e } = z("processing");
	return function({ enabled: e }) {
		let { privy: t } = i(), { setModalState: n } = L(), { state: r, params: a } = z("processing"), { walletId: o } = a, s = r.order.id, c = h(((e) => e?.flowId));
		(0, I.useEffect)((() => {
			t.track({
				name: "sdk_deposit_address_order_poll_started",
				properties: {
					version: "v3",
					action: "get_order",
					walletId: o
				}
			});
			let e = new AbortController(), i = !1;
			return v({
				operation: () => y.getCryptoDepositAccountOrder(t, {
					walletId: o,
					orderId: s
				}),
				until: (e) => e.status !== "pending",
				delay: 2e3,
				interval: 2e3,
				attempts: B(2e3, 18e5),
				signal: e.signal
			}).then(((a) => {
				if (e.signal.aborted) return;
				let l = h.getState();
				l && l.flowId === c && l.modalState.step === "processing" && l.modalState.order.id === s && (i = !0, t.track({
					name: "sdk_deposit_address_order_poll_stopped",
					properties: {
						version: "v3",
						action: "get_order",
						walletId: o,
						reason: a.status === "success" ? "found" : "timeout"
					}
				}), a.status === "success" ? n(V(a.result, r)) : a.status === "max_attempts" && n({
					step: "error",
					code: "TIMEOUT_ORDER_COMPLETION"
				}));
			})), () => {
				e.abort(), i || t.track({
					name: "sdk_deposit_address_order_poll_stopped",
					properties: {
						version: "v3",
						action: "get_order",
						walletId: o,
						reason: "aborted"
					}
				});
			};
		}), [
			e,
			c,
			s,
			t,
			n,
			o
		]);
	}({ enabled: !0 }), /*#__PURE__*/ (0, F.jsx)(c, { onClose: e });
}
function re() {
	let { close: e, setModalState: t, config: n, createDepositAddressEvent: r } = L(), { confirm: i, currencies: a, isFetching: o } = function() {
		let { config: e, params: t, setModalState: n } = L(), { confirm: r, isFetching: i } = $(), a = e.status === "ready" && t ? q(e.data, t.source) : [];
		return {
			confirm: (0, I.useCallback)((async (t) => {
				if (e.status !== "ready" || !t) return;
				let i = K(t, e.data);
				if (i.length !== 1) n({
					step: "network",
					selectedCurrency: t,
					availableChains: i
				});
				else {
					let e = i[0];
					await r(e, t, i);
				}
			}), [
				e,
				r,
				n
			]),
			currencies: a,
			isFetching: i
		};
	}(), [s, c] = (0, I.useState)(-1);
	/*#__PURE__*/ return (0, F.jsx)(j, {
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
		children: n.status === "error" ? /*#__PURE__*/ (0, F.jsx)(O, { children: /*#__PURE__*/ (0, F.jsx)(C, { children: "Failed to load tokens" }) }) : n.status === "loading" ? /*#__PURE__*/ (0, F.jsx)(O, { children: /*#__PURE__*/ (0, F.jsx)(P, {}) }) : /*#__PURE__*/ (0, F.jsx)(M, {
			style: {
				marginTop: "1rem",
				maxHeight: "22rem"
			},
			$colorScheme: "light",
			children: a.map(((e, t) => /*#__PURE__*/ (0, F.jsxs)(D, {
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
					/*#__PURE__*/ (0, F.jsx)(k, {
						src: e.logoURI,
						alt: e.symbol
					}),
					/*#__PURE__*/ (0, F.jsx)(A, { children: e.name }),
					o && t === s ? /*#__PURE__*/ (0, F.jsx)(T, {}) : /*#__PURE__*/ (0, F.jsx)(E, { children: e.symbol })
				]
			}, e.symbol)))
		})
	});
}
function ie() {
	let { modalState: e, setModalState: t } = L();
	/*#__PURE__*/ return (0, F.jsx)(s, {
		onError: (e) => t({
			step: "error",
			code: "UNEXPECTED_STATE",
			message: e.message
		}),
		resetKey: e.step,
		children: /*#__PURE__*/ (0, F.jsx)(ae, {})
	});
}
function ae() {
	let { modalState: e } = L();
	switch (e.step) {
		case "intro": /*#__PURE__*/ return (0, F.jsx)(Q, {});
		case "token": /*#__PURE__*/ return (0, F.jsx)(re, {});
		case "network": /*#__PURE__*/ return (0, F.jsx)(te, {});
		case "address": /*#__PURE__*/ return (0, F.jsx)(U, {});
		case "processing": /*#__PURE__*/ return (0, F.jsx)(ne, {});
		case "complete": /*#__PURE__*/ return (0, F.jsx)(W, {});
		case "failed": /*#__PURE__*/ return (0, F.jsx)(Z, {});
		case "error": /*#__PURE__*/ return (0, F.jsx)(X, {});
		default: return null;
	}
}
var oe = { component: () => {
	let { onUserCloseViaDialogOrKeybindRef: e } = r(), t = h(), { close: n, config: i } = L();
	return (0, I.useEffect)((() => {
		e.current = n;
	}), [e, n]), (0, I.useEffect)((() => {
		if (i.status === "ready") {
			for (let e of i.data.currencies) new Image().src = e.logo_uri;
			for (let e of Object.values(i.data.chains)) new Image().src = e.icon_url;
		}
	}), [i]), t ? /*#__PURE__*/ (0, F.jsx)(ie, {}) : null;
} };
export { oe as default };
