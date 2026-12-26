import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./CheckCircleIcon-CWgfh47C.js";
import { t as i } from "./parseEther-B9JX4giX.js";
import { i as ee, n as te, r as a, t as o } from "./BridgeNetworkSelectionView-BBhFlM-X-CYwz4srB.js";
import { a as s, i as c, n as l } from "./_esm-DvgOagL1.js";
import { Xt as ne } from "./call-CzYIhsR4.js";
import { C as u } from "./AbiItem-DqXzfrn1.js";
import { _ as re, ht as ie, k as ae, st as oe } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { n as se, o as ce, u as le } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { r as d } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { n as ue } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { t as f } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as de } from "./index-CWARkn2w-nZT-QalK.js";
import { i as p, s as m } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { d as h, m as fe } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as pe } from "./useGetTokenPrice-BI1Qc_Tm-BI-tqHmr.js";
import { y as me } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { n as he, t as ge } from "./transfer-6YztDh-t-DtFxIH2q.js";
import { t as _e } from "./formatErc20TokenAmount-BuPk9xcy-BqnIcPcC.js";
import { a as ve, i as g, n as ye, o as be } from "./ethers-P9w5yygA-DRgPCHlZ.js";
import { t as xe } from "./analytics-mkkvFRju-5Ahnq19M.js";
import { a as Se, c as _, i as Ce, n as we, r as Te } from "./reservoir-DPjsPZ0T-BoKa1n9t.js";
import { E as v } from "./index-Dds9DavK-QXoOBD8r.js";
import { t as Ee } from "./getErc20Balance-ByUhZ_P--CUebyPX4.js";
import { s as De } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { t as Oe } from "./TransferOrBridgeLoadingScreen-lA-PrNzV-Bjutz5e6.js";
// node_modules/@privy-io/react-auth/dist/esm/AwaitingExternalEthereumTransferScreen-CD3QkQSZ.mjs
var y = n(), b = /* @__PURE__ */ e(t(), 1), x = { component: () => {
	let { rpcConfig: e, appId: t, closePrivyModal: n, createAnalyticsEvent: x } = oe(), { navigate: ke, setModalData: S, data: C } = re(), w = ae(), { wallets: Ae } = me(), [je, Me] = (0, b.useState)(!1), [T, Ne] = (0, b.useState)(0n), [E, D] = (0, b.useState)(!1), [O, k] = (0, b.useState)(null), [Pe, A] = (0, b.useState)(null), [j, Fe] = (0, b.useState)([]), [M, Ie] = (0, b.useState)(0), [N, P] = (0, b.useState)([]), [Le, F] = (0, b.useState)(!1), [I, L] = (0, b.useState)(!1), [Re, R] = (0, b.useState)(!1), [z, ze] = (0, b.useState)(!1), [Be, Ve] = (0, b.useState)(), [He, Ue] = (0, b.useState)(), [We, Ge] = (0, b.useState)();
	if (!C?.funding || C.funding.chainType !== "ethereum") throw Error("Invalid funding data");
	let { erc20ContractInfo: B, chain: V, connectedWallet: Ke } = C.funding, H = C.funding.address, U = C.funding.erc20Address, [W, qe] = (0, b.useState)(C.funding.amount);
	(0, b.useEffect)((() => {
		U && !B && k(Error("Unable to fetch token details"));
	}), []);
	let G = !!U && !!B, K = G ? BigInt(parseFloat(W) * 10 ** B.decimals) : i(W), q = (Ke?.type === "ethereum" ? Ke : void 0) ?? Ae[0], Je = fe(q?.walletClientType || "unknown")?.name || "wallet", [J, Ye] = (0, b.useState)(null);
	(0, b.useEffect)((() => {
		(async () => {
			if (!q) return;
			let e = await q.getEthereumProvider();
			Ye(ee({
				account: q.address,
				transport: a(e)
			}).extend(s));
		})().catch(console.error);
	}), [q]);
	let [Xe, Ze] = (0, b.useState)(0n);
	(0, b.useEffect)((() => {
		c({
			chain: V,
			transport: l(De(V, e, t))
		}).getBalance({ address: H }).then(Ze).catch(console.error);
	}), []);
	let [Qe, $e] = (0, b.useState)(0n);
	(0, b.useEffect)((() => {
		G && Ee({
			chain: V,
			address: H,
			appId: t,
			rpcConfig: e,
			erc20Address: U
		}).then(((e) => $e(e.balance))).catch(console.error);
	}), []);
	let { tokenPrice: Y } = pe(V.id), [X, Z] = (0, b.useState)({
		to: H,
		chain: V,
		value: K,
		data: void 0,
		requestId: void 0
	});
	(0, b.useEffect)((() => {
		(async () => {
			let n, r;
			if (!J || !q || Le || Re) return;
			F(!0);
			let i = c({
				chain: X.chain,
				transport: l(De(X.chain, e, t))
			});
			if (G && !X.data) return await i.simulateContract({
				address: U,
				chain: X.chain,
				abi: he,
				functionName: "transfer",
				args: [H, K],
				account: q.address
			}).catch(((e) => {
				if (e?.cause?.name === "ContractFunctionZeroDataError" || e?.message?.includes("returned no data")) return i.simulateContract({
					address: U,
					chain: X.chain,
					abi: ge,
					functionName: "transfer",
					args: [H, K],
					account: q.address
				}).catch(((e) => {
					console.warn("Simulated token transfer failed with error, fetching bridge options.", e);
				}));
				console.warn("Simulated token transfer failed with error, fetching bridge options.", e);
			})) ? (F(!1), void Z({
				to: U,
				chain: X.chain,
				data: ne({
					abi: he,
					functionName: "transfer",
					args: [H, K]
				}),
				value: "0x0",
				requestId: void 0
			})) : (F(!1), void D(!0));
			try {
				n = await i.prepareTransactionRequest({
					account: q.address,
					to: X.to,
					chain: X.chain,
					data: X.data,
					value: BigInt(X.value ?? 0)
				});
			} catch (e) {
				if (console.error(e), j.length > 1) A(e.shortMessage ?? "Something went wrong");
				else if (I && j.length === 0) return void k(new p(`Wallet ${h(q.address)} does not have enough funds.`, void 0, m.INSUFFICIENT_BALANCE));
			}
			if (!n) return F(!1), void D(!0);
			n.type === "eip1559" || n.type === "eip4844" || n.type === "eip7702" ? n.gasPrice !== void 0 && delete n.gasPrice : (n.type === "legacy" || n.type === "eip2930") && (n.maxFeePerGas !== void 0 && delete n.maxFeePerGas, n.maxPriorityFeePerGas !== void 0 && delete n.maxPriorityFeePerGas), F(!1), R(!0), Me(!0), Ne(n.gas);
			try {
				await J.switchChain({ id: X.chain.id });
			} catch {
				await J.addChain({ chain: X.chain }), await J.switchChain({ id: X.chain.id });
			}
			try {
				r = await J.sendTransaction(n);
			} catch (e) {
				if (console.error(e), e.name === "TransactionExecutionError") {
					if (j.length < 1) {
						let t = e.shortMessage;
						(e.shortMessage.includes("rejected the request") || e.details.includes("rejected the request")) && (t = "User rejected the request."), k(new p(t, void 0, m.TRANSACTION_FAILURE));
					} else A(e.shortMessage ?? "Something went wrong");
				}
			}
			if (r) {
				if (await J.waitForTransactionReceipt({ hash: r }), R(!1), I) {
					if (N.length > 0) {
						let [e, ...t] = N;
						if (!e) return;
						P(t), Z(e);
						return;
					}
					Ve(r), Ue(X.requestId), Ge("pending");
					return;
				}
				ze(!0), S(v(C, "completed", r, q?.walletClientType, G, B, V)), x({
					eventName: xe,
					payload: {
						provider: "external",
						status: "success",
						txHash: r,
						address: q.address,
						chainId: X.chain.id,
						chainType: "ethereum",
						value: X.value ? u(BigInt(X.value), B?.decimals ?? 18) : void 0,
						token: B?.symbol ?? U ?? "ETH",
						destinationAddress: H,
						destinationChainId: V.id,
						destinationChainType: "ethereum",
						destinationValue: K ? u(K, B?.decimals ?? 18) : void 0,
						destinationToken: B?.symbol ?? U ?? V.nativeCurrency.name
					}
				});
			} else R(!1);
		})().catch(console.error);
	}), [J, X]), (0, b.useEffect)((() => {
		(async () => {
			if (!E || !J || !q) return;
			let n = ie(w.chains).filter(((e) => e.id !== V.id && !!e.testnet == !!V.testnet));
			G && n.unshift(V);
			let r = await te({
				chains: n,
				address: q.address,
				appId: t,
				rpcConfig: e
			}), i = G ? r.filter(((e) => e.balance > 0n)) : r.filter(((e) => e.balance > K)), ee = G && r.every(((e) => e.balance === 0n));
			if (i.length < 1) return void k(new p(ee ? `Wallet ${h(q.address)} doesn't have enough funds to cover gas fees. Top up your wallet and try again.` : `Wallet ${h(q.address)} does not have enough funds.`, void 0, m.INSUFFICIENT_BALANCE));
			i.sort(((e, t) => Number(G ? (t.erc20Balance ?? 0n) - (e.erc20Balance ?? 0n) : t.balance - e.balance)));
			let a = i.flatMap(((e) => {
				let t = [{
					...e,
					isErc20Quote: !1,
					isTestnet: !!V.testnet,
					input: _({
						amount: K.toString(),
						user: q.address,
						recipient: H,
						destinationChainId: V.id,
						destinationCurrency: U,
						originChainId: e.chain.id
					})
				}];
				return G && U && (e.erc20Balance ?? 0n) > 0n && t.push({
					...e,
					isErc20Quote: !0,
					isTestnet: !!V.testnet,
					input: _({
						amount: K.toString(),
						user: q.address,
						recipient: H,
						destinationChainId: V.id,
						destinationCurrency: U,
						originChainId: e.chain.id,
						originCurrency: e.erc20Address
					})
				}), t;
			})), o = (await Promise.allSettled(a.map((async (e) => ({
				...e,
				quote: await we(e)
			}))))).filter(((e) => e.status === "fulfilled")).map(((e) => e.value));
			if (o.length < 1) return void k(new p(`Wallet ${h(q.address)} does not have enough funds.`, void 0, m.INSUFFICIENT_BALANCE));
			let s = o.map(((e) => ({
				bridgeTx: Se(e.quote),
				allTxSteps: Te(e.quote),
				balance: e.balance,
				chain: e.chain,
				erc20Balance: e.erc20Balance,
				isErc20Quote: e.isErc20Quote
			}))).filter(((e) => !!e.bridgeTx));
			if (s.length > 1) return void Fe(s);
			let c = s[0];
			if (!c) return void k(new p(`Wallet ${h(q.address)} does not have enough funds.`, void 0, m.INSUFFICIENT_BALANCE));
			let [l, ...ne] = c.allTxSteps ?? [c.bridgeTx];
			l ? (L(!0), P(ne.map(((e) => ({
				...e,
				chain: c.chain
			})))), Z({
				data: l.data,
				to: l.to,
				value: l.value,
				requestId: l.requestId,
				chain: c.chain
			})) : k(new p(`Wallet ${h(q.address)} does not have enough funds.`, void 0, m.INSUFFICIENT_BALANCE));
		})().catch(console.error);
	}), [E]), Ce({
		transactionHash: Be,
		requestId: He,
		isTestnet: !!V.testnet,
		bridgingStatus: We,
		setBridgingStatus: Ge,
		onSuccess({ transactionHash: e }) {
			L(!1), ze(!0), S(v(C, "completed", e, q?.walletClientType, G, B, V)), x({
				eventName: xe,
				payload: {
					provider: "external",
					status: "success",
					txHash: e,
					address: q?.address,
					chainId: X.chain.id,
					chainType: "ethereum",
					value: X.value ? u(BigInt(X.value), B?.decimals ?? 18) : void 0,
					token: B?.symbol ?? U ?? "ETH",
					destinationAddress: H,
					destinationChainId: V.id,
					destinationChainType: "ethereum",
					destinationValue: K ? u(K, B?.decimals ?? 18) : void 0,
					destinationToken: B?.symbol ?? U ?? V.nativeCurrency.name
				}
			});
		},
		onFailure({ error: e }) {
			L(!1), k(e);
		}
	}), (0, b.useEffect)((() => {
		O && (S({
			funding: C?.funding,
			solanaFundingData: C?.solanaFundingData,
			sendTransaction: C?.sendTransaction,
			errorModalData: {
				error: O,
				previousScreen: "TransferFromWalletScreen"
			}
		}), ke("ErrorScreen", !1));
	}), [O]);
	let et = !G && Y ? ve(W ?? "0", Y) : void 0, Q = G ? T : ye([T, K]), tt = Q && Y ? be(Q, Y) : void 0, nt = Q ? g(Q, C?.funding?.erc20Address ? C?.funding?.erc20ContractInfo?.symbol || "ETH" : C?.funding?.chain.nativeCurrency.symbol || "ETH") : void 0, rt = T && Y ? be(T, Y) : void 0, it = T ? g(T, V?.nativeCurrency?.symbol || "ETH") : void 0;
	if ((0, b.useEffect)((() => {
		if (!z) return;
		let e = setTimeout(n, 4e3);
		return () => clearTimeout(e);
	}), [z]), z) return (0, y.jsxs)(y.Fragment, { children: [
		/*#__PURE__*/ (0, y.jsx)(f, {}),
		/*#__PURE__*/ (0, y.jsx)(se, {}),
		/*#__PURE__*/ (0, y.jsxs)(ce, { children: [/*#__PURE__*/ (0, y.jsx)(r, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, y.jsx)(ue, {
			title: "Success!",
			description: `You’ve successfully added ${W} ${G ? B.symbol : V.nativeCurrency.symbol} to your ${w.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, y.jsx)(le, {}),
		/*#__PURE__*/ (0, y.jsx)(d, {})
	] });
	let at = G ? `${_e({
		amount: Qe,
		decimals: B.decimals
	})}  ${B.symbol}` : g(Xe, V.nativeCurrency.symbol, 3, !0), $ = j[M];
	return j.length > 1 && $ ? /*#__PURE__*/ (0, y.jsx)(o, {
		displayName: Je,
		configuredFundingChain: V,
		formattedBalance: at,
		fundingAmount: W,
		fundingCurrency: G ? B.symbol : V.nativeCurrency.symbol,
		fundingAmountInUsd: et,
		options: j,
		selectedOption: $,
		isPreparing: Le,
		isSubmitting: Re,
		addressToFund: H,
		fundingWalletAddress: q?.address || "",
		errorMessage: Pe,
		onSubmit: () => {
			if (C.funding?.amount === W) {
				let [e, ...t] = $.allTxSteps ?? [$.bridgeTx];
				if (!e) return;
				L(!0), P(t.map(((e) => ({
					...e,
					chain: $.chain
				})))), Z({
					to: e.to,
					data: e.data,
					value: e.value,
					requestId: e.requestId,
					chain: $.chain
				});
			} else (async function() {
				if (q && $) try {
					let e = await we({
						isTestnet: !!V.testnet,
						input: _({
							amount: K.toString(),
							user: q.address,
							recipient: H,
							destinationChainId: V.id,
							destinationCurrency: U,
							originChainId: $.chain.id
						})
					}), [t, ...n] = Te(e);
					if (!t) throw Error("Invalid transaction request");
					L(!0), P(n.map(((e) => ({
						...e,
						chain: $.chain
					})))), Z({
						data: t.data,
						to: t.to,
						value: t.value,
						requestId: t.requestId,
						chain: $.chain
					});
				} catch (e) {
					console.error(e), k(new p("Unable to fetch quotes for bridging", e, m.INSUFFICIENT_BALANCE));
				}
			})().catch(console.error);
		},
		onSelect: (e) => {
			e !== M && (A(null), Ie(e));
		},
		onAmountChange: qe
	}) : je && T && q && C?.funding ? /*#__PURE__*/ (0, y.jsx)(Oe, {
		walletClientType: q?.walletClientType || "unknown",
		displayName: Je,
		addressToFund: H,
		isBridging: I,
		isErc20Flow: G,
		totalPriceInUsd: tt,
		totalPriceInNativeCurrency: nt,
		gasPriceInUsd: rt,
		gasPriceInNativeCurrency: it,
		chainId: V.id,
		chainName: V.name
	}) : /*#__PURE__*/ (0, y.jsxs)(y.Fragment, { children: [
		/*#__PURE__*/ (0, y.jsx)(f, {}),
		/*#__PURE__*/ (0, y.jsx)(de, {}),
		/*#__PURE__*/ (0, y.jsx)("div", { style: { marginTop: "1rem" } }),
		/*#__PURE__*/ (0, y.jsx)(d, {})
	] });
} };
export { x as AwaitingExternalEthereumTransferScreen, x as default };
