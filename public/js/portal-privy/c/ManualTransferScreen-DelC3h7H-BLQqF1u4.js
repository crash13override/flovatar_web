import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { C as r } from "./AbiItem-DqXzfrn1.js";
import { B as i, I as a } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { l as o, r as s } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as c } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { t as l } from "./QrCode-DfzyyKYn-tzqnp3km.js";
import { t as u } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as d } from "./InfoBanner-Cb3p1z12-Cs5irCaA.js";
import { t as f } from "./Subtitle-CV-2yKE4-CKh1Pt0m.js";
import { t as p } from "./Title-BnzYV3Is-Dms0zHVF.js";
import { t as m } from "./WalletInfoCard-B8sIBpRh-BzFlY4xd.js";
import { _ as h, k as g, st as _ } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { d as v, w as y } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as b } from "./useWalletBalance-Cmnm33sH-D5TKLRtT.js";
import { y as x } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import "./analytics-mkkvFRju-5Ahnq19M.js";
import { T as S, x as C } from "./index-Dds9DavK-QXoOBD8r.js";
import { t as w } from "./getChainName-DjpPdUSc-D7nb3kMJ.js";
import { t as T } from "./getUsdcMintAddress-BVgm9GRo-CslgY3GX.js";
import { n as E } from "./transaction-BNTP-bFm-Ty5jzsSq.js";
import { t as D } from "./getErc20Balance-ByUhZ_P--CUebyPX4.js";
// node_modules/@privy-io/react-auth/dist/esm/ManualTransferScreen-DelC3h7H.mjs
var O = n(), k = /* @__PURE__ */ e(t(), 1), A = { component: () => {
	let { wallets: e } = x(), { connectors: t } = _(), n = t.filter(y).flatMap(((e) => e.wallets)), { data: C, setModalData: A, navigate: M, lastScreen: N } = h(), { rpcConfig: P, appId: F, createAnalyticsEvent: I, closePrivyModal: L } = _(), R = g(), [z, B] = (0, k.useState)(void 0), [V, H] = (0, k.useState)(!1), U = C?.funding, { reloadBalance: W } = b({
		rpcConfig: P,
		appId: F,
		address: U.chainType === "ethereum" ? U.address : void 0,
		chain: U.chainType === "ethereum" ? U.chain : void 0
	}), G = U.chainType === "solana", K = G ? U.isUSDC ? "USDC" : "SOL" : U.erc20Address ? U.erc20ContractInfo?.symbol : U.chain.nativeCurrency.symbol, q = G ? n.find((({ address: e }) => e === U.address)) : e.find((({ address: e }) => v(e) === v(U.address)));
	if (!U) return A({
		errorModalData: {
			error: Error("Couldn't find funding config"),
			previousScreen: N || "FundingMethodSelectionScreen"
		},
		funding: C?.funding,
		solanaFundingData: C?.solanaFundingData,
		sendTransaction: C?.sendTransaction
	}), M("ErrorScreen"), /*#__PURE__*/ (0, O.jsx)(O.Fragment, {});
	(0, k.useEffect)((() => {
		let e = G ? async function() {
			if (U.chainType !== "solana") return;
			let e = R.solanaRpcs[U.chain];
			e ? (U.isUSDC ? async function({ rpc: e, address: t, mintAddress: n }) {
				let r = (await e.getTokenAccountsByOwner(t, { mint: n }, {
					encoding: "jsonParsed",
					commitment: "confirmed"
				}).send()).value[0]?.account;
				return r ? BigInt(r.data.parsed.info.tokenAmount.amount) : 0n;
			}({
				rpc: e.rpc,
				address: U.address,
				mintAddress: T(U.chain)
			}) : S({
				rpc: e.rpc,
				address: U.address
			})).then(((e) => {
				let t = BigInt(e);
				z && t > z && (H(!0), I({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						provider: "manual",
						status: "success",
						chainType: "solana",
						address: q?.address,
						value: U.isUSDC ? r(t - z, 6) : r(t - z, 9),
						token: U.isUSDC ? "USDC" : "SOL"
					}
				})), B(t);
			})) : console.warn("Unable to load solana rpc, skipping balance");
		} : async function() {
			U.chainType === "ethereum" && (async () => {
				if (!U.erc20Address) return await W() ?? BigInt(0);
				{
					let { balance: e } = await D({
						chain: U.chain,
						address: U.address,
						erc20Address: U.erc20Address,
						rpcConfig: P,
						appId: F
					});
					return e;
				}
			})().then(((e) => {
				z && e > z && (H(!0), I({
					eventName: "sdk_fiat_on_ramp_completed_with_status",
					payload: {
						provider: "manual",
						status: "success",
						chainType: "ethereum",
						address: q?.address,
						chainId: U.chain.id,
						value: r(e - z, U.erc20ContractInfo?.decimals ?? 18),
						token: U.erc20ContractInfo?.symbol ?? U.erc20Address ?? "ETH"
					}
				})), B(e);
			})).catch((() => B(void 0)));
		}, t = setInterval(e, 2e3);
		return e(), () => clearInterval(t);
	}), [z]);
	let J = (0, k.useMemo)((() => z == null ? "" : U.isUSDC ? i({
		amount: z,
		decimals: 6
	}) : G ? E(z, 3, !0, !0) : U.erc20ContractInfo?.decimals == null ? a({ wei: z }) : i({
		amount: z,
		decimals: U.erc20ContractInfo.decimals
	})), [
		z,
		G,
		U
	]), Y = U.chainType === "ethereum" ? U.chain.name : w(U.chain), X = (0, k.useMemo)((() => U.uiConfig?.receiveFundsTitle === "" ? null : /*#__PURE__*/ (0, O.jsx)(p, { children: U.uiConfig?.receiveFundsTitle ?? `Receive ${U.amount} ${K ?? ""}`.trim() })), [
		U.uiConfig?.receiveFundsTitle,
		U.amount,
		K
	]), Z = (0, k.useMemo)((() => U.uiConfig?.receiveFundsSubtitle === "" ? null : /*#__PURE__*/ (0, O.jsx)(f, { children: U.uiConfig?.receiveFundsSubtitle ?? `Scan this code or copy your wallet address to receive funds on ${Y}.` })), [U.uiConfig?.receiveFundsSubtitle, Y]), Q = U.chainType === "solana" && U.isUSDC && T(U.chain) ? `?spl-token=${T(U.chain)}` : "";
	/*#__PURE__*/ return (0, O.jsxs)(O.Fragment, { children: [
		/*#__PURE__*/ (0, O.jsx)(u, {}),
		X,
		Z,
		/*#__PURE__*/ (0, O.jsxs)(c, {
			style: {
				gap: "1rem",
				margin: X || Z ? "1rem 0" : "0"
			},
			children: [
				/*#__PURE__*/ (0, O.jsx)(l, {
					url: `${U.chainType}:${U.address}${Q}`,
					size: 200,
					squareLogoElement: j
				}),
				/*#__PURE__*/ (0, O.jsxs)(d, {
					theme: R.appearance.palette.colorScheme,
					children: [
						"Make sure to send funds on ",
						Y,
						"."
					]
				}),
				/*#__PURE__*/ (0, O.jsx)(m, {
					title: "Your wallet",
					errMsg: void 0,
					showCopyButton: !0,
					balance: `${J} ${K}`,
					address: U.address
				}),
				V && /*#__PURE__*/ (0, O.jsx)(o, {
					onClick: () => L({
						shouldCallAuthOnSuccess: !1,
						isSuccess: !0
					}),
					children: "Continue"
				})
			]
		}),
		/*#__PURE__*/ (0, O.jsx)(s, {})
	] });
} }, j = ({ ...e }) => /*#__PURE__*/ (0, O.jsx)(C, {
	color: "black",
	...e
});
export { A as ManualTransferScreen, A as default };
