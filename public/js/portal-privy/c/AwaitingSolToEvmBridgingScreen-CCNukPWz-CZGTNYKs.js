import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./CheckCircleIcon-CWgfh47C.js";
import { t as i } from "./parseEther-B9JX4giX.js";
import { _ as a } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { n as ee, o, u as s } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { r as c } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { n as te } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { t as l } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as u } from "./index-CWARkn2w-nZT-QalK.js";
import { _ as d, g as f, k as p, st as m } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { i as h, s as g } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { g as _, m as ne } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as re } from "./analytics-mkkvFRju-5Ahnq19M.js";
import { c as v, i as y, l as b, n as x, s as ie, t as S } from "./reservoir-DPjsPZ0T-BoKa1n9t.js";
import { B as C, F as w } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { n as T } from "./id-CdqycrJJ-p3_8h8r5.js";
import { t as E } from "./TransferOrBridgeLoadingScreen-lA-PrNzV-Bjutz5e6.js";
// node_modules/@privy-io/react-auth/dist/esm/AwaitingSolToEvmBridgingScreen-CCNukPWz.mjs
var D = n(), O = /* @__PURE__ */ e(t(), 1), k = { component: function() {
	let e = p(), { closePrivyModal: t, createAnalyticsEvent: n, connectors: k } = m(), { navigate: ae, setModalData: A, data: j } = d(), M = p(), N = (0, O.useRef)(!1), [P, F] = (0, O.useState)(!1), [I, L] = (0, O.useState)(!1), [R, z] = (0, O.useState)(null), [B, V] = (0, O.useState)(), [H, U] = (0, O.useState)(), [W, G] = (0, O.useState)();
	if (!j?.funding || j.funding.chainType !== "ethereum") throw Error("Invalid funding data");
	let { amount: K, connectedWallet: q, chain: J, solanaChain: oe, isUSDC: Y } = j.funding, X = j.funding.address, se = j.funding.erc20Address, Z = j.funding.isUSDC ? "USDC" : J.nativeCurrency.symbol, Q = (0, O.useMemo)((() => q?.type === "solana" ? q.provider : function({ connectors: e, connectedWalletAddress: t }) {
		let n = e.find(((e) => e.chainType === "solana" && e.wallets.some(((e) => e.address === t)))), r = n?.wallet.accounts.find(((e) => e.address === t));
		if (!n || !r) throw new h("Unable to find source wallet connector");
		return new a({
			wallet: n.wallet,
			account: r
		});
	}({
		connectors: k,
		connectedWalletAddress: q?.address || ""
	})), [q, k]), $ = (0, O.useMemo)((() => {
		let t = C(T);
		if (!t) throw new h("Unable to load solana plugin");
		let n = e.solanaRpcs["solana:mainnet"];
		if (!n) throw new h("Unable to load mainnet RPC");
		return t.getSolanaRpcClient({
			rpc: n.rpc,
			rpcSubscriptions: n.rpcSubscriptions,
			chain: "solana:mainnet",
			blockExplorerUrl: n.blockExplorerUrl ?? "https://explorer.solana.com"
		});
	}), []), ce = ne(w(Q?.standardWallet.name || "unknown"))?.name || "wallet";
	return (0, O.useEffect)((() => {
		(async function() {
			if (!Q || !J || N.current) return;
			let e = C(T);
			if (!e) return void z(new h("Unable to solana plugin"));
			N.current = !0, J?.testnet && console.warn("Solana testnets are not supported for bridging");
			let t = Y ? 1e6 * parseFloat(K) : i(K), n = await x({
				isTestnet: !!J.testnet,
				input: v({
					amount: t.toString(),
					user: Q.address,
					recipient: X,
					destinationChainId: J.id,
					originChainId: S,
					originCurrency: Y ? ie : b,
					destinationCurrency: Y ? se : void 0
				})
			}).catch(console.error);
			if (!n) return void z(new h(`Unable to fetch quotes for bridging. Wallet ${_(Q.address)} does not have enough funds.`, void 0, g.INSUFFICIENT_BALANCE));
			let r = await e.createTransactionFromRelayQuote({
				quote: n,
				source: Q.address,
				solanaClient: $
			});
			if (r) try {
				F(!0);
				let t = await e.simulateTransaction({
					solanaClient: $,
					tx: r
				});
				if (t.hasError) return t.hasFunds ? (console.error("Transaction failed:", t.error), void z(new h("Something went wrong", void 0, g.TRANSACTION_FAILURE))) : void z(new h(`Wallet ${_(Q?.address)} does not have enough funds. ${n.details.currencyIn.amountFormatted} ${Z} are needed to complete the transaction.`, void 0, g.INSUFFICIENT_BALANCE));
				let { signature: i } = await Q.signAndSendTransaction({
					chain: "solana:mainnet",
					transaction: r
				}), a = e.getAddressFromBuffer(i);
				V(a), U(n.steps[0]?.requestId), G("pending");
			} catch (e) {
				if (console.error(e), /user rejected the request/gi.test(e.message || "")) return void z(new h("Transaction was rejected by the user", void 0, g.TRANSACTION_FAILURE));
				z(new h("Something went wrong", void 0, g.TRANSACTION_FAILURE));
			}
			else z(new h(`Unable to select bridge option from quotes. Wallet ${_(Q.address)} does not have enough funds.`, void 0, g.INSUFFICIENT_BALANCE));
		})().catch(console.error);
	}), []), y({
		transactionHash: B,
		requestId: H,
		isTestnet: !1,
		bridgingStatus: W,
		setBridgingStatus: G,
		onSuccess({ transactionHash: e }) {
			F(!1), L(!0), n({
				eventName: re,
				payload: {
					provider: "external",
					status: "success",
					txHash: e,
					address: Q.address,
					chainType: "solana",
					clusterName: oe,
					token: "SOL",
					destinationAddress: X,
					destinationChainId: J.id,
					destinationChainType: "ethereum",
					destinationValue: K,
					destinationToken: Y ? "USDC" : "ETH"
				}
			});
		},
		onFailure({ error: e }) {
			F(!1), z(e);
		}
	}), (0, O.useEffect)((() => {
		if (!I) return;
		let e = setTimeout(t, f);
		return () => clearTimeout(e);
	}), [I]), (0, O.useEffect)((() => {
		R && (A({
			funding: j?.funding,
			solanaFundingData: j?.solanaFundingData,
			sendTransaction: j?.sendTransaction,
			errorModalData: {
				error: R,
				previousScreen: "TransferFromWalletScreen"
			}
		}), ae("ErrorScreen", !1));
	}), [R]), I ? /*#__PURE__*/ (0, D.jsxs)(D.Fragment, { children: [
		/*#__PURE__*/ (0, D.jsx)(l, {}),
		/*#__PURE__*/ (0, D.jsx)(ee, {}),
		/*#__PURE__*/ (0, D.jsxs)(o, { children: [/*#__PURE__*/ (0, D.jsx)(r, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, D.jsx)(te, {
			title: "Success!",
			description: `You’ve successfully added ${K} ${Z} to your ${M.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, D.jsx)(s, {}),
		/*#__PURE__*/ (0, D.jsx)(c, {})
	] }) : P && Q ? /*#__PURE__*/ (0, D.jsx)(E, {
		walletClientType: w(Q?.standardWallet.name || "unknown"),
		displayName: ce,
		addressToFund: X,
		isBridging: P,
		isErc20Flow: !1,
		chainId: J.id,
		chainName: J.name,
		totalPriceInUsd: void 0,
		totalPriceInNativeCurrency: void 0,
		gasPriceInUsd: void 0,
		gasPriceInNativeCurrency: void 0
	}) : /*#__PURE__*/ (0, D.jsxs)(D.Fragment, { children: [
		/*#__PURE__*/ (0, D.jsx)(l, {}),
		/*#__PURE__*/ (0, D.jsx)(u, {}),
		/*#__PURE__*/ (0, D.jsx)("div", { style: { marginTop: "1rem" } }),
		/*#__PURE__*/ (0, D.jsx)(c, {})
	] });
} };
export { k as AwaitingSolToEvmBridgingScreen, k as default };
