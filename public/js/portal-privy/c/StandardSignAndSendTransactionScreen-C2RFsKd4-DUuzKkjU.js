import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { B as r } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { C as i, _ as a, k as o, l as s, st as c, tt as l } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as u } from "./useGetSolPrice-U8kMOjRK-DalcWQlY.js";
import { n as d } from "./ErrorScreen-BTsjwQfD-5NZNnjQY.js";
import { t as f } from "./CheckCircleIcon-CWgfh47C.js";
import { t as p } from "./index.browser-zXkCj9Pk.js";
import { s as m } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { c as ee, o as te, r as ne, s as h, t as re } from "./index.browser-CFBh9ZRR.js";
import { t as ie } from "./index.browser-Jw4fn-50.js";
import { l as g, r as _, t as v } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { u as y } from "./Layouts-CaU-iybi-Cdm5zO-p.js";
import { n as b } from "./ScreenHeader-CHmc4-Lu-D88OF_47.js";
import { a as x, i as S, n as C, t as w } from "./Value-DTgR824E-B6KnuKpo.js";
import { n as T, t as E } from "./WalletLink-CDGnnJuc-BlXnB0j0.js";
import { t as D } from "./StackedContainer-B2vaEl56-Dap3GJzl.js";
import { t as O } from "./useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { n as ae, t as oe } from "./TransactionErrorView-dZrwcKr_-Cy6SrgKR.js";
import { n as k } from "./transaction-BNTP-bFm-Ty5jzsSq.js";
import { t as A } from "./index.browser-BJg6vRkB.js";
import { c as j, o as se, t as M } from "./useWallets-DA6JWIHQ-B8Df2e8S.js";
import { c as N, i as P, r as F, s as I, t as ce } from "./getFormattedUsdFromLamports-De3U9GlO-CnP_X-cG.js";
import { n as L, t as R } from "./simulateTransaction-DhlUwoow-Bbg7uUsj.js";
// node_modules/@privy-io/react-auth/dist/esm/StandardSignAndSendTransactionScreen-C2RFsKd4.mjs
var z = n(), B = /* @__PURE__ */ e(t(), 1), V = m.span`
  && {
    width: 82px;
    height: 82px;
    border-width: 4px;
    border-style: solid;
    border-color: ${(e) => e.color ?? "var(--privy-color-accent)"};
    background-color: ${(e) => e.color ?? "var(--privy-color-accent)"};
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
  }
`, H = ({ instruction: e, fees: t, transactionInfo: n, solPrice: r, chain: i }) => /*#__PURE__*/ (0, z.jsxs)(x, { children: [
	n?.action && /*#__PURE__*/ (0, z.jsxs)(S, { children: [/*#__PURE__*/ (0, z.jsx)(w, { children: "Action" }), /*#__PURE__*/ (0, z.jsx)(C, { children: n.action })] }),
	e?.total != null && /*#__PURE__*/ (0, z.jsxs)(S, { children: [/*#__PURE__*/ (0, z.jsx)(w, { children: "Total" }), /*#__PURE__*/ (0, z.jsx)(C, { children: e.total })] }),
	!e?.total && e?.amount != null && /*#__PURE__*/ (0, z.jsxs)(S, { children: [/*#__PURE__*/ (0, z.jsx)(w, { children: "Total" }), /*#__PURE__*/ (0, z.jsx)(C, { children: /*#__PURE__*/ (0, z.jsx)(T, {
		quantities: [e.amount, t],
		tokenPrice: r
	}) })] }),
	/*#__PURE__*/ (0, z.jsxs)(S, { children: [/*#__PURE__*/ (0, z.jsx)(w, { children: "Fees" }), /*#__PURE__*/ (0, z.jsx)(C, { children: /*#__PURE__*/ (0, z.jsx)(T, {
		quantities: [t],
		tokenPrice: r
	}) })] }),
	e?.to && /*#__PURE__*/ (0, z.jsxs)(S, { children: [/*#__PURE__*/ (0, z.jsx)(w, { children: "To" }), /*#__PURE__*/ (0, z.jsx)(C, { children: /*#__PURE__*/ (0, z.jsx)(E, {
		walletAddress: e.to,
		chainId: i,
		chainType: "solana"
	}) })] })
] }), le = ({ fees: e, onClose: t, receiptHeader: n, receiptDescription: r, transactionInfo: i, solPrice: a, signOnly: o, instruction: s, chain: c }) => /*#__PURE__*/ (0, z.jsxs)(z.Fragment, { children: [
	/*#__PURE__*/ (0, z.jsx)(v, { onClose: t }),
	/*#__PURE__*/ (0, z.jsx)(D, {
		style: { marginBottom: "16px" },
		children: /*#__PURE__*/ (0, z.jsxs)("div", { children: [/*#__PURE__*/ (0, z.jsx)(V, { color: "var(--privy-color-success-light)" }), /*#__PURE__*/ (0, z.jsx)(f, {
			height: 38,
			width: 38,
			strokeWidth: 2,
			stroke: "var(--privy-color-success)"
		})] })
	}),
	/*#__PURE__*/ (0, z.jsx)(b, {
		title: n ?? `Transaction ${o ? "signed" : "complete"}!`,
		description: r ?? "You're all set."
	}),
	/*#__PURE__*/ (0, z.jsx)(H, {
		solPrice: a,
		instruction: s,
		fees: e,
		transactionInfo: i,
		chain: c
	}),
	/*#__PURE__*/ (0, z.jsx)(O, {}),
	/*#__PURE__*/ (0, z.jsx)(U, {
		loading: !1,
		onClick: t,
		children: "Close"
	}),
	/*#__PURE__*/ (0, z.jsx)(y, {}),
	/*#__PURE__*/ (0, z.jsx)(_, {})
] }), U = m(g)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`;
async function W(e, t) {
	try {
		return await e;
	} catch {
		return t;
	}
}
function G(e) {
	switch (e) {
		case "solana:mainnet": return "mainnet-beta";
		case "solana:devnet": return "devnet";
		case "solana:testnet": return "testnet";
	}
}
async function K({ privyClient: e, chain: t, mint: n }) {
	let r = I[t];
	if (!r[n]) {
		let i = await e.getSplTokenMetadata({
			mintAddress: n,
			cluster: G(t)
		});
		i && (r[n] = {
			address: n,
			symbol: i.symbol,
			decimals: i.decimals
		});
	}
	return r[n];
}
async function ue({ tx: e, solanaClient: t, privyClient: n, checkFunds: r }) {
	let i = h().decode(await j(e)), a = i.staticAccounts[0] ?? "", o = i.version === 1 ? await W(L({
		solanaClient: t,
		tx: e
	})) : await L({
		solanaClient: t,
		tx: e
	}), s = (r ? await W(R({
		solanaClient: t,
		tx: e
	})) : void 0)?.hasFunds ?? !0, c = {}, l = [], u = await async function({ solanaClient: e, message: t }) {
		if (!("addressTableLookups" in t) || !t.addressTableLookups) return [...t.staticAccounts];
		let n = t.addressTableLookups.map(((e) => e.lookupTableAddress)), r = await A(n, e.rpc), i = n.map(((e, n) => [...t.addressTableLookups[n]?.writableIndexes.map(((t) => {
			let i = r[e]?.[t];
			if (i) return {
				key: i,
				isWritable: !0,
				altIdx: n
			};
		})) ?? [], ...t.addressTableLookups[n]?.readonlyIndexes.map(((t) => {
			let i = r[e]?.[t];
			if (i) return {
				key: i,
				isWritable: !1,
				altIdx: n
			};
		})) ?? []])).flat().filter(((e) => !!e)).sort(((e, t) => e.isWritable === t.isWritable ? e.altIdx - t.altIdx : e.isWritable ? -1 : 1)).map((({ key: e }) => e));
		return [...t.staticAccounts, ...i];
	}({
		solanaClient: t,
		message: i
	});
	for (let e of "instructionHeaders" in i ? i.instructionHeaders.map(((e, t) => {
		let n = i.instructionPayloads[t];
		return {
			programAddressIndex: e.programAccountIndex,
			accountIndices: n?.instructionAccountIndices,
			data: n?.instructionData
		};
	})) : [...i.instructions]) {
		let r = i.staticAccounts[e.programAddressIndex] || "";
		if (r !== "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" && r !== "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb") {
			if (r !== "11111111111111111111111111111111") {
				if (r === "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL") {
					let t = await W(function(e, t, n) {
						let [r, i, a, o] = e.accountIndices?.map(((e) => t[e])) ?? [];
						return {
							type: "ata-creation",
							program: n,
							payer: r,
							ata: i,
							owner: a,
							mint: o
						};
					}(e, u, r));
					if (!t) {
						l.push({
							type: "unknown",
							program: r,
							discriminator: e.data?.[0]
						});
						continue;
					}
					if (l.push(t), t.ata && t.owner && t.mint) {
						c[t.ata] = {
							owner: t.owner,
							mint: t.mint
						};
						continue;
					}
				}
				if (N.includes(r)) {
					let i = await W(X(e, u, t, n, r));
					if (!i) {
						l.push({
							type: "unknown",
							program: r,
							discriminator: e.data?.[0]
						});
						continue;
					}
					l.push(i);
				} else if (P.includes(r)) {
					let i = await W(Z(e, u, t, n, r));
					if (!i) {
						l.push({
							type: "unknown",
							program: r,
							discriminator: e.data?.[0]
						});
						continue;
					}
					l.push(i);
				} else l.push({
					type: "unknown",
					program: r,
					discriminator: e.data?.[0]
				});
			} else {
				let t = await W(Y(e, u));
				if (!t) {
					l.push({
						type: "unknown",
						program: r,
						discriminator: e.data?.[0]
					});
					continue;
				}
				l.push(t);
			}
		} else {
			let i = await W(J(e, u, t, n, c, r));
			if (!i) {
				l.push({
					type: "unknown",
					program: r,
					discriminator: e.data?.[0]
				});
				continue;
			}
			l.push(i), i.type === "spl-transfer" && (i.fromAta && i.fromAccount && i.token.address && (c[i.fromAta] ??= {
				owner: i.fromAccount,
				mint: i.token.address
			}), i.toAta && i.toAccount && i.token.address && (c[i.toAta] ??= {
				owner: i.toAccount,
				mint: i.token.address
			}));
		}
	}
	return {
		spender: a,
		fee: o,
		instructions: l,
		hasFunds: !!s
	};
}
function q(e, t = 0) {
	try {
		return function(e, t = 0) {
			let n = 0n;
			for (let r = 0; r < 8; r++) n |= BigInt(e[t + r]) << BigInt(8 * r);
			return n;
		}(e, t);
	} catch {}
	try {
		return e.readBigInt64LE(t);
	} catch {}
	let n = M(e);
	try {
		return ((e, t = 0) => {
			let n = e[t], r = e[t + 7];
			if (!n || !r) throw Error(`Buffer offset out of range: first: ${n}, last: ${r}.`);
			return (BigInt(e[t + 4] + 256 * e[t + 5] + 65536 * e[t + 6] + (r << 24)) << 32n) + BigInt(n + 256 * e[++t] + 65536 * e[++t] + 16777216 * e[++t]);
		})(n);
	} catch {}
	try {
		return n.subarray(t).readBigInt64LE();
	} catch {}
	try {
		return n.readBigInt64LE(t);
	} catch {}
	return 0n;
}
async function J(e, t, n, r, i, a) {
	let o = e.data?.[0], s = e.accountIndices?.map(((e) => t[e])) ?? [];
	if (o === 1) {
		let [e, t, n] = s;
		return {
			type: "spl-init-account",
			program: a,
			account: e,
			mint: t,
			owner: n
		};
	}
	if (o === 3) {
		let t, o, [c, l, u] = s, d = "", f = l ? i[l] : void 0;
		if (f) t = f.owner, d = f.mint;
		else if (l) {
			let e = (await n.rpc.getAccountInfo(l, {
				commitment: "confirmed",
				encoding: "jsonParsed"
			}).send()).value?.data;
			t = e?.parsed?.info?.owner, d = e?.parsed?.info?.mint ?? "", o = e?.parsed?.info?.tokenAmount?.decimals;
		}
		!d && c && (d = ((await n.rpc.getAccountInfo(c, {
			commitment: "confirmed",
			encoding: "jsonParsed"
		}).send()).value?.data)?.parsed?.info?.mint ?? "");
		let p = await K({
			privyClient: r,
			chain: n.chain,
			mint: d
		}), m = p?.symbol ?? "";
		return o ??= p?.decimals ?? 9, {
			type: "spl-transfer",
			program: a,
			fromAta: c,
			fromAccount: u,
			toAta: l,
			toAccount: t,
			value: q(e.data, 1),
			token: {
				symbol: m,
				decimals: o,
				address: d
			}
		};
	}
	if (o === 9) {
		let [e, t, n] = s;
		return {
			type: "spl-close-account",
			program: a,
			source: e,
			destination: t,
			owner: n
		};
	}
	if (o === 17) return {
		type: "spl-sync-native",
		program: a
	};
	throw Error(`Token program instruction type ${o} not supported`);
}
async function Y(e, t) {
	let n = e.data?.[0], r = e.accountIndices?.map(((e) => t[e])) ?? [];
	if (n === 0) {
		let [, t] = r;
		return {
			type: "create-account",
			program: F,
			account: t?.toString(),
			value: q(e.data, 4),
			withSeed: !1
		};
	}
	if (n === 2) {
		let [t, n] = r;
		return {
			type: "sol-transfer",
			program: F,
			fromAccount: t,
			toAccount: n,
			token: {
				symbol: "SOL",
				decimals: 9
			},
			value: q(e.data, 4),
			withSeed: !1
		};
	}
	if (n === 3) {
		let [, t] = r;
		return {
			type: "create-account",
			program: F,
			account: t,
			withSeed: !0,
			value: q(e.data.slice(e.data.length - 32 - 8 - 8))
		};
	}
	if (n === 11) {
		let [t, n, i] = r;
		if (!t || !n || !i) throw Error("TransferWithSeed requires source, base signer, and destination accounts");
		return {
			type: "sol-transfer",
			program: F,
			fromAccount: t,
			toAccount: i,
			value: q(e.data, 4),
			token: {
				symbol: "SOL",
				decimals: 9
			},
			withSeed: !0
		};
	}
	throw Error(`System program instruction type ${n} not supported`);
}
async function X(e, t, n, r, i) {
	let a = e.accountIndices?.map(((e) => t[e])) ?? [], o = e.data?.[0];
	if (o === 143) {
		let t = a[10], o = a[11];
		return {
			type: "raydium-swap-base-input",
			program: i,
			mintIn: t,
			mintOut: o,
			tokenIn: t ? await K({
				privyClient: r,
				chain: n.chain,
				mint: t
			}) : void 0,
			tokenOut: o ? await K({
				privyClient: r,
				chain: n.chain,
				mint: o
			}) : void 0,
			amountIn: q(e.data, 8),
			minimumAmountOut: q(e.data, 16)
		};
	}
	if (o === 55) {
		let t = a[10], o = a[11];
		return {
			type: "raydium-swap-base-output",
			program: i,
			mintIn: t,
			mintOut: o,
			tokenIn: t ? await K({
				privyClient: r,
				chain: n.chain,
				mint: t
			}) : void 0,
			tokenOut: o ? await K({
				privyClient: r,
				chain: n.chain,
				mint: o
			}) : void 0,
			maxAmountIn: q(e.data, 8),
			amountOut: q(e.data, 16)
		};
	}
	throw Error(`Raydium swap program instruction type ${o} not supported`);
}
async function Z(e, t, n, r, i) {
	let a = e.data?.[0], o = e.accountIndices?.map(((e) => t[e])) ?? [];
	if ([
		208,
		51,
		239,
		151,
		123,
		43,
		237,
		92
	].includes(a)) {
		let t = o[5], a = o[6];
		return {
			type: "jupiter-swap-exact-out-route",
			program: i,
			mintIn: t,
			mintOut: a,
			tokenIn: t ? await K({
				privyClient: r,
				chain: n.chain,
				mint: t
			}) : void 0,
			tokenOut: a ? await K({
				privyClient: r,
				chain: n.chain,
				mint: a
			}) : void 0,
			outAmount: q(e.data, e.data.length - 1 - 2 - 8 - 8),
			quotedInAmount: q(e.data, e.data.length - 1 - 2 - 8)
		};
	}
	if ([
		176,
		209,
		105,
		168,
		154,
		125,
		69,
		62
	].includes(a)) {
		let t = o[7], a = o[8];
		return {
			type: "jupiter-swap-exact-out-route",
			program: i,
			mintIn: t,
			mintOut: a,
			tokenIn: t ? await K({
				privyClient: r,
				chain: n.chain,
				mint: t
			}) : void 0,
			tokenOut: a ? await K({
				privyClient: r,
				chain: n.chain,
				mint: a
			}) : void 0,
			outAmount: q(e.data, e.data.length - 1 - 2 - 8 - 8),
			quotedInAmount: q(e.data, e.data.length - 1 - 2 - 8)
		};
	}
	if ([
		193,
		32,
		155,
		51,
		65,
		214,
		156,
		129
	].includes(a)) {
		let t = o[7], a = o[8];
		return {
			type: "jupiter-swap-shared-accounts-route",
			program: i,
			mintIn: t,
			mintOut: a,
			tokenIn: t ? await K({
				privyClient: r,
				chain: n.chain,
				mint: t
			}) : void 0,
			tokenOut: a ? await K({
				privyClient: r,
				chain: n.chain,
				mint: a
			}) : void 0,
			inAmount: q(e.data, e.data.length - 1 - 2 - 8 - 8),
			quotedOutAmount: q(e.data, e.data.length - 1 - 2 - 8)
		};
	}
	throw [
		62,
		198,
		214,
		193,
		213,
		159,
		108,
		210
	].includes(a) && console.warn("Jupiter swap program instruction 'claim' not implemented"), [
		116,
		206,
		27,
		191,
		166,
		19,
		0,
		73
	].includes(a) && console.warn("Jupiter swap program instruction 'claim_token' not implemented"), [
		26,
		74,
		236,
		151,
		104,
		64,
		183,
		249
	].includes(a) && console.warn("Jupiter swap program instruction 'close_token' not implemented"), [
		229,
		194,
		212,
		172,
		8,
		10,
		134,
		147
	].includes(a) && console.warn("Jupiter swap program instruction 'create_open_orders' not implemented"), [
		28,
		226,
		32,
		148,
		188,
		136,
		113,
		171
	].includes(a) && console.warn("Jupiter swap program instruction 'create_program_open_orders' not implemented"), [
		232,
		242,
		197,
		253,
		240,
		143,
		129,
		52
	].includes(a) && console.warn("Jupiter swap program instruction 'create_token_ledger' not implemented"), [
		147,
		241,
		123,
		100,
		244,
		132,
		174,
		118
	].includes(a) && console.warn("Jupiter swap program instruction 'create_token_account' not implemented"), [
		229,
		23,
		203,
		151,
		122,
		227,
		173,
		42
	].includes(a) && console.warn("Jupiter swap program instruction 'route' not implemented"), [
		150,
		86,
		71,
		116,
		167,
		93,
		14,
		104
	].includes(a) && console.warn("Jupiter swap program instruction 'route_with_token_ledger' not implemented"), [
		228,
		85,
		185,
		112,
		78,
		79,
		77,
		2
	].includes(a) && console.warn("Jupiter swap program instruction 'set_token_ledger' not implemented"), [
		230,
		121,
		143,
		80,
		119,
		159,
		106,
		170
	].includes(a) && console.warn("Jupiter swap program instruction 'shared_accounts_route_with_token_ledger' not implemented"), Error(`Jupiter swap program instruction type ${a} not supported`);
}
var Q = "Fee unavailable", $ = { component: () => {
	let { data: e, onUserCloseViaDialogOrKeybindRef: t, setModalData: n, navigate: f } = a(), { client: m, closePrivyModal: g, walletProxy: _, showFiatPrices: v } = c(), y = o(), { user: b } = i(), x = se()(e?.standardSignAndSendTransaction?.chain ?? "solana:mainnet"), [S, C] = (0, B.useState)(e?.standardSignAndSendTransaction?.transaction), [w, T] = (0, B.useState)(), [E, D] = (0, B.useState)(), [O, A] = (0, B.useState)({
		value: 0n,
		isLoading: !1
	}), [M, N] = (0, B.useState)(!1), [P, F] = (0, B.useState)({}), [I, L] = (0, B.useState)(), R = e?.standardSignAndSendTransaction?.account, V = !!e?.standardSignAndSendTransaction?.signOnly, H = !!e?.standardSignAndSendTransaction?.isSponsored, U = R?.imported ? s(b).find(((e) => e.address === R.address)) : l(b), { solPrice: W, isSolPriceLoading: G } = u({ enabled: v }), K = (0, B.useMemo)((() => {
		if (!w) return;
		let e = w.spender, t = w.fee === void 0 ? Q : k(w.fee), n = k(O.value, 3, !0), i = w.instructions.filter(((e) => [
			"sol-transfer",
			"spl-transfer",
			"raydium-swap-base-input",
			"raydium-swap-base-output",
			"jupiter-swap-shared-accounts-route",
			"jupiter-swap-exact-out-route"
		].includes(e.type))), a = i.at(0);
		return !a || i.length > 1 ? {
			fee: t,
			spender: e,
			balance: n
		} : a.type === "sol-transfer" ? {
			fee: t,
			spender: e,
			balance: n,
			total: k(a.value)
		} : a.type === "spl-transfer" ? {
			fee: t,
			spender: e,
			balance: n,
			total: `${r({
				amount: a.value,
				decimals: a.token.decimals
			})} ${a.token.symbol}`
		} : a.type === "raydium-swap-base-input" && a.tokenIn && a.tokenOut ? {
			fee: t,
			spender: e,
			balance: n,
			swap: `${r({
				amount: a.amountIn,
				decimals: a.tokenIn.decimals
			})} ${a.tokenIn.symbol} → ${r({
				amount: a.minimumAmountOut,
				decimals: a.tokenOut.decimals
			})} ${a.tokenOut.symbol}`
		} : a.type === "raydium-swap-base-output" && a.tokenIn && a.tokenOut ? {
			fee: t,
			spender: e,
			balance: n,
			swap: `${r({
				amount: a.maxAmountIn,
				decimals: a.tokenIn.decimals
			})} ${a.tokenIn.symbol} → ${r({
				amount: a.amountOut,
				decimals: a.tokenOut.decimals
			})} ${a.tokenOut.symbol}`
		} : a.type === "jupiter-swap-shared-accounts-route" && a.tokenIn && a.tokenOut ? {
			fee: t,
			spender: e,
			balance: n,
			swap: `${r({
				amount: a.inAmount,
				decimals: a.tokenIn.decimals
			})} ${a.tokenIn.symbol} → ${r({
				amount: a.quotedOutAmount,
				decimals: a.tokenOut.decimals
			})} ${a.tokenOut.symbol}`
		} : a.type === "jupiter-swap-exact-out-route" && a.tokenIn && a.tokenOut ? {
			fee: t,
			spender: e,
			balance: n,
			swap: `${r({
				amount: a.quotedInAmount,
				decimals: a.tokenIn.decimals
			})} ${a.tokenIn.symbol} → ${r({
				amount: a.outAmount,
				decimals: a.tokenOut.decimals
			})} ${a.tokenOut.symbol}`
		} : {
			fee: t,
			spender: e,
			balance: n
		};
	}), [
		w,
		R?.address,
		O
	]), q = (0, B.useMemo)((() => {
		let e;
		if (!w || !v || !W || G) return;
		function t(...e) {
			return ce(e.reduce(((e, t) => e + t), 0n), W ?? 0);
		}
		let n = R?.address === w.spender;
		n && (e = w.fee === void 0 ? Q : t(w.fee));
		let i = t(O.value), a = w.instructions.filter(((e) => e.type === "sol-transfer" || e.type === "spl-transfer")).at(0);
		return !a || w.instructions.length > 1 ? {
			fee: e,
			balance: i
		} : a.type === "sol-transfer" ? n && w.fee === void 0 ? {
			fee: e,
			balance: i
		} : {
			fee: e,
			balance: i,
			total: t(a.value, n ? w.fee ?? 0n : 0n)
		} : a.type === "spl-transfer" ? {
			fee: e,
			balance: i,
			total: `${r({
				amount: a.value,
				decimals: a.token.decimals
			})} ${a.token.symbol}`
		} : {
			fee: e,
			balance: i
		};
	}), [
		w,
		v,
		W,
		G,
		R?.address,
		O
	]);
	if ((0, B.useEffect)((() => {
		(async function() {
			if (S && m) try {
				D(void 0);
				let e = await ue({
					tx: S,
					solanaClient: x,
					privyClient: m,
					checkFunds: !V && !H
				});
				T(e);
			} catch (e) {
				console.error("Failed to prepare transaction", e), D(e);
			}
		})();
	}), [
		S,
		x,
		m,
		V
	]), (0, B.useEffect)((() => {
		(async function() {
			if (!R) return;
			A({
				value: O.value,
				isLoading: !0
			});
			let { value: e } = await x.rpc.getBalance(R.address, { commitment: "confirmed" }).send();
			A({
				value: e ?? 0n,
				isLoading: !1
			});
		})().catch(console.error);
	}), [w]), !S || !e?.standardSignAndSendTransaction || !R) {
		let t = Error("Invalid transaction request");
		/*#__PURE__*/ return (0, z.jsx)(d, {
			error: t,
			allowlistConfig: y.allowlistConfig,
			onRetry: () => {
				e?.standardSignAndSendTransaction?.onFailure(t), g({ shouldCallAuthOnSuccess: !1 });
			}
		});
	}
	let J = () => {
		if (!M) return P.signature || P.signedTransaction ? e?.standardSignAndSendTransaction?.onSuccess({
			signature: P.signature,
			signedTransaction: P.signedTransaction
		}) : e?.standardSignAndSendTransaction?.onFailure(I ?? E ?? Error("User exited the modal before submitting the transaction")), g({ shouldCallAuthOnSuccess: !1 });
	};
	t.current = J;
	let Y = e.standardSignAndSendTransaction?.uiOptions?.transactionInfo?.contractInfo?.imgUrl ? /*#__PURE__*/ (0, z.jsx)("img", {
		src: e.standardSignAndSendTransaction.uiOptions.transactionInfo.contractInfo.imgUrl,
		alt: e.standardSignAndSendTransaction.uiOptions.transactionInfo.contractInfo.imgAltText
	}) : null, X = !!(e.funding && e.funding.supportedOptions.length > 0), Z = !w?.hasFunds && X && !H;
	if (P.signature || P.signedTransaction) {
		let t = w?.instructions.filter(((e) => e.type === "sol-transfer" || e.type === "spl-transfer")), n = t?.length === 1 ? t?.at(0) : void 0;
		/*#__PURE__*/ return (0, z.jsx)(le, {
			fees: P.fees ?? 0n,
			onClose: J,
			transactionInfo: e.standardSignAndSendTransaction?.uiOptions.transactionInfo,
			solPrice: W,
			receiptHeader: e.standardSignAndSendTransaction?.uiOptions.successHeader,
			receiptDescription: e.standardSignAndSendTransaction?.uiOptions.successDescription,
			chain: x.chain,
			signOnly: V,
			instruction: n?.type === "sol-transfer" ? {
				to: n.toAccount,
				amount: n.value
			} : {
				to: n?.toAccount || n?.toAta,
				total: K?.total
			}
		});
	}
	return I ? /*#__PURE__*/ (0, z.jsx)(oe, {
		transactionError: I,
		chainId: x.chain,
		onClose: J,
		chainType: "solana",
		onRetry: async () => {
			L(void 0);
			let { value: e } = await x.rpc.getLatestBlockhash().send();
			C(await async function(e, t) {
				let n = await j(e);
				return ie(h().decode(n), ((e) => te(e)), ((e) => ee(t, e)), ((e) => re(e)), ((e) => new Uint8Array(ne().encode(e))));
			}(S, e));
		}
	}) : /*#__PURE__*/ (0, z.jsx)(ae, {
		img: Y,
		title: e.standardSignAndSendTransaction?.uiOptions?.transactionInfo?.title || "Confirm transaction",
		subtitle: e.standardSignAndSendTransaction?.uiOptions?.description || `${y.name} wants your permission to approve the following transaction.`,
		cta: Z ? "Add funds" : e.standardSignAndSendTransaction?.uiOptions?.buttonText || "Approve",
		rawTransaction: S,
		instructions: w?.instructions ?? [],
		network: x.chain == "solana:mainnet" ? "Solana" : x.chain.replace("solana:", ""),
		blockExplorerUrl: x.blockExplorerUrl,
		total: v ? q?.total : K?.total,
		fee: v ? q?.fee : K?.fee,
		balance: v ? q?.balance : K?.balance,
		swap: K?.swap,
		transactingWalletAddress: R.address,
		disabled: !w?.hasFunds && !X,
		isSubmitting: M,
		isPreparing: !w || O.isLoading,
		isTokenPriceLoading: v && G,
		isMissingFunds: !w?.hasFunds,
		submitError: I ?? void 0,
		isSponsored: !!e.standardSignAndSendTransaction?.isSponsored,
		parseError: E,
		onClick: Z ? async () => {
			if (!R) return;
			if (!X) throw Error("Funding wallet is not enabled");
			let t = "FundingMethodSelectionScreen";
			n({
				...e,
				funding: {
					...e.funding,
					methodScreen: t
				},
				solanaFundingData: e?.solanaFundingData
			}), f(t);
		} : async () => {
			try {
				if (N(!0), M || !R || !_ || !b || !U) return;
				let t = await e.standardSignAndSendTransaction.onConfirm(S);
				if ("signature" in t) {
					let e = await async function({ solanaClient: e, signature: t }) {
						let n = p().decode(t), r = await e.rpc.getTransaction(n, {
							maxSupportedTransactionVersion: 1,
							commitment: "confirmed",
							encoding: "base64"
						}).send().catch((() => null));
						return r ? { fee: r.meta?.fee ?? 0n } : null;
					}({
						solanaClient: x,
						signature: t.signature
					});
					F({
						...t,
						fees: e?.fee
					});
					return;
				}
				F(t);
			} catch (e) {
				console.warn({
					transaction: S,
					error: e
				}), L(e);
			} finally {
				N(!1);
			}
		},
		onClose: J
	});
} };
export { $ as StandardSignAndSendTransactionScreen, $ as default };
