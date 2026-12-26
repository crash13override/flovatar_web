import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { t as r } from "./CheckCircleIcon-CWgfh47C.js";
import { W as i } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { l as a, r as o } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { d as s, n as c, o as l, u } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { n as d } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { t as f } from "./FundWalletMethodHeader-BhBYefAU-BKXR9jls.js";
import { t as ee } from "./InjectedWalletIcon-DLcYOGDj-CkyGA1D-.js";
import { t as te } from "./index-CWARkn2w-nZT-QalK.js";
import { a as p, i as m, n as h, t as g } from "./Value-DTgR824E-B6KnuKpo.js";
import { _ as ne, g as re, k as ie, st as ae } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { i as _, s as v } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { a as oe, n as se, o as ce } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { t as le } from "./useGetTokenPrice-BI1Qc_Tm-BI-tqHmr.js";
import "./analytics-mkkvFRju-5Ahnq19M.js";
import { _ as y, a as b, c as x, d as S, f as C, g as w, i as T, l as E, m as D, p as O, r as k, t as A, u as j } from "./index.browser-CFBh9ZRR.js";
import { t as M, x as N } from "./index.browser-zXkCj9Pk.js";
import { A as P, k as F, lt as I } from "./index.browser-CiSQ0byf.js";
import { t as L } from "./index.browser-Jw4fn-50.js";
import { l as R, o as z, t as B } from "./getFormattedUsdFromLamports-De3U9GlO-CnP_X-cG.js";
import { t as ue } from "./getUsdcMintAddress-BVgm9GRo-CslgY3GX.js";
import { n as V, t as de } from "./simulateTransaction-DhlUwoow-Bbg7uUsj.js";
import { t as fe } from "./getChainName-DjpPdUSc-D7nb3kMJ.js";
import { F as H } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
// node_modules/@solana/signers/dist/index.browser.mjs
function U(e) {
	return "modifyAndSignTransactions" in e && typeof e.modifyAndSignTransactions == "function";
}
function W(e) {
	return "signTransactions" in e && typeof e.signTransactions == "function";
}
function G(e) {
	return "signAndSendTransactions" in e && typeof e.signAndSendTransactions == "function";
}
function pe(e) {
	return W(e) || U(e) || G(e);
}
function K(e, t) {
	Object.freeze(e);
	let n = {
		...t,
		feePayer: e
	};
	return Object.freeze(n), n;
}
globalThis.TextEncoder;
// node_modules/@privy-io/react-auth/dist/esm/getAddressFromBuffer-B3izNS1n.mjs
var q = /* @__PURE__ */ e(t(), 1), J = n();
function me(e) {
	return M().decode(e);
}
// node_modules/@solana/program-client-core/dist/index.browser.mjs
function Y(e, t) {
	if (t == null) throw new I(F, { inputName: e });
	return t;
}
function he(e, t) {
	let n = Y(e, t);
	return typeof t == "object" && "address" in n ? n.address : Array.isArray(n) ? n[0] : n;
}
function X(e, t) {
	return (n, r) => {
		if (!r.value) return t === "omitted" ? void 0 : Object.freeze({
			address: e,
			role: E.READONLY
		});
		if (ge(r.value)) return Object.freeze({
			address: r.value.address,
			role: r.value.role,
			..."signer" in r.value && r.value.signer ? { signer: r.value.signer } : {}
		});
		let i = r.isSigner ?? "either", a = i !== !1 && _e(r.value);
		if (!a && i === !0) throw new I(P, { inputName: n });
		let o = r.isWritable ? E.WRITABLE : E.READONLY;
		return Object.freeze({
			address: he(n, r.value),
			role: a ? j(o) : o,
			...a ? { signer: r.value } : {}
		});
	};
}
function ge(e) {
	return typeof e == "object" && "role" in e && typeof e.role == "number";
}
function _e(e) {
	return !!e && typeof e == "object" && "address" in e && typeof e.address == "string" && pe(e);
}
// node_modules/@privy-io/react-auth/dist/esm/Table-MZQMZ2fn.mjs
function ve({ rows: e }) {
	/*#__PURE__*/ return (0, J.jsx)(p, { children: e.filter(((e) => !!e)).map(((e, t) => e.value != null || e.isLoading ? /*#__PURE__*/ (0, J.jsxs)(m, { children: [/*#__PURE__*/ (0, J.jsx)(g, { children: e.label }), /*#__PURE__*/ (0, J.jsx)(h, {
		$isLoading: e.isLoading,
		children: e.value
	})] }, t) : null)) });
}
function ye() {
	return N(S([["discriminator", C()], ["amount", O()]]), (e) => ({
		...e,
		discriminator: 2
	}));
}
function be(e, t) {
	let n = t?.programAddress ?? "11111111111111111111111111111111", r = typeof n == "string" ? n : n.address, i = X(r, "omitted"), a = {
		source: {
			value: e.source ?? null,
			isSigner: !0,
			isWritable: !0
		},
		destination: {
			value: e.destination ?? null,
			isSigner: !1,
			isWritable: !0
		}
	}, o = { ...e };
	return Object.freeze({
		accounts: [i("source", a.source), i("destination", a.destination)],
		data: ye().encode(o),
		programAddress: r
	});
}
// node_modules/@solana-program/token/dist/src/index.mjs
async function Z(e, t = {}) {
	let { programAddress: n = "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL" } = t, r = typeof n == "string" ? n : n.address;
	return await y({
		programAddress: r,
		seeds: [
			w().encode(e.owner),
			w().encode(e.tokenProgram),
			w().encode(e.mint)
		]
	});
}
function xe() {
	return N(S([["discriminator", D()]]), (e) => ({
		...e,
		discriminator: 1
	}));
}
function Se(e, t) {
	let n = t?.programAddress ?? "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL", r = typeof n == "string" ? n : n.address, i = X(r, "programId"), a = {
		payer: {
			value: e.payer ?? null,
			isSigner: !0,
			isWritable: !0
		},
		ata: {
			value: e.ata ?? null,
			isSigner: !1,
			isWritable: !0
		},
		owner: {
			value: e.owner ?? null,
			isSigner: !1,
			isWritable: !1
		},
		mint: {
			value: e.mint ?? null,
			isSigner: !1,
			isWritable: !1
		},
		systemProgram: {
			value: e.systemProgram ?? null,
			isSigner: !1,
			isWritable: !1
		},
		tokenProgram: {
			value: e.tokenProgram ?? null,
			isSigner: !1,
			isWritable: !1
		}
	};
	return a.tokenProgram.value || (a.tokenProgram.value = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"), a.systemProgram.value || (a.systemProgram.value = "11111111111111111111111111111111"), Object.freeze({
		accounts: [
			i("payer", a.payer),
			i("ata", a.ata),
			i("owner", a.owner),
			i("mint", a.mint),
			i("systemProgram", a.systemProgram),
			i("tokenProgram", a.tokenProgram)
		],
		data: xe().encode({}),
		programAddress: r
	});
}
function Ce() {
	return N(S([["discriminator", D()], ["amount", O()]]), (e) => ({
		...e,
		discriminator: 3
	}));
}
function we(e, t) {
	let n = t?.programAddress ?? "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA", r = typeof n == "string" ? n : n.address, i = X(r, "programId"), a = {
		source: {
			value: e.source ?? null,
			isSigner: !1,
			isWritable: !0
		},
		destination: {
			value: e.destination ?? null,
			isSigner: !1,
			isWritable: !0
		},
		authority: {
			value: e.authority ?? null,
			isSigner: "either",
			isWritable: !1
		}
	}, o = { ...e }, s = (o.multiSigners ?? []).map((e) => Y("multiSigners", i("multiSigners", {
		value: e,
		isSigner: !0,
		isWritable: !1
	})));
	return Object.freeze({
		accounts: [
			i("source", a.source),
			i("destination", a.destination),
			i("authority", a.authority),
			...s
		],
		data: Ce().encode(o),
		programAddress: r
	});
}
// node_modules/@privy-io/react-auth/dist/esm/FundSolWalletWithExternalSolanaWallet-DQIXxabu.mjs
function Q(e) {
	return BigInt(Math.floor(1e9 * parseFloat(e)));
}
function $(e) {
	return +Te.format(parseFloat(e.toString()) / 1e9);
}
var Te = Intl.NumberFormat(void 0, { maximumFractionDigits: 8 });
async function Ee({ tx: e, solanaClient: t, amount: n, asset: r, tokenPrice: i }) {
	if (!e) return null;
	if (r === "SOL" && i) {
		let r = Q(n), a = B(r, i), o = await V({
			solanaClient: t,
			tx: e
		});
		return {
			amountInUsd: a,
			feeInUsd: i ? B(o, i) : void 0,
			totalInUsd: B(r + o, i)
		};
	}
	if (r === "USDC" && i) {
		let r = "$" + n, a = await V({
			solanaClient: t,
			tx: e
		}), o = function(e, t) {
			let n = parseFloat(e.toString()) / R * t;
			return n < .01 ? 0 : n;
		}(a, i);
		return {
			amountInUsd: r,
			feeInUsd: B(a, i),
			totalInUsd: "$" + (parseFloat(n) + o).toFixed(2)
		};
	}
	if (r === "SOL") {
		let r = Q(n), i = await V({
			solanaClient: t,
			tx: e
		});
		return {
			amountInSol: n + " SOL",
			feeInSol: $(i) + " SOL",
			totalInSol: $(r + i) + " SOL"
		};
	}
	return {
		amountInUsdc: n + " USDC",
		feeInSol: $(await V({
			solanaClient: t,
			tx: e
		})) + " SOL"
	};
}
var De = { component: function() {
	let e = ie(), { closePrivyModal: t, createAnalyticsEvent: n } = ae(), { data: p, setModalData: m, navigate: h } = ne(), { wallets: g } = se(), [y, S] = (0, q.useState)("preparing"), [C, w] = (0, q.useState)(), [E, D] = (0, q.useState)(), [O, j] = (0, q.useState)();
	if (!p?.solanaFundingData) throw Error("Funding config is missing");
	if (!p.solanaFundingData.sourceWalletData) throw Error("Funding config is missing source wallet data");
	let { amount: M, asset: N, chain: P, sourceWalletData: F, destinationAddress: I, afterSuccessScreen: R } = p.solanaFundingData, V = g.find(((e) => e.address === F.address && H(F.walletClientType) === H(e.standardWallet.name))), U = ce()(P), { tokenPrice: W, isTokenPriceLoading: G } = le("solana");
	return (0, q.useEffect)((() => {
		if (y !== "preparing" || G || !V) return;
		let e = N === "SOL" ? Q(M) : function(e) {
			return BigInt(Math.floor(1e6 * parseFloat(e)));
		}(M);
		D({ amount: (N === "SOL" && W ? B(e, W) : M) ?? M }), (N === "SOL" ? async function({ solanaClient: e, source: t, destination: n, amountInLamports: r }) {
			let { value: i } = await e.rpc.getLatestBlockhash().send(), a = { address: t }, o = L(b({ version: 0 }), ((e) => K(a, e)), ((e) => x(i, e)), ((e) => T(be({
				amount: r,
				source: a,
				destination: n
			}), e)), ((e) => A(e)));
			return new Uint8Array(k().encode(o));
		}({
			solanaClient: U,
			source: V.address,
			destination: I,
			amountInLamports: e
		}) : async function({ solanaClient: e, source: t, destination: n, amountInBaseUnits: r }) {
			let i = ue(e.chain), { value: a } = await e.rpc.getLatestBlockhash().send(), o = { address: t }, [s] = await Z({
				mint: i,
				owner: t,
				tokenProgram: z
			}), [c] = await Z({
				mint: i,
				owner: n,
				tokenProgram: z
			}), [l, u] = await Promise.all([e.rpc.getAccountInfo(s, {
				commitment: "confirmed",
				encoding: "jsonParsed"
			}).send().catch((() => null)), e.rpc.getAccountInfo(c, {
				commitment: "confirmed",
				encoding: "jsonParsed"
			}).send().catch((() => null))]);
			if (!l?.value) throw Error(`Source token account does not exist for address: ${t}`);
			let d = Se({
				payer: o,
				ata: c,
				owner: n,
				mint: i
			}), f = L(b({ version: 0 }), ((e) => K(o, e)), ((e) => x(a, e)), ((e) => u?.value ? e : T(d, e)), ((e) => T(we({
				source: s,
				destination: c,
				authority: o,
				amount: r
			}), e)), ((e) => A(e)));
			return new Uint8Array(k().encode(f));
		}({
			solanaClient: U,
			source: V.address,
			destination: I,
			amountInBaseUnits: e
		})).then(w).catch(((e) => {
			S("error"), j(e);
		}));
	}), [
		y,
		M,
		N,
		P,
		V,
		I,
		G,
		W
	]), (0, q.useEffect)((() => {
		y === "preparing" && C && Ee({
			tx: C,
			solanaClient: U,
			amount: M,
			asset: N,
			tokenPrice: W
		}).then(((e) => {
			S("loaded"), D({
				amount: e?.amountInUsd ?? e?.amountInUsdc ?? e?.amountInSol ?? M,
				fee: e?.feeInUsd ?? e?.feeInSol,
				total: e?.totalInUsd ?? e?.totalInSol
			});
		})).catch(((e) => {
			S("error"), j(e);
		}));
	}), [
		C,
		M,
		N,
		y,
		W
	]), (0, q.useEffect)((() => {
		y === "error" && O && (m({
			errorModalData: {
				error: O,
				previousScreen: "FundSolWalletWithExternalSolanaWallet"
			},
			solanaFundingData: p.solanaFundingData
		}), h("ErrorScreen", !1));
	}), [y, h]), (0, q.useEffect)((() => {
		if (y !== "success") return;
		let e = setTimeout(R ? () => h(R) : t, re);
		return () => clearTimeout(e);
	}), [y]), /*#__PURE__*/ (0, J.jsxs)(J.Fragment, y === "success" ? { children: [
		/*#__PURE__*/ (0, J.jsx)(f, {}),
		/*#__PURE__*/ (0, J.jsx)(c, {}),
		/*#__PURE__*/ (0, J.jsxs)(l, { children: [/*#__PURE__*/ (0, J.jsx)(r, {
			color: "var(--privy-color-success)",
			width: "64px",
			height: "64px"
		}), /*#__PURE__*/ (0, J.jsx)(d, {
			title: "Success!",
			description: `You’ve successfully added ${M} ${N} to your ${e.name} wallet. It may take a minute before the funds are available to use.`
		})] }),
		/*#__PURE__*/ (0, J.jsx)(u, {}),
		/*#__PURE__*/ (0, J.jsx)(o, {})
	] } : y === "preparing" || y === "loaded" || y === "sending" ? { children: [
		/*#__PURE__*/ (0, J.jsx)(f, {}),
		/*#__PURE__*/ (0, J.jsx)(s, {
			style: { marginTop: "16px" },
			children: /*#__PURE__*/ (0, J.jsx)(ee, {
				icon: V?.standardWallet.icon,
				name: V?.standardWallet.name
			})
		}),
		/*#__PURE__*/ (0, J.jsx)(d, {
			style: {
				marginTop: "8px",
				marginBottom: "12px"
			},
			title: y === "sending" && V ? `Confirming with ${V.standardWallet.name}` : "Confirm transaction"
		}),
		/*#__PURE__*/ (0, J.jsx)(ve, { rows: [
			{
				label: "Source",
				value: i(F.address)
			},
			{
				label: "Destination",
				value: i(I)
			},
			{
				label: "Network",
				value: fe(P)
			},
			{
				label: "Amount",
				value: E?.amount,
				isLoading: y === "preparing"
			},
			{
				label: "Estimated fee",
				value: E?.fee,
				isLoading: y === "preparing"
			},
			{
				label: "Total",
				value: E?.total,
				isLoading: y === "preparing"
			}
		] }),
		/*#__PURE__*/ (0, J.jsx)(a, {
			style: { marginTop: "1rem" },
			loading: y === "preparing" || y === "sending",
			onClick: function() {
				y === "loaded" && C && V && (S("sending"), async function({ transaction: e, chain: t, sourceWallet: n, solanaClient: r }) {
					let { hasFunds: a } = await de({
						solanaClient: r,
						tx: e
					});
					if (!a) throw new _(`Wallet ${i(n.address)} does not have enough funds.`, void 0, v.INSUFFICIENT_BALANCE);
					let o = me((await n.signAndSendTransaction({
						transaction: e,
						chain: t
					}).catch(((e) => {
						throw new _("Transaction was rejected by the user", e, v.TRANSACTION_FAILURE);
					}))).signature);
					return await oe({
						rpcSubscriptions: r.rpcSubscriptions,
						signature: o,
						timeout: 2e4
					}), o;
				}({
					solanaClient: U,
					transaction: C,
					chain: P,
					sourceWallet: V
				}).then(((e) => {
					S("success"), n({
						eventName: "sdk_fiat_on_ramp_completed_with_status",
						payload: {
							provider: "external",
							status: "success",
							txHash: e,
							address: V.address,
							value: M,
							chainType: "solana",
							clusterName: P,
							token: N,
							destinationAddress: I,
							destinationValue: M,
							destinationChainType: "solana",
							destinationClusterName: P,
							destinationToken: N
						}
					});
				})).catch(((e) => {
					S("error"), j(e);
				})));
			},
			children: "Confirm"
		}),
		/*#__PURE__*/ (0, J.jsx)(o, {})
	] } : { children: [
		/*#__PURE__*/ (0, J.jsx)(f, {}),
		/*#__PURE__*/ (0, J.jsx)(te, {}),
		/*#__PURE__*/ (0, J.jsx)("div", { style: { marginTop: "1rem" } }),
		/*#__PURE__*/ (0, J.jsx)(o, {})
	] });
} };
export { De as FundSolWalletWithExternalSolanaWallet, De as default };
