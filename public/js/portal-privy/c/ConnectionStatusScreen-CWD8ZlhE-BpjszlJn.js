import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./lib-CvC0QcIM.js";
import { s as i } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { B as a, C as o, f as s, g as c, o as l, r as u, s as d } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { b as f, i as p } from "./index-Dds9DavK-QXoOBD8r.js";
import { t as m } from "./Link-BdDilT2T-DMIr4JeY.js";
import { C as h, P as g, _, k as ee, st as te } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as v } from "./useI18n-DcrALJcG-Z5Ty3kFO.js";
import { M as y, n as b } from "./getAddress-CHQ-dWP5.js";
import { s as x, t as ne } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { m as re, v as ie } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as ae } from "./shouldProceedtoEmbeddedWalletCreationFlow-CoX4qRaK-CEzef-Vj.js";
import { r as oe } from "./id-CdqycrJJ-p3_8h8r5.js";
import { t as S } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
// node_modules/@privy-io/react-auth/dist/esm/ConnectionStatusScreen-CWD8ZlhE.mjs
var C = n(), w = /* @__PURE__ */ e(t(), 1), T = /* @__PURE__ */ e(r(), 1), E = (e) => {
	let t = localStorage.getItem("-walletlink:https://www.walletlink.org:Addresses")?.split(" ").filter(((e) => y(e, { strict: !0 }))).map(((e) => b(e)));
	return !!t?.length && !!e?.linkedAccounts.filter(((e) => e.type == "wallet" && t.includes(e.address))).length;
}, D = /* @__PURE__ */ new Set(["phantom"]), O = (e) => e && D.has(e.toLowerCase()) ? "transaction" : "offchain-message", k = (e) => e?.privyErrorCode === x.LINKED_TO_ANOTHER_USER ? s.ERROR_USER_EXISTS : e instanceof c && !e.details.default ? e.details : e instanceof o ? s.ERROR_TIMED_OUT : e?.privyErrorCode === x.CANNOT_LINK_MORE_OF_TYPE ? s.ERROR_USER_LIMIT_REACHED : s.ERROR_WALLET_CONNECTION, A = ({ walletLogo: e, title: t, subtitle: n, signSuccess: r, errorMessage: i, connectSuccess: a, separateConnectAndSign: o, signing: c, walletConnectRedirectUri: l, walletConnectFallbackUniversalUri: u, hasTabbedAway: d, showCoinbaseWalletResetCta: f, numRetries: p, onBack: h, onSign: g, onRetry: _, onCoinbaseReset: ee, onDifferentWallet: te }) => {
	let { t: y } = v(), b = f ? {
		label: "Use a different wallet",
		onClick: ee,
		disabled: r
	} : i === s.ERROR_USER_EXISTS && h ? {
		label: "Use a different wallet",
		onClick: te
	} : a && !r && o ? {
		label: c ? "Signing" : "Sign with your wallet",
		onClick: g,
		disabled: c
	} : !r && i?.retryable && p < 2 ? {
		label: "Retry",
		onClick: _,
		disabled: !1
	} : r || i ? void 0 : {
		label: y("connectionStatus.connecting"),
		onClick: () => {},
		disabled: !0
	};
	/*#__PURE__*/ return (0, C.jsx)(S, {
		title: t,
		subtitle: n,
		icon: e,
		iconVariant: "loading",
		iconLoadingStatus: {
			success: r,
			fail: !!i
		},
		primaryCta: b,
		onBack: h,
		watermark: !0,
		children: !a && l && !d && /*#__PURE__*/ (0, C.jsxs)(M, { children: [
			y("connectionStatus.stillHere"),
			" ",
			/*#__PURE__*/ (0, C.jsx)(m, {
				href: l,
				target: "_blank",
				variant: "underlined",
				size: "sm",
				children: y("connectionStatus.tryConnectingAgain")
			}),
			u && /*#__PURE__*/ (0, C.jsxs)(C.Fragment, { children: [
				" ",
				y("connectionStatus.or"),
				" ",
				/*#__PURE__*/ (0, C.jsx)(m, {
					href: u,
					target: "_blank",
					variant: "underlined",
					size: "sm",
					children: y("connectionStatus.useDifferentLink")
				})
			] })
		] })
	});
}, j = { component: () => {
	let e, [t, n] = (0, w.useState)(!1), [r, i] = (0, w.useState)(!1), [o, c] = (0, w.useState)(void 0), { authenticated: m, logout: y } = h(), { navigate: b, navigateBack: S, lastScreen: D, currentScreen: j, setModalData: M, data: N } = _(), se = ee(), { t: P } = v(), { getAuthFlow: F, walletConnectionStatus: I, closePrivyModal: ce, initLoginWithWallet: L, loginWithWallet: le, updateWallets: ue, createAnalyticsEvent: de } = te(), { walletConnectors: fe } = h(), [R, pe] = (0, w.useState)(0), { user: z } = h(), [me] = (0, w.useState)(z?.linkedAccounts.length || 0), [B, he] = (0, w.useState)(""), [ge, _e] = (0, w.useState)(""), [ve, V] = (0, w.useState)(!1), { hasTabbedAway: ye } = function() {
		let [e, t] = (0, w.useState)(!1), n = (0, w.useCallback)((() => {
			document.hidden && t(!0);
		}), []);
		return (0, w.useEffect)((() => (document.addEventListener("visibilitychange", n), () => document.removeEventListener("visibilitychange", n))), [n]), {
			hasTabbedAway: e,
			reset: () => t(!1)
		};
	}(), { enabled: be, token: H } = f(), U = re(I?.connector?.walletClientType || "unknown"), W = T.isMobile && I?.connector?.connectorType === "wallet_connect_v2" || T.isMobile && I?.connector?.connectorType === "coinbase_wallet" || T.isMobile && I?.connector?.connectorType === "base_account" || T.isMobile && I?.connector?.connectorType === "injected" && I?.connector?.walletClientType === "phantom" || T.isMobile && I?.connector?.connectorType === "solana_adapter" && I.connector.walletClientType === "mobile_wallet_adapter", G = I?.status === "connected", K = I?.status === "switching_to_supported_chain";
	(0, w.useEffect)((() => {
		let e = F(), t = e instanceof u || e instanceof p ? e : void 0;
		G && I.connector?.chainType === "solana" && a(oe) && N?.login?.isSigningInWithLedgerSolana === void 0 ? b("ConnectLedgerScreen", !1) : (G && !t && (!be || H || m ? L(I.connectedWallet, H, N?.login?.disableSignup, N?.login?.isSigningInWithLedgerSolana ? O(I.connector?.walletClientType) : "plain").then((() => {
			V(!0);
		})) : (M({ captchaModalData: {
			callback: (e) => L(I.connectedWallet, e, N?.login?.disableSignup, N?.login?.isSigningInWithLedgerSolana ? O(I.connector?.walletClientType) : "plain").then((() => {
				V(!0);
			})),
			userIntentRequired: !1,
			onSuccessNavigateTo: "ConnectionStatusScreen",
			onErrorNavigateTo: "ErrorScreen"
		} }), b("CaptchaScreen", !1))), t instanceof p && N?.login?.isSigningInWithLedgerSolana && (t.messageType = O(t.meta.walletClientType)), t && W && G && !t.preparedMessage ? t.buildMessage() : t && !W && G && (r || (async () => {
			i(!0), c(void 0);
			try {
				I?.connector?.connectorType === "wallet_connect_v2" && I?.connector?.walletClientType === "metamask" && await ie(2500), await J();
			} catch (e) {
				console.warn("Auto-prompted signature failed", e);
			} finally {
				i(!1);
			}
		})()));
	}), [
		R,
		G,
		ve
	]), (0, w.useEffect)((() => {
		if (z && t) {
			let e = g - 500;
			if (se?.legal.requireUsersAcceptTerms && !z.hasAcceptedTerms) {
				let t = setTimeout((() => {
					b("AffirmativeConsentScreen");
				}), e);
				return () => clearTimeout(t);
			}
			if (ae(z, se.embeddedWallets)) {
				let t = setTimeout((() => {
					M({ createWallet: {
						onSuccess: () => {},
						onFailure: (e) => {
							console.error(e), de({
								eventName: "embedded_wallet_creation_failure_logout",
								payload: {
									error: e,
									screen: "ConnectionStatusScreen"
								}
							}), y();
						},
						callAuthOnSuccessOnClose: !0
					} }), b("EmbeddedWalletOnAccountCreateScreen");
				}), e);
				return () => clearTimeout(t);
			}
			ue();
			let t = setTimeout((() => ce({
				shouldCallAuthOnSuccess: !0,
				isSuccess: !0
			})), g);
			return () => clearTimeout(t);
		}
	}), [z, t]);
	let q = (e) => {
		if (e?.privyErrorCode !== x.ALLOWLIST_REJECTED) {
			if (e?.privyErrorCode === x.USER_LIMIT_REACHED) return console.error(new ne(e).toString()), void b("UserLimitReachedScreen");
			if (e?.privyErrorCode !== x.USER_DOES_NOT_EXIST) return e?.privyErrorCode === x.ACCOUNT_TRANSFER_REQUIRED && e.data?.data?.nonce ? (M({ accountTransfer: {
				nonce: e.data?.data?.nonce,
				account: F()?.meta.address,
				displayName: e.data?.data?.account?.displayName,
				externalWalletMetadata: {
					walletClientType: F()?.meta.walletClientType,
					chainId: F()?.meta.chainId,
					connectorType: F()?.meta.connectorType
				},
				linkMethod: F() instanceof u ? "siwe" : "siws",
				embeddedWalletAddress: e.data?.data?.otherUser?.embeddedWalletAddress
			} }), void b("LinkConflictScreen")) : void c(k(e));
			b("AccountNotFoundScreen");
		} else b("AllowlistRejectionScreen");
	};
	async function J() {
		try {
			await le(), n(!0);
		} catch (e) {
			q(e);
		} finally {
			i(!1);
		}
	}
	(0, w.useEffect)((() => {
		I?.connectError && q(I?.connectError);
	}), [I]), ((e, t) => {
		let n = (0, w.useRef)((() => {}));
		(0, w.useEffect)((() => {
			n.current = e;
		})), (0, w.useEffect)((() => {
			if (t !== null) {
				let e = setInterval((() => n.current()), t || 0);
				return () => clearInterval(e);
			}
		}), [t]);
	})((() => {
		let e = Y === "wallet_connect_v2" && I?.connector && l(I.connector) ? I.connector.redirectUri : void 0;
		e && he(e);
		let t = Y === "wallet_connect_v2" && I?.connector && l(I.connector) ? I.connector.fallbackUniversalRedirectUri : void 0;
		t && _e(t);
	}), I?.connector && l(I.connector) && !B ? 500 : null);
	let Y = I?.connector?.connectorType || "injected", X = I?.connector?.walletClientType || "unknown", Z = U?.metadata?.shortName || U?.name || I?.connector?.walletBranding.name || "Browser Extension", xe = U?.image_url?.md || I?.connector?.walletBranding.icon || ((e) => /*#__PURE__*/ (0, C.jsx)(d, { ...e })), Se = Z === "Browser Extension" ? Z.toLowerCase() : Z;
	e = t ? P("connectionStatus.successfullyConnected", { walletName: Se }) : o ? P("connectionStatus.errorTitle", { errorMessage: o.message }) : K ? "Switching networks" : G ? r && W ? "Signing" : "Sign to verify" : `Waiting for ${Se}`;
	let Q = P("connectionStatus.checkOtherWindows");
	t ? Q = me === (z?.linkedAccounts.length || 0) ? "Wallet was already linked." : Y === "coinbase_wallet" ? P("coinbaseWallet.successSubtitle") : "You're good to go!" : R >= 2 && o ? Q = "Unable to connect wallet" : o ? Q = o.detail : K ? Q = "Switch your wallet to the requested network." : G && W ? Q = "Sign the message in your wallet to verify it belongs to you." : X === "metamask" && T.isMobile ? Q = "Click continue to open and connect MetaMask." : X === "metamask" ? Q = "For the best experience, connect only one wallet at a time." : Y === "wallet_connect" ? Q = "Open your mobile wallet app to continue" : Y === "coinbase_wallet" ? Q = P(E(z) ? "coinbaseWallet.connectingSubtitleReset" : "coinbaseWallet.connectingSubtitle") : N?.login?.isSigningInWithLedgerSolana && (Q = "Ledger requires a transaction to verify your identity. You'll sign a transaction that performs no onchain action.");
	let $ = fe?.walletConnectors?.find(((e) => e.walletClientType === "coinbase_wallet")), Ce = X === "coinbase_wallet" && (E(z) || o === s.ERROR_USER_EXISTS);
	/*#__PURE__*/ return (0, C.jsx)(A, {
		walletLogo: xe,
		title: e,
		subtitle: Q,
		signSuccess: t,
		errorMessage: o,
		connectSuccess: G,
		separateConnectAndSign: W,
		signing: r,
		walletConnectRedirectUri: B,
		walletConnectFallbackUniversalUri: ge,
		hasTabbedAway: ye,
		showCoinbaseWalletResetCta: Ce,
		numRetries: R,
		onBack: D && j !== D ? S : void 0,
		onSign: () => {
			i(!0), J();
		},
		onRetry: () => {
			pe(R + 1), c(void 0), G ? (i(!0), J()) : I?.connectRetry();
		},
		onCoinbaseReset: () => {
			$ && $?.disconnect();
		},
		onDifferentWallet: S
	});
} }, M = i.p`
  text-align: center;
  color: var(--privy-color-foreground-2);
  font-size: 14px;
  line-height: 22px;
  margin: 16px 0;
`;
export { j as ConnectionStatusScreen, j as default, A as ConnectionStatusView, k as getErrorDetails };
