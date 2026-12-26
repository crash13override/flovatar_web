import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./CheckCircleIcon-CWgfh47C.js";
import { i, n as ee, r as a, t as o } from "./BridgeNetworkSelectionView-BBhFlM-X-CYwz4srB.js";
import { a as s, i as te, n as ne } from "./_esm-DvgOagL1.js";
import { C as c } from "./AbiItem-DqXzfrn1.js";
import { _ as re, ht as ie, k as l, st as ae } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { n as u, o as d, u as f } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { r as p } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { n as oe } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { t as m } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as se } from "./index-CWARkn2w-nZT-QalK.js";
import { i as h, s as g } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { d as _, m as v } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as ce } from "./useGetTokenPrice-BI1Qc_Tm-BI-tqHmr.js";
import { y as le } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import "./analytics-mkkvFRju-5Ahnq19M.js";
import { a as y, c as b, i as ue, l as de, n as x, t as fe } from "./reservoir-DPjsPZ0T-BoKa1n9t.js";
import { T as pe } from "./index-Dds9DavK-QXoOBD8r.js";
import { t as me } from "./getChainName-DjpPdUSc-D7nb3kMJ.js";
import { n as he, t as ge } from "./transaction-BNTP-bFm-Ty5jzsSq.js";
import { s as _e } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { t as ve } from "./TransferOrBridgeLoadingScreen-lA-PrNzV-Bjutz5e6.js";
// node_modules/@privy-io/react-auth/dist/esm/AwaitingEvmToSolBridgingScreen-DngKYnAA.mjs
var S = n(), C = /* @__PURE__ */ e(t(), 1), w = { component: () => {
	let e = l(), { rpcConfig: t, appId: n, closePrivyModal: w, createAnalyticsEvent: T } = ae(), { navigate: ye, setModalData: be, data: E } = re(), D = l(), { wallets: xe } = le(), [O, k] = (0, C.useState)(null), [A, j] = (0, C.useState)(null), [M, Se] = (0, C.useState)([]), [N, Ce] = (0, C.useState)(0), [P, F] = (0, C.useState)(!1), [I, L] = (0, C.useState)(!1), [R, z] = (0, C.useState)(!1), [B, V] = (0, C.useState)(!1), [we, Te] = (0, C.useState)(), [Ee, De] = (0, C.useState)(), [Oe, H] = (0, C.useState)();
	if (!E?.funding || E.funding.chainType !== "solana") throw Error("Invalid funding data");
	let { address: U, chain: W, connectedWallet: G } = E.funding, [K, ke] = (0, C.useState)(E.funding.amount), q = (G?.type === "ethereum" ? G : void 0) ?? xe[0], J = v(q?.walletClientType || "unknown")?.name || "wallet", [Y, Ae] = (0, C.useState)(null);
	(0, C.useEffect)((() => {
		(async () => {
			if (!q) return;
			let e = await q.getEthereumProvider();
			Ae(i({
				account: q.address,
				transport: a(e)
			}).extend(s));
		})().catch(console.error);
	}), [q]);
	let [je, Me] = (0, C.useState)(0n), Ne = he(je);
	(0, C.useEffect)((() => {
		let t = e.solanaRpcs[W];
		t ? pe({
			rpc: t.rpc,
			address: U
		}).then(((e) => Me(BigInt(e)))).catch(console.error) : console.warn("Unable to load solana rpc, skipping balance");
	}), []);
	let [X, Z] = (0, C.useState)(), { tokenPrice: Pe } = ce("solana"), { fundingAmountInBaseUnit: Q, fundingAmountInUsd: Fe } = ge({
		amount: K,
		fee: 0n,
		tokenPrice: Pe,
		isUsdc: E.funding.isUSDC
	});
	if ((0, C.useEffect)((() => {
		(async () => {
			if (!Y || !q) return;
			let e = ["solana:testnet", "solana:devnet"].includes(W);
			e && console.warn("Solana testnets are not supported for bridging");
			let r = ie(D.chains).filter((({ testnet: t }) => !!t === e)), i = (await ee({
				chains: r,
				address: q.address,
				appId: n,
				rpcConfig: t
			})).filter(((e) => e.balance > 0n));
			if (i.length < 1) return void k(new h(`Wallet ${_(q.address)} does not have enough funds.`, void 0, g.INSUFFICIENT_BALANCE));
			i.sort(((e, t) => Number(t.balance - e.balance)));
			let a = (await Promise.allSettled(i.map((async (e) => ({
				...e,
				quote: await x({
					isTestnet: !1,
					input: b({
						amount: Q.toString(),
						user: q.address,
						recipient: U,
						destinationChainId: 792703809,
						destinationCurrency: "11111111111111111111111111111111",
						originChainId: e.chain.id
					})
				})
			}))))).filter(((e) => e.status === "fulfilled")).map(((e) => e.value));
			if (a.length < 1) return void k(new h(`Unable to fetch quotes for bridging. Wallet ${_(q.address)} does not have enough funds.`, void 0, g.INSUFFICIENT_BALANCE));
			let o = a.map((({ quote: e, balance: t, chain: n }) => ({
				bridgeTx: y(e),
				balance: t,
				chain: n,
				isErc20Quote: !1
			}))).filter((({ bridgeTx: e }) => !!e));
			if (o.length > 1) return void Se(o);
			let s = o.at(0);
			s ? (L(!0), Z({
				data: s.bridgeTx.data,
				to: s.bridgeTx.to,
				value: s.bridgeTx.value,
				requestId: s.bridgeTx.requestId,
				chain: s.chain
			})) : k(new h(`Unable to select bridge option from quotes. Wallet ${_(q.address)} does not have enough funds.`, void 0, g.INSUFFICIENT_BALANCE));
		})().catch(console.error);
	}), [Y]), (0, C.useEffect)((() => {
		(async () => {
			let e, r;
			if (!Y || !q || P || R || !X) return;
			F(!0);
			let i = te({
				chain: X.chain,
				transport: ne(_e(X.chain, t, n))
			});
			try {
				e = await i.prepareTransactionRequest({
					account: q.address,
					to: X.to,
					chain: X.chain,
					data: X.data,
					value: BigInt(X.value ?? 0)
				});
			} catch (e) {
				console.error(e), M.length > 1 && j(e.shortMessage ?? "Something went wrong");
			}
			if (e) {
				e.type === "eip1559" || e.type === "eip4844" || e.type === "eip7702" ? e.gasPrice !== void 0 && delete e.gasPrice : (e.type === "legacy" || e.type === "eip2930") && (e.maxFeePerGas !== void 0 && delete e.maxFeePerGas, e.maxPriorityFeePerGas !== void 0 && delete e.maxPriorityFeePerGas), F(!1), z(!0);
				try {
					await Y.switchChain({ id: X.chain.id });
				} catch {
					await Y.addChain({ chain: X.chain }), await Y.switchChain({ id: X.chain.id });
				}
				try {
					r = await Y.sendTransaction(e);
				} catch (e) {
					console.error(e), e.name === "TransactionExecutionError" && (M.length < 1 ? k(new h(e.shortMessage, void 0, g.TRANSACTION_FAILURE)) : j(e.shortMessage ?? "Something went wrong"));
				}
				if (r) return await Y.waitForTransactionReceipt({ hash: r }), I ? (H("pending"), Te(r), void De(X.requestId)) : (z(!1), V(!0), void T({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						provider: "external",
						status: "success",
						txHash: r,
						address: q.address,
						chainId: X.chain.id,
						chainType: "ethereum",
						value: X.value ? c(BigInt(X.value), 18) : void 0,
						token: "ETH",
						destination: U,
						destinationClusterName: "mainnet-beta",
						destinationChainType: "solana",
						destinationValue: c(Q, 9),
						destinationToken: "SOL"
					}
				}));
				z(!1);
			} else F(!1);
		})().catch(console.error);
	}), [Y, X]), ue({
		transactionHash: we,
		requestId: Ee,
		isTestnet: !1,
		bridgingStatus: Oe,
		setBridgingStatus: H,
		onSuccess({ transactionHash: e }) {
			L(!1), V(!0), T({
				eventName: "sdk_fiat_on_ramp_completed_with_status",
				payload: {
					provider: "external",
					status: "success",
					txHash: e,
					address: q?.address,
					chainId: X?.chain.id,
					chainType: "ethereum",
					value: X?.value ? c(BigInt(X.value), 18) : void 0,
					token: "ETH",
					destination: U,
					destinationClusterName: "mainnet-beta",
					destinationChainType: "solana",
					destinationValue: c(Q, 9),
					destinationToken: "SOL"
				}
			});
		},
		onFailure({ error: e }) {
			L(!1), k(e);
		}
	}), (0, C.useEffect)((() => {
		O && (be({
			funding: E?.funding,
			solanaFundingData: E?.solanaFundingData,
			sendTransaction: E?.sendTransaction,
			errorModalData: {
				error: O,
				previousScreen: "TransferFromWalletScreen"
			}
		}), ye("ErrorScreen", !1));
	}), [O]), (0, C.useEffect)((() => {
		if (!B) return;
		let e = setTimeout(w, 4e3);
		return () => clearTimeout(e);
	}), [B]), B) return (0, S.jsxs)(S.Fragment, { children: [
		/*#__PURE__*/ (0, S.jsx)(m, {}),
		/*#__PURE__*/ (0, S.jsx)(u, {}),
		/*#__PURE__*/ (0, S.jsxs)(d, { children: [/*#__PURE__*/ (0, S.jsx)(r, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, S.jsx)(oe, {
			title: "Success!",
			description: `You’ve successfully added ${K} SOL to your ${D.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, S.jsx)(f, {}),
		/*#__PURE__*/ (0, S.jsx)(p, {})
	] });
	let $ = M[N];
	return M.length > 1 && $ ? /*#__PURE__*/ (0, S.jsx)(o, {
		displayName: J,
		configuredFundingChain: W,
		formattedBalance: Ne,
		fundingAmount: K,
		fundingCurrency: "SOL",
		fundingAmountInUsd: Fe,
		options: M,
		selectedOption: $,
		isPreparing: P,
		isSubmitting: R,
		addressToFund: U,
		fundingWalletAddress: q?.address || "",
		errorMessage: A,
		onSubmit: () => {
			if (E.funding?.amount === K) return L(!0), void Z({
				to: $.bridgeTx.to,
				data: $.bridgeTx.data,
				value: $.bridgeTx.value,
				requestId: $.bridgeTx.requestId,
				chain: $.chain
			});
			(async function() {
				if (q && $) try {
					let e = await x({
						isTestnet: !1,
						input: b({
							amount: Q.toString(),
							user: q.address,
							recipient: U,
							destinationChainId: fe,
							destinationCurrency: de,
							originChainId: $.chain.id
						})
					}), t = y(e);
					if (!t) throw Error("Invalid transaction request");
					L(!0), Z({
						data: t.data,
						to: t.to,
						value: t.value,
						requestId: t.requestId,
						chain: $.chain
					});
				} catch (e) {
					console.error(e), k(new h("Unable to fetch quotes for bridging", e, g.INSUFFICIENT_BALANCE));
				}
			})().catch(console.error);
		},
		onSelect: (e) => {
			e !== N && (j(null), Ce(e));
		},
		onAmountChange: ke
	}) : R && q ? /*#__PURE__*/ (0, S.jsx)(ve, {
		walletClientType: q?.walletClientType || "unknown",
		displayName: J,
		addressToFund: U,
		isBridging: I,
		isErc20Flow: !1,
		chainId: "solana",
		chainName: me(W),
		totalPriceInUsd: void 0,
		totalPriceInNativeCurrency: void 0,
		gasPriceInUsd: void 0,
		gasPriceInNativeCurrency: void 0
	}) : /*#__PURE__*/ (0, S.jsxs)(S.Fragment, { children: [
		/*#__PURE__*/ (0, S.jsx)(m, {}),
		/*#__PURE__*/ (0, S.jsx)(se, {}),
		/*#__PURE__*/ (0, S.jsx)("div", { style: { marginTop: "1rem" } }),
		/*#__PURE__*/ (0, S.jsx)(p, {})
	] });
} };
export { w as AwaitingEvmToSolBridgingScreen, w as default };
