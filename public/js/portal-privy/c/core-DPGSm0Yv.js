import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { A as t, C as n, E as r, F as i, G as a, H as o, I as s, J as c, L as l, M as u, N as d, P as f, R as p, S as m, W as h, Y as g, _, b as v, g as y, h as b, i as x, k as S, l as C, m as w, o as T, r as E, s as D, t as O, u as k, v as A, w as j, x as M, y as N, z as P } from "./ApiController-DuaXVUld.js";
import { n as F, t as I } from "./dist-CimwGqRv.js";
import { n as ee, t as L } from "./dist-nI4gDZCH.js";
import { _ as te, a as ne, b as re, d as ie, f as ae, g as oe, i as se, m as ce, n as le, o as ue, p as de, s as fe, t as pe, u as me } from "./index.es-BXbpsekd.js";
import { n as he, t as ge } from "./dist-Bt2QReYG.js";
import { C as _e, S as ve, _ as ye, a as be, b as xe, c as Se, d as Ce, f as we, g as Te, h as Ee, i as De, l as Oe, m as ke, n as Ae, o as je, p as Me, r as Ne, s as Pe, t as Fe, u as Ie, v as Le, w as Re, x as ze, y as Be } from "./index.es-BZQRTDkW.js";
import { n as Ve, t as He } from "./esm-RZFNv95X.js";
import { n as Ue, t as We } from "./AlertController-BgQzFBWm.js";
import { n as Ge, o as Ke, s as qe, t as Je } from "./HelpersUtil-D2n8TZva.js";
import { t as Ye } from "./CaipNetworkUtil-BdTzZpl6.js";
import { m as Xe } from "./getAddress-CHQ-dWP5.js";
// node_modules/@reown/appkit-controllers/dist/esm/src/controllers/OnRampController.js
var Ze = {
	id: "2b92315d-eab7-5bef-84fa-089a131333f5",
	name: "USD Coin",
	symbol: "USDC",
	networks: [{
		name: "ethereum-mainnet",
		display_name: "Ethereum",
		chain_id: "1",
		contract_address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
	}, {
		name: "polygon-mainnet",
		display_name: "Polygon",
		chain_id: "137",
		contract_address: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"
	}]
}, Qe = {
	id: "USD",
	payment_method_limits: [{
		id: "card",
		min: "10.00",
		max: "7500.00"
	}, {
		id: "ach_bank_account",
		min: "10.00",
		max: "25000.00"
	}]
}, R = p({
	providers: s,
	selectedProvider: null,
	error: null,
	purchaseCurrency: Ze,
	paymentCurrency: Qe,
	purchaseCurrencies: [Ze],
	paymentCurrencies: [],
	quotesLoading: !1
}), $e = S({
	state: R,
	subscribe(e) {
		return P(R, () => e(R));
	},
	subscribeKey(e, t) {
		return l(R, e, t);
	},
	setSelectedProvider(e) {
		if (e && e.name === "meld") {
			let n = E.state.activeChain, r = n === g.CHAIN.SOLANA ? "SOL" : "USDC", a = n ? E.state.chains.get(n)?.accountState?.address ?? "" : "", o = new URL(e.url);
			o.searchParams.append("publicKey", i), o.searchParams.append("destinationCurrencyCode", r), o.searchParams.append("walletAddress", a), o.searchParams.append("externalCustomerId", t.state.projectId), R.selectedProvider = {
				...e,
				url: o.toString()
			};
		} else R.selectedProvider = e;
	},
	setOnrampProviders(e) {
		if (Array.isArray(e) && e.every((e) => typeof e == "string")) {
			let t = e;
			R.providers = s.filter((e) => t.includes(e.name));
		} else R.providers = [];
	},
	setPurchaseCurrency(e) {
		R.purchaseCurrency = e;
	},
	setPaymentCurrency(e) {
		R.paymentCurrency = e;
	},
	setPurchaseAmount(e) {
		$e.state.purchaseAmount = e;
	},
	setPaymentAmount(e) {
		$e.state.paymentAmount = e;
	},
	async getAvailableCurrencies() {
		let e = await n.getOnrampOptions();
		R.purchaseCurrencies = e.purchaseCurrencies, R.paymentCurrencies = e.paymentCurrencies, R.paymentCurrency = e.paymentCurrencies[0] || Qe, R.purchaseCurrency = e.purchaseCurrencies[0] || Ze, await O.fetchCurrencyImages(e.paymentCurrencies.map((e) => e.id)), await O.fetchTokenImages(e.purchaseCurrencies.map((e) => e.symbol));
	},
	async getQuote() {
		R.quotesLoading = !0;
		try {
			let e = await n.getOnrampQuote({
				purchaseCurrency: R.purchaseCurrency,
				paymentCurrency: R.paymentCurrency,
				amount: R.paymentAmount?.toString() || "0",
				network: R.purchaseCurrency?.symbol
			});
			return R.quotesLoading = !1, R.purchaseAmount = Number(e?.purchaseAmount.amount), e;
		} catch (e) {
			return R.error = e.message, R.quotesLoading = !1, null;
		} finally {
			R.quotesLoading = !1;
		}
	},
	resetState() {
		R.selectedProvider = null, R.error = null, R.purchaseCurrency = Ze, R.paymentCurrency = Qe, R.purchaseCurrencies = [Ze], R.paymentCurrencies = [], R.paymentAmount = void 0, R.purchaseAmount = void 0, R.quotesLoading = !1;
	}
}), et = 0x80000000, tt = { convertEVMChainIdToCoinType(e) {
	if (e >= et) throw Error("Invalid chainId");
	return (et | e) >>> 0;
} }, nt = p({
	suggestions: [],
	loading: !1
}), rt = S({
	state: nt,
	subscribe(e) {
		return P(nt, () => e(nt));
	},
	subscribeKey(e, t) {
		return l(nt, e, t);
	},
	async resolveName(e) {
		try {
			return await n.lookupEnsName(e);
		} catch (e) {
			throw Error(e?.reasons?.[0]?.description || "Error resolving name");
		}
	},
	async isNameRegistered(e) {
		try {
			return await n.lookupEnsName(e), !0;
		} catch {
			return !1;
		}
	},
	async getSuggestions(e) {
		try {
			return nt.loading = !0, nt.suggestions = [], nt.suggestions = (await n.getEnsNameSuggestions(e)).suggestions || [], nt.suggestions;
		} catch (e) {
			let t = rt.parseEnsApiError(e, "Error fetching name suggestions");
			throw Error(t);
		} finally {
			nt.loading = !1;
		}
	},
	async getNamesForAddress(e) {
		try {
			if (!E.state.activeCaipNetwork) return [];
			let t = d.getEnsFromCacheForAddress(e);
			if (t) return t;
			let r = await n.reverseLookupEnsName({ address: e });
			return d.updateEnsCache({
				address: e,
				ens: r,
				timestamp: Date.now()
			}), r;
		} catch (e) {
			let t = rt.parseEnsApiError(e, "Error fetching names for address");
			throw Error(t);
		}
	},
	async registerName(e) {
		let t = E.state.activeCaipNetwork, r = E.getAccountData(t?.chainNamespace)?.address, i = b.getAuthConnector();
		if (!t) throw Error("Network not found");
		if (!r || !i) throw Error("Address or auth connector not found");
		nt.loading = !0;
		try {
			let i = JSON.stringify({
				name: e,
				attributes: {},
				timestamp: Math.floor(Date.now() / 1e3)
			});
			v.pushTransactionStack({ onCancel() {
				v.replace("RegisterAccountName");
			} });
			let a = await C.signMessage(i);
			nt.loading = !1;
			let o = t.id;
			if (!o) throw Error("Network not found");
			let s = tt.convertEVMChainIdToCoinType(Number(o));
			await n.registerEnsName({
				coinType: s,
				address: r,
				signature: a,
				message: i
			}), E.setAccountProp("profileName", e, t.chainNamespace), d.updateEnsCache({
				address: r,
				ens: [{
					name: e,
					registered_at: (/* @__PURE__ */ new Date()).toISOString(),
					updated_at: void 0,
					addresses: {},
					attributes: []
				}],
				timestamp: Date.now()
			}), v.replace("RegisterAccountNameSuccess");
		} catch (t) {
			let n = rt.parseEnsApiError(t, `Error registering name ${e}`);
			throw v.replace("RegisterAccountName"), Error(n);
		} finally {
			nt.loading = !1;
		}
	},
	validateName(e) {
		return /^[a-zA-Z0-9-]{4,}$/u.test(e);
	},
	parseEnsApiError(e, t) {
		return e?.reasons?.[0]?.description || t;
	}
});
// node_modules/@reown/appkit-controllers/dist/esm/src/utils/UrlUtils.js
function it(e) {
	try {
		return new URL(e);
	} catch {
		return null;
	}
}
function at(e) {
	let t = e.split("/"), n = t.length > 0 && t[0] !== void 0 ? t[0] : "", r = n.lastIndexOf(":");
	return r === -1 ? { host: n } : {
		host: n.slice(0, r),
		port: n.slice(r + 1)
	};
}
function ot(e) {
	let t = e.indexOf("://");
	if (t === -1) return null;
	let n = e.slice(0, t), r = t + 3, i = e.indexOf("/", r);
	i === -1 && (i = e.length);
	let a = e.slice(r, i), o = a.lastIndexOf(":");
	return o === -1 ? {
		scheme: n,
		host: a
	} : {
		scheme: n,
		host: a.slice(0, o),
		port: a.slice(o + 1)
	};
}
function st(e, t) {
	if (t.includes("://")) {
		let n = it(t);
		return n ? n.origin === e : !1;
	}
	let { host: n, port: r } = at(t), i = e.indexOf("://");
	if (i !== -1) {
		let t = i + 3, a = e.indexOf("/", t);
		a === -1 && (a = e.length);
		let o = e.slice(t, a);
		return r === void 0 ? n === o.split(":")[0] : `${n}:${r}` === o;
	}
	let a = it(e);
	return a ? r === void 0 ? n === a.hostname : n === a.hostname && r === (a.port || void 0) : !1;
}
function ct(e, t, n) {
	let r = n, i, a = r.indexOf("://");
	a !== -1 && (i = r.slice(0, a), r = r.slice(a + 3));
	let o = r.indexOf("/");
	o !== -1 && (r = r.slice(0, o));
	let s = r, c, l = s.lastIndexOf(":");
	l !== -1 && (c = s.slice(l + 1), s = s.slice(0, l));
	let u = s.split(".");
	for (let e of u) if (e.includes("*") && e !== "*") return !1;
	let d = e.protocol.replace(/:$/u, "");
	if (i && i !== d || c !== void 0 && c !== "*" && c !== e.port) return !1;
	let f = ot(t), p = (f ? f.host : e.hostname).split(".");
	if (u.length !== p.length) return !1;
	for (let e = u.length - 1; e >= 0; --e) {
		let t = u[e], n = p[e];
		if (t !== "*" && t !== n) return !1;
	}
	return !0;
}
// node_modules/@reown/appkit-controllers/dist/esm/src/utils/WalletConnectUtil.js
var lt = {
	ton: ["ton_sendMessage", "ton_signData"],
	solana: [
		"solana_signMessage",
		"solana_signTransaction",
		"solana_requestAccounts",
		"solana_getAccounts",
		"solana_signAllTransactions",
		"solana_signAndSendTransaction"
	],
	eip155: [
		"eth_accounts",
		"eth_requestAccounts",
		"eth_sendRawTransaction",
		"eth_sign",
		"eth_signTransaction",
		"eth_signTypedData",
		"eth_signTypedData_v3",
		"eth_signTypedData_v4",
		"eth_sendTransaction",
		"personal_sign",
		"wallet_switchEthereumChain",
		"wallet_addEthereumChain",
		"wallet_getPermissions",
		"wallet_requestPermissions",
		"wallet_registerOnboarding",
		"wallet_watchAsset",
		"wallet_scanQRCode",
		"wallet_getCallsStatus",
		"wallet_showCallsStatus",
		"wallet_sendCalls",
		"wallet_getCapabilities",
		"wallet_grantPermissions",
		"wallet_revokePermissions",
		"wallet_getAssets"
	],
	bip122: [
		"sendTransfer",
		"signMessage",
		"signPsbt",
		"getAccountAddresses"
	],
	tron: ["tron_signMessage", "tron_signTransaction"]
}, ut = {
	RPC_ERROR_CODE: {
		USER_REJECTED: 5e3,
		USER_REJECTED_METHODS: 5002
	},
	getMethodsByChainNamespace(e) {
		return lt[e] || [];
	},
	createDefaultNamespace(e) {
		return {
			methods: this.getMethodsByChainNamespace(e),
			events: ["accountsChanged", "chainChanged"],
			chains: [],
			rpcMap: {}
		};
	},
	applyNamespaceOverrides(e, t) {
		if (!t) return { ...e };
		let n = { ...e }, r = /* @__PURE__ */ new Set();
		if (t.methods && Object.keys(t.methods).forEach((e) => r.add(e)), t.chains && Object.keys(t.chains).forEach((e) => r.add(e)), t.events && Object.keys(t.events).forEach((e) => r.add(e)), t.rpcMap && Object.keys(t.rpcMap).forEach((e) => {
			let [t] = e.split(":");
			t && r.add(t);
		}), r.forEach((e) => {
			n[e] || (n[e] = this.createDefaultNamespace(e));
		}), t.methods && Object.entries(t.methods).forEach(([e, t]) => {
			n[e] && (n[e].methods = t);
		}), t.chains && Object.entries(t.chains).forEach(([e, t]) => {
			n[e] && (n[e].chains = t);
		}), t.events && Object.entries(t.events).forEach(([e, t]) => {
			n[e] && (n[e].events = t);
		}), t.rpcMap) {
			let e = /* @__PURE__ */ new Set();
			Object.entries(t.rpcMap).forEach(([t, r]) => {
				let [i, a] = t.split(":");
				i && a && n[i] && (n[i].rpcMap || (n[i].rpcMap = {}), e.has(i) || (n[i].rpcMap = {}, e.add(i)), n[i].rpcMap[a] = r);
			});
		}
		return n;
	},
	createNamespaces(e, t) {
		let n = e.reduce((e, t) => {
			let { id: n, chainNamespace: r, rpcUrls: i } = t, a = i.default.http[0];
			e[r] || (e[r] = this.createDefaultNamespace(r));
			let o = `${r}:${n}`, s = e[r];
			switch (s.chains.push(o), o) {
				case "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp":
					s.chains.push("solana:4sGjMW1sUnHzSxGspuhpqLDx6wiyjNtZ");
					break;
				case "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1": s.chains.push("solana:8E9rvCKLFQia2Y35HXjjpWzj8weVo44K");
			}
			return s?.rpcMap && a && (s.rpcMap[n] = a), e;
		}, {});
		return this.applyNamespaceOverrides(n, t);
	},
	resolveReownName: async (e) => {
		let t = await rt.resolveName(e);
		return (t?.addresses ? Object.values(t.addresses) : [])[0]?.address || !1;
	},
	getChainsFromNamespaces(e = {}) {
		return Object.values(e).flatMap((e) => {
			let t = e.chains || [], n = e.accounts.map((e) => {
				let [t, n] = e.split(":");
				return `${t}:${n}`;
			});
			return Array.from(/* @__PURE__ */ new Set([...t, ...n]));
		});
	},
	isSessionEventData(e) {
		return typeof e == "object" && !!e && "id" in e && "topic" in e && "params" in e && typeof e.params == "object" && e.params !== null && "chainId" in e.params && "event" in e.params && typeof e.params.event == "object" && e.params.event !== null;
	},
	isUserRejectedRequestError(e) {
		try {
			if (typeof e == "object" && e) {
				let t = e, n = typeof t.code == "number", r = n && t.code === ut.RPC_ERROR_CODE.USER_REJECTED_METHODS, i = n && t.code === ut.RPC_ERROR_CODE.USER_REJECTED;
				return r || i;
			}
			return !1;
		} catch {
			return !1;
		}
	},
	isOriginAllowed(e, t, n) {
		let r = [...t, ...n];
		if (t.length === 0) return !0;
		let i = it(e);
		if (!i) return r.some((t) => !t.includes("*") && t === e);
		if (i.hostname === "localhost" || i.hostname === "127.0.0.1") return !0;
		for (let t of r) if (t.includes("*")) {
			if (ct(i, e, t)) return !0;
		} else if (st(e, t)) return !0;
		return !1;
	},
	listenWcProvider({ universalProvider: e, namespace: t, onConnect: n, onDisconnect: r, onAccountsChanged: i, onChainChanged: o, onDisplayUri: s }) {
		n && e.on("connect", () => {
			n(ut.getWalletConnectAccounts(e, t));
		}), r && e.on("disconnect", () => {
			r();
		}), i && e.on("accountsChanged", (n) => {
			try {
				let r = e.session?.namespaces?.[t]?.accounts || [], o = e.rpcProviders?.[t]?.getDefaultChain(), s = n.map((e) => {
					let n = r.find((n) => n.includes(`${t}:${o}:${e}`));
					if (!n) return;
					let { chainId: i, chainNamespace: s } = a.parseCaipAddress(n);
					return {
						address: e,
						chainId: i,
						chainNamespace: s
					};
				}).filter((e) => e !== void 0);
				s.length > 0 && i(s);
			} catch (e) {
				console.warn("Failed to parse accounts for namespace on accountsChanged event", t, n, e);
			}
		}), o && e.on("chainChanged", (e) => {
			o(e);
		}), s && e.on("display_uri", (e) => {
			s(e);
		});
	},
	getWalletConnectAccounts(e, t) {
		let n = /* @__PURE__ */ new Set(), r = e?.session?.namespaces?.[t]?.accounts?.map((e) => a.parseCaipAddress(e)).filter(({ address: e }) => !n.has(e.toLowerCase()) && (n.add(e.toLowerCase()), !0));
		return r && r.length > 0 ? r : [];
	}
}, dt = [g.CONNECTOR_ID.AUTH, g.CONNECTOR_ID.WALLET_CONNECT], ft = class {
	constructor(e) {
		this.availableConnectors = [], this.availableConnections = [], this.providerHandlers = {}, this.eventListeners = /* @__PURE__ */ new Map(), this.getCaipNetworks = (e) => E.getCaipNetworks(e), this.getConnectorId = (e) => b.getConnectorId(e), e && this.construct(e);
	}
	construct(e) {
		this.projectId = e.projectId, this.namespace = e.namespace, this.adapterType = e.adapterType;
	}
	get connectors() {
		return this.availableConnectors;
	}
	get connections() {
		return this.availableConnections;
	}
	get networks() {
		return this.getCaipNetworks(this.namespace);
	}
	onAuthConnected({ accounts: e, chainId: t }) {
		let n = this.getCaipNetworks().filter((e) => e.chainNamespace === this.namespace).find((e) => e.id.toString() === t?.toString());
		e && n && this.addConnection({
			connectorId: g.CONNECTOR_ID.AUTH,
			accounts: e,
			caipNetwork: n
		});
	}
	setAuthProvider(e) {
		e.onConnect(this.onAuthConnected.bind(this)), e.onSocialConnected(this.onAuthConnected.bind(this)), this.addConnector({
			id: g.CONNECTOR_ID.AUTH,
			type: "AUTH",
			name: g.CONNECTOR_NAMES.AUTH,
			provider: e,
			imageId: void 0,
			chain: this.namespace,
			chains: []
		});
	}
	addConnector(...e) {
		let t = /* @__PURE__ */ new Set();
		this.availableConnectors = [...e, ...this.availableConnectors].filter((e) => !t.has(e.id) && (t.add(e.id), !0)), this.emit("connectors", this.availableConnectors);
	}
	addConnection(...e) {
		let t = /* @__PURE__ */ new Set();
		this.availableConnections = [...e, ...this.availableConnections].filter((e) => !t.has(e.connectorId.toLowerCase()) && (t.add(e.connectorId.toLowerCase()), !0)), this.emit("connections", this.availableConnections);
	}
	deleteConnection(e) {
		this.availableConnections = this.availableConnections.filter((t) => t.connectorId.toLowerCase() !== e.toLowerCase()), this.emit("connections", this.availableConnections);
	}
	clearConnections(e = !1) {
		this.availableConnections = [], e && this.emit("connections", this.availableConnections);
	}
	setStatus(e, t) {
		E.setAccountProp("status", e, t);
	}
	on(e, t) {
		this.eventListeners.has(e) || this.eventListeners.set(e, /* @__PURE__ */ new Set()), this.eventListeners.get(e)?.add(t);
	}
	off(e, t) {
		let n = this.eventListeners.get(e);
		n && n.delete(t);
	}
	removeAllEventListeners() {
		this.eventListeners.forEach((e) => {
			e.clear();
		});
	}
	emit(e, t) {
		let n = this.eventListeners.get(e);
		n && n.forEach((e) => e(t));
	}
	async connectWalletConnect(e) {
		try {
			return { clientId: (await this.getWalletConnectConnector().connectWalletConnect()).clientId };
		} catch (e) {
			throw ut.isUserRejectedRequestError(e) ? new h(e) : e;
		}
	}
	async switchNetwork(e) {
		let { caipNetwork: t } = e, n = T.getProviderId(t.chainNamespace), r = T.getProvider(t.chainNamespace);
		if (!r) throw Error("Provider not found");
		if (n === "WALLET_CONNECT") r.setDefaultChain(t.caipNetworkId);
		else if (n === "AUTH") {
			let e = b.getAuthConnector()?.provider;
			if (!e) throw Error("Auth provider not found");
			let n = w(t.chainNamespace);
			await e.switchNetwork({ chainId: t.caipNetworkId });
			let r = await e.getUser({
				chainId: t.caipNetworkId,
				preferredAccountType: n
			});
			this.emit("switchNetwork", r);
		}
	}
	getWalletConnectConnector() {
		let e = this.connectors.find((e) => e.id === "walletConnect");
		if (!e) throw Error("WalletConnectConnector not found");
		return e;
	}
	onConnect(e, t) {
		if (e.length > 0) {
			let { address: n, chainId: r } = u.getAccount(e[0]), i = this.getCaipNetworks().filter((e) => e.chainNamespace === this.namespace).find((e) => e.id.toString() === r?.toString()), a = this.connectors.find((e) => e.id === t);
			n && (this.emit("accountChanged", {
				address: n,
				chainId: r,
				connector: a
			}), this.addConnection({
				connectorId: t,
				accounts: e.map((e) => {
					let { address: t } = u.getAccount(e);
					return { address: t };
				}),
				caipNetwork: i
			}));
		}
	}
	onAccountsChanged(e, t, n = !0) {
		if (e.length > 0) {
			let { address: n } = u.getAccount(e[0]), r = this.getConnection({
				connectorId: t,
				connections: this.connections,
				connectors: this.connectors
			});
			n && this.getConnectorId(g.CHAIN.EVM)?.toLowerCase() === t.toLowerCase() && this.emit("accountChanged", {
				address: n,
				chainId: r?.caipNetwork?.id,
				connector: r?.connector
			}), this.addConnection({
				connectorId: t,
				accounts: e.map((e) => {
					let { address: t } = u.getAccount(e);
					return { address: t };
				}),
				caipNetwork: r?.caipNetwork
			});
		} else n && this.onDisconnect(t);
	}
	onDisconnect(e) {
		this.removeProviderListeners(e), this.deleteConnection(e), this.getConnectorId(g.CHAIN.EVM)?.toLowerCase() === e.toLowerCase() && this.emitFirstAvailableConnection(), this.connections.length === 0 && this.emit("disconnect");
	}
	onChainChanged(e, t) {
		let n = typeof e == "string" && e.startsWith("0x") ? parseInt(e, 16).toString() : e.toString(), r = this.getConnection({
			connectorId: t,
			connections: this.connections,
			connectors: this.connectors
		}), i = this.getCaipNetworks().filter((e) => e.chainNamespace === this.namespace).find((e) => e.id.toString() === n);
		r && this.addConnection({
			connectorId: t,
			accounts: r.accounts,
			caipNetwork: i
		}), this.getConnectorId(g.CHAIN.EVM)?.toLowerCase() === t.toLowerCase() && this.emit("switchNetwork", { chainId: n });
	}
	listenProviderEvents(e, t) {
		if (dt.includes(e)) return;
		let n = (t) => this.onAccountsChanged(t, e), r = (t) => this.onChainChanged(t, e), i = () => this.onDisconnect(e);
		this.providerHandlers[e] || (t.on("disconnect", i), t.on("accountsChanged", n), t.on("chainChanged", r), this.providerHandlers[e] = {
			provider: t,
			disconnect: i,
			accountsChanged: n,
			chainChanged: r
		});
	}
	removeProviderListeners(e) {
		if (this.providerHandlers[e]) {
			let { provider: t, disconnect: n, accountsChanged: r, chainChanged: i } = this.providerHandlers[e];
			t.removeListener("disconnect", n), t.removeListener("accountsChanged", r), t.removeListener("chainChanged", i), this.providerHandlers[e] = null;
		}
	}
	emitFirstAvailableConnection() {
		let e = this.getConnection({
			connections: this.connections,
			connectors: this.connectors
		});
		if (e) {
			let [t] = e.accounts;
			this.emit("accountChanged", {
				address: t?.address,
				chainId: e.caipNetwork?.id,
				connector: e.connector
			});
		}
	}
	getConnection({ address: e, connectorId: t, connections: n, connectors: r }) {
		if (t) {
			let i = n.find((e) => e.connectorId.toLowerCase() === t.toLowerCase());
			if (!i) return null;
			let a = r.find((e) => e.id.toLowerCase() === i.connectorId.toLowerCase()), o = e ? i.accounts.find((t) => t.address.toLowerCase() === e.toLowerCase()) : i.accounts[0];
			return {
				...i,
				account: o,
				connector: a
			};
		}
		let i = n.find((e) => e.accounts.length > 0 && r.some((t) => t.id.toLowerCase() === e.connectorId.toLowerCase()));
		if (i) {
			let [e] = i.accounts, t = r.find((e) => e.id.toLowerCase() === i.connectorId.toLowerCase());
			return {
				...i,
				account: e,
				connector: t
			};
		}
		return null;
	}
}, pt = class {
	constructor({ provider: e, namespace: t }) {
		this.id = g.CONNECTOR_ID.WALLET_CONNECT, this.name = "WalletConnect", this.type = "WALLET_CONNECT", this.imageId = "ef1a1fcf-7fe8-4d69-bd6d-fda1345b4400", this.getCaipNetworks = E.getCaipNetworks.bind(E), this.caipNetworks = this.getCaipNetworks(), this.provider = e, this.chain = t;
	}
	get chains() {
		return this.getCaipNetworks();
	}
	async connectWalletConnect() {
		if (!await this.authenticate()) {
			let e = this.getCaipNetworks(), n = t.state.universalProviderConfigOverride, r = ut.createNamespaces(e, n);
			await this.provider.connect({ optionalNamespaces: r });
		}
		return {
			clientId: await this.provider.client.core.crypto.getClientId(),
			session: this.provider.session
		};
	}
	async disconnect() {
		await this.provider.disconnect();
	}
	async authenticate() {
		let e = this.chains.map((e) => e.caipNetworkId);
		return Ue.universalProviderAuthenticate({
			universalProvider: this.provider,
			chains: e,
			methods: mt
		});
	}
}, mt = [
	"eth_accounts",
	"eth_requestAccounts",
	"eth_sendRawTransaction",
	"eth_sign",
	"eth_signTransaction",
	"eth_signTypedData",
	"eth_signTypedData_v3",
	"eth_signTypedData_v4",
	"eth_sendTransaction",
	"personal_sign",
	"wallet_switchEthereumChain",
	"wallet_addEthereumChain",
	"wallet_getPermissions",
	"wallet_requestPermissions",
	"wallet_registerOnboarding",
	"wallet_watchAsset",
	"wallet_scanQRCode",
	"wallet_getCallsStatus",
	"wallet_sendCalls",
	"wallet_getCapabilities",
	"wallet_grantPermissions",
	"wallet_revokePermissions",
	"wallet_getAssets"
], ht = {
	network: "eip155:8453",
	asset: "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
	metadata: {
		name: "USD Coin",
		symbol: "USDC",
		decimals: 6
	}
}, gt = {
	network: "eip155:84532",
	asset: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
	metadata: {
		name: "USD Coin",
		symbol: "USDC",
		decimals: 6
	}
}, _t = {
	EmbeddedWalletAbortController: new AbortController(),
	UniversalProviderErrors: {
		UNAUTHORIZED_DOMAIN_NOT_ALLOWED: {
			message: "Unauthorized: origin not allowed",
			alertErrorKey: "ORIGIN_NOT_ALLOWED"
		},
		JWT_VALIDATION_ERROR: {
			message: "JWT validation error: JWT Token is not yet valid",
			alertErrorKey: "JWT_TOKEN_NOT_VALID"
		},
		INVALID_KEY: {
			message: "Unauthorized: invalid key",
			alertErrorKey: "INVALID_PROJECT_ID"
		}
	},
	ALERT_ERRORS: {
		SWITCH_NETWORK_NOT_FOUND: {
			code: "APKT001",
			displayMessage: "Network Not Found",
			debugMessage: "The specified network is not recognized. Please ensure it is included in the `networks` array of your `createAppKit` configuration."
		},
		ORIGIN_NOT_ALLOWED: {
			code: "APKT002",
			displayMessage: "Invalid App Configuration",
			debugMessage: () => `The origin ${o() ? window.origin : "unknown"} is not in your allow list. Please update your allowed domains at https://dashboard.reown.com. [PID: ${t.state.projectId}]`
		},
		IFRAME_LOAD_FAILED: {
			code: "APKT003",
			displayMessage: "Network Error: Wallet Load Failed",
			debugMessage: () => "Failed to load the embedded wallet. This may be due to network issues or server downtime. Please check your network connection and try again shortly. Contact support if the issue persists."
		},
		IFRAME_REQUEST_TIMEOUT: {
			code: "APKT004",
			displayMessage: "Wallet Request Timeout",
			debugMessage: () => "The request to the embedded wallet timed out. Please check your network connection and try again shortly. Contact support if the issue persists."
		},
		UNVERIFIED_DOMAIN: {
			code: "APKT005",
			displayMessage: "Unverified Domain",
			debugMessage: () => "Embedded wallet load failed. Ensure your domain is verified in https://dashboard.reown.com."
		},
		JWT_TOKEN_NOT_VALID: {
			code: "APKT006",
			displayMessage: "Session Expired",
			debugMessage: "Your session is invalid or expired. Please check your system’s date and time settings, then reconnect."
		},
		INVALID_PROJECT_ID: {
			code: "APKT007",
			displayMessage: "Invalid Project ID",
			debugMessage: "The specified project ID is invalid. Please visit https://dashboard.reown.com to obtain a valid project ID."
		},
		PROJECT_ID_NOT_CONFIGURED: {
			code: "APKT008",
			displayMessage: "Project ID Missing",
			debugMessage: "No project ID is configured. You can create and configure a project ID at https://dashboard.reown.com."
		},
		SERVER_ERROR_APP_CONFIGURATION: {
			code: "APKT009",
			displayMessage: "Server Error",
			debugMessage: (e) => `Unable to fetch App Configuration. ${e}. Please check your network connection and try again shortly. Contact support if the issue persists.`
		},
		RATE_LIMITED_APP_CONFIGURATION: {
			code: "APKT010",
			displayMessage: "Rate Limited",
			debugMessage: "You have been rate limited while retrieving App Configuration. Please wait a few minutes and try again. Contact support if the issue persists."
		}
	},
	ALERT_WARNINGS: {
		LOCAL_CONFIGURATION_IGNORED: { debugMessage: (e) => `[Reown Config Notice] ${e}` },
		INACTIVE_NAMESPACE_NOT_CONNECTED: {
			code: "APKTW001",
			displayMessage: "Inactive Namespace Not Connected",
			debugMessage: (e, t) => `An error occurred while connecting an inactive namespace ${e}: "${t}"`
		},
		INVALID_EMAIL: {
			code: "APKTW002",
			displayMessage: "Invalid Email Address",
			debugMessage: "Please enter a valid email address"
		}
	}
}, vt = {
	TOKEN_ADDRESSES_BY_SYMBOL: { USDC: {
		8453: ht.asset,
		84532: gt.asset
	} },
	getTokenSymbolByAddress(e) {
		if (!e) return;
		let [t] = Object.entries(vt.TOKEN_ADDRESSES_BY_SYMBOL).find(([t, n]) => Object.values(n).includes(e)) ?? [];
		return t;
	}
}, yt = { createLogger(e, t = "error") {
	let n = je({ level: t }), { logger: r } = Se({ opts: n });
	return r.error = (...t) => {
		for (let n of t) if (n instanceof Error) {
			e(n, ...t);
			return;
		}
		e(void 0, ...t);
	}, r;
} };
ge(), ee(), F();
var bt = /* @__PURE__ */ e(re()), xt = Object.defineProperty, St = (e, t, n) => t in e ? xt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ct = (e, t, n) => St(e, typeof t == "symbol" ? t : t + "", n), wt = class extends be {
	constructor(e) {
		super(), this.opts = e, Ct(this, "protocol", "wc"), Ct(this, "version", 2);
	}
}, Tt = Object.defineProperty, Et = (e, t, n) => t in e ? Tt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Dt = (e, t, n) => Et(e, typeof t == "symbol" ? t : t + "", n), Ot = class extends be {
	constructor(e, t) {
		super(), this.core = e, this.logger = t, Dt(this, "records", /* @__PURE__ */ new Map());
	}
}, kt = class {
	constructor(e, t) {
		this.logger = e, this.core = t;
	}
}, At = class extends be {
	constructor(e, t) {
		super(), this.relayer = e, this.logger = t;
	}
}, jt = class extends be {
	constructor(e) {
		super();
	}
}, Mt = class {
	constructor(e, t, n, r) {
		this.core = e, this.logger = t, this.name = n;
	}
}, Nt = class extends be {
	constructor(e, t) {
		super(), this.relayer = e, this.logger = t;
	}
}, Pt = class extends be {
	constructor(e, t) {
		super(), this.core = e, this.logger = t;
	}
}, Ft = class {
	constructor(e, t, n) {
		this.core = e, this.logger = t, this.store = n;
	}
}, It = class {
	constructor(e, t) {
		this.projectId = e, this.logger = t;
	}
}, Lt = class {
	constructor(e, t, n) {
		this.core = e, this.logger = t, this.telemetryEnabled = n;
	}
}, Rt = Object.defineProperty, zt = (e, t, n) => t in e ? Rt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Bt = (e, t, n) => zt(e, typeof t == "symbol" ? t : t + "", n), Vt = class {
	constructor(e) {
		this.opts = e, Bt(this, "protocol", "wc"), Bt(this, "version", 2);
	}
}, Ht = class {
	constructor(e) {
		this.client = e;
	}
}, Ut = "0.1.1";
// node_modules/@reown/appkit/node_modules/ox/_esm/core/internal/errors.js
function Wt() {
	return Ut;
}
// node_modules/@reown/appkit/node_modules/ox/_esm/core/Errors.js
var z = class e extends Error {
	constructor(t, n = {}) {
		let r = (() => {
			if (n.cause instanceof e) {
				if (n.cause.details) return n.cause.details;
				if (n.cause.shortMessage) return n.cause.shortMessage;
			}
			return n.cause && "details" in n.cause && typeof n.cause.details == "string" ? n.cause.details : n.cause?.message ? n.cause.message : n.details;
		})(), i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = `https://oxlib.sh${i ?? ""}`, o = [
			t || "An error occurred.",
			...n.metaMessages ? ["", ...n.metaMessages] : [],
			...r || i ? [
				"",
				r ? `Details: ${r}` : void 0,
				i ? `See: ${a}` : void 0
			] : []
		].filter((e) => typeof e == "string").join("\n");
		super(o, n.cause ? { cause: n.cause } : void 0), Object.defineProperty(this, "details", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docs", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docsPath", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "shortMessage", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "cause", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "BaseError"
		}), Object.defineProperty(this, "version", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: `ox@${Wt()}`
		}), this.cause = n.cause, this.details = r, this.docs = a, this.docsPath = i, this.shortMessage = t;
	}
	walk(e) {
		return Gt(this, e);
	}
};
function Gt(e, t) {
	return t?.(e) ? e : e && typeof e == "object" && "cause" in e && e.cause ? Gt(e.cause, t) : t ? null : e;
}
// node_modules/@reown/appkit/node_modules/@noble/hashes/esm/crypto.js
var Kt = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
// node_modules/@reown/appkit/node_modules/@noble/hashes/esm/utils.js
function qt(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Jt(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function Yt(e, ...t) {
	if (!qt(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Xt(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.createHasher");
	Jt(e.outputLen), Jt(e.blockLen);
}
function Zt(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function Qt(e, t) {
	Yt(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function $t(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function en(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function tn(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function nn(e, t) {
	return e << 32 - t | e >>> t;
}
var rn = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function an(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
function on(e) {
	for (let t = 0; t < e.length; t++) e[t] = an(e[t]);
	return e;
}
var sn = rn ? (e) => e : on;
function cn(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function ln(e) {
	return typeof e == "string" && (e = cn(e)), Yt(e), e;
}
function un(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Yt(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var dn = class {};
function fn(e) {
	let t = (t) => e().update(ln(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function pn(e = 32) {
	if (Kt && typeof Kt.getRandomValues == "function") return Kt.getRandomValues(new Uint8Array(e));
	if (Kt && typeof Kt.randomBytes == "function") return Uint8Array.from(Kt.randomBytes(e));
	throw Error("crypto.getRandomValues must be defined");
}
// node_modules/@reown/appkit/node_modules/@noble/hashes/esm/_md.js
function mn(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function hn(e, t, n) {
	return e & t ^ ~e & n;
}
function gn(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var _n = class extends dn {
	constructor(e, t, n, r) {
		super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = tn(this.buffer);
	}
	update(e) {
		Zt(this), e = ln(e), Yt(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = tn(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		Zt(this), Qt(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, en(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		mn(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = tn(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
		let c = s / 4, l = this.get();
		if (c > l.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
	}
	clone() {
		return this._cloneInto();
	}
}, vn = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), yn = /* @__PURE__ */ BigInt(2 ** 32 - 1), bn = /* @__PURE__ */ BigInt(32);
function xn(e, t = !1) {
	return t ? {
		h: Number(e & yn),
		l: Number(e >> bn & yn)
	} : {
		h: Number(e >> bn & yn) | 0,
		l: Number(e & yn) | 0
	};
}
function Sn(e, t = !1) {
	let n = e.length, r = new Uint32Array(n), i = new Uint32Array(n);
	for (let a = 0; a < n; a++) {
		let { h: n, l: o } = xn(e[a], t);
		[r[a], i[a]] = [n, o];
	}
	return [r, i];
}
var Cn = (e, t, n) => e << n | t >>> 32 - n, wn = (e, t, n) => t << n | e >>> 32 - n, Tn = (e, t, n) => t << n - 32 | e >>> 64 - n, En = (e, t, n) => e << n - 32 | t >>> 64 - n, Dn = BigInt(0), On = BigInt(1), kn = BigInt(2), An = BigInt(7), jn = BigInt(256), Mn = BigInt(113), Nn = [], Pn = [], Fn = [];
for (let e = 0, t = On, n = 1, r = 0; e < 24; e++) {
	[n, r] = [r, (2 * n + 3 * r) % 5], Nn.push(2 * (5 * r + n)), Pn.push((e + 1) * (e + 2) / 2 % 64);
	let i = Dn;
	for (let e = 0; e < 7; e++) t = (t << On ^ (t >> An) * Mn) % jn, t & kn && (i ^= On << (On << /* @__PURE__ */ BigInt(e)) - On);
	Fn.push(i);
}
var In = Sn(Fn, !0), Ln = In[0], Rn = In[1], zn = (e, t, n) => n > 32 ? Tn(e, t, n) : Cn(e, t, n), Bn = (e, t, n) => n > 32 ? En(e, t, n) : wn(e, t, n);
function Vn(e, t = 24) {
	let n = /* @__PURE__ */ new Uint32Array(10);
	for (let r = 24 - t; r < 24; r++) {
		for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
		for (let t = 0; t < 10; t += 2) {
			let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = zn(a, o, 1) ^ n[r], c = Bn(a, o, 1) ^ n[r + 1];
			for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
		}
		let t = e[2], i = e[3];
		for (let n = 0; n < 24; n++) {
			let r = Pn[n], a = zn(t, i, r), o = Bn(t, i, r), s = Nn[n];
			t = e[s], i = e[s + 1], e[s] = a, e[s + 1] = o;
		}
		for (let t = 0; t < 50; t += 10) {
			for (let r = 0; r < 10; r++) n[r] = e[t + r];
			for (let r = 0; r < 10; r++) e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
		}
		e[0] ^= Ln[r], e[1] ^= Rn[r];
	}
	en(n);
}
var Hn = class e extends dn {
	constructor(e, t, n, r = !1, i = 24) {
		if (super(), this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, this.enableXOF = !1, this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.rounds = i, Jt(n), !(0 < e && e < 200)) throw Error("only keccak-f1600 function is supported");
		this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = $t(this.state);
	}
	clone() {
		return this._cloneInto();
	}
	keccak() {
		sn(this.state32), Vn(this.state32, this.rounds), sn(this.state32), this.posOut = 0, this.pos = 0;
	}
	update(e) {
		Zt(this), e = ln(e), Yt(e);
		let { blockLen: t, state: n } = this, r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(t - this.pos, r - i);
			for (let t = 0; t < a; t++) n[this.pos++] ^= e[i++];
			this.pos === t && this.keccak();
		}
		return this;
	}
	finish() {
		if (this.finished) return;
		this.finished = !0;
		let { state: e, suffix: t, pos: n, blockLen: r } = this;
		e[n] ^= t, t & 128 && n === r - 1 && this.keccak(), e[r - 1] ^= 128, this.keccak();
	}
	writeInto(e) {
		Zt(this, !1), Yt(e), this.finish();
		let t = this.state, { blockLen: n } = this;
		for (let r = 0, i = e.length; r < i;) {
			this.posOut >= n && this.keccak();
			let a = Math.min(n - this.posOut, i - r);
			e.set(t.subarray(this.posOut, this.posOut + a), r), this.posOut += a, r += a;
		}
		return e;
	}
	xofInto(e) {
		if (!this.enableXOF) throw Error("XOF is not possible for this instance");
		return this.writeInto(e);
	}
	xof(e) {
		return Jt(e), this.xofInto(new Uint8Array(e));
	}
	digestInto(e) {
		if (Qt(e, this), this.finished) throw Error("digest() was already called");
		return this.writeInto(e), this.destroy(), e;
	}
	digest() {
		return this.digestInto(new Uint8Array(this.outputLen));
	}
	destroy() {
		this.destroyed = !0, en(this.state);
	}
	_cloneInto(t) {
		let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
		return t ||= new e(n, r, i, o, a), t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.destroyed = this.destroyed, t;
	}
}, Un = /* @__PURE__ */ ((e, t, n) => fn(() => new Hn(t, e, n)))(1, 136, 32), Wn = /* @__PURE__ */ Uint32Array.from([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), Gn = /* @__PURE__ */ new Uint32Array(64), Kn = class extends _n {
	constructor(e = 32) {
		super(64, e, 8, !1), this.A = vn[0] | 0, this.B = vn[1] | 0, this.C = vn[2] | 0, this.D = vn[3] | 0, this.E = vn[4] | 0, this.F = vn[5] | 0, this.G = vn[6] | 0, this.H = vn[7] | 0;
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) Gn[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = Gn[e - 15], n = Gn[e - 2], r = nn(t, 7) ^ nn(t, 18) ^ t >>> 3, i = nn(n, 17) ^ nn(n, 19) ^ n >>> 10;
			Gn[e] = i + Gn[e - 7] + r + Gn[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = nn(o, 6) ^ nn(o, 11) ^ nn(o, 25), u = l + t + hn(o, s, c) + Wn[e] + Gn[e] | 0, d = (nn(n, 2) ^ nn(n, 13) ^ nn(n, 22)) + gn(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		en(Gn);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), en(this.buffer);
	}
}, qn = /* @__PURE__ */ fn(() => new Kn()), Jn = /* @__PURE__ */ BigInt(0), Yn = /* @__PURE__ */ BigInt(1);
function Xn(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Zn(e) {
	if (!Xn(e)) throw Error("Uint8Array expected");
}
function Qn(e, t) {
	if (typeof t != "boolean") throw Error(e + " boolean expected, got " + t);
}
function $n(e) {
	let t = e.toString(16);
	return t.length & 1 ? "0" + t : t;
}
function er(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? Jn : BigInt("0x" + e);
}
var tr = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", nr = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function rr(e) {
	if (Zn(e), tr) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += nr[e[n]];
	return t;
}
var ir = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function ar(e) {
	if (e >= ir._0 && e <= ir._9) return e - ir._0;
	if (e >= ir.A && e <= ir.F) return e - (ir.A - 10);
	if (e >= ir.a && e <= ir.f) return e - (ir.a - 10);
}
function or(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (tr) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = ar(e.charCodeAt(i)), a = ar(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function sr(e) {
	return er(rr(e));
}
function cr(e) {
	return Zn(e), er(rr(Uint8Array.from(e).reverse()));
}
function lr(e, t) {
	return or(e.toString(16).padStart(t * 2, "0"));
}
function ur(e, t) {
	return lr(e, t).reverse();
}
function dr(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = or(t);
	} catch (t) {
		throw Error(e + " must be hex string or Uint8Array, cause: " + t);
	}
	else if (Xn(t)) r = Uint8Array.from(t);
	else throw Error(e + " must be hex string or Uint8Array");
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(e + " of length " + n + " expected, got " + i);
	return r;
}
function fr(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Zn(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var pr = (e) => typeof e == "bigint" && Jn <= e;
function mr(e, t, n) {
	return pr(e) && pr(t) && pr(n) && t <= e && e < n;
}
function hr(e, t, n, r) {
	if (!mr(t, n, r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function gr(e) {
	let t = 0;
	for (; e > Jn; e >>= Yn, t += 1);
	return t;
}
var _r = (e) => (Yn << BigInt(e)) - Yn, vr = (e) => new Uint8Array(e), yr = (e) => Uint8Array.from(e);
function br(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = vr(e), i = vr(e), a = 0, o = () => {
		r.fill(1), i.fill(0), a = 0;
	}, s = (...e) => n(i, r, ...e), c = (e = vr(0)) => {
		i = s(yr([0]), e), r = s(), e.length !== 0 && (i = s(yr([1]), e), r = s());
	}, l = () => {
		if (a++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			r = s();
			let t = r.slice();
			n.push(t), e += r.length;
		}
		return fr(...n);
	};
	return (e, t) => {
		o(), c(e);
		let n;
		for (; !(n = t(l()));) c();
		return o(), n;
	};
}
var xr = {
	bigint: (e) => typeof e == "bigint",
	function: (e) => typeof e == "function",
	boolean: (e) => typeof e == "boolean",
	string: (e) => typeof e == "string",
	stringOrUint8Array: (e) => typeof e == "string" || Xn(e),
	isSafeInteger: (e) => Number.isSafeInteger(e),
	array: (e) => Array.isArray(e),
	field: (e, t) => t.Fp.isValid(e),
	hash: (e) => typeof e == "function" && Number.isSafeInteger(e.outputLen)
};
function Sr(e, t, n = {}) {
	let r = (t, n, r) => {
		let i = xr[n];
		if (typeof i != "function") throw Error("invalid validator function");
		let a = e[t];
		if (!(r && a === void 0) && !i(a, e)) throw Error("param " + String(t) + " is invalid. Expected " + n + ", got " + a);
	};
	for (let [e, n] of Object.entries(t)) r(e, n, !1);
	for (let [e, t] of Object.entries(n)) r(e, t, !0);
	return e;
}
function Cr(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
// node_modules/@reown/appkit/node_modules/ox/_esm/core/internal/bytes.js
function wr(e, t) {
	if (ii(e) > t) throw new si({
		givenSize: ii(e),
		maxSize: t
	});
}
var Tr = {
	zero: 48,
	nine: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function Er(e) {
	if (e >= Tr.zero && e <= Tr.nine) return e - Tr.zero;
	if (e >= Tr.A && e <= Tr.F) return e - (Tr.A - 10);
	if (e >= Tr.a && e <= Tr.f) return e - (Tr.a - 10);
}
function Dr(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	if (e.length > r) throw new ci({
		size: e.length,
		targetSize: r,
		type: "Bytes"
	});
	let i = new Uint8Array(r);
	for (let t = 0; t < r; t++) {
		let a = n === "right";
		i[a ? t : r - t - 1] = e[a ? t : e.length - t - 1];
	}
	return i;
}
// node_modules/@reown/appkit/node_modules/ox/_esm/core/internal/hex.js
function Or(e, t) {
	if (Ur(e) > t) throw new Jr({
		givenSize: Ur(e),
		maxSize: t
	});
}
function kr(e, t) {
	if (typeof t == "number" && t > 0 && t > Ur(e) - 1) throw new Yr({
		offset: t,
		position: "start",
		size: Ur(e)
	});
}
function Ar(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && Ur(e) !== n - t) throw new Yr({
		offset: n,
		position: "end",
		size: Ur(e)
	});
}
function jr(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	let i = e.replace("0x", "");
	if (i.length > r * 2) throw new Xr({
		size: Math.ceil(i.length / 2),
		targetSize: r,
		type: "Hex"
	});
	return `0x${i[n === "right" ? "padEnd" : "padStart"](r * 2, "0")}`;
}
// node_modules/@reown/appkit/node_modules/ox/_esm/core/Json.js
var Mr = "#__bigint";
function Nr(e, t, n) {
	return JSON.stringify(e, (e, n) => typeof t == "function" ? t(e, n) : typeof n == "bigint" ? n.toString() + Mr : n, n);
}
// node_modules/@reown/appkit/node_modules/ox/_esm/core/Hex.js
var Pr = /*#__PURE__*/ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Fr(e, t = {}) {
	let { strict: n = !1 } = t;
	if (!e || typeof e != "string") throw new Kr(e);
	if (n && !/^0x[0-9a-fA-F]*$/.test(e) || !e.startsWith("0x")) throw new qr(e);
}
function Ir(...e) {
	return `0x${e.reduce((e, t) => e + t.replace("0x", ""), "")}`;
}
function Lr(e) {
	return e instanceof Uint8Array ? Rr(e) : Array.isArray(e) ? Rr(new Uint8Array(e)) : e;
}
function Rr(e, t = {}) {
	let n = "";
	for (let t = 0; t < e.length; t++) n += Pr[e[t]];
	let r = `0x${n}`;
	return typeof t.size == "number" ? (Or(r, t.size), Vr(r, t.size)) : r;
}
function zr(e, t = {}) {
	let { signed: n, size: r } = t, i = BigInt(e), a;
	r ? a = n ? (1n << BigInt(r) * 8n - 1n) - 1n : 2n ** (BigInt(r) * 8n) - 1n : typeof e == "number" && (a = BigInt(2 ** 53 - 1));
	let o = typeof a == "bigint" && n ? -a - 1n : 0;
	if (a && i > a || i < o) {
		let t = typeof e == "bigint" ? "n" : "";
		throw new Gr({
			max: a ? `${a}${t}` : void 0,
			min: `${o}${t}`,
			signed: n,
			size: r,
			value: `${e}${t}`
		});
	}
	let s = `0x${(n && i < 0 ? (1n << BigInt(r * 8)) + BigInt(i) : i).toString(16)}`;
	return r ? Br(s, r) : s;
}
function Br(e, t) {
	return jr(e, {
		dir: "left",
		size: t
	});
}
function Vr(e, t) {
	return jr(e, {
		dir: "right",
		size: t
	});
}
function Hr(e, t, n, r = {}) {
	let { strict: i } = r;
	kr(e, t);
	let a = `0x${e.replace("0x", "").slice((t ?? 0) * 2, (n ?? e.length) * 2)}`;
	return i && Ar(a, t, n), a;
}
function Ur(e) {
	return Math.ceil((e.length - 2) / 2);
}
function Wr(e, t = {}) {
	let { strict: n = !1 } = t;
	try {
		return Fr(e, { strict: n }), !0;
	} catch {
		return !1;
	}
}
var Gr = class extends z {
	constructor({ max: e, min: t, signed: n, size: r, value: i }) {
		super(`Number \`${i}\` is not in safe${r ? ` ${r * 8}-bit` : ""}${n ? " signed" : " unsigned"} integer range ${e ? `(\`${t}\` to \`${e}\`)` : `(above \`${t}\`)`}`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.IntegerOutOfRangeError"
		});
	}
}, Kr = class extends z {
	constructor(e) {
		super(`Value \`${typeof e == "object" ? Nr(e) : e}\` of type \`${typeof e}\` is an invalid hex type.`, { metaMessages: ["Hex types must be represented as `\"0x${string}\"`."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.InvalidHexTypeError"
		});
	}
}, qr = class extends z {
	constructor(e) {
		super(`Value \`${e}\` is an invalid hex value.`, { metaMessages: ["Hex values must start with `\"0x\"` and contain only hexadecimal characters (0-9, a-f, A-F)."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.InvalidHexValueError"
		});
	}
}, Jr = class extends z {
	constructor({ givenSize: e, maxSize: t }) {
		super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SizeOverflowError"
		});
	}
}, Yr = class extends z {
	constructor({ offset: e, position: t, size: n }) {
		super(`Slice ${t === "start" ? "starting" : "ending"} at offset \`${e}\` is out-of-bounds (size: \`${n}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SliceOffsetOutOfBoundsError"
		});
	}
}, Xr = class extends z {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SizeExceedsPaddingSizeError"
		});
	}
}, Zr = /*#__PURE__*/ new TextEncoder();
function Qr(e) {
	if (!(e instanceof Uint8Array) && (!e || typeof e != "object" || !("BYTES_PER_ELEMENT" in e) || e.BYTES_PER_ELEMENT !== 1 || e.constructor.name !== "Uint8Array")) throw new oi(e);
}
function $r(e) {
	return e instanceof Uint8Array ? e : typeof e == "string" ? ti(e) : ei(e);
}
function ei(e) {
	return e instanceof Uint8Array ? e : new Uint8Array(e);
}
function ti(e, t = {}) {
	let { size: n } = t, r = e;
	n && (Or(e, n), r = Vr(e, n));
	let i = r.slice(2);
	i.length % 2 && (i = `0${i}`);
	let a = i.length / 2, o = new Uint8Array(a);
	for (let e = 0, t = 0; e < a; e++) {
		let n = Er(i.charCodeAt(t++)), r = Er(i.charCodeAt(t++));
		if (n === void 0 || r === void 0) throw new z(`Invalid byte sequence ("${i[t - 2]}${i[t - 1]}" in "${i}").`);
		o[e] = n * 16 + r;
	}
	return o;
}
function ni(e, t = {}) {
	let { size: n } = t, r = Zr.encode(e);
	return typeof n == "number" ? (wr(r, n), ri(r, n)) : r;
}
function ri(e, t) {
	return Dr(e, {
		dir: "right",
		size: t
	});
}
function ii(e) {
	return e.length;
}
function ai(e) {
	try {
		return Qr(e), !0;
	} catch {
		return !1;
	}
}
var oi = class extends z {
	constructor(e) {
		super(`Value \`${typeof e == "object" ? Nr(e) : e}\` of type \`${typeof e}\` is an invalid Bytes value.`, { metaMessages: ["Bytes values must be of type `Bytes`."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.InvalidBytesTypeError"
		});
	}
}, si = class extends z {
	constructor({ givenSize: e, maxSize: t }) {
		super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.SizeOverflowError"
		});
	}
}, ci = class extends z {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.SizeExceedsPaddingSizeError"
		});
	}
};
// node_modules/@reown/appkit/node_modules/ox/_esm/core/Hash.js
function li(e, t = {}) {
	let { as: n = typeof e == "string" ? "Hex" : "Bytes" } = t, r = Un($r(e));
	return n === "Bytes" ? r : Rr(r);
}
var ui = { checksum: /*#__PURE__*/ new class extends Map {
	constructor(e) {
		super(), Object.defineProperty(this, "maxSize", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.maxSize = e;
	}
	get(e) {
		let t = super.get(e);
		return super.has(e) && t !== void 0 && (this.delete(e), super.set(e, t)), t;
	}
	set(e, t) {
		if (super.set(e, t), this.maxSize && this.size > this.maxSize) {
			let e = this.keys().next().value;
			e && this.delete(e);
		}
		return this;
	}
}(8192) }.checksum;
// node_modules/@reown/appkit/node_modules/ox/_esm/core/PublicKey.js
function di(e, t = {}) {
	let { compressed: n } = t, { prefix: r, x: i, y: a } = e;
	if (n === !1 || typeof i == "bigint" && typeof a == "bigint") {
		if (r !== 4) throw new _i({
			prefix: r,
			cause: new yi()
		});
	} else if (n === !0 || typeof i == "bigint" && a === void 0) {
		if (r !== 3 && r !== 2) throw new _i({
			prefix: r,
			cause: new vi()
		});
	} else throw new gi({ publicKey: e });
}
function fi(e) {
	let t = (() => {
		if (Wr(e)) return mi(e);
		if (ai(e)) return pi(e);
		let { prefix: t, x: n, y: r } = e;
		return typeof n == "bigint" && typeof r == "bigint" ? {
			prefix: t ?? 4,
			x: n,
			y: r
		} : {
			prefix: t,
			x: n
		};
	})();
	return di(t), t;
}
function pi(e) {
	return mi(Rr(e));
}
function mi(e) {
	if (e.length !== 132 && e.length !== 130 && e.length !== 68) throw new bi({ publicKey: e });
	return e.length === 130 ? {
		prefix: 4,
		x: BigInt(Hr(e, 0, 32)),
		y: BigInt(Hr(e, 32, 64))
	} : e.length === 132 ? {
		prefix: Number(Hr(e, 0, 1)),
		x: BigInt(Hr(e, 1, 33)),
		y: BigInt(Hr(e, 33, 65))
	} : {
		prefix: Number(Hr(e, 0, 1)),
		x: BigInt(Hr(e, 1, 33))
	};
}
function hi(e, t = {}) {
	di(e);
	let { prefix: n, x: r, y: i } = e, { includePrefix: a = !0 } = t;
	return Ir(a ? zr(n, { size: 1 }) : "0x", zr(r, { size: 32 }), typeof i == "bigint" ? zr(i, { size: 32 }) : "0x");
}
var gi = class extends z {
	constructor({ publicKey: e }) {
		super(`Value \`${Nr(e)}\` is not a valid public key.`, { metaMessages: [
			"Public key must contain:",
			"- an `x` and `prefix` value (compressed)",
			"- an `x`, `y`, and `prefix` value (uncompressed)"
		] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidError"
		});
	}
}, _i = class extends z {
	constructor({ prefix: e, cause: t }) {
		super(`Prefix "${e}" is invalid.`, { cause: t }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidPrefixError"
		});
	}
}, vi = class extends z {
	constructor() {
		super("Prefix must be 2 or 3 for compressed public keys."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidCompressedPrefixError"
		});
	}
}, yi = class extends z {
	constructor() {
		super("Prefix must be 4 for uncompressed public keys."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidUncompressedPrefixError"
		});
	}
}, bi = class extends z {
	constructor({ publicKey: e }) {
		super(`Value \`${e}\` is an invalid public key size.`, { metaMessages: ["Expected: 33 bytes (compressed + prefix), 64 bytes (uncompressed) or 65 bytes (uncompressed + prefix).", `Received ${Ur(Lr(e))} bytes.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "PublicKey.InvalidSerializedSizeError"
		});
	}
}, xi = /^0x[a-fA-F0-9]{40}$/;
function Si(e, t = {}) {
	let { strict: n = !0 } = t;
	if (!xi.test(e)) throw new Ei({
		address: e,
		cause: new Di()
	});
	if (n) {
		if (e.toLowerCase() === e) return;
		if (Ci(e) !== e) throw new Ei({
			address: e,
			cause: new Oi()
		});
	}
}
function Ci(e) {
	if (ui.has(e)) return ui.get(e);
	Si(e, { strict: !1 });
	let t = e.substring(2).toLowerCase(), n = li(ni(t), { as: "Bytes" }), r = t.split("");
	for (let e = 0; e < 40; e += 2) n[e >> 1] >> 4 >= 8 && r[e] && (r[e] = r[e].toUpperCase()), (n[e >> 1] & 15) >= 8 && r[e + 1] && (r[e + 1] = r[e + 1].toUpperCase());
	let i = `0x${r.join("")}`;
	return ui.set(e, i), i;
}
function wi(e, t = {}) {
	let { checksum: n = !1 } = t;
	return Si(e), n ? Ci(e) : e;
}
function Ti(e, t = {}) {
	return wi(`0x${li(`0x${hi(e).slice(4)}`).substring(26)}`, t);
}
var Ei = class extends z {
	constructor({ address: e, cause: t }) {
		super(`Address "${e}" is invalid.`, { cause: t }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidAddressError"
		});
	}
}, Di = class extends z {
	constructor() {
		super("Address is not a 20 byte (40 hexadecimal character) value."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidInputError"
		});
	}
}, Oi = class extends z {
	constructor() {
		super("Address does not match its checksum counterpart."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidChecksumError"
		});
	}
}, ki = class extends dn {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, Xt(e);
		let n = ln(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), en(i);
	}
	update(e) {
		return Zt(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		Zt(this), Yt(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, Ai = (e, t, n) => new ki(e, t).update(n).digest();
Ai.create = (e, t) => new ki(e, t);
// node_modules/@reown/appkit/node_modules/ox/node_modules/@noble/curves/esm/abstract/modular.js
var ji = BigInt(0), Mi = BigInt(1), Ni = /* @__PURE__ */ BigInt(2), Pi = /* @__PURE__ */ BigInt(3), Fi = /* @__PURE__ */ BigInt(4), Ii = /* @__PURE__ */ BigInt(5), Li = /* @__PURE__ */ BigInt(8);
function Ri(e, t) {
	let n = e % t;
	return n >= ji ? n : t + n;
}
function zi(e, t, n) {
	let r = e;
	for (; t-- > ji;) r *= r, r %= n;
	return r;
}
function Bi(e, t) {
	if (e === ji) throw Error("invert: expected non-zero number");
	if (t <= ji) throw Error("invert: expected positive modulus, got " + t);
	let n = Ri(e, t), r = t, i = ji, a = Mi, o = Mi, s = ji;
	for (; n !== ji;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== Mi) throw Error("invert: does not exist");
	return Ri(i, t);
}
function Vi(e, t) {
	let n = (e.ORDER + Mi) / Fi, r = e.pow(t, n);
	if (!e.eql(e.sqr(r), t)) throw Error("Cannot find square root");
	return r;
}
function Hi(e, t) {
	let n = (e.ORDER - Ii) / Li, r = e.mul(t, Ni), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, Ni), i), s = e.mul(a, e.sub(o, e.ONE));
	if (!e.eql(e.sqr(s), t)) throw Error("Cannot find square root");
	return s;
}
function Ui(e) {
	if (e < BigInt(3)) throw Error("sqrt is not defined for small field");
	let t = e - Mi, n = 0;
	for (; t % Ni === ji;) t /= Ni, n++;
	let r = Ni, i = Zi(e);
	for (; Yi(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return Vi;
	let a = i.pow(r, t), o = (t + Mi) / Ni;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (Yi(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = Mi << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function Wi(e) {
	return e % Fi === Pi ? Vi : e % Li === Ii ? Hi : Ui(e);
}
var Gi = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function Ki(e) {
	return Sr(e, Gi.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	}));
}
function qi(e, t, n) {
	if (n < ji) throw Error("invalid exponent, negatives unsupported");
	if (n === ji) return e.ONE;
	if (n === Mi) return t;
	let r = e.ONE, i = t;
	for (; n > ji;) n & Mi && (r = e.mul(r, i)), i = e.sqr(i), n >>= Mi;
	return r;
}
function Ji(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function Yi(e, t) {
	let n = (e.ORDER - Mi) / Ni, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function Xi(e, t) {
	t !== void 0 && Jt(t);
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function Zi(e, t, n = !1, r = {}) {
	if (e <= ji) throw Error("invalid field: expected ORDER > 0, got " + e);
	let { nBitLength: i, nByteLength: a } = Xi(e, t);
	if (a > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
	let o, s = Object.freeze({
		ORDER: e,
		isLE: n,
		BITS: i,
		BYTES: a,
		MASK: _r(i),
		ZERO: ji,
		ONE: Mi,
		create: (t) => Ri(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error("invalid field element: expected bigint, got " + typeof t);
			return ji <= t && t < e;
		},
		is0: (e) => e === ji,
		isOdd: (e) => (e & Mi) === Mi,
		neg: (t) => Ri(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => Ri(t * t, e),
		add: (t, n) => Ri(t + n, e),
		sub: (t, n) => Ri(t - n, e),
		mul: (t, n) => Ri(t * n, e),
		pow: (e, t) => qi(s, e, t),
		div: (t, n) => Ri(t * Bi(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => Bi(t, e),
		sqrt: r.sqrt || ((t) => (o ||= Wi(e), o(s, t))),
		toBytes: (e) => n ? ur(e, a) : lr(e, a),
		fromBytes: (e) => {
			if (e.length !== a) throw Error("Field.fromBytes: expected " + a + " bytes, got " + e.length);
			return n ? cr(e) : sr(e);
		},
		invertBatch: (e) => Ji(s, e),
		cmov: (e, t, n) => n ? t : e
	});
	return Object.freeze(s);
}
function Qi(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function $i(e) {
	let t = Qi(e);
	return t + Math.ceil(t / 2);
}
function ea(e, t, n = !1) {
	let r = e.length, i = Qi(t), a = $i(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = Ri(n ? cr(e) : sr(e), t - Mi) + Mi;
	return n ? ur(o, i) : lr(o, i);
}
// node_modules/@reown/appkit/node_modules/ox/node_modules/@noble/curves/esm/abstract/curve.js
var ta = BigInt(0), na = BigInt(1);
function ra(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function ia(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function aa(e, t) {
	ia(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: _r(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function oa(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += na);
	let l = t * r, u = l + Math.abs(s) - 1, d = s === 0, f = s < 0, p = t % 2 != 0;
	return {
		nextN: c,
		offset: u,
		isZero: d,
		isNeg: f,
		isNegF: p,
		offsetF: l
	};
}
function sa(e, t) {
	if (!Array.isArray(e)) throw Error("array expected");
	e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
function ca(e, t) {
	if (!Array.isArray(e)) throw Error("array of scalars expected");
	e.forEach((e, n) => {
		if (!t.isValid(e)) throw Error("invalid scalar at index " + n);
	});
}
var la = /* @__PURE__ */ new WeakMap(), ua = /* @__PURE__ */ new WeakMap();
function da(e) {
	return ua.get(e) || 1;
}
function fa(e, t) {
	return {
		constTimeNegate: ra,
		hasPrecomputes(e) {
			return da(e) !== 1;
		},
		unsafeLadder(t, n, r = e.ZERO) {
			let i = t;
			for (; n > ta;) n & na && (r = r.add(i)), i = i.double(), n >>= na;
			return r;
		},
		precomputeWindow(e, n) {
			let { windows: r, windowSize: i } = aa(n, t), a = [], o = e, s = o;
			for (let e = 0; e < r; e++) {
				s = o, a.push(s);
				for (let e = 1; e < i; e++) s = s.add(o), a.push(s);
				o = s.double();
			}
			return a;
		},
		wNAF(n, r, i) {
			let a = e.ZERO, o = e.BASE, s = aa(n, t);
			for (let e = 0; e < s.windows; e++) {
				let { nextN: t, offset: n, isZero: c, isNeg: l, isNegF: u, offsetF: d } = oa(i, e, s);
				i = t, c ? o = o.add(ra(u, r[d])) : a = a.add(ra(l, r[n]));
			}
			return {
				p: a,
				f: o
			};
		},
		wNAFUnsafe(n, r, i, a = e.ZERO) {
			let o = aa(n, t);
			for (let e = 0; e < o.windows && i !== ta; e++) {
				let { nextN: t, offset: n, isZero: s, isNeg: c } = oa(i, e, o);
				if (i = t, !s) {
					let e = r[n];
					a = a.add(c ? e.negate() : e);
				}
			}
			return a;
		},
		getPrecomputes(e, t, n) {
			let r = la.get(t);
			return r || (r = this.precomputeWindow(t, e), e !== 1 && la.set(t, n(r))), r;
		},
		wNAFCached(e, t, n) {
			let r = da(e);
			return this.wNAF(r, this.getPrecomputes(r, e, n), t);
		},
		wNAFCachedUnsafe(e, t, n, r) {
			let i = da(e);
			return i === 1 ? this.unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
		},
		setWindowSize(e, n) {
			ia(n, t), ua.set(e, n), la.delete(e);
		}
	};
}
function pa(e, t, n, r) {
	sa(n, e), ca(r, t);
	let i = n.length, a = r.length;
	if (i !== a) throw Error("arrays of points and scalars must have equal length");
	let o = e.ZERO, s = gr(BigInt(i)), c = 1;
	s > 12 ? c = s - 3 : s > 4 ? c = s - 2 : s > 0 && (c = 2);
	let l = _r(c), u = Array(Number(l) + 1).fill(o), d = Math.floor((t.BITS - 1) / c) * c, f = o;
	for (let e = d; e >= 0; e -= c) {
		u.fill(o);
		for (let t = 0; t < a; t++) {
			let i = r[t], a = Number(i >> BigInt(e) & l);
			u[a] = u[a].add(n[t]);
		}
		let t = o;
		for (let e = u.length - 1, n = o; e > 0; e--) n = n.add(u[e]), t = t.add(n);
		if (f = f.add(t), e !== 0) for (let e = 0; e < c; e++) f = f.double();
	}
	return f;
}
function ma(e) {
	return Ki(e.Fp), Sr(e, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	}), Object.freeze({
		...Xi(e.n, e.nBitLength),
		...e,
		p: e.Fp.ORDER
	});
}
// node_modules/@reown/appkit/node_modules/ox/node_modules/@noble/curves/esm/abstract/weierstrass.js
function ha(e) {
	e.lowS !== void 0 && Qn("lowS", e.lowS), e.prehash !== void 0 && Qn("prehash", e.prehash);
}
function ga(e) {
	let t = ma(e);
	Sr(t, {
		a: "field",
		b: "field"
	}, {
		allowInfinityPoint: "boolean",
		allowedPrivateKeyLengths: "array",
		clearCofactor: "function",
		fromBytes: "function",
		isTorsionFree: "function",
		toBytes: "function",
		wrapPrivateKey: "boolean"
	});
	let { endo: n, Fp: r, a: i } = t;
	if (n) {
		if (!r.eql(i, r.ZERO)) throw Error("invalid endo: CURVE.a must be 0");
		if (typeof n != "object" || typeof n.beta != "bigint" || typeof n.splitScalar != "function") throw Error("invalid endo: expected \"beta\": bigint and \"splitScalar\": function");
	}
	return Object.freeze({ ...t });
}
var _a = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = _a;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = $n(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? $n(i.length / 2 | 128) : "";
			return $n(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = _a, r = 0;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length < 2 || t[r++] !== e) throw new n("tlv.decode: wrong tlv");
			let i = t[r++], a = !!(i & 128), o = 0;
			if (!a) o = i;
			else {
				let e = i & 127;
				if (!e) throw new n("tlv.decode(long): indefinite length not supported");
				if (e > 4) throw new n("tlv.decode(long): byte length is too big");
				let a = t.subarray(r, r + e);
				if (a.length !== e) throw new n("tlv.decode: length bytes not complete");
				if (a[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
				for (let e of a) o = o << 8 | e;
				if (r += e, o < 128) throw new n("tlv.decode(long): not minimal encoding");
			}
			let s = t.subarray(r, r + o);
			if (s.length !== o) throw new n("tlv.decode: wrong value length");
			return {
				v: s,
				l: t.subarray(r + o)
			};
		}
	},
	_int: {
		encode(e) {
			let { Err: t } = _a;
			if (e < ya) throw new t("integer: negative integers are not allowed");
			let n = $n(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = _a;
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return sr(e);
		}
	},
	toSig(e) {
		let { Err: t, _int: n, _tlv: r } = _a, i = dr("signature", e), { v: a, l: o } = r.decode(48, i);
		if (o.length) throw new t("invalid signature: left bytes after parsing");
		let { v: s, l: c } = r.decode(2, a), { v: l, l: u } = r.decode(2, c);
		if (u.length) throw new t("invalid signature: left bytes after parsing");
		return {
			r: n.decode(s),
			s: n.decode(l)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = _a, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
};
function va(e, t) {
	return rr(lr(e, t));
}
var ya = BigInt(0), ba = BigInt(1), xa = BigInt(3), Sa = BigInt(4);
function Ca(e) {
	let t = ga(e), { Fp: n } = t, r = Zi(t.n, t.nBitLength), i = t.toBytes || ((e, t, r) => {
		let i = t.toAffine();
		return fr(Uint8Array.from([4]), n.toBytes(i.x), n.toBytes(i.y));
	}), a = t.fromBytes || ((e) => {
		let t = e.subarray(1);
		return {
			x: n.fromBytes(t.subarray(0, n.BYTES)),
			y: n.fromBytes(t.subarray(n.BYTES, 2 * n.BYTES))
		};
	});
	function o(e) {
		let { a: r, b: i } = t, a = n.sqr(e), o = n.mul(a, e);
		return n.add(n.add(o, n.mul(e, r)), i);
	}
	function s(e, t) {
		let r = n.sqr(t), i = o(e);
		return n.eql(r, i);
	}
	if (!s(t.Gx, t.Gy)) throw Error("bad curve params: generator point");
	let c = n.mul(n.pow(t.a, xa), Sa), l = n.mul(n.sqr(t.b), BigInt(27));
	if (n.is0(n.add(c, l))) throw Error("bad curve params: a or b");
	function u(e) {
		return mr(e, ba, t.n);
	}
	function d(e) {
		let { allowedPrivateKeyLengths: n, nByteLength: r, wrapPrivateKey: i, n: a } = t;
		if (n && typeof e != "bigint") {
			if (Xn(e) && (e = rr(e)), typeof e != "string" || !n.includes(e.length)) throw Error("invalid private key");
			e = e.padStart(r * 2, "0");
		}
		let o;
		try {
			o = typeof e == "bigint" ? e : sr(dr("private key", e, r));
		} catch {
			throw Error("invalid private key, expected hex or " + r + " bytes, got " + typeof e);
		}
		return i && (o = Ri(o, a)), hr("private key", o, ba, a), o;
	}
	function f(e) {
		if (!(e instanceof h)) throw Error("ProjectivePoint expected");
	}
	let p = Cr((e, t) => {
		let { px: r, py: i, pz: a } = e;
		if (n.eql(a, n.ONE)) return {
			x: r,
			y: i
		};
		let o = e.is0();
		t ??= o ? n.ONE : n.inv(a);
		let s = n.mul(r, t), c = n.mul(i, t), l = n.mul(a, t);
		if (o) return {
			x: n.ZERO,
			y: n.ZERO
		};
		if (!n.eql(l, n.ONE)) throw Error("invZ was invalid");
		return {
			x: s,
			y: c
		};
	}), m = Cr((e) => {
		if (e.is0()) {
			if (t.allowInfinityPoint && !n.is0(e.py)) return;
			throw Error("bad point: ZERO");
		}
		let { x: r, y: i } = e.toAffine();
		if (!n.isValid(r) || !n.isValid(i)) throw Error("bad point: x or y not FE");
		if (!s(r, i)) throw Error("bad point: equation left != right");
		if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		return !0;
	});
	class h {
		constructor(e, t, r) {
			if (e == null || !n.isValid(e)) throw Error("x required");
			if (t == null || !n.isValid(t) || n.is0(t)) throw Error("y required");
			if (r == null || !n.isValid(r)) throw Error("z required");
			this.px = e, this.py = t, this.pz = r, Object.freeze(this);
		}
		static fromAffine(e) {
			let { x: t, y: r } = e || {};
			if (!e || !n.isValid(t) || !n.isValid(r)) throw Error("invalid affine point");
			if (e instanceof h) throw Error("projective point not allowed");
			let i = (e) => n.eql(e, n.ZERO);
			return i(t) && i(r) ? h.ZERO : new h(t, r, n.ONE);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		static normalizeZ(e) {
			let t = Ji(n, e.map((e) => e.pz));
			return e.map((e, n) => e.toAffine(t[n])).map(h.fromAffine);
		}
		static fromHex(e) {
			let t = h.fromAffine(a(dr("pointHex", e)));
			return t.assertValidity(), t;
		}
		static fromPrivateKey(e) {
			return h.BASE.multiply(d(e));
		}
		static msm(e, t) {
			return pa(h, r, e, t);
		}
		_setWindowSize(e) {
			v.setWindowSize(this, e);
		}
		assertValidity() {
			m(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (n.isOdd) return !n.isOdd(e);
			throw Error("Field doesn't support isOdd");
		}
		equals(e) {
			f(e);
			let { px: t, py: r, pz: i } = this, { px: a, py: o, pz: s } = e, c = n.eql(n.mul(t, s), n.mul(a, i)), l = n.eql(n.mul(r, s), n.mul(o, i));
			return c && l;
		}
		negate() {
			return new h(this.px, n.neg(this.py), this.pz);
		}
		double() {
			let { a: e, b: r } = t, i = n.mul(r, xa), { px: a, py: o, pz: s } = this, c = n.ZERO, l = n.ZERO, u = n.ZERO, d = n.mul(a, a), f = n.mul(o, o), p = n.mul(s, s), m = n.mul(a, o);
			return m = n.add(m, m), u = n.mul(a, s), u = n.add(u, u), c = n.mul(e, u), l = n.mul(i, p), l = n.add(c, l), c = n.sub(f, l), l = n.add(f, l), l = n.mul(c, l), c = n.mul(m, c), u = n.mul(i, u), p = n.mul(e, p), m = n.sub(d, p), m = n.mul(e, m), m = n.add(m, u), u = n.add(d, d), d = n.add(u, d), d = n.add(d, p), d = n.mul(d, m), l = n.add(l, d), p = n.mul(o, s), p = n.add(p, p), d = n.mul(p, m), c = n.sub(c, d), u = n.mul(p, f), u = n.add(u, u), u = n.add(u, u), new h(c, l, u);
		}
		add(e) {
			f(e);
			let { px: r, py: i, pz: a } = this, { px: o, py: s, pz: c } = e, l = n.ZERO, u = n.ZERO, d = n.ZERO, p = t.a, m = n.mul(t.b, xa), g = n.mul(r, o), _ = n.mul(i, s), v = n.mul(a, c), y = n.add(r, i), b = n.add(o, s);
			y = n.mul(y, b), b = n.add(g, _), y = n.sub(y, b), b = n.add(r, a);
			let x = n.add(o, c);
			return b = n.mul(b, x), x = n.add(g, v), b = n.sub(b, x), x = n.add(i, a), l = n.add(s, c), x = n.mul(x, l), l = n.add(_, v), x = n.sub(x, l), d = n.mul(p, b), l = n.mul(m, v), d = n.add(l, d), l = n.sub(_, d), d = n.add(_, d), u = n.mul(l, d), _ = n.add(g, g), _ = n.add(_, g), v = n.mul(p, v), b = n.mul(m, b), _ = n.add(_, v), v = n.sub(g, v), v = n.mul(p, v), b = n.add(b, v), g = n.mul(_, b), u = n.add(u, g), g = n.mul(x, b), l = n.mul(y, l), l = n.sub(l, g), g = n.mul(y, _), d = n.mul(x, d), d = n.add(d, g), new h(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(h.ZERO);
		}
		wNAF(e) {
			return v.wNAFCached(this, e, h.normalizeZ);
		}
		multiplyUnsafe(e) {
			let { endo: r, n: i } = t;
			hr("scalar", e, ya, i);
			let a = h.ZERO;
			if (e === ya) return a;
			if (this.is0() || e === ba) return this;
			if (!r || v.hasPrecomputes(this)) return v.wNAFCachedUnsafe(this, e, h.normalizeZ);
			let { k1neg: o, k1: s, k2neg: c, k2: l } = r.splitScalar(e), u = a, d = a, f = this;
			for (; s > ya || l > ya;) s & ba && (u = u.add(f)), l & ba && (d = d.add(f)), f = f.double(), s >>= ba, l >>= ba;
			return o && (u = u.negate()), c && (d = d.negate()), d = new h(n.mul(d.px, r.beta), d.py, d.pz), u.add(d);
		}
		multiply(e) {
			let { endo: r, n: i } = t;
			hr("scalar", e, ba, i);
			let a, o;
			if (r) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = r.splitScalar(e), { p: l, f: u } = this.wNAF(i), { p: d, f } = this.wNAF(c);
				l = v.constTimeNegate(t, l), d = v.constTimeNegate(s, d), d = new h(n.mul(d.px, r.beta), d.py, d.pz), a = l.add(d), o = u.add(f);
			} else {
				let { p: t, f: n } = this.wNAF(e);
				a = t, o = n;
			}
			return h.normalizeZ([a, o])[0];
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = h.BASE, i = (e, t) => t === ya || t === ba || !e.equals(r) ? e.multiplyUnsafe(t) : e.multiply(t), a = i(this, t).add(i(e, n));
			return a.is0() ? void 0 : a;
		}
		toAffine(e) {
			return p(this, e);
		}
		isTorsionFree() {
			let { h: e, isTorsionFree: n } = t;
			if (e === ba) return !0;
			if (n) return n(h, this);
			throw Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			let { h: e, clearCofactor: n } = t;
			return e === ba ? this : n ? n(h, this) : this.multiplyUnsafe(t.h);
		}
		toRawBytes(e = !0) {
			return Qn("isCompressed", e), this.assertValidity(), i(h, this, e);
		}
		toHex(e = !0) {
			return Qn("isCompressed", e), rr(this.toRawBytes(e));
		}
	}
	h.BASE = new h(t.Gx, t.Gy, n.ONE), h.ZERO = new h(n.ZERO, n.ONE, n.ZERO);
	let { endo: g, nBitLength: _ } = t, v = fa(h, g ? Math.ceil(_ / 2) : _);
	return {
		CURVE: t,
		ProjectivePoint: h,
		normPrivateKeyToScalar: d,
		weierstrassEquation: o,
		isWithinCurveOrder: u
	};
}
function wa(e) {
	let t = ma(e);
	return Sr(t, {
		hash: "hash",
		hmac: "function",
		randomBytes: "function"
	}, {
		bits2int: "function",
		bits2int_modN: "function",
		lowS: "boolean"
	}), Object.freeze({
		lowS: !0,
		...t
	});
}
function Ta(e) {
	let t = wa(e), { Fp: n, n: r, nByteLength: i, nBitLength: a } = t, o = n.BYTES + 1, s = 2 * n.BYTES + 1;
	function c(e) {
		return Ri(e, r);
	}
	function l(e) {
		return Bi(e, r);
	}
	let { ProjectivePoint: u, normPrivateKeyToScalar: d, weierstrassEquation: f, isWithinCurveOrder: p } = Ca({
		...t,
		toBytes(e, t, r) {
			let i = t.toAffine(), a = n.toBytes(i.x), o = fr;
			return Qn("isCompressed", r), r ? o(Uint8Array.from([t.hasEvenY() ? 2 : 3]), a) : o(Uint8Array.from([4]), a, n.toBytes(i.y));
		},
		fromBytes(e) {
			let t = e.length, r = e[0], i = e.subarray(1);
			if (t === o && (r === 2 || r === 3)) {
				let e = sr(i);
				if (!mr(e, ba, n.ORDER)) throw Error("Point is not on curve");
				let t = f(e), a;
				try {
					a = n.sqrt(t);
				} catch (e) {
					let t = e instanceof Error ? ": " + e.message : "";
					throw Error("Point is not on curve" + t);
				}
				let o = (a & ba) === ba;
				return (r & 1) == 1 !== o && (a = n.neg(a)), {
					x: e,
					y: a
				};
			}
			if (t === s && r === 4) return {
				x: n.fromBytes(i.subarray(0, n.BYTES)),
				y: n.fromBytes(i.subarray(n.BYTES, 2 * n.BYTES))
			};
			{
				let e = o, n = s;
				throw Error("invalid Point, expected length of " + e + ", or uncompressed " + n + ", got " + t);
			}
		}
	});
	function m(e) {
		return e > r >> ba;
	}
	function h(e) {
		return m(e) ? c(-e) : e;
	}
	let g = (e, t, n) => sr(e.slice(t, n));
	class _ {
		constructor(e, t, n) {
			hr("r", e, ba, r), hr("s", t, ba, r), this.r = e, this.s = t, n != null && (this.recovery = n), Object.freeze(this);
		}
		static fromCompact(e) {
			let t = i;
			return e = dr("compactSignature", e, t * 2), new _(g(e, 0, t), g(e, t, 2 * t));
		}
		static fromDER(e) {
			let { r: t, s: n } = _a.toSig(dr("DER", e));
			return new _(t, n);
		}
		assertValidity() {}
		addRecoveryBit(e) {
			return new _(this.r, this.s, e);
		}
		recoverPublicKey(e) {
			let { r, s: i, recovery: a } = this, o = C(dr("msgHash", e));
			if (a == null || ![
				0,
				1,
				2,
				3
			].includes(a)) throw Error("recovery id invalid");
			let s = a === 2 || a === 3 ? r + t.n : r;
			if (s >= n.ORDER) throw Error("recovery id 2 or 3 invalid");
			let d = a & 1 ? "03" : "02", f = u.fromHex(d + va(s, n.BYTES)), p = l(s), m = c(-o * p), h = c(i * p), g = u.BASE.multiplyAndAddUnsafe(f, m, h);
			if (!g) throw Error("point at infinify");
			return g.assertValidity(), g;
		}
		hasHighS() {
			return m(this.s);
		}
		normalizeS() {
			return this.hasHighS() ? new _(this.r, c(-this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return or(this.toDERHex());
		}
		toDERHex() {
			return _a.hexFromSig(this);
		}
		toCompactRawBytes() {
			return or(this.toCompactHex());
		}
		toCompactHex() {
			let e = i;
			return va(this.r, e) + va(this.s, e);
		}
	}
	let v = {
		isValidPrivateKey(e) {
			try {
				return d(e), !0;
			} catch {
				return !1;
			}
		},
		normPrivateKeyToScalar: d,
		randomPrivateKey: () => {
			let e = $i(t.n);
			return ea(t.randomBytes(e), t.n);
		},
		precompute(e = 8, t = u.BASE) {
			return t._setWindowSize(e), t.multiply(BigInt(3)), t;
		}
	};
	function y(e, t = !0) {
		return u.fromPrivateKey(e).toRawBytes(t);
	}
	function b(e) {
		if (typeof e == "bigint") return !1;
		if (e instanceof u) return !0;
		let r = dr("key", e).length, a = n.BYTES, o = a + 1, s = 2 * a + 1;
		if (!(t.allowedPrivateKeyLengths || i === o)) return r === o || r === s;
	}
	function x(e, t, n = !0) {
		if (b(e) === !0) throw Error("first arg must be private key");
		if (b(t) === !1) throw Error("second arg must be public key");
		return u.fromHex(t).multiply(d(e)).toRawBytes(n);
	}
	let S = t.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = sr(e), n = e.length * 8 - a;
		return n > 0 ? t >> BigInt(n) : t;
	}, C = t.bits2int_modN || function(e) {
		return c(S(e));
	}, w = _r(a);
	function T(e) {
		return hr("num < 2^" + a, e, ya, w), lr(e, i);
	}
	function E(e, r, i = D) {
		if (["recovered", "canonical"].some((e) => e in i)) throw Error("sign() legacy options not supported");
		let { hash: a, randomBytes: o } = t, { lowS: s, prehash: f, extraEntropy: g } = i;
		s ??= !0, e = dr("msgHash", e), ha(i), f && (e = dr("prehashed msgHash", a(e)));
		let v = C(e), y = d(r), b = [T(y), T(v)];
		if (g != null && g !== !1) {
			let e = g === !0 ? o(n.BYTES) : g;
			b.push(dr("extraEntropy", e));
		}
		let x = fr(...b), w = v;
		function E(e) {
			let t = S(e);
			if (!p(t)) return;
			let n = l(t), r = u.BASE.multiply(t).toAffine(), i = c(r.x);
			if (i === ya) return;
			let a = c(n * c(w + i * y));
			if (a === ya) return;
			let o = (r.x === i ? 0 : 2) | Number(r.y & ba), d = a;
			return s && m(a) && (d = h(a), o ^= 1), new _(i, d, o);
		}
		return {
			seed: x,
			k2sig: E
		};
	}
	let D = {
		lowS: t.lowS,
		prehash: !1
	}, O = {
		lowS: t.lowS,
		prehash: !1
	};
	function k(e, n, r = D) {
		let { seed: i, k2sig: a } = E(e, n, r), o = t;
		return br(o.hash.outputLen, o.nByteLength, o.hmac)(i, a);
	}
	u.BASE._setWindowSize(8);
	function A(e, n, r, i = O) {
		let a = e;
		n = dr("msgHash", n), r = dr("publicKey", r);
		let { lowS: o, prehash: s, format: d } = i;
		if (ha(i), "strict" in i) throw Error("options.strict was renamed to lowS");
		if (d !== void 0 && d !== "compact" && d !== "der") throw Error("format must be compact or der");
		let f = typeof a == "string" || Xn(a), p = !f && !d && typeof a == "object" && !!a && typeof a.r == "bigint" && typeof a.s == "bigint";
		if (!f && !p) throw Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		let m, h;
		try {
			if (p && (m = new _(a.r, a.s)), f) {
				try {
					d !== "compact" && (m = _.fromDER(a));
				} catch (e) {
					if (!(e instanceof _a.Err)) throw e;
				}
				!m && d !== "der" && (m = _.fromCompact(a));
			}
			h = u.fromHex(r);
		} catch {
			return !1;
		}
		if (!m || o && m.hasHighS()) return !1;
		s && (n = t.hash(n));
		let { r: g, s: v } = m, y = C(n), b = l(v), x = c(y * b), S = c(g * b), w = u.BASE.multiplyAndAddUnsafe(h, x, S)?.toAffine();
		return w ? c(w.x) === g : !1;
	}
	return {
		CURVE: t,
		getPublicKey: y,
		getSharedSecret: x,
		sign: k,
		verify: A,
		ProjectivePoint: u,
		Signature: _,
		utils: v
	};
}
// node_modules/@reown/appkit/node_modules/ox/node_modules/@noble/curves/esm/_shortw_utils.js
function Ea(e) {
	return {
		hash: e,
		hmac: (t, ...n) => Ai(e, t, un(...n)),
		randomBytes: pn
	};
}
function Da(e, t) {
	let n = (t) => Ta({
		...e,
		...Ea(t)
	});
	return {
		...n(t),
		create: n
	};
}
// node_modules/@reown/appkit/node_modules/ox/node_modules/@noble/curves/esm/secp256k1.js
var Oa = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), ka = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), Aa = BigInt(0), ja = BigInt(1), Ma = BigInt(2), Na = (e, t) => (e + t / Ma) / t;
function Pa(e) {
	let t = Oa, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = zi(zi(zi(u, n, t) * u % t, n, t) * u % t, Ma, t) * l % t, f = zi(d, i, t) * d % t, p = zi(f, a, t) * f % t, m = zi(p, s, t) * p % t, h = zi(zi(zi(zi(zi(zi(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, Ma, t);
	if (!Fa.eql(Fa.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var Fa = Zi(Oa, void 0, void 0, { sqrt: Pa }), Ia = Da({
	a: Aa,
	b: BigInt(7),
	Fp: Fa,
	n: ka,
	Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
	Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
	h: BigInt(1),
	lowS: !0,
	endo: {
		beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
		splitScalar: (e) => {
			let t = ka, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -ja * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = Na(a * e, t), c = Na(-r * e, t), l = Ri(e - s * n - c * i, t), u = Ri(-s * r - c * a, t), d = l > o, f = u > o;
			if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalar: Endomorphism failed, k=" + e);
			return {
				k1neg: d,
				k1: l,
				k2neg: f,
				k2: u
			};
		}
	}
}, qn);
// node_modules/@reown/appkit/node_modules/ox/_esm/core/Signature.js
function La(e) {
	if (e.length !== 130 && e.length !== 132) throw new za({ signature: e });
	let t = BigInt(Hr(e, 0, 32)), n = BigInt(Hr(e, 32, 64)), r = (() => {
		let t = Number(`0x${e.slice(130)}`);
		if (!Number.isNaN(t)) try {
			return Ra(t);
		} catch {
			throw new Ba({ value: t });
		}
	})();
	return r === void 0 ? {
		r: t,
		s: n
	} : {
		r: t,
		s: n,
		yParity: r
	};
}
function Ra(e) {
	if (e === 0 || e === 27) return 0;
	if (e === 1 || e === 28) return 1;
	if (e >= 35) return +(e % 2 == 0);
	throw new Va({ value: e });
}
var za = class extends z {
	constructor({ signature: e }) {
		super(`Value \`${e}\` is an invalid signature size.`, { metaMessages: ["Expected: 64 bytes or 65 bytes.", `Received ${Ur(Lr(e))} bytes.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidSerializedSizeError"
		});
	}
}, Ba = class extends z {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid y-parity value. Y-parity must be 0 or 1.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidYParityError"
		});
	}
}, Va = class extends z {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid v value. v must be 27, 28 or >=35.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidVError"
		});
	}
};
// node_modules/@reown/appkit/node_modules/ox/_esm/core/Secp256k1.js
function Ha(e) {
	return Ti(Ua(e));
}
function Ua(e) {
	let { payload: t, signature: n } = e, { r, s: i, yParity: a } = n;
	return fi(new Ia.Signature(BigInt(r), BigInt(i)).addRecoveryBit(a).recoverPublicKey(Lr(t).substring(2)));
}
// node_modules/@reown/appkit/node_modules/@walletconnect/utils/dist/index.js
var B = _e(), Wa = ve(), Ga = ze(), Ka = Ie(), qa = ":";
function Ja(e) {
	let [t, n] = e.split(qa);
	return {
		namespace: t,
		reference: n
	};
}
function Ya(e, t) {
	return e.includes(":") ? [e] : t.chains || [];
}
var Xa = {
	INVALID_METHOD: {
		message: "Invalid method.",
		code: 1001
	},
	INVALID_EVENT: {
		message: "Invalid event.",
		code: 1002
	},
	INVALID_UPDATE_REQUEST: {
		message: "Invalid update request.",
		code: 1003
	},
	INVALID_EXTEND_REQUEST: {
		message: "Invalid extend request.",
		code: 1004
	},
	INVALID_SESSION_SETTLE_REQUEST: {
		message: "Invalid session settle request.",
		code: 1005
	},
	UNAUTHORIZED_METHOD: {
		message: "Unauthorized method.",
		code: 3001
	},
	UNAUTHORIZED_EVENT: {
		message: "Unauthorized event.",
		code: 3002
	},
	UNAUTHORIZED_UPDATE_REQUEST: {
		message: "Unauthorized update request.",
		code: 3003
	},
	UNAUTHORIZED_EXTEND_REQUEST: {
		message: "Unauthorized extend request.",
		code: 3004
	},
	USER_REJECTED: {
		message: "User rejected.",
		code: 5e3
	},
	USER_REJECTED_CHAINS: {
		message: "User rejected chains.",
		code: 5001
	},
	USER_REJECTED_METHODS: {
		message: "User rejected methods.",
		code: 5002
	},
	USER_REJECTED_EVENTS: {
		message: "User rejected events.",
		code: 5003
	},
	UNSUPPORTED_CHAINS: {
		message: "Unsupported chains.",
		code: 5100
	},
	UNSUPPORTED_METHODS: {
		message: "Unsupported methods.",
		code: 5101
	},
	UNSUPPORTED_EVENTS: {
		message: "Unsupported events.",
		code: 5102
	},
	UNSUPPORTED_ACCOUNTS: {
		message: "Unsupported accounts.",
		code: 5103
	},
	UNSUPPORTED_NAMESPACE_KEY: {
		message: "Unsupported namespace key.",
		code: 5104
	},
	USER_DISCONNECTED: {
		message: "User disconnected.",
		code: 6e3
	},
	SESSION_SETTLEMENT_FAILED: {
		message: "Session settlement failed.",
		code: 7e3
	},
	WC_METHOD_UNSUPPORTED: {
		message: "Unsupported wc_ method.",
		code: 10001
	}
}, Za = {
	NOT_INITIALIZED: {
		message: "Not initialized.",
		code: 1
	},
	NO_MATCHING_KEY: {
		message: "No matching key.",
		code: 2
	},
	RESTORE_WILL_OVERRIDE: {
		message: "Restore will override.",
		code: 3
	},
	RESUBSCRIBED: {
		message: "Resubscribed.",
		code: 4
	},
	MISSING_OR_INVALID: {
		message: "Missing or invalid.",
		code: 5
	},
	EXPIRED: {
		message: "Expired.",
		code: 6
	},
	UNKNOWN_TYPE: {
		message: "Unknown type.",
		code: 7
	},
	MISMATCHED_TOPIC: {
		message: "Mismatched topic.",
		code: 8
	},
	NON_CONFORMING_NAMESPACES: {
		message: "Non conforming namespaces.",
		code: 9
	}
};
function V(e, t) {
	let { message: n, code: r } = Za[e];
	return {
		message: t ? `${n} ${t}` : n,
		code: r
	};
}
function H(e, t) {
	let { message: n, code: r } = Xa[e];
	return {
		message: t ? `${n} ${t}` : n,
		code: r
	};
}
var Qa = Object.defineProperty, $a = Object.defineProperties, eo = Object.getOwnPropertyDescriptors, to = Object.getOwnPropertySymbols, no = Object.prototype.hasOwnProperty, ro = Object.prototype.propertyIsEnumerable, io = (e, t, n) => t in e ? Qa(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ao = (e, t) => {
	for (var n in t ||= {}) no.call(t, n) && io(e, n, t[n]);
	if (to) for (var n of to(t)) ro.call(t, n) && io(e, n, t[n]);
	return e;
}, oo = (e, t) => $a(e, eo(t)), so = (e, t, n) => io(e, typeof t == "symbol" ? t : t + "", n), co = {
	reactNative: "react-native",
	node: "node",
	browser: "browser",
	unknown: "unknown"
};
function lo() {
	return typeof he < "u" && typeof he.versions < "u" && typeof he.versions.node < "u";
}
function uo() {
	return !(0, Wa.getDocument)() && !!(0, Wa.getNavigator)() && navigator.product === "ReactNative";
}
function fo() {
	return uo() && typeof L < "u" && typeof L?.Platform < "u" && L?.Platform.OS === "android";
}
function po() {
	return uo() && typeof L < "u" && typeof L?.Platform < "u" && L?.Platform.OS === "ios";
}
function mo() {
	return !lo() && !!(0, Wa.getNavigator)() && !!(0, Wa.getDocument)();
}
function ho() {
	return uo() ? co.reactNative : lo() ? co.node : mo() ? co.browser : co.unknown;
}
function go() {
	try {
		return uo() && typeof L < "u" && typeof L?.Application < "u" ? L.Application?.applicationId : void 0;
	} catch {
		return;
	}
}
function _o(e, t) {
	let n = new URLSearchParams(e);
	return Object.entries(t).sort(([e], [t]) => e.localeCompare(t)).forEach(([e, t]) => {
		t != null && n.set(e, String(t));
	}), n.toString();
}
function vo(e) {
	var t, n;
	let r = yo();
	try {
		return e != null && e.url && r.url && new URL(e.url).host !== new URL(r.url).host && (console.warn(`The configured WalletConnect 'metadata.url':${e.url} differs from the actual page url:${r.url}. This is probably unintended and can lead to issues.`), e.url = r.url), (t = e?.icons) != null && t.length && e.icons.length > 0 && (e.icons = e.icons.filter((e) => e !== "")), oo(ao(ao({}, r), e), {
			url: e?.url || r.url,
			name: e?.name || r.name,
			description: e?.description || r.description,
			icons: (n = e?.icons) != null && n.length && e.icons.length > 0 ? e.icons : r.icons
		});
	} catch (t) {
		return console.warn("Error populating app metadata", t), e || r;
	}
}
function yo() {
	return (0, Ga.getWindowMetadata)() || {
		name: "",
		description: "",
		url: "",
		icons: [""]
	};
}
function bo() {
	if (ho() === co.reactNative && typeof L < "u" && typeof L?.Platform < "u") {
		let { OS: e, Version: t } = L.Platform;
		return [e, t].join("-");
	}
	let e = Re();
	if (e === null) return "unknown";
	let t = e.os ? e.os.replace(" ", "").toLowerCase() : "unknown";
	return e.type === "browser" ? [
		t,
		e.name,
		e.version
	].join("-") : [t, e.version].join("-");
}
function xo() {
	let e = ho();
	return e === co.browser ? [e, (0, Wa.getLocation)()?.host || "unknown"].join(":") : e;
}
function So(e, t, n) {
	let r = bo(), i = xo();
	return [
		[e, t].join("-"),
		["js", n].join("-"),
		r,
		i
	].join("/");
}
function Co({ protocol: e, version: t, relayUrl: n, sdkVersion: r, auth: i, projectId: a, useOnCloseEvent: o, bundleId: s, packageName: c }) {
	let l = n.split("?"), u = {
		auth: i,
		ua: So(e, t, r),
		projectId: a,
		useOnCloseEvent: o || void 0,
		packageName: c || void 0,
		bundleId: s || void 0
	}, d = _o(l[1] || "", u);
	return l[0] + "?" + d;
}
function wo(e, t) {
	return e.filter((e) => t.includes(e)).length === e.length;
}
function To(e) {
	return Object.fromEntries(e.entries());
}
function Eo(e) {
	return new Map(Object.entries(e));
}
function Do(e = B.FIVE_MINUTES, t) {
	let n = (0, B.toMiliseconds)(e || B.FIVE_MINUTES), r, i, a, o;
	return {
		resolve: (e) => {
			a && r && (clearTimeout(a), r(e), o = Promise.resolve(e));
		},
		reject: (e) => {
			a && i && (clearTimeout(a), i(e));
		},
		done: () => new Promise((e, s) => {
			if (o) return e(o);
			a = setTimeout(() => {
				let e = V("EXPIRED"), n = Error(t || e.message);
				n.code = e.code, s(n);
			}, n), r = e, i = s;
		})
	};
}
function Oo(e, t, n) {
	return new Promise(async (r, i) => {
		let a = setTimeout(() => i(Error(n)), t);
		try {
			r(await e);
		} catch (e) {
			i(e);
		}
		clearTimeout(a);
	});
}
function ko(e, t) {
	if (typeof t == "string" && t.startsWith(`${e}:`)) return t;
	if (e.toLowerCase() === "topic") {
		if (typeof t != "string") throw Error("Value must be \"string\" for expirer target type: topic");
		return `topic:${t}`;
	}
	if (e.toLowerCase() === "id") {
		if (typeof t != "number") throw Error("Value must be \"number\" for expirer target type: id");
		return `id:${t}`;
	}
	throw Error(`Unknown expirer target type: ${e}`);
}
function Ao(e) {
	return ko("topic", e);
}
function jo(e) {
	return ko("id", e);
}
function Mo(e) {
	let [t, n] = e.split(":"), r = {
		id: void 0,
		topic: void 0
	};
	if (t === "topic" && typeof n == "string") r.topic = n;
	else if (t === "id" && Number.isInteger(Number(n))) r.id = Number(n);
	else throw Error(`Invalid target, expected id:number or topic:string, got ${t}:${n}`);
	return r;
}
function No(e, t) {
	return (0, B.fromMiliseconds)((t || Date.now()) + (0, B.toMiliseconds)(e));
}
function Po(e) {
	return Date.now() >= (0, B.toMiliseconds)(e);
}
function U(e, t) {
	return `${e}${t ? `:${t}` : ""}`;
}
function Fo(e = [], t = []) {
	return [.../* @__PURE__ */ new Set([...e, ...t])];
}
async function Io({ id: e, topic: t, wcDeepLink: n }) {
	var r;
	try {
		if (!n) return;
		let i = (typeof n == "string" ? JSON.parse(n) : n)?.href;
		if (typeof i != "string") return;
		let a = Lo(i, e, t), o = ho();
		if (o === co.browser) {
			if (!((r = (0, Wa.getDocument)()) != null && r.hasFocus())) {
				console.warn("Document does not have focus, skipping deeplink.");
				return;
			}
			Ro(a);
		} else o === co.reactNative && typeof L?.Linking < "u" && await L.Linking.openURL(a);
	} catch (e) {
		console.error(e);
	}
}
function Lo(e, t, n) {
	let r = `requestId=${t}&sessionTopic=${n}`;
	e.endsWith("/") && (e = e.slice(0, -1));
	let i = `${e}`;
	if (e.startsWith("https://t.me")) {
		let t = e.includes("?") ? "&startapp=" : "?startapp=";
		i = `${i}${t}${Go(r, !0)}`;
	} else i = `${i}/wc?${r}`;
	return i;
}
function Ro(e) {
	let t = "_self";
	Wo() ? t = "_top" : (Uo() || e.startsWith("https://") || e.startsWith("http://")) && (t = "_blank"), window.open(e, t, "noreferrer noopener");
}
async function zo(e, t) {
	let n = "";
	try {
		if (mo() && (n = localStorage.getItem(t), n)) return n;
		n = await e.getItem(t);
	} catch (e) {
		console.error(e);
	}
	return n;
}
function Bo(e, t) {
	if (!e.includes(t)) return null;
	let n = e.split(/([&,?,=])/);
	return n[n.indexOf(t) + 2];
}
function Vo() {
	return typeof crypto < "u" && crypto != null && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/gu, (e) => {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
function Ho() {
	return typeof he < "u" && he.env.IS_VITEST === "true";
}
function Uo() {
	return typeof window < "u" && (!!window.TelegramWebviewProxy || !!window.Telegram || !!window.TelegramWebviewProxyProto);
}
function Wo() {
	try {
		return window.self !== window.top;
	} catch {
		return !1;
	}
}
function Go(e, t = !1) {
	let n = I.from(e).toString("base64");
	return t ? n.replace(/[=]/g, "") : n;
}
function Ko(e) {
	return I.from(e, "base64").toString("utf-8");
}
function qo(e) {
	return new Promise((t) => setTimeout(t, e));
}
var Jo = class {
	constructor({ limit: e }) {
		so(this, "limit"), so(this, "set"), this.limit = e, this.set = /* @__PURE__ */ new Set();
	}
	add(e) {
		if (!this.set.has(e)) {
			if (this.set.size >= this.limit) {
				let e = this.set.values().next().value;
				e && this.set.delete(e);
			}
			this.set.add(e);
		}
	}
	has(e) {
		return this.set.has(e);
	}
}, Yo = BigInt(2 ** 32 - 1), Xo = BigInt(32);
function Zo(e, t = !1) {
	return t ? {
		h: Number(e & Yo),
		l: Number(e >> Xo & Yo)
	} : {
		h: Number(e >> Xo & Yo) | 0,
		l: Number(e & Yo) | 0
	};
}
function Qo(e, t = !1) {
	let n = e.length, r = new Uint32Array(n), i = new Uint32Array(n);
	for (let a = 0; a < n; a++) {
		let { h: n, l: o } = Zo(e[a], t);
		[r[a], i[a]] = [n, o];
	}
	return [r, i];
}
var $o = (e, t, n) => e >>> n, es = (e, t, n) => e << 32 - n | t >>> n, ts = (e, t, n) => e >>> n | t << 32 - n, ns = (e, t, n) => e << 32 - n | t >>> n, rs = (e, t, n) => e << 64 - n | t >>> n - 32, is = (e, t, n) => e >>> n - 32 | t << 64 - n, as = (e, t) => t, os = (e, t) => e, ss = (e, t, n) => e << n | t >>> 32 - n, cs = (e, t, n) => t << n | e >>> 32 - n, ls = (e, t, n) => t << n - 32 | e >>> 64 - n, us = (e, t, n) => e << n - 32 | t >>> 64 - n;
function ds(e, t, n, r) {
	let i = (t >>> 0) + (r >>> 0);
	return {
		h: e + n + (i / 2 ** 32 | 0) | 0,
		l: i | 0
	};
}
var fs = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), ps = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, ms = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), hs = (e, t, n, r, i) => t + n + r + i + (e / 2 ** 32 | 0) | 0, gs = (e, t, n, r, i) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0), _s = (e, t, n, r, i, a) => t + n + r + i + a + (e / 2 ** 32 | 0) | 0, vs = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
function ys(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function bs(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function xs(e, ...t) {
	if (!ys(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Ss(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.createHasher");
	bs(e.outputLen), bs(e.blockLen);
}
function Cs(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function ws(e, t) {
	xs(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function Ts(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function Es(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function Ds(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Os(e, t) {
	return e << 32 - t | e >>> t;
}
var ks = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function As(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
var js = ks ? (e) => e : (e) => As(e);
function Ms(e) {
	for (let t = 0; t < e.length; t++) e[t] = As(e[t]);
	return e;
}
var Ns = ks ? (e) => e : Ms, Ps = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Fs = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Is(e) {
	if (xs(e), Ps) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += Fs[e[n]];
	return t;
}
var Ls = {
	_0: 48,
	_9: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function Rs(e) {
	if (e >= Ls._0 && e <= Ls._9) return e - Ls._0;
	if (e >= Ls.A && e <= Ls.F) return e - (Ls.A - 10);
	if (e >= Ls.a && e <= Ls.f) return e - (Ls.a - 10);
}
function zs(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (Ps) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = Rs(e.charCodeAt(i)), a = Rs(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function Bs(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function Vs(e) {
	return typeof e == "string" && (e = Bs(e)), xs(e), e;
}
function Hs(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		xs(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
var Us = class {};
function Ws(e) {
	let t = (t) => e().update(Vs(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function Gs(e) {
	let t = (t, n) => e(n).update(Vs(t)).digest(), n = e({});
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}
function Ks(e = 32) {
	if (vs && typeof vs.getRandomValues == "function") return vs.getRandomValues(new Uint8Array(e));
	if (vs && typeof vs.randomBytes == "function") return Uint8Array.from(vs.randomBytes(e));
	throw Error("crypto.getRandomValues must be defined");
}
var qs = BigInt(0), Js = BigInt(1), Ys = BigInt(2), Xs = BigInt(7), Zs = BigInt(256), Qs = BigInt(113), $s = [], ec = [], tc = [];
for (let e = 0, t = Js, n = 1, r = 0; e < 24; e++) {
	[n, r] = [r, (2 * n + 3 * r) % 5], $s.push(2 * (5 * r + n)), ec.push((e + 1) * (e + 2) / 2 % 64);
	let i = qs;
	for (let e = 0; e < 7; e++) t = (t << Js ^ (t >> Xs) * Qs) % Zs, t & Ys && (i ^= Js << (Js << BigInt(e)) - Js);
	tc.push(i);
}
var nc = Qo(tc, !0), rc = nc[0], ic = nc[1], ac = (e, t, n) => n > 32 ? ls(e, t, n) : ss(e, t, n), oc = (e, t, n) => n > 32 ? us(e, t, n) : cs(e, t, n);
function sc(e, t = 24) {
	let n = /* @__PURE__ */ new Uint32Array(10);
	for (let r = 24 - t; r < 24; r++) {
		for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
		for (let t = 0; t < 10; t += 2) {
			let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = ac(a, o, 1) ^ n[r], c = oc(a, o, 1) ^ n[r + 1];
			for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
		}
		let t = e[2], i = e[3];
		for (let n = 0; n < 24; n++) {
			let r = ec[n], a = ac(t, i, r), o = oc(t, i, r), s = $s[n];
			t = e[s], i = e[s + 1], e[s] = a, e[s + 1] = o;
		}
		for (let t = 0; t < 50; t += 10) {
			for (let r = 0; r < 10; r++) n[r] = e[t + r];
			for (let r = 0; r < 10; r++) e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
		}
		e[0] ^= rc[r], e[1] ^= ic[r];
	}
	Es(n);
}
var cc = class e extends Us {
	constructor(e, t, n, r = !1, i = 24) {
		if (super(), this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, this.enableXOF = !1, this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.rounds = i, bs(n), !(0 < e && e < 200)) throw Error("only keccak-f1600 function is supported");
		this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = Ts(this.state);
	}
	clone() {
		return this._cloneInto();
	}
	keccak() {
		Ns(this.state32), sc(this.state32, this.rounds), Ns(this.state32), this.posOut = 0, this.pos = 0;
	}
	update(e) {
		Cs(this), e = Vs(e), xs(e);
		let { blockLen: t, state: n } = this, r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(t - this.pos, r - i);
			for (let t = 0; t < a; t++) n[this.pos++] ^= e[i++];
			this.pos === t && this.keccak();
		}
		return this;
	}
	finish() {
		if (this.finished) return;
		this.finished = !0;
		let { state: e, suffix: t, pos: n, blockLen: r } = this;
		e[n] ^= t, t & 128 && n === r - 1 && this.keccak(), e[r - 1] ^= 128, this.keccak();
	}
	writeInto(e) {
		Cs(this, !1), xs(e), this.finish();
		let t = this.state, { blockLen: n } = this;
		for (let r = 0, i = e.length; r < i;) {
			this.posOut >= n && this.keccak();
			let a = Math.min(n - this.posOut, i - r);
			e.set(t.subarray(this.posOut, this.posOut + a), r), this.posOut += a, r += a;
		}
		return e;
	}
	xofInto(e) {
		if (!this.enableXOF) throw Error("XOF is not possible for this instance");
		return this.writeInto(e);
	}
	xof(e) {
		return bs(e), this.xofInto(new Uint8Array(e));
	}
	digestInto(e) {
		if (ws(e, this), this.finished) throw Error("digest() was already called");
		return this.writeInto(e), this.destroy(), e;
	}
	digest() {
		return this.digestInto(new Uint8Array(this.outputLen));
	}
	destroy() {
		this.destroyed = !0, Es(this.state);
	}
	_cloneInto(t) {
		let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
		return t ||= new e(n, r, i, o, a), t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.destroyed = this.destroyed, t;
	}
}, lc = ((e, t, n) => Ws(() => new cc(t, e, n)))(1, 136, 32);
function uc(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function dc(e, t, n) {
	return e & t ^ ~e & n;
}
function fc(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var pc = class extends Us {
	constructor(e, t, n, r) {
		super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = Ds(this.buffer);
	}
	update(e) {
		Cs(this), e = Vs(e), xs(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = Ds(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		Cs(this), ws(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, Es(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		uc(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = Ds(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
		let c = s / 4, l = this.get();
		if (c > l.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		e ||= new this.constructor(), e.set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
	}
	clone() {
		return this._cloneInto();
	}
}, mc = Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), hc = Uint32Array.from([
	0xcbbb9d5d,
	0xc1059ed8,
	0x629a292a,
	914150663,
	0x9159015a,
	812702999,
	355462360,
	0xf70e5939,
	0x67332667,
	0xffc00b31,
	0x8eb44a87,
	0x68581511,
	0xdb0c2e0d,
	0x64f98fa7,
	0x47b5481d,
	0xbefa4fa4
]), gc = Uint32Array.from([
	0x6a09e667,
	0xf3bcc908,
	0xbb67ae85,
	0x84caa73b,
	0x3c6ef372,
	0xfe94f82b,
	0xa54ff53a,
	0x5f1d36f1,
	0x510e527f,
	0xade682d1,
	0x9b05688c,
	725511199,
	528734635,
	0xfb41bd6b,
	0x5be0cd19,
	327033209
]), _c = Uint32Array.from([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), vc = /* @__PURE__ */ new Uint32Array(64), yc = class extends pc {
	constructor(e = 32) {
		super(64, e, 8, !1), this.A = mc[0] | 0, this.B = mc[1] | 0, this.C = mc[2] | 0, this.D = mc[3] | 0, this.E = mc[4] | 0, this.F = mc[5] | 0, this.G = mc[6] | 0, this.H = mc[7] | 0;
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) vc[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = vc[e - 15], n = vc[e - 2], r = Os(t, 7) ^ Os(t, 18) ^ t >>> 3, i = Os(n, 17) ^ Os(n, 19) ^ n >>> 10;
			vc[e] = i + vc[e - 7] + r + vc[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = Os(o, 6) ^ Os(o, 11) ^ Os(o, 25), u = l + t + dc(o, s, c) + _c[e] + vc[e] | 0, d = (Os(n, 2) ^ Os(n, 13) ^ Os(n, 22)) + fc(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		Es(vc);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), Es(this.buffer);
	}
}, bc = Qo((/* @__PURE__ */ "0x428a2f98d728ae22.0x7137449123ef65cd.0xb5c0fbcfec4d3b2f.0xe9b5dba58189dbbc.0x3956c25bf348b538.0x59f111f1b605d019.0x923f82a4af194f9b.0xab1c5ed5da6d8118.0xd807aa98a3030242.0x12835b0145706fbe.0x243185be4ee4b28c.0x550c7dc3d5ffb4e2.0x72be5d74f27b896f.0x80deb1fe3b1696b1.0x9bdc06a725c71235.0xc19bf174cf692694.0xe49b69c19ef14ad2.0xefbe4786384f25e3.0x0fc19dc68b8cd5b5.0x240ca1cc77ac9c65.0x2de92c6f592b0275.0x4a7484aa6ea6e483.0x5cb0a9dcbd41fbd4.0x76f988da831153b5.0x983e5152ee66dfab.0xa831c66d2db43210.0xb00327c898fb213f.0xbf597fc7beef0ee4.0xc6e00bf33da88fc2.0xd5a79147930aa725.0x06ca6351e003826f.0x142929670a0e6e70.0x27b70a8546d22ffc.0x2e1b21385c26c926.0x4d2c6dfc5ac42aed.0x53380d139d95b3df.0x650a73548baf63de.0x766a0abb3c77b2a8.0x81c2c92e47edaee6.0x92722c851482353b.0xa2bfe8a14cf10364.0xa81a664bbc423001.0xc24b8b70d0f89791.0xc76c51a30654be30.0xd192e819d6ef5218.0xd69906245565a910.0xf40e35855771202a.0x106aa07032bbd1b8.0x19a4c116b8d2d0c8.0x1e376c085141ab53.0x2748774cdf8eeb99.0x34b0bcb5e19b48a8.0x391c0cb3c5c95a63.0x4ed8aa4ae3418acb.0x5b9cca4f7763e373.0x682e6ff3d6b2b8a3.0x748f82ee5defb2fc.0x78a5636f43172f60.0x84c87814a1f0ab72.0x8cc702081a6439ec.0x90befffa23631e28.0xa4506cebde82bde9.0xbef9a3f7b2c67915.0xc67178f2e372532b.0xca273eceea26619c.0xd186b8c721c0c207.0xeada7dd6cde0eb1e.0xf57d4f7fee6ed178.0x06f067aa72176fba.0x0a637dc5a2c898a6.0x113f9804bef90dae.0x1b710b35131c471b.0x28db77f523047d84.0x32caab7b40c72493.0x3c9ebe0a15c9bebc.0x431d67c49c100d4c.0x4cc5d4becb3e42b6.0x597f299cfc657e2a.0x5fcb6fab3ad6faec.0x6c44198c4a475817".split(".")).map((e) => BigInt(e))), xc = bc[0], Sc = bc[1], Cc = /* @__PURE__ */ new Uint32Array(80), wc = /* @__PURE__ */ new Uint32Array(80), Tc = class extends pc {
	constructor(e = 64) {
		super(128, e, 16, !1), this.Ah = gc[0] | 0, this.Al = gc[1] | 0, this.Bh = gc[2] | 0, this.Bl = gc[3] | 0, this.Ch = gc[4] | 0, this.Cl = gc[5] | 0, this.Dh = gc[6] | 0, this.Dl = gc[7] | 0, this.Eh = gc[8] | 0, this.El = gc[9] | 0, this.Fh = gc[10] | 0, this.Fl = gc[11] | 0, this.Gh = gc[12] | 0, this.Gl = gc[13] | 0, this.Hh = gc[14] | 0, this.Hl = gc[15] | 0;
	}
	get() {
		let { Ah: e, Al: t, Bh: n, Bl: r, Ch: i, Cl: a, Dh: o, Dl: s, Eh: c, El: l, Fh: u, Fl: d, Gh: f, Gl: p, Hh: m, Hl: h } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u,
			d,
			f,
			p,
			m,
			h
		];
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.Ah = e | 0, this.Al = t | 0, this.Bh = n | 0, this.Bl = r | 0, this.Ch = i | 0, this.Cl = a | 0, this.Dh = o | 0, this.Dl = s | 0, this.Eh = c | 0, this.El = l | 0, this.Fh = u | 0, this.Fl = d | 0, this.Gh = f | 0, this.Gl = p | 0, this.Hh = m | 0, this.Hl = h | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) Cc[n] = e.getUint32(t), wc[n] = e.getUint32(t += 4);
		for (let e = 16; e < 80; e++) {
			let t = Cc[e - 15] | 0, n = wc[e - 15] | 0, r = ts(t, n, 1) ^ ts(t, n, 8) ^ $o(t, n, 7), i = ns(t, n, 1) ^ ns(t, n, 8) ^ es(t, n, 7), a = Cc[e - 2] | 0, o = wc[e - 2] | 0, s = ts(a, o, 19) ^ rs(a, o, 61) ^ $o(a, o, 6), c = ms(i, ns(a, o, 19) ^ is(a, o, 61) ^ es(a, o, 6), wc[e - 7], wc[e - 16]), l = hs(c, r, s, Cc[e - 7], Cc[e - 16]);
			Cc[e] = l | 0, wc[e] = c | 0;
		}
		let { Ah: n, Al: r, Bh: i, Bl: a, Ch: o, Cl: s, Dh: c, Dl: l, Eh: u, El: d, Fh: f, Fl: p, Gh: m, Gl: h, Hh: g, Hl: _ } = this;
		for (let e = 0; e < 80; e++) {
			let t = ts(u, d, 14) ^ ts(u, d, 18) ^ rs(u, d, 41), v = ns(u, d, 14) ^ ns(u, d, 18) ^ is(u, d, 41), y = u & f ^ ~u & m, b = d & p ^ ~d & h, x = gs(_, v, b, Sc[e], wc[e]), S = _s(x, g, t, y, xc[e], Cc[e]), C = x | 0, w = ts(n, r, 28) ^ rs(n, r, 34) ^ rs(n, r, 39), T = ns(n, r, 28) ^ is(n, r, 34) ^ is(n, r, 39), E = n & i ^ n & o ^ i & o, D = r & a ^ r & s ^ a & s;
			g = m | 0, _ = h | 0, m = f | 0, h = p | 0, f = u | 0, p = d | 0, {h: u, l: d} = ds(c | 0, l | 0, S | 0, C | 0), c = o | 0, l = s | 0, o = i | 0, s = a | 0, i = n | 0, a = r | 0;
			let O = fs(C, T, D);
			n = ps(O, S, w, E), r = O | 0;
		}
		({h: n, l: r} = ds(this.Ah | 0, this.Al | 0, n | 0, r | 0)), {h: i, l: a} = ds(this.Bh | 0, this.Bl | 0, i | 0, a | 0), {h: o, l: s} = ds(this.Ch | 0, this.Cl | 0, o | 0, s | 0), {h: c, l: l} = ds(this.Dh | 0, this.Dl | 0, c | 0, l | 0), {h: u, l: d} = ds(this.Eh | 0, this.El | 0, u | 0, d | 0), {h: f, l: p} = ds(this.Fh | 0, this.Fl | 0, f | 0, p | 0), {h: m, l: h} = ds(this.Gh | 0, this.Gl | 0, m | 0, h | 0), {h: g, l: _} = ds(this.Hh | 0, this.Hl | 0, g | 0, _ | 0), this.set(n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _);
	}
	roundClean() {
		Es(Cc, wc);
	}
	destroy() {
		Es(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
}, Ec = class extends Tc {
	constructor() {
		super(48), this.Ah = hc[0] | 0, this.Al = hc[1] | 0, this.Bh = hc[2] | 0, this.Bl = hc[3] | 0, this.Ch = hc[4] | 0, this.Cl = hc[5] | 0, this.Dh = hc[6] | 0, this.Dl = hc[7] | 0, this.Eh = hc[8] | 0, this.El = hc[9] | 0, this.Fh = hc[10] | 0, this.Fl = hc[11] | 0, this.Gh = hc[12] | 0, this.Gl = hc[13] | 0, this.Hh = hc[14] | 0, this.Hl = hc[15] | 0;
	}
}, Dc = Uint32Array.from([
	573645204,
	0xfc2bf72c,
	0x9f555fa3,
	0xc84c64c2,
	596883563,
	0x6f53b151,
	0x96387719,
	0x5940eabd,
	0x96283ee2,
	0xa88effe3,
	0xbe5e1e25,
	0x53863992,
	721525244,
	746961066,
	0xeb72ddc,
	0x81c52ca2
]), Oc = class extends Tc {
	constructor() {
		super(32), this.Ah = Dc[0] | 0, this.Al = Dc[1] | 0, this.Bh = Dc[2] | 0, this.Bl = Dc[3] | 0, this.Ch = Dc[4] | 0, this.Cl = Dc[5] | 0, this.Dh = Dc[6] | 0, this.Dl = Dc[7] | 0, this.Eh = Dc[8] | 0, this.El = Dc[9] | 0, this.Fh = Dc[10] | 0, this.Fl = Dc[11] | 0, this.Gh = Dc[12] | 0, this.Gl = Dc[13] | 0, this.Hh = Dc[14] | 0, this.Hl = Dc[15] | 0;
	}
}, kc = Ws(() => new yc()), Ac = Ws(() => new Tc()), jc = Ws(() => new Ec()), Mc = Ws(() => new Oc()), Nc = Uint8Array.from([
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11,
	12,
	13,
	14,
	15,
	14,
	10,
	4,
	8,
	9,
	15,
	13,
	6,
	1,
	12,
	0,
	2,
	11,
	7,
	5,
	3,
	11,
	8,
	12,
	0,
	5,
	2,
	15,
	13,
	10,
	14,
	3,
	6,
	7,
	1,
	9,
	4,
	7,
	9,
	3,
	1,
	13,
	12,
	11,
	14,
	2,
	6,
	5,
	10,
	4,
	0,
	15,
	8,
	9,
	0,
	5,
	7,
	2,
	4,
	10,
	15,
	14,
	1,
	11,
	12,
	6,
	8,
	3,
	13,
	2,
	12,
	6,
	10,
	0,
	11,
	8,
	3,
	4,
	13,
	7,
	5,
	15,
	14,
	1,
	9,
	12,
	5,
	1,
	15,
	14,
	13,
	4,
	10,
	0,
	7,
	6,
	3,
	9,
	2,
	8,
	11,
	13,
	11,
	7,
	14,
	12,
	1,
	3,
	9,
	5,
	0,
	15,
	4,
	8,
	6,
	2,
	10,
	6,
	15,
	14,
	9,
	11,
	3,
	0,
	8,
	12,
	2,
	13,
	7,
	1,
	4,
	10,
	5,
	10,
	2,
	8,
	4,
	7,
	6,
	1,
	5,
	15,
	11,
	9,
	14,
	3,
	12,
	13,
	0,
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11,
	12,
	13,
	14,
	15,
	14,
	10,
	4,
	8,
	9,
	15,
	13,
	6,
	1,
	12,
	0,
	2,
	11,
	7,
	5,
	3,
	11,
	8,
	12,
	0,
	5,
	2,
	15,
	13,
	10,
	14,
	3,
	6,
	7,
	1,
	9,
	4,
	7,
	9,
	3,
	1,
	13,
	12,
	11,
	14,
	2,
	6,
	5,
	10,
	4,
	0,
	15,
	8,
	9,
	0,
	5,
	7,
	2,
	4,
	10,
	15,
	14,
	1,
	11,
	12,
	6,
	8,
	3,
	13,
	2,
	12,
	6,
	10,
	0,
	11,
	8,
	3,
	4,
	13,
	7,
	5,
	15,
	14,
	1,
	9
]), Pc = Uint32Array.from([
	0xf3bcc908,
	0x6a09e667,
	0x84caa73b,
	0xbb67ae85,
	0xfe94f82b,
	0x3c6ef372,
	0x5f1d36f1,
	0xa54ff53a,
	0xade682d1,
	0x510e527f,
	725511199,
	0x9b05688c,
	0xfb41bd6b,
	528734635,
	327033209,
	0x5be0cd19
]), W = /* @__PURE__ */ new Uint32Array(32);
function Fc(e, t, n, r, i, a) {
	let o = i[a], s = i[a + 1], c = W[2 * e], l = W[2 * e + 1], u = W[2 * t], d = W[2 * t + 1], f = W[2 * n], p = W[2 * n + 1], m = W[2 * r], h = W[2 * r + 1], g = fs(c, u, o);
	l = ps(g, l, d, s), c = g | 0, {Dh: h, Dl: m} = {
		Dh: h ^ l,
		Dl: m ^ c
	}, {Dh: h, Dl: m} = {
		Dh: as(h, m),
		Dl: os(h)
	}, {h: p, l: f} = ds(p, f, h, m), {Bh: d, Bl: u} = {
		Bh: d ^ p,
		Bl: u ^ f
	}, {Bh: d, Bl: u} = {
		Bh: ts(d, u, 24),
		Bl: ns(d, u, 24)
	}, W[2 * e] = c, W[2 * e + 1] = l, W[2 * t] = u, W[2 * t + 1] = d, W[2 * n] = f, W[2 * n + 1] = p, W[2 * r] = m, W[2 * r + 1] = h;
}
function Ic(e, t, n, r, i, a) {
	let o = i[a], s = i[a + 1], c = W[2 * e], l = W[2 * e + 1], u = W[2 * t], d = W[2 * t + 1], f = W[2 * n], p = W[2 * n + 1], m = W[2 * r], h = W[2 * r + 1], g = fs(c, u, o);
	l = ps(g, l, d, s), c = g | 0, {Dh: h, Dl: m} = {
		Dh: h ^ l,
		Dl: m ^ c
	}, {Dh: h, Dl: m} = {
		Dh: ts(h, m, 16),
		Dl: ns(h, m, 16)
	}, {h: p, l: f} = ds(p, f, h, m), {Bh: d, Bl: u} = {
		Bh: d ^ p,
		Bl: u ^ f
	}, {Bh: d, Bl: u} = {
		Bh: rs(d, u, 63),
		Bl: is(d, u, 63)
	}, W[2 * e] = c, W[2 * e + 1] = l, W[2 * t] = u, W[2 * t + 1] = d, W[2 * n] = f, W[2 * n + 1] = p, W[2 * r] = m, W[2 * r + 1] = h;
}
function Lc(e, t = {}, n, r, i) {
	if (bs(n), e < 0 || e > n) throw Error("outputLen bigger than keyLen");
	let { key: a, salt: o, personalization: s } = t;
	if (a !== void 0 && (a.length < 1 || a.length > n)) throw Error("key length must be undefined or 1.." + n);
	if (o !== void 0 && o.length !== r) throw Error("salt must be undefined or " + r);
	if (s !== void 0 && s.length !== i) throw Error("personalization must be undefined or " + i);
}
var Rc = class extends Us {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, this.length = 0, this.pos = 0, bs(e), bs(t), this.blockLen = e, this.outputLen = t, this.buffer = new Uint8Array(e), this.buffer32 = Ts(this.buffer);
	}
	update(e) {
		Cs(this), e = Vs(e), xs(e);
		let { blockLen: t, buffer: n, buffer32: r } = this, i = e.length, a = e.byteOffset, o = e.buffer;
		for (let s = 0; s < i;) {
			this.pos === t && (Ns(r), this.compress(r, 0, !1), Ns(r), this.pos = 0);
			let c = Math.min(t - this.pos, i - s), l = a + s;
			if (c === t && !(l % 4) && s + c < i) {
				let e = new Uint32Array(o, l, Math.floor((i - s) / 4));
				Ns(e);
				for (let n = 0; s + t < i; n += r.length, s += t) this.length += t, this.compress(e, n, !1);
				Ns(e);
			} else n.set(e.subarray(s, s + c), this.pos), this.pos += c, this.length += c, s += c;
		}
		return this;
	}
	digestInto(e) {
		Cs(this), ws(e, this);
		let { pos: t, buffer32: n } = this;
		this.finished = !0, Es(this.buffer.subarray(t)), Ns(n), this.compress(n, 0, !0), Ns(n);
		let r = Ts(e);
		this.get().forEach((e, t) => r[t] = js(e));
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, outputLen: a, pos: o } = this;
		return e ||= new this.constructor({ dkLen: a }), e.set(...this.get()), e.buffer.set(t), e.destroyed = i, e.finished = r, e.length = n, e.pos = o, e.outputLen = a, e;
	}
	clone() {
		return this._cloneInto();
	}
}, zc = class extends Rc {
	constructor(e = {}) {
		let t = e.dkLen === void 0 ? 64 : e.dkLen;
		super(128, t), this.v0l = Pc[0] | 0, this.v0h = Pc[1] | 0, this.v1l = Pc[2] | 0, this.v1h = Pc[3] | 0, this.v2l = Pc[4] | 0, this.v2h = Pc[5] | 0, this.v3l = Pc[6] | 0, this.v3h = Pc[7] | 0, this.v4l = Pc[8] | 0, this.v4h = Pc[9] | 0, this.v5l = Pc[10] | 0, this.v5h = Pc[11] | 0, this.v6l = Pc[12] | 0, this.v6h = Pc[13] | 0, this.v7l = Pc[14] | 0, this.v7h = Pc[15] | 0, Lc(t, e, 64, 16, 16);
		let { key: n, personalization: r, salt: i } = e, a = 0;
		if (n !== void 0 && (n = Vs(n), a = n.length), this.v0l ^= this.outputLen | a << 8 | 16842752, i !== void 0) {
			i = Vs(i);
			let e = Ts(i);
			this.v4l ^= js(e[0]), this.v4h ^= js(e[1]), this.v5l ^= js(e[2]), this.v5h ^= js(e[3]);
		}
		if (r !== void 0) {
			r = Vs(r);
			let e = Ts(r);
			this.v6l ^= js(e[0]), this.v6h ^= js(e[1]), this.v7l ^= js(e[2]), this.v7h ^= js(e[3]);
		}
		if (n !== void 0) {
			let e = new Uint8Array(this.blockLen);
			e.set(n), this.update(e);
		}
	}
	get() {
		let { v0l: e, v0h: t, v1l: n, v1h: r, v2l: i, v2h: a, v3l: o, v3h: s, v4l: c, v4h: l, v5l: u, v5h: d, v6l: f, v6h: p, v7l: m, v7h: h } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s,
			c,
			l,
			u,
			d,
			f,
			p,
			m,
			h
		];
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.v0l = e | 0, this.v0h = t | 0, this.v1l = n | 0, this.v1h = r | 0, this.v2l = i | 0, this.v2h = a | 0, this.v3l = o | 0, this.v3h = s | 0, this.v4l = c | 0, this.v4h = l | 0, this.v5l = u | 0, this.v5h = d | 0, this.v6l = f | 0, this.v6h = p | 0, this.v7l = m | 0, this.v7h = h | 0;
	}
	compress(e, t, n) {
		this.get().forEach((e, t) => W[t] = e), W.set(Pc, 16);
		let { h: r, l: i } = Zo(BigInt(this.length));
		W[24] = Pc[8] ^ i, W[25] = Pc[9] ^ r, n && (W[28] = ~W[28], W[29] = ~W[29]);
		let a = 0, o = Nc;
		for (let n = 0; n < 12; n++) Fc(0, 4, 8, 12, e, t + 2 * o[a++]), Ic(0, 4, 8, 12, e, t + 2 * o[a++]), Fc(1, 5, 9, 13, e, t + 2 * o[a++]), Ic(1, 5, 9, 13, e, t + 2 * o[a++]), Fc(2, 6, 10, 14, e, t + 2 * o[a++]), Ic(2, 6, 10, 14, e, t + 2 * o[a++]), Fc(3, 7, 11, 15, e, t + 2 * o[a++]), Ic(3, 7, 11, 15, e, t + 2 * o[a++]), Fc(0, 5, 10, 15, e, t + 2 * o[a++]), Ic(0, 5, 10, 15, e, t + 2 * o[a++]), Fc(1, 6, 11, 12, e, t + 2 * o[a++]), Ic(1, 6, 11, 12, e, t + 2 * o[a++]), Fc(2, 7, 8, 13, e, t + 2 * o[a++]), Ic(2, 7, 8, 13, e, t + 2 * o[a++]), Fc(3, 4, 9, 14, e, t + 2 * o[a++]), Ic(3, 4, 9, 14, e, t + 2 * o[a++]);
		this.v0l ^= W[0] ^ W[16], this.v0h ^= W[1] ^ W[17], this.v1l ^= W[2] ^ W[18], this.v1h ^= W[3] ^ W[19], this.v2l ^= W[4] ^ W[20], this.v2h ^= W[5] ^ W[21], this.v3l ^= W[6] ^ W[22], this.v3h ^= W[7] ^ W[23], this.v4l ^= W[8] ^ W[24], this.v4h ^= W[9] ^ W[25], this.v5l ^= W[10] ^ W[26], this.v5h ^= W[11] ^ W[27], this.v6l ^= W[12] ^ W[28], this.v6h ^= W[13] ^ W[29], this.v7l ^= W[14] ^ W[30], this.v7h ^= W[15] ^ W[31], Es(W);
	}
	destroy() {
		this.destroyed = !0, Es(this.buffer32), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
	}
}, Bc = Gs((e) => new zc(e)), Vc = "https://rpc.walletconnect.org/v1";
function Hc(e) {
	let t = `Ethereum Signed Message:
${e.length}`, n = new TextEncoder().encode(t + e);
	return "0x" + I.from(lc(n)).toString("hex");
}
async function Uc(e, t, n, r, i, a) {
	switch (n.t) {
		case "eip191": return await Wc(e, t, n.s);
		case "eip1271": return await Gc(e, t, n.s, r, i, a);
		default: throw Error(`verifySignature failed: Attempted to verify CacaoSignature with unknown type: ${n.t}`);
	}
}
function Wc(e, t, n) {
	let r = La(n);
	return Ha({
		payload: Hc(t),
		signature: r
	}).toLowerCase() === e.toLowerCase();
}
async function Gc(e, t, n, r, i, a) {
	let o = Ja(r);
	if (!o.namespace || !o.reference) throw Error(`isValidEip1271Signature failed: chainId must be in CAIP-2 format, received: ${r}`);
	try {
		let o = n.substring(2), s = (o.length / 2).toString(16).padStart(64, "0"), c = "0x1626ba7e" + (t.startsWith("0x") ? t : Hc(t)).substring(2) + "0000000000000000000000000000000000000000000000000000000000000040" + s + o, { result: l } = await (await fetch(`${a || Vc}/?chainId=${r}&projectId=${i}`, {
			headers: { "Content-Type": "application/json" },
			method: "POST",
			body: JSON.stringify({
				id: Kc(),
				jsonrpc: "2.0",
				method: "eth_call",
				params: [{
					to: e,
					data: c
				}, "latest"]
			})
		})).json();
		return l ? l.slice(0, 10).toLowerCase() === "0x1626ba7e" : !1;
	} catch (e) {
		return console.error("isValidEip1271Signature: ", e), !1;
	}
}
function Kc() {
	return Date.now() + Math.floor(Math.random() * 1e3);
}
function qc(e) {
	let t = atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	let r = n[0];
	if (r === 0) throw Error("No signatures found");
	let i = 1 + r * 64;
	if (n.length < i) throw Error("Transaction data too short for claimed signature count");
	if (n.length < 100) throw Error("Transaction too short");
	let a = I.from(e, "base64").slice(1, 65);
	return Ve.encode(a);
}
function Jc(e) {
	let t = new Uint8Array(I.from(e, "base64")), n = Array.from("TransactionData::").map((e) => e.charCodeAt(0)), r = new Uint8Array(n.length + t.length);
	r.set(n), r.set(t, n.length);
	let i = Bc(r, { dkLen: 32 });
	return Ve.encode(i);
}
function Yc(e) {
	let t = new Uint8Array(kc(Xc(e)));
	return Ve.encode(t);
}
function Xc(e) {
	if (e instanceof Uint8Array) return e;
	if (Array.isArray(e)) return new Uint8Array(e);
	if (typeof e == "object" && e && e.data) return new Uint8Array(Object.values(e.data));
	if (typeof e == "object" && e) return new Uint8Array(Object.values(e));
	throw Error("getNearUint8ArrayFromBytes: Unexpected result type from bytes array");
}
function Zc(e) {
	let t = I.from(e, "base64"), n = Be(t).txn;
	if (!n) throw Error("Invalid signed transaction: missing 'txn' field");
	let r = xe(n), i = I.from("TX"), a = Mc(I.concat([i, I.from(r)]));
	return He.encode(a).replace(/=+$/, "");
}
function Qc(e) {
	let t = [], n = BigInt(e);
	for (; n >= BigInt(128);) t.push(Number(n & BigInt(127) | BigInt(128))), n >>= BigInt(7);
	return t.push(Number(n)), I.from(t);
}
function $c(e) {
	let t = I.from(e.signed.bodyBytes, "base64"), n = I.from(e.signed.authInfoBytes, "base64"), r = I.from(e.signature.signature, "base64"), i = [];
	i.push(I.from([10])), i.push(Qc(t.length)), i.push(t), i.push(I.from([18])), i.push(Qc(n.length)), i.push(n), i.push(I.from([26])), i.push(Qc(r.length)), i.push(r);
	let a = kc(I.concat(i));
	return I.from(a).toString("hex").toUpperCase();
}
function el(e) {
	let t = [];
	try {
		if (typeof e == "string") return t.push(e), t;
		if (typeof e != "object") return t;
		e != null && e.id && t.push(e.id);
		let n = e?.capabilities?.caip345?.transactionHashes;
		n && t.push(...n);
	} catch (e) {
		console.warn("getWalletSendCallsHashes failed: ", e);
	}
	return t;
}
var tl = Object.defineProperty, nl = Object.defineProperties, rl = Object.getOwnPropertyDescriptors, il = Object.getOwnPropertySymbols, al = Object.prototype.hasOwnProperty, ol = Object.prototype.propertyIsEnumerable, sl = (e, t, n) => t in e ? tl(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, cl = (e, t) => {
	for (var n in t ||= {}) al.call(t, n) && sl(e, n, t[n]);
	if (il) for (var n of il(t)) ol.call(t, n) && sl(e, n, t[n]);
	return e;
}, ll = (e, t) => nl(e, rl(t)), ul = "did:pkh:", dl = {
	eip155: "Ethereum",
	solana: "Solana",
	bip122: "Bitcoin"
}, fl = (e) => e ? dl[e] || e : "", pl = (e) => e?.split(":"), ml = (e) => {
	let t = e && pl(e);
	if (t) return e.includes(ul) ? t[3] : t[1];
}, hl = (e) => {
	let t = e && pl(e);
	if (t) return e.includes(ul) ? t[2] : t[0];
}, gl = (e) => {
	let t = e && pl(e);
	if (t) return t[2] + ":" + t[3];
}, _l = (e) => {
	let t = e && pl(e);
	if (t) return t.pop();
};
async function vl(e) {
	let { cacao: t, projectId: n } = e, { s: r, p: i } = t, a = yl(i, i.iss);
	return await Uc(_l(i.iss), a, r, gl(i.iss), n);
}
var yl = (e, t) => {
	let n = hl(t);
	if (!n) throw Error("Invalid issuer: " + t);
	let r = `${e.domain} wants you to sign in with your ${fl(n)} account:`, i = _l(t);
	if (!e.aud && !e.uri) throw Error("Either `aud` or `uri` is required to construct the message");
	let a = e.statement || void 0, o = `URI: ${e.aud || e.uri}`, s = `Version: ${e.version}`, c = `Chain ID: ${ml(t)}`, l = `Nonce: ${e.nonce}`, u = `Issued At: ${e.iat}`, d = e.exp ? `Expiration Time: ${e.exp}` : void 0, f = e.nbf ? `Not Before: ${e.nbf}` : void 0, p = e.requestId ? `Request ID: ${e.requestId}` : void 0, m = e.resources ? `Resources:${e.resources.map((e) => `
- ${e}`).join("")}` : void 0, h = Pl(e.resources);
	if (h) {
		let e = El(h);
		a = jl(a, e);
	}
	return [
		r,
		i,
		"",
		a,
		"",
		o,
		s,
		c,
		l,
		u,
		d,
		f,
		p,
		m
	].filter((e) => e != null).join("\n");
};
function bl(e) {
	return I.from(JSON.stringify(e)).toString("base64");
}
function xl(e) {
	return JSON.parse(I.from(e, "base64").toString("utf-8"));
}
function Sl(e) {
	if (!e) throw Error("No recap provided, value is undefined");
	if (!e.att) throw Error("No `att` property found");
	let t = Object.keys(e.att);
	if (!(t != null && t.length)) throw Error("No resources found in `att` property");
	t.forEach((t) => {
		let n = e.att[t];
		if (Array.isArray(n) || typeof n != "object") throw Error(`Resource must be an object: ${t}`);
		if (!Object.keys(n).length) throw Error(`Resource object is empty: ${t}`);
		Object.keys(n).forEach((e) => {
			let t = n[e];
			if (!Array.isArray(t)) throw Error(`Ability limits ${e} must be an array of objects, found: ${t}`);
			if (!t.length) throw Error(`Value of ${e} is empty array, must be an array with objects`);
			t.forEach((t) => {
				if (typeof t != "object") throw Error(`Ability limits (${e}) must be an array of objects, found: ${t}`);
			});
		});
	});
}
function Cl(e, t, n, r = {}) {
	return n?.sort((e, t) => e.localeCompare(t)), { att: { [e]: wl(t, n, r) } };
}
function wl(e, t, n = {}) {
	t = t?.sort((e, t) => e.localeCompare(t));
	let r = t.map((t) => ({ [`${e}/${t}`]: [n] }));
	return Object.assign({}, ...r);
}
function Tl(e) {
	return Sl(e), `urn:recap:${bl(e).replace(/=/g, "")}`;
}
function El(e) {
	let t = xl(e.replace("urn:recap:", ""));
	return Sl(t), t;
}
function Dl(e, t, n) {
	return Tl(Cl(e, t, n));
}
function Ol(e) {
	return e && e.includes("urn:recap:");
}
function kl(e, t) {
	return Tl(Al(El(e), El(t)));
}
function Al(e, t) {
	Sl(e), Sl(t);
	let n = Object.keys(e.att).concat(Object.keys(t.att)).sort((e, t) => e.localeCompare(t)), r = { att: {} };
	return n.forEach((n) => {
		Object.keys(e.att?.[n] || {}).concat(Object.keys(t.att?.[n] || {})).sort((e, t) => e.localeCompare(t)).forEach((i) => {
			r.att[n] = ll(cl({}, r.att[n]), { [i]: e.att[n]?.[i] || t.att[n]?.[i] });
		});
	}), r;
}
function jl(e = "", t) {
	Sl(t);
	let n = "I further authorize the stated URI to perform the following actions on my behalf: ";
	if (e.includes(n)) return e;
	let r = [], i = 0;
	Object.keys(t.att).forEach((e) => {
		let n = Object.keys(t.att[e]).map((e) => ({
			ability: e.split("/")[0],
			action: e.split("/")[1]
		}));
		n.sort((e, t) => e.action.localeCompare(t.action));
		let a = {};
		n.forEach((e) => {
			a[e.ability] || (a[e.ability] = []), a[e.ability].push(e.action);
		});
		let o = Object.keys(a).map((t) => (i++, `(${i}) '${t}': '${a[t].join("', '")}' for '${e}'.`));
		r.push(o.join(", ").replace(".,", "."));
	});
	let a = `${n}${r.join(" ")}`;
	return `${e ? e + " " : ""}${a}`;
}
function Ml(e) {
	let t = El(e);
	Sl(t);
	let n = t.att?.eip155;
	return n ? Object.keys(n).map((e) => e.split("/")[1]) : [];
}
function Nl(e) {
	let t = El(e);
	Sl(t);
	let n = [];
	return Object.values(t.att).forEach((e) => {
		Object.values(e).forEach((e) => {
			var t;
			(t = e?.[0]) != null && t.chains && n.push(e[0].chains);
		});
	}), [...new Set(n.flat())];
}
function Pl(e) {
	if (!e) return;
	let t = e?.[e.length - 1];
	return Ol(t) ? t : void 0;
}
function Fl(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Il(e) {
	if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
}
function Ll(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function Rl(e, ...t) {
	if (!Fl(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function zl(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function Bl(e, t) {
	Rl(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function Vl(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function Hl(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function Ul(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
var Wl = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function Gl(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function Kl(e) {
	if (typeof e == "string") e = Gl(e);
	else if (Fl(e)) e = eu(e);
	else throw Error("Uint8Array expected, got " + typeof e);
	return e;
}
function ql(e, t) {
	if (typeof t != "object" || !t) throw Error("options must be defined");
	return Object.assign(e, t);
}
function Jl(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e[r] ^ t[r];
	return n === 0;
}
var Yl = (e, t) => {
	function n(n, ...r) {
		if (Rl(n), !Wl) throw Error("Non little-endian hardware is not yet supported");
		if (e.nonceLength !== void 0) {
			let t = r[0];
			if (!t) throw Error("nonce / iv required");
			e.varSizeNonce ? Rl(t) : Rl(t, e.nonceLength);
		}
		let i = e.tagLength;
		i && r[1] !== void 0 && Rl(r[1]);
		let a = t(n, ...r), o = (e, t) => {
			if (t !== void 0) {
				if (e !== 2) throw Error("cipher output not supported");
				Rl(t);
			}
		}, s = !1;
		return {
			encrypt(e, t) {
				if (s) throw Error("cannot encrypt() twice with same key + nonce");
				return s = !0, Rl(e), o(a.encrypt.length, t), a.encrypt(e, t);
			},
			decrypt(e, t) {
				if (Rl(e), i && e.length < i) throw Error("invalid ciphertext length: smaller than tagLength=" + i);
				return o(a.decrypt.length, t), a.decrypt(e, t);
			}
		};
	}
	return Object.assign(n, e), n;
};
function Xl(e, t, n = !0) {
	if (t === void 0) return new Uint8Array(e);
	if (t.length !== e) throw Error("invalid output length, expected " + e + ", got: " + t.length);
	if (n && !$l(t)) throw Error("invalid output, must be aligned");
	return t;
}
function Zl(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function Ql(e, t, n) {
	Il(n);
	let r = /* @__PURE__ */ new Uint8Array(16), i = Ul(r);
	return Zl(i, 0, BigInt(t), n), Zl(i, 8, BigInt(e), n), r;
}
function $l(e) {
	return e.byteOffset % 4 == 0;
}
function eu(e) {
	return Uint8Array.from(e);
}
var tu = (e) => Uint8Array.from(e.split("").map((e) => e.charCodeAt(0))), nu = tu("expand 16-byte k"), ru = tu("expand 32-byte k"), iu = Vl(nu), au = Vl(ru);
function G(e, t) {
	return e << t | e >>> 32 - t;
}
function ou(e) {
	return e.byteOffset % 4 == 0;
}
var su = 64, cu = 16, lu = 2 ** 32 - 1, uu = /* @__PURE__ */ new Uint32Array();
function du(e, t, n, r, i, a, o, s) {
	let c = i.length, l = new Uint8Array(su), u = Vl(l), d = ou(i) && ou(a), f = d ? Vl(i) : uu, p = d ? Vl(a) : uu;
	for (let m = 0; m < c; o++) {
		if (e(t, n, r, u, o, s), o >= lu) throw Error("arx: counter overflow");
		let h = Math.min(su, c - m);
		if (d && h === su) {
			let e = m / 4;
			if (m % 4 != 0) throw Error("arx: invalid block position");
			for (let t = 0, n; t < cu; t++) n = e + t, p[n] = f[n] ^ u[t];
			m += su;
		} else {
			for (let e = 0, t; e < h; e++) t = m + e, a[t] = i[t] ^ l[e];
			m += h;
		}
	}
}
function fu(e, t) {
	let { allowShortKeys: n, extendNonceFn: r, counterLength: i, counterRight: a, rounds: o } = ql({
		allowShortKeys: !1,
		counterLength: 8,
		counterRight: !1,
		rounds: 20
	}, t);
	if (typeof e != "function") throw Error("core must be a function");
	return Ll(i), Ll(o), Il(a), Il(n), (t, s, c, l, u = 0) => {
		Rl(t), Rl(s), Rl(c);
		let d = c.length;
		if (l === void 0 && (l = new Uint8Array(d)), Rl(l), Ll(u), u < 0 || u >= lu) throw Error("arx: counter overflow");
		if (l.length < d) throw Error(`arx: output (${l.length}) is shorter than data (${d})`);
		let f = [], p = t.length, m, h;
		if (p === 32) f.push(m = eu(t)), h = au;
		else if (p === 16 && n) m = /* @__PURE__ */ new Uint8Array(32), m.set(t), m.set(t, 16), h = iu, f.push(m);
		else throw Error(`arx: invalid 32-byte key, got length=${p}`);
		ou(s) || f.push(s = eu(s));
		let g = Vl(m);
		if (r) {
			if (s.length !== 24) throw Error("arx: extended nonce must be 24 bytes");
			r(h, g, Vl(s.subarray(0, 16)), g), s = s.subarray(16);
		}
		let _ = 16 - i;
		if (_ !== s.length) throw Error(`arx: nonce must be ${_} or 16 bytes`);
		if (_ !== 12) {
			let e = /* @__PURE__ */ new Uint8Array(12);
			e.set(s, a ? 0 : 12 - s.length), s = e, f.push(s);
		}
		let v = Vl(s);
		return du(e, h, g, v, c, l, u, o), Hl(...f), l;
	};
}
var pu = (e, t) => e[t++] & 255 | (e[t++] & 255) << 8, mu = class {
	constructor(e) {
		this.blockLen = 16, this.outputLen = 16, this.buffer = /* @__PURE__ */ new Uint8Array(16), this.r = /* @__PURE__ */ new Uint16Array(10), this.h = /* @__PURE__ */ new Uint16Array(10), this.pad = /* @__PURE__ */ new Uint16Array(8), this.pos = 0, this.finished = !1, e = Kl(e), Rl(e, 32);
		let t = pu(e, 0), n = pu(e, 2), r = pu(e, 4), i = pu(e, 6), a = pu(e, 8), o = pu(e, 10), s = pu(e, 12), c = pu(e, 14);
		this.r[0] = t & 8191, this.r[1] = (t >>> 13 | n << 3) & 8191, this.r[2] = (n >>> 10 | r << 6) & 7939, this.r[3] = (r >>> 7 | i << 9) & 8191, this.r[4] = (i >>> 4 | a << 12) & 255, this.r[5] = a >>> 1 & 8190, this.r[6] = (a >>> 14 | o << 2) & 8191, this.r[7] = (o >>> 11 | s << 5) & 8065, this.r[8] = (s >>> 8 | c << 8) & 8191, this.r[9] = c >>> 5 & 127;
		for (let t = 0; t < 8; t++) this.pad[t] = pu(e, 16 + 2 * t);
	}
	process(e, t, n = !1) {
		let r = n ? 0 : 2048, { h: i, r: a } = this, o = a[0], s = a[1], c = a[2], l = a[3], u = a[4], d = a[5], f = a[6], p = a[7], m = a[8], h = a[9], g = pu(e, t + 0), _ = pu(e, t + 2), v = pu(e, t + 4), y = pu(e, t + 6), b = pu(e, t + 8), x = pu(e, t + 10), S = pu(e, t + 12), C = pu(e, t + 14), w = i[0] + (g & 8191), T = i[1] + ((g >>> 13 | _ << 3) & 8191), E = i[2] + ((_ >>> 10 | v << 6) & 8191), D = i[3] + ((v >>> 7 | y << 9) & 8191), O = i[4] + ((y >>> 4 | b << 12) & 8191), k = i[5] + (b >>> 1 & 8191), A = i[6] + ((b >>> 14 | x << 2) & 8191), j = i[7] + ((x >>> 11 | S << 5) & 8191), M = i[8] + ((S >>> 8 | C << 8) & 8191), N = i[9] + (C >>> 5 | r), P = 0, F = P + w * o + 5 * h * T + 5 * m * E + 5 * p * D + 5 * f * O;
		P = F >>> 13, F &= 8191, F += 5 * d * k + 5 * u * A + 5 * l * j + 5 * c * M + 5 * s * N, P += F >>> 13, F &= 8191;
		let I = P + w * s + T * o + 5 * h * E + 5 * m * D + 5 * p * O;
		P = I >>> 13, I &= 8191, I += 5 * f * k + 5 * d * A + 5 * u * j + 5 * l * M + 5 * c * N, P += I >>> 13, I &= 8191;
		let ee = P + w * c + T * s + E * o + 5 * h * D + 5 * m * O;
		P = ee >>> 13, ee &= 8191, ee += 5 * p * k + 5 * f * A + 5 * d * j + 5 * u * M + 5 * l * N, P += ee >>> 13, ee &= 8191;
		let L = P + w * l + T * c + E * s + D * o + 5 * h * O;
		P = L >>> 13, L &= 8191, L += 5 * m * k + 5 * p * A + 5 * f * j + 5 * d * M + 5 * u * N, P += L >>> 13, L &= 8191;
		let te = P + w * u + T * l + E * c + D * s + O * o;
		P = te >>> 13, te &= 8191, te += 5 * h * k + 5 * m * A + 5 * p * j + 5 * f * M + 5 * d * N, P += te >>> 13, te &= 8191;
		let ne = P + w * d + T * u + E * l + D * c + O * s;
		P = ne >>> 13, ne &= 8191, ne += k * o + 5 * h * A + 5 * m * j + 5 * p * M + 5 * f * N, P += ne >>> 13, ne &= 8191;
		let re = P + w * f + T * d + E * u + D * l + O * c;
		P = re >>> 13, re &= 8191, re += k * s + A * o + 5 * h * j + 5 * m * M + 5 * p * N, P += re >>> 13, re &= 8191;
		let ie = P + w * p + T * f + E * d + D * u + O * l;
		P = ie >>> 13, ie &= 8191, ie += k * c + A * s + j * o + 5 * h * M + 5 * m * N, P += ie >>> 13, ie &= 8191;
		let ae = P + w * m + T * p + E * f + D * d + O * u;
		P = ae >>> 13, ae &= 8191, ae += k * l + A * c + j * s + M * o + 5 * h * N, P += ae >>> 13, ae &= 8191;
		let oe = P + w * h + T * m + E * p + D * f + O * d;
		P = oe >>> 13, oe &= 8191, oe += k * u + A * l + j * c + M * s + N * o, P += oe >>> 13, oe &= 8191, P = (P << 2) + P | 0, P = P + F | 0, F = P & 8191, P >>>= 13, I += P, i[0] = F, i[1] = I, i[2] = ee, i[3] = L, i[4] = te, i[5] = ne, i[6] = re, i[7] = ie, i[8] = ae, i[9] = oe;
	}
	finalize() {
		let { h: e, pad: t } = this, n = /* @__PURE__ */ new Uint16Array(10), r = e[1] >>> 13;
		e[1] &= 8191;
		for (let t = 2; t < 10; t++) e[t] += r, r = e[t] >>> 13, e[t] &= 8191;
		e[0] += r * 5, r = e[0] >>> 13, e[0] &= 8191, e[1] += r, r = e[1] >>> 13, e[1] &= 8191, e[2] += r, n[0] = e[0] + 5, r = n[0] >>> 13, n[0] &= 8191;
		for (let t = 1; t < 10; t++) n[t] = e[t] + r, r = n[t] >>> 13, n[t] &= 8191;
		n[9] -= 8192;
		let i = (r ^ 1) - 1;
		for (let e = 0; e < 10; e++) n[e] &= i;
		i = ~i;
		for (let t = 0; t < 10; t++) e[t] = e[t] & i | n[t];
		e[0] = (e[0] | e[1] << 13) & 65535, e[1] = (e[1] >>> 3 | e[2] << 10) & 65535, e[2] = (e[2] >>> 6 | e[3] << 7) & 65535, e[3] = (e[3] >>> 9 | e[4] << 4) & 65535, e[4] = (e[4] >>> 12 | e[5] << 1 | e[6] << 14) & 65535, e[5] = (e[6] >>> 2 | e[7] << 11) & 65535, e[6] = (e[7] >>> 5 | e[8] << 8) & 65535, e[7] = (e[8] >>> 8 | e[9] << 5) & 65535;
		let a = e[0] + t[0];
		e[0] = a & 65535;
		for (let n = 1; n < 8; n++) a = (e[n] + t[n] | 0) + (a >>> 16) | 0, e[n] = a & 65535;
		Hl(n);
	}
	update(e) {
		zl(this), e = Kl(e), Rl(e);
		let { buffer: t, blockLen: n } = this, r = e.length;
		for (let i = 0; i < r;) {
			let a = Math.min(n - this.pos, r - i);
			if (a === n) for (; n <= r - i; i += n) this.process(e, i);
			else t.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === n && (this.process(t, 0, !1), this.pos = 0);
		}
		return this;
	}
	destroy() {
		Hl(this.h, this.r, this.buffer, this.pad);
	}
	digestInto(e) {
		zl(this), Bl(e, this), this.finished = !0;
		let { buffer: t, h: n } = this, { pos: r } = this;
		if (r) {
			for (t[r++] = 1; r < 16; r++) t[r] = 0;
			this.process(t, 0, !0);
		}
		this.finalize();
		let i = 0;
		for (let t = 0; t < 8; t++) e[i++] = n[t] >>> 0, e[i++] = n[t] >>> 8;
		return e;
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
};
function hu(e) {
	let t = (t, n) => e(n).update(Kl(t)).digest(), n = e(/* @__PURE__ */ new Uint8Array(32));
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
}
var gu = hu((e) => new mu(e));
function _u(e, t, n, r, i, a = 20) {
	let o = e[0], s = e[1], c = e[2], l = e[3], u = t[0], d = t[1], f = t[2], p = t[3], m = t[4], h = t[5], g = t[6], _ = t[7], v = i, y = n[0], b = n[1], x = n[2], S = o, C = s, w = c, T = l, E = u, D = d, O = f, k = p, A = m, j = h, M = g, N = _, P = v, F = y, I = b, ee = x;
	for (let e = 0; e < a; e += 2) S = S + E | 0, P = G(P ^ S, 16), A = A + P | 0, E = G(E ^ A, 12), S = S + E | 0, P = G(P ^ S, 8), A = A + P | 0, E = G(E ^ A, 7), C = C + D | 0, F = G(F ^ C, 16), j = j + F | 0, D = G(D ^ j, 12), C = C + D | 0, F = G(F ^ C, 8), j = j + F | 0, D = G(D ^ j, 7), w = w + O | 0, I = G(I ^ w, 16), M = M + I | 0, O = G(O ^ M, 12), w = w + O | 0, I = G(I ^ w, 8), M = M + I | 0, O = G(O ^ M, 7), T = T + k | 0, ee = G(ee ^ T, 16), N = N + ee | 0, k = G(k ^ N, 12), T = T + k | 0, ee = G(ee ^ T, 8), N = N + ee | 0, k = G(k ^ N, 7), S = S + D | 0, ee = G(ee ^ S, 16), M = M + ee | 0, D = G(D ^ M, 12), S = S + D | 0, ee = G(ee ^ S, 8), M = M + ee | 0, D = G(D ^ M, 7), C = C + O | 0, P = G(P ^ C, 16), N = N + P | 0, O = G(O ^ N, 12), C = C + O | 0, P = G(P ^ C, 8), N = N + P | 0, O = G(O ^ N, 7), w = w + k | 0, F = G(F ^ w, 16), A = A + F | 0, k = G(k ^ A, 12), w = w + k | 0, F = G(F ^ w, 8), A = A + F | 0, k = G(k ^ A, 7), T = T + E | 0, I = G(I ^ T, 16), j = j + I | 0, E = G(E ^ j, 12), T = T + E | 0, I = G(I ^ T, 8), j = j + I | 0, E = G(E ^ j, 7);
	let L = 0;
	r[L++] = o + S | 0, r[L++] = s + C | 0, r[L++] = c + w | 0, r[L++] = l + T | 0, r[L++] = u + E | 0, r[L++] = d + D | 0, r[L++] = f + O | 0, r[L++] = p + k | 0, r[L++] = m + A | 0, r[L++] = h + j | 0, r[L++] = g + M | 0, r[L++] = _ + N | 0, r[L++] = v + P | 0, r[L++] = y + F | 0, r[L++] = b + I | 0, r[L++] = x + ee | 0;
}
var vu = fu(_u, {
	counterRight: !1,
	counterLength: 4,
	allowShortKeys: !1
}), yu = /* @__PURE__ */ new Uint8Array(16), bu = (e, t) => {
	e.update(t);
	let n = t.length % 16;
	n && e.update(yu.subarray(n));
}, xu = /* @__PURE__ */ new Uint8Array(32);
function Su(e, t, n, r, i) {
	let a = e(t, n, xu), o = gu.create(a);
	i && bu(o, i), bu(o, r);
	let s = Ql(r.length, i ? i.length : 0, !0);
	o.update(s);
	let c = o.digest();
	return Hl(a, s), c;
}
var Cu = Yl({
	blockSize: 64,
	nonceLength: 12,
	tagLength: 16
}, ((e) => (t, n, r) => ({
	encrypt(i, a) {
		let o = i.length;
		a = Xl(o + 16, a, !1), a.set(i);
		let s = a.subarray(0, -16);
		e(t, n, s, s, 1);
		let c = Su(e, t, n, s, r);
		return a.set(c, o), Hl(c), a;
	},
	decrypt(i, a) {
		a = Xl(i.length - 16, a, !1);
		let o = i.subarray(0, -16), s = i.subarray(-16), c = Su(e, t, n, o, r);
		if (!Jl(s, c)) throw Error("invalid tag");
		return a.set(i.subarray(0, -16)), e(t, n, a, a, 1), Hl(c), a;
	}
}))(vu)), wu = class extends Us {
	constructor(e, t) {
		super(), this.finished = !1, this.destroyed = !1, Ss(e);
		let n = Vs(t);
		if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
		this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
		let r = this.blockLen, i = new Uint8Array(r);
		i.set(n.length > r ? e.create().update(n).digest() : n);
		for (let e = 0; e < i.length; e++) i[e] ^= 54;
		this.iHash.update(i), this.oHash = e.create();
		for (let e = 0; e < i.length; e++) i[e] ^= 106;
		this.oHash.update(i), Es(i);
	}
	update(e) {
		return Cs(this), this.iHash.update(e), this;
	}
	digestInto(e) {
		Cs(this), xs(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
	}
	digest() {
		let e = new Uint8Array(this.oHash.outputLen);
		return this.digestInto(e), e;
	}
	_cloneInto(e) {
		e ||= Object.create(Object.getPrototypeOf(this), {});
		let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
		return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
	}
	clone() {
		return this._cloneInto();
	}
	destroy() {
		this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
	}
}, Tu = (e, t, n) => new wu(e, t).update(n).digest();
Tu.create = (e, t) => new wu(e, t);
function Eu(e, t, n) {
	return Ss(e), n === void 0 && (n = new Uint8Array(e.outputLen)), Tu(e, Vs(n), Vs(t));
}
var Du = Uint8Array.from([0]), Ou = Uint8Array.of();
function ku(e, t, n, r = 32) {
	Ss(e), bs(r);
	let i = e.outputLen;
	if (r > 255 * i) throw Error("Length should be <= 255*HashLen");
	let a = Math.ceil(r / i);
	n === void 0 && (n = Ou);
	let o = new Uint8Array(a * i), s = Tu.create(e, t), c = s._cloneInto(), l = new Uint8Array(s.outputLen);
	for (let e = 0; e < a; e++) Du[0] = e + 1, c.update(e === 0 ? Ou : l).update(n).update(Du).digestInto(l), o.set(l, i * e), s._cloneInto(c);
	return s.destroy(), c.destroy(), Es(l, Du), o.slice(0, r);
}
var Au = (e, t, n, r, i) => ku(e, Eu(e, t, n), r, i), ju = kc, Mu = BigInt(0), Nu = BigInt(1);
function Pu(e, t = "") {
	if (typeof e != "boolean") {
		let n = t && `"${t}"`;
		throw Error(n + "expected boolean, got type=" + typeof e);
	}
	return e;
}
function Fu(e, t, n = "") {
	let r = ys(e), i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`;
		throw Error(o + "expected Uint8Array" + s + ", got " + c);
	}
	return e;
}
function Iu(e) {
	let t = e.toString(16);
	return t.length & 1 ? "0" + t : t;
}
function Lu(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? Mu : BigInt("0x" + e);
}
function Ru(e) {
	return Lu(Is(e));
}
function zu(e) {
	return xs(e), Lu(Is(Uint8Array.from(e).reverse()));
}
function Bu(e, t) {
	return zs(e.toString(16).padStart(t * 2, "0"));
}
function Vu(e, t) {
	return Bu(e, t).reverse();
}
function Hu(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = zs(t);
	} catch (t) {
		throw Error(e + " must be hex string or Uint8Array, cause: " + t);
	}
	else if (ys(t)) r = Uint8Array.from(t);
	else throw Error(e + " must be hex string or Uint8Array");
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(e + " of length " + n + " expected, got " + i);
	return r;
}
var Uu = (e) => typeof e == "bigint" && Mu <= e;
function Wu(e, t, n) {
	return Uu(e) && Uu(t) && Uu(n) && t <= e && e < n;
}
function Gu(e, t, n, r) {
	if (!Wu(t, n, r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Ku(e) {
	let t = 0;
	for (; e > Mu; e >>= Nu, t += 1);
	return t;
}
var qu = (e) => (Nu << BigInt(e)) - Nu;
function Ju(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = (e) => new Uint8Array(e), i = (e) => Uint8Array.of(e), a = r(e), o = r(e), s = 0, c = () => {
		a.fill(1), o.fill(0), s = 0;
	}, l = (...e) => n(o, a, ...e), u = (e = r(0)) => {
		o = l(i(0), e), a = l(), e.length !== 0 && (o = l(i(1), e), a = l());
	}, d = () => {
		if (s++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			a = l();
			let t = a.slice();
			n.push(t), e += a.length;
		}
		return Hs(...n);
	};
	return (e, t) => {
		c(), u(e);
		let n;
		for (; !(n = t(d()));) u();
		return c(), n;
	};
}
function Yu(e, t, n = {}) {
	if (!e || typeof e != "object") throw Error("expected valid options object");
	function r(t, n, r) {
		let i = e[t];
		if (r && i === void 0) return;
		let a = typeof i;
		if (a !== n || i === null) throw Error(`param "${t}" is invalid: expected ${n}, got ${a}`);
	}
	Object.entries(t).forEach(([e, t]) => r(e, t, !1)), Object.entries(n).forEach(([e, t]) => r(e, t, !0));
}
function Xu(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
var Zu = BigInt(0), Qu = BigInt(1), $u = BigInt(2), ed = BigInt(3), td = BigInt(4), nd = BigInt(5), rd = BigInt(7), id = BigInt(8), ad = BigInt(9), od = BigInt(16);
function sd(e, t) {
	let n = e % t;
	return n >= Zu ? n : t + n;
}
function cd(e, t, n) {
	let r = e;
	for (; t-- > Zu;) r *= r, r %= n;
	return r;
}
function ld(e, t) {
	if (e === Zu) throw Error("invert: expected non-zero number");
	if (t <= Zu) throw Error("invert: expected positive modulus, got " + t);
	let n = sd(e, t), r = t, i = Zu, a = Qu;
	for (; n !== Zu;) {
		let e = r / n, t = r % n, o = i - a * e;
		r = n, n = t, i = a, a = o;
	}
	if (r !== Qu) throw Error("invert: does not exist");
	return sd(i, t);
}
function ud(e, t, n) {
	if (!e.eql(e.sqr(t), n)) throw Error("Cannot find square root");
}
function dd(e, t) {
	let n = (e.ORDER + Qu) / td, r = e.pow(t, n);
	return ud(e, r, t), r;
}
function fd(e, t) {
	let n = (e.ORDER - nd) / id, r = e.mul(t, $u), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, $u), i), s = e.mul(a, e.sub(o, e.ONE));
	return ud(e, s, t), s;
}
function pd(e) {
	let t = Sd(e), n = md(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + rd) / od;
	return (e, t) => {
		let n = e.pow(t, o), s = e.mul(n, r), c = e.mul(n, i), l = e.mul(n, a), u = e.eql(e.sqr(s), t), d = e.eql(e.sqr(c), t);
		n = e.cmov(n, s, u), s = e.cmov(l, c, d);
		let f = e.eql(e.sqr(s), t), p = e.cmov(n, s, f);
		return ud(e, p, t), p;
	};
}
function md(e) {
	if (e < ed) throw Error("sqrt is not defined for small field");
	let t = e - Qu, n = 0;
	for (; t % $u === Zu;) t /= $u, n++;
	let r = $u, i = Sd(e);
	for (; bd(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return dd;
	let a = i.pow(r, t), o = (t + Qu) / $u;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (bd(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = Qu << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function hd(e) {
	return e % td === ed ? dd : e % id === nd ? fd : e % od === ad ? pd(e) : md(e);
}
var gd = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function _d(e) {
	return Yu(e, gd.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "number",
		BITS: "number"
	})), e;
}
function vd(e, t, n) {
	if (n < Zu) throw Error("invalid exponent, negatives unsupported");
	if (n === Zu) return e.ONE;
	if (n === Qu) return t;
	let r = e.ONE, i = t;
	for (; n > Zu;) n & Qu && (r = e.mul(r, i)), i = e.sqr(i), n >>= Qu;
	return r;
}
function yd(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function bd(e, t) {
	let n = (e.ORDER - Qu) / $u, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function xd(e, t) {
	t !== void 0 && bs(t);
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function Sd(e, t, n = !1, r = {}) {
	if (e <= Zu) throw Error("invalid field: expected ORDER > 0, got " + e);
	let i, a, o = !1, s;
	if (typeof t == "object" && t) {
		if (r.sqrt || n) throw Error("cannot specify opts in two arguments");
		let e = t;
		e.BITS && (i = e.BITS), e.sqrt && (a = e.sqrt), typeof e.isLE == "boolean" && (n = e.isLE), typeof e.modFromBytes == "boolean" && (o = e.modFromBytes), s = e.allowedLengths;
	} else typeof t == "number" && (i = t), r.sqrt && (a = r.sqrt);
	let { nBitLength: c, nByteLength: l } = xd(e, i);
	if (l > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
	let u, d = Object.freeze({
		ORDER: e,
		isLE: n,
		BITS: c,
		BYTES: l,
		MASK: qu(c),
		ZERO: Zu,
		ONE: Qu,
		allowedLengths: s,
		create: (t) => sd(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error("invalid field element: expected bigint, got " + typeof t);
			return Zu <= t && t < e;
		},
		is0: (e) => e === Zu,
		isValidNot0: (e) => !d.is0(e) && d.isValid(e),
		isOdd: (e) => (e & Qu) === Qu,
		neg: (t) => sd(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => sd(t * t, e),
		add: (t, n) => sd(t + n, e),
		sub: (t, n) => sd(t - n, e),
		mul: (t, n) => sd(t * n, e),
		pow: (e, t) => vd(d, e, t),
		div: (t, n) => sd(t * ld(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => ld(t, e),
		sqrt: a || ((t) => (u ||= hd(e), u(d, t))),
		toBytes: (e) => n ? Vu(e, l) : Bu(e, l),
		fromBytes: (t, r = !0) => {
			if (s) {
				if (!s.includes(t.length) || t.length > l) throw Error("Field.fromBytes: expected " + s + " bytes, got " + t.length);
				let e = new Uint8Array(l);
				e.set(t, n ? 0 : e.length - t.length), t = e;
			}
			if (t.length !== l) throw Error("Field.fromBytes: expected " + l + " bytes, got " + t.length);
			let i = n ? zu(t) : Ru(t);
			if (o && (i = sd(i, e)), !r && !d.isValid(i)) throw Error("invalid field element: outside of range 0..ORDER");
			return i;
		},
		invertBatch: (e) => yd(d, e),
		cmov: (e, t, n) => n ? t : e
	});
	return Object.freeze(d);
}
function Cd(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function wd(e) {
	let t = Cd(e);
	return t + Math.ceil(t / 2);
}
function Td(e, t, n = !1) {
	let r = e.length, i = Cd(t), a = wd(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = sd(n ? zu(e) : Ru(e), t - Qu) + Qu;
	return n ? Vu(o, i) : Bu(o, i);
}
var Ed = BigInt(0), Dd = BigInt(1);
function Od(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function kd(e, t) {
	let n = yd(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function Ad(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function jd(e, t) {
	Ad(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: qu(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function Md(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += Dd);
	let l = t * r, u = l + Math.abs(s) - 1, d = s === 0, f = s < 0, p = t % 2 != 0;
	return {
		nextN: c,
		offset: u,
		isZero: d,
		isNeg: f,
		isNegF: p,
		offsetF: l
	};
}
function Nd(e, t) {
	if (!Array.isArray(e)) throw Error("array expected");
	e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
function Pd(e, t) {
	if (!Array.isArray(e)) throw Error("array of scalars expected");
	e.forEach((e, n) => {
		if (!t.isValid(e)) throw Error("invalid scalar at index " + n);
	});
}
var Fd = /* @__PURE__ */ new WeakMap(), Id = /* @__PURE__ */ new WeakMap();
function Ld(e) {
	return Id.get(e) || 1;
}
function Rd(e) {
	if (e !== Ed) throw Error("invalid wNAF");
}
var zd = class {
	constructor(e, t) {
		this.BASE = e.BASE, this.ZERO = e.ZERO, this.Fn = e.Fn, this.bits = t;
	}
	_unsafeLadder(e, t, n = this.ZERO) {
		let r = e;
		for (; t > Ed;) t & Dd && (n = n.add(r)), r = r.double(), t >>= Dd;
		return n;
	}
	precomputeWindow(e, t) {
		let { windows: n, windowSize: r } = jd(t, this.bits), i = [], a = e, o = a;
		for (let e = 0; e < n; e++) {
			o = a, i.push(o);
			for (let e = 1; e < r; e++) o = o.add(a), i.push(o);
			a = o.double();
		}
		return i;
	}
	wNAF(e, t, n) {
		if (!this.Fn.isValid(n)) throw Error("invalid scalar");
		let r = this.ZERO, i = this.BASE, a = jd(e, this.bits);
		for (let e = 0; e < a.windows; e++) {
			let { nextN: o, offset: s, isZero: c, isNeg: l, isNegF: u, offsetF: d } = Md(n, e, a);
			n = o, c ? i = i.add(Od(u, t[d])) : r = r.add(Od(l, t[s]));
		}
		return Rd(n), {
			p: r,
			f: i
		};
	}
	wNAFUnsafe(e, t, n, r = this.ZERO) {
		let i = jd(e, this.bits);
		for (let e = 0; e < i.windows && n !== Ed; e++) {
			let { nextN: a, offset: o, isZero: s, isNeg: c } = Md(n, e, i);
			if (n = a, !s) {
				let e = t[o];
				r = r.add(c ? e.negate() : e);
			}
		}
		return Rd(n), r;
	}
	getPrecomputes(e, t, n) {
		let r = Fd.get(t);
		return r || (r = this.precomputeWindow(t, e), e !== 1 && (typeof n == "function" && (r = n(r)), Fd.set(t, r))), r;
	}
	cached(e, t, n) {
		let r = Ld(e);
		return this.wNAF(r, this.getPrecomputes(r, e, n), t);
	}
	unsafe(e, t, n, r) {
		let i = Ld(e);
		return i === 1 ? this._unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
	}
	createCache(e, t) {
		Ad(t, this.bits), Id.set(e, t), Fd.delete(e);
	}
	hasCache(e) {
		return Ld(e) !== 1;
	}
};
function Bd(e, t, n, r) {
	let i = t, a = e.ZERO, o = e.ZERO;
	for (; n > Ed || r > Ed;) n & Dd && (a = a.add(i)), r & Dd && (o = o.add(i)), i = i.double(), n >>= Dd, r >>= Dd;
	return {
		p1: a,
		p2: o
	};
}
function Vd(e, t, n, r) {
	Nd(n, e), Pd(r, t);
	let i = n.length, a = r.length;
	if (i !== a) throw Error("arrays of points and scalars must have equal length");
	let o = e.ZERO, s = Ku(BigInt(i)), c = 1;
	s > 12 ? c = s - 3 : s > 4 ? c = s - 2 : s > 0 && (c = 2);
	let l = qu(c), u = Array(Number(l) + 1).fill(o), d = Math.floor((t.BITS - 1) / c) * c, f = o;
	for (let e = d; e >= 0; e -= c) {
		u.fill(o);
		for (let t = 0; t < a; t++) {
			let i = r[t], a = Number(i >> BigInt(e) & l);
			u[a] = u[a].add(n[t]);
		}
		let t = o;
		for (let e = u.length - 1, n = o; e > 0; e--) n = n.add(u[e]), t = t.add(n);
		if (f = f.add(t), e !== 0) for (let e = 0; e < c; e++) f = f.double();
	}
	return f;
}
function Hd(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return _d(t), t;
	}
	return Sd(e, { isLE: n });
}
function Ud(e, t, n = {}, r) {
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(typeof n == "bigint" && n > Ed)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = Hd(t.p, n.Fp, r), a = Hd(t.n, n.Fn, r), o = [
		"Gx",
		"Gy",
		"a",
		e === "weierstrass" ? "b" : "d"
	];
	for (let e of o) if (!i.isValid(t[e])) throw Error(`CURVE.${e} must be valid field element of CURVE.Fp`);
	return t = Object.freeze(Object.assign({}, t)), {
		CURVE: t,
		Fp: i,
		Fn: a
	};
}
Bs("HashToScalar-");
var Wd = BigInt(0), Gd = BigInt(1), Kd = BigInt(2);
function qd(e) {
	return Yu(e, {
		adjustScalarBytes: "function",
		powPminus2: "function"
	}), Object.freeze({ ...e });
}
function Jd(e) {
	let { P: t, type: n, adjustScalarBytes: r, powPminus2: i, randomBytes: a } = qd(e), o = n === "x25519";
	if (!o && n !== "x448") throw Error("invalid type");
	let s = a || Ks, c = o ? 255 : 448, l = o ? 32 : 56, u = BigInt(o ? 9 : 5), d = BigInt(o ? 121665 : 39081), f = o ? Kd ** BigInt(254) : Kd ** BigInt(447), p = f + (o ? BigInt(8) * Kd ** BigInt(251) - Gd : BigInt(4) * Kd ** BigInt(445) - Gd) + Gd, m = (e) => sd(e, t), h = g(u);
	function g(e) {
		return Vu(m(e), l);
	}
	function _(e) {
		let t = Hu("u coordinate", e, l);
		return o && (t[31] &= 127), m(zu(t));
	}
	function v(e) {
		return zu(r(Hu("scalar", e, l)));
	}
	function y(e, t) {
		let n = S(_(t), v(e));
		if (n === Wd) throw Error("invalid private or public key received");
		return g(n);
	}
	function b(e) {
		return y(e, h);
	}
	function x(e, t, n) {
		let r = m(e * (t - n));
		return t = m(t - r), n = m(n + r), {
			x_2: t,
			x_3: n
		};
	}
	function S(e, n) {
		Gu("u", e, Wd, t), Gu("scalar", n, f, p);
		let r = n, a = e, o = Gd, s = Wd, l = e, u = Gd, h = Wd;
		for (let e = BigInt(c - 1); e >= Wd; e--) {
			let t = r >> e & Gd;
			h ^= t, {x_2: o, x_3: l} = x(h, o, l), {x_2: s, x_3: u} = x(h, s, u), h = t;
			let n = o + s, i = m(n * n), c = o - s, f = m(c * c), p = i - f, g = l + u, _ = l - u, v = m(_ * n), y = m(g * c), b = v + y, S = v - y;
			l = m(b * b), u = m(a * m(S * S)), o = m(i * f), s = m(p * (i + m(d * p)));
		}
		({x_2: o, x_3: l} = x(h, o, l)), {x_2: s, x_3: u} = x(h, s, u);
		let g = i(s);
		return m(o * g);
	}
	let C = {
		secretKey: l,
		publicKey: l,
		seed: l
	}, w = (e = s(l)) => (xs(e, C.seed), e);
	function T(e) {
		let t = w(e);
		return {
			secretKey: t,
			publicKey: b(t)
		};
	}
	return {
		keygen: T,
		getSharedSecret: (e, t) => y(e, t),
		getPublicKey: (e) => b(e),
		scalarMult: y,
		scalarMultBase: b,
		utils: {
			randomSecretKey: w,
			randomPrivateKey: w
		},
		GuBytes: h.slice(),
		lengths: C
	};
}
var Yd = BigInt(1), Xd = BigInt(2), Zd = BigInt(3), Qd = BigInt(5), $d = BigInt(8), ef = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"), tf = {
	p: ef,
	n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
	h: $d,
	a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
	d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
	Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
	Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
};
function nf(e) {
	let t = BigInt(10), n = BigInt(20), r = BigInt(40), i = BigInt(80), a = ef, o = e * e % a * e % a, s = cd(cd(o, Xd, a) * o % a, Yd, a) * e % a, c = cd(s, Qd, a) * s % a, l = cd(c, t, a) * c % a, u = cd(l, n, a) * l % a, d = cd(u, r, a) * u % a;
	return {
		pow_p_5_8: cd(cd(cd(cd(d, i, a) * d % a, i, a) * d % a, t, a) * c % a, Xd, a) * e % a,
		b2: o
	};
}
function rf(e) {
	return e[0] &= 248, e[31] &= 127, e[31] |= 64, e;
}
var af = Sd(tf.p, { isLE: !0 }), of = (() => {
	let e = af.ORDER;
	return Jd({
		P: e,
		type: "x25519",
		powPminus2: (t) => {
			let { pow_p_5_8: n, b2: r } = nf(t);
			return sd(cd(n, Zd, e) * r, e);
		},
		adjustScalarBytes: rf
	});
})(), sf = (e, t) => (e + (e >= 0 ? t : -t) / mf) / t;
function cf(e, t, n) {
	let [[r, i], [a, o]] = t, s = sf(o * e, n), c = sf(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < ff, f = u < ff;
	d && (l = -l), f && (u = -u);
	let p = qu(Math.ceil(Ku(n) / 2)) + pf;
	if (l < ff || l >= p || u < ff || u >= p) throw Error("splitScalar (endomorphism): failed, k=" + e);
	return {
		k1neg: d,
		k1: l,
		k2neg: f,
		k2: u
	};
}
function lf(e) {
	if (![
		"compact",
		"recovered",
		"der"
	].includes(e)) throw Error("Signature format must be \"compact\", \"recovered\", or \"der\"");
	return e;
}
function uf(e, t) {
	let n = {};
	for (let r of Object.keys(t)) n[r] = e[r] === void 0 ? t[r] : e[r];
	return Pu(n.lowS, "lowS"), Pu(n.prehash, "prehash"), n.format !== void 0 && lf(n.format), n;
}
var df = {
	Err: class extends Error {
		constructor(e = "") {
			super(e);
		}
	},
	_tlv: {
		encode: (e, t) => {
			let { Err: n } = df;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length & 1) throw new n("tlv.encode: unpadded data");
			let r = t.length / 2, i = Iu(r);
			if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
			let a = r > 127 ? Iu(i.length / 2 | 128) : "";
			return Iu(e) + a + i + t;
		},
		decode(e, t) {
			let { Err: n } = df, r = 0;
			if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
			if (t.length < 2 || t[r++] !== e) throw new n("tlv.decode: wrong tlv");
			let i = t[r++], a = !!(i & 128), o = 0;
			if (!a) o = i;
			else {
				let e = i & 127;
				if (!e) throw new n("tlv.decode(long): indefinite length not supported");
				if (e > 4) throw new n("tlv.decode(long): byte length is too big");
				let a = t.subarray(r, r + e);
				if (a.length !== e) throw new n("tlv.decode: length bytes not complete");
				if (a[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
				for (let e of a) o = o << 8 | e;
				if (r += e, o < 128) throw new n("tlv.decode(long): not minimal encoding");
			}
			let s = t.subarray(r, r + o);
			if (s.length !== o) throw new n("tlv.decode: wrong value length");
			return {
				v: s,
				l: t.subarray(r + o)
			};
		}
	},
	_int: {
		encode(e) {
			let { Err: t } = df;
			if (e < ff) throw new t("integer: negative integers are not allowed");
			let n = Iu(e);
			if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
			return n;
		},
		decode(e) {
			let { Err: t } = df;
			if (e[0] & 128) throw new t("invalid signature integer: negative");
			if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
			return Ru(e);
		}
	},
	toSig(e) {
		let { Err: t, _int: n, _tlv: r } = df, i = Hu("signature", e), { v: a, l: o } = r.decode(48, i);
		if (o.length) throw new t("invalid signature: left bytes after parsing");
		let { v: s, l: c } = r.decode(2, a), { v: l, l: u } = r.decode(2, c);
		if (u.length) throw new t("invalid signature: left bytes after parsing");
		return {
			r: n.decode(s),
			s: n.decode(l)
		};
	},
	hexFromSig(e) {
		let { _tlv: t, _int: n } = df, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
		return t.encode(48, r);
	}
}, ff = BigInt(0), pf = BigInt(1), mf = BigInt(2), hf = BigInt(3), gf = BigInt(4);
function _f(e, t) {
	let { BYTES: n } = e, r;
	if (typeof t == "bigint") r = t;
	else {
		let i = Hu("private key", t);
		try {
			r = e.fromBytes(i);
		} catch {
			throw Error(`invalid private key: expected ui8a of size ${n}, got ${typeof t}`);
		}
	}
	if (!e.isValidNot0(r)) throw Error("invalid private key: out of range [1..N-1]");
	return r;
}
function vf(e, t = {}) {
	let n = Ud("weierstrass", e, t), { Fp: r, Fn: i } = n, a = n.CURVE, { h: o, n: s } = a;
	Yu(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		wrapPrivateKey: "boolean"
	});
	let { endo: c } = t;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let l = bf(r, i);
	function u() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	function d(e, t, n) {
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return Pu(n, "isCompressed"), n ? (u(), Hs(yf(!r.isOdd(a)), o)) : Hs(Uint8Array.of(4), o, r.toBytes(a));
	}
	function f(e) {
		Fu(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = l, i = e.length, a = e[0], o = e.subarray(1);
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw Error("bad point: is not on curve, wrong x");
			let t = h(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw Error("bad point: is not on curve, sqrt error" + t);
			}
			u();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!g(t, n)) throw Error("bad point: is not on curve");
			return {
				x: t,
				y: n
			};
		}
		throw Error(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	}
	let p = t.toBytes || d, m = t.fromBytes || f;
	function h(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function g(e, t) {
		let n = r.sqr(t), i = h(e);
		return r.eql(n, i);
	}
	if (!g(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let _ = r.mul(r.pow(a.a, hf), gf), v = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(_, v))) throw Error("bad curve params: a or b");
	function y(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return t;
	}
	function b(e) {
		if (!(e instanceof T)) throw Error("ProjectivePoint expected");
	}
	function x(e) {
		if (!c || !c.basises) throw Error("no endo");
		return cf(e, c.basises, i.ORDER);
	}
	let S = Xu((e, t) => {
		let { X: n, Y: i, Z: a } = e;
		if (r.eql(a, r.ONE)) return {
			x: n,
			y: i
		};
		let o = e.is0();
		t ??= o ? r.ONE : r.inv(a);
		let s = r.mul(n, t), c = r.mul(i, t), l = r.mul(a, t);
		if (o) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (!r.eql(l, r.ONE)) throw Error("invZ was invalid");
		return {
			x: s,
			y: c
		};
	}), C = Xu((e) => {
		if (e.is0()) {
			if (t.allowInfinityPoint && !r.is0(e.Y)) return;
			throw Error("bad point: ZERO");
		}
		let { x: n, y: i } = e.toAffine();
		if (!r.isValid(n) || !r.isValid(i)) throw Error("bad point: x or y not field elements");
		if (!g(n, i)) throw Error("bad point: equation left != right");
		if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		return !0;
	});
	function w(e, t, n, i, a) {
		return n = new T(r.mul(n.X, e), n.Y, n.Z), t = Od(i, t), n = Od(a, n), t.add(n);
	}
	class T {
		constructor(e, t, n) {
			this.X = y("x", e), this.Y = y("y", t, !0), this.Z = y("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof T) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? T.ZERO : new T(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = T.fromAffine(m(Fu(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return T.fromBytes(Hu("pointHex", e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 8, t = !0) {
			return D.createCache(this, e), t || this.multiply(hf), this;
		}
		assertValidity() {
			C(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			b(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new T(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { a: e, b: t } = a, n = r.mul(t, hf), { X: i, Y: o, Z: s } = this, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(i, i), f = r.mul(o, o), p = r.mul(s, s), m = r.mul(i, o);
			return m = r.add(m, m), u = r.mul(i, s), u = r.add(u, u), c = r.mul(e, u), l = r.mul(n, p), l = r.add(c, l), c = r.sub(f, l), l = r.add(f, l), l = r.mul(c, l), c = r.mul(m, c), u = r.mul(n, u), p = r.mul(e, p), m = r.sub(d, p), m = r.mul(e, m), m = r.add(m, u), u = r.add(d, d), d = r.add(u, d), d = r.add(d, p), d = r.mul(d, m), l = r.add(l, d), p = r.mul(o, s), p = r.add(p, p), d = r.mul(p, m), c = r.sub(c, d), u = r.mul(p, f), u = r.add(u, u), u = r.add(u, u), new T(c, l, u);
		}
		add(e) {
			b(e);
			let { X: t, Y: n, Z: i } = this, { X: o, Y: s, Z: c } = e, l = r.ZERO, u = r.ZERO, d = r.ZERO, f = a.a, p = r.mul(a.b, hf), m = r.mul(t, o), h = r.mul(n, s), g = r.mul(i, c), _ = r.add(t, n), v = r.add(o, s);
			_ = r.mul(_, v), v = r.add(m, h), _ = r.sub(_, v), v = r.add(t, i);
			let y = r.add(o, c);
			return v = r.mul(v, y), y = r.add(m, g), v = r.sub(v, y), y = r.add(n, i), l = r.add(s, c), y = r.mul(y, l), l = r.add(h, g), y = r.sub(y, l), d = r.mul(f, v), l = r.mul(p, g), d = r.add(l, d), l = r.sub(h, d), d = r.add(h, d), u = r.mul(l, d), h = r.add(m, m), h = r.add(h, m), g = r.mul(f, g), v = r.mul(p, v), h = r.add(h, g), g = r.sub(m, g), g = r.mul(f, g), v = r.add(v, g), m = r.mul(h, v), u = r.add(u, m), m = r.mul(y, v), l = r.mul(_, l), l = r.sub(l, m), m = r.mul(_, h), d = r.mul(y, d), d = r.add(d, m), new T(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(T.ZERO);
		}
		multiply(e) {
			let { endo: n } = t;
			if (!i.isValidNot0(e)) throw Error("invalid scalar: out of range");
			let r, a, o = (e) => D.cached(this, e, (e) => kd(T, e));
			if (n) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = x(e), { p: l, f: u } = o(i), { p: d, f } = o(c);
				a = u.add(f), r = w(n.beta, l, d, t, s);
			} else {
				let { p: t, f: n } = o(e);
				r = t, a = n;
			}
			return kd(T, [r, a])[0];
		}
		multiplyUnsafe(e) {
			let { endo: n } = t, r = this;
			if (!i.isValid(e)) throw Error("invalid scalar: out of range");
			if (e === ff || r.is0()) return T.ZERO;
			if (e === pf) return r;
			if (D.hasCache(this)) return this.multiply(e);
			if (n) {
				let { k1neg: t, k1: i, k2neg: a, k2: o } = x(e), { p1: s, p2: c } = Bd(T, r, i, o);
				return w(n.beta, s, c, t, a);
			}
			return D.unsafe(r, e);
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = this.multiplyUnsafe(t).add(e.multiplyUnsafe(n));
			return r.is0() ? void 0 : r;
		}
		toAffine(e) {
			return S(this, e);
		}
		isTorsionFree() {
			let { isTorsionFree: e } = t;
			return o === pf ? !0 : e ? e(T, this) : D.unsafe(this, s).is0();
		}
		clearCofactor() {
			let { clearCofactor: e } = t;
			return o === pf ? this : e ? e(T, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return this.multiplyUnsafe(o).is0();
		}
		toBytes(e = !0) {
			return Pu(e, "isCompressed"), this.assertValidity(), p(T, this, e);
		}
		toHex(e = !0) {
			return Is(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
		get px() {
			return this.X;
		}
		get py() {
			return this.X;
		}
		get pz() {
			return this.Z;
		}
		toRawBytes(e = !0) {
			return this.toBytes(e);
		}
		_setWindowSize(e) {
			this.precompute(e);
		}
		static normalizeZ(e) {
			return kd(T, e);
		}
		static msm(e, t) {
			return Vd(T, i, e, t);
		}
		static fromPrivateKey(e) {
			return T.BASE.multiply(_f(i, e));
		}
	}
	T.BASE = new T(a.Gx, a.Gy, r.ONE), T.ZERO = new T(r.ZERO, r.ONE, r.ZERO), T.Fp = r, T.Fn = i;
	let E = i.BITS, D = new zd(T, t.endo ? Math.ceil(E / 2) : E);
	return T.BASE.precompute(8), T;
}
function yf(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function bf(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
function xf(e, t = {}) {
	let { Fn: n } = e, r = t.randomBytes || Ks, i = Object.assign(bf(e.Fp, n), { seed: wd(n.ORDER) });
	function a(e) {
		try {
			return !!_f(n, e);
		} catch {
			return !1;
		}
	}
	function o(t, n) {
		let { publicKey: r, publicKeyUncompressed: a } = i;
		try {
			let i = t.length;
			return n === !0 && i !== r || n === !1 && i !== a ? !1 : !!e.fromBytes(t);
		} catch {
			return !1;
		}
	}
	function s(e = r(i.seed)) {
		return Td(Fu(e, i.seed, "seed"), n.ORDER);
	}
	function c(t, r = !0) {
		return e.BASE.multiply(_f(n, t)).toBytes(r);
	}
	function l(e) {
		let t = s(e);
		return {
			secretKey: t,
			publicKey: c(t)
		};
	}
	function u(t) {
		if (typeof t == "bigint") return !1;
		if (t instanceof e) return !0;
		let { secretKey: r, publicKey: a, publicKeyUncompressed: o } = i;
		if (n.allowedLengths || r === a) return;
		let s = Hu("key", t).length;
		return s === a || s === o;
	}
	function d(t, r, i = !0) {
		if (u(t) === !0) throw Error("first arg must be private key");
		if (u(r) === !1) throw Error("second arg must be public key");
		let a = _f(n, t);
		return e.fromHex(r).multiply(a).toBytes(i);
	}
	return Object.freeze({
		getPublicKey: c,
		getSharedSecret: d,
		keygen: l,
		Point: e,
		utils: {
			isValidSecretKey: a,
			isValidPublicKey: o,
			randomSecretKey: s,
			isValidPrivateKey: a,
			randomPrivateKey: s,
			normPrivateKeyToScalar: (e) => _f(n, e),
			precompute(t = 8, n = e.BASE) {
				return n.precompute(t, !1);
			}
		},
		lengths: i
	});
}
function Sf(e, t, n = {}) {
	Ss(t), Yu(n, {}, {
		hmac: "function",
		lowS: "boolean",
		randomBytes: "function",
		bits2int: "function",
		bits2int_modN: "function"
	});
	let r = n.randomBytes || Ks, i = n.hmac || ((e, ...n) => Tu(t, e, Hs(...n))), { Fp: a, Fn: o } = e, { ORDER: s, BITS: c } = o, { keygen: l, getPublicKey: u, getSharedSecret: d, utils: f, lengths: p } = xf(e, n), m = {
		prehash: !1,
		lowS: typeof n.lowS == "boolean" && n.lowS,
		format: void 0,
		extraEntropy: !1
	}, h = "compact";
	function g(e) {
		return e > s >> pf;
	}
	function _(e, t) {
		if (!o.isValidNot0(t)) throw Error(`invalid signature ${e}: out of range 1..Point.Fn.ORDER`);
		return t;
	}
	function v(e, t) {
		lf(t);
		let n = p.signature;
		return Fu(e, t === "compact" ? n : t === "recovered" ? n + 1 : void 0, `${t} signature`);
	}
	class y {
		constructor(e, t, n) {
			this.r = _("r", e), this.s = _("s", t), n != null && (this.recovery = n), Object.freeze(this);
		}
		static fromBytes(e, t = h) {
			v(e, t);
			let n;
			if (t === "der") {
				let { r: t, s: n } = df.toSig(Fu(e));
				return new y(t, n);
			}
			t === "recovered" && (n = e[0], t = "compact", e = e.subarray(1));
			let r = o.BYTES, i = e.subarray(0, r), a = e.subarray(r, r * 2);
			return new y(o.fromBytes(i), o.fromBytes(a), n);
		}
		static fromHex(e, t) {
			return this.fromBytes(zs(e), t);
		}
		addRecoveryBit(e) {
			return new y(this.r, this.s, e);
		}
		recoverPublicKey(t) {
			let n = a.ORDER, { r, s: i, recovery: c } = this;
			if (c == null || ![
				0,
				1,
				2,
				3
			].includes(c)) throw Error("recovery id invalid");
			if (s * mf < n && c > 1) throw Error("recovery id is ambiguous for h>1 curve");
			let l = c === 2 || c === 3 ? r + s : r;
			if (!a.isValid(l)) throw Error("recovery id 2 or 3 invalid");
			let u = a.toBytes(l), d = e.fromBytes(Hs(yf(!(c & 1)), u)), f = o.inv(l), p = x(Hu("msgHash", t)), m = o.create(-p * f), h = o.create(i * f), g = e.BASE.multiplyUnsafe(m).add(d.multiplyUnsafe(h));
			if (g.is0()) throw Error("point at infinify");
			return g.assertValidity(), g;
		}
		hasHighS() {
			return g(this.s);
		}
		toBytes(e = h) {
			if (lf(e), e === "der") return zs(df.hexFromSig(this));
			let t = o.toBytes(this.r), n = o.toBytes(this.s);
			if (e === "recovered") {
				if (this.recovery == null) throw Error("recovery bit must be present");
				return Hs(Uint8Array.of(this.recovery), t, n);
			}
			return Hs(t, n);
		}
		toHex(e) {
			return Is(this.toBytes(e));
		}
		assertValidity() {}
		static fromCompact(e) {
			return y.fromBytes(Hu("sig", e), "compact");
		}
		static fromDER(e) {
			return y.fromBytes(Hu("sig", e), "der");
		}
		normalizeS() {
			return this.hasHighS() ? new y(this.r, o.neg(this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return this.toBytes("der");
		}
		toDERHex() {
			return Is(this.toBytes("der"));
		}
		toCompactRawBytes() {
			return this.toBytes("compact");
		}
		toCompactHex() {
			return Is(this.toBytes("compact"));
		}
	}
	let b = n.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = Ru(e), n = e.length * 8 - c;
		return n > 0 ? t >> BigInt(n) : t;
	}, x = n.bits2int_modN || function(e) {
		return o.create(b(e));
	}, S = qu(c);
	function C(e) {
		return Gu("num < 2^" + c, e, ff, S), o.toBytes(e);
	}
	function w(e, n) {
		return Fu(e, void 0, "message"), n ? Fu(t(e), void 0, "prehashed message") : e;
	}
	function T(t, n, i) {
		if (["recovered", "canonical"].some((e) => e in i)) throw Error("sign() legacy options not supported");
		let { lowS: a, prehash: s, extraEntropy: c } = uf(i, m);
		t = w(t, s);
		let l = x(t), u = _f(o, n), d = [C(u), C(l)];
		if (c != null && c !== !1) {
			let e = c === !0 ? r(p.secretKey) : c;
			d.push(Hu("extraEntropy", e));
		}
		let f = Hs(...d), h = l;
		function _(t) {
			let n = b(t);
			if (!o.isValidNot0(n)) return;
			let r = o.inv(n), i = e.BASE.multiply(n).toAffine(), s = o.create(i.x);
			if (s === ff) return;
			let c = o.create(r * o.create(h + s * u));
			if (c === ff) return;
			let l = (i.x === s ? 0 : 2) | Number(i.y & pf), d = c;
			return a && g(c) && (d = o.neg(c), l ^= 1), new y(s, d, l);
		}
		return {
			seed: f,
			k2sig: _
		};
	}
	function E(e, n, r = {}) {
		e = Hu("message", e);
		let { seed: a, k2sig: s } = T(e, n, r);
		return Ju(t.outputLen, o.BYTES, i)(a, s);
	}
	function D(e) {
		let t, n = typeof e == "string" || ys(e), r = !n && typeof e == "object" && !!e && typeof e.r == "bigint" && typeof e.s == "bigint";
		if (!n && !r) throw Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		if (r) t = new y(e.r, e.s);
		else if (n) {
			try {
				t = y.fromBytes(Hu("sig", e), "der");
			} catch (e) {
				if (!(e instanceof df.Err)) throw e;
			}
			if (!t) try {
				t = y.fromBytes(Hu("sig", e), "compact");
			} catch {
				return !1;
			}
		}
		return t || !1;
	}
	function O(t, n, r, i = {}) {
		let { lowS: a, prehash: s, format: c } = uf(i, m);
		if (r = Hu("publicKey", r), n = w(Hu("message", n), s), "strict" in i) throw Error("options.strict was renamed to lowS");
		let l = c === void 0 ? D(t) : y.fromBytes(Hu("sig", t), c);
		if (l === !1) return !1;
		try {
			let t = e.fromBytes(r);
			if (a && l.hasHighS()) return !1;
			let { r: i, s } = l, c = x(n), u = o.inv(s), d = o.create(c * u), f = o.create(i * u), p = e.BASE.multiplyUnsafe(d).add(t.multiplyUnsafe(f));
			return !p.is0() && o.create(p.x) === i;
		} catch {
			return !1;
		}
	}
	function k(e, t, n = {}) {
		let { prehash: r } = uf(n, m);
		return t = w(t, r), y.fromBytes(e, "recovered").recoverPublicKey(t).toBytes();
	}
	return Object.freeze({
		keygen: l,
		getPublicKey: u,
		getSharedSecret: d,
		utils: f,
		lengths: p,
		Point: e,
		sign: E,
		verify: O,
		recoverPublicKey: k,
		Signature: y,
		hash: t
	});
}
function Cf(e) {
	let t = {
		a: e.a,
		b: e.b,
		p: e.Fp.ORDER,
		n: e.n,
		h: e.h,
		Gx: e.Gx,
		Gy: e.Gy
	}, n = e.Fp, r = e.allowedPrivateKeyLengths ? Array.from(new Set(e.allowedPrivateKeyLengths.map((e) => Math.ceil(e / 2)))) : void 0;
	return {
		CURVE: t,
		curveOpts: {
			Fp: n,
			Fn: Sd(t.n, {
				BITS: e.nBitLength,
				allowedLengths: r,
				modFromBytes: e.wrapPrivateKey
			}),
			allowInfinityPoint: e.allowInfinityPoint,
			endo: e.endo,
			isTorsionFree: e.isTorsionFree,
			clearCofactor: e.clearCofactor,
			fromBytes: e.fromBytes,
			toBytes: e.toBytes
		}
	};
}
function wf(e) {
	let { CURVE: t, curveOpts: n } = Cf(e), r = {
		hmac: e.hmac,
		randomBytes: e.randomBytes,
		lowS: e.lowS,
		bits2int: e.bits2int,
		bits2int_modN: e.bits2int_modN
	};
	return {
		CURVE: t,
		curveOpts: n,
		hash: e.hash,
		ecdsaOpts: r
	};
}
function Tf(e, t) {
	let n = t.Point;
	return Object.assign({}, t, {
		ProjectivePoint: n,
		CURVE: Object.assign({}, e, xd(n.Fn.ORDER, n.Fn.BITS))
	});
}
function Ef(e) {
	let { CURVE: t, curveOpts: n, hash: r, ecdsaOpts: i } = wf(e);
	return Tf(e, Sf(vf(t, n), r, i));
}
function Df(e, t) {
	let n = (t) => Ef({
		...e,
		hash: t
	});
	return {
		...n(t),
		create: n
	};
}
var Of = {
	p: BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff"),
	n: BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"),
	h: BigInt(1),
	a: BigInt("0xffffffff00000001000000000000000000000000fffffffffffffffffffffffc"),
	b: BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),
	Gx: BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),
	Gy: BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5")
}, kf = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff"),
	n: BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973"),
	h: BigInt(1),
	a: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000fffffffc"),
	b: BigInt("0xb3312fa7e23ee7e4988e056be3f82d19181d9c6efe8141120314088f5013875ac656398d8a2ed19d2a85c8edd3ec2aef"),
	Gx: BigInt("0xaa87ca22be8b05378eb1c71ef320ad746e1d3b628ba79b9859f741e082542a385502f25dbf55296c3a545e3872760ab7"),
	Gy: BigInt("0x3617de4a96262c6f5d9e98bf9292dc29f8f41dbd289a147ce9da3113b5f0b8c00a60b1ce1d7e819d7a431d7c90ea0e5f")
}, Af = {
	p: BigInt("0x1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
	n: BigInt("0x01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409"),
	h: BigInt(1),
	a: BigInt("0x1fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffc"),
	b: BigInt("0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00"),
	Gx: BigInt("0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66"),
	Gy: BigInt("0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650")
}, jf = Sd(Of.p), Mf = Sd(kf.p), Nf = Sd(Af.p), Pf = Df({
	...Of,
	Fp: jf,
	lowS: !1
}, kc);
Df({
	...kf,
	Fp: Mf,
	lowS: !1
}, jc), Df({
	...Af,
	Fp: Nf,
	lowS: !1,
	allowedPrivateKeyLengths: [
		130,
		131,
		132
	]
}, Ac);
var Ff = Pf, If = "base10", Lf = "base16", Rf = "base64pad", zf = "base64url", Bf = "utf8", Vf = 0, Hf = 1, Uf = 12, Wf = 32;
function Gf() {
	let e = of.utils.randomPrivateKey(), t = of.getPublicKey(e);
	return {
		privateKey: Te(e, Lf),
		publicKey: Te(t, Lf)
	};
}
function Kf() {
	let e = Ks(Wf);
	return Te(e, Lf);
}
function qf(e, t) {
	let n = Au(ju, of.getSharedSecret(ye(e, Lf), ye(t, Lf)), void 0, void 0, Wf);
	return Te(n, Lf);
}
function Jf(e) {
	let t = ju(ye(e, Lf));
	return Te(t, Lf);
}
function Yf(e) {
	let t = ju(ye(e, Bf));
	return Te(t, Lf);
}
function Xf(e) {
	return ye(`${e}`, If);
}
function Zf(e) {
	return Number(Te(e, If));
}
function Qf(e) {
	return e.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function $f(e) {
	let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = (4 - t.length % 4) % 4;
	return t + "=".repeat(n);
}
function ep(e) {
	let t = Xf(typeof e.type < "u" ? e.type : 0);
	if (Zf(t) === 1 && typeof e.senderPublicKey > "u") throw Error("Missing sender public key for type 1 envelope");
	let n = typeof e.senderPublicKey < "u" ? ye(e.senderPublicKey, Lf) : void 0, r = typeof e.iv < "u" ? ye(e.iv, Lf) : Ks(Uf), i = ip({
		type: t,
		sealed: Cu(ye(e.symKey, Lf), r).encrypt(ye(e.message, Bf)),
		iv: r,
		senderPublicKey: n
	});
	return e.encoding === "base64url" ? Qf(i) : i;
}
function tp(e) {
	let t = ye(e.symKey, Lf), { sealed: n, iv: r } = ap({
		encoded: e.encoded,
		encoding: e.encoding
	}), i = Cu(t, r).decrypt(n);
	if (i === null) throw Error("Failed to decrypt");
	return Te(i, Bf);
}
function np(e, t) {
	let n = Xf(2), r = Ks(Uf), i = ip({
		type: n,
		sealed: ye(e, Bf),
		iv: r
	});
	return t === "base64url" ? Qf(i) : i;
}
function rp(e, t) {
	let { sealed: n } = ap({
		encoded: e,
		encoding: t
	});
	return Te(n, Bf);
}
function ip(e) {
	if (Zf(e.type) === 2) return Te(Le([e.type, e.sealed]), Rf);
	if (Zf(e.type) === 1) {
		if (typeof e.senderPublicKey > "u") throw Error("Missing sender public key for type 1 envelope");
		return Te(Le([
			e.type,
			e.senderPublicKey,
			e.iv,
			e.sealed
		]), Rf);
	}
	return Te(Le([
		e.type,
		e.iv,
		e.sealed
	]), Rf);
}
function ap(e) {
	let t = (e.encoding || "base64pad") === "base64url" ? $f(e.encoded) : e.encoded, n = ye(t, Rf), r = n.slice(Vf, Hf), i = Hf;
	if (Zf(r) === 1) {
		let e = n.slice(i, 33), t = n.slice(33, 45);
		return {
			type: r,
			sealed: n.slice(45),
			iv: t,
			senderPublicKey: e
		};
	}
	if (Zf(r) === 2) return {
		type: r,
		sealed: n.slice(i),
		iv: Ks(Uf)
	};
	let a = n.slice(i, 13);
	return {
		type: r,
		sealed: n.slice(13),
		iv: a
	};
}
function op(e, t) {
	let n = ap({
		encoded: e,
		encoding: t?.encoding
	});
	return sp({
		type: Zf(n.type),
		senderPublicKey: typeof n.senderPublicKey < "u" ? Te(n.senderPublicKey, Lf) : void 0,
		receiverPublicKey: t?.receiverPublicKey
	});
}
function sp(e) {
	let t = e?.type || 0;
	if (t === 1) {
		if (typeof e?.senderPublicKey > "u") throw Error("missing sender public key");
		if (typeof e?.receiverPublicKey > "u") throw Error("missing receiver public key");
	}
	return {
		type: t,
		senderPublicKey: e?.senderPublicKey,
		receiverPublicKey: e?.receiverPublicKey
	};
}
function cp(e) {
	return e.type === 1 && typeof e.senderPublicKey == "string" && typeof e.receiverPublicKey == "string";
}
function lp(e) {
	return e.type === 2;
}
function up(e) {
	let t = I.from(e.x, "base64"), n = I.from(e.y, "base64");
	return Le([
		new Uint8Array([4]),
		t,
		n
	]);
}
function dp(e, t) {
	let [n, r, i] = e.split("."), a = I.from($f(i), "base64");
	if (a.length !== 64) throw Error("Invalid signature length");
	let o = a.slice(0, 32), s = a.slice(32, 64), c = ju(`${n}.${r}`), l = up(t);
	if (!Ff.verify(Le([o, s]), c, l)) throw Error("Invalid signature");
	return Ee(e).payload;
}
function fp(e) {
	return e?.relay || { protocol: "irn" };
}
function pp(e) {
	let t = Ce[e];
	if (typeof t > "u") throw Error(`Relay Protocol not supported: ${e}`);
	return t;
}
var mp = Object.defineProperty, hp = Object.defineProperties, gp = Object.getOwnPropertyDescriptors, _p = Object.getOwnPropertySymbols, vp = Object.prototype.hasOwnProperty, yp = Object.prototype.propertyIsEnumerable, bp = (e, t, n) => t in e ? mp(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, xp = (e, t) => {
	for (var n in t ||= {}) vp.call(t, n) && bp(e, n, t[n]);
	if (_p) for (var n of _p(t)) yp.call(t, n) && bp(e, n, t[n]);
	return e;
}, Sp = (e, t) => hp(e, gp(t));
function Cp(e, t = "-") {
	let n = {}, r = "relay" + t;
	return Object.keys(e).forEach((t) => {
		if (t.startsWith(r)) {
			let i = t.replace(r, ""), a = e[t];
			n[i] = a;
		}
	}), n;
}
function wp(e) {
	if (!e.includes("wc:")) {
		let t = Ko(e);
		t != null && t.includes("wc:") && (e = t);
	}
	e = e.includes("wc://") ? e.replace("wc://", "") : e, e = e.includes("wc:") ? e.replace("wc:", "") : e;
	let t = e.indexOf(":"), n = e.indexOf("?") === -1 ? void 0 : e.indexOf("?"), r = e.substring(0, t), i = e.substring(t + 1, n).split("@"), a = typeof n < "u" ? e.substring(n) : "", o = new URLSearchParams(a), s = Object.fromEntries(o.entries()), c = typeof s.methods == "string" ? s.methods.split(",") : void 0;
	return {
		protocol: r,
		topic: Tp(i[0]),
		version: parseInt(i[1], 10),
		symKey: s.symKey,
		relay: Cp(s),
		methods: c,
		expiryTimestamp: s.expiryTimestamp ? parseInt(s.expiryTimestamp, 10) : void 0
	};
}
function Tp(e) {
	return e.startsWith("//") ? e.substring(2) : e;
}
function Ep(e, t = "-") {
	let n = {};
	return Object.keys(e).forEach((r) => {
		let i = r, a = "relay" + t + i;
		e[i] && (n[a] = e[i]);
	}), n;
}
function Dp(e) {
	let t = new URLSearchParams(), n = xp(xp(Sp(xp({}, Ep(e.relay)), { symKey: e.symKey }), e.expiryTimestamp && { expiryTimestamp: e.expiryTimestamp.toString() }), e.methods && { methods: e.methods.join(",") });
	return Object.entries(n).sort(([e], [t]) => e.localeCompare(t)).forEach(([e, n]) => {
		n !== void 0 && t.append(e, String(n));
	}), `${e.protocol}:${e.topic}@${e.version}?${t}`;
}
function Op(e, t, n) {
	return `${e}?wc_ev=${n}&topic=${t}`;
}
var kp = Object.defineProperty, Ap = Object.defineProperties, jp = Object.getOwnPropertyDescriptors, Mp = Object.getOwnPropertySymbols, Np = Object.prototype.hasOwnProperty, Pp = Object.prototype.propertyIsEnumerable, Fp = (e, t, n) => t in e ? kp(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ip = (e, t) => {
	for (var n in t ||= {}) Np.call(t, n) && Fp(e, n, t[n]);
	if (Mp) for (var n of Mp(t)) Pp.call(t, n) && Fp(e, n, t[n]);
	return e;
}, Lp = (e, t) => Ap(e, jp(t));
function Rp(e) {
	let t = [];
	return e.forEach((e) => {
		let [n, r] = e.split(":");
		t.push(`${n}:${r}`);
	}), t;
}
function zp(e) {
	let t = [];
	return Object.values(e).forEach((e) => {
		t.push(...Rp(e.accounts));
	}), [...new Set(t)];
}
function Bp(e) {
	let t = [];
	return Object.values(e).forEach((e) => {
		t.push(...e.methods);
	}), [...new Set(t)];
}
function Vp(e) {
	let t = [];
	return Object.values(e).forEach((e) => {
		t.push(...e.events);
	}), [...new Set(t)];
}
function Hp(e, t) {
	let n = [];
	return Object.values(e).forEach((e) => {
		Rp(e.accounts).includes(t) && n.push(...e.methods);
	}), n;
}
function Up(e, t) {
	let n = [];
	return Object.values(e).forEach((e) => {
		Rp(e.accounts).includes(t) && n.push(...e.events);
	}), n;
}
function Wp(e) {
	return e.includes(":");
}
function Gp(e) {
	return Wp(e) ? e.split(":")[0] : e;
}
function Kp(e) {
	let t = {};
	if (!Zp(e)) return t;
	for (let [n, r] of Object.entries(e)) {
		let e = Wp(n) ? [n] : r.chains, i = r.methods || [], a = r.events || [], o = Gp(n);
		t[o] = Lp(Ip({}, t[o]), {
			chains: Fo(e, t[o]?.chains),
			methods: Fo(i, t[o]?.methods),
			events: Fo(a, t[o]?.events)
		});
	}
	return t;
}
function qp(e) {
	let t = {};
	return e?.forEach((e) => {
		var n;
		let [r, i] = e.split(":");
		t[r] || (t[r] = {
			accounts: [],
			chains: [],
			events: [],
			methods: []
		}), t[r].accounts.push(e), (n = t[r].chains) == null || n.push(`${r}:${i}`);
	}), t;
}
function Jp(e, t) {
	t = t.map((e) => e.replace("did:pkh:", ""));
	let n = qp(t);
	for (let [t, r] of Object.entries(n)) r.methods = r.methods ? Fo(r.methods, e) : e, r.events = ["chainChanged", "accountsChanged"];
	return n;
}
function Yp(e, t) {
	let n = Kp(e), r = Kp(t), i = {}, a = Object.keys(n).concat(Object.keys(r));
	for (let e of a) i[e] = {
		chains: Fo(n[e]?.chains, r[e]?.chains),
		methods: Fo(n[e]?.methods, r[e]?.methods),
		events: Fo(n[e]?.events, r[e]?.events)
	};
	return i;
}
function Xp(e, t) {
	return Array.isArray(e) ? typeof t < "u" && e.length ? e.every(t) : !0 : !1;
}
function Zp(e) {
	return Object.getPrototypeOf(e) === Object.prototype && Object.keys(e).length;
}
function Qp(e) {
	return typeof e > "u";
}
function $p(e, t) {
	return t && Qp(e) ? !0 : typeof e == "string" && !!e.trim().length;
}
function em(e, t) {
	return t && Qp(e) ? !0 : typeof e == "number" && !isNaN(e);
}
function tm(e, t) {
	let { requiredNamespaces: n } = t, r = Object.keys(e.namespaces), i = Object.keys(n), a = !0;
	return wo(i, r) ? (r.forEach((t) => {
		let { accounts: r, methods: i, events: o } = e.namespaces[t], s = Rp(r), c = n[t];
		wo(Ya(t, c), s) && wo(c.methods, i) && wo(c.events, o) || (a = !1);
	}), a) : !1;
}
function nm(e) {
	return $p(e, !1) && e.includes(":") ? e.split(":").length === 2 : !1;
}
function rm(e) {
	if ($p(e, !1) && e.includes(":")) {
		let t = e.split(":");
		if (t.length === 3) {
			let e = t[0] + ":" + t[1];
			return !!t[2] && nm(e);
		}
	}
	return !1;
}
function im(e) {
	function t(e) {
		try {
			return typeof new URL(e) < "u";
		} catch {
			return !1;
		}
	}
	try {
		if ($p(e, !1)) return t(e) ? !0 : t(Ko(e));
	} catch {}
	return !1;
}
function am(e) {
	return e?.proposer?.publicKey;
}
function om(e) {
	return e?.topic;
}
function sm(e, t) {
	let n = null;
	return $p(e?.publicKey, !1) || (n = V("MISSING_OR_INVALID", `${t} controller public key should be a string`)), n;
}
function cm(e) {
	let t = !0;
	return Xp(e) ? e.length && (t = e.every((e) => $p(e, !1))) : t = !1, t;
}
function lm(e, t, n) {
	let r = null;
	return Xp(t) && t.length ? t.forEach((e) => {
		r || nm(e) || (r = H("UNSUPPORTED_CHAINS", `${n}, chain ${e} should be a string and conform to "namespace:chainId" format`));
	}) : nm(e) || (r = H("UNSUPPORTED_CHAINS", `${n}, chains must be defined as "namespace:chainId" e.g. "eip155:1": {...} in the namespace key OR as an array of CAIP-2 chainIds e.g. eip155: { chains: ["eip155:1", "eip155:5"] }`)), r;
}
function um(e, t, n) {
	let r = null;
	return Object.entries(e).forEach(([e, i]) => {
		if (r) return;
		let a = lm(e, Ya(e, i), `${t} ${n}`);
		a && (r = a);
	}), r;
}
function dm(e, t) {
	let n = null;
	return Xp(e) ? e.forEach((e) => {
		n || rm(e) || (n = H("UNSUPPORTED_ACCOUNTS", `${t}, account ${e} should be a string and conform to "namespace:chainId:address" format`));
	}) : n = H("UNSUPPORTED_ACCOUNTS", `${t}, accounts should be an array of strings conforming to "namespace:chainId:address" format`), n;
}
function fm(e, t) {
	let n = null;
	return Object.values(e).forEach((e) => {
		if (n) return;
		let r = dm(e?.accounts, `${t} namespace`);
		r && (n = r);
	}), n;
}
function pm(e, t) {
	let n = null;
	return cm(e?.methods) ? cm(e?.events) || (n = H("UNSUPPORTED_EVENTS", `${t}, events should be an array of strings or empty array for no events`)) : n = H("UNSUPPORTED_METHODS", `${t}, methods should be an array of strings or empty array for no methods`), n;
}
function mm(e, t) {
	let n = null;
	return Object.values(e).forEach((e) => {
		if (n) return;
		let r = pm(e, `${t}, namespace`);
		r && (n = r);
	}), n;
}
function hm(e, t, n) {
	let r = null;
	if (e && Zp(e)) {
		let i = mm(e, t);
		i && (r = i);
		let a = um(e, t, n);
		a && (r = a);
	} else r = V("MISSING_OR_INVALID", `${t}, ${n} should be an object with data`);
	return r;
}
function gm(e, t) {
	let n = null;
	if (e && Zp(e)) {
		let r = mm(e, t);
		r && (n = r);
		let i = fm(e, t);
		i && (n = i);
	} else n = V("MISSING_OR_INVALID", `${t}, namespaces should be an object with data`);
	return n;
}
function _m(e) {
	return $p(e.protocol, !0);
}
function vm(e, t) {
	let n = !1;
	return t && !e ? n = !0 : e && Xp(e) && e.length && e.forEach((e) => {
		n = _m(e);
	}), n;
}
function ym(e) {
	return typeof e == "number";
}
function bm(e) {
	return typeof e < "u" && !0;
}
function xm(e) {
	return !(!e || typeof e != "object" || !e.code || !em(e.code, !1) || !e.message || !$p(e.message, !1));
}
function Sm(e) {
	return !(Qp(e) || !$p(e.method, !1));
}
function Cm(e) {
	return !(Qp(e) || Qp(e.result) && Qp(e.error) || !em(e.id, !1) || !$p(e.jsonrpc, !1));
}
function wm(e) {
	return !(Qp(e) || !$p(e.name, !1));
}
function Tm(e, t) {
	return !(!nm(t) || !zp(e).includes(t));
}
function Em(e, t, n) {
	return $p(n, !1) ? Hp(e, t).includes(n) : !1;
}
function Dm(e, t, n) {
	return $p(n, !1) ? Up(e, t).includes(n) : !1;
}
function Om(e, t, n) {
	let r = null, i = km(e), a = jm(t), o = Object.keys(i), s = Object.keys(a), c = Am(Object.keys(e)), l = Am(Object.keys(t)), u = c.filter((e) => !l.includes(e));
	return u.length && (r = V("NON_CONFORMING_NAMESPACES", `${n} namespaces keys don't satisfy requiredNamespaces.
      Required: ${u.toString()}
      Received: ${Object.keys(t).toString()}`)), wo(o, s) || (r = V("NON_CONFORMING_NAMESPACES", `${n} namespaces chains don't satisfy required namespaces.
      Required: ${o.toString()}
      Approved: ${s.toString()}`)), Object.keys(t).forEach((e) => {
		if (!e.includes(":") || r) return;
		let i = Rp(t[e].accounts);
		i.includes(e) || (r = V("NON_CONFORMING_NAMESPACES", `${n} namespaces accounts don't satisfy namespace accounts for ${e}
        Required: ${e}
        Approved: ${i.toString()}`));
	}), o.forEach((e) => {
		r || (wo(i[e].methods, a[e].methods) ? wo(i[e].events, a[e].events) || (r = V("NON_CONFORMING_NAMESPACES", `${n} namespaces events don't satisfy namespace events for ${e}`)) : r = V("NON_CONFORMING_NAMESPACES", `${n} namespaces methods don't satisfy namespace methods for ${e}`));
	}), r;
}
function km(e) {
	let t = {};
	return Object.keys(e).forEach((n) => {
		var r;
		n.includes(":") ? t[n] = e[n] : (r = e[n].chains) == null || r.forEach((r) => {
			t[r] = {
				methods: e[n].methods,
				events: e[n].events
			};
		});
	}), t;
}
function Am(e) {
	return [...new Set(e.map((e) => e.includes(":") ? e.split(":")[0] : e))];
}
function jm(e) {
	let t = {};
	return Object.keys(e).forEach((n) => {
		n.includes(":") ? t[n] = e[n] : Rp(e[n].accounts)?.forEach((r) => {
			t[r] = {
				accounts: e[n].accounts.filter((e) => e.includes(`${r}:`)),
				methods: e[n].methods,
				events: e[n].events
			};
		});
	}), t;
}
function Mm(e, t) {
	return em(e, !1) && e <= t.max && e >= t.min;
}
function Nm() {
	let e = ho();
	return new Promise((t) => {
		switch (e) {
			case co.browser:
				t(Pm());
				break;
			case co.reactNative:
				t(Fm());
				break;
			case co.node:
				t(Im());
				break;
			default: t(!0);
		}
	});
}
function Pm() {
	return mo() && navigator?.onLine;
}
async function Fm() {
	return uo() && typeof L < "u" && L != null && L.NetInfo ? (await L?.NetInfo.fetch())?.isConnected : !0;
}
function Im() {
	return !0;
}
function Lm(e) {
	switch (ho()) {
		case co.browser:
			Rm(e);
			break;
		case co.reactNative:
			zm(e);
			break;
		case co.node:
	}
}
function Rm(e) {
	!uo() && mo() && (window.addEventListener("online", () => e(!0)), window.addEventListener("offline", () => e(!1)));
}
function zm(e) {
	uo() && typeof L < "u" && L != null && L.NetInfo && L?.NetInfo.addEventListener((t) => e(t?.isConnected));
}
function Bm() {
	return mo() && (0, Wa.getDocument)() ? (0, Wa.getDocument)()?.visibilityState === "visible" : !0;
}
var Vm = {}, Hm = class {
	static get(e) {
		return Vm[e];
	}
	static set(e, t) {
		Vm[e] = t;
	}
	static delete(e) {
		delete Vm[e];
	}
};
function Um(e) {
	let t = Ve.decode(e);
	if (t.length < 33) throw Error("Too short to contain a public key");
	return t.slice(1, 33);
}
function Wm({ publicKey: e, signature: t, payload: n }) {
	let r = Km(n.method), i = 128 | parseInt(n.version?.toString() || "4"), a = Jm(n.address), o = n.era === "00" ? new Uint8Array([0]) : Km(n.era);
	if (o.length !== 1 && o.length !== 2) throw Error("Invalid era length");
	let s = parseInt(n.nonce, 16), c = new Uint8Array([s & 255, s >> 8 & 255]), l = Xm(BigInt(`0x${qm(n.tip)}`)), u = new Uint8Array([
		0,
		...e,
		a,
		...t,
		...o,
		...c,
		...l,
		...r
	]), d = Ym(u.length + 1);
	return new Uint8Array([
		...d,
		i,
		...u
	]);
}
function Gm(e) {
	let t = Km(e), n = (0, Ka.blake2b)(t, void 0, 32);
	return "0x" + I.from(n).toString("hex");
}
function Km(e) {
	return new Uint8Array(e.replace(/^0x/, "").match(/.{1,2}/g).map((e) => parseInt(e, 16)));
}
function qm(e) {
	return e.startsWith("0x") ? e.slice(2) : e;
}
function Jm(e) {
	let t = Ve.decode(e)[0];
	return t === 42 ? 0 : t === 60 ? 2 : 1;
}
function Ym(e) {
	if (e < 64) return new Uint8Array([e << 2]);
	if (e < 16384) {
		let t = e << 2 | 1;
		return new Uint8Array([t & 255, t >> 8 & 255]);
	}
	if (e < 1 << 30) {
		let t = e << 2 | 2;
		return new Uint8Array([
			t & 255,
			t >> 8 & 255,
			t >> 16 & 255,
			t >> 24 & 255
		]);
	}
	throw Error("Compact encoding > 2^30 not supported");
}
function Xm(e) {
	if (e < BigInt(1) << BigInt(6)) return new Uint8Array([Number(e << BigInt(2))]);
	if (e < BigInt(1) << BigInt(14)) {
		let t = e << BigInt(2) | BigInt(1);
		return new Uint8Array([Number(t & BigInt(255)), Number(t >> BigInt(8) & BigInt(255))]);
	}
	if (e < BigInt(1) << BigInt(30)) {
		let t = e << BigInt(2) | BigInt(2);
		return new Uint8Array([
			Number(t & BigInt(255)),
			Number(t >> BigInt(8) & BigInt(255)),
			Number(t >> BigInt(16) & BigInt(255)),
			Number(t >> BigInt(24) & BigInt(255))
		]);
	}
	throw Error("BigInt compact encoding not supported > 2^30");
}
function Zm(e) {
	let t = Uint8Array.from(I.from(e.signature, "hex")), n = Wm({
		publicKey: Um(e.transaction.address),
		signature: t,
		payload: e.transaction
	});
	return Gm(I.from(n).toString("hex"));
}
function Qm({ logger: e, name: t }) {
	let n = typeof e == "string" ? Se({ opts: {
		level: e,
		name: t
	} }).logger : e;
	return n.level = typeof e == "string" ? e : e.level, n;
}
F(), ge();
var $m = "core", eh = `wc@2:${$m}:`, th = {
	name: $m,
	logger: "error"
}, nh = { database: ":memory:" }, rh = "crypto", ih = "client_ed25519_seed", ah = B.ONE_DAY, oh = "keychain", sh = "messages", ch = B.SIX_HOURS, lh = "publisher", uh = "error", dh = "relayer", fh = {
	message: "relayer_message",
	message_ack: "relayer_message_ack",
	connect: "relayer_connect",
	disconnect: "relayer_disconnect",
	error: "relayer_error",
	connection_stalled: "relayer_connection_stalled",
	transport_closed: "relayer_transport_closed",
	publish: "relayer_publish"
}, ph = {
	payload: "payload",
	connect: "connect",
	disconnect: "disconnect",
	error: "error"
}, mh = "2.23.7", K = {
	link_mode: "link_mode",
	relay: "relay"
}, hh = {
	inbound: "inbound",
	outbound: "outbound"
}, gh = "WALLETCONNECT_CLIENT_ID", _h = {
	created: "subscription_created",
	deleted: "subscription_deleted",
	expired: "subscription_expired",
	disabled: "subscription_disabled",
	sync: "subscription_sync",
	resubscribed: "subscription_resubscribed"
}, vh = "subscription";
B.FIVE_SECONDS * 1e3;
var yh = "pairing", bh = {
	wc_pairingDelete: {
		req: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1e3
		},
		res: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1001
		}
	},
	wc_pairingPing: {
		req: {
			ttl: B.THIRTY_SECONDS,
			prompt: !1,
			tag: 1002
		},
		res: {
			ttl: B.THIRTY_SECONDS,
			prompt: !1,
			tag: 1003
		}
	},
	unregistered_method: {
		req: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 0
		},
		res: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 0
		}
	}
}, xh = {
	create: "pairing_create",
	expire: "pairing_expire",
	delete: "pairing_delete",
	ping: "pairing_ping"
}, Sh = {
	created: "history_created",
	updated: "history_updated",
	deleted: "history_deleted",
	sync: "history_sync"
}, Ch = "history", wh = "expirer", Th = {
	created: "expirer_created",
	deleted: "expirer_deleted",
	expired: "expirer_expired",
	sync: "expirer_sync"
}, Eh = "verify-api", Dh = "https://verify.walletconnect.com", Oh = "https://verify.walletconnect.org", kh = `${Oh}/v3`, Ah = [Dh, Oh], jh = "echo", Mh = "https://echo.walletconnect.com", Nh = {
	pairing_started: "pairing_started",
	pairing_uri_validation_success: "pairing_uri_validation_success",
	pairing_uri_not_expired: "pairing_uri_not_expired",
	store_new_pairing: "store_new_pairing",
	subscribing_pairing_topic: "subscribing_pairing_topic",
	subscribe_pairing_topic_success: "subscribe_pairing_topic_success",
	existing_pairing: "existing_pairing",
	pairing_not_expired: "pairing_not_expired",
	emit_inactive_pairing: "emit_inactive_pairing",
	emit_session_proposal: "emit_session_proposal",
	subscribing_to_pairing_topic: "subscribing_to_pairing_topic"
}, Ph = {
	no_wss_connection: "no_wss_connection",
	no_internet_connection: "no_internet_connection",
	malformed_pairing_uri: "malformed_pairing_uri",
	active_pairing_already_exists: "active_pairing_already_exists",
	subscribe_pairing_topic_failure: "subscribe_pairing_topic_failure",
	pairing_expired: "pairing_expired",
	proposal_expired: "proposal_expired",
	proposal_listener_not_found: "proposal_listener_not_found"
}, Fh = {
	session_approve_started: "session_approve_started",
	proposal_not_expired: "proposal_not_expired",
	session_namespaces_validation_success: "session_namespaces_validation_success",
	create_session_topic: "create_session_topic",
	subscribing_session_topic: "subscribing_session_topic",
	subscribe_session_topic_success: "subscribe_session_topic_success",
	publishing_session_approve: "publishing_session_approve",
	session_approve_publish_success: "session_approve_publish_success",
	store_session: "store_session",
	publishing_session_settle: "publishing_session_settle",
	session_settle_publish_success: "session_settle_publish_success",
	session_request_response_started: "session_request_response_started",
	session_request_response_validation_success: "session_request_response_validation_success",
	session_request_response_publish_started: "session_request_response_publish_started"
}, Ih = {
	no_internet_connection: "no_internet_connection",
	no_wss_connection: "no_wss_connection",
	proposal_expired: "proposal_expired",
	subscribe_session_topic_failure: "subscribe_session_topic_failure",
	session_approve_publish_failure: "session_approve_publish_failure",
	session_settle_publish_failure: "session_settle_publish_failure",
	session_approve_namespace_validation_failure: "session_approve_namespace_validation_failure",
	proposal_not_found: "proposal_not_found",
	session_request_response_validation_failure: "session_request_response_validation_failure",
	session_request_response_publish_failure: "session_request_response_publish_failure"
}, Lh = {
	authenticated_session_approve_started: "authenticated_session_approve_started",
	authenticated_session_not_expired: "authenticated_session_not_expired",
	chains_caip2_compliant: "chains_caip2_compliant",
	chains_evm_compliant: "chains_evm_compliant",
	create_authenticated_session_topic: "create_authenticated_session_topic",
	cacaos_verified: "cacaos_verified",
	store_authenticated_session: "store_authenticated_session",
	subscribing_authenticated_session_topic: "subscribing_authenticated_session_topic",
	subscribe_authenticated_session_topic_success: "subscribe_authenticated_session_topic_success",
	publishing_authenticated_session_approve: "publishing_authenticated_session_approve",
	authenticated_session_approve_publish_success: "authenticated_session_approve_publish_success"
}, Rh = {
	no_internet_connection: "no_internet_connection",
	no_wss_connection: "no_wss_connection",
	missing_session_authenticate_request: "missing_session_authenticate_request",
	session_authenticate_request_expired: "session_authenticate_request_expired",
	chains_caip2_compliant_failure: "chains_caip2_compliant_failure",
	chains_evm_compliant_failure: "chains_evm_compliant_failure",
	invalid_cacao: "invalid_cacao",
	subscribe_authenticated_session_topic_failure: "subscribe_authenticated_session_topic_failure",
	authenticated_session_approve_publish_failure: "authenticated_session_approve_publish_failure",
	authenticated_session_pending_request_not_found: "authenticated_session_pending_request_not_found"
}, zh = .1, Bh = "event-client", Vh = "https://pulse.walletconnect.org/batch";
function Hh(e, t) {
	if (e.length >= 255) throw TypeError("Alphabet too long");
	for (var n = /* @__PURE__ */ new Uint8Array(256), r = 0; r < n.length; r++) n[r] = 255;
	for (var i = 0; i < e.length; i++) {
		var a = e.charAt(i), o = a.charCodeAt(0);
		if (n[o] !== 255) throw TypeError(a + " is ambiguous");
		n[o] = i;
	}
	var s = e.length, c = e.charAt(0), l = Math.log(s) / Math.log(256), u = Math.log(256) / Math.log(s);
	function d(t) {
		if (t instanceof Uint8Array || (ArrayBuffer.isView(t) ? t = new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : Array.isArray(t) && (t = Uint8Array.from(t))), !(t instanceof Uint8Array)) throw TypeError("Expected Uint8Array");
		if (t.length === 0) return "";
		for (var n = 0, r = 0, i = 0, a = t.length; i !== a && t[i] === 0;) i++, n++;
		for (var o = (a - i) * u + 1 >>> 0, l = new Uint8Array(o); i !== a;) {
			for (var d = t[i], f = 0, p = o - 1; (d !== 0 || f < r) && p !== -1; p--, f++) d += 256 * l[p] >>> 0, l[p] = d % s >>> 0, d = d / s >>> 0;
			if (d !== 0) throw Error("Non-zero carry");
			r = f, i++;
		}
		for (var m = o - r; m !== o && l[m] === 0;) m++;
		for (var h = c.repeat(n); m < o; ++m) h += e.charAt(l[m]);
		return h;
	}
	function f(e) {
		if (typeof e != "string") throw TypeError("Expected String");
		if (e.length === 0) return /* @__PURE__ */ new Uint8Array();
		var t = 0;
		if (e[t] !== " ") {
			for (var r = 0, i = 0; e[t] === c;) r++, t++;
			for (var a = (e.length - t) * l + 1 >>> 0, o = new Uint8Array(a); e[t];) {
				var u = n[e.charCodeAt(t)];
				if (u === 255) return;
				for (var d = 0, f = a - 1; (u !== 0 || d < i) && f !== -1; f--, d++) u += s * o[f] >>> 0, o[f] = u % 256 >>> 0, u = u / 256 >>> 0;
				if (u !== 0) throw Error("Non-zero carry");
				i = d, t++;
			}
			if (e[t] !== " ") {
				for (var p = a - i; p !== a && o[p] === 0;) p++;
				for (var m = new Uint8Array(r + (a - p)), h = r; p !== a;) m[h++] = o[p++];
				return m;
			}
		}
	}
	function p(e) {
		var n = f(e);
		if (n) return n;
		throw Error(`Non-${t} character`);
	}
	return {
		encode: d,
		decodeUnsafe: f,
		decode: p
	};
}
var Uh = Hh, Wh = (e) => {
	if (e instanceof Uint8Array && e.constructor.name === "Uint8Array") return e;
	if (e instanceof ArrayBuffer) return new Uint8Array(e);
	if (ArrayBuffer.isView(e)) return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
	throw Error("Unknown type, must be binary type");
}, Gh = (e) => new TextEncoder().encode(e), Kh = (e) => new TextDecoder().decode(e), qh = class {
	constructor(e, t, n) {
		this.name = e, this.prefix = t, this.baseEncode = n;
	}
	encode(e) {
		if (e instanceof Uint8Array) return `${this.prefix}${this.baseEncode(e)}`;
		throw Error("Unknown type, must be binary type");
	}
}, Jh = class {
	constructor(e, t, n) {
		if (this.name = e, this.prefix = t, t.codePointAt(0) === void 0) throw Error("Invalid prefix character");
		this.prefixCodePoint = t.codePointAt(0), this.baseDecode = n;
	}
	decode(e) {
		if (typeof e == "string") {
			if (e.codePointAt(0) !== this.prefixCodePoint) throw Error(`Unable to decode multibase string ${JSON.stringify(e)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);
			return this.baseDecode(e.slice(this.prefix.length));
		}
		throw Error("Can only multibase decode strings");
	}
	or(e) {
		return Xh(this, e);
	}
}, Yh = class {
	constructor(e) {
		this.decoders = e;
	}
	or(e) {
		return Xh(this, e);
	}
	decode(e) {
		let t = e[0], n = this.decoders[t];
		if (n) return n.decode(e);
		throw RangeError(`Unable to decode multibase string ${JSON.stringify(e)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
	}
}, Xh = (e, t) => new Yh({
	...e.decoders || { [e.prefix]: e },
	...t.decoders || { [t.prefix]: t }
}), Zh = class {
	constructor(e, t, n, r) {
		this.name = e, this.prefix = t, this.baseEncode = n, this.baseDecode = r, this.encoder = new qh(e, t, n), this.decoder = new Jh(e, t, r);
	}
	encode(e) {
		return this.encoder.encode(e);
	}
	decode(e) {
		return this.decoder.decode(e);
	}
}, Qh = ({ name: e, prefix: t, encode: n, decode: r }) => new Zh(e, t, n, r), $h = ({ prefix: e, name: t, alphabet: n }) => {
	let { encode: r, decode: i } = Uh(n, t);
	return Qh({
		prefix: e,
		name: t,
		encode: r,
		decode: (e) => Wh(i(e))
	});
}, eg = (e, t, n, r) => {
	let i = {};
	for (let e = 0; e < t.length; ++e) i[t[e]] = e;
	let a = e.length;
	for (; e[a - 1] === "=";) --a;
	let o = new Uint8Array(a * n / 8 | 0), s = 0, c = 0, l = 0;
	for (let t = 0; t < a; ++t) {
		let a = i[e[t]];
		if (a === void 0) throw SyntaxError(`Non-${r} character`);
		c = c << n | a, s += n, s >= 8 && (s -= 8, o[l++] = 255 & c >> s);
	}
	if (s >= n || 255 & c << 8 - s) throw SyntaxError("Unexpected end of data");
	return o;
}, tg = (e, t, n) => {
	let r = t[t.length - 1] === "=", i = (1 << n) - 1, a = "", o = 0, s = 0;
	for (let r = 0; r < e.length; ++r) for (s = s << 8 | e[r], o += 8; o > n;) o -= n, a += t[i & s >> o];
	if (o && (a += t[i & s << n - o]), r) for (; a.length * n & 7;) a += "=";
	return a;
}, ng = ({ name: e, prefix: t, bitsPerChar: n, alphabet: r }) => Qh({
	prefix: t,
	name: e,
	encode(e) {
		return tg(e, r, n);
	},
	decode(t) {
		return eg(t, r, n, e);
	}
}), rg = Qh({
	prefix: "\0",
	name: "identity",
	encode: (e) => Kh(e),
	decode: (e) => Gh(e)
}), ig = Object.freeze({
	__proto__: null,
	identity: rg
}), ag = ng({
	prefix: "0",
	name: "base2",
	alphabet: "01",
	bitsPerChar: 1
}), og = Object.freeze({
	__proto__: null,
	base2: ag
}), sg = ng({
	prefix: "7",
	name: "base8",
	alphabet: "01234567",
	bitsPerChar: 3
}), cg = Object.freeze({
	__proto__: null,
	base8: sg
}), lg = $h({
	prefix: "9",
	name: "base10",
	alphabet: "0123456789"
}), ug = Object.freeze({
	__proto__: null,
	base10: lg
}), dg = ng({
	prefix: "f",
	name: "base16",
	alphabet: "0123456789abcdef",
	bitsPerChar: 4
}), fg = ng({
	prefix: "F",
	name: "base16upper",
	alphabet: "0123456789ABCDEF",
	bitsPerChar: 4
}), pg = Object.freeze({
	__proto__: null,
	base16: dg,
	base16upper: fg
}), mg = ng({
	prefix: "b",
	name: "base32",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567",
	bitsPerChar: 5
}), hg = ng({
	prefix: "B",
	name: "base32upper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
	bitsPerChar: 5
}), gg = ng({
	prefix: "c",
	name: "base32pad",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
	bitsPerChar: 5
}), _g = ng({
	prefix: "C",
	name: "base32padupper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
	bitsPerChar: 5
}), vg = ng({
	prefix: "v",
	name: "base32hex",
	alphabet: "0123456789abcdefghijklmnopqrstuv",
	bitsPerChar: 5
}), yg = ng({
	prefix: "V",
	name: "base32hexupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
	bitsPerChar: 5
}), bg = ng({
	prefix: "t",
	name: "base32hexpad",
	alphabet: "0123456789abcdefghijklmnopqrstuv=",
	bitsPerChar: 5
}), xg = ng({
	prefix: "T",
	name: "base32hexpadupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
	bitsPerChar: 5
}), Sg = ng({
	prefix: "h",
	name: "base32z",
	alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
	bitsPerChar: 5
}), Cg = Object.freeze({
	__proto__: null,
	base32: mg,
	base32upper: hg,
	base32pad: gg,
	base32padupper: _g,
	base32hex: vg,
	base32hexupper: yg,
	base32hexpad: bg,
	base32hexpadupper: xg,
	base32z: Sg
}), wg = $h({
	prefix: "k",
	name: "base36",
	alphabet: "0123456789abcdefghijklmnopqrstuvwxyz"
}), Tg = $h({
	prefix: "K",
	name: "base36upper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
}), Eg = Object.freeze({
	__proto__: null,
	base36: wg,
	base36upper: Tg
}), Dg = $h({
	name: "base58btc",
	prefix: "z",
	alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
}), Og = $h({
	name: "base58flickr",
	prefix: "Z",
	alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
}), kg = Object.freeze({
	__proto__: null,
	base58btc: Dg,
	base58flickr: Og
}), Ag = ng({
	prefix: "m",
	name: "base64",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
	bitsPerChar: 6
}), jg = ng({
	prefix: "M",
	name: "base64pad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	bitsPerChar: 6
}), Mg = ng({
	prefix: "u",
	name: "base64url",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
	bitsPerChar: 6
}), Ng = ng({
	prefix: "U",
	name: "base64urlpad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
	bitsPerChar: 6
}), Pg = Object.freeze({
	__proto__: null,
	base64: Ag,
	base64pad: jg,
	base64url: Mg,
	base64urlpad: Ng
}), Fg = Array.from("🚀🪐☄🛰🌌🌑🌒🌓🌔🌕🌖🌗🌘🌍🌏🌎🐉☀💻🖥💾💿😂❤😍🤣😊🙏💕😭😘👍😅👏😁🔥🥰💔💖💙😢🤔😆🙄💪😉☺👌🤗💜😔😎😇🌹🤦🎉💞✌✨🤷😱😌🌸🙌😋💗💚😏💛🙂💓🤩😄😀🖤😃💯🙈👇🎶😒🤭❣😜💋👀😪😑💥🙋😞😩😡🤪👊🥳😥🤤👉💃😳✋😚😝😴🌟😬🙃🍀🌷😻😓⭐✅🥺🌈😈🤘💦✔😣🏃💐☹🎊💘😠☝😕🌺🎂🌻😐🖕💝🙊😹🗣💫💀👑🎵🤞😛🔴😤🌼😫⚽🤙☕🏆🤫👈😮🙆🍻🍃🐶💁😲🌿🧡🎁⚡🌞🎈❌✊👋😰🤨😶🤝🚶💰🍓💢🤟🙁🚨💨🤬✈🎀🍺🤓😙💟🌱😖👶🥴▶➡❓💎💸⬇😨🌚🦋😷🕺⚠🙅😟😵👎🤲🤠🤧📌🔵💅🧐🐾🍒😗🤑🌊🤯🐷☎💧😯💆👆🎤🙇🍑❄🌴💣🐸💌📍🥀🤢👅💡💩👐📸👻🤐🤮🎼🥵🚩🍎🍊👼💍📣🥂"), Ig = Fg.reduce((e, t, n) => (e[n] = t, e), []), Lg = Fg.reduce((e, t, n) => (e[t.codePointAt(0)] = n, e), []);
function Rg(e) {
	return e.reduce((e, t) => (e += Ig[t], e), "");
}
function zg(e) {
	let t = [];
	for (let n of e) {
		let e = Lg[n.codePointAt(0)];
		if (e === void 0) throw Error(`Non-base256emoji character: ${n}`);
		t.push(e);
	}
	return new Uint8Array(t);
}
var Bg = Qh({
	prefix: "🚀",
	name: "base256emoji",
	encode: Rg,
	decode: zg
}), Vg = Object.freeze({
	__proto__: null,
	base256emoji: Bg
}), Hg = Kg, Ug = 128, Wg = -128, Gg = 2 ** 31;
function Kg(e, t, n) {
	t ||= [], n ||= 0;
	for (var r = n; e >= Gg;) t[n++] = e & 255 | Ug, e /= 128;
	for (; e & Wg;) t[n++] = e & 255 | Ug, e >>>= 7;
	return t[n] = e | 0, Kg.bytes = n - r + 1, t;
}
var qg = Xg, Jg = 128, Yg = 127;
function Xg(e, t) {
	var n = 0, t = t || 0, r = 0, i = t, a, o = e.length;
	do {
		if (i >= o) throw Xg.bytes = 0, /* @__PURE__ */ RangeError("Could not decode varint");
		a = e[i++], n += r < 28 ? (a & Yg) << r : (a & Yg) * 2 ** r, r += 7;
	} while (a >= Jg);
	return Xg.bytes = i - t, n;
}
var Zg = 128, Qg = 2 ** 14, $g = 2 ** 21, e_ = 2 ** 28, t_ = 2 ** 35, n_ = 2 ** 42, r_ = 2 ** 49, i_ = 2 ** 56, a_ = 2 ** 63, o_ = {
	encode: Hg,
	decode: qg,
	encodingLength: function(e) {
		return e < Zg ? 1 : e < Qg ? 2 : e < $g ? 3 : e < e_ ? 4 : e < t_ ? 5 : e < n_ ? 6 : e < r_ ? 7 : e < i_ ? 8 : e < a_ ? 9 : 10;
	}
}, s_ = (e, t, n = 0) => (o_.encode(e, t, n), t), c_ = (e) => o_.encodingLength(e), l_ = (e, t) => {
	let n = t.byteLength, r = c_(e), i = r + c_(n), a = new Uint8Array(i + n);
	return s_(e, a, 0), s_(n, a, r), a.set(t, i), new u_(e, n, t, a);
}, u_ = class {
	constructor(e, t, n, r) {
		this.code = e, this.size = t, this.digest = n, this.bytes = r;
	}
}, d_ = ({ name: e, code: t, encode: n }) => new f_(e, t, n), f_ = class {
	constructor(e, t, n) {
		this.name = e, this.code = t, this.encode = n;
	}
	digest(e) {
		if (e instanceof Uint8Array) {
			let t = this.encode(e);
			return t instanceof Uint8Array ? l_(this.code, t) : t.then((e) => l_(this.code, e));
		}
		throw Error("Unknown type, must be binary type");
	}
}, p_ = (e) => async (t) => new Uint8Array(await crypto.subtle.digest(e, t)), m_ = d_({
	name: "sha2-256",
	code: 18,
	encode: p_("SHA-256")
}), h_ = d_({
	name: "sha2-512",
	code: 19,
	encode: p_("SHA-512")
}), g_ = Object.freeze({
	__proto__: null,
	sha256: m_,
	sha512: h_
}), __ = 0, v_ = "identity", y_ = Wh, b_ = Object.freeze({
	__proto__: null,
	identity: {
		code: __,
		name: v_,
		encode: y_,
		digest: (e) => l_(__, y_(e))
	}
});
new TextEncoder(), new TextDecoder();
var x_ = {
	...ig,
	...og,
	...cg,
	...ug,
	...pg,
	...Cg,
	...Eg,
	...kg,
	...Pg,
	...Vg
};
({
	...g_,
	...b_
});
function S_(e) {
	return globalThis.Buffer == null ? e : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
function C_(e = 0) {
	return globalThis.Buffer != null && globalThis.Buffer.allocUnsafe != null ? S_(globalThis.Buffer.allocUnsafe(e)) : new Uint8Array(e);
}
function w_(e, t, n, r) {
	return {
		name: e,
		prefix: t,
		encoder: {
			name: e,
			prefix: t,
			encode: n
		},
		decoder: { decode: r }
	};
}
var T_ = w_("utf8", "u", (e) => "u" + new TextDecoder("utf8").decode(e), (e) => new TextEncoder().encode(e.substring(1))), E_ = w_("ascii", "a", (e) => {
	let t = "a";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return t;
}, (e) => {
	e = e.substring(1);
	let t = C_(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}), D_ = {
	utf8: T_,
	"utf-8": T_,
	hex: x_.base16,
	latin1: E_,
	ascii: E_,
	binary: E_,
	...x_
};
function O_(e, t = "utf8") {
	let n = D_[t];
	if (!n) throw Error(`Unsupported encoding "${t}"`);
	return (t === "utf8" || t === "utf-8") && globalThis.Buffer != null && globalThis.Buffer.from != null ? S_(globalThis.Buffer.from(e, "utf-8")) : n.decoder.decode(`${n.prefix}${e}`);
}
var k_ = Object.defineProperty, A_ = (e, t, n) => t in e ? k_(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, j_ = (e, t, n) => A_(e, typeof t == "symbol" ? t : t + "", n), M_ = class {
	constructor(e, t) {
		this.core = e, this.logger = t, j_(this, "keychain", /* @__PURE__ */ new Map()), j_(this, "name", oh), j_(this, "version", "0.3"), j_(this, "initialized", !1), j_(this, "storagePrefix", eh), j_(this, "init", async () => {
			if (!this.initialized) {
				let e = await this.getKeyChain();
				typeof e < "u" && (this.keychain = e), this.initialized = !0;
			}
		}), j_(this, "has", (e) => (this.isInitialized(), this.keychain.has(e))), j_(this, "set", async (e, t) => {
			this.isInitialized(), this.keychain.set(e, t), await this.persist();
		}), j_(this, "get", (e) => {
			this.isInitialized();
			let t = this.keychain.get(e);
			if (typeof t > "u") {
				let { message: t } = V("NO_MATCHING_KEY", `${this.name}: ${e}`);
				throw Error(t);
			}
			return t;
		}), j_(this, "del", async (e) => {
			this.isInitialized(), this.keychain.delete(e), await this.persist();
		}), this.core = e, this.logger = Pe(t, this.name);
	}
	get context() {
		return Oe(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	async setKeyChain(e) {
		await this.core.storage.setItem(this.storageKey, To(e));
	}
	async getKeyChain() {
		let e = await this.core.storage.getItem(this.storageKey);
		return typeof e < "u" ? Eo(e) : void 0;
	}
	async persist() {
		await this.setKeyChain(this.keychain);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, N_ = Object.defineProperty, P_ = (e, t, n) => t in e ? N_(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, F_ = (e, t, n) => P_(e, typeof t == "symbol" ? t : t + "", n), I_ = class {
	constructor(e, t, n) {
		this.core = e, this.logger = t, F_(this, "name", rh), F_(this, "keychain"), F_(this, "randomSessionIdentifier", Kf()), F_(this, "initialized", !1), F_(this, "clientId"), F_(this, "init", async () => {
			this.initialized ||= (await this.keychain.init(), !0);
		}), F_(this, "hasKeys", (e) => (this.isInitialized(), this.keychain.has(e))), F_(this, "getClientId", async () => {
			if (this.isInitialized(), this.clientId) return this.clientId;
			let e = await this.getClientSeed(), t = we(e), n = Me(t.publicKey);
			return this.clientId = n, n;
		}), F_(this, "generateKeyPair", () => {
			this.isInitialized();
			let e = Gf();
			return this.setPrivateKey(e.publicKey, e.privateKey);
		}), F_(this, "signJWT", async (e) => {
			this.isInitialized();
			let t = await this.getClientSeed(), n = we(t), r = this.randomSessionIdentifier;
			return await ke(r, e, ah, n);
		}), F_(this, "generateSharedKey", (e, t, n) => {
			this.isInitialized();
			let r = qf(this.getPrivateKey(e), t);
			return this.setSymKey(r, n);
		}), F_(this, "setSymKey", async (e, t) => {
			this.isInitialized();
			let n = t || Jf(e);
			return await this.keychain.set(n, e), n;
		}), F_(this, "deleteKeyPair", async (e) => {
			this.isInitialized(), await this.keychain.del(e);
		}), F_(this, "deleteSymKey", async (e) => {
			this.isInitialized(), await this.keychain.del(e);
		}), F_(this, "encode", async (e, t, n) => {
			this.isInitialized();
			let r = sp(n), i = te(t);
			if (lp(r)) return np(i, n?.encoding);
			if (cp(r)) {
				let t = r.senderPublicKey, n = r.receiverPublicKey;
				e = await this.generateSharedKey(t, n);
			}
			let a = this.getSymKey(e), { type: o, senderPublicKey: s } = r;
			return ep({
				type: o,
				symKey: a,
				message: i,
				senderPublicKey: s,
				encoding: n?.encoding
			});
		}), F_(this, "decode", async (e, t, n) => {
			this.isInitialized();
			let r = op(t, n);
			if (lp(r)) {
				let e = rp(t, n?.encoding);
				return oe(e);
			}
			if (cp(r)) {
				let t = r.receiverPublicKey, n = r.senderPublicKey;
				e = await this.generateSharedKey(t, n);
			}
			try {
				let r = tp({
					symKey: this.getSymKey(e),
					encoded: t,
					encoding: n?.encoding
				});
				return oe(r);
			} catch (t) {
				this.logger.error(`Failed to decode message from topic: '${e}', clientId: '${await this.getClientId()}'`), this.logger.error(t);
			}
		}), F_(this, "getPayloadType", (e, t = Rf) => Zf(ap({
			encoded: e,
			encoding: t
		}).type)), F_(this, "getPayloadSenderPublicKey", (e, t = Rf) => {
			let n = ap({
				encoded: e,
				encoding: t
			});
			return n.senderPublicKey ? Te(n.senderPublicKey, Lf) : void 0;
		}), this.core = e, this.logger = Pe(t, this.name), this.keychain = n || new M_(this.core, this.logger);
	}
	get context() {
		return Oe(this.logger);
	}
	async setPrivateKey(e, t) {
		return await this.keychain.set(e, t), e;
	}
	getPrivateKey(e) {
		return this.keychain.get(e);
	}
	async getClientSeed() {
		let e = "";
		try {
			e = this.keychain.get(ih);
		} catch {
			e = Kf(), await this.keychain.set(ih, e);
		}
		return O_(e, "base16");
	}
	getSymKey(e) {
		return this.keychain.get(e);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, L_ = Object.defineProperty, R_ = Object.defineProperties, z_ = Object.getOwnPropertyDescriptors, B_ = Object.getOwnPropertySymbols, V_ = Object.prototype.hasOwnProperty, H_ = Object.prototype.propertyIsEnumerable, U_ = (e, t, n) => t in e ? L_(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, W_ = (e, t) => {
	for (var n in t ||= {}) V_.call(t, n) && U_(e, n, t[n]);
	if (B_) for (var n of B_(t)) H_.call(t, n) && U_(e, n, t[n]);
	return e;
}, G_ = (e, t) => R_(e, z_(t)), K_ = (e, t, n) => U_(e, typeof t == "symbol" ? t : t + "", n), q_ = class extends kt {
	constructor(e, t) {
		super(e, t), this.logger = e, this.core = t, K_(this, "messages", /* @__PURE__ */ new Map()), K_(this, "messagesWithoutClientAck", /* @__PURE__ */ new Map()), K_(this, "name", sh), K_(this, "version", "0.3"), K_(this, "initialized", !1), K_(this, "storagePrefix", eh), K_(this, "init", async () => {
			if (!this.initialized) {
				this.logger.trace("Initialized");
				try {
					let e = await this.getRelayerMessages();
					typeof e < "u" && (this.messages = e);
					let t = await this.getRelayerMessagesWithoutClientAck();
					typeof t < "u" && (this.messagesWithoutClientAck = t), this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({
						type: "method",
						method: "restore",
						size: this.messages.size
					});
				} catch (e) {
					this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(e);
				} finally {
					this.initialized = !0;
				}
			}
		}), K_(this, "set", async (e, t, n) => {
			this.isInitialized();
			let r = Yf(t), i = this.messages.get(e);
			if (typeof i > "u" && (i = {}), typeof i[r] < "u") return r;
			if (i[r] = t, this.messages.set(e, i), n === hh.inbound) {
				let n = this.messagesWithoutClientAck.get(e) || {};
				this.messagesWithoutClientAck.set(e, G_(W_({}, n), { [r]: t }));
			}
			return await this.persist(), r;
		}), K_(this, "get", (e) => {
			this.isInitialized();
			let t = this.messages.get(e);
			return typeof t > "u" && (t = {}), t;
		}), K_(this, "getWithoutAck", (e) => {
			this.isInitialized();
			let t = {};
			for (let n of e) {
				let e = this.messagesWithoutClientAck.get(n) || {};
				t[n] = Object.values(e);
			}
			return t;
		}), K_(this, "has", (e, t) => (this.isInitialized(), typeof this.get(e)[Yf(t)] < "u")), K_(this, "ack", async (e, t) => {
			this.isInitialized();
			let n = this.messagesWithoutClientAck.get(e);
			if (typeof n > "u") return;
			let r = Yf(t);
			delete n[r], Object.keys(n).length === 0 ? this.messagesWithoutClientAck.delete(e) : this.messagesWithoutClientAck.set(e, n), await this.persist();
		}), K_(this, "del", async (e) => {
			this.isInitialized(), this.messages.delete(e), this.messagesWithoutClientAck.delete(e), await this.persist();
		}), this.logger = Pe(e, this.name), this.core = t;
	}
	get context() {
		return Oe(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get storageKeyWithoutClientAck() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name + "_withoutClientAck";
	}
	async setRelayerMessages(e) {
		await this.core.storage.setItem(this.storageKey, To(e));
	}
	async setRelayerMessagesWithoutClientAck(e) {
		await this.core.storage.setItem(this.storageKeyWithoutClientAck, To(e));
	}
	async getRelayerMessages() {
		let e = await this.core.storage.getItem(this.storageKey);
		return typeof e < "u" ? Eo(e) : void 0;
	}
	async getRelayerMessagesWithoutClientAck() {
		let e = await this.core.storage.getItem(this.storageKeyWithoutClientAck);
		return typeof e < "u" ? Eo(e) : void 0;
	}
	async persist() {
		await this.setRelayerMessages(this.messages), await this.setRelayerMessagesWithoutClientAck(this.messagesWithoutClientAck);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, J_ = Object.defineProperty, Y_ = Object.defineProperties, X_ = Object.getOwnPropertyDescriptors, Z_ = Object.getOwnPropertySymbols, Q_ = Object.prototype.hasOwnProperty, $_ = Object.prototype.propertyIsEnumerable, e1 = (e, t, n) => t in e ? J_(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, t1 = (e, t) => {
	for (var n in t ||= {}) Q_.call(t, n) && e1(e, n, t[n]);
	if (Z_) for (var n of Z_(t)) $_.call(t, n) && e1(e, n, t[n]);
	return e;
}, n1 = (e, t) => Y_(e, X_(t)), r1 = (e, t, n) => e1(e, typeof t == "symbol" ? t : t + "", n), i1 = class extends At {
	constructor(e, t) {
		super(e, t), this.relayer = e, this.logger = t, r1(this, "events", new bt.EventEmitter()), r1(this, "name", lh), r1(this, "queue", /* @__PURE__ */ new Map()), r1(this, "publishTimeout", (0, B.toMiliseconds)(B.ONE_MINUTE)), r1(this, "initialPublishTimeout", (0, B.toMiliseconds)(B.ONE_SECOND * 15)), r1(this, "needsTransportRestart", !1), r1(this, "publish", async (e, t, n) => {
			var r, i, a;
			this.logger.debug("Publishing Payload"), this.logger.trace({
				type: "method",
				method: "publish",
				params: {
					topic: e,
					message: t,
					opts: n
				}
			});
			let o = n?.ttl || ch, s = n?.prompt || !1, c = n?.tag || 0, l = n?.id || de().toString(), u = pp(fp().protocol), d = {
				id: l,
				method: n?.publishMethod || u.publish,
				params: t1({
					topic: e,
					message: t,
					ttl: o,
					prompt: s,
					tag: c,
					attestation: n?.attestation
				}, n?.tvf)
			}, f = `Failed to publish payload, please try again. id:${l} tag:${c}`;
			try {
				Qp(d.params?.prompt) && ((r = d.params) == null || delete r.prompt), Qp(d.params?.tag) && ((i = d.params) == null || delete i.tag);
				let a = new Promise(async (e) => {
					let t = ({ id: n }) => {
						d.id?.toString() === n.toString() && (this.removeRequestFromQueue(n), this.relayer.events.removeListener(fh.publish, t), e());
					};
					this.relayer.events.on(fh.publish, t);
					let r = Oo(new Promise((e, t) => {
						this.rpcPublish(d, n).then(e).catch((e) => {
							this.logger.warn(e, e?.message), t(e);
						});
					}), this.initialPublishTimeout, `Failed initial publish, retrying.... id:${l} tag:${c}`);
					try {
						await r, this.events.removeListener(fh.publish, t);
					} catch (e) {
						this.queue.set(l, {
							request: d,
							opts: n,
							attempt: 1
						}), this.logger.warn(e, e?.message);
					}
				});
				this.logger.trace({
					type: "method",
					method: "publish",
					params: {
						id: l,
						topic: e,
						message: t,
						opts: n
					}
				}), await Oo(a, this.publishTimeout, f);
			} catch (e) {
				if (this.logger.debug("Failed to Publish Payload"), this.logger.error(e), (a = n?.internal) != null && a.throwOnFailedPublish) throw e;
			} finally {
				this.queue.delete(l);
			}
		}), r1(this, "publishCustom", async (e) => {
			var t, n, r;
			this.logger.debug("Publishing custom payload"), this.logger.trace({
				type: "method",
				method: "publishCustom",
				params: e
			});
			let { payload: i, opts: a = {} } = e, { attestation: o, tvf: s, publishMethod: c, prompt: l, tag: u, ttl: d = B.FIVE_MINUTES } = a, f = a.id || de().toString(), p = pp(fp().protocol), m = c || p.publish, h = {
				id: f,
				method: m,
				params: t1(n1(t1({}, i), {
					ttl: d,
					prompt: l,
					tag: u,
					attestation: o
				}), s)
			}, g = `Failed to publish custom payload, please try again. id:${f} tag:${u}`;
			try {
				Qp(h.params?.prompt) && ((t = h.params) == null || delete t.prompt), Qp(h.params?.tag) && ((n = h.params) == null || delete n.tag);
				let e = new Promise(async (e) => {
					let t = ({ id: n }) => {
						h.id?.toString() === n.toString() && (this.removeRequestFromQueue(n), this.relayer.events.removeListener(fh.publish, t), e());
					};
					this.relayer.events.on(fh.publish, t);
					let n = Oo(new Promise((e, t) => {
						this.rpcPublish(h, a).then(e).catch((e) => {
							this.logger.warn(e, e?.message), t(e);
						});
					}), this.initialPublishTimeout, `Failed initial custom payload publish, retrying.... method:${m} id:${f} tag:${u}`);
					try {
						await n, this.events.removeListener(fh.publish, t);
					} catch (e) {
						this.queue.set(f, {
							request: h,
							opts: a,
							attempt: 1
						}), this.logger.warn(e, e?.message);
					}
				});
				this.logger.trace({
					type: "method",
					method: "publish",
					params: {
						id: f,
						payload: i,
						opts: a
					}
				}), await Oo(e, this.publishTimeout, g);
			} catch (e) {
				if (this.logger.debug("Failed to Publish Payload"), this.logger.error(e), (r = a?.internal) != null && r.throwOnFailedPublish) throw e;
			} finally {
				this.queue.delete(f);
			}
		}), r1(this, "on", (e, t) => {
			this.events.on(e, t);
		}), r1(this, "once", (e, t) => {
			this.events.once(e, t);
		}), r1(this, "off", (e, t) => {
			this.events.off(e, t);
		}), r1(this, "removeListener", (e, t) => {
			this.events.removeListener(e, t);
		}), this.relayer = e, this.logger = Pe(t, this.name), this.registerEventListeners();
	}
	get context() {
		return Oe(this.logger);
	}
	async rpcPublish(e, t) {
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "message",
			direction: "outgoing",
			request: e
		});
		let n = await this.relayer.request(e);
		return this.relayer.events.emit(fh.publish, t1(t1({}, e), t)), this.logger.debug("Successfully Published Payload"), n;
	}
	removeRequestFromQueue(e) {
		this.queue.delete(e);
	}
	checkQueue() {
		this.queue.forEach(async (e, t) => {
			let n = e.attempt + 1;
			this.queue.set(t, n1(t1({}, e), { attempt: n })), this.logger.warn({}, `Publisher: queue->publishing: ${e.request.id}, tag: ${e.request.params?.tag}, attempt: ${n}`), await this.rpcPublish(e.request, e.opts), this.logger.warn({}, `Publisher: queue->published: ${e.request.id}`);
		});
	}
	registerEventListeners() {
		this.relayer.core.heartbeat.on(De.pulse, () => {
			this.needsTransportRestart ? (this.needsTransportRestart = !1, this.relayer.events.emit(fh.connection_stalled)) : this.checkQueue();
		}), this.relayer.on(fh.message_ack, (e) => {
			this.removeRequestFromQueue(e.id.toString());
		});
	}
}, a1 = Object.defineProperty, o1 = (e, t, n) => t in e ? a1(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, s1 = (e, t, n) => o1(e, typeof t == "symbol" ? t : t + "", n), c1 = class {
	constructor() {
		s1(this, "map", /* @__PURE__ */ new Map()), s1(this, "set", (e, t) => {
			let n = this.get(e);
			this.exists(e, t) || this.map.set(e, [...n, t]);
		}), s1(this, "get", (e) => this.map.get(e) || []), s1(this, "exists", (e, t) => this.get(e).includes(t)), s1(this, "delete", (e, t) => {
			if (typeof t > "u") {
				this.map.delete(e);
				return;
			}
			if (!this.map.has(e)) return;
			let n = this.get(e);
			if (!this.exists(e, t)) return;
			let r = n.filter((e) => e !== t);
			r.length ? this.map.set(e, r) : this.map.delete(e);
		}), s1(this, "clear", () => {
			this.map.clear();
		});
	}
	get topics() {
		return Array.from(this.map.keys());
	}
}, l1 = Object.defineProperty, u1 = Object.defineProperties, d1 = Object.getOwnPropertyDescriptors, f1 = Object.getOwnPropertySymbols, p1 = Object.prototype.hasOwnProperty, m1 = Object.prototype.propertyIsEnumerable, h1 = (e, t, n) => t in e ? l1(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, g1 = (e, t) => {
	for (var n in t ||= {}) p1.call(t, n) && h1(e, n, t[n]);
	if (f1) for (var n of f1(t)) m1.call(t, n) && h1(e, n, t[n]);
	return e;
}, _1 = (e, t) => u1(e, d1(t)), q = (e, t, n) => h1(e, typeof t == "symbol" ? t : t + "", n), v1 = class extends Nt {
	constructor(e, t) {
		super(e, t), this.relayer = e, this.logger = t, q(this, "subscriptions", /* @__PURE__ */ new Map()), q(this, "topicMap", new c1()), q(this, "events", new bt.EventEmitter()), q(this, "name", vh), q(this, "version", "0.3"), q(this, "pending", /* @__PURE__ */ new Map()), q(this, "cached", []), q(this, "initialized", !1), q(this, "storagePrefix", eh), q(this, "subscribeTimeout", (0, B.toMiliseconds)(B.ONE_MINUTE)), q(this, "initialSubscribeTimeout", (0, B.toMiliseconds)(B.ONE_SECOND * 15)), q(this, "clientId"), q(this, "batchSubscribeTopicsLimit", 500), q(this, "init", async () => {
			this.initialized || (this.logger.trace("Initialized"), this.registerEventListeners(), await this.restore()), this.initialized = !0;
		}), q(this, "subscribe", async (e, t) => {
			var n;
			this.isInitialized(), this.logger.debug("Subscribing Topic"), this.logger.trace({
				type: "method",
				method: "subscribe",
				params: {
					topic: e,
					opts: t
				}
			});
			try {
				let r = fp(t), i = {
					topic: e,
					relay: r,
					transportType: t?.transportType
				};
				(n = t?.internal) != null && n.skipSubscribe || this.pending.set(e, i);
				let a = await this.rpcSubscribe(e, r, t);
				return typeof a == "string" && (this.onSubscribe(a, i), this.logger.debug("Successfully Subscribed Topic"), this.logger.trace({
					type: "method",
					method: "subscribe",
					params: {
						topic: e,
						opts: t
					}
				})), a;
			} catch (e) {
				throw this.logger.debug("Failed to Subscribe Topic"), this.logger.error(e), e;
			}
		}), q(this, "unsubscribe", async (e, t) => {
			this.isInitialized(), typeof t?.id < "u" ? await this.unsubscribeById(e, t.id, t) : await this.unsubscribeByTopic(e, t);
		}), q(this, "isSubscribed", (e) => new Promise((t) => {
			t(this.topicMap.topics.includes(e));
		})), q(this, "isKnownTopic", (e) => new Promise((t) => {
			t(this.topicMap.topics.includes(e) || this.pending.has(e) || this.cached.some((t) => t.topic === e));
		})), q(this, "on", (e, t) => {
			this.events.on(e, t);
		}), q(this, "once", (e, t) => {
			this.events.once(e, t);
		}), q(this, "off", (e, t) => {
			this.events.off(e, t);
		}), q(this, "removeListener", (e, t) => {
			this.events.removeListener(e, t);
		}), q(this, "start", async () => {
			await this.onConnect();
		}), q(this, "stop", async () => {
			await this.onDisconnect();
		}), q(this, "restart", async () => {
			await this.restore(), await this.onRestart();
		}), q(this, "checkPending", async () => {
			if (this.pending.size === 0 && (!this.initialized || !this.relayer.connected)) return;
			let e = [];
			this.pending.forEach((t) => {
				e.push(t);
			}), await this.batchSubscribe(e);
		}), q(this, "registerEventListeners", () => {
			this.relayer.core.heartbeat.on(De.pulse, async () => {
				await this.checkPending();
			}), this.events.on(_h.created, async (e) => {
				let t = _h.created;
				this.logger.info(`Emitting ${t}`), this.logger.debug({
					type: "event",
					event: t,
					data: e
				}), await this.persist();
			}), this.events.on(_h.deleted, async (e) => {
				let t = _h.deleted;
				this.logger.info(`Emitting ${t}`), this.logger.debug({
					type: "event",
					event: t,
					data: e
				}), await this.persist();
			});
		}), this.relayer = e, this.logger = Pe(t, this.name), this.clientId = "";
	}
	get context() {
		return Oe(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.relayer.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.subscriptions.size;
	}
	get ids() {
		return Array.from(this.subscriptions.keys());
	}
	get values() {
		return Array.from(this.subscriptions.values());
	}
	get topics() {
		return this.topicMap.topics;
	}
	get hasAnyTopics() {
		return this.topicMap.topics.length > 0 || this.pending.size > 0 || this.cached.length > 0 || this.subscriptions.size > 0;
	}
	hasSubscription(e, t) {
		let n = !1;
		try {
			n = this.getSubscription(e).topic === t;
		} catch {}
		return n;
	}
	reset() {
		this.cached = [], this.initialized = !0;
	}
	onDisable() {
		this.values.length > 0 && (this.cached = this.values), this.subscriptions.clear(), this.topicMap.clear();
	}
	async unsubscribeByTopic(e, t) {
		let n = this.topicMap.get(e);
		await Promise.all(n.map(async (n) => await this.unsubscribeById(e, n, t)));
	}
	async unsubscribeById(e, t, n) {
		this.logger.debug("Unsubscribing Topic"), this.logger.trace({
			type: "method",
			method: "unsubscribe",
			params: {
				topic: e,
				id: t,
				opts: n
			}
		});
		try {
			let r = fp(n);
			await this.restartToComplete({
				topic: e,
				id: t,
				relay: r
			}), await this.rpcUnsubscribe(e, t, r);
			let i = H("USER_DISCONNECTED", `${this.name}, ${e}`);
			await this.onUnsubscribe(e, t, i), this.logger.debug("Successfully Unsubscribed Topic"), this.logger.trace({
				type: "method",
				method: "unsubscribe",
				params: {
					topic: e,
					id: t,
					opts: n
				}
			});
		} catch (e) {
			throw this.logger.debug("Failed to Unsubscribe Topic"), this.logger.error(e), e;
		}
	}
	async rpcSubscribe(e, t, n) {
		var r;
		let i = await this.getSubscriptionId(e);
		if ((r = n?.internal) != null && r.skipSubscribe) return i;
		n && n?.transportType !== K.relay || await this.restartToComplete({
			topic: e,
			id: e,
			relay: t
		});
		let a = {
			method: pp(t.protocol).subscribe,
			params: { topic: e }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: a
		});
		let o = n?.internal?.throwOnFailedPublish;
		try {
			if (n?.transportType === K.link_mode) return setTimeout(() => {
				(this.relayer.connected || this.relayer.connecting) && this.relayer.request(a).catch((e) => this.logger.warn(e));
			}, (0, B.toMiliseconds)(B.ONE_SECOND)), i;
			let t = await Oo(new Promise(async (t) => {
				let n = (r) => {
					r.topic === e && (this.events.removeListener(_h.created, n), t(r.id));
				};
				this.events.on(_h.created, n);
				try {
					let r = await Oo(new Promise((e, t) => {
						this.relayer.request(a).catch((e) => {
							this.logger.warn(e, e?.message), t(e);
						}).then(e);
					}), this.initialSubscribeTimeout, `Subscribing to ${e} failed, please try again`);
					this.events.removeListener(_h.created, n), t(r);
				} catch {}
			}), this.subscribeTimeout, `Subscribing to ${e} failed, please try again`);
			if (!t && o) throw Error(`Subscribing to ${e} failed, please try again`);
			return t ? i : null;
		} catch (e) {
			if (this.logger.debug("Outgoing Relay Subscribe Payload stalled"), this.relayer.events.emit(fh.connection_stalled), o) throw e;
		}
		return null;
	}
	async rpcBatchSubscribe(e) {
		if (!e.length) return !0;
		let t = {
			method: pp(e[0].relay.protocol).batchSubscribe,
			params: { topics: e.map((e) => e.topic) }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: t
		});
		try {
			return await Oo(new Promise((e, n) => {
				this.relayer.request(t).then(e).catch((e) => {
					this.logger.warn(e), n(e);
				});
			}), this.subscribeTimeout, "rpcBatchSubscribe failed, please try again"), !0;
		} catch {
			return this.relayer.events.emit(fh.connection_stalled), !1;
		}
	}
	async rpcBatchFetchMessages(e) {
		if (!e.length) return;
		let t = {
			method: pp(e[0].relay.protocol).batchFetchMessages,
			params: { topics: e.map((e) => e.topic) }
		};
		this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: t
		});
		let n;
		try {
			n = await await Oo(new Promise((e, n) => {
				this.relayer.request(t).catch((e) => {
					this.logger.warn(e), n(e);
				}).then(e);
			}), this.subscribeTimeout, "rpcBatchFetchMessages failed, please try again");
		} catch {
			this.relayer.events.emit(fh.connection_stalled);
		}
		return n;
	}
	rpcUnsubscribe(e, t, n) {
		let r = {
			method: pp(n.protocol).unsubscribe,
			params: {
				topic: e,
				id: t
			}
		};
		return this.logger.debug("Outgoing Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "outgoing",
			request: r
		}), this.relayer.request(r);
	}
	onSubscribe(e, t) {
		this.setSubscription(e, _1(g1({}, t), { id: e })), this.pending.delete(t.topic);
	}
	onBatchSubscribe(e) {
		e.length && e.forEach((e) => {
			this.setSubscription(e.id, g1({}, e)), this.pending.delete(e.topic);
		});
	}
	async onUnsubscribe(e, t, n) {
		this.events.removeAllListeners(t), this.hasSubscription(t, e) && this.deleteSubscription(t, n), await this.relayer.messages.del(e);
	}
	async setRelayerSubscriptions(e) {
		await this.relayer.core.storage.setItem(this.storageKey, e);
	}
	async getRelayerSubscriptions() {
		return await this.relayer.core.storage.getItem(this.storageKey);
	}
	setSubscription(e, t) {
		this.logger.debug("Setting subscription"), this.logger.trace({
			type: "method",
			method: "setSubscription",
			id: e,
			subscription: t
		}), this.addSubscription(e, t);
	}
	addSubscription(e, t) {
		this.subscriptions.set(e, g1({}, t)), this.topicMap.set(t.topic, e), this.events.emit(_h.created, t);
	}
	getSubscription(e) {
		this.logger.debug("Getting subscription"), this.logger.trace({
			type: "method",
			method: "getSubscription",
			id: e
		});
		let t = this.subscriptions.get(e);
		if (!t) {
			let { message: t } = V("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw Error(t);
		}
		return t;
	}
	deleteSubscription(e, t) {
		this.logger.debug("Deleting subscription"), this.logger.trace({
			type: "method",
			method: "deleteSubscription",
			id: e,
			reason: t
		});
		let n = this.getSubscription(e);
		this.subscriptions.delete(e), this.topicMap.delete(n.topic, e), this.events.emit(_h.deleted, _1(g1({}, n), { reason: t }));
	}
	async persist() {
		await this.setRelayerSubscriptions(this.values), this.events.emit(_h.sync);
	}
	async onRestart() {
		if (this.cached.length) {
			let e = [...this.cached], t = Math.ceil(this.cached.length / this.batchSubscribeTopicsLimit);
			for (let n = 0; n < t; n++) {
				let t = e.splice(0, this.batchSubscribeTopicsLimit);
				await this.batchSubscribe(t);
			}
		}
		this.events.emit(_h.resubscribed);
	}
	async restore() {
		try {
			let e = await this.getRelayerSubscriptions();
			if (typeof e > "u" || !e.length) return;
			if (this.subscriptions.size && !e.every((e) => e.topic === this.subscriptions.get(e.id)?.topic)) {
				let { message: e } = V("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), this.logger.error(`${this.name}: ${JSON.stringify(this.values)}`), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored subscriptions for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				subscriptions: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore subscriptions for ${this.name}`), this.logger.error(e);
		}
	}
	async batchSubscribe(e) {
		if (e.length) {
			if (!await this.rpcBatchSubscribe(e)) {
				this.logger.warn(`Batch subscribe failed for ${e.length} topics, adding to pending for retry`), e.forEach((e) => {
					this.pending.set(e.topic, e);
				});
				return;
			}
			this.onBatchSubscribe(await Promise.all(e.map(async (e) => _1(g1({}, e), { id: await this.getSubscriptionId(e.topic) }))));
		}
	}
	async batchFetchMessages(e) {
		if (!e.length) return;
		this.logger.trace(`Fetching batch messages for ${e.length} subscriptions`);
		let t = await this.rpcBatchFetchMessages(e);
		t && t.messages && (await qo((0, B.toMiliseconds)(B.ONE_SECOND)), await this.relayer.handleBatchMessageEvents(t.messages));
	}
	async onConnect() {
		await this.restart(), this.reset();
	}
	onDisconnect() {
		this.onDisable();
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	async restartToComplete(e) {
		!this.relayer.connected && !this.relayer.connecting && (this.cached.push(e), await this.relayer.transportOpen());
	}
	async getClientId() {
		return this.clientId ||= await this.relayer.core.crypto.getClientId(), this.clientId;
	}
	async getSubscriptionId(e) {
		return Yf(e + await this.getClientId());
	}
}, y1 = Object.defineProperty, b1 = Object.getOwnPropertySymbols, x1 = Object.prototype.hasOwnProperty, S1 = Object.prototype.propertyIsEnumerable, C1 = (e, t, n) => t in e ? y1(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, w1 = (e, t) => {
	for (var n in t ||= {}) x1.call(t, n) && C1(e, n, t[n]);
	if (b1) for (var n of b1(t)) S1.call(t, n) && C1(e, n, t[n]);
	return e;
}, J = (e, t, n) => C1(e, typeof t == "symbol" ? t : t + "", n), T1 = class extends jt {
	constructor(e) {
		super(e), J(this, "protocol", "wc"), J(this, "version", 2), J(this, "core"), J(this, "logger"), J(this, "events", new bt.EventEmitter()), J(this, "provider"), J(this, "messages"), J(this, "subscriber"), J(this, "publisher"), J(this, "name", dh), J(this, "transportExplicitlyClosed", !1), J(this, "initialized", !1), J(this, "connectionAttemptInProgress", !1), J(this, "relayUrl"), J(this, "projectId"), J(this, "packageName"), J(this, "bundleId"), J(this, "hasExperiencedNetworkDisruption", !1), J(this, "pingTimeout"), J(this, "heartBeatTimeout", (0, B.toMiliseconds)(B.THIRTY_SECONDS + B.FIVE_SECONDS)), J(this, "reconnectTimeout"), J(this, "connectPromise"), J(this, "reconnectInProgress", !1), J(this, "requestsInFlight", []), J(this, "connectTimeout", (0, B.toMiliseconds)(B.ONE_SECOND * 15)), J(this, "stalledRestartInProgress", !1), J(this, "stalledRestartTimeout"), J(this, "stalledRestartBackoff", 0), J(this, "stalledRestartBaseInterval", (0, B.toMiliseconds)(B.ONE_SECOND * 2)), J(this, "stalledRestartMaxInterval", (0, B.toMiliseconds)(B.THIRTY_SECONDS)), J(this, "request", async (e) => {
			this.logger.debug("Publishing Request Payload");
			let t = e.id || de().toString();
			await this.toEstablishConnection();
			try {
				this.logger.trace({
					id: t,
					method: e.method,
					topic: e.params?.topic
				}, "relayer.request - publishing...");
				let n = `${t}:${e.params?.tag || ""}`;
				this.requestsInFlight.push(n);
				let r = await this.provider.request(e);
				return this.requestsInFlight = this.requestsInFlight.filter((e) => e !== n), r;
			} catch (e) {
				throw this.logger.debug(`Failed to Publish Request: ${t}`), e;
			}
		}), J(this, "resetPingTimeout", () => {
			lo() && (clearTimeout(this.pingTimeout), this.pingTimeout = setTimeout(() => {
				var e, t;
				try {
					this.logger.debug({}, "pingTimeout: Connection stalled, terminating..."), (t = (e = this.provider?.connection?.socket)?.terminate) == null || t.call(e);
				} catch (e) {
					this.logger.warn(e, e?.message);
				}
			}, this.heartBeatTimeout));
		}), J(this, "onPayloadHandler", (e) => {
			this.onProviderPayload(e), this.resetPingTimeout();
		}), J(this, "onConnectHandler", () => {
			this.logger.warn({}, "Relayer connected 🛜"), this.startPingTimeout(), this.events.emit(fh.connect);
		}), J(this, "onDisconnectHandler", () => {
			this.logger.warn({}, "Relayer disconnected 🛑"), this.requestsInFlight = [], this.onProviderDisconnect();
		}), J(this, "onProviderErrorHandler", (e) => {
			this.logger.fatal(`Fatal socket error: ${e.message}`), this.events.emit(fh.error, e), this.logger.fatal("Fatal socket error received, closing transport"), this.transportExplicitlyClosed = !0, clearTimeout(this.reconnectTimeout), this.reconnectTimeout = void 0, this.reconnectInProgress = !1, this.transportClose().catch((e) => this.logger.warn(e));
		}), J(this, "registerProviderListeners", () => {
			this.provider.on(ph.payload, this.onPayloadHandler), this.provider.on(ph.connect, this.onConnectHandler), this.provider.on(ph.disconnect, this.onDisconnectHandler), this.provider.on(ph.error, this.onProviderErrorHandler);
		}), this.core = e.core, this.logger = Qm({
			logger: e.logger ?? uh,
			name: this.name
		}), this.messages = new q_(this.logger, e.core), this.subscriber = new v1(this, this.logger), this.publisher = new i1(this, this.logger), this.projectId = e?.projectId, this.relayUrl = e?.relayUrl || "wss://relay.walletconnect.org", fo() ? this.packageName = go() : po() && (this.bundleId = go()), this.provider = {};
	}
	async init() {
		this.logger.trace("Initialized"), this.registerEventListeners(), await Promise.all([this.messages.init(), this.subscriber.init()]), this.initialized = !0, this.transportOpen().catch((e) => this.logger.warn(e, e?.message));
	}
	get context() {
		return Oe(this.logger);
	}
	get connected() {
		return this.provider?.connection?.socket?.readyState === 1 || !1;
	}
	get connecting() {
		return this.provider?.connection?.socket?.readyState === 0 || this.connectPromise !== void 0 || !1;
	}
	async publish(e, t, n) {
		this.isInitialized(), await this.publisher.publish(e, t, n), await this.recordMessageEvent({
			topic: e,
			message: t,
			publishedAt: Date.now(),
			transportType: K.relay
		}, hh.outbound);
	}
	async publishCustom(e) {
		this.isInitialized(), await this.publisher.publishCustom(e);
	}
	async subscribe(e, t) {
		this.isInitialized(), t != null && t.transportType && t?.transportType !== "relay" || await this.toEstablishConnection();
		let n = typeof t?.internal?.throwOnFailedPublish > "u" || t?.internal?.throwOnFailedPublish, r = this.subscriber.topicMap.get(e)?.[0] || "", i, a = (t) => {
			t.topic === e && (this.subscriber.off(_h.created, a), i());
		};
		return await Promise.all([new Promise((e) => {
			i = e, this.subscriber.on(_h.created, a);
		}), new Promise(async (i, a) => {
			r = await this.subscriber.subscribe(e, w1({ internal: { throwOnFailedPublish: n } }, t)).catch((e) => {
				n && a(e);
			}) || r, i();
		})]), r;
	}
	async unsubscribe(e, t) {
		this.isInitialized(), await this.subscriber.unsubscribe(e, t);
	}
	on(e, t) {
		this.events.on(e, t);
	}
	once(e, t) {
		this.events.once(e, t);
	}
	off(e, t) {
		this.events.off(e, t);
	}
	removeListener(e, t) {
		this.events.removeListener(e, t);
	}
	async transportDisconnect() {
		this.provider.disconnect && (this.hasExperiencedNetworkDisruption || this.connected) ? await Oo(this.provider.disconnect(), 2e3, "provider.disconnect()").catch(() => this.onProviderDisconnect()) : this.onProviderDisconnect();
	}
	async transportClose() {
		this.transportExplicitlyClosed = !0, clearTimeout(this.stalledRestartTimeout), this.stalledRestartInProgress = !1, this.stalledRestartBackoff = 0, await this.resetTransport();
	}
	async transportOpen(e) {
		if (!this.subscriber.hasAnyTopics) this.logger.info("Starting WS connection skipped because the client has no topics to work with.");
		else if (this.connectPromise ? (this.logger.debug({}, "Waiting for existing connection attempt to resolve..."), await this.connectPromise, this.logger.debug({}, "Existing connection attempt resolved")) : (this.connectPromise = new Promise(async (t, n) => {
			await this.connect(e).then(t).catch(n).finally(() => {
				this.connectPromise = void 0;
			});
		}), await this.connectPromise), !this.connected) throw Error(`Couldn't establish socket connection to the relay server: ${this.relayUrl}`);
	}
	async restartTransport(e) {
		this.logger.debug({}, "Restarting transport..."), !this.connectionAttemptInProgress && (this.relayUrl = e || this.relayUrl, await this.confirmOnlineStateOrThrow(), await this.resetTransport(), await this.transportOpen());
	}
	async resetTransport() {
		this.reconnectInProgress = !0, clearTimeout(this.reconnectTimeout), this.reconnectTimeout = void 0, await this.transportDisconnect(), await this.subscriber.stop(), this.reconnectInProgress = !1;
	}
	async confirmOnlineStateOrThrow() {
		if (!await Nm()) throw Error("No internet connection detected. Please restart your network and try again.");
	}
	async handleBatchMessageEvents(e) {
		if (e?.length === 0) {
			this.logger.trace("Batch message events is empty. Ignoring...");
			return;
		}
		let t = e.sort((e, t) => e.publishedAt - t.publishedAt);
		this.logger.debug(`Batch of ${t.length} message events sorted`);
		for (let e of t) try {
			await this.onMessageEvent(e);
		} catch (e) {
			this.logger.warn(e, "Error while processing batch message event: " + e?.message);
		}
		this.logger.trace(`Batch of ${t.length} message events processed`);
	}
	async onLinkMessageEvent(e, t) {
		let { topic: n } = e;
		if (!t.sessionExists) {
			let e = {
				topic: n,
				expiry: No(B.FIVE_MINUTES),
				relay: { protocol: "irn" },
				active: !1
			};
			await this.core.pairing.pairings.set(n, e);
		}
		this.events.emit(fh.message, e), await this.recordMessageEvent(e, hh.inbound);
	}
	async connect(e) {
		await this.confirmOnlineStateOrThrow(), e && e !== this.relayUrl && (this.relayUrl = e, await this.transportDisconnect()), this.connectionAttemptInProgress = !0, this.transportExplicitlyClosed = !1;
		let t = 1;
		for (; t < 6;) {
			try {
				if (this.transportExplicitlyClosed) break;
				this.logger.debug({}, `Connecting to ${this.relayUrl}, attempt: ${t}...`), await this.createProvider(), await new Promise(async (e, t) => {
					let n = () => {
						t(/* @__PURE__ */ Error("Connection interrupted while trying to connect"));
					};
					this.provider.once(ph.disconnect, n), await Oo(new Promise((e, t) => {
						this.provider.connect().then(e).catch(t);
					}), this.connectTimeout, `Socket stalled when trying to connect to ${this.relayUrl}`).catch((e) => {
						t(e);
					}).finally(() => {
						this.provider.off(ph.disconnect, n), clearTimeout(this.reconnectTimeout);
					}), await new Promise(async (e, n) => {
						let r = () => {
							t(/* @__PURE__ */ Error("Connection interrupted while trying to subscribe"));
						};
						this.provider.once(ph.disconnect, r), await this.subscriber.start().then(e).catch(n).finally(() => {
							this.provider.off(ph.disconnect, r);
						});
					}), this.hasExperiencedNetworkDisruption = !1, e();
				});
			} catch (e) {
				await this.subscriber.stop();
				let t = e;
				this.logger.warn({}, t.message), this.hasExperiencedNetworkDisruption = !0;
			} finally {
				this.connectionAttemptInProgress = !1;
			}
			if (this.connected) {
				this.logger.debug({}, `Connected to ${this.relayUrl} successfully on attempt: ${t}`);
				break;
			}
			await new Promise((e) => setTimeout(e, (0, B.toMiliseconds)(+t))), t++;
		}
	}
	startPingTimeout() {
		var e, t;
		if (lo()) try {
			(e = this.provider?.connection) != null && e.socket && ((t = this.provider?.connection?.socket) == null || t.on("ping", () => {
				this.resetPingTimeout();
			})), this.resetPingTimeout();
		} catch (e) {
			this.logger.warn(e, e?.message);
		}
	}
	async createProvider() {
		this.provider.connection && this.unregisterProviderListeners();
		let e = await this.core.crypto.signJWT(this.relayUrl);
		this.provider = new le(new Fe(Co({
			sdkVersion: mh,
			protocol: this.protocol,
			version: this.version,
			relayUrl: this.relayUrl,
			projectId: this.projectId,
			auth: e,
			useOnCloseEvent: !0,
			bundleId: this.bundleId,
			packageName: this.packageName
		}))), this.registerProviderListeners();
	}
	async recordMessageEvent(e, t) {
		let { topic: n, message: r } = e;
		await this.messages.set(n, r, t);
	}
	async shouldIgnoreMessageEvent(e) {
		let { topic: t, message: n } = e;
		if (!n || n.length === 0) return this.logger.warn(`Ignoring invalid/empty message: ${n}`), !0;
		if (!await this.subscriber.isKnownTopic(t)) return this.logger.warn(`Ignoring message for unknown topic ${t}`), !0;
		let r = this.messages.has(t, n);
		return r && this.logger.warn(`Ignoring duplicate message: ${n}`), r;
	}
	async onProviderPayload(e) {
		if (this.logger.debug("Incoming Relay Payload"), this.logger.trace({
			type: "payload",
			direction: "incoming",
			payload: e
		}), ne(e)) {
			if (!e.method.endsWith("_subscription")) return;
			let t = e.params, { topic: n, message: r, publishedAt: i, attestation: a } = t.data, o = {
				topic: n,
				message: r,
				publishedAt: i,
				transportType: K.relay,
				attestation: a
			};
			this.logger.debug("Emitting Relayer Payload"), this.logger.trace(w1({
				type: "event",
				event: t.id
			}, o)), this.events.emit(t.id, o), await this.acknowledgePayload(e), await this.onMessageEvent(o);
		} else ue(e) && this.events.emit(fh.message_ack, e);
	}
	async onMessageEvent(e) {
		await this.shouldIgnoreMessageEvent(e) || (await this.recordMessageEvent(e, hh.inbound), this.events.emit(fh.message, e));
	}
	async acknowledgePayload(e) {
		let t = ae(e.id, !0);
		await this.provider.connection.send(t);
	}
	unregisterProviderListeners() {
		this.provider.off(ph.payload, this.onPayloadHandler), this.provider.off(ph.connect, this.onConnectHandler), this.provider.off(ph.disconnect, this.onDisconnectHandler), this.provider.off(ph.error, this.onProviderErrorHandler), clearTimeout(this.pingTimeout);
	}
	async registerEventListeners() {
		let e = await Nm();
		Lm(async (t) => {
			e !== t && (e = t, t ? await this.transportOpen().catch((e) => this.logger.error(e, e?.message)) : (this.hasExperiencedNetworkDisruption = !0, await this.transportDisconnect(), this.transportExplicitlyClosed = !1));
		}), this.core.heartbeat.on(De.pulse, async () => {
			if (!this.transportExplicitlyClosed && !this.connected && Bm()) try {
				await this.confirmOnlineStateOrThrow(), await this.transportOpen();
			} catch (e) {
				this.logger.warn(e, e?.message);
			}
		}), this.events.on(fh.connection_stalled, () => {
			if (this.transportExplicitlyClosed || this.stalledRestartInProgress) return;
			this.stalledRestartInProgress = !0;
			let e = this.stalledRestartBackoff === 0 ? 0 : Math.min(2 ** (this.stalledRestartBackoff - 1) * this.stalledRestartBaseInterval, this.stalledRestartMaxInterval);
			this.stalledRestartBackoff++, this.logger.warn(`Connection stalled, restarting transport${e ? ` in ${e}ms` : ""}...`), this.stalledRestartTimeout = setTimeout(async () => {
				try {
					if (this.transportExplicitlyClosed) return;
					await this.restartTransport();
				} catch (e) {
					this.logger.error(e, e?.message);
				} finally {
					this.stalledRestartInProgress = !1;
				}
			}, e);
		});
	}
	async onProviderDisconnect() {
		clearTimeout(this.pingTimeout), this.events.emit(fh.disconnect), this.connectionAttemptInProgress = !1, !this.reconnectInProgress && (this.reconnectInProgress = !0, await this.subscriber.stop(), this.subscriber.hasAnyTopics && (this.transportExplicitlyClosed || (this.reconnectTimeout = setTimeout(async () => {
			await this.transportOpen().catch((e) => this.logger.error(e, e?.message)), this.reconnectTimeout = void 0, this.reconnectInProgress = !1;
		}, (0, B.toMiliseconds)(.1)))));
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	async toEstablishConnection() {
		if (await this.confirmOnlineStateOrThrow(), !this.connected) {
			if (this.connectPromise) {
				await this.connectPromise;
				return;
			}
			await this.connect();
		}
	}
};
function E1(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
function D1(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function O1(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
var k1 = "[object RegExp]", A1 = "[object String]", j1 = "[object Number]", M1 = "[object Boolean]", N1 = "[object Arguments]", P1 = "[object Symbol]", F1 = "[object Date]", I1 = "[object Map]", L1 = "[object Set]", R1 = "[object Array]", z1 = "[object Function]", B1 = "[object ArrayBuffer]", V1 = "[object Object]", H1 = "[object Error]", U1 = "[object DataView]", W1 = "[object Uint8Array]", G1 = "[object Uint8ClampedArray]", K1 = "[object Uint16Array]", q1 = "[object Uint32Array]", J1 = "[object BigUint64Array]", Y1 = "[object Int8Array]", X1 = "[object Int16Array]", Z1 = "[object Int32Array]", Q1 = "[object BigInt64Array]", $1 = "[object Float32Array]", e0 = "[object Float64Array]";
function t0(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype || Object.getPrototypeOf(t) === null ? Object.prototype.toString.call(e) === "[object Object]" : !1;
}
function n0(e, t, n) {
	return r0(e, t, void 0, void 0, void 0, void 0, n);
}
function r0(e, t, n, r, i, a, o) {
	let s = o(e, t, n, r, i, a);
	if (s !== void 0) return s;
	if (typeof e == typeof t) switch (typeof e) {
		case "bigint":
		case "string":
		case "boolean":
		case "symbol":
		case "undefined": return e === t;
		case "number": return e === t || Object.is(e, t);
		case "function": return e === t;
		case "object": return i0(e, t, a, o);
	}
	return i0(e, t, a, o);
}
function i0(e, t, n, r) {
	if (Object.is(e, t)) return !0;
	let i = O1(e), a = O1(t);
	if (i === N1 && (i = V1), a === N1 && (a = V1), i !== a) return !1;
	switch (i) {
		case A1: return e.toString() === t.toString();
		case j1: return E1(e.valueOf(), t.valueOf());
		case M1:
		case F1:
		case P1: return Object.is(e.valueOf(), t.valueOf());
		case k1: return e.source === t.source && e.flags === t.flags;
		case z1: return e === t;
	}
	n ??= /* @__PURE__ */ new Map();
	let o = n.get(e), s = n.get(t);
	if (o != null && s != null) return o === t;
	n.set(e, t), n.set(t, e);
	try {
		switch (i) {
			case I1:
				if (e.size !== t.size) return !1;
				for (let [i, a] of e.entries()) if (!t.has(i) || !r0(a, t.get(i), i, e, t, n, r)) return !1;
				return !0;
			case L1: {
				if (e.size !== t.size) return !1;
				let i = Array.from(e.values()), a = Array.from(t.values());
				for (let o = 0; o < i.length; o++) {
					let s = i[o], c = a.findIndex((i) => r0(s, i, void 0, e, t, n, r));
					if (c === -1) return !1;
					a.splice(c, 1);
				}
				return !0;
			}
			case R1:
			case W1:
			case G1:
			case K1:
			case q1:
			case J1:
			case Y1:
			case X1:
			case Z1:
			case Q1:
			case $1:
			case e0:
				if (typeof I < "u" && I.isBuffer(e) !== I.isBuffer(t) || e.length !== t.length) return !1;
				for (let i = 0; i < e.length; i++) if (!r0(e[i], t[i], i, e, t, n, r)) return !1;
				return !0;
			case B1: return e.byteLength === t.byteLength && i0(new Uint8Array(e), new Uint8Array(t), n, r);
			case U1: return e.byteLength !== t.byteLength || e.byteOffset !== t.byteOffset ? !1 : i0(new Uint8Array(e), new Uint8Array(t), n, r);
			case H1: return e.name === t.name && e.message === t.message;
			case V1: {
				if (!(i0(e.constructor, t.constructor, n, r) || t0(e) && t0(t))) return !1;
				let i = [...Object.keys(e), ...D1(e)], a = [...Object.keys(t), ...D1(t)];
				if (i.length !== a.length) return !1;
				for (let a = 0; a < i.length; a++) {
					let o = i[a], s = e[o];
					if (!Object.hasOwn(t, o) || !r0(s, t[o], o, e, t, n, r)) return !1;
				}
				return !0;
			}
			default: return !1;
		}
	} finally {
		n.delete(e), n.delete(t);
	}
}
function a0() {}
function o0(e, t) {
	return n0(e, t, a0);
}
var s0 = Object.defineProperty, c0 = Object.getOwnPropertySymbols, l0 = Object.prototype.hasOwnProperty, u0 = Object.prototype.propertyIsEnumerable, d0 = (e, t, n) => t in e ? s0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, f0 = (e, t) => {
	for (var n in t ||= {}) l0.call(t, n) && d0(e, n, t[n]);
	if (c0) for (var n of c0(t)) u0.call(t, n) && d0(e, n, t[n]);
	return e;
}, p0 = (e, t, n) => d0(e, typeof t == "symbol" ? t : t + "", n), m0 = class extends Mt {
	constructor(e, t, n, r = eh, i = void 0) {
		super(e, t, n, r), this.core = e, this.logger = t, this.name = n, p0(this, "map", /* @__PURE__ */ new Map()), p0(this, "version", "0.3"), p0(this, "cached", []), p0(this, "initialized", !1), p0(this, "getKey"), p0(this, "storagePrefix", eh), p0(this, "recentlyDeleted", []), p0(this, "recentlyDeletedLimit", 200), p0(this, "init", async () => {
			this.initialized ||= (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((e) => {
				this.getKey && e !== null && !Qp(e) ? this.map.set(this.getKey(e), e) : am(e) ? this.map.set(e.id, e) : om(e) && this.map.set(e.topic, e);
			}), this.cached = [], !0);
		}), p0(this, "set", async (e, t) => {
			this.isInitialized(), this.map.has(e) ? await this.update(e, t) : (this.logger.debug("Setting value"), this.logger.trace({
				type: "method",
				method: "set",
				key: e,
				value: t
			}), this.map.set(e, t), await this.persist());
		}), p0(this, "get", (e) => (this.isInitialized(), this.logger.debug("Getting value"), this.logger.trace({
			type: "method",
			method: "get",
			key: e
		}), this.getData(e))), p0(this, "getAll", (e) => (this.isInitialized(), e ? this.values.filter((t) => Object.keys(e).every((n) => o0(t[n], e[n]))) : this.values)), p0(this, "update", async (e, t) => {
			this.isInitialized(), this.logger.debug("Updating value"), this.logger.trace({
				type: "method",
				method: "update",
				key: e,
				update: t
			});
			let n = f0(f0({}, this.getData(e)), t);
			this.map.set(e, n), await this.persist();
		}), p0(this, "delete", async (e, t) => {
			this.isInitialized(), this.map.has(e) && (this.logger.debug("Deleting value"), this.logger.trace({
				type: "method",
				method: "delete",
				key: e,
				reason: t
			}), this.map.delete(e), this.addToRecentlyDeleted(e), await this.persist());
		}), this.logger = Pe(t, this.name), this.storagePrefix = r, this.getKey = i;
	}
	get context() {
		return Oe(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.map.size;
	}
	get keys() {
		return Array.from(this.map.keys());
	}
	get values() {
		return Array.from(this.map.values());
	}
	addToRecentlyDeleted(e) {
		this.recentlyDeleted.push(e), this.recentlyDeleted.length >= this.recentlyDeletedLimit && this.recentlyDeleted.splice(0, this.recentlyDeletedLimit / 2);
	}
	async setDataStore(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getDataStore() {
		return await this.core.storage.getItem(this.storageKey);
	}
	getData(e) {
		let t = this.map.get(e);
		if (!t) {
			if (this.recentlyDeleted.includes(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `Record was recently deleted - ${this.name}: ${e}`);
				throw this.logger.error(t), Error(t);
			}
			let { message: t } = V("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw this.logger.error(t), Error(t);
		}
		return t;
	}
	async persist() {
		await this.setDataStore(this.values);
	}
	async restore() {
		try {
			let e = await this.getDataStore();
			if (typeof e > "u" || !e.length) return;
			if (this.map.size) {
				let { message: e } = V("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored value for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				value: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore value for ${this.name}`), this.logger.error(e);
		}
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, h0 = Object.defineProperty, g0 = (e, t, n) => t in e ? h0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Y = (e, t, n) => g0(e, typeof t == "symbol" ? t : t + "", n), _0 = class {
	constructor(e, t) {
		this.core = e, this.logger = t, Y(this, "name", yh), Y(this, "version", "0.3"), Y(this, "events", new bt.default()), Y(this, "pairings"), Y(this, "initialized", !1), Y(this, "storagePrefix", eh), Y(this, "ignoredPayloadTypes", [1]), Y(this, "registeredMethods", []), Y(this, "init", async () => {
			this.initialized || (await this.pairings.init(), await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.initialized = !0, this.logger.trace("Initialized"));
		}), Y(this, "register", ({ methods: e }) => {
			this.isInitialized(), this.registeredMethods = [.../* @__PURE__ */ new Set([...this.registeredMethods, ...e])];
		}), Y(this, "create", async (e) => {
			this.isInitialized();
			let t = Kf(), n = await this.core.crypto.setSymKey(t), r = No(B.FIVE_MINUTES), i = { protocol: "irn" }, a = {
				topic: n,
				expiry: r,
				relay: i,
				active: !1,
				methods: e?.methods
			}, o = Dp({
				protocol: this.core.protocol,
				version: this.core.version,
				topic: n,
				symKey: t,
				relay: i,
				expiryTimestamp: r,
				methods: e?.methods
			});
			return this.events.emit(xh.create, a), this.core.expirer.set(n, r), await this.pairings.set(n, a), await this.core.relayer.subscribe(n, {
				transportType: e?.transportType,
				internal: e?.internal
			}), {
				topic: n,
				uri: o
			};
		}), Y(this, "pair", async (e) => {
			this.isInitialized();
			let t = this.core.eventClient.createEvent({ properties: {
				topic: e?.uri,
				trace: [Nh.pairing_started]
			} });
			this.isValidPair(e, t);
			let { topic: n, symKey: r, relay: i, expiryTimestamp: a, methods: o } = wp(e.uri);
			t.props.properties.topic = n, t.addTrace(Nh.pairing_uri_validation_success), t.addTrace(Nh.pairing_uri_not_expired);
			let s;
			if (this.pairings.keys.includes(n)) {
				if (s = this.pairings.get(n), t.addTrace(Nh.existing_pairing), s.active) throw t.setError(Ph.active_pairing_already_exists), /* @__PURE__ */ Error(`Pairing already exists: ${n}. Please try again with a new connection URI.`);
				t.addTrace(Nh.pairing_not_expired);
			}
			let c = a || No(B.FIVE_MINUTES), l = {
				topic: n,
				relay: i,
				expiry: c,
				active: !1,
				methods: o
			};
			this.core.expirer.set(n, c), await this.pairings.set(n, l), t.addTrace(Nh.store_new_pairing), e.activatePairing && await this.activate({ topic: n }), this.events.emit(xh.create, l), t.addTrace(Nh.emit_inactive_pairing), this.core.crypto.keychain.has(n) || await this.core.crypto.setSymKey(r, n), t.addTrace(Nh.subscribing_pairing_topic);
			try {
				await this.core.relayer.confirmOnlineStateOrThrow();
			} catch {
				t.setError(Ph.no_internet_connection);
			}
			try {
				await this.core.relayer.subscribe(n, { relay: i });
			} catch (e) {
				throw t.setError(Ph.subscribe_pairing_topic_failure), e;
			}
			return t.addTrace(Nh.subscribe_pairing_topic_success), l;
		}), Y(this, "activate", async ({ topic: e }) => {
			this.isInitialized();
			let t = No(B.FIVE_MINUTES);
			this.core.expirer.set(e, t), await this.pairings.update(e, {
				active: !0,
				expiry: t
			});
		}), Y(this, "ping", async (e) => {
			this.isInitialized(), await this.isValidPing(e), this.logger.warn("ping() is deprecated and will be removed in the next major release.");
			let { topic: t } = e;
			if (this.pairings.keys.includes(t)) {
				let e = await this.sendRequest(t, "wc_pairingPing", {}), { done: n, resolve: r, reject: i } = Do();
				this.events.once(U("pairing_ping", e), ({ error: e }) => {
					e ? i(e) : r();
				}), await n();
			}
		}), Y(this, "updateExpiry", async ({ topic: e, expiry: t }) => {
			this.isInitialized(), await this.pairings.update(e, { expiry: t });
		}), Y(this, "updateMetadata", async ({ topic: e, metadata: t }) => {
			this.isInitialized(), await this.pairings.update(e, { peerMetadata: t });
		}), Y(this, "getPairings", () => (this.isInitialized(), this.pairings.values)), Y(this, "disconnect", async (e) => {
			this.isInitialized(), await this.isValidDisconnect(e);
			let { topic: t } = e;
			this.pairings.keys.includes(t) && (await this.sendRequest(t, "wc_pairingDelete", H("USER_DISCONNECTED")), await this.deletePairing(t));
		}), Y(this, "formatUriFromPairing", (e) => {
			this.isInitialized();
			let { topic: t, relay: n, expiry: r, methods: i } = e, a = this.core.crypto.keychain.get(t);
			return Dp({
				protocol: this.core.protocol,
				version: this.core.version,
				topic: t,
				symKey: a,
				relay: n,
				expiryTimestamp: r,
				methods: i
			});
		}), Y(this, "sendRequest", async (e, t, n) => {
			let r = ie(t, n), i = await this.core.crypto.encode(e, r), a = bh[t].req;
			return this.core.history.set(e, r), this.core.relayer.publish(e, i, a), r.id;
		}), Y(this, "sendResult", async (e, t, n) => {
			let r = ae(e, n), i = await this.core.crypto.encode(t, r), a = bh[(await this.core.history.get(t, e)).request.method].res;
			await this.core.relayer.publish(t, i, a), await this.core.history.resolve(r);
		}), Y(this, "sendError", async (e, t, n) => {
			let r = me(e, n), i = await this.core.crypto.encode(t, r), a = (await this.core.history.get(t, e)).request.method, o = bh[a] ? bh[a].res : bh.unregistered_method.res;
			await this.core.relayer.publish(t, i, o), await this.core.history.resolve(r);
		}), Y(this, "deletePairing", async (e, t) => {
			await this.core.relayer.unsubscribe(e), await Promise.all([
				this.pairings.delete(e, H("USER_DISCONNECTED")),
				this.core.crypto.deleteSymKey(e),
				t ? Promise.resolve() : this.core.expirer.del(e)
			]);
		}), Y(this, "cleanup", async () => {
			let e = this.pairings.getAll().filter((e) => Po(e.expiry));
			await Promise.all(e.map((e) => this.deletePairing(e.topic)));
		}), Y(this, "onRelayEventRequest", async (e) => {
			let { topic: t, payload: n } = e;
			switch (n.method) {
				case "wc_pairingPing": return await this.onPairingPingRequest(t, n);
				case "wc_pairingDelete": return await this.onPairingDeleteRequest(t, n);
				default: return await this.onUnknownRpcMethodRequest(t, n);
			}
		}), Y(this, "onRelayEventResponse", async (e) => {
			let { topic: t, payload: n } = e, r = (await this.core.history.get(t, n.id)).request.method;
			return r === "wc_pairingPing" ? this.onPairingPingResponse(t, n) : this.onUnknownRpcMethodResponse(r);
		}), Y(this, "onPairingPingRequest", async (e, t) => {
			let { id: n } = t;
			try {
				this.isValidPing({ topic: e }), await this.sendResult(n, e, !0), this.events.emit(xh.ping, {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError(n, e, t), this.logger.error(t);
			}
		}), Y(this, "onPairingPingResponse", (e, t) => {
			let { id: n } = t;
			setTimeout(() => {
				fe(t) ? this.events.emit(U("pairing_ping", n), {}) : se(t) && this.events.emit(U("pairing_ping", n), { error: t.error });
			}, 500);
		}), Y(this, "onPairingDeleteRequest", async (e, t) => {
			let { id: n } = t;
			try {
				this.isValidDisconnect({ topic: e }), await this.deletePairing(e), this.events.emit(xh.delete, {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError(n, e, t), this.logger.error(t);
			}
		}), Y(this, "onUnknownRpcMethodRequest", async (e, t) => {
			let { id: n, method: r } = t;
			try {
				if (this.registeredMethods.includes(r)) return;
				let t = H("WC_METHOD_UNSUPPORTED", r);
				await this.sendError(n, e, t), this.logger.error(t);
			} catch (t) {
				await this.sendError(n, e, t), this.logger.error(t);
			}
		}), Y(this, "onUnknownRpcMethodResponse", (e) => {
			this.registeredMethods.includes(e) || this.logger.error(H("WC_METHOD_UNSUPPORTED", e));
		}), Y(this, "isValidPair", (e, t) => {
			var n;
			if (!bm(e)) {
				let { message: n } = V("MISSING_OR_INVALID", `pair() params: ${e}`);
				throw t.setError(Ph.malformed_pairing_uri), Error(n);
			}
			if (!im(e.uri)) {
				let { message: n } = V("MISSING_OR_INVALID", `pair() uri: ${e.uri}`);
				throw t.setError(Ph.malformed_pairing_uri), Error(n);
			}
			let r = wp(e?.uri);
			if (!((n = r?.relay) != null && n.protocol)) {
				let { message: e } = V("MISSING_OR_INVALID", "pair() uri#relay-protocol");
				throw t.setError(Ph.malformed_pairing_uri), Error(e);
			}
			if (!(r != null && r.symKey)) {
				let { message: e } = V("MISSING_OR_INVALID", "pair() uri#symKey");
				throw t.setError(Ph.malformed_pairing_uri), Error(e);
			}
			if (r != null && r.expiryTimestamp && (0, B.toMiliseconds)(r?.expiryTimestamp) < Date.now()) {
				t.setError(Ph.pairing_expired);
				let { message: e } = V("EXPIRED", "pair() URI has expired. Please try again with a new connection URI.");
				throw Error(e);
			}
		}), Y(this, "isValidPing", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `ping() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidPairingTopic(t);
		}), Y(this, "isValidDisconnect", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `disconnect() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidPairingTopic(t);
		}), Y(this, "isValidPairingTopic", async (e) => {
			if (!$p(e, !1)) {
				let { message: t } = V("MISSING_OR_INVALID", `pairing topic should be a string: ${e}`);
				throw Error(t);
			}
			if (!this.pairings.keys.includes(e)) {
				let { message: t } = V("NO_MATCHING_KEY", `pairing topic doesn't exist: ${e}`);
				throw Error(t);
			}
			if (Po(this.pairings.get(e).expiry)) {
				await this.deletePairing(e);
				let { message: t } = V("EXPIRED", `pairing topic: ${e}`);
				throw Error(t);
			}
		}), this.core = e, this.logger = Pe(t, this.name), this.pairings = new m0(this.core, this.logger, this.name, this.storagePrefix);
	}
	get context() {
		return Oe(this.logger);
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	registerRelayerEvents() {
		this.core.relayer.on(fh.message, async (e) => {
			let { topic: t, message: n, transportType: r } = e;
			if (this.pairings.keys.includes(t) && r !== K.link_mode && !this.ignoredPayloadTypes.includes(this.core.crypto.getPayloadType(n))) try {
				let e = await this.core.crypto.decode(t, n);
				ne(e) ? (this.core.history.set(t, e), await this.onRelayEventRequest({
					topic: t,
					payload: e
				})) : ue(e) && (await this.core.history.resolve(e), await this.onRelayEventResponse({
					topic: t,
					payload: e
				}), this.core.history.delete(t, e.id)), await this.core.relayer.messages.ack(t, n);
			} catch (e) {
				this.logger.error(e);
			}
		});
	}
	registerExpirerEvents() {
		this.core.expirer.on(Th.expired, async (e) => {
			let { topic: t } = Mo(e.target);
			t && this.pairings.keys.includes(t) && (await this.deletePairing(t, !0), this.events.emit(xh.expire, { topic: t }));
		});
	}
}, v0 = Object.defineProperty, y0 = (e, t, n) => t in e ? v0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, b0 = (e, t, n) => y0(e, typeof t == "symbol" ? t : t + "", n), x0 = class extends Ot {
	constructor(e, t) {
		super(e, t), this.core = e, this.logger = t, b0(this, "records", /* @__PURE__ */ new Map()), b0(this, "events", new bt.EventEmitter()), b0(this, "name", Ch), b0(this, "version", "0.3"), b0(this, "cached", []), b0(this, "initialized", !1), b0(this, "storagePrefix", eh), b0(this, "init", async () => {
			this.initialized ||= (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((e) => this.records.set(e.id, e)), this.cached = [], this.registerEventListeners(), !0);
		}), b0(this, "set", (e, t, n) => {
			if (this.isInitialized(), this.logger.debug("Setting JSON-RPC request history record"), this.logger.trace({
				type: "method",
				method: "set",
				topic: e,
				request: t,
				chainId: n
			}), this.records.has(t.id)) return;
			let r = {
				id: t.id,
				topic: e,
				request: {
					method: t.method,
					params: t.params || null
				},
				chainId: n,
				expiry: No(B.THIRTY_DAYS)
			};
			this.records.set(r.id, r), this.persist(), this.events.emit(Sh.created, r);
		}), b0(this, "resolve", async (e) => {
			if (this.isInitialized(), this.logger.debug("Updating JSON-RPC response history record"), this.logger.trace({
				type: "method",
				method: "update",
				response: e
			}), !this.records.has(e.id)) return;
			let t = await this.getRecord(e.id);
			typeof t.response > "u" && (t.response = se(e) ? { error: e.error } : { result: e.result }, this.records.set(t.id, t), this.persist(), this.events.emit(Sh.updated, t));
		}), b0(this, "get", async (e, t) => (this.isInitialized(), this.logger.debug("Getting record"), this.logger.trace({
			type: "method",
			method: "get",
			topic: e,
			id: t
		}), await this.getRecord(t))), b0(this, "delete", (e, t) => {
			this.isInitialized(), this.logger.debug("Deleting record"), this.logger.trace({
				type: "method",
				method: "delete",
				id: t
			}), this.values.forEach((n) => {
				if (n.topic === e) {
					if (typeof t < "u" && n.id !== t) return;
					this.records.delete(n.id), this.events.emit(Sh.deleted, n);
				}
			}), this.persist();
		}), b0(this, "exists", async (e, t) => (this.isInitialized(), this.records.has(t) ? (await this.getRecord(t)).topic === e : !1)), b0(this, "on", (e, t) => {
			this.events.on(e, t);
		}), b0(this, "once", (e, t) => {
			this.events.once(e, t);
		}), b0(this, "off", (e, t) => {
			this.events.off(e, t);
		}), b0(this, "removeListener", (e, t) => {
			this.events.removeListener(e, t);
		}), this.logger = Pe(t, this.name);
	}
	get context() {
		return Oe(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get size() {
		return this.records.size;
	}
	get keys() {
		return Array.from(this.records.keys());
	}
	get values() {
		return Array.from(this.records.values());
	}
	get pending() {
		let e = [];
		return this.values.forEach((t) => {
			if (typeof t.response < "u") return;
			let n = {
				topic: t.topic,
				request: ie(t.request.method, t.request.params, t.id),
				chainId: t.chainId
			};
			return e.push(n);
		}), e;
	}
	async setJsonRpcRecords(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getJsonRpcRecords() {
		return await this.core.storage.getItem(this.storageKey);
	}
	getRecord(e) {
		this.isInitialized();
		let t = this.records.get(e);
		if (!t) {
			let { message: t } = V("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw Error(t);
		}
		return t;
	}
	async persist() {
		await this.setJsonRpcRecords(this.values), this.events.emit(Sh.sync);
	}
	async restore() {
		try {
			let e = await this.getJsonRpcRecords();
			if (typeof e > "u" || !e.length) return;
			if (this.records.size) {
				let { message: e } = V("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				records: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(e);
		}
	}
	registerEventListeners() {
		this.events.on(Sh.created, (e) => {
			let t = Sh.created;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.events.on(Sh.updated, (e) => {
			let t = Sh.updated;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.events.on(Sh.deleted, (e) => {
			let t = Sh.deleted;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				record: e
			});
		}), this.core.heartbeat.on(De.pulse, () => {
			this.cleanup();
		});
	}
	cleanup() {
		try {
			this.isInitialized();
			let e = !1;
			this.records.forEach((t) => {
				(0, B.toMiliseconds)(t.expiry || 0) - Date.now() <= 0 && (this.logger.info(`Deleting expired history log: ${t.id}`), this.records.delete(t.id), this.events.emit(Sh.deleted, t, !1), e = !0);
			}), e && this.persist();
		} catch (e) {
			this.logger.warn(e);
		}
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, S0 = Object.defineProperty, C0 = (e, t, n) => t in e ? S0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, w0 = (e, t, n) => C0(e, typeof t == "symbol" ? t : t + "", n), T0 = class extends Pt {
	constructor(e, t) {
		super(e, t), this.core = e, this.logger = t, w0(this, "expirations", /* @__PURE__ */ new Map()), w0(this, "events", new bt.EventEmitter()), w0(this, "name", wh), w0(this, "version", "0.3"), w0(this, "cached", []), w0(this, "initialized", !1), w0(this, "storagePrefix", eh), w0(this, "init", async () => {
			this.initialized ||= (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((e) => this.expirations.set(e.target, e)), this.cached = [], this.registerEventListeners(), !0);
		}), w0(this, "has", (e) => {
			try {
				let t = this.formatTarget(e);
				return typeof this.getExpiration(t) < "u";
			} catch {
				return !1;
			}
		}), w0(this, "set", (e, t) => {
			this.isInitialized();
			let n = this.formatTarget(e), r = {
				target: n,
				expiry: t
			};
			this.expirations.set(n, r), this.checkExpiry(n, r), this.events.emit(Th.created, {
				target: n,
				expiration: r
			});
		}), w0(this, "get", (e) => {
			this.isInitialized();
			let t = this.formatTarget(e);
			return this.getExpiration(t);
		}), w0(this, "del", (e) => {
			if (this.isInitialized(), this.has(e)) {
				let t = this.formatTarget(e), n = this.getExpiration(t);
				this.expirations.delete(t), this.events.emit(Th.deleted, {
					target: t,
					expiration: n
				});
			}
		}), w0(this, "on", (e, t) => {
			this.events.on(e, t);
		}), w0(this, "once", (e, t) => {
			this.events.once(e, t);
		}), w0(this, "off", (e, t) => {
			this.events.off(e, t);
		}), w0(this, "removeListener", (e, t) => {
			this.events.removeListener(e, t);
		}), this.logger = Pe(t, this.name);
	}
	get context() {
		return Oe(this.logger);
	}
	get storageKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
	}
	get length() {
		return this.expirations.size;
	}
	get keys() {
		return Array.from(this.expirations.keys());
	}
	get values() {
		return Array.from(this.expirations.values());
	}
	formatTarget(e) {
		if (typeof e == "string") return Ao(e);
		if (typeof e == "number") return jo(e);
		let { message: t } = V("UNKNOWN_TYPE", `Target type: ${typeof e}`);
		throw Error(t);
	}
	async setExpirations(e) {
		await this.core.storage.setItem(this.storageKey, e);
	}
	async getExpirations() {
		return await this.core.storage.getItem(this.storageKey);
	}
	async persist() {
		await this.setExpirations(this.values), this.events.emit(Th.sync);
	}
	async restore() {
		try {
			let e = await this.getExpirations();
			if (typeof e > "u" || !e.length) return;
			if (this.expirations.size) {
				let { message: e } = V("RESTORE_WILL_OVERRIDE", this.name);
				throw this.logger.error(e), Error(e);
			}
			this.cached = e, this.logger.debug(`Successfully Restored expirations for ${this.name}`), this.logger.trace({
				type: "method",
				method: "restore",
				expirations: this.values
			});
		} catch (e) {
			this.logger.debug(`Failed to Restore expirations for ${this.name}`), this.logger.error(e);
		}
	}
	getExpiration(e) {
		let t = this.expirations.get(e);
		if (!t) {
			let { message: t } = V("NO_MATCHING_KEY", `${this.name}: ${e}`);
			throw this.logger.warn(t), Error(t);
		}
		return t;
	}
	checkExpiry(e, t) {
		let { expiry: n } = t;
		(0, B.toMiliseconds)(n) - Date.now() <= 0 && this.expire(e, t);
	}
	expire(e, t) {
		this.expirations.delete(e), this.events.emit(Th.expired, {
			target: e,
			expiration: t
		});
	}
	checkExpirations() {
		this.core.relayer.connected && this.expirations.forEach((e, t) => this.checkExpiry(t, e));
	}
	registerEventListeners() {
		this.core.heartbeat.on(De.pulse, () => this.checkExpirations()), this.events.on(Th.created, (e) => {
			let t = Th.created;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		}), this.events.on(Th.expired, (e) => {
			let t = Th.expired;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		}), this.events.on(Th.deleted, (e) => {
			let t = Th.deleted;
			this.logger.info(`Emitting ${t}`), this.logger.debug({
				type: "event",
				event: t,
				data: e
			}), this.persist();
		});
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
}, E0 = Object.defineProperty, D0 = (e, t, n) => t in e ? E0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, O0 = (e, t, n) => D0(e, typeof t == "symbol" ? t : t + "", n), k0 = class extends Ft {
	constructor(e, t, n) {
		super(e, t, n), this.core = e, this.logger = t, this.store = n, O0(this, "name", Eh), O0(this, "abortController"), O0(this, "isDevEnv"), O0(this, "verifyUrlV3", kh), O0(this, "storagePrefix", eh), O0(this, "version", 2), O0(this, "publicKey"), O0(this, "fetchPromise"), O0(this, "init", async () => {
			this.isDevEnv || (this.publicKey = await this.store.getItem(this.storeKey), this.publicKey && (0, B.toMiliseconds)(this.publicKey?.expiresAt) < Date.now() && (this.logger.debug("verify v2 public key expired"), await this.removePublicKey()));
		}), O0(this, "register", async (e) => {
			if (!mo() || this.isDevEnv) return;
			let t = window.location.origin, { id: n, decryptedId: r } = e, i = `${this.verifyUrlV3}/attestation?projectId=${this.core.projectId}&origin=${t}&id=${n}&decryptedId=${r}`;
			try {
				let e = (0, Wa.getDocument)(), t = this.startAbortTimer(B.ONE_SECOND * 5), r = await new Promise((r, a) => {
					let o = () => {
						window.removeEventListener("message", c), e.body.removeChild(s), a("attestation aborted");
					};
					this.abortController.signal.addEventListener("abort", o);
					let s = e.createElement("iframe");
					s.src = i, s.style.display = "none", s.addEventListener("error", o, { signal: this.abortController.signal });
					let c = (i) => {
						if (i.data && typeof i.data == "string") try {
							let a = JSON.parse(i.data);
							if (a.type === "verify_attestation") {
								if (Ee(a.attestation).payload.id !== n) return;
								clearInterval(t), e.body.removeChild(s), this.abortController.signal.removeEventListener("abort", o), window.removeEventListener("message", c), r(a.attestation === null ? "" : a.attestation);
							}
						} catch (e) {
							this.logger.warn(e);
						}
					};
					e.body.appendChild(s), window.addEventListener("message", c, { signal: this.abortController.signal });
				});
				return this.logger.debug(r, "jwt attestation"), r;
			} catch (e) {
				this.logger.warn(e);
			}
			return "";
		}), O0(this, "resolve", async (e) => {
			if (this.isDevEnv) return "";
			let { attestationId: t, hash: n, encryptedId: r } = e;
			if (t === "") {
				this.logger.debug("resolve: attestationId is empty, skipping");
				return;
			}
			if (t) {
				if (Ee(t).payload.id !== r) return;
				let e = await this.isValidJwtAttestation(t);
				if (e) {
					if (!e.isVerified) {
						this.logger.warn("resolve: jwt attestation: origin url not verified");
						return;
					}
					return e;
				}
			}
			if (!n) return;
			let i = this.getVerifyUrl(e?.verifyUrl);
			return this.fetchAttestation(n, i);
		}), O0(this, "fetchAttestation", async (e, t) => {
			this.logger.debug(`resolving attestation: ${e} from url: ${t}`);
			let n = this.startAbortTimer(B.ONE_SECOND * 5), r = await fetch(`${t}/attestation/${e}?v2Supported=true`, { signal: this.abortController.signal });
			return clearTimeout(n), r.status === 200 ? await r.json() : void 0;
		}), O0(this, "getVerifyUrl", (e) => {
			let t = e || "https://verify.walletconnect.org";
			return Ah.includes(t) || (this.logger.info(`verify url: ${t}, not included in trusted list, assigning default: https://verify.walletconnect.org`), t = "https://verify.walletconnect.org"), t;
		}), O0(this, "fetchPublicKey", async () => {
			try {
				this.logger.debug(`fetching public key from: ${this.verifyUrlV3}`);
				let e = this.startAbortTimer(B.FIVE_SECONDS), t = await fetch(`${this.verifyUrlV3}/public-key`, { signal: this.abortController.signal });
				return clearTimeout(e), await t.json();
			} catch (e) {
				this.logger.warn(e);
			}
		}), O0(this, "persistPublicKey", async (e) => {
			this.logger.debug(e, "persisting public key to local storage"), await this.store.setItem(this.storeKey, e), this.publicKey = e;
		}), O0(this, "removePublicKey", async () => {
			this.logger.debug("removing verify v2 public key from storage"), await this.store.removeItem(this.storeKey), this.publicKey = void 0;
		}), O0(this, "isValidJwtAttestation", async (e) => {
			let t = await this.getPublicKey();
			try {
				if (t) return this.validateAttestation(e, t);
			} catch (e) {
				this.logger.error(e), this.logger.warn("error validating attestation");
			}
			let n = await this.fetchAndPersistPublicKey();
			try {
				if (n) return this.validateAttestation(e, n);
			} catch (e) {
				this.logger.error(e), this.logger.warn("error validating attestation");
			}
		}), O0(this, "getPublicKey", async () => this.publicKey ? this.publicKey : await this.fetchAndPersistPublicKey()), O0(this, "fetchAndPersistPublicKey", async () => {
			if (this.fetchPromise) return await this.fetchPromise, this.publicKey;
			this.fetchPromise = new Promise(async (e) => {
				let t = await this.fetchPublicKey();
				t && (await this.persistPublicKey(t), e(t));
			});
			let e = await this.fetchPromise;
			return this.fetchPromise = void 0, e;
		}), O0(this, "validateAttestation", (e, t) => {
			let n = dp(e, t.publicKey), r = {
				hasExpired: (0, B.toMiliseconds)(n.exp) < Date.now(),
				payload: n
			};
			if (r.hasExpired) throw this.logger.warn("resolve: jwt attestation expired"), /* @__PURE__ */ Error("JWT attestation expired");
			return {
				origin: r.payload.origin,
				isScam: r.payload.isScam,
				isVerified: r.payload.isVerified
			};
		}), this.logger = Pe(t, this.name), this.abortController = new AbortController(), this.isDevEnv = Ho(), this.init();
	}
	get storeKey() {
		return this.storagePrefix + this.version + this.core.customStoragePrefix + "//verify:public:key";
	}
	get context() {
		return Oe(this.logger);
	}
	startAbortTimer(e) {
		return this.abortController = new AbortController(), setTimeout(() => this.abortController.abort(), (0, B.toMiliseconds)(e));
	}
}, A0 = Object.defineProperty, j0 = (e, t, n) => t in e ? A0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, M0 = (e, t, n) => j0(e, typeof t == "symbol" ? t : t + "", n), N0 = class extends It {
	constructor(e, t) {
		super(e, t), this.projectId = e, this.logger = t, M0(this, "context", jh), M0(this, "registerDeviceToken", async (e) => {
			let { clientId: t, token: n, notificationType: r, enableEncrypted: i = !1 } = e, a = `${Mh}/${this.projectId}/clients`;
			await fetch(a, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					client_id: t,
					type: r,
					token: n,
					always_raw: i
				})
			});
		}), this.logger = Pe(t, this.context);
	}
}, P0 = Object.defineProperty, F0 = Object.getOwnPropertySymbols, I0 = Object.prototype.hasOwnProperty, L0 = Object.prototype.propertyIsEnumerable, R0 = (e, t, n) => t in e ? P0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, z0 = (e, t) => {
	for (var n in t ||= {}) I0.call(t, n) && R0(e, n, t[n]);
	if (F0) for (var n of F0(t)) L0.call(t, n) && R0(e, n, t[n]);
	return e;
}, B0 = (e, t, n) => R0(e, typeof t == "symbol" ? t : t + "", n), V0 = class extends Lt {
	constructor(e, t, n = !0) {
		super(e, t, n), this.core = e, this.logger = t, B0(this, "context", Bh), B0(this, "storagePrefix", eh), B0(this, "storageVersion", zh), B0(this, "events", /* @__PURE__ */ new Map()), B0(this, "shouldPersist", !1), B0(this, "init", async () => {
			if (!Ho()) try {
				let e = {
					eventId: Vo(),
					timestamp: Date.now(),
					domain: this.getAppDomain(),
					props: {
						event: "INIT",
						type: "",
						properties: {
							client_id: await this.core.crypto.getClientId(),
							user_agent: So(this.core.relayer.protocol, this.core.relayer.version, mh)
						}
					}
				};
				await this.sendEvent([e]);
			} catch (e) {
				this.logger.warn(e);
			}
		}), B0(this, "createEvent", (e) => {
			let { event: t = "ERROR", type: n = "", properties: { topic: r, trace: i } } = e, a = Vo(), o = this.core.projectId || "", s = z0({
				eventId: a,
				timestamp: Date.now(),
				props: {
					event: t,
					type: n,
					properties: {
						topic: r,
						trace: i
					}
				},
				bundleId: o,
				domain: this.getAppDomain()
			}, this.setMethods(a));
			return this.telemetryEnabled && (this.events.set(a, s), this.shouldPersist = !0), s;
		}), B0(this, "getEvent", (e) => {
			let { eventId: t, topic: n } = e;
			if (t) return this.events.get(t);
			let r = Array.from(this.events.values()).find((e) => e.props.properties.topic === n);
			if (r) return z0(z0({}, r), this.setMethods(r.eventId));
		}), B0(this, "deleteEvent", (e) => {
			let { eventId: t } = e;
			this.events.delete(t), this.shouldPersist = !0;
		}), B0(this, "setEventListeners", () => {
			this.core.heartbeat.on(De.pulse, async () => {
				this.shouldPersist && await this.persist(), this.events.forEach((e) => {
					(0, B.fromMiliseconds)(Date.now()) - (0, B.fromMiliseconds)(e.timestamp) > 86400 && (this.events.delete(e.eventId), this.shouldPersist = !0);
				});
			});
		}), B0(this, "setMethods", (e) => ({
			addTrace: (t) => this.addTrace(e, t),
			setError: (t) => this.setError(e, t)
		})), B0(this, "addTrace", (e, t) => {
			let n = this.events.get(e);
			n && (n.props.properties.trace.push(t), this.events.set(e, n), this.shouldPersist = !0);
		}), B0(this, "setError", (e, t) => {
			let n = this.events.get(e);
			n && (n.props.type = t, n.timestamp = Date.now(), this.events.set(e, n), this.shouldPersist = !0);
		}), B0(this, "persist", async () => {
			await this.core.storage.setItem(this.storageKey, Array.from(this.events.values())), this.shouldPersist = !1;
		}), B0(this, "restore", async () => {
			try {
				let e = await this.core.storage.getItem(this.storageKey) || [];
				if (!e.length) return;
				e.forEach((e) => {
					this.events.set(e.eventId, z0(z0({}, e), this.setMethods(e.eventId)));
				});
			} catch (e) {
				this.logger.warn(e);
			}
		}), B0(this, "submit", async () => {
			if (!this.telemetryEnabled || this.events.size === 0) return;
			let e = [];
			for (let [t, n] of this.events) n.props.type && e.push(n);
			if (e.length !== 0) try {
				if ((await this.sendEvent(e)).ok) for (let t of e) this.events.delete(t.eventId), this.shouldPersist = !0;
			} catch (e) {
				this.logger.warn(e);
			}
		}), B0(this, "sendEvent", async (e) => {
			let t = this.getAppDomain() ? "" : "&sp=desktop";
			return await fetch(`${Vh}?projectId=${this.core.projectId}&st=events_sdk&sv=js-${mh}${t}`, {
				method: "POST",
				body: JSON.stringify(e)
			});
		}), B0(this, "getAppDomain", () => yo().url), this.logger = Pe(t, this.context), this.telemetryEnabled = n, n ? this.restore().then(async () => {
			await this.submit(), this.setEventListeners();
		}) : this.persist();
	}
	get storageKey() {
		return this.storagePrefix + this.storageVersion + this.core.customStoragePrefix + "//" + this.context;
	}
}, H0 = Object.defineProperty, U0 = Object.getOwnPropertySymbols, W0 = Object.prototype.hasOwnProperty, G0 = Object.prototype.propertyIsEnumerable, K0 = (e, t, n) => t in e ? H0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, q0 = (e, t) => {
	for (var n in t ||= {}) W0.call(t, n) && K0(e, n, t[n]);
	if (U0) for (var n of U0(t)) G0.call(t, n) && K0(e, n, t[n]);
	return e;
}, X = (e, t, n) => K0(e, typeof t == "symbol" ? t : t + "", n), J0 = class e extends wt {
	constructor(e) {
		var t;
		super(e), X(this, "protocol", "wc"), X(this, "version", 2), X(this, "name", $m), X(this, "relayUrl"), X(this, "projectId"), X(this, "customStoragePrefix"), X(this, "events", new bt.EventEmitter()), X(this, "logger"), X(this, "heartbeat"), X(this, "relayer"), X(this, "crypto"), X(this, "storage"), X(this, "history"), X(this, "expirer"), X(this, "pairing"), X(this, "verify"), X(this, "echoClient"), X(this, "linkModeSupportedApps"), X(this, "eventClient"), X(this, "initialized", !1), X(this, "logChunkController"), X(this, "on", (e, t) => this.events.on(e, t)), X(this, "once", (e, t) => this.events.once(e, t)), X(this, "off", (e, t) => this.events.off(e, t)), X(this, "removeListener", (e, t) => this.events.removeListener(e, t)), X(this, "dispatchEnvelope", ({ topic: e, message: t, sessionExists: n }) => {
			if (!e || !t) return;
			let r = {
				topic: e,
				message: t,
				publishedAt: Date.now(),
				transportType: K.link_mode
			};
			this.relayer.onLinkMessageEvent(r, { sessionExists: n });
		});
		let n = this.getGlobalCore(e?.customStoragePrefix);
		if (n) try {
			return this.customStoragePrefix = n.customStoragePrefix, this.logger = n.logger, this.heartbeat = n.heartbeat, this.crypto = n.crypto, this.history = n.history, this.expirer = n.expirer, this.storage = n.storage, this.relayer = n.relayer, this.pairing = n.pairing, this.verify = n.verify, this.echoClient = n.echoClient, this.linkModeSupportedApps = n.linkModeSupportedApps, this.eventClient = n.eventClient, this.initialized = n.initialized, this.logChunkController = n.logChunkController, n;
		} catch (e) {
			console.warn("Failed to copy global core", e);
		}
		this.projectId = e?.projectId, this.relayUrl = e?.relayUrl || "wss://relay.walletconnect.org", this.customStoragePrefix = e != null && e.customStoragePrefix ? `:${e.customStoragePrefix}` : "";
		let r = je({
			level: typeof e?.logger == "string" && e.logger ? e.logger : th.logger,
			name: $m
		}), { logger: i, chunkLoggerController: a } = Se({
			opts: r,
			maxSizeInBytes: e?.maxLogBlobSizeInBytes,
			loggerOverride: e?.logger
		});
		this.logChunkController = a, (t = this.logChunkController) != null && t.downloadLogsBlobInBrowser && (window.downloadLogsBlobInBrowser = async () => {
			var e, t;
			(e = this.logChunkController) != null && e.downloadLogsBlobInBrowser && ((t = this.logChunkController) == null || t.downloadLogsBlobInBrowser({ clientId: await this.crypto.getClientId() }));
		}), this.logger = Pe(i, this.name), this.heartbeat = new Ne(), this.crypto = new I_(this, this.logger, e?.keychain), this.history = new x0(this, this.logger), this.expirer = new T0(this, this.logger), this.storage = e != null && e.storage ? e.storage : new Ae(q0(q0({}, nh), e?.storageOptions)), this.relayer = new T1({
			core: this,
			logger: this.logger,
			relayUrl: this.relayUrl,
			projectId: this.projectId
		}), this.pairing = new _0(this, this.logger), this.verify = new k0(this, this.logger, this.storage), this.echoClient = new N0(this.projectId || "", this.logger), this.linkModeSupportedApps = [], this.eventClient = new V0(this, this.logger, e?.telemetryEnabled), this.setGlobalCore(this);
	}
	static async init(t) {
		let n = new e(t);
		await n.initialize();
		let r = await n.crypto.getClientId();
		return await n.storage.setItem(gh, r), n;
	}
	get context() {
		return Oe(this.logger);
	}
	async start() {
		this.initialized || await this.initialize();
	}
	async getLogsBlob() {
		return this.logChunkController?.logsToBlob({ clientId: await this.crypto.getClientId() });
	}
	async addLinkModeSupportedApp(e) {
		this.linkModeSupportedApps.includes(e) || (this.linkModeSupportedApps.push(e), await this.storage.setItem("WALLETCONNECT_LINK_MODE_APPS", this.linkModeSupportedApps));
	}
	async initialize() {
		this.logger.trace("Initialized");
		try {
			await this.crypto.init(), await this.history.init(), await this.expirer.init(), await this.relayer.init(), await this.heartbeat.init(), await this.pairing.init(), this.linkModeSupportedApps = await this.storage.getItem("WALLETCONNECT_LINK_MODE_APPS") || [], this.initialized = !0, this.logger.info("Core Initialization Success");
		} catch (e) {
			throw this.logger.warn(e, `Core Initialization Failure at epoch ${Date.now()}`), this.logger.error(e.message), e;
		}
	}
	getGlobalCore(e = "") {
		try {
			if (this.isGlobalCoreDisabled()) return;
			let t = `_walletConnectCore_${e}`, n = `${t}_count`;
			return globalThis[n] = (globalThis[n] || 0) + 1, globalThis[n] > 1 && console.warn(`WalletConnect Core is already initialized. This is probably a mistake and can lead to unexpected behavior. Init() was called ${globalThis[n]} times.`), globalThis[t];
		} catch (e) {
			console.warn("Failed to get global WalletConnect core", e);
			return;
		}
	}
	setGlobalCore(e) {
		try {
			if (this.isGlobalCoreDisabled()) return;
			let t = `_walletConnectCore_${e.opts?.customStoragePrefix || ""}`;
			globalThis[t] = e;
		} catch (e) {
			console.warn("Failed to set global WalletConnect core", e);
		}
	}
	isGlobalCoreDisabled() {
		try {
			return typeof he < "u" && he.env.DISABLE_GLOBAL_CORE === "true";
		} catch {
			return !0;
		}
	}
};
// node_modules/@reown/appkit/node_modules/@walletconnect/sign-client/dist/index.js
ee();
var Y0 = "client", X0 = `wc@2:${Y0}:`, Z0 = {
	name: Y0,
	logger: "error",
	controller: !1,
	relayUrl: "wss://relay.walletconnect.org"
}, Q0 = "WALLETCONNECT_DEEPLINK_CHOICE", $0 = "proposal", ev = "Proposal expired", tv = "session", nv = B.SEVEN_DAYS, rv = "engine", iv = {
	wc_sessionPropose: {
		req: {
			ttl: B.FIVE_MINUTES,
			prompt: !0,
			tag: 1100
		},
		res: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1101
		},
		reject: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1120
		},
		autoReject: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1121
		}
	},
	wc_sessionSettle: {
		req: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1102
		},
		res: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1103
		}
	},
	wc_sessionUpdate: {
		req: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1104
		},
		res: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1105
		}
	},
	wc_sessionExtend: {
		req: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1106
		},
		res: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1107
		}
	},
	wc_sessionRequest: {
		req: {
			ttl: B.FIVE_MINUTES * 3,
			prompt: !0,
			tag: 1108
		},
		res: {
			ttl: B.FIVE_MINUTES * 3,
			prompt: !1,
			tag: 1109
		}
	},
	wc_sessionEvent: {
		req: {
			ttl: B.FIVE_MINUTES,
			prompt: !0,
			tag: 1110
		},
		res: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1111
		}
	},
	wc_sessionDelete: {
		req: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1112
		},
		res: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1113
		}
	},
	wc_sessionPing: {
		req: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1114
		},
		res: {
			ttl: B.ONE_DAY,
			prompt: !1,
			tag: 1115
		}
	},
	wc_sessionAuthenticate: {
		req: {
			ttl: B.ONE_HOUR,
			prompt: !0,
			tag: 1116
		},
		res: {
			ttl: B.ONE_HOUR,
			prompt: !1,
			tag: 1117
		},
		reject: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1118
		},
		autoReject: {
			ttl: B.FIVE_MINUTES,
			prompt: !1,
			tag: 1119
		}
	}
}, av = {
	min: B.FIVE_MINUTES,
	max: B.SEVEN_DAYS
}, ov = {
	idle: "IDLE",
	active: "ACTIVE"
}, sv = {
	eth_sendTransaction: { key: "" },
	eth_sendRawTransaction: { key: "" },
	wallet_sendCalls: { key: "" },
	solana_signTransaction: { key: "signature" },
	solana_signAllTransactions: { key: "transactions" },
	solana_signAndSendTransaction: { key: "signature" },
	sui_signAndExecuteTransaction: { key: "digest" },
	sui_signTransaction: { key: "" },
	hedera_signAndExecuteTransaction: { key: "transactionId" },
	hedera_executeTransaction: { key: "transactionId" },
	near_signTransaction: { key: "" },
	near_signTransactions: { key: "" },
	tron_signTransaction: { key: "txID" },
	xrpl_signTransaction: { key: "" },
	xrpl_signTransactionFor: { key: "" },
	algo_signTxn: { key: "" },
	sendTransfer: { key: "txid" },
	stacks_stxTransfer: { key: "txId" },
	polkadot_signTransaction: { key: "" },
	cosmos_signDirect: { key: "" }
}, cv = "request", lv = [
	"wc_sessionPropose",
	"wc_sessionRequest",
	"wc_authRequest",
	"wc_sessionAuthenticate"
], uv = "auth", dv = "authKeys", fv = "pairingTopics", pv = "requests", mv = `wc@1.5:${uv}:`, hv = `${mv}:PUB_KEY`, gv = Object.defineProperty, _v = Object.defineProperties, vv = Object.getOwnPropertyDescriptors, yv = Object.getOwnPropertySymbols, bv = Object.prototype.hasOwnProperty, xv = Object.prototype.propertyIsEnumerable, Sv = (e, t, n) => t in e ? gv(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Z = (e, t) => {
	for (var n in t ||= {}) bv.call(t, n) && Sv(e, n, t[n]);
	if (yv) for (var n of yv(t)) xv.call(t, n) && Sv(e, n, t[n]);
	return e;
}, Cv = (e, t) => _v(e, vv(t)), Q = (e, t, n) => Sv(e, typeof t == "symbol" ? t : t + "", n), wv = class extends Ht {
	constructor(e) {
		super(e), Q(this, "name", rv), Q(this, "events", new bt.default()), Q(this, "initialized", !1), Q(this, "requestQueue", {
			state: ov.idle,
			queue: []
		}), Q(this, "sessionRequestQueue", {
			state: ov.idle,
			queue: []
		}), Q(this, "emittedSessionRequests", new Jo({ limit: 500 })), Q(this, "requestQueueDelay", B.ONE_SECOND), Q(this, "expectedPairingMethodMap", /* @__PURE__ */ new Map()), Q(this, "recentlyDeletedMap", /* @__PURE__ */ new Map()), Q(this, "recentlyDeletedLimit", 200), Q(this, "relayMessageCache", []), Q(this, "pendingSessions", /* @__PURE__ */ new Map()), Q(this, "init", async () => {
			this.initialized || (await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.registerPairingEvents(), await this.registerLinkModeListeners(), this.client.core.pairing.register({ methods: Object.keys(iv) }), this.initialized = !0, setTimeout(async () => {
				await this.processPendingMessageEvents(), this.sessionRequestQueue.queue = this.getPendingSessionRequests(), this.processSessionRequestQueue();
			}, (0, B.toMiliseconds)(this.requestQueueDelay)));
		}), Q(this, "connect", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			let t = Cv(Z({}, e), {
				requiredNamespaces: e.requiredNamespaces || {},
				optionalNamespaces: e.optionalNamespaces || {}
			});
			await this.isValidConnect(t), t.optionalNamespaces = Yp(t.requiredNamespaces, t.optionalNamespaces), t.requiredNamespaces = {};
			let { pairingTopic: n, requiredNamespaces: r, optionalNamespaces: i, sessionProperties: a, scopedProperties: o, relays: s, authentication: c, walletPay: l } = t, u = c?.[0]?.ttl || iv.wc_sessionPropose.req.ttl || B.FIVE_MINUTES;
			this.validateRequestExpiry(u);
			let d = n, f, p = !1;
			try {
				if (d) {
					let e = this.client.core.pairing.pairings.get(d);
					this.client.logger.warn("connect() with existing pairing topic is deprecated and will be removed in the next major release."), p = e.active;
				}
			} catch (e) {
				throw this.client.logger.error(`connect() -> pairing.get(${d}) failed`), e;
			}
			if (!d || !p) {
				let { topic: e, uri: t } = await this.client.core.pairing.create({ internal: { skipSubscribe: !0 } });
				d = e, f = t;
			}
			if (!d) {
				let { message: e } = V("NO_MATCHING_KEY", `connect() pairing topic: ${d}`);
				throw Error(e);
			}
			let m = await this.client.core.crypto.generateKeyPair(), h = No(u), g = Z(Cv(Z(Z({
				requiredNamespaces: r,
				optionalNamespaces: i,
				relays: s ?? [{ protocol: "irn" }],
				proposer: {
					publicKey: m,
					metadata: this.client.metadata
				},
				expiryTimestamp: h,
				pairingTopic: d
			}, a && { sessionProperties: a }), o && { scopedProperties: o }), { id: ce() }), (c || l) && { requests: {
				authentication: c?.map((e) => {
					let { domain: t, chains: n, nonce: r, uri: i, exp: a, nbf: o, type: s, statement: c, requestId: l, resources: u, signatureTypes: d } = e;
					return {
						domain: t,
						chains: n,
						nonce: r,
						type: s ?? "caip122",
						aud: i,
						version: "1",
						iat: (/* @__PURE__ */ new Date()).toISOString(),
						exp: a,
						nbf: o,
						statement: c,
						requestId: l,
						resources: u,
						signatureTypes: d
					};
				}),
				walletPay: l
			} }), _ = U("session_connect", g.id), { reject: v, resolve: y, done: b } = Do(u, ev), x = ({ id: e }) => {
				e === g.id && (this.client.events.off("proposal_expire", x), this.pendingSessions.delete(g.id), this.events.emit(_, { error: {
					message: "Proposal expired",
					code: 0
				} }));
			};
			return this.client.events.on("proposal_expire", x), this.events.once(_, ({ error: e, session: t }) => {
				this.client.events.off("proposal_expire", x), e ? v(e) : t && y(t);
			}), await this.setProposal(g.id, g), await this.sendProposeSession({
				proposal: g,
				publishOpts: {
					internal: { throwOnFailedPublish: !0 },
					tvf: { correlationId: g.id }
				}
			}).catch((e) => {
				throw this.deleteProposal(g.id), e;
			}), {
				uri: f,
				approval: b
			};
		}), Q(this, "pair", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				return await this.client.core.pairing.pair(e);
			} catch (e) {
				throw this.client.logger.error("pair() failed"), e;
			}
		}), Q(this, "approve", async (e) => {
			let t = this.client.core.eventClient.createEvent({ properties: {
				topic: (e?.id)?.toString(),
				trace: [Fh.session_approve_started]
			} });
			try {
				this.isInitialized(), await this.confirmOnlineStateOrThrow();
			} catch (e) {
				throw t.setError(Ih.no_internet_connection), e;
			}
			try {
				await this.isValidProposalId(e?.id);
			} catch (n) {
				throw this.client.logger.error(`approve() -> proposal.get(${e?.id}) failed`), t.setError(Ih.proposal_not_found), n;
			}
			try {
				await this.isValidApprove(e);
			} catch (e) {
				throw this.client.logger.error("approve() -> isValidApprove() failed"), t.setError(Ih.session_approve_namespace_validation_failure), e;
			}
			let { id: n, relayProtocol: r, namespaces: i, sessionProperties: a, scopedProperties: o, sessionConfig: s, proposalRequestsResponses: c } = e, l = this.client.proposal.get(n);
			this.client.core.eventClient.deleteEvent({ eventId: t.eventId });
			let { pairingTopic: u, proposer: d, requiredNamespaces: f, optionalNamespaces: p } = l, m = this.client.core.eventClient?.getEvent({ topic: u });
			m ||= this.client.core.eventClient?.createEvent({
				type: Fh.session_approve_started,
				properties: {
					topic: u,
					trace: [Fh.session_approve_started, Fh.session_namespaces_validation_success]
				}
			});
			let h = await this.client.core.crypto.generateKeyPair(), g = d.publicKey, _ = await this.client.core.crypto.generateSharedKey(h, g), v = Cv(Z(Z(Z({
				relay: { protocol: r ?? "irn" },
				namespaces: i,
				controller: {
					publicKey: h,
					metadata: this.client.metadata
				},
				expiry: No(nv)
			}, a && { sessionProperties: a }), o && { scopedProperties: o }), s && { sessionConfig: s }), { proposalRequestsResponses: c }), y = K.relay;
			m.addTrace(Fh.subscribing_session_topic);
			try {
				await this.client.core.relayer.subscribe(_, {
					transportType: y,
					internal: { skipSubscribe: !0 }
				});
			} catch (e) {
				throw m.setError(Ih.subscribe_session_topic_failure), e;
			}
			m.addTrace(Fh.subscribe_session_topic_success);
			let b = Cv(Z({}, v), {
				topic: _,
				requiredNamespaces: f,
				optionalNamespaces: p,
				pairingTopic: u,
				acknowledged: !1,
				self: v.controller,
				peer: {
					publicKey: d.publicKey,
					metadata: d.metadata
				},
				controller: h,
				transportType: K.relay,
				authentication: c?.authentication,
				walletPayResult: c?.walletPay
			});
			await this.client.session.set(_, b), m.addTrace(Fh.store_session);
			try {
				await this.sendApproveSession({
					sessionTopic: _,
					proposal: l,
					pairingProposalResponse: {
						relay: { protocol: r ?? "irn" },
						responderPublicKey: h
					},
					sessionSettleRequest: v,
					publishOpts: {
						internal: { throwOnFailedPublish: !0 },
						tvf: Z({ correlationId: n }, this.getTVFApproveParams(b))
					}
				}), m.addTrace(Fh.session_approve_publish_success);
			} catch (e) {
				throw this.client.logger.error(e), this.client.session.delete(_, H("USER_DISCONNECTED")), await this.client.core.relayer.unsubscribe(_), e;
			}
			return this.client.core.eventClient.deleteEvent({ eventId: m.eventId }), await this.client.core.pairing.updateMetadata({
				topic: u,
				metadata: d.metadata
			}), await this.deleteProposal(n), await this.client.core.pairing.activate({ topic: u }), await this.setExpiry(_, No(nv)), {
				topic: _,
				acknowledged: () => Promise.resolve(this.client.session.get(_))
			};
		}), Q(this, "reject", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidReject(e);
			} catch (e) {
				throw this.client.logger.error("reject() -> isValidReject() failed"), e;
			}
			let { id: t, reason: n } = e, r;
			try {
				r = this.client.proposal.get(t).pairingTopic;
			} catch (e) {
				throw this.client.logger.error(`reject() -> proposal.get(${t}) failed`), e;
			}
			r && await this.sendError({
				id: t,
				topic: r,
				error: n,
				rpcOpts: iv.wc_sessionPropose.reject
			}), await this.deleteProposal(t);
		}), Q(this, "update", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidUpdate(e);
			} catch (e) {
				throw this.client.logger.error("update() -> isValidUpdate() failed"), e;
			}
			let { topic: t, namespaces: n } = e, { done: r, resolve: i, reject: a } = Do(B.FIVE_MINUTES, "Session update request expired without receiving any acknowledgement"), o = ce(), s = de().toString(), c = this.client.session.get(t).namespaces;
			return this.events.once(U("session_update", o), ({ error: e }) => {
				e ? a(e) : i();
			}), await this.client.session.update(t, { namespaces: n }), await this.sendRequest({
				topic: t,
				method: "wc_sessionUpdate",
				params: { namespaces: n },
				throwOnFailedPublish: !0,
				clientRpcId: o,
				relayRpcId: s
			}).catch((e) => {
				this.client.logger.error(e), this.client.session.update(t, { namespaces: c }), a(e);
			}), { acknowledged: r };
		}), Q(this, "extend", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidExtend(e);
			} catch (e) {
				throw this.client.logger.error("extend() -> isValidExtend() failed"), e;
			}
			let { topic: t } = e, n = ce(), { done: r, resolve: i, reject: a } = Do(B.FIVE_MINUTES, "Session extend request expired without receiving any acknowledgement");
			return this.events.once(U("session_extend", n), ({ error: e }) => {
				e ? a(e) : i();
			}), await this.setExpiry(t, No(nv)), this.sendRequest({
				topic: t,
				method: "wc_sessionExtend",
				params: {},
				clientRpcId: n,
				throwOnFailedPublish: !0
			}).catch((e) => {
				a(e);
			}), { acknowledged: r };
		}), Q(this, "request", async (e) => {
			this.isInitialized();
			try {
				await this.isValidRequest(e);
			} catch (e) {
				throw this.client.logger.error("request() -> isValidRequest() failed"), e;
			}
			let { chainId: t, request: n, topic: r, expiry: i = iv.wc_sessionRequest.req.ttl } = e, a = this.client.session.get(r);
			a?.transportType === K.relay && await this.confirmOnlineStateOrThrow();
			let o = ce(), s = de().toString(), { done: c, resolve: l, reject: u } = Do(i, "Request expired. Please try again.");
			this.events.once(U("session_request", o), ({ error: e, result: t }) => {
				e ? u(e) : l(t);
			});
			let d = "wc_sessionRequest", f = this.getAppLinkIfEnabled(a.peer.metadata, a.transportType);
			if (f) return await this.sendRequest({
				clientRpcId: o,
				relayRpcId: s,
				topic: r,
				method: d,
				params: {
					request: Cv(Z({}, n), { expiryTimestamp: No(i) }),
					chainId: t
				},
				expiry: i,
				throwOnFailedPublish: !0,
				appLink: f
			}).catch((e) => u(e)), this.client.events.emit("session_request_sent", {
				topic: r,
				request: n,
				chainId: t,
				id: o
			}), await c();
			let p = {
				request: Cv(Z({}, n), { expiryTimestamp: No(i) }),
				chainId: t
			};
			return await Promise.all([
				new Promise(async (e) => {
					await this.sendRequest({
						clientRpcId: o,
						relayRpcId: s,
						topic: r,
						method: d,
						params: p,
						expiry: i,
						throwOnFailedPublish: !0,
						tvf: this.getTVFParams(o, p)
					}).catch((e) => u(e)), this.client.events.emit("session_request_sent", {
						topic: r,
						request: n,
						chainId: t,
						id: o
					}), e();
				}),
				new Promise(async (e) => {
					var t;
					if (!((t = a.sessionConfig) != null && t.disableDeepLink)) {
						let e = await zo(this.client.core.storage, Q0);
						await Io({
							id: o,
							topic: r,
							wcDeepLink: e
						});
					}
					e();
				}),
				c()
			]).then((e) => e[2]);
		}), Q(this, "respond", async (e) => {
			this.isInitialized();
			let t = this.client.core.eventClient.createEvent({ properties: {
				topic: e?.topic || (e?.response?.id)?.toString(),
				trace: [Fh.session_request_response_started]
			} });
			try {
				await this.isValidRespond(e);
			} catch (e) {
				throw t.addTrace(e?.message), t.setError(Ih.session_request_response_validation_failure), e;
			}
			t.addTrace(Fh.session_request_response_validation_success);
			let { topic: n, response: r } = e, { id: i } = r, a = this.client.session.get(n);
			a.transportType === K.relay && await this.confirmOnlineStateOrThrow();
			let o = this.getAppLinkIfEnabled(a.peer.metadata, a.transportType);
			try {
				t.addTrace(Fh.session_request_response_publish_started), fe(r) ? await this.sendResult({
					id: i,
					topic: n,
					result: r.result,
					throwOnFailedPublish: !0,
					appLink: o
				}) : se(r) && await this.sendError({
					id: i,
					topic: n,
					error: r.error,
					appLink: o
				}), this.cleanupAfterResponse(e);
			} catch (e) {
				throw t.addTrace(e?.message), t.setError(Ih.session_request_response_publish_failure), e;
			}
		}), Q(this, "ping", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow();
			try {
				await this.isValidPing(e);
			} catch (e) {
				throw this.client.logger.error("ping() -> isValidPing() failed"), e;
			}
			let { topic: t } = e;
			if (this.client.session.keys.includes(t)) {
				let e = ce(), n = de().toString(), { done: r, resolve: i, reject: a } = Do(B.FIVE_MINUTES, "Ping request expired without receiving any acknowledgement");
				this.events.once(U("session_ping", e), ({ error: e }) => {
					e ? a(e) : i();
				}), await Promise.all([this.sendRequest({
					topic: t,
					method: "wc_sessionPing",
					params: {},
					throwOnFailedPublish: !0,
					clientRpcId: e,
					relayRpcId: n
				}), r()]);
			} else this.client.core.pairing.pairings.keys.includes(t) && (this.client.logger.warn("ping() on pairing topic is deprecated and will be removed in the next major release."), await this.client.core.pairing.ping({ topic: t }));
		}), Q(this, "emit", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidEmit(e);
			let { topic: t, event: n, chainId: r } = e, i = de().toString(), a = ce();
			await this.sendRequest({
				topic: t,
				method: "wc_sessionEvent",
				params: {
					event: n,
					chainId: r
				},
				throwOnFailedPublish: !0,
				relayRpcId: i,
				clientRpcId: a
			});
		}), Q(this, "disconnect", async (e) => {
			this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidDisconnect(e);
			let { topic: t } = e;
			if (this.client.session.keys.includes(t)) await this.sendRequest({
				topic: t,
				method: "wc_sessionDelete",
				params: H("USER_DISCONNECTED"),
				throwOnFailedPublish: !0
			}), await this.deleteSession({
				topic: t,
				emitEvent: !1
			});
			else if (this.client.core.pairing.pairings.keys.includes(t)) await this.client.core.pairing.disconnect({ topic: t });
			else {
				let { message: e } = V("MISMATCHED_TOPIC", `Session or pairing topic not found: ${t}`);
				throw Error(e);
			}
		}), Q(this, "find", (e) => (this.isInitialized(), this.client.session.getAll().filter((t) => tm(t, e)))), Q(this, "getPendingSessionRequests", () => this.client.pendingRequest.getAll()), Q(this, "authenticate", async (e, t) => {
			this.isInitialized(), this.isValidAuthenticate(e);
			let n = t && this.client.core.linkModeSupportedApps.includes(t) && this.client.metadata.redirect?.linkMode, r = n ? K.link_mode : K.relay;
			r === K.relay && await this.confirmOnlineStateOrThrow();
			let { chains: i, statement: a = "", uri: o, domain: s, nonce: c, type: l, exp: u, nbf: d, methods: f = [], expiry: p } = e, m = [...e.resources || []], { topic: h, uri: g } = await this.client.core.pairing.create({
				methods: ["wc_sessionAuthenticate"],
				transportType: r
			});
			this.client.logger.info({
				message: "Generated new pairing",
				pairing: {
					topic: h,
					uri: g
				}
			});
			let _ = await this.client.core.crypto.generateKeyPair(), v = Jf(_);
			if (await Promise.all([this.client.auth.authKeys.set("wc@1.5:auth::PUB_KEY", {
				responseTopic: v,
				publicKey: _
			}), this.client.auth.pairingTopics.set(v, {
				topic: v,
				pairingTopic: h
			})]), await this.client.core.relayer.subscribe(v, { transportType: r }), this.client.logger.info(`sending request to new pairing topic: ${h}`), f.length > 0) {
				let { namespace: e } = Ja(i[0]), t = Dl(e, "request", f);
				Pl(m) && (t = kl(t, m.pop())), m.push(t);
			}
			let y = p && p > iv.wc_sessionAuthenticate.req.ttl ? p : iv.wc_sessionAuthenticate.req.ttl, b = {
				authPayload: {
					type: l ?? "caip122",
					chains: i,
					statement: a,
					aud: o,
					domain: s,
					version: "1",
					nonce: c,
					iat: (/* @__PURE__ */ new Date()).toISOString(),
					exp: u,
					nbf: d,
					resources: m
				},
				requester: {
					publicKey: _,
					metadata: this.client.metadata
				},
				expiryTimestamp: No(y)
			}, x = {
				requiredNamespaces: {},
				optionalNamespaces: { eip155: {
					chains: i,
					methods: [.../* @__PURE__ */ new Set(["personal_sign", ...f])],
					events: ["chainChanged", "accountsChanged"]
				} },
				relays: [{ protocol: "irn" }],
				pairingTopic: h,
				proposer: {
					publicKey: _,
					metadata: this.client.metadata
				},
				expiryTimestamp: No(iv.wc_sessionPropose.req.ttl),
				id: ce()
			}, { done: S, resolve: C, reject: w } = Do(y, "Request expired"), T = ce(), E = U("session_connect", x.id), D = U("session_request", T), O = async ({ error: e, session: t }) => {
				this.events.off(D, k), e ? w(e) : t && C({ session: t });
			}, k = async (e) => {
				var n, i, a;
				if (await this.deletePendingAuthRequest(T, {
					message: "fulfilled",
					code: 0
				}), e.error) {
					let t = H("WC_METHOD_UNSUPPORTED", "wc_sessionAuthenticate");
					return e.error.code === t.code ? void 0 : (this.events.off(E, O), w(e.error.message));
				}
				await this.deleteProposal(x.id), this.events.off(E, O);
				let { cacaos: o, responder: s } = e.result, c = [], l = [];
				for (let e of o) {
					await vl({
						cacao: e,
						projectId: this.client.core.projectId
					}) || (this.client.logger.error(e, "Signature verification failed"), w(H("SESSION_SETTLEMENT_FAILED", "Signature verification failed")));
					let { p: t } = e, n = Pl(t.resources), r = [gl(t.iss)], i = _l(t.iss);
					if (n) {
						let e = Ml(n), t = Nl(n);
						c.push(...e), r.push(...t);
					}
					for (let e of r) l.push(`${e}:${i}`);
				}
				let u = await this.client.core.crypto.generateSharedKey(_, s.publicKey), d;
				c.length > 0 && (d = {
					topic: u,
					acknowledged: !0,
					self: {
						publicKey: _,
						metadata: this.client.metadata
					},
					peer: s,
					controller: s.publicKey,
					expiry: No(nv),
					requiredNamespaces: {},
					optionalNamespaces: {},
					relay: { protocol: "irn" },
					pairingTopic: h,
					namespaces: Jp([...new Set(c)], [...new Set(l)]),
					transportType: r
				}, await this.client.core.relayer.subscribe(u, { transportType: r }), await this.client.session.set(u, d), h && await this.client.core.pairing.updateMetadata({
					topic: h,
					metadata: s.metadata
				}), d = this.client.session.get(u)), (n = this.client.metadata.redirect) != null && n.linkMode && (i = s.metadata.redirect) != null && i.linkMode && (a = s.metadata.redirect) != null && a.universal && t && (this.client.core.addLinkModeSupportedApp(s.metadata.redirect.universal), this.client.session.update(u, { transportType: K.link_mode })), C({
					auths: o,
					session: d
				});
			};
			this.events.once(E, O), this.events.once(D, k);
			let A;
			try {
				if (n) {
					let e = ie("wc_sessionAuthenticate", b, T);
					this.client.core.history.set(h, e), A = Op(t, h, await this.client.core.crypto.encode("", e, {
						type: 2,
						encoding: zf
					}));
				} else await Promise.all([this.sendRequest({
					topic: h,
					method: "wc_sessionAuthenticate",
					params: b,
					expiry: e.expiry,
					throwOnFailedPublish: !0,
					clientRpcId: T
				}), this.sendRequest({
					topic: h,
					method: "wc_sessionPropose",
					params: x,
					expiry: iv.wc_sessionPropose.req.ttl,
					throwOnFailedPublish: !0,
					clientRpcId: x.id
				})]);
			} catch (e) {
				throw this.events.off(E, O), this.events.off(D, k), e;
			}
			return await this.setProposal(x.id, x), await this.setAuthRequest(T, {
				request: Cv(Z({}, b), { verifyContext: {} }),
				pairingTopic: h,
				transportType: r
			}), {
				uri: A ?? g,
				response: S
			};
		}), Q(this, "approveSessionAuthenticate", async (e) => {
			let { id: t, auths: n } = e, r = this.client.core.eventClient.createEvent({ properties: {
				topic: t.toString(),
				trace: [Lh.authenticated_session_approve_started]
			} });
			try {
				this.isInitialized();
			} catch (e) {
				throw r.setError(Rh.no_internet_connection), e;
			}
			let i = this.getPendingAuthRequest(t);
			if (!i) throw r.setError(Rh.authenticated_session_pending_request_not_found), /* @__PURE__ */ Error(`Could not find pending auth request with id ${t}`);
			let a = i.transportType || K.relay;
			a === K.relay && await this.confirmOnlineStateOrThrow();
			let o = i.requester.publicKey, s = await this.client.core.crypto.generateKeyPair(), c = Jf(o), l = {
				type: 1,
				receiverPublicKey: o,
				senderPublicKey: s
			}, u = [], d = [];
			for (let e of n) {
				if (!await vl({
					cacao: e,
					projectId: this.client.core.projectId
				})) {
					r.setError(Rh.invalid_cacao);
					let e = H("SESSION_SETTLEMENT_FAILED", "Signature verification failed");
					throw await this.sendError({
						id: t,
						topic: c,
						error: e,
						encodeOpts: l
					}), Error(e.message);
				}
				r.addTrace(Lh.cacaos_verified);
				let { p: n } = e, i = Pl(n.resources), a = [gl(n.iss)], o = _l(n.iss);
				if (i) {
					let e = Ml(i), t = Nl(i);
					u.push(...e), a.push(...t);
				}
				for (let e of a) d.push(`${e}:${o}`);
			}
			let f = await this.client.core.crypto.generateSharedKey(s, o);
			r.addTrace(Lh.create_authenticated_session_topic);
			let p;
			if (u?.length > 0) {
				p = {
					topic: f,
					acknowledged: !0,
					self: {
						publicKey: s,
						metadata: this.client.metadata
					},
					peer: {
						publicKey: o,
						metadata: i.requester.metadata
					},
					controller: o,
					expiry: No(nv),
					authentication: n,
					requiredNamespaces: {},
					optionalNamespaces: {},
					relay: { protocol: "irn" },
					pairingTopic: i.pairingTopic,
					namespaces: Jp([...new Set(u)], [...new Set(d)]),
					transportType: a
				}, r.addTrace(Lh.subscribing_authenticated_session_topic);
				try {
					await this.client.core.relayer.subscribe(f, { transportType: a });
				} catch (e) {
					throw r.setError(Rh.subscribe_authenticated_session_topic_failure), e;
				}
				r.addTrace(Lh.subscribe_authenticated_session_topic_success), await this.client.session.set(f, p), r.addTrace(Lh.store_authenticated_session), await this.client.core.pairing.updateMetadata({
					topic: i.pairingTopic,
					metadata: i.requester.metadata
				});
			}
			r.addTrace(Lh.publishing_authenticated_session_approve);
			try {
				await this.sendResult({
					topic: c,
					id: t,
					result: {
						cacaos: n,
						responder: {
							publicKey: s,
							metadata: this.client.metadata
						}
					},
					encodeOpts: l,
					throwOnFailedPublish: !0,
					appLink: this.getAppLinkIfEnabled(i.requester.metadata, a)
				});
			} catch (e) {
				throw r.setError(Rh.authenticated_session_approve_publish_failure), e;
			}
			return await this.client.auth.requests.delete(t, {
				message: "fulfilled",
				code: 0
			}), await this.client.core.pairing.activate({ topic: i.pairingTopic }), this.client.core.eventClient.deleteEvent({ eventId: r.eventId }), { session: p };
		}), Q(this, "rejectSessionAuthenticate", async (e) => {
			this.isInitialized();
			let { id: t, reason: n } = e, r = this.getPendingAuthRequest(t);
			if (!r) throw Error(`Could not find pending auth request with id ${t}`);
			r.transportType === K.relay && await this.confirmOnlineStateOrThrow();
			let i = r.requester.publicKey, a = await this.client.core.crypto.generateKeyPair(), o = Jf(i), s = {
				type: 1,
				receiverPublicKey: i,
				senderPublicKey: a
			};
			await this.sendError({
				id: t,
				topic: o,
				error: n,
				encodeOpts: s,
				rpcOpts: iv.wc_sessionAuthenticate.reject,
				appLink: this.getAppLinkIfEnabled(r.requester.metadata, r.transportType)
			}), await this.client.auth.requests.delete(t, {
				message: "rejected",
				code: 0
			}), await this.deleteProposal(t);
		}), Q(this, "formatAuthMessage", (e) => {
			this.isInitialized();
			let { request: t, iss: n } = e;
			return yl(t, n);
		}), Q(this, "processRelayMessageCache", () => {
			setTimeout(async () => {
				if (this.relayMessageCache.length !== 0) for (; this.relayMessageCache.length > 0;) try {
					let e = this.relayMessageCache.shift();
					e && await this.onRelayMessage(e);
				} catch (e) {
					this.client.logger.error(e);
				}
			}, 50);
		}), Q(this, "cleanupDuplicatePairings", async (e) => {
			if (e.pairingTopic) try {
				let t = this.client.core.pairing.pairings.get(e.pairingTopic), n = this.client.core.pairing.pairings.getAll().filter((n) => n.peerMetadata?.url && n.peerMetadata?.url === e.peer.metadata.url && n.topic && n.topic !== t.topic);
				if (n.length === 0) return;
				this.client.logger.info(`Cleaning up ${n.length} duplicate pairing(s)`), await Promise.all(n.map((e) => this.client.core.pairing.disconnect({ topic: e.topic }))), this.client.logger.info("Duplicate pairings clean up finished");
			} catch (e) {
				this.client.logger.error(e);
			}
		}), Q(this, "deleteSession", async (e) => {
			let { topic: t, expirerHasDeleted: n = !1, emitEvent: r = !0, id: i = 0 } = e, { self: a } = this.client.session.get(t);
			await this.client.core.relayer.unsubscribe(t), await this.client.session.delete(t, H("USER_DISCONNECTED")), this.addToRecentlyDeleted(t, "session"), this.client.core.crypto.keychain.has(a.publicKey) && await this.client.core.crypto.deleteKeyPair(a.publicKey), this.client.core.crypto.keychain.has(t) && await this.client.core.crypto.deleteSymKey(t), n || this.client.core.expirer.del(t), this.client.core.storage.removeItem(Q0).catch((e) => this.client.logger.warn(e)), t === this.sessionRequestQueue.queue[0]?.topic && (this.sessionRequestQueue.state = ov.idle), await Promise.all(this.getPendingSessionRequests().filter((e) => e.topic === t).map((e) => this.deletePendingSessionRequest(e.id, H("USER_DISCONNECTED")))), r && this.client.events.emit("session_delete", {
				id: i,
				topic: t
			});
		}), Q(this, "deleteProposal", async (e, t) => {
			if (t) try {
				let t = this.client.proposal.get(e);
				this.client.core.eventClient.getEvent({ topic: t.pairingTopic })?.setError(Ih.proposal_expired);
			} catch {}
			await Promise.all([this.client.proposal.delete(e, H("USER_DISCONNECTED")), t ? Promise.resolve() : this.client.core.expirer.del(e)]), this.addToRecentlyDeleted(e, "proposal");
		}), Q(this, "deletePendingSessionRequest", async (e, t, n = !1) => {
			await Promise.all([this.client.pendingRequest.delete(e, t), n ? Promise.resolve() : this.client.core.expirer.del(e)]), this.addToRecentlyDeleted(e, "request"), this.sessionRequestQueue.queue = this.sessionRequestQueue.queue.filter((t) => t.id !== e), n && (this.sessionRequestQueue.state = ov.idle, this.client.events.emit("session_request_expire", { id: e }));
		}), Q(this, "deletePendingAuthRequest", async (e, t, n = !1) => {
			await Promise.all([this.client.auth.requests.delete(e, t), n ? Promise.resolve() : this.client.core.expirer.del(e)]);
		}), Q(this, "setExpiry", async (e, t) => {
			this.client.session.keys.includes(e) && (this.client.core.expirer.set(e, t), await this.client.session.update(e, { expiry: t }));
		}), Q(this, "setProposal", async (e, t) => {
			this.client.core.expirer.set(e, No(iv.wc_sessionPropose.req.ttl)), await this.client.proposal.set(e, t);
		}), Q(this, "setAuthRequest", async (e, t) => {
			let { request: n, pairingTopic: r, transportType: i = K.relay } = t;
			this.client.core.expirer.set(e, n.expiryTimestamp), await this.client.auth.requests.set(e, {
				authPayload: n.authPayload,
				requester: n.requester,
				expiryTimestamp: n.expiryTimestamp,
				id: e,
				pairingTopic: r,
				verifyContext: n.verifyContext,
				transportType: i
			});
		}), Q(this, "setPendingSessionRequest", async (e) => {
			let { id: t, topic: n, params: r, verifyContext: i } = e, a = r.request.expiryTimestamp || No(iv.wc_sessionRequest.req.ttl);
			this.client.core.expirer.set(t, a), await this.client.pendingRequest.set(t, {
				id: t,
				topic: n,
				params: r,
				verifyContext: i
			});
		}), Q(this, "sendRequest", async (e) => {
			let { topic: t, method: n, params: r, expiry: i, relayRpcId: a, clientRpcId: o, throwOnFailedPublish: s, appLink: c, tvf: l, publishOpts: u = {} } = e, d = ie(n, r, o), f, p = !!c;
			try {
				let e = p ? zf : Rf;
				f = await this.client.core.crypto.encode(t, d, { encoding: e });
			} catch (e) {
				throw await this.cleanup(), this.client.logger.error(`sendRequest() -> core.crypto.encode() for topic ${t} failed`), e;
			}
			let m;
			if (lv.includes(n)) {
				let e = Yf(JSON.stringify(d)), t = Yf(f);
				m = await this.client.core.verify.register({
					id: t,
					decryptedId: e
				});
			}
			let h = Z(Z({}, iv[n].req), u);
			if (h.attestation = m, i && (h.ttl = i), a && (h.id = a), this.client.core.history.set(t, d), p) {
				let e = Op(c, t, f);
				await L.Linking.openURL(e, this.client.name);
			} else h.tvf = Cv(Z({}, l), { correlationId: d.id }), s ? (h.internal = Cv(Z({}, h.internal), { throwOnFailedPublish: !0 }), await this.client.core.relayer.publish(t, f, h)) : this.client.core.relayer.publish(t, f, h).catch((e) => this.client.logger.error(e));
			return d.id;
		}), Q(this, "sendProposeSession", async (e) => {
			let { proposal: t, publishOpts: n } = e, r = ie("wc_sessionPropose", t, t.id);
			this.client.core.history.set(t.pairingTopic, r);
			let i = await this.client.core.crypto.encode(t.pairingTopic, r, { encoding: Rf }), a = Yf(JSON.stringify(r)), o = Yf(i), s = await this.client.core.verify.register({
				id: o,
				decryptedId: a
			});
			await this.client.core.relayer.publishCustom({
				payload: {
					pairingTopic: t.pairingTopic,
					sessionProposal: i
				},
				opts: Cv(Z({}, n), {
					publishMethod: "wc_proposeSession",
					attestation: s
				})
			});
		}), Q(this, "sendApproveSession", async (e) => {
			let { sessionTopic: t, pairingProposalResponse: n, proposal: r, sessionSettleRequest: i, publishOpts: a } = e, o = ae(r.id, n), s = await this.client.core.crypto.encode(r.pairingTopic, o, { encoding: Rf }), c = ie("wc_sessionSettle", i, a?.id), l = await this.client.core.crypto.encode(t, c, { encoding: Rf });
			this.client.core.history.set(t, c), await this.client.core.relayer.publishCustom({
				payload: {
					sessionTopic: t,
					pairingTopic: r.pairingTopic,
					sessionProposalResponse: s,
					sessionSettlementRequest: l
				},
				opts: Cv(Z({}, a), { publishMethod: "wc_approveSession" })
			});
		}), Q(this, "sendResult", async (e) => {
			let { id: t, topic: n, result: r, throwOnFailedPublish: i, encodeOpts: a, appLink: o } = e, s = ae(t, r), c, l = o && typeof L?.Linking < "u";
			try {
				let e = l ? zf : Rf;
				c = await this.client.core.crypto.encode(n, s, Cv(Z({}, a || {}), { encoding: e }));
			} catch (e) {
				throw await this.cleanup(), this.client.logger.error(`sendResult() -> core.crypto.encode() for topic ${n} failed`), e;
			}
			let u, d;
			try {
				u = await this.client.core.history.get(n, t);
				let e = u.request;
				try {
					d = this.getTVFParams(t, e.params, r);
				} catch (e) {
					this.client.logger.warn(`sendResult() -> getTVFParams() failed: ${e?.message}`);
				}
			} catch (e) {
				throw this.client.logger.error(`sendResult() -> history.get(${n}, ${t}) failed`), e;
			}
			if (l) {
				let e = Op(o, n, c);
				await L.Linking.openURL(e, this.client.name);
			} else {
				let e = iv[u.request.method].res;
				e.tvf = Cv(Z({}, d), { correlationId: t }), i ? (e.internal = Cv(Z({}, e.internal), { throwOnFailedPublish: !0 }), await this.client.core.relayer.publish(n, c, e)) : this.client.core.relayer.publish(n, c, e).catch((e) => this.client.logger.error(e));
			}
			await this.client.core.history.resolve(s);
		}), Q(this, "sendError", async (e) => {
			let { id: t, topic: n, error: r, encodeOpts: i, rpcOpts: a, appLink: o } = e, s = me(t, r), c, l = o && typeof L?.Linking < "u";
			try {
				let e = l ? zf : Rf;
				c = await this.client.core.crypto.encode(n, s, Cv(Z({}, i || {}), { encoding: e }));
			} catch (e) {
				throw await this.cleanup(), this.client.logger.error(`sendError() -> core.crypto.encode() for topic ${n} failed`), e;
			}
			let u;
			try {
				u = await this.client.core.history.get(n, t);
			} catch (e) {
				throw this.client.logger.error(`sendError() -> history.get(${n}, ${t}) failed`), e;
			}
			if (l) {
				let e = Op(o, n, c);
				await L.Linking.openURL(e, this.client.name);
			} else {
				let e = u.request.method, t = a || iv[e].res;
				this.client.core.relayer.publish(n, c, t);
			}
			await this.client.core.history.resolve(s);
		}), Q(this, "cleanup", async () => {
			let e = [], t = [];
			this.client.session.getAll().forEach((t) => {
				let n = !1;
				Po(t.expiry) && (n = !0), this.client.core.crypto.keychain.has(t.topic) || (n = !0), n && e.push(t.topic);
			}), this.client.proposal.getAll().forEach((e) => {
				Po(e.expiryTimestamp) && t.push(e.id);
			}), await Promise.all([...e.map((e) => this.deleteSession({ topic: e })), ...t.map((e) => this.deleteProposal(e))]);
		}), Q(this, "onProviderMessageEvent", async (e) => {
			!this.initialized || this.relayMessageCache.length > 0 ? this.relayMessageCache.push(e) : await this.onRelayMessage(e);
		}), Q(this, "onRelayEventRequest", async (e) => {
			this.requestQueue.queue.push(e), await this.processRequestsQueue();
		}), Q(this, "processRequestsQueue", async () => {
			if (this.requestQueue.state === ov.active) this.client.logger.info("Request queue already active, skipping...");
			else {
				for (this.client.logger.info(`Request queue starting with ${this.requestQueue.queue.length} requests`); this.requestQueue.queue.length > 0;) {
					this.requestQueue.state = ov.active;
					let e = this.requestQueue.queue.shift();
					if (e) try {
						await this.processRequest(e);
					} catch (e) {
						this.client.logger.warn(e);
					}
				}
				this.requestQueue.state = ov.idle;
			}
		}), Q(this, "processRequest", async (e) => {
			let { topic: t, payload: n, attestation: r, transportType: i, encryptedId: a } = e, o = n.method;
			if (!this.shouldIgnorePairingRequest({
				topic: t,
				requestMethod: o
			})) switch (o) {
				case "wc_sessionPropose": return await this.onSessionProposeRequest({
					topic: t,
					payload: n,
					attestation: r,
					encryptedId: a
				});
				case "wc_sessionSettle": return await this.onSessionSettleRequest(t, n);
				case "wc_sessionUpdate": return await this.onSessionUpdateRequest(t, n);
				case "wc_sessionExtend": return await this.onSessionExtendRequest(t, n);
				case "wc_sessionPing": return await this.onSessionPingRequest(t, n);
				case "wc_sessionDelete": return await this.onSessionDeleteRequest(t, n);
				case "wc_sessionRequest": return await this.onSessionRequest({
					topic: t,
					payload: n,
					attestation: r,
					encryptedId: a,
					transportType: i
				});
				case "wc_sessionEvent": return await this.onSessionEventRequest(t, n);
				case "wc_sessionAuthenticate": return await this.onSessionAuthenticateRequest({
					topic: t,
					payload: n,
					attestation: r,
					encryptedId: a,
					transportType: i
				});
				default: return this.client.logger.info(`Unsupported request method ${o}`);
			}
		}), Q(this, "onRelayEventResponse", async (e) => {
			let { topic: t, payload: n, transportType: r } = e, i = (await this.client.core.history.get(t, n.id)).request.method;
			switch (i) {
				case "wc_sessionPropose": return this.onSessionProposeResponse(t, n, r);
				case "wc_sessionSettle": return this.onSessionSettleResponse(t, n);
				case "wc_sessionUpdate": return this.onSessionUpdateResponse(t, n);
				case "wc_sessionExtend": return this.onSessionExtendResponse(t, n);
				case "wc_sessionPing": return this.onSessionPingResponse(t, n);
				case "wc_sessionRequest": return this.onSessionRequestResponse(t, n);
				case "wc_sessionAuthenticate": return this.onSessionAuthenticateResponse(t, n);
				default: return this.client.logger.info(`Unsupported response method ${i}`);
			}
		}), Q(this, "onRelayEventUnknownPayload", (e) => {
			let { topic: t } = e, { message: n } = V("MISSING_OR_INVALID", `Decoded payload on topic ${t} is not identifiable as a JSON-RPC request or a response.`);
			throw Error(n);
		}), Q(this, "shouldIgnorePairingRequest", (e) => {
			let { topic: t, requestMethod: n } = e, r = this.expectedPairingMethodMap.get(t);
			return !r || r.includes(n) ? !1 : !!(r.includes("wc_sessionAuthenticate") && this.client.events.listenerCount("session_authenticate") > 0);
		}), Q(this, "onSessionProposeRequest", async (e) => {
			let { topic: t, payload: n, attestation: r, encryptedId: i } = e, { params: a, id: o } = n;
			try {
				let e = this.client.core.eventClient.getEvent({ topic: t });
				this.client.events.listenerCount("session_proposal") === 0 && (console.warn("No listener for session_proposal event"), e?.setError(Ph.proposal_listener_not_found)), this.isValidConnect(Z({}, n.params));
				let s = Z({
					id: o,
					pairingTopic: t,
					expiryTimestamp: a.expiryTimestamp || No(iv.wc_sessionPropose.req.ttl),
					attestation: r,
					encryptedId: i
				}, a);
				await this.setProposal(o, s);
				let c = await this.getVerifyContext({
					attestationId: r,
					hash: Yf(JSON.stringify(n)),
					encryptedId: i,
					metadata: s.proposer.metadata
				});
				e?.addTrace(Nh.emit_session_proposal), this.client.events.emit("session_proposal", {
					id: o,
					params: s,
					verifyContext: c
				});
			} catch (e) {
				await this.sendError({
					id: o,
					topic: t,
					error: e,
					rpcOpts: iv.wc_sessionPropose.autoReject
				}), this.client.logger.error(e);
			}
		}), Q(this, "onSessionProposeResponse", async (e, t, n) => {
			let { id: r } = t;
			if (fe(t)) {
				let { result: i } = t;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					result: i
				});
				let a = this.client.proposal.get(r);
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					proposal: a
				});
				let o = a.proposer.publicKey;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					selfPublicKey: o
				});
				let s = i.responderPublicKey;
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					peerPublicKey: s
				});
				let c = await this.client.core.crypto.generateSharedKey(o, s);
				this.pendingSessions.set(r, {
					sessionTopic: c,
					pairingTopic: e,
					proposalId: r,
					publicKey: o
				});
				let l = await this.client.core.relayer.subscribe(c, { transportType: n });
				this.client.logger.trace({
					type: "method",
					method: "onSessionProposeResponse",
					subscriptionId: l
				}), await this.client.core.pairing.activate({ topic: e });
			} else if (se(t)) {
				await this.deleteProposal(r);
				let e = U("session_connect", r);
				if (this.events.listenerCount(e) === 0) throw Error(`emitting ${e} without any listeners, 954`);
				this.events.emit(e, { error: t.error });
			}
		}), Q(this, "onSessionSettleRequest", async (e, t) => {
			let { id: n, params: r } = t;
			try {
				this.isValidSessionSettleRequest(r);
				let { relay: n, controller: i, expiry: a, namespaces: o, sessionProperties: s, scopedProperties: c, sessionConfig: l, proposalRequestsResponses: u } = t.params, d = [...this.pendingSessions.values()].find((t) => t.sessionTopic === e);
				if (!d) return this.client.logger.error(`Pending session not found for topic ${e}`);
				let f = this.client.proposal.get(d.proposalId), p = Cv(Z(Z(Z({
					topic: e,
					relay: n,
					expiry: a,
					namespaces: o,
					acknowledged: !0,
					pairingTopic: d.pairingTopic,
					requiredNamespaces: f.requiredNamespaces,
					optionalNamespaces: f.optionalNamespaces,
					controller: i.publicKey,
					self: {
						publicKey: d.publicKey,
						metadata: this.client.metadata
					},
					peer: {
						publicKey: i.publicKey,
						metadata: i.metadata
					}
				}, s && { sessionProperties: s }), c && { scopedProperties: c }), l && { sessionConfig: l }), {
					transportType: K.relay,
					authentication: u?.authentication,
					walletPayResult: u?.walletPay
				});
				await this.client.session.set(p.topic, p), await this.setExpiry(p.topic, p.expiry), await this.client.core.pairing.updateMetadata({
					topic: d.pairingTopic,
					metadata: p.peer.metadata
				}), this.pendingSessions.delete(d.proposalId), this.deleteProposal(d.proposalId, !1), this.cleanupDuplicatePairings(p), await this.sendResult({
					id: t.id,
					topic: e,
					throwOnFailedPublish: !0,
					result: !0
				}), this.client.events.emit("session_connect", { session: p }), this.events.emit(U("session_connect", d.proposalId), { session: p });
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}), Q(this, "onSessionSettleResponse", async (e, t) => {
			let { id: n } = t;
			fe(t) ? (await this.client.session.update(e, { acknowledged: !0 }), this.events.emit(U("session_approve", n), {})) : se(t) && (await this.client.session.delete(e, H("USER_DISCONNECTED")), this.events.emit(U("session_approve", n), { error: t.error }));
		}), Q(this, "onSessionUpdateRequest", async (e, t) => {
			let { params: n, id: r } = t;
			try {
				let t = `${e}_session_update`, i = Hm.get(t);
				if (i && this.isRequestOutOfSync(i, r)) {
					this.client.logger.warn(`Discarding out of sync request - ${r}`), this.sendError({
						id: r,
						topic: e,
						error: H("INVALID_UPDATE_REQUEST")
					});
					return;
				}
				this.isValidUpdate(Z({ topic: e }, n));
				try {
					Hm.set(t, r), await this.client.session.update(e, { namespaces: n.namespaces }), await this.sendResult({
						id: r,
						topic: e,
						result: !0
					});
				} catch (e) {
					throw Hm.delete(t), e;
				}
				this.client.events.emit("session_update", {
					id: r,
					topic: e,
					params: n
				});
			} catch (t) {
				await this.sendError({
					id: r,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}), Q(this, "isRequestOutOfSync", (e, t) => t.toString().slice(0, -3) < e.toString().slice(0, -3)), Q(this, "onSessionUpdateResponse", (e, t) => {
			let { id: n } = t, r = U("session_update", n);
			if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners`);
			fe(t) ? this.events.emit(U("session_update", n), {}) : se(t) && this.events.emit(U("session_update", n), { error: t.error });
		}), Q(this, "onSessionExtendRequest", async (e, t) => {
			let { id: n } = t;
			try {
				this.isValidExtend({ topic: e }), await this.setExpiry(e, No(nv)), await this.sendResult({
					id: n,
					topic: e,
					result: !0
				}), this.client.events.emit("session_extend", {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}), Q(this, "onSessionExtendResponse", (e, t) => {
			let { id: n } = t, r = U("session_extend", n);
			if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners`);
			fe(t) ? this.events.emit(U("session_extend", n), {}) : se(t) && this.events.emit(U("session_extend", n), { error: t.error });
		}), Q(this, "onSessionPingRequest", async (e, t) => {
			let { id: n } = t;
			try {
				this.isValidPing({ topic: e }), await this.sendResult({
					id: n,
					topic: e,
					result: !0,
					throwOnFailedPublish: !0
				}), this.client.events.emit("session_ping", {
					id: n,
					topic: e
				});
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}), Q(this, "onSessionPingResponse", (e, t) => {
			let { id: n } = t, r = U("session_ping", n);
			setTimeout(() => {
				if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners 2176`);
				fe(t) ? this.events.emit(U("session_ping", n), {}) : se(t) && this.events.emit(U("session_ping", n), { error: t.error });
			}, 500);
		}), Q(this, "onSessionDeleteRequest", async (e, t) => {
			let { id: n } = t;
			try {
				await this.isValidDisconnect({
					topic: e,
					reason: t.params
				}), this.cleanupPendingSentRequestsForTopic({
					topic: e,
					error: H("USER_DISCONNECTED")
				}), await this.deleteSession({
					topic: e,
					id: n
				});
			} catch (e) {
				this.client.logger.error(e);
			}
		}), Q(this, "onSessionRequest", async (e) => {
			var t, n;
			let { topic: r, payload: i, attestation: a, encryptedId: o, transportType: s } = e, { id: c, params: l } = i;
			try {
				await this.isValidRequest(Z({ topic: r }, l));
				let e = this.client.session.get(r), i = {
					id: c,
					topic: r,
					params: l,
					verifyContext: await this.getVerifyContext({
						attestationId: a,
						hash: Yf(JSON.stringify(ie("wc_sessionRequest", l, c))),
						encryptedId: o,
						metadata: e.peer.metadata,
						transportType: s
					})
				};
				await this.setPendingSessionRequest(i), s === K.link_mode && (t = e.peer.metadata.redirect) != null && t.universal && this.client.core.addLinkModeSupportedApp(e.peer.metadata.redirect?.universal), (n = this.client.signConfig) != null && n.disableRequestQueue ? this.emitSessionRequest(i) : (this.addSessionRequestToSessionRequestQueue(i), this.processSessionRequestQueue());
			} catch (e) {
				await this.sendError({
					id: c,
					topic: r,
					error: e
				}), this.client.logger.error(e);
			}
		}), Q(this, "onSessionRequestResponse", (e, t) => {
			let { id: n } = t, r = U("session_request", n);
			if (this.events.listenerCount(r) === 0) throw Error(`emitting ${r} without any listeners`);
			fe(t) ? this.events.emit(U("session_request", n), { result: t.result }) : se(t) && this.events.emit(U("session_request", n), { error: t.error });
		}), Q(this, "onSessionEventRequest", async (e, t) => {
			let { id: n, params: r } = t;
			try {
				let t = `${e}_session_event_${r.event.name}`, i = Hm.get(t);
				if (i && this.isRequestOutOfSync(i, n)) {
					this.client.logger.info(`Discarding out of sync request - ${n}`);
					return;
				}
				this.isValidEmit(Z({ topic: e }, r)), this.client.events.emit("session_event", {
					id: n,
					topic: e,
					params: r
				}), Hm.set(t, n);
			} catch (t) {
				await this.sendError({
					id: n,
					topic: e,
					error: t
				}), this.client.logger.error(t);
			}
		}), Q(this, "onSessionAuthenticateResponse", (e, t) => {
			let { id: n } = t;
			this.client.logger.trace({
				type: "method",
				method: "onSessionAuthenticateResponse",
				topic: e,
				payload: t
			}), fe(t) ? this.events.emit(U("session_request", n), { result: t.result }) : se(t) && this.events.emit(U("session_request", n), { error: t.error });
		}), Q(this, "onSessionAuthenticateRequest", async (e) => {
			var t;
			let { topic: n, payload: r, attestation: i, encryptedId: a, transportType: o } = e;
			try {
				let { requester: e, authPayload: s, expiryTimestamp: c } = r.params, l = await this.getVerifyContext({
					attestationId: i,
					hash: Yf(JSON.stringify(r)),
					encryptedId: a,
					metadata: e.metadata,
					transportType: o
				}), u = {
					requester: e,
					pairingTopic: n,
					id: r.id,
					authPayload: s,
					verifyContext: l,
					expiryTimestamp: c
				};
				await this.setAuthRequest(r.id, {
					request: u,
					pairingTopic: n,
					transportType: o
				}), o === K.link_mode && (t = e.metadata.redirect) != null && t.universal && this.client.core.addLinkModeSupportedApp(e.metadata.redirect.universal), this.client.events.emit("session_authenticate", {
					topic: n,
					params: r.params,
					id: r.id,
					verifyContext: l
				});
			} catch (e) {
				this.client.logger.error(e);
				let t = r.params.requester.publicKey, i = await this.client.core.crypto.generateKeyPair(), a = this.getAppLinkIfEnabled(r.params.requester.metadata, o), s = {
					type: 1,
					receiverPublicKey: t,
					senderPublicKey: i
				};
				await this.sendError({
					id: r.id,
					topic: n,
					error: e,
					encodeOpts: s,
					rpcOpts: iv.wc_sessionAuthenticate.autoReject,
					appLink: a
				});
			}
		}), Q(this, "addSessionRequestToSessionRequestQueue", (e) => {
			this.sessionRequestQueue.queue.push(e);
		}), Q(this, "cleanupAfterResponse", (e) => {
			this.deletePendingSessionRequest(e.response.id, {
				message: "fulfilled",
				code: 0
			}), setTimeout(() => {
				this.sessionRequestQueue.state = ov.idle, this.processSessionRequestQueue();
			}, (0, B.toMiliseconds)(this.requestQueueDelay));
		}), Q(this, "cleanupPendingSentRequestsForTopic", ({ topic: e, error: t }) => {
			let n = this.client.core.history.pending;
			n.length > 0 && n.filter((t) => t.topic === e && t.request.method === "wc_sessionRequest").forEach((e) => {
				this.events.emit(U("session_request", e.request.id), { error: t });
			});
		}), Q(this, "processSessionRequestQueue", () => {
			if (this.sessionRequestQueue.state === ov.active) {
				this.client.logger.info("session request queue is already active.");
				return;
			}
			let e = this.sessionRequestQueue.queue[0];
			if (!e) this.client.logger.info("session request queue is empty.");
			else try {
				this.emitSessionRequest(e);
			} catch (e) {
				this.client.logger.error(e);
			}
		}), Q(this, "emitSessionRequest", (e) => {
			this.emittedSessionRequests.has(e.id) ? this.client.logger.warn({ id: e.id }, `Skipping emitting \`session_request\` event for duplicate request. id: ${e.id}`) : (this.sessionRequestQueue.state = ov.active, this.emittedSessionRequests.add(e.id), this.client.events.emit("session_request", e));
		}), Q(this, "onPairingCreated", (e) => {
			if (e.methods && this.expectedPairingMethodMap.set(e.topic, e.methods), e.active) return;
			let t = this.client.proposal.getAll().find((t) => t.pairingTopic === e.topic);
			t && this.onSessionProposeRequest({
				topic: e.topic,
				payload: ie("wc_sessionPropose", Cv(Z({}, t), {
					requiredNamespaces: t.requiredNamespaces,
					optionalNamespaces: t.optionalNamespaces,
					relays: t.relays,
					proposer: t.proposer,
					sessionProperties: t.sessionProperties,
					scopedProperties: t.scopedProperties
				}), t.id),
				attestation: t.attestation,
				encryptedId: t.encryptedId
			});
		}), Q(this, "isValidConnect", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `connect() params: ${JSON.stringify(e)}`);
				throw Error(t);
			}
			let { pairingTopic: t, requiredNamespaces: n, optionalNamespaces: r, sessionProperties: i, scopedProperties: a, relays: o } = e;
			if (Qp(t) || await this.isValidPairingTopic(t), !vm(o, !0)) {
				let { message: e } = V("MISSING_OR_INVALID", `connect() relays: ${o}`);
				throw Error(e);
			}
			if (n && !Qp(n) && Zp(n) !== 0) {
				let e = "requiredNamespaces are deprecated and are automatically assigned to optionalNamespaces";
				[
					"fatal",
					"error",
					"silent"
				].includes(this.client.logger.level) ? console.warn(e) : this.client.logger.warn(e), this.validateNamespaces(n, "requiredNamespaces");
			}
			if (r && !Qp(r) && Zp(r) !== 0 && this.validateNamespaces(r, "optionalNamespaces"), i && !Qp(i) && this.validateSessionProps(i, "sessionProperties"), a && !Qp(a)) {
				this.validateSessionProps(a, "scopedProperties");
				let e = Object.keys(n || {}).concat(Object.keys(r || {}));
				if (!Object.keys(a).every((t) => e.includes(t.split(":")[0]))) throw Error(`Scoped properties must be a subset of required/optional namespaces, received: ${JSON.stringify(a)}, required/optional namespaces: ${JSON.stringify(e)}`);
			}
		}), Q(this, "validateNamespaces", (e, t) => {
			let n = hm(e, "connect()", t);
			if (n) throw Error(n.message);
		}), Q(this, "isValidApprove", async (e) => {
			if (!bm(e)) throw Error(V("MISSING_OR_INVALID", `approve() params: ${e}`).message);
			let { id: t, namespaces: n, relayProtocol: r, sessionProperties: i, scopedProperties: a } = e;
			this.checkRecentlyDeleted(t), await this.isValidProposalId(t);
			let o = this.client.proposal.get(t), s = gm(n, "approve()");
			if (s) throw Error(s.message);
			let c = Om(o.requiredNamespaces, n, "approve()");
			if (c) throw Error(c.message);
			if (!$p(r, !0)) {
				let { message: e } = V("MISSING_OR_INVALID", `approve() relayProtocol: ${r}`);
				throw Error(e);
			}
			if (i && !Qp(i) && this.validateSessionProps(i, "sessionProperties"), a && !Qp(a)) {
				this.validateSessionProps(a, "scopedProperties");
				let e = new Set(Object.keys(n));
				if (!Object.keys(a).every((t) => e.has(t.split(":")[0]))) throw Error(`Scoped properties must be a subset of approved namespaces, received: ${JSON.stringify(a)}, approved namespaces: ${Array.from(e).join(", ")}`);
			}
		}), Q(this, "isValidReject", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `reject() params: ${e}`);
				throw Error(t);
			}
			let { id: t, reason: n } = e;
			if (this.checkRecentlyDeleted(t), await this.isValidProposalId(t), !xm(n)) {
				let { message: e } = V("MISSING_OR_INVALID", `reject() reason: ${JSON.stringify(n)}`);
				throw Error(e);
			}
		}), Q(this, "isValidSessionSettleRequest", (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `onSessionSettleRequest() params: ${e}`);
				throw Error(t);
			}
			let { relay: t, controller: n, namespaces: r, expiry: i } = e;
			if (!_m(t)) {
				let { message: e } = V("MISSING_OR_INVALID", "onSessionSettleRequest() relay protocol should be a string");
				throw Error(e);
			}
			let a = sm(n, "onSessionSettleRequest()");
			if (a) throw Error(a.message);
			let o = gm(r, "onSessionSettleRequest()");
			if (o) throw Error(o.message);
			if (Po(i)) {
				let { message: e } = V("EXPIRED", "onSessionSettleRequest()");
				throw Error(e);
			}
		}), Q(this, "isValidUpdate", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `update() params: ${e}`);
				throw Error(t);
			}
			let { topic: t, namespaces: n } = e;
			this.checkRecentlyDeleted(t), await this.isValidSessionTopic(t);
			let r = this.client.session.get(t), i = gm(n, "update()");
			if (i) throw Error(i.message);
			let a = Om(r.requiredNamespaces, n, "update()");
			if (a) throw Error(a.message);
		}), Q(this, "isValidExtend", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `extend() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			this.checkRecentlyDeleted(t), await this.isValidSessionTopic(t);
		}), Q(this, "isValidRequest", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `request() params: ${e}`);
				throw Error(t);
			}
			let { topic: t, request: n, chainId: r, expiry: i } = e;
			this.checkRecentlyDeleted(t), await this.isValidSessionTopic(t);
			let { namespaces: a } = this.client.session.get(t);
			if (!Tm(a, r)) {
				let { message: e } = V("MISSING_OR_INVALID", `request() chainId: ${r}`);
				throw Error(e);
			}
			if (!Sm(n)) {
				let { message: e } = V("MISSING_OR_INVALID", `request() ${JSON.stringify(n)}`);
				throw Error(e);
			}
			if (!Em(a, r, n.method)) {
				let { message: e } = V("MISSING_OR_INVALID", `request() method: ${n.method}`);
				throw Error(e);
			}
			this.validateRequestExpiry(i);
		}), Q(this, "isValidRespond", async (e) => {
			var t;
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `respond() params: ${e}`);
				throw Error(t);
			}
			let { topic: n, response: r } = e;
			try {
				await this.isValidSessionTopic(n);
			} catch (n) {
				throw (t = e?.response) != null && t.id && this.cleanupAfterResponse(e), n;
			}
			if (!Cm(r)) {
				let { message: e } = V("MISSING_OR_INVALID", `respond() response: ${JSON.stringify(r)}`);
				throw Error(e);
			}
			let i = this.client.pendingRequest.get(r.id);
			if (i.topic !== n) {
				let { message: e } = V("MISMATCHED_TOPIC", `Request response topic mismatch. reqId: ${r.id}, expected topic: ${i.topic}, received topic: ${n}`);
				throw Error(e);
			}
		}), Q(this, "isValidPing", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `ping() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidSessionOrPairingTopic(t);
		}), Q(this, "isValidEmit", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `emit() params: ${e}`);
				throw Error(t);
			}
			let { topic: t, event: n, chainId: r } = e;
			await this.isValidSessionTopic(t);
			let { namespaces: i } = this.client.session.get(t);
			if (!Tm(i, r)) {
				let { message: e } = V("MISSING_OR_INVALID", `emit() chainId: ${r}`);
				throw Error(e);
			}
			if (!wm(n) || !Dm(i, r, n.name)) {
				let { message: e } = V("MISSING_OR_INVALID", `emit() event: ${JSON.stringify(n)}`);
				throw Error(e);
			}
		}), Q(this, "isValidDisconnect", async (e) => {
			if (!bm(e)) {
				let { message: t } = V("MISSING_OR_INVALID", `disconnect() params: ${e}`);
				throw Error(t);
			}
			let { topic: t } = e;
			await this.isValidSessionOrPairingTopic(t);
		}), Q(this, "isValidAuthenticate", (e) => {
			let { chains: t, uri: n, domain: r, nonce: i } = e;
			if (!Array.isArray(t) || t.length === 0) throw Error("chains is required and must be a non-empty array");
			if (!$p(n, !1)) throw Error("uri is required parameter");
			if (!$p(r, !1)) throw Error("domain is required parameter");
			if (!$p(i, !1)) throw Error("nonce is required parameter");
			if ([...new Set(t.map((e) => Ja(e).namespace))].length > 1) throw Error("Multi-namespace requests are not supported. Please request single namespace only.");
			let { namespace: a } = Ja(t[0]);
			if (a !== "eip155") throw Error("Only eip155 namespace is supported for authenticated sessions. Please use .connect() for non-eip155 chains.");
		}), Q(this, "getVerifyContext", async (e) => {
			let { attestationId: t, hash: n, encryptedId: r, metadata: i, transportType: a } = e, o = { verified: {
				verifyUrl: i.verifyUrl || "https://verify.walletconnect.org",
				validation: "UNKNOWN",
				origin: i.url || ""
			} };
			try {
				if (a === K.link_mode) {
					let e = this.getAppLinkIfEnabled(i, a);
					return o.verified.validation = e && new URL(e).origin === new URL(i.url).origin ? "VALID" : "INVALID", o;
				}
				let e = await this.client.core.verify.resolve({
					attestationId: t,
					hash: n,
					encryptedId: r,
					verifyUrl: i.verifyUrl
				});
				e && (o.verified.origin = e.origin, o.verified.isScam = e.isScam, o.verified.validation = e.origin === new URL(i.url).origin ? "VALID" : "INVALID");
			} catch (e) {
				this.client.logger.warn(e);
			}
			return this.client.logger.debug(`Verify context: ${JSON.stringify(o)}`), o;
		}), Q(this, "validateSessionProps", (e, t) => {
			Object.values(e).forEach((n, r) => {
				if (n == null) {
					let { message: i } = V("MISSING_OR_INVALID", `${t} must contain an existing value for each key. Received: ${n} for key ${Object.keys(e)[r]}`);
					throw Error(i);
				}
			});
		}), Q(this, "getPendingAuthRequest", (e) => {
			let t = this.client.auth.requests.get(e);
			return typeof t == "object" ? t : void 0;
		}), Q(this, "addToRecentlyDeleted", (e, t) => {
			if (this.recentlyDeletedMap.set(e, t), this.recentlyDeletedMap.size >= this.recentlyDeletedLimit) {
				let e = 0, t = this.recentlyDeletedLimit / 2;
				for (let n of this.recentlyDeletedMap.keys()) {
					if (e++ >= t) break;
					this.recentlyDeletedMap.delete(n);
				}
			}
		}), Q(this, "checkRecentlyDeleted", (e) => {
			let t = this.recentlyDeletedMap.get(e);
			if (t) {
				let { message: n } = V("MISSING_OR_INVALID", `Record was recently deleted - ${t}: ${e}`);
				throw Error(n);
			}
		}), Q(this, "isLinkModeEnabled", (e, t) => !e || t !== K.link_mode ? !1 : this.client.metadata?.redirect?.linkMode === !0 && this.client.metadata?.redirect?.universal !== void 0 && this.client.metadata?.redirect?.universal !== "" && e?.redirect?.universal !== void 0 && e?.redirect?.universal !== "" && e?.redirect?.linkMode === !0 && this.client.core.linkModeSupportedApps.includes(e.redirect.universal) && typeof L?.Linking < "u"), Q(this, "getAppLinkIfEnabled", (e, t) => this.isLinkModeEnabled(e, t) ? e?.redirect?.universal : void 0), Q(this, "handleLinkModeMessage", ({ url: e }) => {
			if (!e || !e.includes("wc_ev") || !e.includes("topic")) return;
			let t = Bo(e, "topic") || "", n = decodeURIComponent(Bo(e, "wc_ev") || ""), r = this.client.session.keys.includes(t);
			r && this.client.session.update(t, { transportType: K.link_mode }), this.client.core.dispatchEnvelope({
				topic: t,
				message: n,
				sessionExists: r
			});
		}), Q(this, "registerLinkModeListeners", async () => {
			var e;
			if (Ho() || uo() && (e = this.client.metadata.redirect) != null && e.linkMode) {
				let e = L?.Linking;
				if (typeof e < "u") {
					e.addEventListener("url", this.handleLinkModeMessage, this.client.name);
					let t = await e.getInitialURL();
					t && setTimeout(() => {
						this.handleLinkModeMessage({ url: t });
					}, 50);
				}
			}
		}), Q(this, "getTVFApproveParams", (e) => {
			try {
				return {
					approvedChains: zp(e.namespaces),
					approvedMethods: Bp(e.namespaces),
					approvedEvents: Vp(e.namespaces),
					sessionProperties: e.sessionProperties,
					scopedProperties: e.scopedProperties
				};
			} catch (e) {
				return this.client.logger.warn(e, "Error getting TVF approve params"), {};
			}
		}), Q(this, "getTVFParams", (e, t, n) => {
			var r;
			if (!((r = t.request) != null && r.method)) return {};
			let i = {
				correlationId: e,
				rpcMethods: [t.request.method],
				chainId: t.chainId
			};
			try {
				i.txHashes = this.extractTxHashesFromResult(t.request, n), i.contractAddresses = this.isValidContractData(t.request.params) ? [t.request.params?.[0]?.to] : [];
			} catch (e) {
				this.client.logger.warn(e, "Error getting TVF params");
			}
			return i;
		}), Q(this, "isValidContractData", (e) => {
			if (!e) return !1;
			try {
				let t = e?.data || e?.[0]?.data;
				if (!t.startsWith("0x")) return !1;
				let n = t.slice(2);
				return /^[0-9a-fA-F]*$/.test(n) ? n.length % 2 == 0 : !1;
			} catch {}
			return !1;
		}), Q(this, "extractTxHashesFromResult", (e, t) => {
			try {
				if (!t) return [];
				let n = e.method, r = sv[n];
				if (n === "sui_signTransaction") return [Jc(t.transactionBytes)];
				if (n === "near_signTransaction") return [Yc(t)];
				if (n === "near_signTransactions") return t.map((e) => Yc(e));
				if (n === "xrpl_signTransactionFor" || n === "xrpl_signTransaction") return [t.tx_json?.hash];
				if (n === "polkadot_signTransaction") return [Zm({
					transaction: e.params.transactionPayload,
					signature: t.signature
				})];
				if (n === "algo_signTxn") return Xp(t) ? t.map((e) => Zc(e)) : [Zc(t)];
				if (n === "cosmos_signDirect") return [$c(t)];
				if (n === "wallet_sendCalls") return el(t);
				if (typeof t == "string") return [t];
				let i = t[r.key];
				if (Xp(i)) return n === "solana_signAllTransactions" ? i.map((e) => qc(e)) : i;
				if (typeof i == "string") return [i];
			} catch (e) {
				this.client.logger.warn(e, "Error extracting tx hashes from result");
			}
			return [];
		});
	}
	async processPendingMessageEvents() {
		try {
			let e = this.client.session.keys, t = this.client.core.relayer.messages.getWithoutAck(e);
			for (let [e, n] of Object.entries(t)) for (let t of n) try {
				await this.onProviderMessageEvent({
					topic: e,
					message: t,
					publishedAt: Date.now()
				});
			} catch {
				this.client.logger.warn(`Error processing pending message event for topic: ${e}, message: ${t}`);
			}
		} catch (e) {
			this.client.logger.warn(e, "processPendingMessageEvents failed");
		}
	}
	isInitialized() {
		if (!this.initialized) {
			let { message: e } = V("NOT_INITIALIZED", this.name);
			throw Error(e);
		}
	}
	async confirmOnlineStateOrThrow() {
		await this.client.core.relayer.confirmOnlineStateOrThrow();
	}
	registerRelayerEvents() {
		this.client.core.relayer.on(fh.message, (e) => {
			this.onProviderMessageEvent(e);
		});
	}
	async onRelayMessage(e) {
		let { topic: t, message: n, attestation: r, transportType: i } = e, { publicKey: a } = this.client.auth.authKeys.keys.includes("wc@1.5:auth::PUB_KEY") ? this.client.auth.authKeys.get(hv) : {
			responseTopic: void 0,
			publicKey: void 0
		};
		try {
			let e = await this.client.core.crypto.decode(t, n, {
				receiverPublicKey: a,
				encoding: i === K.link_mode ? zf : Rf
			});
			ne(e) ? (this.client.core.history.set(t, e), await this.onRelayEventRequest({
				topic: t,
				payload: e,
				attestation: r,
				transportType: i,
				encryptedId: Yf(n)
			})) : ue(e) ? (await this.client.core.history.resolve(e), await this.onRelayEventResponse({
				topic: t,
				payload: e,
				transportType: i
			}), this.client.core.history.delete(t, e.id)) : (this.client.logger.error(`onRelayMessage() -> unknown payload: ${JSON.stringify(e)}`), await this.onRelayEventUnknownPayload({
				topic: t,
				payload: e,
				transportType: i
			})), await this.client.core.relayer.messages.ack(t, n);
		} catch (e) {
			this.client.logger.error(`onRelayMessage() -> failed to process an inbound message: ${n}`), this.client.logger.error(e);
		}
	}
	registerExpirerEvents() {
		this.client.core.expirer.on(Th.expired, async (e) => {
			let { topic: t, id: n } = Mo(e.target);
			if (n && this.client.pendingRequest.keys.includes(n)) return await this.deletePendingSessionRequest(n, V("EXPIRED"), !0);
			if (n && this.client.auth.requests.keys.includes(n)) return await this.deletePendingAuthRequest(n, V("EXPIRED"), !0);
			t ? this.client.session.keys.includes(t) && (await this.deleteSession({
				topic: t,
				expirerHasDeleted: !0
			}), this.client.events.emit("session_expire", { topic: t })) : n && (await this.deleteProposal(n, !0), this.client.events.emit("proposal_expire", { id: n }));
		});
	}
	registerPairingEvents() {
		this.client.core.pairing.events.on(xh.create, (e) => this.onPairingCreated(e)), this.client.core.pairing.events.on(xh.delete, (e) => {
			this.addToRecentlyDeleted(e.topic, "pairing");
		});
	}
	isValidPairingTopic(e) {
		if (!$p(e, !1)) {
			let { message: t } = V("MISSING_OR_INVALID", `pairing topic should be a string: ${e}`);
			throw Error(t);
		}
		if (!this.client.core.pairing.pairings.keys.includes(e)) {
			let { message: t } = V("NO_MATCHING_KEY", `pairing topic doesn't exist: ${e}`);
			throw Error(t);
		}
		if (Po(this.client.core.pairing.pairings.get(e).expiry)) {
			let { message: t } = V("EXPIRED", `pairing topic: ${e}`);
			throw Error(t);
		}
	}
	async isValidSessionTopic(e) {
		if (!$p(e, !1)) {
			let { message: t } = V("MISSING_OR_INVALID", `session topic should be a string: ${e}`);
			throw Error(t);
		}
		if (this.checkRecentlyDeleted(e), !this.client.session.keys.includes(e)) {
			let { message: t } = V("NO_MATCHING_KEY", `session topic doesn't exist: ${e}`);
			throw Error(t);
		}
		if (Po(this.client.session.get(e).expiry)) {
			await this.deleteSession({ topic: e });
			let { message: t } = V("EXPIRED", `session topic: ${e}`);
			throw Error(t);
		}
		if (!this.client.core.crypto.keychain.has(e)) {
			let { message: t } = V("MISSING_OR_INVALID", `session topic does not exist in keychain: ${e}`);
			throw await this.deleteSession({ topic: e }), Error(t);
		}
	}
	async isValidSessionOrPairingTopic(e) {
		if (this.checkRecentlyDeleted(e), this.client.session.keys.includes(e)) await this.isValidSessionTopic(e);
		else if (this.client.core.pairing.pairings.keys.includes(e)) this.isValidPairingTopic(e);
		else if ($p(e, !1)) {
			let { message: t } = V("NO_MATCHING_KEY", `session or pairing topic doesn't exist: ${e}`);
			throw Error(t);
		} else {
			let { message: t } = V("MISSING_OR_INVALID", `session or pairing topic should be a string: ${e}`);
			throw Error(t);
		}
	}
	async isValidProposalId(e) {
		if (!ym(e)) {
			let { message: t } = V("MISSING_OR_INVALID", `proposal id should be a number: ${e}`);
			throw Error(t);
		}
		if (!this.client.proposal.keys.includes(e)) {
			let { message: t } = V("NO_MATCHING_KEY", `proposal id doesn't exist: ${e}`);
			throw Error(t);
		}
		if (Po(this.client.proposal.get(e).expiryTimestamp)) {
			await this.deleteProposal(e);
			let { message: t } = V("EXPIRED", `proposal id: ${e}`);
			throw Error(t);
		}
	}
	validateRequestExpiry(e) {
		if (e && !Mm(e, av)) {
			let { message: t } = V("MISSING_OR_INVALID", `request() expiry: ${e}. Expiry must be a number (in seconds) between ${av.min} and ${av.max}`);
			throw Error(t);
		}
	}
}, Tv = class extends m0 {
	constructor(e, t) {
		super(e, t, $0, X0), this.core = e, this.logger = t;
	}
}, Ev = class extends m0 {
	constructor(e, t) {
		super(e, t, tv, X0), this.core = e, this.logger = t;
	}
}, Dv = class extends m0 {
	constructor(e, t) {
		super(e, t, cv, X0, (e) => e.id), this.core = e, this.logger = t;
	}
}, Ov = class extends m0 {
	constructor(e, t) {
		super(e, t, dv, mv, () => hv), this.core = e, this.logger = t;
	}
}, kv = class extends m0 {
	constructor(e, t) {
		super(e, t, fv, mv), this.core = e, this.logger = t;
	}
}, Av = class extends m0 {
	constructor(e, t) {
		super(e, t, pv, mv, (e) => e.id), this.core = e, this.logger = t;
	}
}, jv = Object.defineProperty, Mv = (e, t, n) => t in e ? jv(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Nv = (e, t, n) => Mv(e, typeof t == "symbol" ? t : t + "", n), Pv = class {
	constructor(e, t) {
		this.core = e, this.logger = t, Nv(this, "authKeys"), Nv(this, "pairingTopics"), Nv(this, "requests"), this.authKeys = new Ov(this.core, this.logger), this.pairingTopics = new kv(this.core, this.logger), this.requests = new Av(this.core, this.logger);
	}
	async init() {
		await this.authKeys.init(), await this.pairingTopics.init(), await this.requests.init();
	}
}, Fv = Object.defineProperty, Iv = (e, t, n) => t in e ? Fv(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, $ = (e, t, n) => Iv(e, typeof t == "symbol" ? t : t + "", n), Lv = class e extends Vt {
	constructor(e) {
		super(e), $(this, "protocol", "wc"), $(this, "version", 2), $(this, "name", Z0.name), $(this, "metadata"), $(this, "core"), $(this, "logger"), $(this, "events", new bt.EventEmitter()), $(this, "engine"), $(this, "session"), $(this, "proposal"), $(this, "pendingRequest"), $(this, "auth"), $(this, "signConfig"), $(this, "on", (e, t) => this.events.on(e, t)), $(this, "once", (e, t) => this.events.once(e, t)), $(this, "off", (e, t) => this.events.off(e, t)), $(this, "removeListener", (e, t) => this.events.removeListener(e, t)), $(this, "removeAllListeners", (e) => this.events.removeAllListeners(e)), $(this, "connect", async (e) => {
			try {
				return await this.engine.connect(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "pair", async (e) => {
			try {
				return await this.engine.pair(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "approve", async (e) => {
			try {
				return await this.engine.approve(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "reject", async (e) => {
			try {
				return await this.engine.reject(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "update", async (e) => {
			try {
				return await this.engine.update(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "extend", async (e) => {
			try {
				return await this.engine.extend(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "request", async (e) => {
			try {
				return await this.engine.request(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "respond", async (e) => {
			try {
				return await this.engine.respond(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "ping", async (e) => {
			try {
				return await this.engine.ping(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "emit", async (e) => {
			try {
				return await this.engine.emit(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "disconnect", async (e) => {
			try {
				return await this.engine.disconnect(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "find", (e) => {
			try {
				return this.engine.find(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "getPendingSessionRequests", () => {
			try {
				return this.engine.getPendingSessionRequests();
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "authenticate", async (e, t) => {
			try {
				return await this.engine.authenticate(e, t);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "formatAuthMessage", (e) => {
			try {
				return this.engine.formatAuthMessage(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "approveSessionAuthenticate", async (e) => {
			try {
				return await this.engine.approveSessionAuthenticate(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), $(this, "rejectSessionAuthenticate", async (e) => {
			try {
				return await this.engine.rejectSessionAuthenticate(e);
			} catch (e) {
				throw this.logger.error(e.message), e;
			}
		}), this.name = e?.name || Z0.name, this.metadata = vo(e?.metadata), this.signConfig = e?.signConfig;
		let t = Qm({
			logger: e?.logger || Z0.logger,
			name: this.name
		});
		this.logger = t, this.core = e?.core || new J0(e), this.session = new Ev(this.core, this.logger), this.proposal = new Tv(this.core, this.logger), this.pendingRequest = new Dv(this.core, this.logger), this.engine = new wv(this), this.auth = new Pv(this.core, this.logger);
	}
	static async init(t) {
		let n = new e(t);
		return await n.initialize(), n;
	}
	get context() {
		return Oe(this.logger);
	}
	get pairing() {
		return this.core.pairing.pairings;
	}
	async initialize() {
		this.logger.trace("Initialized");
		try {
			await this.core.start(), await this.session.init(), await this.proposal.init(), await this.pendingRequest.init(), await this.auth.init(), await this.engine.init(), this.logger.info("SignClient Initialization Success");
		} catch (e) {
			throw this.logger.info("SignClient Initialization Failure"), this.logger.error(e.message), e;
		}
	}
};
// node_modules/@reown/appkit/node_modules/@walletconnect/universal-provider/dist/index.js
F();
function Rv(e) {
	return Number.isSafeInteger(e) && e >= 0;
}
function zv(e) {
	return e != null && typeof e != "function" && Rv(e.length);
}
function Bv(e) {
	return e === "__proto__";
}
function Vv(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
function Hv(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function Uv(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
var Wv = "[object RegExp]", Gv = "[object String]", Kv = "[object Number]", qv = "[object Boolean]", Jv = "[object Arguments]", Yv = "[object Symbol]", Xv = "[object Date]", Zv = "[object Map]", Qv = "[object Set]", $v = "[object Array]", ey = "[object ArrayBuffer]", ty = "[object Object]", ny = "[object DataView]", ry = "[object Uint8Array]", iy = "[object Uint8ClampedArray]", ay = "[object Uint16Array]", oy = "[object Uint32Array]", sy = "[object Int8Array]", cy = "[object Int16Array]", ly = "[object Int32Array]", uy = "[object Float32Array]", dy = "[object Float64Array]";
function fy(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function py(e, t) {
	return my(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function my(e, t, n, r = /* @__PURE__ */ new Map(), i = void 0) {
	let a = i?.(e, t, n, r);
	if (a !== void 0) return a;
	if (Vv(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = my(e[a], a, n, r, i);
		return Object.hasOwn(e, "index") && (t.index = e.index), Object.hasOwn(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		r.set(e, t);
		for (let [a, o] of e) t.set(a, my(o, a, n, r, i));
		return t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		r.set(e, t);
		for (let a of e) t.add(my(a, void 0, n, r, i));
		return t;
	}
	if (typeof I < "u" && I.isBuffer(e)) return e.subarray();
	if (fy(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = my(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), hy(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), hy(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), hy(t, e, n, r, i), t;
	}
	if (e instanceof Error) {
		let t = new e.constructor();
		return r.set(e, t), t.message = e.message, t.name = e.name, t.stack = e.stack, t.cause = e.cause, hy(t, e, n, r, i), t;
	}
	if (e instanceof Boolean) {
		let t = new Boolean(e.valueOf());
		return r.set(e, t), hy(t, e, n, r, i), t;
	}
	if (e instanceof Number) {
		let t = new Number(e.valueOf());
		return r.set(e, t), hy(t, e, n, r, i), t;
	}
	if (e instanceof String) {
		let t = new String(e.valueOf());
		return r.set(e, t), hy(t, e, n, r, i), t;
	}
	if (typeof e == "object" && gy(e)) {
		let t = Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), hy(t, e, n, r, i), t;
	}
	return e;
}
function hy(e, t, n = e, r, i) {
	let a = [...Object.keys(t), ...Hv(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = my(t[s], s, n, r, i));
	}
}
function gy(e) {
	switch (Uv(e)) {
		case Jv:
		case $v:
		case ey:
		case ny:
		case qv:
		case Xv:
		case uy:
		case dy:
		case sy:
		case cy:
		case ly:
		case Zv:
		case Kv:
		case ty:
		case Wv:
		case Qv:
		case Gv:
		case Yv:
		case ry:
		case iy:
		case ay:
		case oy: return !0;
		default: return !1;
	}
}
function _y(e, t) {
	return py(e, (n, r, i, a) => {
		let o = t?.(n, r, i, a);
		if (o !== void 0) return o;
		if (typeof e == "object") {
			if (Uv(e) === ty && typeof e.constructor != "function") {
				let t = {};
				return a.set(e, t), hy(t, e, i, a), t;
			}
			switch (Object.prototype.toString.call(e)) {
				case Kv:
				case Gv:
				case qv: {
					let t = new e.constructor(e?.valueOf());
					return hy(t, e), t;
				}
				case Jv: {
					let t = {};
					return hy(t, e), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
				}
				default: return;
			}
		}
	});
}
function vy(e) {
	return _y(e);
}
function yy(e) {
	return typeof e == "object" && !!e && Uv(e) === "[object Arguments]";
}
function by(e) {
	return typeof e == "object" && !!e;
}
function xy(e) {
	return by(e) && zv(e);
}
function Sy() {}
function Cy(e) {
	return fy(e);
}
function wy(e) {
	if (typeof e != "object" || !e) return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	if (Object.prototype.toString.call(e) !== "[object Object]") {
		let t = e[Symbol.toStringTag];
		return t == null || !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable ? !1 : e.toString() === `[object ${t}]`;
	}
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function Ty(e) {
	if (Vv(e)) return e;
	if (Array.isArray(e) || fy(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	let t = Object.getPrototypeOf(e);
	if (t == null) return Object.assign(Object.create(t), e);
	let n = t.constructor;
	if (e instanceof Date || e instanceof Map || e instanceof Set) return new n(e);
	if (e instanceof RegExp) {
		let t = new n(e);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof DataView) return new n(e.buffer.slice(0));
	if (e instanceof Error) {
		let t;
		return t = e instanceof AggregateError ? new n(e.errors, e.message, { cause: e.cause }) : new n(e.message, { cause: e.cause }), t.stack = e.stack, Object.assign(t, e), t;
	}
	if (typeof File < "u" && e instanceof File) return new n([e], e.name, {
		type: e.type,
		lastModified: e.lastModified
	});
	if (typeof e == "object") {
		let n = Object.create(t);
		return Object.assign(n, e);
	}
	return e;
}
function Ey(e, ...t) {
	let n = t.slice(0, -1), r = t[t.length - 1], i = e;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		i = Dy(i, t, r, /* @__PURE__ */ new Map());
	}
	return i;
}
function Dy(e, t, n, r) {
	if (Vv(e) && (e = Object(e)), typeof t != "object" || !t) return e;
	if (r.has(t)) return Ty(r.get(t));
	if (r.set(t, e), Array.isArray(t)) {
		t = t.slice();
		for (let e = 0; e < t.length; e++) t[e] = t[e] ?? void 0;
	}
	let i = [...Object.keys(t), ...Hv(t)];
	for (let a = 0; a < i.length; a++) {
		let o = i[a];
		if (Bv(o)) continue;
		let s = t[o], c = e[o];
		if (yy(s) && (s = { ...s }), yy(c) && (c = { ...c }), typeof I < "u" && I.isBuffer(s) && (s = vy(s)), Array.isArray(s)) {
			if (Array.isArray(c)) {
				let e = [], t = Reflect.ownKeys(c);
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					e[r] = c[r];
				}
				c = e;
			} else if (xy(c)) {
				let e = [];
				for (let t = 0; t < c.length; t++) e[t] = c[t];
				c = e;
			} else c = [];
		}
		let l = n(c, s, o, e, t, r);
		l === void 0 ? Array.isArray(s) || by(c) && by(s) && (wy(c) || wy(s) || Cy(c) || Cy(s)) ? e[o] = Dy(c, s, n, r) : c == null && wy(s) ? e[o] = Dy({}, s, n, r) : c == null && Cy(s) ? e[o] = vy(s) : (c === void 0 || s !== void 0) && (e[o] = s) : e[o] = l;
	}
	return e;
}
function Oy(e, ...t) {
	return Ey(e, ...t, Sy);
}
var ky = "error", Ay = "wss://relay.walletconnect.org", jy = "wc", My = "universal_provider", Ny = `${jy}@2:${My}:`, Py = "https://rpc.walletconnect.org/v1/", Fy = "generic", Iy = `${Py}bundler`, Ly = "call_status", Ry = 86400, zy = { DEFAULT_CHAIN_CHANGED: "default_chain_changed" }, By = Object.defineProperty, Vy = Object.defineProperties, Hy = Object.getOwnPropertyDescriptors, Uy = Object.getOwnPropertySymbols, Wy = Object.prototype.hasOwnProperty, Gy = Object.prototype.propertyIsEnumerable, Ky = (e, t, n) => t in e ? By(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, qy = (e, t) => {
	for (var n in t ||= {}) Wy.call(t, n) && Ky(e, n, t[n]);
	if (Uy) for (var n of Uy(t)) Gy.call(t, n) && Ky(e, n, t[n]);
	return e;
}, Jy = (e, t) => Vy(e, Hy(t));
function Yy(e, t, n) {
	let r = Ja(e);
	return t.rpcMap?.[r.reference] || `${Py}?chainId=${r.namespace}:${r.reference}&projectId=${n}`;
}
function Xy(e) {
	return e.includes(":") ? e.split(":")[1] : e;
}
function Zy(e) {
	return e.map((e) => `${e.split(":")[0]}:${e.split(":")[1]}`);
}
function Qy(e, t) {
	let n = Object.keys(t.namespaces).filter((t) => t.includes(e));
	if (!n.length) return [];
	let r = [];
	return n.forEach((e) => {
		let n = t.namespaces[e].accounts;
		r.push(...n);
	}), r;
}
function $y(e) {
	return Object.fromEntries(Object.entries(e).filter(([e, t]) => t?.chains?.length && t?.chains?.length > 0));
}
function e2(e = {}, t = {}) {
	return Oy($y(t2(e)), $y(t2(t)));
}
function t2(e) {
	let t = {};
	if (!Zp(e)) return t;
	for (let [n, r] of Object.entries(e)) {
		let e = Wp(n) ? [n] : r.chains, i = r.methods || [], a = r.events || [], o = r.rpcMap || {}, s = Gp(n);
		t[s] = Jy(qy(qy({}, t[s]), r), {
			chains: Fo(e, t[s]?.chains),
			methods: Fo(i, t[s]?.methods),
			events: Fo(a, t[s]?.events)
		}), (Zp(o) || Zp(t[s]?.rpcMap || {})) && (t[s].rpcMap = qy(qy({}, o), t[s]?.rpcMap));
	}
	return t;
}
function n2(e) {
	return e.includes(":") ? e.split(":")[2] : e;
}
function r2(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		let e = r.methods || [], i = r.events || [], a = r.accounts || [];
		t[n] = {
			chains: Wp(n) ? [n] : r.chains ? r.chains : Zy(r.accounts),
			methods: e,
			events: i,
			accounts: a
		};
	}
	return t;
}
function i2(e) {
	return typeof e == "number" ? e : e.includes("0x") ? parseInt(e, 16) : (e = e.includes(":") ? e.split(":")[1] : e, isNaN(Number(e)) ? e : Number(e));
}
function a2(e) {
	try {
		let t = JSON.parse(e);
		return typeof t == "object" && !!t && !Array.isArray(t);
	} catch {
		return !1;
	}
}
var o2 = {}, s2 = (e) => o2[e], c2 = (e, t) => {
	o2[e] = t;
}, l2 = Object.defineProperty, u2 = Object.getOwnPropertySymbols, d2 = Object.prototype.hasOwnProperty, f2 = Object.prototype.propertyIsEnumerable, p2 = (e, t, n) => t in e ? l2(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, m2 = (e, t) => {
	for (var n in t ||= {}) d2.call(t, n) && p2(e, n, t[n]);
	if (u2) for (var n of u2(t)) f2.call(t, n) && p2(e, n, t[n]);
	return e;
}, h2 = "eip155", g2 = [
	"atomic",
	"flow-control",
	"paymasterService",
	"sessionKeys",
	"auxiliaryFunds"
], _2 = (e) => e && e.startsWith("0x") ? BigInt(e).toString(10) : e, v2 = (e) => e && e.startsWith("0x") ? e : `0x${BigInt(e).toString(16)}`, y2 = (e) => Object.keys(e).filter((e) => g2.includes(e)).reduce((t, n) => (t[n] = b2(e[n]), t), {}), b2 = (e) => typeof e == "string" && a2(e) ? JSON.parse(e) : e, x2 = (e, t, n) => {
	let { sessionProperties: r = {}, scopedProperties: i = {} } = e, a = {};
	if (!Zp(i) && !Zp(r)) return;
	let o = y2(r);
	for (let e of n) {
		let n = _2(e);
		if (!n) continue;
		a[v2(n)] = o;
		let r = i?.[`${h2}:${n}`];
		if (r) {
			let e = r?.[`${h2}:${n}:${t}`];
			a[v2(n)] = m2(m2({}, a[v2(n)]), y2(e || r));
		}
	}
	for (let [e, t] of Object.entries(a)) Object.keys(t).length === 0 && delete a[e];
	return Object.keys(a).length > 0 ? a : void 0;
}, S2 = Object.defineProperty, C2 = (e, t, n) => t in e ? S2(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, w2 = (e, t, n) => C2(e, typeof t == "symbol" ? t : t + "", n), T2, E2 = class e {
	constructor(e) {
		w2(this, "storage"), this.storage = e;
	}
	async getItem(e) {
		return await this.storage.getItem(e);
	}
	async setItem(e, t) {
		return await this.storage.setItem(e, t);
	}
	async removeItem(e) {
		return await this.storage.removeItem(e);
	}
	static getStorage(t) {
		return T2 ||= new e(t), T2;
	}
}, D2 = Object.defineProperty, O2 = Object.defineProperties, k2 = Object.getOwnPropertyDescriptors, A2 = Object.getOwnPropertySymbols, j2 = Object.prototype.hasOwnProperty, M2 = Object.prototype.propertyIsEnumerable, N2 = (e, t, n) => t in e ? D2(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, P2 = (e, t) => {
	for (var n in t ||= {}) j2.call(t, n) && N2(e, n, t[n]);
	if (A2) for (var n of A2(t)) M2.call(t, n) && N2(e, n, t[n]);
	return e;
}, F2 = (e, t) => O2(e, k2(t));
async function I2(e, t) {
	let n = Ja(e.result.capabilities.caip345.caip2), r = e.result.capabilities.caip345.transactionHashes, i = await Promise.allSettled(r.map((e) => L2(n.reference, e, t))), a = i.filter((e) => e.status === "fulfilled").map((e) => e.value).filter((e) => e);
	i.filter((e) => e.status === "rejected").forEach((e) => console.warn("Failed to fetch transaction receipt:", e.reason));
	let o = !a.length || a.some((e) => !e), s = a.every((e) => e?.status === "0x1"), c = a.every((e) => e?.status === "0x0"), l = a.some((e) => e?.status === "0x0"), u;
	return o ? u = 100 : s ? u = 200 : c ? u = 500 : l && (u = 600), {
		id: e.result.id,
		version: e.request.version,
		atomic: e.request.atomicRequired,
		chainId: e.request.chainId,
		capabilities: e.result.capabilities,
		receipts: a,
		status: u
	};
}
async function L2(e, t, n) {
	return await n(parseInt(e)).request(ie("eth_getTransactionReceipt", [t]));
}
async function R2({ sendCalls: e, storage: t }) {
	let n = await t.getItem(Ly);
	await t.setItem(Ly, F2(P2({}, n), { [e.result.id]: {
		request: e.request,
		result: e.result,
		expiry: No(Ry)
	} }));
}
async function z2({ resultId: e, storage: t }) {
	let n = await t.getItem(Ly);
	if (n) {
		delete n[e], await t.setItem(Ly, n);
		for (let e in n) Po(n[e].expiry) && delete n[e];
		await t.setItem(Ly, n);
	}
}
async function B2({ resultId: e, storage: t }) {
	let n = (await t.getItem(Ly))?.[e];
	if (n && !Po(n.expiry)) return n;
	await z2({
		resultId: e,
		storage: t
	});
}
var V2 = Object.defineProperty, H2 = Object.defineProperties, U2 = Object.getOwnPropertyDescriptors, W2 = Object.getOwnPropertySymbols, G2 = Object.prototype.hasOwnProperty, K2 = Object.prototype.propertyIsEnumerable, q2 = (e, t, n) => t in e ? V2(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, J2 = (e, t) => {
	for (var n in t ||= {}) G2.call(t, n) && q2(e, n, t[n]);
	if (W2) for (var n of W2(t)) K2.call(t, n) && q2(e, n, t[n]);
	return e;
}, Y2 = (e, t) => H2(e, U2(t)), X2 = (e, t, n) => q2(e, typeof t == "symbol" ? t : t + "", n), Z2 = class {
	constructor(e) {
		X2(this, "name", "eip155"), X2(this, "client"), X2(this, "chainId"), X2(this, "namespace"), X2(this, "httpProviders"), X2(this, "events"), X2(this, "storage"), this.namespace = e.namespace, this.events = s2("events"), this.client = s2("client"), this.httpProviders = this.createHttpProviders(), this.chainId = parseInt(this.getDefaultChain()), this.storage = E2.getStorage(this.client.core.storage);
	}
	async request(e) {
		switch (e.request.method) {
			case "eth_requestAccounts":
			case "eth_accounts": return this.getAccounts();
			case "wallet_switchEthereumChain": return await this.handleSwitchChain(e);
			case "eth_chainId": return parseInt(this.getDefaultChain());
			case "wallet_getCapabilities": return await this.getCapabilities(e);
			case "wallet_getCallsStatus": return await this.getCallStatus(e);
			case "wallet_sendCalls": return await this.sendCalls(e);
		}
		return this.namespace.methods.includes(e.request.method) ? await this.client.request(e) : this.getHttpProvider().request(e.request);
	}
	updateNamespace(e) {
		this.namespace = Object.assign(this.namespace, e);
	}
	setDefaultChain(e, t) {
		this.httpProviders[e] || this.setHttpProvider(parseInt(e), t);
		let n = this.chainId;
		this.chainId = parseInt(e), this.events.emit(zy.DEFAULT_CHAIN_CHANGED, {
			currentCaipChainId: `${this.name}:${e}`,
			previousCaipChainId: `${this.name}:${n}`
		});
	}
	requestAccounts() {
		return this.getAccounts();
	}
	getDefaultChain() {
		if (this.chainId) return this.chainId.toString();
		if (this.namespace.defaultChain) return this.namespace.defaultChain;
		let e = this.namespace.chains[0];
		if (!e) throw Error("ChainId not found");
		return e.split(":")[1];
	}
	createHttpProvider(e, t) {
		let n = t || Yy(`${this.name}:${e}`, this.namespace, this.client.core.projectId);
		if (!n) throw Error(`No RPC url provided for chainId: ${e}`);
		return new le(new pe(n, s2("disableProviderPing")));
	}
	setHttpProvider(e, t) {
		let n = this.createHttpProvider(e, t);
		n && (this.httpProviders[e] = n);
	}
	createHttpProviders() {
		let e = {};
		return this.namespace.chains.forEach((t) => {
			let n = parseInt(Xy(t));
			e[n] = this.createHttpProvider(n, this.namespace.rpcMap?.[t]);
		}), e;
	}
	getAccounts() {
		let e = this.namespace.accounts;
		return e ? [...new Set(e.filter((e) => e.split(":")[1] === this.chainId.toString()).map((e) => e.split(":")[2]))] : [];
	}
	getHttpProvider(e) {
		let t = e || this.chainId;
		return this.httpProviders[t] || (this.httpProviders = Y2(J2({}, this.httpProviders), { [t]: this.createHttpProvider(t) }), this.httpProviders[t]);
	}
	async handleSwitchChain(e) {
		let t = e.request.params ? e.request.params[0]?.chainId : "0x0";
		t = t.startsWith("0x") ? t : `0x${t}`;
		let n = parseInt(t, 16);
		if (this.isChainApproved(n)) this.setDefaultChain(`${n}`);
		else if (this.namespace.methods.includes("wallet_switchEthereumChain")) await this.client.request({
			topic: e.topic,
			request: {
				method: e.request.method,
				params: [{ chainId: t }]
			},
			chainId: this.namespace.chains?.[0]
		}), this.setDefaultChain(`${n}`);
		else throw Error(`Failed to switch to chain 'eip155:${n}'. The chain is not approved or the wallet does not support 'wallet_switchEthereumChain' method.`);
		return null;
	}
	isChainApproved(e) {
		return this.namespace.chains.includes(`${this.name}:${e}`);
	}
	async getCapabilities(e) {
		let t = e.request?.params?.[0], n = e.request?.params?.[1] || [];
		if (!t) throw Error("Missing address parameter in `wallet_getCapabilities` request");
		let r = this.client.session.get(e.topic), i = r?.sessionProperties?.capabilities || {}, a = `${t}${n.length > 0 ? n.join(",") : `0x${this.chainId.toString(16)}`}`, o = i?.[a];
		if (o) return o;
		let s;
		try {
			s = x2(r, t, n);
		} catch (e) {
			console.warn("Failed to extract capabilities from session", e);
		}
		if (s) return s;
		let c = await this.client.request(e);
		try {
			await this.client.session.update(e.topic, { sessionProperties: Y2(J2({}, r.sessionProperties || {}), { capabilities: Y2(J2({}, i || {}), { [a]: c }) }) });
		} catch (e) {
			console.warn("Failed to update session with capabilities", e);
		}
		return c;
	}
	async getCallStatus(e) {
		let t = this.client.session.get(e.topic), n = t.sessionProperties?.bundler_name;
		if (n) {
			let t = this.getBundlerUrl(e.chainId, n);
			try {
				return await this.getUserOperationReceipt(t, e);
			} catch (e) {
				console.warn("Failed to fetch call status from bundler", e, t);
			}
		}
		let r = t.sessionProperties?.bundler_url;
		if (r) try {
			return await this.getUserOperationReceipt(r, e);
		} catch (e) {
			console.warn("Failed to fetch call status from custom bundler", e, r);
		}
		let i = await B2({
			resultId: e.request.params?.[0],
			storage: this.storage
		});
		if (i) try {
			return await I2(i, this.getHttpProvider.bind(this));
		} catch (e) {
			console.warn("Failed to fetch call status from stored send calls", e, i);
		}
		if (this.namespace.methods.includes(e.request.method)) return await this.client.request(e);
		throw Error("Fetching call status not approved by the wallet.");
	}
	async getUserOperationReceipt(e, t) {
		let n = new URL(e), r = await fetch(n, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(ie("eth_getUserOperationReceipt", [t.request.params?.[0]]))
		});
		if (!r.ok) throw Error(`Failed to fetch user operation receipt - ${r.status}`);
		return await r.json();
	}
	getBundlerUrl(e, t) {
		return `${Iy}?projectId=${this.client.core.projectId}&chainId=${e}&bundler=${t}`;
	}
	async sendCalls(e) {
		let t = await this.client.request(e), n = e.request.params?.[0], r = t?.id, i = t?.capabilities || {}, a = i?.caip345?.caip2, o = i?.caip345?.transactionHashes;
		return r && a && o != null && o.length && await R2({
			sendCalls: {
				request: n,
				result: t
			},
			storage: this.storage
		}), t;
	}
}, Q2 = Object.defineProperty, $2 = (e, t, n) => t in e ? Q2(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, e4 = (e, t, n) => $2(e, typeof t == "symbol" ? t : t + "", n), t4 = class {
	constructor(e) {
		e4(this, "name", Fy), e4(this, "client"), e4(this, "httpProviders"), e4(this, "events"), e4(this, "namespace"), e4(this, "chainId"), this.namespace = e.namespace, this.events = s2("events"), this.client = s2("client"), this.chainId = this.getDefaultChain(), this.name = this.getNamespaceName(), this.httpProviders = this.createHttpProviders();
	}
	updateNamespace(e) {
		this.namespace.chains = [...new Set((this.namespace.chains || []).concat(e.chains || []))], this.namespace.accounts = [...new Set((this.namespace.accounts || []).concat(e.accounts || []))], this.namespace.methods = [...new Set((this.namespace.methods || []).concat(e.methods || []))], this.namespace.events = [...new Set((this.namespace.events || []).concat(e.events || []))], this.httpProviders = this.createHttpProviders();
	}
	requestAccounts() {
		return this.getAccounts();
	}
	request(e) {
		return this.namespace.methods.includes(e.request.method) ? this.client.request(e) : this.getHttpProvider(e.chainId).request(e.request);
	}
	setDefaultChain(e, t) {
		this.httpProviders[e] || this.setHttpProvider(e, t);
		let n = this.chainId;
		this.chainId = e, this.events.emit(zy.DEFAULT_CHAIN_CHANGED, {
			currentCaipChainId: `${this.name}:${e}`,
			previousCaipChainId: `${this.name}:${n}`
		});
	}
	getDefaultChain() {
		if (this.chainId) return this.chainId;
		if (this.namespace.defaultChain) return this.namespace.defaultChain;
		let e = this.namespace.chains[0];
		if (!e) throw Error("ChainId not found");
		return e.split(":")[1];
	}
	getNamespaceName() {
		let e = this.namespace.chains[0];
		if (!e) throw Error("ChainId not found");
		return Ja(e).namespace;
	}
	getAccounts() {
		let e = this.namespace.accounts;
		return e ? [...new Set(e.filter((e) => e.split(":")[1] === this.chainId.toString()).map((e) => e.split(":")[2]))] : [];
	}
	createHttpProviders() {
		var e;
		let t = {};
		return (e = this.namespace?.accounts) == null || e.forEach((e) => {
			let n = Ja(e), r = this.namespace?.rpcMap?.[`${n.namespace}:${n.reference}`];
			t[n.reference] = this.createHttpProvider(e, r);
		}), t;
	}
	getHttpProvider(e) {
		let t = Ja(e).reference, n = this.httpProviders[t];
		if (typeof n > "u") throw Error(`JSON-RPC provider for ${e} not found`);
		return n;
	}
	setHttpProvider(e, t) {
		let n = this.createHttpProvider(e, t);
		n && (this.httpProviders[e] = n);
	}
	createHttpProvider(e, t) {
		let n = t || Yy(e, this.namespace, this.client.core.projectId);
		if (!n) throw Error(`No RPC url provided for chainId: ${e}`);
		return new le(new pe(n, s2("disableProviderPing")));
	}
}, n4 = Object.defineProperty, r4 = Object.defineProperties, i4 = Object.getOwnPropertyDescriptors, a4 = Object.getOwnPropertySymbols, o4 = Object.prototype.hasOwnProperty, s4 = Object.prototype.propertyIsEnumerable, c4 = (e, t, n) => t in e ? n4(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, l4 = (e, t) => {
	for (var n in t ||= {}) o4.call(t, n) && c4(e, n, t[n]);
	if (a4) for (var n of a4(t)) s4.call(t, n) && c4(e, n, t[n]);
	return e;
}, u4 = (e, t) => r4(e, i4(t)), d4 = (e, t, n) => c4(e, typeof t == "symbol" ? t : t + "", n), f4 = class e {
	constructor(e) {
		d4(this, "client"), d4(this, "namespaces"), d4(this, "optionalNamespaces"), d4(this, "sessionProperties"), d4(this, "scopedProperties"), d4(this, "events", new bt.default()), d4(this, "rpcProviders", {}), d4(this, "session"), d4(this, "providerOpts"), d4(this, "logger"), d4(this, "uri"), d4(this, "disableProviderPing", !1), d4(this, "connectParams"), this.providerOpts = e, this.logger = Qm({
			logger: e.logger ?? ky,
			name: this.providerOpts.name ?? My
		}), this.disableProviderPing = e?.disableProviderPing || !1;
	}
	static async init(t) {
		let n = new e(t);
		return await n.initialize(), n;
	}
	async request(e, t, n) {
		let [r, i] = this.validateChain(t);
		if (!this.session) throw Error("Please call connect() before request()");
		return await this.getProvider(r).request({
			request: l4({}, e),
			chainId: `${r}:${i}`,
			topic: this.session.topic,
			expiry: n
		});
	}
	sendAsync(e, t, n, r) {
		let i = (/* @__PURE__ */ new Date()).getTime();
		this.request(e, n, r).then((e) => t(null, ae(i, e))).catch((e) => t(e, void 0));
	}
	async enable() {
		if (!this.client) throw Error("Sign Client not initialized");
		return this.session || await this.connect({
			namespaces: this.namespaces,
			optionalNamespaces: this.optionalNamespaces,
			sessionProperties: this.sessionProperties,
			scopedProperties: this.scopedProperties
		}), await this.requestAccounts();
	}
	async disconnect() {
		if (!this.session) throw Error("Please call connect() before enable()");
		await this.client.disconnect({
			topic: this.session?.topic,
			reason: H("USER_DISCONNECTED")
		}), await this.cleanup();
	}
	async connect(e) {
		if (!this.client) throw Error("Sign Client not initialized");
		if (this.connectParams = e, this.setNamespaces(e), this.cleanupPendingPairings(), !e.skipPairing) return await this.pair(e.pairingTopic);
	}
	async authenticate(e, t) {
		if (!this.client) throw Error("Sign Client not initialized");
		this.setNamespaces(e), await this.cleanupPendingPairings();
		let { uri: n, response: r } = await this.client.authenticate(e, t);
		n && (this.uri = n, this.events.emit("display_uri", n));
		let i = await r();
		if (this.session = i.session, this.session) {
			let e = r2(this.session.namespaces);
			this.namespaces = e2(this.namespaces, e), await this.persist("namespaces", this.namespaces), this.onConnect();
		}
		return i;
	}
	on(e, t) {
		this.events.on(e, t);
	}
	once(e, t) {
		this.events.once(e, t);
	}
	removeListener(e, t) {
		this.events.removeListener(e, t);
	}
	off(e, t) {
		this.events.off(e, t);
	}
	get isWalletConnect() {
		return !0;
	}
	async pair(e) {
		let { uri: t, approval: n } = await this.client.connect({
			pairingTopic: e,
			requiredNamespaces: this.namespaces,
			optionalNamespaces: this.optionalNamespaces,
			sessionProperties: this.sessionProperties,
			scopedProperties: this.scopedProperties,
			authentication: this.connectParams?.authentication,
			walletPay: this.connectParams?.walletPay
		});
		t && (this.uri = t, this.events.emit("display_uri", t));
		let r = await n();
		this.session = r;
		let i = r2(r.namespaces);
		return this.namespaces = e2(this.namespaces, i), await this.persist("namespaces", this.namespaces), await this.persist("optionalNamespaces", this.optionalNamespaces), this.onConnect(), this.session;
	}
	setDefaultChain(e, t) {
		try {
			if (!this.session) return;
			let [n, r] = this.validateChain(e), i = this.getProvider(n);
			i ? i.setDefaultChain(r, t) : this.session && this.logger.warn(`Provider for namespace '${n}' not found in setDefaultChain`);
		} catch (e) {
			if (!/Please call connect/.test(e.message)) throw e;
		}
	}
	async cleanupPendingPairings(e = {}) {
		try {
			this.logger.info("Cleaning up inactive pairings...");
			let t = this.client.pairing.getAll();
			if (!Xp(t)) return;
			for (let n of t) e.deletePairings ? this.client.core.expirer.set(n.topic, 0) : await this.client.core.relayer.subscriber.unsubscribe(n.topic);
			this.logger.info(`Inactive pairings cleared: ${t.length}`);
		} catch (e) {
			this.logger.warn(e, "Failed to cleanup pending pairings");
		}
	}
	abortPairingAttempt() {
		this.logger.warn("abortPairingAttempt is deprecated. This is now a no-op.");
	}
	async checkStorage() {
		this.namespaces = await this.getFromStore("namespaces") || {}, this.optionalNamespaces = await this.getFromStore("optionalNamespaces") || {}, this.session && this.createProviders();
	}
	async initialize() {
		this.logger.trace("Initialized"), await this.createClient(), await this.checkStorage(), this.registerEventListeners();
	}
	async createClient() {
		if (this.client = this.providerOpts.client || await Lv.init({
			core: this.providerOpts.core,
			logger: this.providerOpts.logger || ky,
			relayUrl: this.providerOpts.relayUrl || Ay,
			projectId: this.providerOpts.projectId,
			metadata: this.providerOpts.metadata,
			storageOptions: this.providerOpts.storageOptions,
			storage: this.providerOpts.storage,
			name: this.providerOpts.name,
			customStoragePrefix: this.providerOpts.customStoragePrefix,
			telemetryEnabled: this.providerOpts.telemetryEnabled
		}), this.providerOpts.session) try {
			this.session = this.client.session.get(this.providerOpts.session.topic);
		} catch (e) {
			throw this.logger.error(e, "Failed to get session"), /* @__PURE__ */ Error(`The provided session: ${this.providerOpts?.session?.topic} doesn't exist in the Sign client`);
		}
		else {
			let e = this.client.session.getAll();
			this.session = e[0];
		}
		this.logger.trace("SignClient Initialized");
	}
	createProviders() {
		if (!this.client) throw Error("Sign Client not initialized");
		if (!this.session) throw Error("Session not initialized. Please call connect() before enable()");
		let e = [...new Set(Object.keys(this.session.namespaces).map((e) => Gp(e)))];
		c2("client", this.client), c2("events", this.events), c2("disableProviderPing", this.disableProviderPing), e.forEach((e) => {
			if (!this.session) return;
			let t = Qy(e, this.session);
			if (t?.length === 0) return;
			let n = Zy(t), r = u4(l4({}, e2(this.namespaces, this.optionalNamespaces)[e]), {
				accounts: t,
				chains: n
			});
			e === "eip155" ? this.rpcProviders[e] = new Z2({ namespace: r }) : this.rpcProviders[e] = new t4({ namespace: r });
		});
	}
	registerEventListeners() {
		if (typeof this.client > "u") throw Error("Sign Client is not initialized");
		this.client.on("session_ping", (e) => {
			let { topic: t } = e;
			t === this.session?.topic && this.events.emit("session_ping", e);
		}), this.client.on("session_event", (e) => {
			let { params: t, topic: n } = e;
			if (n !== this.session?.topic) return;
			let { event: r } = t;
			if (r.name === "accountsChanged") {
				let e = r.data;
				e && Xp(e) && this.events.emit("accountsChanged", e.map(n2));
			} else if (r.name === "chainChanged") {
				let e = t.chainId, n = t.event.data, r = Gp(e), i = i2(e) === i2(n) ? e : `${r}:${i2(n)}`;
				this.onChainChanged({ currentCaipChainId: i });
			} else this.events.emit(r.name, r.data);
			this.events.emit("session_event", e);
		}), this.client.on("session_update", ({ topic: e, params: t }) => {
			if (e !== this.session?.topic) return;
			let { namespaces: n } = t, r = this.client?.session.get(e);
			this.session = u4(l4({}, r), { namespaces: n }), this.onSessionUpdate(), this.events.emit("session_update", {
				topic: e,
				params: t
			});
		}), this.client.on("session_delete", async (e) => {
			e.topic === this.session?.topic && (await this.cleanup(), this.events.emit("session_delete", e), this.events.emit("disconnect", u4(l4({}, H("USER_DISCONNECTED")), { data: e.topic })));
		}), this.on(zy.DEFAULT_CHAIN_CHANGED, (e) => {
			this.onChainChanged(u4(l4({}, e), { internal: !0 }));
		});
	}
	getProvider(e) {
		return this.rpcProviders[e] || this.rpcProviders[Fy];
	}
	onSessionUpdate() {
		Object.keys(this.rpcProviders).forEach((e) => {
			this.getProvider(e).updateNamespace(this.session?.namespaces[e]);
		});
	}
	setNamespaces(e) {
		let { namespaces: t = {}, optionalNamespaces: n = {}, sessionProperties: r, scopedProperties: i } = e;
		this.optionalNamespaces = e2(t, n), this.sessionProperties = r, this.scopedProperties = i;
	}
	validateChain(e) {
		let [t, n] = e?.split(":") || ["", ""];
		if (!this.namespaces || !Object.keys(this.namespaces).length) return [t, n];
		if (t && !Object.keys(this.namespaces || {}).map((e) => Gp(e)).includes(t)) throw Error(`Namespace '${t}' is not configured. Please call connect() first with namespace config.`);
		if (t && n) return [t, n];
		let r = Gp(Object.keys(this.namespaces)[0]);
		return [r, this.rpcProviders[r].getDefaultChain()];
	}
	async requestAccounts() {
		let [e] = this.validateChain();
		return await this.getProvider(e).requestAccounts();
	}
	async onChainChanged({ currentCaipChainId: e, previousCaipChainId: t, internal: n = !1 }) {
		if (!this.namespaces) return;
		let [r, i] = this.validateChain(e);
		if (i) {
			if (this.updateNamespaceChain(r, i), n) this.events.emit("chainChanged", i), this.emitAccountsChangedOnChainChange({
				namespace: r,
				currentCaipChainId: e,
				previousCaipChainId: t
			});
			else {
				let e = this.getProvider(r);
				e ? e.setDefaultChain(i) : this.session && this.logger.warn(`Provider for namespace '${r}' not found during chain change`);
			}
			await this.persist("namespaces", this.namespaces);
		}
	}
	emitAccountsChangedOnChainChange({ namespace: e, currentCaipChainId: t, previousCaipChainId: n }) {
		try {
			if (n === t) return;
			let r = this.session?.namespaces[e]?.accounts;
			if (!r) return;
			let i = r.filter((e) => e.includes(`${t}:`)).map(n2);
			if (!Xp(i)) return;
			this.events.emit("accountsChanged", i);
		} catch (e) {
			this.logger.warn(e, "Failed to emit accountsChanged on chain change");
		}
	}
	updateNamespaceChain(e, t) {
		if (!this.namespaces) return;
		let n = this.namespaces[e] ? e : `${e}:${t}`, r = {
			chains: [],
			methods: [],
			events: [],
			defaultChain: t
		};
		this.namespaces[n] ? this.namespaces[n] && (this.namespaces[n].defaultChain = t) : this.namespaces[n] = r;
	}
	onConnect() {
		this.createProviders(), this.events.emit("connect", { session: this.session });
	}
	async cleanup() {
		this.connectParams = void 0, this.namespaces = void 0, this.optionalNamespaces = void 0, this.sessionProperties = void 0, await this.deleteFromStore("namespaces"), await this.deleteFromStore("optionalNamespaces"), await this.deleteFromStore("sessionProperties"), this.session = void 0, this.cleanupPendingPairings({ deletePairings: !0 }), await this.cleanupStorage();
	}
	async persist(e, t) {
		let n = this.session?.topic || "";
		await this.client.core.storage.setItem(`${Ny}/${e}${n}`, t);
	}
	async getFromStore(e) {
		let t = this.session?.topic || "";
		return await this.client.core.storage.getItem(`${Ny}/${e}${t}`);
	}
	async deleteFromStore(e) {
		let t = this.session?.topic || "";
		await this.client.core.storage.removeItem(`${Ny}/${e}${t}`);
	}
	async cleanupStorage() {
		try {
			if (this.client?.session.length > 0) return;
			let e = await this.client.core.storage.getKeys();
			for (let t of e) t.startsWith(Ny) && await this.client.core.storage.removeItem(t);
		} catch (e) {
			this.logger.warn(e, "Failed to cleanup storage");
		}
	}
};
// node_modules/base-x/src/esm/index.js
function p4(e) {
	if (e.length >= 255) throw TypeError("Alphabet too long");
	let t = /* @__PURE__ */ new Uint8Array(256);
	for (let e = 0; e < t.length; e++) t[e] = 255;
	for (let n = 0; n < e.length; n++) {
		let r = e.charAt(n), i = r.charCodeAt(0);
		if (t[i] !== 255) throw TypeError(r + " is ambiguous");
		t[i] = n;
	}
	let n = e.length, r = e.charAt(0), i = Math.log(n) / Math.log(256), a = Math.log(256) / Math.log(n);
	function o(t) {
		if (t instanceof Uint8Array || (ArrayBuffer.isView(t) ? t = new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : Array.isArray(t) && (t = Uint8Array.from(t))), !(t instanceof Uint8Array)) throw TypeError("Expected Uint8Array");
		if (t.length === 0) return "";
		let i = 0, o = 0, s = 0, c = t.length;
		for (; s !== c && t[s] === 0;) s++, i++;
		let l = (c - s) * a + 1 >>> 0, u = new Uint8Array(l);
		for (; s !== c;) {
			let e = t[s], r = 0;
			for (let t = l - 1; (e !== 0 || r < o) && t !== -1; t--, r++) e += 256 * u[t] >>> 0, u[t] = e % n >>> 0, e = e / n >>> 0;
			if (e !== 0) throw Error("Non-zero carry");
			o = r, s++;
		}
		let d = l - o;
		for (; d !== l && u[d] === 0;) d++;
		let f = r.repeat(i);
		for (; d < l; ++d) f += e.charAt(u[d]);
		return f;
	}
	function s(e) {
		if (typeof e != "string") throw TypeError("Expected String");
		if (e.length === 0) return /* @__PURE__ */ new Uint8Array();
		let a = 0, o = 0, s = 0;
		for (; e[a] === r;) o++, a++;
		let c = (e.length - a) * i + 1 >>> 0, l = new Uint8Array(c);
		for (; a < e.length;) {
			let r = e.charCodeAt(a);
			if (r > 255) return;
			let i = t[r];
			if (i === 255) return;
			let o = 0;
			for (let e = c - 1; (i !== 0 || o < s) && e !== -1; e--, o++) i += n * l[e] >>> 0, l[e] = i % 256 >>> 0, i = i / 256 >>> 0;
			if (i !== 0) throw Error("Non-zero carry");
			s = o, a++;
		}
		let u = c - s;
		for (; u !== c && l[u] === 0;) u++;
		let d = new Uint8Array(o + (c - u)), f = o;
		for (; u !== c;) d[f++] = l[u++];
		return d;
	}
	function c(e) {
		let t = s(e);
		if (t) return t;
		throw Error("Non-base" + n + " character");
	}
	return {
		encode: o,
		decodeUnsafe: s,
		decode: c
	};
}
var m4 = p4("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"), h4 = {
	ERROR_CODE_UNRECOGNIZED_CHAIN_ID: 4902,
	ERROR_CODE_DEFAULT: 5e3,
	ERROR_INVALID_CHAIN_ID: 32603
}, g4 = class extends ft {
	async setUniversalProvider(e) {
		if (!this.namespace) throw Error("UniversalAdapter:setUniversalProvider - namespace is required");
		return this.addConnector(new pt({
			provider: e,
			caipNetworks: this.getCaipNetworks(),
			namespace: this.namespace
		})), Promise.resolve();
	}
	async connect(e) {
		return Promise.resolve({
			id: "WALLET_CONNECT",
			type: "WALLET_CONNECT",
			chainId: Number(e.chainId),
			provider: this.provider,
			address: ""
		});
	}
	async disconnect() {
		try {
			await this.getWalletConnectConnector().disconnect(), this.emit("disconnect");
		} catch (e) {
			console.warn("UniversalAdapter:disconnect - error", e);
		}
		return { connections: [] };
	}
	syncConnections() {
		return Promise.resolve();
	}
	async writeSolanaTransaction() {
		return Promise.resolve({ hash: "" });
	}
	async getAccounts({ namespace: e }) {
		let t = (this.provider?.session?.namespaces?.[e]?.accounts || []).filter((e, t, n) => n.indexOf(e) === t);
		return Promise.resolve({ accounts: t.map((t) => u.createAccount({
			caipAddress: t,
			type: e === "bip122" ? "payment" : "eoa"
		})) });
	}
	async syncConnectors() {
		return Promise.resolve();
	}
	async getBalance(e) {
		if (!(e.caipNetwork && f.BALANCE_SUPPORTED_CHAINS.includes(e.caipNetwork?.chainNamespace)) || e.caipNetwork?.testnet) return {
			balance: "0.00",
			symbol: e.caipNetwork?.nativeCurrency.symbol || ""
		};
		let t = E.getAccountData();
		if (t?.balanceLoading && e.chainId === E.state.activeCaipNetwork?.id) return {
			balance: t?.balance || "0.00",
			symbol: t?.balanceSymbol || ""
		};
		let n = (await E.fetchTokenBalance()).find((t) => t.chainId === `${e.caipNetwork?.chainNamespace}:${e.chainId}` && t.symbol === e.caipNetwork?.nativeCurrency.symbol);
		return {
			balance: n?.quantity.numeric || "0.00",
			symbol: n?.symbol || e.caipNetwork?.nativeCurrency.symbol || ""
		};
	}
	async signMessage(e) {
		let { provider: t, message: n, address: r } = e;
		if (!t) throw Error("UniversalAdapter:signMessage - provider is undefined");
		let i = "";
		return i = E.state.activeCaipNetwork?.chainNamespace === g.CHAIN.SOLANA ? (await t.request({
			method: "solana_signMessage",
			params: {
				message: m4.encode(new TextEncoder().encode(n)),
				pubkey: r
			}
		}, E.state.activeCaipNetwork?.caipNetworkId)).signature : await t.request({
			method: "personal_sign",
			params: [n, r]
		}, E.state.activeCaipNetwork?.caipNetworkId), { signature: i };
	}
	async estimateGas() {
		return Promise.resolve({ gas: BigInt(0) });
	}
	async sendTransaction() {
		return Promise.resolve({ hash: "" });
	}
	walletGetAssets(e) {
		return Promise.resolve({});
	}
	async writeContract() {
		return Promise.resolve({ hash: "" });
	}
	emitFirstAvailableConnection() {}
	parseUnits() {
		return 0n;
	}
	formatUnits() {
		return "0";
	}
	async getCapabilities() {
		return Promise.resolve({});
	}
	async grantPermissions() {
		return Promise.resolve({});
	}
	async revokePermissions() {
		return Promise.resolve("0x");
	}
	async syncConnection() {
		return Promise.resolve({
			id: "WALLET_CONNECT",
			type: "WALLET_CONNECT",
			chainId: 1,
			provider: this.provider,
			address: ""
		});
	}
	async switchNetwork(e) {
		let { caipNetwork: t } = e, n = this.getWalletConnectConnector();
		if (t.chainNamespace === g.CHAIN.EVM) try {
			await n.provider?.request({
				method: "wallet_switchEthereumChain",
				params: [{ chainId: Xe(t.id) }]
			});
		} catch (e) {
			if (e.code === h4.ERROR_CODE_UNRECOGNIZED_CHAIN_ID || e.code === h4.ERROR_INVALID_CHAIN_ID || e.code === h4.ERROR_CODE_DEFAULT || e?.data?.originalError?.code === h4.ERROR_CODE_UNRECOGNIZED_CHAIN_ID) try {
				await n.provider?.request({
					method: "wallet_addEthereumChain",
					params: [{
						chainId: Xe(t.id),
						rpcUrls: [t?.rpcUrls.chainDefault?.http],
						chainName: t.name,
						nativeCurrency: t.nativeCurrency,
						blockExplorerUrls: [t.blockExplorers?.default.url]
					}]
				});
			} catch {
				throw Error("Chain is not supported");
			}
		}
		n.provider.setDefaultChain(t.caipNetworkId);
	}
	getWalletConnectProvider() {
		return this.connectors.find((e) => e.type === "WALLET_CONNECT")?.provider;
	}
}, _4 = [
	"email",
	"socials",
	"swaps",
	"onramp",
	"activity",
	"reownBranding",
	"multiWallet",
	"emailCapture",
	"payWithExchange",
	"payments",
	"reownAuthentication",
	"headless"
], v4 = {
	email: {
		apiFeatureName: "social_login",
		localFeatureName: "email",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => {
			if (!e?.config) return !1;
			let t = e.config;
			return !!e.isEnabled && t.includes("email");
		},
		processFallback: (e) => e === void 0 ? f.DEFAULT_REMOTE_FEATURES.email : !!e
	},
	socials: {
		apiFeatureName: "social_login",
		localFeatureName: "socials",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => {
			if (!e?.config) return !1;
			let t = e.config;
			return e.isEnabled && t.length > 0 ? t.filter((e) => e !== "email") : !1;
		},
		processFallback: (e) => e === void 0 ? f.DEFAULT_REMOTE_FEATURES.socials : typeof e == "boolean" ? e ? f.DEFAULT_REMOTE_FEATURES.socials : !1 : e
	},
	swaps: {
		apiFeatureName: "swap",
		localFeatureName: "swaps",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => {
			if (!e?.config) return !1;
			let t = e.config;
			return e.isEnabled && t.length > 0 ? t : !1;
		},
		processFallback: (e) => e === void 0 ? f.DEFAULT_REMOTE_FEATURES.swaps : typeof e == "boolean" ? e ? f.DEFAULT_REMOTE_FEATURES.swaps : !1 : e
	},
	onramp: {
		apiFeatureName: "onramp",
		localFeatureName: "onramp",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => {
			if (!e?.config) return !1;
			let t = e.config;
			return e.isEnabled && t.length > 0 ? t : !1;
		},
		processFallback: (e) => e === void 0 ? f.DEFAULT_REMOTE_FEATURES.onramp : typeof e == "boolean" ? e ? f.DEFAULT_REMOTE_FEATURES.onramp : !1 : e
	},
	activity: {
		apiFeatureName: "activity",
		localFeatureName: "history",
		returnType: !1,
		isLegacy: !0,
		isAvailableOnBasic: !1,
		processApi: (e) => !!e.isEnabled,
		processFallback: (e) => e === void 0 ? f.DEFAULT_REMOTE_FEATURES.activity : !!e
	},
	reownBranding: {
		apiFeatureName: "reown_branding",
		localFeatureName: "reownBranding",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => !!e.isEnabled,
		processFallback: (e) => e === void 0 ? f.DEFAULT_REMOTE_FEATURES.reownBranding : !!e
	},
	emailCapture: {
		apiFeatureName: "email_capture",
		localFeatureName: "emailCapture",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => e.isEnabled && (e.config ?? []),
		processFallback: (e) => !1
	},
	multiWallet: {
		apiFeatureName: "multi_wallet",
		localFeatureName: "multiWallet",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => !!e.isEnabled,
		processFallback: () => f.DEFAULT_REMOTE_FEATURES.multiWallet
	},
	payWithExchange: {
		apiFeatureName: "fund_from_exchange",
		localFeatureName: "payWithExchange",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => !!e.isEnabled,
		processFallback: () => f.DEFAULT_REMOTE_FEATURES.payWithExchange
	},
	payments: {
		apiFeatureName: "payments",
		localFeatureName: "payments",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => !!e.isEnabled,
		processFallback: () => f.DEFAULT_REMOTE_FEATURES.payments
	},
	reownAuthentication: {
		apiFeatureName: "reown_authentication",
		localFeatureName: "reownAuthentication",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => !!e.isEnabled,
		processFallback: (e) => e === void 0 ? f.DEFAULT_REMOTE_FEATURES.reownAuthentication : !!e
	},
	headless: {
		apiFeatureName: "headless",
		localFeatureName: "headless",
		returnType: !1,
		isLegacy: !1,
		isAvailableOnBasic: !1,
		processApi: (e) => !!e.isEnabled,
		processFallback: () => f.DEFAULT_REMOTE_FEATURES.headless
	}
}, y4 = {
	localSettingsOverridden: /* @__PURE__ */ new Set(),
	getApiConfig(e, t) {
		return t?.find((t) => t.id === e);
	},
	addWarning(e, t) {
		if (e !== void 0) {
			let e = v4[t], n = e.isLegacy ? `"features.${e.localFeatureName}" (now "${t}")` : `"features.${t}"`;
			this.localSettingsOverridden.add(n);
		}
	},
	processFeature(e, t, n, r, i) {
		let a = v4[e], o = t[a.localFeatureName];
		if (i && !a.isAvailableOnBasic) return !1;
		if (r) {
			let t = this.getApiConfig(a.apiFeatureName, n);
			return t?.config === null ? this.processFallbackFeature(e, o) : t?.config ? (o !== void 0 && this.addWarning(o, e), this.processApiFeature(e, t)) : !1;
		}
		return this.processFallbackFeature(e, o);
	},
	processApiFeature(e, t) {
		return v4[e].processApi(t);
	},
	processFallbackFeature(e, t) {
		return v4[e].processFallback(t);
	},
	async fetchRemoteFeatures(e) {
		let t = e.basic ?? !1, n = e.features || {};
		this.localSettingsOverridden.clear();
		let r = null, i = !1;
		try {
			r = await O.fetchProjectConfig(), i = r != null;
		} catch (e) {
			console.warn("[Reown Config] Failed to fetch remote project configuration. Using local/default values.", e);
		}
		let a = i && !t ? f.DEFAULT_REMOTE_FEATURES : f.DEFAULT_REMOTE_FEATURES_DISABLED;
		try {
			for (let e of _4) {
				let o = this.processFeature(e, n, r, i, t);
				Object.assign(a, { [e]: o });
			}
		} catch (e) {
			return console.warn("[Reown Config] Failed to process the configuration from Cloud. Using default values.", e), f.DEFAULT_REMOTE_FEATURES;
		}
		if (i && this.localSettingsOverridden.size > 0) {
			let e = `Your local configuration for ${Array.from(this.localSettingsOverridden).join(", ")} was ignored because a remote configuration was successfully fetched. Please manage these features via your project dashboard on dashboard.reown.com.`;
			We.open({ debugMessage: _t.ALERT_WARNINGS.LOCAL_CONFIGURATION_IGNORED.debugMessage(e) }, "warning");
		}
		return a;
	}
}, b4 = class {
	constructor(e) {
		this.chainNamespaces = [], this.features = {}, this.remoteFeatures = {}, this.reportedAlertErrors = {}, this.getCaipNetwork = (e, t) => e ? E.getCaipNetworks(e)?.find((e) => e.id === t) || E.getNetworkData(e)?.caipNetwork || E.getRequestedCaipNetworks(e).filter((t) => t.chainNamespace === e)?.[0] : E.state.activeCaipNetwork || this.defaultCaipNetwork, this.getCaipNetworkId = () => {
			let e = this.getCaipNetwork();
			if (e) return e.id;
		}, this.getCaipNetworks = (e) => E.getCaipNetworks(e), this.getActiveChainNamespace = () => E.state.activeChain, this.setRequestedCaipNetworks = (e, t) => {
			E.setRequestedCaipNetworks(e, t);
		}, this.getApprovedCaipNetworkIds = () => E.getAllApprovedCaipNetworkIds(), this.getCaipAddress = (e) => E.state.activeChain === e || !e ? E.state.activeCaipAddress : E.state.chains.get(e)?.accountState?.caipAddress, this.setClientId = (e) => {
			n.setClientId(e);
		}, this.getProvider = (e) => T.getProvider(e), this.getProviderType = (e) => T.getProviderId(e), this.getPreferredAccountType = (e) => w(e), this.setCaipAddress = (e, t, n = !1) => {
			E.setAccountProp("caipAddress", e, t, n), E.setAccountProp("address", u.getPlainAddress(e), t, n);
		}, this.setBalance = (e, t, n) => {
			E.setAccountProp("balance", e, n), E.setAccountProp("balanceSymbol", t, n);
		}, this.setProfileName = (e, t) => {
			E.setAccountProp("profileName", e, t);
		}, this.setProfileImage = (e, t) => {
			E.setAccountProp("profileImage", e, t);
		}, this.setUser = (e, t) => {
			E.setAccountProp("user", e, t);
		}, this.resetAccount = (e) => {
			E.resetAccount(e);
		}, this.setCaipNetwork = (e) => {
			E.setActiveCaipNetwork(e);
		}, this.setCaipNetworkOfNamespace = (e, t) => {
			E.setChainNetworkData(t, { caipNetwork: e });
		}, this.setStatus = (e, t) => {
			E.setAccountProp("status", e, t), b.isConnected() ? d.setConnectionStatus("connected") : d.setConnectionStatus("disconnected");
		}, this.getAddressByChainNamespace = (e) => E.getAccountData(e)?.address, this.setConnectors = (e) => {
			let t = [...b.state.allConnectors, ...e];
			b.setConnectors(t);
		}, this.setConnections = (e, t) => {
			d.setConnections(e, t), C.setConnections(e, t);
		}, this.fetchIdentity = (e) => n.fetchIdentity(e), this.getReownName = (e) => rt.getNamesForAddress(e), this.getConnectors = () => b.getConnectors(), this.getConnectorImage = (e) => r.getConnectorImage(e), this.getConnections = (e) => this.remoteFeatures.multiWallet ? k.getConnectionsData(e).connections : (We.open(g.REMOTE_FEATURES_ALERTS.MULTI_WALLET_NOT_ENABLED.DEFAULT, "info"), []), this.getRecentConnections = (e) => this.remoteFeatures.multiWallet ? k.getConnectionsData(e).recentConnections : (We.open(g.REMOTE_FEATURES_ALERTS.MULTI_WALLET_NOT_ENABLED.DEFAULT, "info"), []), this.switchConnection = async (e) => {
			this.remoteFeatures.multiWallet ? await C.switchConnection(e) : We.open(g.REMOTE_FEATURES_ALERTS.MULTI_WALLET_NOT_ENABLED.DEFAULT, "info");
		}, this.deleteConnection = (e) => {
			this.remoteFeatures.multiWallet ? (d.deleteAddressFromConnection(e), C.syncStorageConnections()) : We.open(g.REMOTE_FEATURES_ALERTS.MULTI_WALLET_NOT_ENABLED.DEFAULT, "info");
		}, this.setConnectedWalletInfo = (e, t) => {
			let n = T.getProviderId(t), r = e ? {
				...e,
				type: n
			} : void 0;
			E.setAccountProp("connectedWalletInfo", r, t);
		}, this.getIsConnectedState = () => !!E.state.activeCaipAddress, this.addAddressLabel = (e, t, n) => {
			let r = E.getAccountData(n)?.addressLabels || {};
			E.setAccountProp("addressLabels", {
				...r,
				[e]: t
			}, n);
		}, this.removeAddressLabel = (e, t) => {
			let n = E.getAccountData(t)?.addressLabels || {};
			E.setAccountProp("addressLabels", {
				...n,
				[e]: void 0
			}, t);
		}, this.getAddress = (e) => {
			let t = e || E.state.activeChain;
			return E.getAccountData(t)?.address;
		}, this.resetNetwork = (e) => {
			E.resetNetwork(e);
		}, this.addConnector = (e) => {
			b.addConnector(e);
		}, this.resetWcConnection = () => {
			C.resetWcConnection();
		}, this.setAddressExplorerUrl = (e, t) => {
			E.setAccountProp("addressExplorerUrl", e, t);
		}, this.setSmartAccountDeployed = (e, t) => {
			E.setAccountProp("smartAccountDeployed", e, t);
		}, this.setPreferredAccountType = (e, t) => {
			E.setAccountProp("preferredAccountType", e, t);
		}, this.setEIP6963Enabled = (e) => {
			t.setEIP6963Enabled(e);
		}, this.handleUnsafeRPCRequest = () => {
			if (this.isOpen()) {
				if (this.isTransactionStackEmpty()) return;
				this.redirect("ApproveTransaction");
			} else this.open({ view: "ApproveTransaction" });
		}, this.options = e, this.version = e.sdkVersion, this.caipNetworks = this.extendCaipNetworks(e), this.chainNamespaces = this.getChainNamespacesSet(e.adapters, this.caipNetworks), this.defaultCaipNetwork = this.extendDefaultCaipNetwork(e), this.chainAdapters = this.createAdapters(e.adapters), this.readyPromise = this.initialize(e);
	}
	getChainNamespacesSet(e, t) {
		let n = e?.map((e) => e.namespace).filter((e) => !!e);
		if (n?.length) return [...new Set(n)];
		let r = t?.map((e) => e.chainNamespace);
		return [...new Set(r)];
	}
	async initialize(e) {
		if (this.initializeProjectSettings(e), this.initControllers(e), await this.initChainAdapters(), this.sendInitializeEvent(e), e.features?.headless && !M.hasInjectedConnectors() && O.prefetch({
			fetchNetworkImages: !1,
			fetchConnectorImages: !1,
			fetchWalletRanks: !1,
			fetchRecommendedWallets: !0
		}), t.state.enableReconnect ? (await this.syncExistingConnection(), await this.syncAdapterConnections()) : await this.unSyncExistingConnection(), !e.basic && !e.manualWCControl && (this.remoteFeatures = await y4.fetchRemoteFeatures(e)), await O.fetchUsage(), t.setRemoteFeatures(this.remoteFeatures), this.remoteFeatures.onramp && $e.setOnrampProviders(this.remoteFeatures.onramp), (t.state.remoteFeatures?.email || Array.isArray(t.state.remoteFeatures?.socials) && t.state.remoteFeatures?.socials.length > 0) && await this.checkAllowedOrigins(), t.state.features?.reownAuthentication || t.state.remoteFeatures?.reownAuthentication) {
			let { ReownAuthentication: e } = await import("./features-lsyx1K89.js"), n = t.state.siwx;
			n instanceof e || (n && console.warn("ReownAuthentication option is enabled, SIWX configuration will be overridden."), t.setSIWX(new e()));
		}
	}
	async openSend(e) {
		let t = e.namespace || E.state.activeChain, n = this.getCaipAddress(t), r = this.getCaipNetwork(t)?.id;
		if (!n) throw Error("openSend: caipAddress not found");
		if (r?.toString() !== e.chainId.toString()) {
			let n = E.getCaipNetworkById(e.chainId, t);
			if (!n) throw Error(`openSend: caipNetwork with chainId ${e.chainId} not found`);
			await this.switchNetwork(n, { throwOnFailure: !0 });
		}
		try {
			let t = vt.getTokenSymbolByAddress(e.assetAddress);
			t && await O.fetchTokenImages([t]);
		} catch {}
		return await _.open({
			view: "WalletSend",
			data: { send: e }
		}), new Promise((e, t) => {
			let n = x.subscribeKey("hash", (t) => {
				t && (i(), e({ hash: t }));
			}), r = _.subscribe((e) => {
				e.open || (i(), t(/* @__PURE__ */ Error("Modal closed")));
			}), i = this.createCleanupHandler([n, r]);
		});
	}
	toModalOptions() {
		function e(e) {
			return e?.view === "Swap";
		}
		function t(e) {
			return e?.view === "WalletSend";
		}
		return {
			isSwap: e,
			isSend: t
		};
	}
	async checkAllowedOrigins() {
		try {
			let e = await O.fetchAllowedOrigins();
			if (!u.isClient()) return;
			let t = window.location.origin;
			ut.isOriginAllowed(t, e, g.DEFAULT_ALLOWED_ANCESTORS) || We.open(_t.ALERT_ERRORS.ORIGIN_NOT_ALLOWED, "error");
		} catch (e) {
			if (!(e instanceof Error)) return;
			switch (e.message) {
				case "RATE_LIMITED":
					We.open(_t.ALERT_ERRORS.RATE_LIMITED_APP_CONFIGURATION, "error");
					break;
				case "SERVER_ERROR": {
					let t = e.cause instanceof Error ? e.cause : e;
					We.open({
						displayMessage: _t.ALERT_ERRORS.SERVER_ERROR_APP_CONFIGURATION.displayMessage,
						debugMessage: _t.ALERT_ERRORS.SERVER_ERROR_APP_CONFIGURATION.debugMessage(t.message)
					}, "error");
					break;
				}
			}
		}
	}
	createCleanupHandler(e) {
		return () => {
			e.forEach((e) => {
				try {
					e();
				} catch {}
			});
		};
	}
	sendInitializeEvent(e) {
		let { ...t } = e;
		delete t.adapters, delete t.universalProvider, N.sendEvent({
			type: "track",
			event: "INITIALIZE",
			properties: {
				...t,
				networks: e.networks.map((e) => e.id),
				siweConfig: { options: e.siweConfig?.options || {} }
			}
		});
	}
	initControllers(e) {
		this.initializeOptionsController(e), this.initializeChainController(e), this.initializeThemeController(e), this.initializeConnectionController(e), this.initializeConnectorController();
	}
	initAdapterController() {
		D.initialize(this.chainAdapters);
	}
	initializeThemeController(e) {
		e.themeMode && y.setThemeMode(e.themeMode), e.themeVariables && y.setThemeVariables(e.themeVariables);
	}
	initializeChainController(e) {
		if (!this.connectionControllerClient) throw Error("ConnectionControllerClient must be set");
		E.initialize(e.adapters ?? [], this.caipNetworks, { connectionControllerClient: this.connectionControllerClient });
		let t = this.getDefaultNetwork();
		t && E.setActiveCaipNetwork(t);
	}
	initializeConnectionController(e) {
		C.initialize(e.adapters ?? []), C.setWcBasic(e.basic ?? !1);
	}
	initializeConnectorController() {
		b.initialize(this.chainNamespaces);
	}
	initializeProjectSettings(e) {
		t.setProjectId(e.projectId), t.setSdkVersion(e.sdkVersion);
	}
	initializeOptionsController(e) {
		t.setDebug(e.debug !== !1), t.setEnableWalletGuide(e.enableWalletGuide !== !1), t.setEnableWallets(e.enableWallets !== !1), t.setEIP6963Enabled(e.enableEIP6963 !== !1), t.setEnableCoinbase(e.enableCoinbase !== !1), t.setEnableNetworkSwitch(e.enableNetworkSwitch !== !1), t.setEnableReconnect(e.enableReconnect !== !1), t.setEnableMobileFullScreen(e.enableMobileFullScreen === !0), t.setCoinbasePreference(e.coinbasePreference), t.setEnableAuthLogger(e.enableAuthLogger !== !1), t.setCustomRpcUrls(e.customRpcUrls), t.setEnableEmbedded(e.enableEmbedded), t.setAllWallets(e.allWallets), t.setIncludeWalletIds(e.includeWalletIds), t.setExcludeWalletIds(e.excludeWalletIds), t.setFeaturedWalletIds(e.featuredWalletIds), t.setTokens(e.tokens), t.setTermsConditionsUrl(e.termsConditionsUrl), t.setPrivacyPolicyUrl(e.privacyPolicyUrl), t.setCustomWallets(e.customWallets), t.setFeatures(e.features), t.setAllowUnsupportedChain(e.allowUnsupportedChain), t.setUniversalProviderConfigOverride(e.universalProviderConfigOverride), t.setPreferUniversalLinks(e.experimental_preferUniversalLinks), t.setDefaultAccountTypes(e.defaultAccountTypes);
		let n = this.getDefaultMetaData();
		if (!e.metadata && n && (e.metadata = n), t.setMetadata(e.metadata), t.setDisableAppend(e.disableAppend), t.setEnableEmbedded(e.enableEmbedded), t.setSIWX(e.siwx), this.features = t.state.features ?? {}, !e.projectId) We.open(_t.ALERT_ERRORS.PROJECT_ID_NOT_CONFIGURED, "error");
		else if (e.adapters?.find((e) => e.namespace === g.CHAIN.EVM) && e.siweConfig) {
			if (e.siwx) throw Error("Cannot set both `siweConfig` and `siwx` options");
			t.setSIWX(e.siweConfig.mapToSIWX());
		}
	}
	getDefaultMetaData() {
		return u.isClient() ? {
			name: document.getElementsByTagName("title")?.[0]?.textContent || "",
			description: document.querySelector("meta[property=\"og:description\"]")?.content || "",
			url: window.location.origin,
			icons: [document.querySelector("link[rel~=\"icon\"]")?.href || ""]
		} : null;
	}
	setUnsupportedNetwork(e) {
		let t = this.getActiveChainNamespace();
		if (t) {
			let n = Ye.getUnsupportedNetwork(`${t}:${e}`);
			E.setActiveCaipNetwork(n);
		}
	}
	getDefaultNetwork() {
		return Ye.getCaipNetworkFromStorage(this.defaultCaipNetwork);
	}
	extendCaipNetwork(e, t) {
		return Ye.extendCaipNetwork(e, {
			customNetworkImageUrls: t.chainImages,
			projectId: t.projectId
		});
	}
	extendCaipNetworks(e) {
		return Ye.extendCaipNetworks(e.networks, {
			customNetworkImageUrls: e.chainImages,
			customRpcUrls: e.customRpcUrls,
			projectId: e.projectId
		});
	}
	extendDefaultCaipNetwork(e) {
		let t = e.networks.find((t) => t.id === e.defaultNetwork?.id);
		return t ? Ye.extendCaipNetwork(t, {
			customNetworkImageUrls: e.chainImages,
			customRpcUrls: e.customRpcUrls,
			projectId: e.projectId
		}) : void 0;
	}
	async disconnectConnector(e, n) {
		try {
			this.setLoading(!0, e);
			let r = { connections: [] }, i = this.getAdapter(e);
			return (E.state.chains.get(e)?.accountState?.caipAddress || !t.state.enableReconnect) && i?.disconnect && (r = await i.disconnect({ id: n })), this.setLoading(!1, e), r;
		} catch (t) {
			throw this.setLoading(!1, e), Error(`Failed to disconnect chains: ${t.message}`);
		}
	}
	createClients() {
		this.connectionControllerClient = {
			connectWalletConnect: async () => {
				let e = E.state.activeChain, t = this.getAdapter(e), n = this.getCaipNetwork(e)?.id, r = C.getConnections(e), i = this.remoteFeatures.multiWallet, a = r.length > 0;
				if (!t) throw Error("Adapter not found");
				let o = await t.connectWalletConnect(n);
				a && i || this.close(), this.setClientId(o?.clientId || null), d.setConnectedNamespaces([...E.state.chains.keys()]), await this.syncWalletConnectAccount(), await Ue.initializeIfEnabled();
			},
			connectExternal: async (e) => {
				let t = await this.onConnectExternal(e);
				return await this.connectInactiveNamespaces(e, t), t ? { address: t.address } : void 0;
			},
			reconnectExternal: async ({ id: e, info: t, type: n, provider: r }) => {
				let i = E.state.activeChain, a = this.getAdapter(i);
				if (!i) throw Error("reconnectExternal: namespace not found");
				if (!a) throw Error("reconnectExternal: adapter not found");
				a?.reconnect && (await a?.reconnect({
					id: e,
					info: t,
					type: n,
					provider: r,
					chainId: this.getCaipNetwork()?.id
				}), d.addConnectedNamespace(i), this.syncConnectedWalletInfo(i));
			},
			disconnectConnector: async (e) => {
				await this.disconnectConnector(e.namespace, e.id);
			},
			disconnect: async (e) => {
				let { id: t, chainNamespace: n, initialDisconnect: r } = e || {}, i = n || E.state.activeChain, a = b.getConnectorId(i), o = t === g.CONNECTOR_ID.AUTH || a === g.CONNECTOR_ID.AUTH, s = t === g.CONNECTOR_ID.WALLET_CONNECT || a === g.CONNECTOR_ID.WALLET_CONNECT;
				try {
					let e = Array.from(E.state.chains.keys()), i = n ? [n] : e;
					(s || o) && (i = e);
					let a = i.map(async (e) => {
						let n = b.getConnectorId(e), i = t || n, a = await this.disconnectConnector(e, i);
						a && (o && d.deleteConnectedSocialProvider(), a.connections.forEach((t) => {
							d.addDisconnectedConnectorId(t.connectorId, e);
						})), r && this.onDisconnectNamespace({
							chainNamespace: e,
							closeModal: !1
						});
					}), c = await Promise.allSettled(a);
					x.resetSend(), C.resetWcConnection(), Ue.getSIWX()?.signOutOnDisconnect && await Ue.clearSessions(), b.setFilterByNamespace(void 0), C.syncStorageConnections();
					let l = c.filter((e) => e.status === "rejected");
					if (l.length > 0) throw Error(l.map((e) => e.reason.message).join(", "));
					N.sendEvent({
						type: "track",
						event: "DISCONNECT_SUCCESS",
						properties: { namespace: n || "all" }
					});
				} catch (e) {
					throw Error(`Failed to disconnect chains: ${e.message}`);
				}
			},
			checkInstalled: (e) => e ? e.some((e) => !!window.ethereum?.[String(e)]) : !!window.ethereum,
			signMessage: async (e) => {
				let t = E.state.activeChain, n = this.getAdapter(E.state.activeChain);
				if (!t) throw Error("signMessage: namespace not found");
				if (!n) throw Error("signMessage: adapter not found");
				let r = this.getAddress(t);
				if (!r) throw Error("signMessage: address not found");
				return (await n?.signMessage({
					message: e,
					address: r,
					provider: T.getProvider(t)
				}))?.signature || "";
			},
			sendTransaction: async (e) => {
				let t = e.chainNamespace;
				if (!t) throw Error("sendTransaction: namespace not found");
				if (f.SEND_SUPPORTED_NAMESPACES.includes(t)) {
					let n = this.getAdapter(t);
					if (!n) throw Error("sendTransaction: adapter not found");
					let r = T.getProvider(t);
					return (await n?.sendTransaction({
						...e,
						caipNetwork: this.getCaipNetwork(),
						provider: r
					}))?.hash || "";
				}
				return "";
			},
			estimateGas: async (e) => {
				let t = e.chainNamespace;
				if (t === g.CHAIN.EVM) {
					let n = this.getAdapter(t);
					if (!n) throw Error("estimateGas: adapter is required but got undefined");
					let r = T.getProvider(t), i = this.getCaipNetwork();
					if (!i) throw Error("estimateGas: caipNetwork is required but got undefined");
					return (await n?.estimateGas({
						...e,
						provider: r,
						caipNetwork: i
					}))?.gas || 0n;
				}
				return 0n;
			},
			getEnsAvatar: async () => {
				let e = E.state.activeChain;
				if (!e) throw Error("getEnsAvatar: namespace is required but got undefined");
				let t = this.getAddress(e);
				if (!t) throw Error("getEnsAvatar: address not found");
				return await this.syncIdentity({
					address: t,
					chainId: Number(this.getCaipNetwork()?.id),
					chainNamespace: e
				}), E.getAccountData()?.profileImage || !1;
			},
			getEnsAddress: async (e) => await ut.resolveReownName(e),
			writeContract: async (e) => {
				let t = E.state.activeChain, n = this.getAdapter(t);
				if (!t) throw Error("writeContract: namespace is required but got undefined");
				if (!n) throw Error("writeContract: adapter is required but got undefined");
				let r = this.getCaipNetwork(), i = this.getCaipAddress(), a = T.getProvider(t);
				if (!r || !i) throw Error("writeContract: caipNetwork or caipAddress is required but got undefined");
				return (await n?.writeContract({
					...e,
					caipNetwork: r,
					provider: a,
					caipAddress: i
				}))?.hash;
			},
			writeSolanaTransaction: async (e) => {
				let t = E.state.activeChain, n = this.getAdapter(t);
				if (!t) throw Error("writeContract: namespace is required but got undefined");
				if (!n) throw Error("writeContract: adapter is required but got undefined");
				let r = this.getCaipNetwork(), i = this.getCaipAddress(), a = T.getProvider(t);
				if (!r || !i) throw Error("writeContract: caipNetwork or caipAddress is required but got undefined");
				return (await n?.writeSolanaTransaction({
					...e,
					caipNetwork: r,
					provider: a,
					caipAddress: i
				}))?.hash;
			},
			parseUnits: (e, t) => {
				let n = this.getAdapter(E.state.activeChain);
				if (!n) throw Error("parseUnits: adapter is required but got undefined");
				return n?.parseUnits({
					value: e,
					decimals: t
				}) ?? 0n;
			},
			formatUnits: (e, t) => {
				let n = this.getAdapter(E.state.activeChain);
				if (!n) throw Error("formatUnits: adapter is required but got undefined");
				return n?.formatUnits({
					value: e,
					decimals: t
				}) ?? "0";
			},
			getCapabilities: async (e) => {
				let t = this.getAdapter(E.state.activeChain);
				if (!t) throw Error("getCapabilities: adapter is required but got undefined");
				return await t?.getCapabilities(e);
			},
			grantPermissions: async (e) => {
				let t = this.getAdapter(E.state.activeChain);
				if (!t) throw Error("grantPermissions: adapter is required but got undefined");
				return await t?.grantPermissions(e);
			},
			revokePermissions: async (e) => {
				let t = this.getAdapter(E.state.activeChain);
				if (!t) throw Error("revokePermissions: adapter is required but got undefined");
				return t?.revokePermissions ? await t.revokePermissions(e) : "0x";
			},
			walletGetAssets: async (e) => {
				let t = this.getAdapter(E.state.activeChain);
				if (!t) throw Error("walletGetAssets: adapter is required but got undefined");
				return await t?.walletGetAssets(e) ?? {};
			},
			updateBalance: (e) => {
				let t = this.getAddress(e), n = this.getCaipNetwork(e);
				n && t && this.updateNativeBalance(t, n?.id, e);
			}
		}, C.setClient(this.connectionControllerClient);
	}
	async onConnectExternal(e) {
		let t = E.state.activeChain, n = e.chain || t, r = this.getAdapter(n), i = !0;
		if (e.type === Ge.CONNECTOR_TYPE_AUTH && g.AUTH_CONNECTOR_SUPPORTED_CHAINS.some((e) => b.getConnectorId(e) === g.CONNECTOR_ID.AUTH) && e.chain !== t && (i = !1), e.chain && e.chain !== t && !e.caipNetwork) {
			let t = this.getCaipNetworks().find((t) => t.chainNamespace === e.chain);
			t && i && this.setCaipNetwork(t);
		}
		if (!n) throw Error("connectExternal: namespace not found");
		if (!r) throw Error("connectExternal: adapter not found");
		let a = this.getCaipNetwork(n), o = e.caipNetwork || a, s = await r.connect({
			id: e.id,
			address: e.address,
			info: e.info,
			type: e.type,
			provider: e.provider,
			socialUri: e.socialUri,
			chainId: e.caipNetwork?.id || a?.id,
			rpcUrl: e.caipNetwork?.rpcUrls?.default?.http?.[0] || a?.rpcUrls?.default?.http?.[0]
		});
		if (s) return d.addConnectedNamespace(n), this.syncProvider({
			...s,
			chainNamespace: n
		}), this.setStatus("connected", n), this.syncConnectedWalletInfo(n), d.removeDisconnectedConnectorId(e.id, n), {
			address: s.address,
			connectedCaipNetwork: o
		};
	}
	async connectInactiveNamespaces(e, t) {
		let n = e.type === Ge.CONNECTOR_TYPE_AUTH, r = Je.getOtherAuthNamespaces(t?.connectedCaipNetwork?.chainNamespace), i = E.state.activeCaipNetwork, a = this.getAdapter(i?.chainNamespace);
		n && (await Promise.all(r.map(async (t) => {
			try {
				let n = T.getProvider(t), r = this.getCaipNetwork(t);
				await this.getAdapter(t)?.connect({
					...e,
					provider: n,
					socialUri: void 0,
					chainId: r?.id,
					rpcUrl: r?.rpcUrls?.default?.http?.[0]
				}) && (d.addConnectedNamespace(t), d.removeDisconnectedConnectorId(e.id, t), this.setStatus("connected", t), this.syncConnectedWalletInfo(t));
			} catch (e) {
				We.warn(_t.ALERT_WARNINGS.INACTIVE_NAMESPACE_NOT_CONNECTED.displayMessage, _t.ALERT_WARNINGS.INACTIVE_NAMESPACE_NOT_CONNECTED.debugMessage(t, e instanceof Error ? e.message : void 0), _t.ALERT_WARNINGS.INACTIVE_NAMESPACE_NOT_CONNECTED.code);
			}
		})), i && await a?.switchNetwork({ caipNetwork: i }));
	}
	getApprovedCaipNetworksData() {
		if (T.getProviderId(E.state.activeChain) === Ge.CONNECTOR_TYPE_WALLET_CONNECT) {
			let e = this.universalProvider?.session?.namespaces;
			return {
				supportsAllNetworks: this.universalProvider?.session?.peer?.metadata.name === "MetaMask Wallet",
				approvedCaipNetworkIds: this.getChainsFromNamespaces(e)
			};
		}
		return {
			supportsAllNetworks: !0,
			approvedCaipNetworkIds: []
		};
	}
	async switchCaipNetwork(e) {
		let t = e.chainNamespace;
		if (this.getAddressByChainNamespace(e.chainNamespace)) {
			let n = T.getProviderId(t);
			if (e.chainNamespace === E.state.activeChain) await this.getAdapter(t)?.switchNetwork({ caipNetwork: e });
			else if (this.setCaipNetwork(e), n === Ge.CONNECTOR_TYPE_WALLET_CONNECT) this.syncWalletConnectAccount();
			else {
				let n = this.getAddressByChainNamespace(t);
				n && this.syncAccount({
					address: n,
					chainId: e.id,
					chainNamespace: t
				});
			}
		} else this.setCaipNetwork(e);
	}
	getChainsFromNamespaces(e = {}) {
		return Object.values(e).flatMap((e) => {
			let t = e.chains || [], n = e.accounts.map((e) => {
				let { chainId: t, chainNamespace: n } = a.parseCaipAddress(e);
				return `${n}:${t}`;
			});
			return Array.from(/* @__PURE__ */ new Set([...t, ...n]));
		});
	}
	createAdapters(e) {
		return this.createClients(), this.chainNamespaces.reduce((t, n) => {
			let r = e?.find((e) => e.namespace === n);
			return r ? (r.construct({
				namespace: n,
				projectId: this.options?.projectId,
				networks: this.caipNetworks?.filter(({ chainNamespace: e }) => e === n)
			}), t[n] = r) : t[n] = new g4({
				namespace: n,
				networks: this.getCaipNetworks()
			}), t;
		}, {});
	}
	async initChainAdapter(e) {
		this.onConnectors(e), this.listenAdapter(e);
		let t = this.getAdapter(e);
		if (!t) throw Error("adapter not found");
		await t.syncConnectors(), await this.createUniversalProviderForAdapter(e);
	}
	async initChainAdapters() {
		await Promise.all(this.chainNamespaces.map(async (e) => {
			await this.initChainAdapter(e);
		})), this.initAdapterController();
	}
	onConnectors(e) {
		this.getAdapter(e)?.on("connectors", this.setConnectors.bind(this));
	}
	listenAdapter(e) {
		let n = this.getAdapter(e);
		if (!n) return;
		let r = d.getConnectionStatus();
		t.state.enableReconnect === !1 ? this.setStatus("disconnected", e) : r === "connected" ? this.setStatus("connecting", e) : (r === "disconnected" && d.clearAddressCache(), this.setStatus(r, e)), n.on("switchNetwork", ({ address: t, chainId: n }) => {
			let r = this.getCaipNetworks().find((e) => e.id.toString() === n.toString() || e.caipNetworkId.toString() === n.toString()), i = E.state.activeChain === e, a = E.state.chains.get(e)?.accountState?.address;
			if (r) {
				let n = i && t ? t : a;
				n && this.syncAccount({
					address: n,
					chainId: r.id,
					chainNamespace: e
				});
			} else this.setUnsupportedNetwork(n);
		}), n.on("disconnect", () => {
			let t = this.remoteFeatures.multiWallet, n = Array.from(C.state.connections.values()).flat();
			this.onDisconnectNamespace({
				chainNamespace: e,
				closeModal: !t || n.length === 0
			});
		}), n.on("connections", (t) => {
			this.setConnections(t, e);
		}), n.on("pendingTransactions", () => {
			let t = this.getAddress(e), n = E.state.activeCaipNetwork;
			t && n?.id && this.updateNativeBalance(t, n.id, n.chainNamespace);
		}), n.on("accountChanged", ({ address: t, chainId: n, connector: r }) => {
			this.handlePreviousConnectorConnection(r);
			let i = E.state.activeChain === e;
			r?.provider && (this.syncProvider({
				id: r.id,
				type: r.type,
				provider: r?.provider,
				chainNamespace: e
			}), this.syncConnectedWalletInfo(e));
			let a = E.getNetworkData(e)?.caipNetwork?.id, o = n || a;
			i && o ? this.syncAccount({
				address: t,
				chainId: o,
				chainNamespace: e
			}) : !i && o ? (this.syncAccountInfo(t, o, e), this.syncBalance({
				address: t,
				chainId: o,
				chainNamespace: e
			})) : this.syncAccountInfo(t, n, e), d.addConnectedNamespace(e);
		});
	}
	async handlePreviousConnectorConnection(e) {
		let n = e?.chain, r = e?.id, i = b.getConnectorId(n), a = t.state.remoteFeatures?.multiWallet, o = n && r && i && i !== r && !a;
		try {
			o && await C.disconnect({
				id: i,
				namespace: n
			});
		} catch (e) {
			console.warn("Error disconnecting previous connector", e);
		}
	}
	async createUniversalProviderForAdapter(e) {
		await this.getUniversalProvider(), this.universalProvider && await this.chainAdapters?.[e]?.setUniversalProvider?.(this.universalProvider);
	}
	async syncExistingConnection() {
		await Promise.allSettled(this.chainNamespaces.map((e) => this.syncNamespaceConnection(e)));
	}
	async unSyncExistingConnection() {
		try {
			await Promise.allSettled(this.chainNamespaces.map((e) => C.disconnect({
				namespace: e,
				initialDisconnect: !0
			})));
		} catch (e) {
			console.error("Error disconnecting existing connections:", e);
		}
	}
	async reconnectWalletConnect() {
		await this.syncWalletConnectAccount();
		let e = this.getAddress();
		this.getCaipAddress() || d.deleteRecentWallet();
		let t = d.getRecentWallet();
		N.sendEvent({
			type: "track",
			event: "CONNECT_SUCCESS",
			address: e,
			properties: {
				method: u.isMobile() ? "mobile" : "qrcode",
				name: t?.name || "Unknown",
				reconnect: !0,
				view: v.state.view,
				walletRank: t?.order
			}
		});
	}
	async syncNamespaceConnection(e) {
		try {
			e === g.CHAIN.EVM && u.isSafeApp() && b.setConnectorId(g.CONNECTOR_ID.SAFE, e);
			let t = b.getConnectorId(e);
			switch (this.setStatus("connecting", e), t) {
				case g.CONNECTOR_ID.WALLET_CONNECT:
					await this.reconnectWalletConnect();
					break;
				case g.CONNECTOR_ID.AUTH: break;
				default: await this.syncAdapterConnection(e);
			}
		} catch (t) {
			console.warn("AppKit couldn't sync existing connection", t), this.setStatus("disconnected", e);
		}
	}
	onDisconnectNamespace(e) {
		let { chainNamespace: t, closeModal: n } = e || {};
		E.resetAccount(t), E.resetNetwork(t), d.removeConnectedNamespace(t);
		let r = Array.from(E.state.chains.keys());
		(t ? [t] : r).forEach((e) => d.addDisconnectedConnectorId(b.getConnectorId(e) || "", e)), b.removeConnectorId(t), T.resetChain(t), this.setUser(null, t), this.setStatus("disconnected", t), this.setConnectedWalletInfo(null, t), n !== !1 && _.close();
	}
	async syncAdapterConnections() {
		await Promise.allSettled(this.chainNamespaces.map((e) => {
			let t = this.getAdapter(e), n = this.getCaipAddress(e), r = this.getCaipNetwork(e);
			return t?.syncConnections({
				connectToFirstConnector: !n,
				caipNetwork: r
			});
		}));
	}
	async syncAdapterConnection(e) {
		let t = this.getAdapter(e), n = this.getCaipNetwork(e), r = b.getConnectorId(e), i = b.getConnectors(e).find((e) => e.id === r);
		try {
			if (!t || !i) throw Error(`Adapter or connector not found for namespace ${e}`);
			if (!n?.id) throw Error("CaipNetwork not found");
			let r = await t?.syncConnection({
				namespace: e,
				id: i.id,
				chainId: n.id,
				rpcUrl: n?.rpcUrls?.default?.http?.[0]
			});
			r ? (this.syncProvider({
				...r,
				chainNamespace: e
			}), await this.syncAccount({
				...r,
				chainNamespace: e
			}), this.setStatus("connected", e), N.sendEvent({
				type: "track",
				event: "CONNECT_SUCCESS",
				address: r.address,
				properties: {
					method: "browser",
					name: i.info?.name || i.name || "Unknown",
					reconnect: !0,
					view: v.state.view,
					walletRank: i?.explorerWallet?.order
				}
			})) : this.setStatus("disconnected", e);
		} catch {
			this.onDisconnectNamespace({
				chainNamespace: e,
				closeModal: !1
			});
		}
	}
	async syncWalletConnectAccount() {
		let e = Object.keys(this.universalProvider?.session?.namespaces || {}), t = this.chainNamespaces.map(async (t) => {
			let n = this.getAdapter(t);
			if (!n) return;
			let r = this.universalProvider?.session?.namespaces?.[t]?.accounts || [], i = E.state.activeCaipNetwork?.id, o = r.find((e) => {
				let { chainId: t } = a.parseCaipAddress(e);
				return t === i?.toString();
			}) || r[0];
			if (o) {
				let e = a.validateCaipAddress(o), { chainId: r, address: i } = a.parseCaipAddress(e);
				if (T.setProviderId(t, Ge.CONNECTOR_TYPE_WALLET_CONNECT), this.caipNetworks && E.state.activeCaipNetwork && n.namespace !== g.CHAIN.EVM) {
					let e = n.getWalletConnectProvider({
						caipNetworks: this.getCaipNetworks(),
						provider: this.universalProvider,
						activeCaipNetwork: E.state.activeCaipNetwork
					});
					T.setProvider(t, e);
				} else T.setProvider(t, this.universalProvider);
				b.setConnectorId(g.CONNECTOR_ID.WALLET_CONNECT, t), d.addConnectedNamespace(t), await this.syncAccount({
					address: i,
					chainId: r,
					chainNamespace: t
				});
			} else e.includes(t) && this.setStatus("disconnected", t);
			let s = this.getApprovedCaipNetworksData();
			this.syncConnectedWalletInfo(t), E.setApprovedCaipNetworksData(t, {
				approvedCaipNetworkIds: s.approvedCaipNetworkIds,
				supportsAllNetworks: s.supportsAllNetworks
			});
		});
		await Promise.all(t);
	}
	syncProvider({ type: e, provider: t, id: n, chainNamespace: r }) {
		T.setProviderId(r, e), T.setProvider(r, t), b.setConnectorId(n, r);
	}
	async syncAccount(e) {
		let n = e.chainNamespace === E.state.activeChain, r = E.getCaipNetworkByNamespace(e.chainNamespace, e.chainId), { address: i, chainId: o, chainNamespace: s } = e, { chainId: c } = d.getActiveNetworkProps(), l = r?.id || c, u = E.state.activeCaipNetwork?.name === g.UNSUPPORTED_NETWORK_NAME, f = E.getNetworkProp("supportsAllNetworks", s);
		if (this.setStatus("connected", s), (!u || f) && l) {
			let e = this.getCaipNetworks().find((e) => e.id.toString() === l.toString()), c = this.getCaipNetworks().find((e) => e.chainNamespace === s);
			if (!f && !e && !c) {
				let t = this.getApprovedCaipNetworkIds() || [], n = t.find((e) => a.parseCaipNetworkId(e)?.chainId === l.toString()), r = t.find((e) => a.parseCaipNetworkId(e)?.chainNamespace === s);
				e = this.getCaipNetworks().find((e) => e.caipNetworkId === n), c = this.getCaipNetworks().find((e) => e.caipNetworkId === r || "deprecatedCaipNetworkId" in e && e.deprecatedCaipNetworkId === r);
			}
			let u = e || c;
			u?.chainNamespace === E.state.activeChain ? t.state.enableNetworkSwitch && !t.state.allowUnsupportedChain && E.state.activeCaipNetwork?.name === g.UNSUPPORTED_NETWORK_NAME ? E.showUnsupportedChainUI() : this.setCaipNetwork(u) : n || r && this.setCaipNetworkOfNamespace(r, s), this.syncConnectedWalletInfo(s);
			let d = this.getAddress(s);
			Je.isLowerCaseMatch(i, d) || this.syncAccountInfo(i, u?.id, s), n ? await this.syncBalance({
				address: i,
				chainId: u?.id,
				chainNamespace: s
			}) : await this.syncBalance({
				address: i,
				chainId: r?.id,
				chainNamespace: s
			}), this.syncIdentity({
				address: i,
				chainId: o,
				chainNamespace: s
			});
		}
	}
	async syncAccountInfo(e, t, n) {
		let r = this.getCaipAddress(n), i = t || r?.split(":")[1];
		if (!i) return;
		let a = `${n}:${i}:${e}`;
		this.setCaipAddress(a, n, !0), await this.syncIdentity({
			address: e,
			chainId: i,
			chainNamespace: n
		});
	}
	async syncReownName(e, t) {
		try {
			let n = await this.getReownName(e);
			if (n[0]) {
				let e = n[0];
				this.setProfileName(e.name, t);
			} else this.setProfileName(null, t);
		} catch {
			this.setProfileName(null, t);
		}
	}
	syncConnectedWalletInfo(e) {
		let t = b.getConnectorId(e), n = T.getProviderId(e);
		if (n === Ge.CONNECTOR_TYPE_ANNOUNCED || n === Ge.CONNECTOR_TYPE_INJECTED) {
			if (t) {
				let n = this.getConnectors().find((e) => {
					let n = e.id === t, r = e.info?.rdns === t, i = e.connectors?.some((e) => e.id === t || e.info?.rdns === t);
					return n || r || !!i;
				});
				if (n) {
					let { info: t, name: r, imageUrl: i } = n, a = i || this.getConnectorImage(n);
					this.setConnectedWalletInfo({
						name: r,
						icon: a,
						...t
					}, e);
				}
			}
		} else if (n === Ge.CONNECTOR_TYPE_WALLET_CONNECT) {
			let t = T.getProvider(e);
			t?.session && this.setConnectedWalletInfo({
				...t.session.peer.metadata,
				name: t.session.peer.metadata.name,
				icon: t.session.peer.metadata.icons?.[0]
			}, e);
		} else if (t && (t === g.CONNECTOR_ID.COINBASE_SDK || t === g.CONNECTOR_ID.COINBASE)) {
			let n = this.getConnectors().find((e) => e.id === t), r = n?.name || "Coinbase Wallet", i = n?.imageUrl || this.getConnectorImage(n), a = n?.info;
			this.setConnectedWalletInfo({
				...a,
				name: r,
				icon: i
			}, e);
		}
	}
	async syncBalance(e) {
		c.getNetworksByNamespace(this.getCaipNetworks(), e.chainNamespace).find((t) => t.id.toString() === e.chainId?.toString()) && e.chainId && await this.updateNativeBalance(e.address, e.chainId, e.chainNamespace);
	}
	async ready() {
		await this.readyPromise;
	}
	async updateNativeBalance(e, t, n) {
		let r = this.getAdapter(n), i = E.getCaipNetworkByNamespace(n, t);
		if (r) {
			let a = await r.getBalance({
				address: e,
				chainId: t,
				caipNetwork: i,
				tokens: this.options.tokens
			});
			return this.setBalance(a.balance, a.symbol, n), a;
		}
	}
	async initializeUniversalAdapter() {
		let e = yt.createLogger((e, ...t) => {
			e && this.handleAlertError(e), console.error(...t);
		}), n = {
			projectId: this.options?.projectId,
			metadata: {
				name: this.options?.metadata ? this.options?.metadata.name : "",
				description: this.options?.metadata ? this.options?.metadata.description : "",
				url: this.options?.metadata ? this.options?.metadata.url : "",
				icons: this.options?.metadata ? this.options?.metadata.icons : [""]
			},
			logger: e
		};
		t.setManualWCControl(!!this.options?.manualWCControl), this.universalProvider = this.options.universalProvider ?? await f4.init(n);
		let r = this.universalProvider.disconnect.bind(this.universalProvider);
		this.universalProvider.disconnect = async () => {
			try {
				return await r();
			} catch (e) {
				if (e instanceof Error && e.message.includes("Missing or invalid. Record was recently deleted")) return;
				throw e;
			}
		}, t.state.enableReconnect === !1 && this.universalProvider.session && await this.universalProvider.disconnect(), this.listenWalletConnect();
	}
	listenWalletConnect() {
		this.universalProvider && this.chainNamespaces.forEach((e) => {
			ut.listenWcProvider({
				universalProvider: this.universalProvider,
				namespace: e,
				onDisplayUri: (e) => {
					C.setUri(e);
				},
				onConnect: (e) => {
					let { address: t } = u.getAccount(e[0]);
					for (let e of this.chainNamespaces) d.removeDisconnectedConnectorId(g.CONNECTOR_ID.WALLET_CONNECT, e);
					C.finalizeWcConnection(t);
				},
				onDisconnect: () => {
					E.state.noAdapters && this.resetAccount(e), C.resetWcConnection();
				},
				onChainChanged: (t) => {
					let n = E.state.activeChain, r = n && b.state.activeConnectorIds[n] === g.CONNECTOR_ID.WALLET_CONNECT;
					if (n === e && (E.state.noAdapters || r)) {
						let e = this.getCaipNetworks().find((e) => e.id.toString() === t.toString() || e.caipNetworkId.toString() === t.toString()), n = this.getCaipNetwork();
						if (!e) {
							this.setUnsupportedNetwork(t);
							return;
						}
						n?.id.toString() !== e?.id.toString() && n?.chainNamespace === e?.chainNamespace && this.setCaipNetwork(e);
					}
				},
				onAccountsChanged: (t) => {
					let n = E.state.activeChain, r = n && b.state.activeConnectorIds[n] === g.CONNECTOR_ID.WALLET_CONNECT;
					if (n === e && (E.state.noAdapters || r)) {
						let e = t?.[0];
						e && this.syncAccount({
							address: e.address,
							chainId: e.chainId,
							chainNamespace: e.chainNamespace
						});
					}
				}
			});
		});
	}
	createUniversalProvider() {
		return !this.universalProviderInitPromise && u.isClient() && this.options?.projectId && (this.universalProviderInitPromise = this.initializeUniversalAdapter()), this.universalProviderInitPromise;
	}
	async getUniversalProvider() {
		if (!this.universalProvider) try {
			await this.createUniversalProvider();
		} catch (e) {
			N.sendEvent({
				type: "error",
				event: "INTERNAL_SDK_ERROR",
				properties: {
					errorType: "UniversalProviderInitError",
					errorMessage: e instanceof Error ? e.message : "Unknown",
					uncaught: !1
				}
			}), console.error("AppKit:getUniversalProvider - Cannot create provider", e);
		}
		return this.universalProvider;
	}
	getDisabledCaipNetworks() {
		let e = E.getAllApprovedCaipNetworkIds(), t = E.getAllRequestedCaipNetworks();
		return u.sortRequestedNetworks(e, t).filter((e) => E.isCaipNetworkDisabled(e));
	}
	handleAlertError(e) {
		let [t, n] = Object.entries(_t.UniversalProviderErrors).find(([, { message: t }]) => e.message.includes(t)) ?? [], { message: r, alertErrorKey: i } = n ?? {};
		if (t && r && !this.reportedAlertErrors[t]) {
			let e = _t.ALERT_ERRORS[i];
			e && (We.open(e, "error"), this.reportedAlertErrors[t] = !0);
		}
	}
	getAdapter(e) {
		if (e) return this.chainAdapters?.[e];
	}
	createAdapter(e) {
		if (!e) return;
		let t = e.namespace;
		if (!t) return;
		this.createClients();
		let n = e;
		n.namespace = t, n.construct({
			namespace: t,
			projectId: this.options?.projectId,
			networks: this.caipNetworks?.filter(({ chainNamespace: e }) => e === t)
		}), this.chainNamespaces.includes(t) || this.chainNamespaces.push(t), this.chainAdapters && (this.chainAdapters[t] = n);
	}
	async open(e) {
		await this.injectModalUi(), e?.uri && C.setUri(e.uri);
		let { isSwap: t, isSend: n } = this.toModalOptions();
		return t(e) ? _.open({
			...e,
			data: { swap: e.arguments }
		}) : n(e) && e.arguments ? this.openSend(e.arguments) : _.open(e);
	}
	async close() {
		await this.injectModalUi(), _.close();
	}
	setLoading(e, t) {
		_.setLoading(e, t);
	}
	async disconnect(e) {
		await C.disconnect({ namespace: e });
	}
	getSIWX() {
		return t.state.siwx;
	}
	getError() {
		return "";
	}
	getChainId() {
		return E.state.activeCaipNetwork?.id;
	}
	async switchNetwork(e, { throwOnFailure: t = !1 } = {}) {
		let n = this.getCaipNetworks().find((t) => t.id === e.id);
		n ? await E.switchActiveNetwork(n, { throwOnFailure: t }) : We.open(_t.ALERT_ERRORS.SWITCH_NETWORK_NOT_FOUND, "error");
	}
	getWalletProvider() {
		return E.state.activeChain ? T.state.providers[E.state.activeChain] : null;
	}
	getWalletProviderType() {
		return T.getProviderId(E.state.activeChain);
	}
	subscribeProviders(e) {
		return T.subscribeProviders(e);
	}
	getThemeMode() {
		return y.state.themeMode;
	}
	getThemeVariables() {
		return y.state.themeVariables;
	}
	setThemeMode(e) {
		y.setThemeMode(e), Ke(y.state.themeMode);
	}
	setTermsConditionsUrl(e) {
		t.setTermsConditionsUrl(e);
	}
	setPrivacyPolicyUrl(e) {
		t.setPrivacyPolicyUrl(e);
	}
	setThemeVariables(e) {
		y.setThemeVariables(e), qe(y.state.themeVariables);
	}
	subscribeTheme(e) {
		return y.subscribe(e);
	}
	subscribeConnections(e) {
		return this.remoteFeatures.multiWallet ? C.subscribe(e) : (We.open(g.REMOTE_FEATURES_ALERTS.MULTI_WALLET_NOT_ENABLED.DEFAULT, "info"), () => void 0);
	}
	getWalletInfo(e) {
		return e ? E.state.chains.get(e)?.accountState?.connectedWalletInfo : E.getAccountData()?.connectedWalletInfo;
	}
	getAccount(e) {
		let t = e || E.state.activeChain, n = b.getAuthConnector(t), r = E.getAccountData(t), i = d.getConnectedConnectorId(E.state.activeChain), a = C.getConnections(t);
		if (!t) throw Error("AppKit:getAccount - namespace is required");
		let o = a.flatMap((e) => {
			let { caipNetwork: t } = e;
			return t ? e.accounts.map(({ address: e, type: n, publicKey: r }) => u.createAccount({
				caipAddress: `${t.caipNetworkId}:${e}`,
				type: n || "eoa",
				publicKey: r
			})) : [];
		});
		if (r) return {
			allAccounts: o,
			caipAddress: r.caipAddress,
			address: u.getPlainAddress(r.caipAddress),
			isConnected: !!r.caipAddress,
			status: r.status,
			embeddedWalletInfo: n && i === g.CONNECTOR_ID.AUTH ? {
				user: r.user ? {
					...r.user,
					username: d.getConnectedSocialUsername()
				} : void 0,
				authProvider: r.socialProvider || "email",
				accountType: w(t),
				isSmartAccountDeployed: !!r.smartAccountDeployed
			} : void 0
		};
	}
	subscribeAccount(e, t) {
		let n = [], r = () => {
			let n = this.getAccount(t);
			n && e(n);
		};
		if (t) {
			let e = E.subscribeChainProp("accountState", r, t);
			n.push(e);
		} else {
			let e = E.subscribe(r);
			n.push(e);
		}
		let i = b.subscribe(r);
		return n.push(i), () => {
			n.forEach((e) => e());
		};
	}
	subscribeNetwork(e) {
		return E.subscribe(({ activeCaipNetwork: t }) => {
			e({
				caipNetwork: t,
				chainId: t?.id,
				caipNetworkId: t?.caipNetworkId
			});
		});
	}
	subscribeWalletInfo(e, t) {
		return t ? E.subscribeChainProp("accountState", (t) => e(t?.connectedWalletInfo), t) : E.subscribeChainProp("accountState", (t) => e(t?.connectedWalletInfo));
	}
	subscribeShouldUpdateToAddress(e) {
		return E.subscribeChainProp("accountState", (t) => e(t?.shouldUpdateToAddress));
	}
	subscribeCaipNetworkChange(e) {
		return E.subscribeKey("activeCaipNetwork", e);
	}
	getState() {
		return A.state;
	}
	getRemoteFeatures() {
		return t.state.remoteFeatures;
	}
	subscribeState(e) {
		return A.subscribe(e);
	}
	subscribeRemoteFeatures(e) {
		return t.subscribeKey("remoteFeatures", e);
	}
	showErrorMessage(e) {
		j.showError(e);
	}
	showSuccessMessage(e) {
		j.showSuccess(e);
	}
	getEvent() {
		return { ...N.state };
	}
	subscribeEvents(e) {
		return N.subscribe(e);
	}
	replace(e) {
		v.replace(e);
	}
	redirect(e) {
		v.push(e);
	}
	popTransactionStack(e) {
		v.popTransactionStack(e);
	}
	isOpen() {
		return _.state.open;
	}
	isTransactionStackEmpty() {
		return v.state.transactionStack.length === 0;
	}
	static getInstance() {
		return this.instance;
	}
	updateFeatures(e) {
		t.setFeatures(e);
	}
	updateRemoteFeatures(e) {
		t.setRemoteFeatures(e);
	}
	updateOptions(e) {
		let n = {
			...t.state || {},
			...e
		};
		t.setOptions(n);
	}
	setConnectMethodsOrder(e) {
		t.setConnectMethodsOrder(e);
	}
	setWalletFeaturesOrder(e) {
		t.setWalletFeaturesOrder(e);
	}
	setCollapseWallets(e) {
		t.setCollapseWallets(e);
	}
	setSocialsOrder(e) {
		t.setSocialsOrder(e);
	}
	getConnectMethodsOrder() {
		return m.getConnectOrderMethod(t.state.features, b.getConnectors());
	}
	addNetwork(e, t) {
		if (this.chainAdapters && !this.chainAdapters[e]) throw Error(`Adapter for namespace ${e} doesn't exist`);
		let n = this.extendCaipNetwork(t, this.options);
		this.getCaipNetworks().find((e) => e.id === n.id) || E.addNetwork(n);
	}
	removeNetwork(e, t) {
		if (this.chainAdapters && !this.chainAdapters[e]) throw Error(`Adapter for namespace ${e} doesn't exist`);
		this.getCaipNetworks().find((e) => e.id === t) && E.removeNetwork(e, t);
	}
}, x4 = !1, S4 = class extends b4 {
	async open(e) {
		b.isConnected() || await super.open(e);
	}
	async close() {
		if (await super.close(), this.options.manualWCControl) {
			let e = E.getAccountData(this.activeChainNamespace)?.address;
			C.finalizeWcConnection(e);
		}
	}
	async syncIdentity(e) {
		return Promise.resolve();
	}
	async syncBalance(e) {
		return Promise.resolve();
	}
	async injectModalUi() {
		if (!x4 && u.isClient()) {
			if (await import("./basic-BQdQIcbW.js"), await import("./w3m-modal-_VRO0sUc.js"), !document.querySelector("w3m-modal")) {
				let e = document.createElement("w3m-modal");
				!t.state.disableAppend && !t.state.enableEmbedded && document.body.insertAdjacentElement("beforeend", e);
			}
			x4 = !0;
		}
	}
}, C4 = "1.8.19";
// node_modules/@reown/appkit/dist/esm/exports/core.js
function w4(e) {
	return new S4({
		...e,
		basic: !0,
		sdkVersion: `html-core-${C4}`
	});
}
export { w4 as createAppKit };
