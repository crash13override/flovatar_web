import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { r, t as i } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { n as a } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { t as o } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as s } from "./InjectedWalletIcon-DLcYOGDj-CkyGA1D-.js";
import { t as c } from "./Chip-CZKIKt9K-C8LfYxFE.js";
import { t as l } from "./Subtitle-CV-2yKE4-CKh1Pt0m.js";
import { _ as u, k as d, st as f } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { F as p, I as m, m as h, s as g, w as _ } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { y as v } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { t as y } from "./WalletOverflowButton-Bwpy09Yo-DzwS5_x6.js";
import { t as b } from "./lib-CvC0QcIM.js";
import { s as x } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { D as S } from "./index-Dds9DavK-QXoOBD8r.js";
import { f as C, m as w, s as T } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { s as E } from "./styles-BhovKzpI-ti3b5YE7.js";
// node_modules/@privy-io/react-auth/dist/esm/TransferFromWalletScreen-C4V5RnBR.mjs
var D = n(), O = /* @__PURE__ */ e(t(), 1), k = /* @__PURE__ */ e(b(), 1), A = ({ provider: e, displayName: t, logo: n, connectOnly: r, connector: i }) => {
	let a, { navigate: o, setModalData: c } = u(), { connectWallet: l, walletConnectionStatus: d } = f(), _ = T(), [v, y] = (0, O.useState)(!1), b = i.connectorType === "wallet_connect_v2" ? e : i.walletClientType, [x, C] = (0, O.useState)(!1);
	(0, O.useEffect)((() => {
		x && (d?.status === "connected" || d?.connectError) && (o(r ? "ConnectOnlyStatusScreen" : "ConnectionStatusScreen"), C(!1));
	}), [x, d]);
	let w = h(e), E = window.matchMedia("(display-mode: standalone)").matches, A = p({
		connectorType: i.connectorType,
		walletClientType: b
	});
	a = A && A.chainTypes.includes(i.chainType) ? () => {
		A.isInstalled || i.chainType === "solana" && "isInstalled" in i && i.isInstalled ? (l(i, b), o(r ? "ConnectOnlyStatusScreen" : "ConnectionStatusScreen")) : m({
			isMobile: k.isMobile,
			walletConfig: A
		}) ? (c(((t) => ({
			...t,
			externalConnectWallet: {
				...t?.externalConnectWallet,
				preSelectedWalletId: e,
				walletChainType: i.chainType === "solana" ? "solana-only" : "ethereum-only"
			}
		}))), o(r ? "ConnectOnlyLandingScreen" : "AuthenticateWithWalletScreen")) : k.isMobile ? (c({ installWalletModalData: {
			walletConfig: A,
			chainType: i.chainType,
			connectOnly: r
		} }), o("WalletInterstitialScreen")) : (c({ installWalletModalData: {
			walletConfig: A,
			chainType: i.chainType,
			connectOnly: r
		} }), o("InstallWalletScreen"));
	} : i.connectorType !== "coinbase_wallet" || i.coinbaseWalletConfig.preference?.options !== "eoaOnly" || !k.isMobile || E || g() ? () => {
		if (!S(window.navigator.userAgent) || event?.isTrusted) {
			if (i.walletClientType === "mobile_wallet_adapter") return l(i, b), void C(!0);
			l(i, b), r ? i.connectorType === "wallet_connect_v2" ? (c(((e) => ({
				...e,
				externalConnectWallet: {
					...e?.externalConnectWallet,
					preSelectedWalletId: "wallet_connect_qr"
				}
			}))), o("ConnectOnlyLandingScreen")) : o("ConnectOnlyStatusScreen") : o("ConnectionStatusScreen");
		}
	} : () => {
		window.location.href = `https://go.cb-w.com/dapp?cb_url=${encodeURI(window.location.href)}`;
	};
	let P = t || w?.metadata?.shortName || w?.name || i.walletClientType;
	/*#__PURE__*/ return (0, D.jsxs)(j, {
		onClick: () => {
			v || (y(!0), setTimeout((() => y(!1)), 2e3), a());
		},
		disabled: v,
		children: [
			/*#__PURE__*/ (0, D.jsx)(s, {
				icon: n || w?.image_url?.md,
				name: P
			}),
			/*#__PURE__*/ (0, D.jsx)("span", { children: P }),
			/*#__PURE__*/ (0, D.jsxs)(N, {
				id: "chip-container",
				children: [_?.walletClientType === b && _?.chainType === i.chainType ? /*#__PURE__*/ (0, D.jsx)(M, {
					color: "gray",
					children: "Recent"
				}) : /*#__PURE__*/ (0, D.jsx)("span", {
					id: "connect-text",
					children: "Connect"
				}), i.chainType === "solana" && /*#__PURE__*/ (0, D.jsx)(M, {
					color: "gray",
					children: "Solana"
				})]
			})
		]
	});
}, j = x(w)`
  /* Wallet name text color */
  > span {
    color: var(--privy-color-foreground);
  }

  /* Show "Connect" on hover */
  > #chip-container > #connect-text {
    font-weight: 500;
    color: var(--privy-color-accent);
    opacity: 0;
    transition: opacity 0.1s ease-out;
  }

  :hover > #chip-container > #connect-text {
    opacity: 1;
  }

  @media (max-width: 440px) {
    > #chip-container > #connect-text {
      display: none;
    }
  }
`, M = x(c)`
  margin-left: auto;
`, N = x.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-left: auto;
`, P = ["coinbase_wallet", "base_account"], F = [
	"metamask",
	"okx_wallet",
	"rainbow",
	"uniswap",
	"bybit_wallet",
	"ronin_wallet",
	"haha_wallet",
	"uniswap_extension",
	"zerion",
	"rabby_wallet",
	"cryptocom",
	"binance",
	"kraken_wallet",
	"robinhood_wallet"
], I = ["safe"], L = [
	"phantom",
	"backpack",
	"solflare",
	"jupiter",
	"universal_profile"
], R = { component: () => {
	let e, { connectors: t } = f(), { setModalData: n, data: s, navigate: c } = u(), p = d(), { wallets: m } = v(), h = t.filter(_).flatMap(((e) => e.wallets)), [g, b] = (0, O.useState)("default"), x = s?.funding?.chainType === "solana", S = !!s?.funding?.crossChainBridgingEnabled;
	e = s?.funding?.chainType === "ethereum" ? s.funding.erc20Address && !s.funding.isUSDC ? "ethereum-only" : S && !s.funding.chain.testnet ? "ethereum-and-solana" : "ethereum-only" : S && !s.funding?.isUSDC ? "ethereum-and-solana" : "solana-only";
	let w = m.filter(((e) => e.walletClientType !== "privy")), T = w.map(((e) => e.walletClientType)), E = h.filter(((e) => e.walletClientType !== "privy")), k = E.map(((e) => e.walletClientType)), j = [], M = { ...s.funding };
	M.usingDefaultFundingMethod &&= !1;
	let N = ({ wallet: e, walletChainType: t }) => {
		n({
			...s,
			funding: {
				...M,
				connectedWallet: e,
				onContinueWithExternalWallet: () => c(B({
					destChainType: x ? "solana" : "ethereum",
					sourceChainType: t
				}))
			},
			solanaFundingData: s?.solanaFundingData ? {
				...s.solanaFundingData,
				sourceWalletData: {
					address: e.address,
					walletClientType: e.walletClientType
				}
			} : void 0
		}), c("FundingAmountEditScreen");
	};
	e !== "solana-only" && j.push(...w.map(((e, t) => /*#__PURE__*/ (0, D.jsx)(z, {
		onClick: () => N({
			wallet: e,
			walletChainType: "ethereum"
		}),
		icon: e.meta.icon,
		name: e.meta.name,
		chainType: e.type
	}, t)))), e !== "ethereum-only" && j.push(...E.map(((e, t) => /*#__PURE__*/ (0, D.jsx)(z, {
		onClick: () => N({
			wallet: e,
			walletChainType: "solana"
		}),
		icon: e.meta.icon,
		name: e.meta.name,
		chainType: e.type
	}, t)))), j.push(...(({ walletList: e, walletChainType: t, connectors: n, connectOnly: r, ignore: i, walletConnectEnabled: a, forceWallet: o }) => {
		let s = [], c = [], l = [], u = n.filter(((e) => t === "ethereum-only" ? e.chainType === "ethereum" : t !== "solana-only" || e.chainType === "solana")), d = u.find(((e) => e.connectorType === "wallet_connect_v2"));
		for (let [n, f] of (o ? [o.wallet] : e).entries()) {
			if (f === "detected_ethereum_wallets") for (let [e, t] of u.filter((({ chainType: e, connectorType: t, walletClientType: n }) => e !== "solana" && (n === "uniswap_wallet_extension" || n === "uniswap_extension" ? !i.includes("uniswap") : n === "crypto.com_wallet_extension" || n === "crypto.com_onchain" ? !i.includes("cryptocom") : t === "injected" && !i.includes(n)))).entries()) {
				let { walletClientType: i, walletBranding: a, chainType: o } = t;
				(i === "unknown" ? c : s).push(/*#__PURE__*/ (0, D.jsx)(A, {
					connectOnly: r,
					provider: i,
					logo: a.icon,
					displayName: a.name,
					connector: t
				}, `${n}-${f}-${i}-${o}-${e}`));
			}
			if (f === "detected_solana_wallets") for (let [e, a] of u.filter((({ chainType: e, walletClientType: n }) => {
				if (e === "solana") return t !== "ethereum-only" && !i.includes(n);
			})).entries()) {
				let { walletClientType: t, walletBranding: i, chainType: o } = a;
				(t === "unknown" ? c : s).push(/*#__PURE__*/ (0, D.jsx)(A, {
					connectOnly: r,
					provider: t,
					logo: i.icon,
					displayName: i.name,
					connector: a
				}, `${n}-${f}-${t}-${o}-${e}`));
			}
			if (L.includes(f)) {
				let e = u.find(((e) => e.connectorType === "injected" && e.walletClientType === f || e.connectorType === f));
				if (e && s.push(/*#__PURE__*/ (0, D.jsx)(A, {
					connectOnly: r,
					provider: f,
					connector: e
				}, `${n}-${f}`)), t === "solana-only" || t === "ethereum-and-solana") {
					let e = u.find((({ chainType: e, walletClientType: t }) => e === "solana" && t === f));
					e && s.push(/*#__PURE__*/ (0, D.jsx)(A, {
						connectOnly: r,
						provider: f,
						connector: e
					}, `${f}-solana`));
				}
			} else if (F.includes(f)) {
				let e = u.find(((e) => f === "uniswap" ? e.walletClientType === "uniswap_wallet_extension" || e.walletClientType === "uniswap_extension" : f === "cryptocom" ? e.walletClientType === "crypto.com_wallet_extension" || e.walletClientType === "crypto.com_onchain" : e.connectorType === "injected" && e.walletClientType === f));
				if (a && !e && (e = d), e && s.push(/*#__PURE__*/ (0, D.jsx)(A, {
					connectOnly: r,
					provider: f,
					connector: e,
					logo: e.connectorType === "injected" ? e.walletBranding.icon : void 0,
					displayName: e.connectorType === "injected" ? e.walletBranding.name : void 0
				}, `${n}-${f}`)), t === "solana-only" || t === "ethereum-and-solana") {
					let e = u.find((({ chainType: e, walletClientType: t }) => e === "solana" && t === f));
					e && s.push(/*#__PURE__*/ (0, D.jsx)(A, {
						connectOnly: r,
						provider: f,
						connector: e
					}, `${f}-solana`));
				}
			} else if (P.includes(f)) {
				let e = u.find((({ connectorType: e }) => e === f));
				e && s.push(/*#__PURE__*/ (0, D.jsx)(A, {
					connectOnly: r,
					provider: f,
					connector: e,
					displayName: e.walletBranding.name,
					logo: e.walletBranding.icon
				}, `${n}-${f}`));
			} else if (I.includes(f)) d && l.push(/*#__PURE__*/ (0, D.jsx)(A, {
				connectOnly: r,
				provider: f,
				connector: d
			}, `${n}-${f}`));
			else if (f === "wallet_connect") d && l.push(/*#__PURE__*/ (0, D.jsx)(A, {
				connectOnly: r,
				provider: f,
				connector: d,
				logo: d.walletBranding.icon,
				displayName: "WalletConnect"
			}, `${n}-${f}`));
			else if (f === o?.wallet) {
				let t = o.chainType === "ethereum" && e.includes("detected_ethereum_wallets"), i = o.chainType === "solana" && e.includes("detected_solana_wallets");
				if (t || i) {
					let e = u.find((({ walletClientType: e }) => e === f));
					e && s.push(/*#__PURE__*/ (0, D.jsx)(A, {
						connectOnly: r,
						provider: f,
						displayName: e.walletBranding?.name,
						logo: e.walletBranding?.icon,
						connector: e
					}, `${n}-${f}`));
				}
			}
		}
		return [
			...c,
			...s,
			...l
		];
	})({
		walletList: p.appearance.walletList.filter(((e) => !w.some(((t) => t.walletClientType === e)) && !E.some(((t) => t.walletClientType === e)))),
		walletChainType: e,
		connectors: t,
		connectOnly: !0,
		ignore: [
			...p.appearance.walletList,
			...T,
			...k
		],
		walletConnectEnabled: p.externalWallets.walletConnect.enabled
	}));
	let R = /*#__PURE__*/ (0, D.jsx)(y, {
		text: "More wallets",
		onClick: () => b("overflow")
	}), B = ({ sourceChainType: e, destChainType: t }) => e === "ethereum" && t === "solana" ? "AwaitingEvmToSolBridgingScreen" : e === "ethereum" && t === "ethereum" ? "AwaitingExternalEthereumTransferScreen" : e === "solana" && t === "ethereum" ? "AwaitingSolToEvmBridgingScreen" : M.externalSolanaFundingScreen;
	return (0, O.useEffect)((() => {
		n({
			...s,
			externalConnectWallet: { onCompleteNavigateTo: ({ address: e, walletClientType: t, walletChainType: r }) => {
				let i = r ?? "ethereum", a = i === "ethereum" ? w.find(((n) => n.address === e && n.walletClientType === t)) : E.find(((n) => n.address === e && n.walletClientType === t));
				return n({
					...s,
					funding: {
						...M,
						connectedWallet: a,
						onContinueWithExternalWallet: () => {
							c(B({
								destChainType: x ? "solana" : "ethereum",
								sourceChainType: i
							}));
						}
					},
					solanaFundingData: s?.solanaFundingData ? {
						...s.solanaFundingData,
						sourceWalletData: {
							address: e || "",
							walletClientType: t || ""
						}
					} : void 0
				}), "FundingAmountEditScreen";
			} }
		});
	}), []), /*#__PURE__*/ (0, D.jsxs)(D.Fragment, g === "overflow" ? { children: [
		/*#__PURE__*/ (0, D.jsx)(i, { backFn: () => b("default") }, "header"),
		/*#__PURE__*/ (0, D.jsxs)(C, { children: [/*#__PURE__*/ (0, D.jsx)(l, {
			style: {
				color: "var(--privy-color-foreground-3)",
				textAlign: "left"
			},
			children: "More wallets"
		}), j] }),
		/*#__PURE__*/ (0, D.jsx)(r, {})
	] } : { children: [
		/*#__PURE__*/ (0, D.jsx)(o, {}),
		/*#__PURE__*/ (0, D.jsx)(a, {
			title: "Transfer from wallet",
			description: "Connect a wallet to deposit funds or send funds manually to your wallet address."
		}),
		/*#__PURE__*/ (0, D.jsxs)(C, { children: [j.length > 4 ? j.slice(0, 3) : j, j.length > 4 && R] }),
		/*#__PURE__*/ (0, D.jsx)(r, {})
	] });
} }, z = ({ onClick: e, icon: t, name: n, chainType: r }) => /*#__PURE__*/ (0, D.jsxs)(w, {
	onClick: e,
	children: [
		/*#__PURE__*/ (0, D.jsx)(E, {
			style: { width: 20 },
			children: /*#__PURE__*/ (0, D.jsx)(s, {
				icon: t,
				name: n
			})
		}),
		n,
		/*#__PURE__*/ (0, D.jsx)(c, {
			color: "gray",
			style: { marginLeft: "auto" },
			children: "Connected"
		}),
		r === "solana" && /*#__PURE__*/ (0, D.jsx)(c, {
			color: "gray",
			children: "Solana"
		})
	]
});
export { R as TransferFromWalletScreen, R as default };
