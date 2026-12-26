import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { M as r, m as i, n as a, r as o } from "./getAddress-CHQ-dWP5.js";
import { $ as s, C as c, E as l, F as u, L as d, X as f, _ as ee, at as te, c as p, nt as m, rt as h, s as g, vt as _, y as ne } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { $ as re, A as v, C as y, D as b, E as x, F as S, H as ie, I as C, L as w, R as T, S as E, U as D, V as O, Y as ae, _ as oe, b as k, c as se, d as A, h as j, it as M, k as N, m as ce, nt as P, o as le, p as ue, r as de, st as fe, t as pe, u as me, v as he, w as ge } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { A as _e, D as ve, E as ye, M as be, N as xe, O as Se, P as Ce, S as F, T as I, f as we, j as Te, k as Ee, o as De, v as Oe, w as ke } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { c as L, d as Ae, f as je, i as R, l as z, n as B, r as Me, s as V, u as Ne } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { t as Pe } from "./lib-CvC0QcIM.js";
import { t as Fe } from "./dist-DLpriDVM.js";
import { t as Ie } from "./use-wallet-mfa-DlNfbrFv-BI2h29Xx.js";
import { i as Le, l as Re, t as ze } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
// node_modules/@privy-io/react-auth/dist/esm/paths-CueWH174.mjs
var H = /* @__PURE__ */ e(t(), 1), U = n(), Be = /* @__PURE__ */ e(Pe(), 1), Ve = "/api/v1/sessions", He = "/api/v1/sessions/logout", Ue = "/api/v1/siwe/init", We = "/api/v1/siwe/authenticate", Ge = "/api/v1/siwe/link", Ke = "/api/v1/siwe/link_smart_wallet", qe = "/api/v1/siwe/unlink", Je = "/api/v1/siws/init", Ye = "/api/v1/siws/authenticate", Xe = "/api/v1/siws/link", Ze = "/api/v1/siws/unlink", Qe = "/api/v1/siws/transfer", $e = "/api/v1/farcaster/init", et = "/api/v1/farcaster/authenticate", tt = "/api/v1/farcaster/link", nt = "/api/v1/farcaster/status", rt = "/api/v1/farcaster/unlink", it = "/api/v1/farcaster/transfer", at = "/api/v1/passwordless/init", ot = "/api/v1/passwordless/authenticate", st = "/api/v1/passwordless/link", ct = "/api/v1/passwordless/unlink", lt = "/api/v1/passwordless/update", ut = "/api/v1/passwordless/transfer", dt = "/api/v1/passwordless_sms/init", ft = "/api/v1/passwordless_sms/link", pt = "/api/v1/passwordless_sms/unlink", mt = "/api/v1/passwordless_sms/authenticate", ht = "/api/v1/passwordless_sms/update", gt = "/api/v1/passwordless_sms/transfer", _t = "/api/v1/oauth/init", vt = "/api/v1/oauth/authenticate", yt = "/api/v1/oauth/link", bt = "/api/v1/oauth/unlink", xt = "/api/v1/oauth/transfer", St = "/api/v1/recovery/oauth/init", Ct = "/api/v1/recovery/oauth/init_icloud", wt = "/api/v1/recovery/oauth/authenticate", Tt = "/api/v1/passkeys/link/init", Et = "/api/v1/passkeys/authenticate/init", Dt = "/api/v1/passkeys/register/init", Ot = "/api/v1/passkeys/link", kt = "/api/v1/passkeys/authenticate", At = "/api/v1/passkeys/register", jt = "/api/v1/telegram/authenticate", Mt = "/api/v1/telegram/link", Nt = "/api/v1/telegram/unlink", Pt = "/api/v1/telegram/transfer", Ft = "/api/v1/mfa/passwordless_sms/init", It = "/api/v1/mfa/passkeys/init", Lt = "/api/v1/users/me/accept_terms", Rt = "/api/v1/analytics_events", zt = "/api/v1/custom_jwt_account/authenticate", Bt = "/api/v1/custom_jwt_account/link", Vt = "/api/v1/guest/authenticate", Ht = "/api/v1/plugins/moonpay_on_ramp/sign", Ut = "/api/v1/funding/coinbase_on_ramp/init", Wt = "/api/v1/funding/coinbase_on_ramp/status", Gt = "/api/v1/wallets/revoke", Kt = "/api/v1/users/me", qt = "/api/v1/scan/transaction", Jt = M((() => ({}))), Yt = ({ children: e, configPlugins: t }) => ((0, H.useEffect)((() => {
	if (t && t.length !== 0) return Jt.setState(Object.fromEntries(t.map(((e) => [e.id, e])))), () => {
		Jt.setState(Object.fromEntries(t.map(((e) => [e.id, void 0]))));
	};
}), [t]), /*#__PURE__*/ (0, U.jsx)(U.Fragment, { children: e })), W = (e) => Jt.getState()[e], Xt = () => (0, H.useCallback)(((e) => W(e)), []), G = class e {
	static parse(t) {
		try {
			return new e(t);
		} catch {
			return null;
		}
	}
	static throwIfNotWellFormedJwt(e) {
		return te(e), e;
	}
	get subject() {
		return this._decoded.sub;
	}
	get expiration() {
		return this._decoded.exp;
	}
	get issuer() {
		return this._decoded.iss;
	}
	get audience() {
		return this._decoded.aud;
	}
	isExpired(e = 0) {
		return Date.now() >= 1e3 * (this.expiration - e);
	}
	constructor(e) {
		this.value = e, this._decoded = te(e);
	}
}, Zt = class e extends G {
	static parse(t) {
		try {
			return new e(t);
		} catch {
			return null;
		}
	}
	get appId() {
		return this._decoded.aid ? this._decoded.aid : this.audience;
	}
}, Qt = ({ style: e, ...t }) => /*#__PURE__*/ (0, U.jsxs)("svg", {
	viewBox: "0 0 1024 1024",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	style: {
		height: "28px",
		width: "28px",
		...e
	},
	...t,
	children: [/*#__PURE__*/ (0, U.jsx)("rect", {
		width: "1024",
		height: "1024",
		fill: "#0052FF",
		rx: 100,
		ry: 100
	}), /*#__PURE__*/ (0, U.jsx)("path", {
		fillRule: "evenodd",
		clipRule: "evenodd",
		d: "M152 512C152 710.823 313.177 872 512 872C710.823 872 872 710.823 872 512C872 313.177 710.823 152 512 152C313.177 152 152 313.177 152 512ZM420 396C406.745 396 396 406.745 396 420V604C396 617.255 406.745 628 420 628H604C617.255 628 628 617.255 628 604V420C628 406.745 617.255 396 604 396H420Z",
		fill: "white"
	})]
}), $t = "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PScwIDAgMTAyNCAxMDI0JyBmaWxsPSdub25lJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHN0eWxlPSdoZWlnaHQ6MjhweDt3aWR0aDoyOHB4Jz48cmVjdCB3aWR0aD0nMTAyNCcgaGVpZ2h0PScxMDI0JyBmaWxsPScjMDA1MkZGJyByeD0nMTAwJyByeT0nMTAwJz48L3JlY3Q+PHBhdGggZmlsbC1ydWxlPSdldmVub2RkJyBjbGlwLXJ1bGU9J2V2ZW5vZGQnIGQ9J00xNTIgNTEyQzE1MiA3MTAuODIzIDMxMy4xNzcgODcyIDUxMiA4NzJDNzEwLjgyMyA4NzIgODcyIDcxMC44MjMgODcyIDUxMkM4NzIgMzEzLjE3NyA3MTAuODIzIDE1MiA1MTIgMTUyQzMxMy4xNzcgMTUyIDE1MiAzMTMuMTc3IDE1MiA1MTJaTTQyMCAzOTZDNDA2Ljc0NSAzOTYgMzk2IDQwNi43NDUgMzk2IDQyMFY2MDRDMzk2IDYxNy4yNTUgNDA2Ljc0NSA2MjggNDIwIDYyOEg2MDRDNjE3LjI1NSA2MjggNjI4IDYxNy4yNTUgNjI4IDYwNFY0MjBDNjI4IDQwNi43NDUgNjE3LjI1NSAzOTYgNjA0IDM5Nkg0MjBaJyBmaWxsPSd3aGl0ZSc+PC9wYXRoPjwvc3ZnPg==", en = class extends L {
	constructor() {
		super("Wallet timeout"), this.type = "wallet_error", I.warn("Wallet request timed out");
	}
}, K = (e) => {
	if (e instanceof L) return I.debug("Connector error (already formatted)", { error: e.message }), e;
	if (typeof e?.code == "number") {
		let t = new q(e);
		return I.debug("Provider RPC error", {
			code: t.code,
			error: t.message
		}), t;
	}
	let t = e instanceof Error ? e.message : String(e);
	return I.debug("Unknown connector error", { error: t }), new L(t || "Unknown connector error", e);
}, tn = class extends je {
	constructor(e, t, n) {
		super(e), this.type = "provider_error", this.code = t, this.data = n;
	}
}, q = class extends tn {
	constructor(e) {
		super(e.message, e.code, e.data);
		let t = Object.values(l).find(((t) => t.eipCode === e.code));
		this.details = t || l.UNKNOWN_ERROR, e.code === -32002 && (e.message?.includes("already pending for origin") ? this.details = e.message?.includes("wallet_requestPermissions") ? l.E32002_CONNECTION_ALREADY_PENDING : l.E32002_REQUEST_ALREADY_PENDING : e.message?.includes("Already processing") && e.message.includes("eth_requestAccounts") && (this.details = l.E32002_WALLET_LOCKED));
	}
}, nn = {
	ERROR_USER_EXISTS: {
		message: "User already exists for this address",
		detail: "Try another address!",
		retryable: !1
	},
	ERROR_TIMED_OUT: {
		message: "Wallet request timed out",
		detail: "Please try connecting again.",
		retryable: !0
	},
	ERROR_WALLET_CONNECTION: {
		message: "Could not log in with wallet",
		detail: "Please try connecting again.",
		retryable: !0
	},
	ERROR_USER_LIMIT_REACHED: {
		message: "Unable to link",
		detail: "You've reached the maximum number of linked wallets.",
		retryable: !1
	},
	...l
};
function rn(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = t[n];
		if (r?.address !== i?.address || r && i && Se(r) && Se(i) && r?.chainId !== i?.chainId || r?.connectorType !== i?.connectorType || r?.connectedAt !== i?.connectedAt || r?.walletClientType !== i?.walletClientType || r?.isConnected !== i?.isConnected || r?.linked !== i?.linked) return !1;
	}
	return !0;
}
var an = class extends h {
	constructor(e) {
		super(), this.walletClientType = e, this.connected = !1, this.initialized = !1;
	}
}, on = (e, t) => e.rpcTimeouts && e.rpcTimeouts[t] || 12e4, J;
function sn(e) {
	return e.chainType === "ethereum";
}
function cn(e) {
	return e.connectorType === "wallet_connect_v2";
}
var Y = class extends an {
	buildConnectedWallet(e, t, n, r) {
		let i = async () => !!this.wallets.find(((t) => a(t.address) === a(e)));
		return {
			type: "ethereum",
			address: a(e),
			chainId: t,
			meta: n,
			imported: r,
			switchChain: async (n) => {
				let r, o;
				if (!i) throw new L("Wallet is not currently connected.");
				let s = this.wallets.find(((t) => a(t.address) === a(e)))?.chainId;
				if (!s) throw new L("Unable to determine current chainId.");
				if (typeof n == "number" ? (r = `0x${n.toString(16)}`, o = n) : (r = n, o = Number(n)), s === Ce(r)) return;
				let c = this.chains.find(((e) => e.id === o));
				if (!c) throw new L(`Unsupported chainId: ${n}`);
				let l = async () => {
					await this.proxyProvider.request({
						method: "wallet_switchEthereumChain",
						params: [{ chainId: r }]
					});
				};
				try {
					return await l();
				} catch (e) {
					if (((e, t) => {
						switch (t) {
							case "coinbase_wallet":
							case "base_account": return e.message.includes("addEthereumChain");
							case "rabby_wallet": return e.message.includes("Unrecognized chain ID");
							default: return e.code === 4902 || e.message?.includes("4902");
						}
					})(e, this.walletClientType)) return this.walletClientType === "rabby_wallet" && await Oe(300), await this.proxyProvider.request({
						method: "wallet_addEthereumChain",
						params: [{
							chainId: r,
							chainName: c.name,
							nativeCurrency: c.nativeCurrency,
							rpcUrls: [c.rpcUrls.default?.http[0] ?? ""],
							blockExplorerUrls: [c.blockExplorers?.default.url ?? ""]
						}]
					}), l();
					throw this.walletClientType === "rainbow" && e.message?.includes("wallet_switchEthereumChain") ? new L(`Rainbow does not support the chainId ${t}`) : e;
				}
			},
			connectedAt: Date.now(),
			walletClientType: this.walletClientType,
			connectorType: this.connectorType,
			isConnected: i,
			getEthereumProvider: async () => {
				if (!await i()) throw new L("Wallet is not currently connected.");
				return this.proxyProvider;
			},
			sign: async (e) => {
				if (!await i()) throw new L("Wallet is not currently connected.");
				return await this.sign(e);
			},
			disconnect: () => {
				this.disconnect();
			}
		};
	}
	async syncAccounts(e) {
		let t;
		I.debug("Syncing accounts", { wallet: this.walletClientType });
		let n = e;
		try {
			if (n === void 0) {
				I.rpcRequest("eth_accounts", this.walletClientType);
				let e = await we((() => this.proxyProvider.request({ method: "eth_accounts" })), {
					maxAttempts: 10,
					delayMs: 500
				});
				I.rpcResponse("eth_accounts", this.walletClientType), Array.isArray(e) && (n = e);
			}
		} catch {
			I.warn("Wallet did not respond to eth_accounts, using prefetched accounts", { wallet: this.walletClientType });
		}
		if (!n || !Array.isArray(n) || n.length <= 0 || !n[0]) return void I.debug("No accounts found", { wallet: this.walletClientType });
		let r = n[0];
		if (!o(r)) return;
		let i = a(r), s = [];
		if (this.walletClientType === "privy") {
			let e = F.get(O(i));
			this.chains.find(((t) => t.id === Number(e))) || (F.del(O(i)), e = null), t = e || `0x${this.defaultChain.id.toString(16)}`;
			try {
				await this.proxyProvider.request({
					method: "wallet_switchEthereumChain",
					params: [{ chainId: t }]
				});
			} catch {
				I.warn("Unable to switch embedded wallet chain on initialization", {
					wallet: this.walletClientType,
					chainId: t
				});
			}
		} else try {
			I.rpcRequest("eth_chainId", this.walletClientType);
			let e = await we((() => this.proxyProvider.request({ method: "eth_chainId" })), {
				maxAttempts: 10,
				delayMs: 500
			});
			if (I.rpcResponse("eth_chainId", this.walletClientType), typeof e == "string") t = e;
			else {
				if (typeof e != "number") throw Error("Invalid chainId returned from provider");
				t = `0x${e.toString(16)}`;
			}
		} catch {
			I.warn("Failed to get chainId from provider, using default", {
				wallet: this.walletClientType,
				defaultChainId: "0x1"
			}), t = "0x1";
		}
		let c = Ce(t);
		if (!s.find(((e) => a(e.address) === i))) {
			let e = {
				name: this.walletBranding.name,
				icon: this.walletBranding.icon,
				id: this.walletBranding.id
			};
			s.push(this.buildConnectedWallet(a(r), c, e, this.connectorType === "embedded_imported"));
		}
		rn(s, this.wallets) || (I.debug("Wallets updated", {
			wallet: this.walletClientType,
			address: i,
			chainId: c
		}), this.wallets = s, this.emit("walletsUpdated"));
	}
	async getConnectedWallet() {
		let e = await this.proxyProvider.request({ method: "eth_accounts" });
		return this.wallets.sort(((e, t) => t.connectedAt - e.connectedAt)).find(((t) => e.find(((e) => a(e) === a(t.address))))) || null;
	}
	async isConnected() {
		let e = await this.proxyProvider.request({ method: "eth_accounts" });
		return Array.isArray(e) && e.length > 0;
	}
	async sign(e) {
		return await this.connect({ showPrompt: !1 }), this.proxyProvider.request({
			method: "personal_sign",
			params: [i(e), this.wallets[0]?.address]
		});
	}
	subscribeListeners() {
		this.proxyProvider.on("accountsChanged", this.onAccountsChanged), this.proxyProvider.on("chainChanged", this.onChainChanged), this.proxyProvider.on("disconnect", this.onDisconnect), this.proxyProvider.on("connect", this.onConnect);
	}
	unsubscribeListeners() {
		this.proxyProvider.removeListener("accountsChanged", this.onAccountsChanged), this.proxyProvider.removeListener("chainChanged", this.onChainChanged), this.proxyProvider.removeListener("disconnect", this.onDisconnect), this.proxyProvider.removeListener("connect", this.onConnect);
	}
	constructor(e, t, n, r) {
		super(e), this.chainType = "ethereum", this.onAccountsChanged = (e) => {
			I.providerEvent("accountsChanged", this.walletClientType, { accountsCount: e.length }), e.length === 0 ? this.onDisconnect() : this.syncAccounts(e);
		}, this.onChainChanged = (e) => {
			I.providerEvent("chainChanged", this.walletClientType, { chainId: e }), this.wallets.forEach(((t) => {
				t.chainId = Ce(e), this.walletClientType === "privy" && F.put(O(t.address), e);
			})), this.emit("walletsUpdated");
		}, this.onDisconnect = async (e) => {
			I.providerEvent("disconnect", this.walletClientType, { code: e?.code }), e?.code === 1013 && await this.isConnected().catch((() => !1)) || (this.connected = !1, this.wallets = [], this.emit("walletsUpdated"));
		}, this.onConnect = async () => {
			I.providerEvent("connect", this.walletClientType), this.connectorType === "base_account" && this.connected || (this.connected = !0, this.connectorType === "coinbase_wallet" && await Oe(500), this.syncAccounts());
		}, this.wallets = [], this.walletClientType = e, this.chains = t, this.defaultChain = n, this.rpcConfig = r, this.rpcTimeoutDuration = on(r, e), this.connected = !1, this.initialized = !1;
	}
}, X = class {
	on(e, t) {
		if (this.walletProvider) return this.addWalletProviderListener(e, t);
		this._subscriptions.push({
			eventName: e,
			listener: t
		});
	}
	addWalletProviderListener(e, t) {
		if (typeof this.walletProvider?.on == "function") try {
			return this.walletProvider.on(e, t);
		} catch {
			console.warn("Unable to subscribe to wallet provider event");
		}
		else console.warn("Wallet provider does not support event subscriptions");
	}
	async request(e) {
		if (!this.walletProvider) throw new L(`A wallet request of type ${e.method} was made before setting a wallet provider.`);
		return Promise.race([this.walletProvider.request(e), this.walletTimeout()]).catch(((e) => {
			throw K(e);
		}));
	}
	constructor(e, t) {
		this.removeListener = (e, t) => {
			if (this.walletProvider) try {
				return this.walletProvider.removeListener(e, t);
			} catch {
				console.warn("Unable to remove wallet provider listener");
			}
		}, this.walletTimeout = (e = new en(), t = this.rpcTimeoutDuration) => new Promise(((n, r) => setTimeout((() => {
			r(e);
		}), t))), this.setWalletProvider = (e) => {
			this.walletProvider && this._subscriptions.forEach(((e) => {
				this.removeListener(e.eventName, e.listener);
			})), this.walletProvider = e, this._subscriptions.forEach(((e) => {
				this.addWalletProviderListener(e.eventName, e.listener);
			}));
		}, this.walletProvider = e, this.rpcTimeoutDuration = t || 12e4, this._subscriptions = [];
	}
}, ln = class extends Y {
	async initialize() {
		await this.importPromise, await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		return e.showPrompt && await this.promptConnection(), await this.isConnected() ? this.getConnectedWallet() : null;
	}
	disconnect() {
		this.proxyProvider.walletProvider.disconnect(), this.onDisconnect();
	}
	get walletBranding() {
		return {
			name: this.displayName,
			icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAALZJREFUaEPtmjEOhDAMBNc/O14GvOzys3CAKK6eAlmaVGl2Zc+kTOU685vkc9/bnD2prZK5/TZY24z9P+g4F5hNh7/GdoG37WlAA5CATwgCxHENYISwQAMQII5rACOEBRqAAHFcAxghLNAABIjjGsAIYYEGIEAc1wBGCAs0AAHiuAYwQligAQgQxzWAEcICDUCAOK4BjBAWaAACxHENYISwQAMQII6fBjr+VHkW3+u+tfyxMpJaDgYzYxb/ALZVAAAAAElFTkSuQmCC",
			id: "com.coinbase.wallet"
		};
	}
	async promptConnection() {
		I.debug("Prompting connection via Base Account", { wallet: this.walletClientType });
		try {
			await this.importPromise, I.rpcRequest("eth_requestAccounts", this.walletClientType);
			let e = await this.proxyProvider.request({ method: "eth_requestAccounts" });
			if (I.rpcResponse("eth_requestAccounts", this.walletClientType), !e || e.length === 0 || !e[0]) throw new L("Unable to retrieve accounts");
			this.connected = !0, await this.syncAccounts([e[0]]);
		} catch (e) {
			throw I.connectionFailed(this.walletClientType, e, { method: "base_account" }), K(e);
		}
	}
	constructor(e, t, n, r, i) {
		super("base_account", e, t, n), this.connectorType = "base_account", this.walletClientType = "base_account", this.displayName = "Base", this.setBaseAccountSdk = i, this.proxyProvider = new X(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.baseAccountConfig = {
			...r,
			appChainIds: [t.id].concat(e.map(((e) => e.id)))
		}, J ? (this.proxyProvider.setWalletProvider(J.getProvider()), this.setBaseAccountSdk(J)) : this.importPromise = import("./dist-BVfTT67-.js").then((({ createBaseAccountSDK: e }) => {
			J = e(this.baseAccountConfig), this.proxyProvider.setWalletProvider(J.getProvider()), this.setBaseAccountSdk(J);
		})).catch(console.error);
	}
}, un = class extends Y {
	get walletBranding() {
		return {
			id: this.id,
			name: this.name,
			icon: this.icon
		};
	}
	async initialize() {
		this.initialized = !0, this.emit("initialized");
	}
	async connect() {
		throw Error("connect called for an uninstalled wallet via the EthereumNullConnector");
	}
	disconnect() {
		throw Error("disconnect called for an uninstalled wallet via the EthereumNullConnector");
	}
	promptConnection(e) {
		throw Error(`promptConnection called for an uninstalled wallet via the EthereumNullConnector for ${e}`);
	}
	constructor({ id: e, name: t, icon: n, walletClientType: r, defaultChain: i }) {
		super(r, [], i, {}), this.connectorType = "null", this.proxyProvider = new X(void 0, T), this.id = e, this.name = t, this.icon = n;
	}
}, dn = ({ style: e, ...t } = {}) => /*#__PURE__*/ (0, U.jsx)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.5,
	viewBox: "0 0 24 24",
	style: { ...e },
	...t,
	children: /*#__PURE__*/ (0, U.jsx)("path", {
		strokeLinecap: "round",
		strokeLinejoin: "round",
		d: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
	})
}), fn = ({ style: e, ...t } = {}) => /*#__PURE__*/ (0, U.jsxs)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "108",
	height: "108",
	viewBox: "0 0 108 108",
	fill: "none",
	style: {
		height: "28px",
		width: "28px",
		...e
	},
	...t,
	children: [/*#__PURE__*/ (0, U.jsx)("rect", {
		width: "108",
		height: "108",
		rx: "23",
		fill: "#AB9FF2"
	}), /*#__PURE__*/ (0, U.jsx)("path", {
		fillRule: "evenodd",
		clipRule: "evenodd",
		d: "M46.5267 69.9229C42.0054 76.8509 34.4292 85.6182 24.348 85.6182C19.5824 85.6182 15 83.6563 15 75.1342C15 53.4305 44.6326 19.8327 72.1268 19.8327C87.768 19.8327 94 30.6846 94 43.0079C94 58.8258 83.7355 76.9122 73.5321 76.9122C70.2939 76.9122 68.7053 75.1342 68.7053 72.314C68.7053 71.5783 68.8275 70.7812 69.0719 69.9229C65.5893 75.8699 58.8685 81.3878 52.5754 81.3878C47.993 81.3878 45.6713 78.5063 45.6713 74.4598C45.6713 72.9884 45.9768 71.4556 46.5267 69.9229ZM83.6761 42.5794C83.6761 46.1704 81.5575 47.9658 79.1875 47.9658C76.7816 47.9658 74.6989 46.1704 74.6989 42.5794C74.6989 38.9885 76.7816 37.1931 79.1875 37.1931C81.5575 37.1931 83.6761 38.9885 83.6761 42.5794ZM70.2103 42.5795C70.2103 46.1704 68.0916 47.9658 65.7216 47.9658C63.3157 47.9658 61.233 46.1704 61.233 42.5795C61.233 38.9885 63.3157 37.1931 65.7216 37.1931C68.0916 37.1931 70.2103 38.9885 70.2103 42.5795Z",
		fill: "#FFFDF8"
	})]
});
function pn(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
	return e;
}
var mn = 0;
async function hn(e, t) {
	try {
		I.rpcRequest("eth_requestAccounts", t);
		let n = await e.request({ method: "eth_requestAccounts" });
		return I.rpcResponse("eth_requestAccounts", t), n;
	} catch (n) {
		if (n.code === -32002 && n.message?.includes("Already processing")) {
			I.debug("eth_requestAccounts already processing, retrying after delay", { wallet: t }), await new Promise(((e) => setTimeout(e, 500))), I.rpcRequest("eth_requestAccounts", t);
			let n = await e.request({ method: "eth_requestAccounts" });
			return I.rpcResponse("eth_requestAccounts", t), n;
		}
		throw n;
	}
}
var gn = class extends Y {
	async initialize() {
		I.debug("Initializing injected connector (EIP-6963)", { wallet: this.walletClientType }), await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		if (I.connectionStart(this.walletClientType, "injected", { showPrompt: e.showPrompt }), e.showPrompt && await this.promptConnection(), !await this.isConnected()) return I.debug("Not connected after prompt", { wallet: this.walletClientType }), null;
		let t = await this.getConnectedWallet();
		return t && I.connectionSuccess(this.walletClientType), t;
	}
	get walletBranding() {
		return {
			name: this.providerDetail.info.name,
			icon: this.providerDetail.info.icon,
			id: this.providerDetail.info.rdns
		};
	}
	disconnect() {
		console.warn(`Programmatic disconnect with ${this.providerDetail.info.name} is not yet supported.`);
	}
	async promptConnection() {
		I.debug("Prompting connection via eth_requestAccounts", { wallet: this.walletClientType });
		try {
			let e = await hn(this.proxyProvider, this.walletClientType);
			if (!e || e.length === 0 || !e[0]) throw new L("Unable to retrieve accounts");
			await this.syncAccounts([e[0]]);
		} catch (e) {
			throw I.connectionFailed(this.walletClientType, e, { method: "injected" }), K(e);
		}
	}
	constructor(e, t, n, r, i) {
		super(i || "unknown", e, t, n), this.connectorType = "injected", this.proxyProvider = new X(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.providerDetail = r;
		let a = r.provider;
		this.proxyProvider.setWalletProvider(a);
	}
}, Z = "__private_" + mn++ + "__walletBranding", _n = class extends Y {
	async initialize() {
		I.debug("Initializing legacy injected connector", { wallet: this.walletClientType }), await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		if (I.connectionStart(this.walletClientType, "injected (legacy)", { showPrompt: e.showPrompt }), e.showPrompt && await this.promptConnection(), !await this.isConnected()) return I.debug("Not connected after prompt", { wallet: this.walletClientType }), null;
		let t = await this.getConnectedWallet();
		return t && I.connectionSuccess(this.walletClientType), t;
	}
	get walletBranding() {
		return pn(this, Z)[Z] ?? {
			name: "Browser Extension",
			icon: dn,
			id: "extension"
		};
	}
	disconnect() {
		I.debug("Disconnect requested (not supported for legacy injected)", { wallet: this.walletClientType });
	}
	async promptConnection() {
		I.debug("Prompting connection via eth_requestAccounts (legacy)", { wallet: this.walletClientType });
		try {
			let e = await hn(this.proxyProvider, this.walletClientType);
			if (!e || e.length === 0 || !e[0]) throw new L("Unable to retrieve accounts");
			await this.syncAccounts([e[0]]);
		} catch (e) {
			throw I.connectionFailed(this.walletClientType, e, { method: "injected (legacy)" }), K(e);
		}
	}
	constructor(e, t, n, r, i) {
		super(i ?? "unknown", e, t, n), Object.defineProperty(this, Z, {
			writable: !0,
			value: void 0
		}), this.connectorType = "injected", this.proxyProvider = new X(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.proxyProvider.setWalletProvider(r), i === "metamask" ? pn(this, Z)[Z] = {
			name: "MetaMask",
			icon: xe,
			id: "io.metamask"
		} : i === "phantom" && (pn(this, Z)[Z] = {
			name: "Phantom",
			icon: fn,
			id: "phantom"
		});
	}
}, vn = class extends gn {
	disconnect() {
		console.warn("MetaMask does not support programmatic disconnect.");
	}
	async promptConnection() {
		I.debug("Prompting connection via MetaMask", { wallet: this.walletClientType });
		try {
			Be.isMobile || (I.rpcRequest("wallet_requestPermissions", this.walletClientType), await this.proxyProvider.request({
				method: "wallet_requestPermissions",
				params: [{ eth_accounts: {} }]
			}), I.rpcResponse("wallet_requestPermissions", this.walletClientType)), I.rpcRequest("eth_requestAccounts", this.walletClientType);
			let e = await this.proxyProvider.request({ method: "eth_requestAccounts" });
			if (I.rpcResponse("eth_requestAccounts", this.walletClientType), !e || e.length === 0 || !e[0]) throw new L("Unable to retrieve accounts");
			await this.syncAccounts([e[0]]);
		} catch (e) {
			throw I.connectionFailed(this.walletClientType, e, { method: "metamask" }), K(e);
		}
	}
}, yn = () => {
	let e = F.get(re);
	return e && Array.isArray(e) && e.map(((e) => ((e) => e && typeof e.address == "string" && typeof e.connectorType == "string" && typeof e.walletClientType == "string" && typeof e.connectedAt == "number")(e))).every(Boolean) ? e : [];
}, bn = [
	"phantom",
	"glow",
	"solflare",
	"backpack",
	"okx_wallet",
	"walletconnect",
	"mobile_wallet_adapter",
	"jupiter",
	"tokenpocket"
];
function xn(e) {
	return e.toLowerCase().split(" ").join("_");
}
var Sn = class extends an {
	get isInstalled() {
		return !0;
	}
	get wallet() {
		return this._wallet;
	}
	buildConnectedWallet() {
		return this._wallet.accounts.map(((e) => ({
			type: "solana",
			provider: new ee({
				wallet: this._wallet,
				account: e
			}),
			address: e.address,
			connectedAt: Date.now(),
			walletClientType: this._wallet.name,
			connectorType: this.connectorType,
			imported: !1,
			meta: {
				name: this._wallet.name,
				id: this._wallet.name,
				icon: this._wallet.icon
			},
			isConnected: async () => this._wallet.accounts.length > 0,
			disconnect: async () => {
				await this.disconnect();
			}
		})));
	}
	async syncAccounts() {
		this.wallets = this.buildConnectedWallet(), this.emit("walletsUpdated");
	}
	get walletBranding() {
		return {
			id: Cn(this.wallet) ? "walletconnect_solana" : this.wallet.name,
			name: this.wallet.name,
			icon: this.wallet.icon
		};
	}
	async initialize() {
		I.debug("Initializing Solana connector", { wallet: this.walletClientType }), this.subscribeListeners(), await this.syncAccounts(), this.shouldAttemptAutoConnect() && (I.debug("Attempting Solana auto-connect", { wallet: this.walletClientType }), await this.wallet.features["standard:connect"]?.connect({ silent: !0 }).catch((() => {})), await this.isConnected() && (I.debug("Solana auto-connect successful", { wallet: this.walletClientType }), await this.syncAccounts())), this.initialized = !0, this.emit("initialized");
	}
	async connect(e) {
		if (I.connectionStart(this.walletClientType, "solana_adapter", { showPrompt: e.showPrompt }), e.showPrompt) try {
			await this.promptConnection();
		} catch (e) {
			throw this._wallet.accounts.length === 0 ? (I.warn("Solana wallet connected but has no accounts", { wallet: this.walletClientType }), new Me()) : (I.connectionFailed(this.walletClientType, e, { method: "solana_adapter" }), e);
		}
		if (!await this.isConnected()) throw I.warn("Solana wallet not connected after prompt", { wallet: this.walletClientType }), new Me();
		await this.syncAccounts();
		let t = await this.getConnectedWallet();
		return t && I.connectionSuccess(this.walletClientType), t;
	}
	async getConnectedWallet() {
		return this.wallets.sort(((e, t) => t.connectedAt - e.connectedAt))[0] || null;
	}
	async isConnected() {
		return this._wallet.accounts.length > 0;
	}
	subscribeListeners() {
		this._unsubscribeListeners = this.wallet.features["standard:events"]?.on("change", this.onChange);
	}
	unsubscribeListeners() {
		this._unsubscribeListeners?.();
	}
	shouldAttemptAutoConnect() {
		return !(!this.autoConnectEnabled || !bn.includes(this.walletClientType)) && (this.walletClientType !== "phantom" || yn().some((({ walletClientType: e }) => e === "phantom")));
	}
	constructor(e, t) {
		super(xn(Cn(e) ? "walletconnect_solana" : e.name)), this.chainType = "solana", this.connectorType = "solana_adapter", this.disconnect = async () => {
			I.debug("Disconnecting Solana wallet", { wallet: this.walletClientType }), await this.wallet.features["standard:disconnect"]?.disconnect().catch(((e) => {
				I.error("Error disconnecting Solana wallet", e, { wallet: this.walletClientType });
			})), await this.syncAccounts();
		}, this.promptConnection = async () => {
			I.debug("Prompting Solana connection", { wallet: this.walletClientType });
			try {
				await this.wallet.features["standard:connect"]?.connect();
			} catch (e) {
				throw I.connectionFailed(this.walletClientType, e, { method: "solana_adapter" }), K(e);
			}
		}, this.onChange = () => {
			this.syncAccounts();
		}, this._wallet = e, this.autoConnectEnabled = t, this.wallets = [];
	}
};
function Cn(e) {
	return "isWalletConnectSolana" in e && e.isWalletConnectSolana;
}
var wn = class extends Sn {
	get walletBranding() {
		return {
			id: this.id,
			name: this.name,
			icon: this.icon
		};
	}
	async initialize() {
		this.initialized = !0, this.emit("initialized");
	}
	async connect() {
		throw Error("connect called for an uninstalled wallet via the SolanaNullConnector");
	}
	constructor({ id: e, name: t, icon: n }) {
		super({ name: t }, !1), this.connectorType = "null", this.proxyProvider = new X(void 0, T), this.disconnect = async () => {
			throw Error("disconnect called for an uninstalled wallet via the SolanaNullConnector");
		}, this.promptConnection = async () => {
			throw Error("promptConnection called for an uninstalled wallet via the SolanaNullConnector");
		}, this.id = e, this.name = t, this.icon = n;
	}
}, Tn = class extends h {
	get wallets() {
		let e = /* @__PURE__ */ new Set();
		return this.walletConnectors.flatMap(((e) => e.wallets)).sort(((e, t) => e.connectedAt && t.connectedAt ? t.connectedAt - e.connectedAt : 0)).filter(((t) => {
			let n = `${t.address}${t.walletClientType}${t.connectorType}${t.meta.id}`;
			return !e.has(n) && (e.add(n), !0);
		}));
	}
	async initialize(e) {
		if (I.info("Starting connector initialization", { reInit: e ?? !1 }), this.initialized && !e) return;
		if (e && this.removeAllConnectors(), this.externalWalletConfig.disableAllExternalWallets) return void I.info("All external wallets disabled, skipping initialization");
		let t = De({
			store: this.store,
			walletList: this.walletList,
			externalWalletConfig: this.externalWalletConfig,
			walletChainType: this.walletChainType
		}).then(((e) => {
			I.info("Detected injected providers", {
				count: e.length,
				wallets: e.map(((e) => e.type)).join(", ")
			}), e.forEach((({ type: e, eip6963InjectedProvider: t, legacyInjectedProvider: n }) => {
				this.createEthereumWalletConnector({
					connectorType: "injected",
					walletClientType: e,
					providers: {
						eip6963InjectedProvider: t,
						legacyInjectedProvider: n
					}
				});
			}));
		}));
		for (let e of (this.walletList.includes("coinbase_wallet") && this.createEthereumWalletConnector({
			connectorType: "coinbase_wallet",
			walletClientType: "coinbase_wallet"
		}), this.walletList.includes("base_account") && this.createEthereumWalletConnector({
			connectorType: "base_account",
			walletClientType: "base_account"
		}), Object.values(_e))) !e.isInstalled && this.walletList.includes(e.client) && (["ethereum-only", "ethereum-and-solana"].includes(this.walletChainType) && e.chainTypes.includes("ethereum") && this.createEthereumWalletConnector({
			connectorType: "null",
			walletClientType: e.client,
			walletConfig: e
		}), ["ethereum-and-solana", "solana-only"].includes(this.walletChainType) && e.chainTypes.includes("solana") && this.addSolanaWalletConnector(new wn({
			id: e.client,
			name: e.name
		})));
		let n = this.walletList.includes("wallet_connect_qr_solana") || Ee(this.walletList) && this.walletChainType !== "ethereum-only", r = this.externalWalletConfig.walletConnect.enabled && (this.walletList.includes("wallet_connect_qr") || Ee(this.walletList)) && this.walletChainType !== "solana-only", i = this.externalWalletConfig.solana.connectors?.get() || [], a = async (e) => {
			await e.initializeProvider({
				walletConnectCloudProjectId: this.walletConnectCloudProjectId,
				privyAppName: this.privyAppName
			});
			let t = await e.hideSolanaSessionsFromSignClient();
			try {
				this.ethereumWalletConnectInitPromise ||= this.initEthereumWalletConnect(), await this.ethereumWalletConnectInitPromise;
			} finally {
				await e.unhideSolanaSessionsInSignClient(t);
			}
			await e.restoreSession();
		}, o = async (e) => {
			let t = e.find(((e) => e.walletBranding?.id === "walletconnect_solana"))?.wallet ?? null;
			!r || n && t ? n && !r && t ? await t.initialize({
				walletConnectCloudProjectId: this.walletConnectCloudProjectId,
				privyAppName: this.privyAppName
			}) : n && r && t && await a(t) : this.ethereumWalletConnectInitPromise ||= this.initEthereumWalletConnect();
		};
		o(i), i.filter(((e) => n || e.walletBranding?.id !== "walletconnect_solana")).forEach(this.addSolanaWalletConnector), this.externalWalletConfig.solana.connectors?._setOnConnectorsUpdated?.(((e) => {
			o(e), e?.filter(((e) => n || e.walletBranding?.id !== "walletconnect_solana")).forEach(this.addSolanaWalletConnector);
		})), await t, this.initialized = !0;
	}
	findWalletConnector(e, t, n) {
		return e === "wallet_connect_v2" ? this.walletConnectors.filter(sn).find(((t) => t.connectorType === e && (!n || t.wallets.some(((e) => e.address === n))))) ?? null : this.walletConnectors.filter(sn).find(((r) => r.connectorType === e && r.walletClientType === t && (!n || r.wallets.some(((e) => e.address === n))))) ?? null;
	}
	findSolanaWalletConnector(e) {
		return this.walletConnectors.filter(ke).find(((t) => t.walletClientType === "unknown" ? t.walletBranding.id === e : t.walletClientType === e)) ?? null;
	}
	onInitialized(e) {
		I.connectorInit(e.connectorType, e.walletClientType, { walletsCount: e.wallets.length }), e.wallets.forEach(((e) => {
			let t = this.storedConnections.find(((t) => t.address === e.address && t.connectorType === e.connectorType && (e.type === "solana" && t.walletClientType === "unknown" && e.walletClientType === "unknown" ? e.meta.id === t.id : t.walletClientType === e.walletClientType)));
			t && (e.connectedAt = t.connectedAt);
		})), this.emit("walletsUpdated"), this.emit("connectorInitialized");
	}
	onWalletsUpdated(e) {
		e.initialized && this.emit("walletsUpdated");
	}
	initEthereumWalletConnect() {
		return this.createEthereumWalletConnector({
			connectorType: "wallet_connect_v2",
			walletClientType: "unknown"
		}).then(((e) => {
			if (e) return new Promise(((t) => {
				if (e.initialized) return void t();
				let n = setTimeout((() => t()), 5e3);
				e.once("initialized", (() => {
					clearTimeout(n), t();
				}));
			}));
		}));
	}
	async createEthereumWalletConnector({ connectorType: e, walletClientType: t, providers: n, walletConfig: r }) {
		I.debug("Creating Ethereum wallet connector", {
			connector: e,
			wallet: t
		});
		let i = this.findWalletConnector(e, t);
		if (i && sn(i)) return I.debug("Found existing connector, reusing", {
			connector: e,
			wallet: t
		}), cn(i) && i.resetConnection(t), i;
		let a = `${e}:${t}`, o = this.pendingConnectorBuilds.get(a);
		if (o) return o;
		let s = (async () => {
			if (e !== "injected") {
				if (e === "coinbase_wallet") {
					let { CoinbaseWalletConnector: e } = await import("./coinbase-BJWseF6w-CUIkejAo.js");
					return new e(this.chains, this.defaultChain, this.rpcConfig, this.externalWalletConfig.coinbaseWallet.config);
				}
				{
					if (e === "base_account") return new ln(this.chains, this.defaultChain, this.rpcConfig, this.externalWalletConfig.baseAccount.config, this.setBaseAccountSdk);
					if (e === "null") return r ? new un({
						id: r.client,
						name: r.name,
						defaultChain: this.defaultChain,
						walletClientType: r.client
					}) : null;
					let { WalletConnectV2WalletConnector: n } = await import("./walletconnect-v2-Bu0TOaPE-Bof4qqs4.js");
					return new n({
						walletConnectCloudProjectId: this.walletConnectCloudProjectId,
						rpcConfig: this.rpcConfig,
						chains: this.chains,
						defaultChain: this.defaultChain,
						shouldEnforceDefaultChainOnConnect: this.shouldEnforceDefaultChainOnConnect,
						privyAppId: this.privyAppId,
						privyAppName: this.privyAppName,
						walletClientType: t
					});
				}
			}
			return t === "metamask" && n?.eip6963InjectedProvider ? new vn(this.chains, this.defaultChain, this.rpcConfig, n?.eip6963InjectedProvider, "metamask") : t === "metamask" && n?.legacyInjectedProvider ? new _n(this.chains, this.defaultChain, this.rpcConfig, n?.legacyInjectedProvider, "metamask") : t === "phantom" && n?.legacyInjectedProvider ? new _n(this.chains, this.defaultChain, this.rpcConfig, n?.legacyInjectedProvider, "phantom") : n?.legacyInjectedProvider && t === "unknown_browser_extension" ? new _n(this.chains, this.defaultChain, this.rpcConfig, n?.legacyInjectedProvider) : n?.eip6963InjectedProvider ? new gn(this.chains, this.defaultChain, this.rpcConfig, n?.eip6963InjectedProvider, t) : void 0;
		})().then(((e) => e ?? null)).finally((() => {
			this.pendingConnectorBuilds.delete(a);
		}));
		this.pendingConnectorBuilds.set(a, s);
		let c = await s;
		return c ? (I.connectorCreated(e, t), this.addWalletConnector(c)) : I.debug("No connector created", {
			connector: e,
			wallet: t
		}), c;
	}
	addWalletConnector(e) {
		I.debug("Adding wallet connector", {
			connector: e.connectorType,
			wallet: e.walletClientType
		}), this.walletConnectors.push(e), e.on("initialized", (() => this.onInitialized(e))), e.on("walletsUpdated", (() => this.onWalletsUpdated(e))), e.initialize().catch(((t) => {
			I.error("Failed to initialize connector", t, {
				connector: e.connectorType,
				wallet: e.walletClientType
			});
		}));
	}
	setWalletList(e) {
		this.walletList = e, this.initialized && this.initialize(!0).catch(console.error);
	}
	removeAllConnectors() {
		for (let e of this.walletConnectors) e.removeAllListeners();
		this.walletConnectors = [];
	}
	constructor(e, t, n, r, i, a, o, s, c, l, u, d, f) {
		super(), this.ethereumWalletConnectInitPromise = null, this.pendingConnectorBuilds = /* @__PURE__ */ new Map(), this.addSolanaWalletConnector = async (e) => {
			let t = this.findSolanaWalletConnector(e.walletClientType);
			if (!t || t.connectorType === "null") {
				if (t?.connectorType === "null") {
					let e = this.walletConnectors.indexOf(t);
					this.walletConnectors.splice(e, 1);
				}
				this.addWalletConnector(e);
			}
		}, I.setEnabled(f ?? !1), I.info("ConnectorManager initializing", {
			walletChainType: d || void 0,
			walletListCount: o.length
		}), this.privyAppId = e, this.walletConnectCloudProjectId = t, this.rpcConfig = n, this.chains = r, this.defaultChain = i, this.walletConnectors = [], this.initialized = !1, this.store = a, this.walletList = o, this.shouldEnforceDefaultChainOnConnect = s, this.externalWalletConfig = c, this.privyAppName = l, this.walletChainType = d || "ethereum-only", this.setBaseAccountSdk = u, this.storedConnections = yn();
	}
}, En = M((() => ({ identityToken: null }))), Dn = /* @__PURE__ */ new Set([
	Ve,
	He,
	Rt
]), On = ({ request: e, baseURL: t }) => {
	let n = new URL(typeof e == "string" ? e : e.url, t).pathname;
	return Dn.has(n);
}, kn = class {
	async get(e, t) {
		try {
			return await this.baseFetch(e, t);
		} catch (e) {
			throw B(e);
		}
	}
	async post(e, t, n) {
		try {
			return await this.baseFetch(e, {
				method: "POST",
				...t ? { body: t } : {},
				...n
			});
		} catch (e) {
			throw B(e);
		}
	}
	async delete(e, t) {
		try {
			return await this.baseFetch(e, {
				method: "DELETE",
				...t
			});
		} catch (e) {
			throw B(e);
		}
	}
	constructor({ appId: e, appClientId: t, client: n, defaults: r }) {
		this.appId = e, this.appClientId = t, this.clientAnalyticsId = n.clientAnalyticsId, this.sdkVersion = A, this.client = n, this.defaults = r, this.fallbackApiUrl = n.fallbackApiUrl, this.baseFetch = Fe.create({
			baseURL: this.defaults.baseURL,
			timeout: this.defaults.timeout,
			retry: 3,
			retryDelay: 500,
			retryStatusCodes: [
				408,
				409,
				425,
				500,
				502,
				503,
				504
			],
			credentials: "include",
			onRequest: async ({ request: e, options: t }) => {
				let n = new Headers(t.headers);
				n.set("privy-app-id", this.appId), this.appClientId && n.set("privy-client-id", this.appClientId), n.set("privy-ca-id", this.clientAnalyticsId || ""), n.set("privy-client", `react-auth:${this.sdkVersion}`);
				let r = On({
					request: e,
					baseURL: this.defaults.baseURL
				});
				if (!n.has("authorization")) {
					let e = await this.client.getAccessToken({ disableAutoRefresh: r });
					e !== null && n.set("authorization", `Bearer ${e}`);
				}
				t.headers = n, t.retryDelay && typeof t.retryDelay == "number" && (t.retryDelay = 3 * t.retryDelay);
			},
			onRequestError: ({ error: e }) => {
				if (e instanceof DOMException && e.name === "AbortError") throw new Ae();
			}
		});
	}
}, An = (e) => ({
	rpId: e.rp_id,
	challenge: e.challenge,
	allowCredentials: e.allow_credentials?.map(((e) => ({
		id: e.id,
		type: e.type,
		transports: e.transports
	}))) || [],
	timeout: e.timeout,
	extensions: {
		appid: e.extensions?.app_id,
		credProps: e.extensions?.cred_props,
		hmacCreateSecret: e.extensions?.hmac_create_secret
	},
	userVerification: e.user_verification
}), jn = Symbol("cross-tab-user-sync-plugin"), Mn = class {
	async authenticate() {
		if (!this.api) throw new R("Auth flow has no API instance");
		try {
			return await this.api.post(zt, { token: this.meta.token });
		} catch (e) {
			throw B(e);
		}
	}
	async link() {
		if (!this.api) throw new R("Auth flow has no API instance");
		try {
			return await this.api.post(Bt, { token: this.meta.token });
		} catch (e) {
			throw B(e);
		}
	}
	constructor(e) {
		this.meta = { token: e };
	}
};
function Nn(e) {
	return e ? { "privy-ui": "t" } : void 0;
}
var Pn = class {
	async authenticate() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.email || !this.meta.emailCode) throw new R("Email and email code must be set prior to calling authenticate.");
		try {
			return await this.api.post(ot, {
				email: this.meta.email,
				code: this.meta.emailCode,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw B(e);
		}
	}
	async link() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.email || !this.meta.emailCode) throw new R("Email and email code must be set prior to calling authenticate.");
		try {
			return await this.api.post(st, {
				email: this.meta.email,
				code: this.meta.emailCode
			});
		} catch (e) {
			throw B(e);
		}
	}
	async sendCodeEmail({ email: e, captchaToken: t, withPrivyUi: n }) {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (e && (this.meta.email = e), t && (this.meta.captchaToken = t), !this.meta.email) throw new R("Email must be set when initialzing authentication.");
		let r = Nn(n);
		try {
			return await this.api.post(at, {
				email: this.meta.email,
				token: this.meta.captchaToken
			}, { headers: { ...r } });
		} catch (e) {
			throw B(e);
		}
	}
	constructor({ email: e, captchaToken: t, disableSignup: n }) {
		this.meta = {
			email: e,
			captchaToken: t,
			disableSignup: n ?? !1
		};
	}
}, Fn = class extends Pn {
	async link() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.email || !this.meta.emailCode || !this.meta.oldAddress) throw new R("Email, email code, and an old email address must be set prior to calling update.");
		try {
			return await this.api.post(lt, {
				oldAddress: this.meta.oldAddress,
				newAddress: this.meta.email,
				code: this.meta.emailCode
			});
		} catch (e) {
			throw B(e);
		}
	}
	constructor(e, t, n) {
		super({
			email: t,
			captchaToken: n
		}), this.meta = {
			email: t,
			captchaToken: n,
			oldAddress: e,
			disableSignup: !1
		};
	}
};
function In(e) {
	return crypto.getRandomValues(new Uint8Array(e));
}
var Ln = class {
	getOrCreateGuestCredential(e) {
		let t = me(e);
		if (be()) {
			if (F.get(t)) return F.get(t);
			{
				let e = _.base64urlnopad.fromBytes(In(32));
				return F.put(t, e), e;
			}
		}
		return _.base64urlnopad.fromBytes(In(32));
	}
	async authenticate() {
		if (!this.api) throw new R("Auth flow has no API instance");
		try {
			return await this.api.post(Vt, { guest_credential: this.meta.guestCredential });
		} catch (e) {
			throw B(e);
		}
	}
	async link() {
		throw Error("Linking is not supported for the guest flow");
	}
	constructor(e) {
		this.meta = { guestCredential: this.getOrCreateGuestCredential(e) };
	}
};
function Rn() {
	return typeof window < "u" && window.location.protocol === "chrome-extension:" && "chrome" in window;
}
function zn() {
	if (Rn()) return window.chrome?.runtime?.id;
}
function Bn() {
	return Rn() ? typeof window.chrome?.identity?.launchWebAuthFlow == "function" : !1;
}
function Vn() {
	if (Rn()) return window.chrome?.runtime?.lastError?.message;
}
async function Hn(e) {
	return new Promise(((t, n) => {
		Bn() ? window.chrome.identity.launchWebAuthFlow({
			url: e,
			interactive: !0
		}, (async (e) => {
			try {
				let n = Vn();
				if (n || !e) {
					let e = `WebAuthFlow failed: ${n || "Response URI missing"}`;
					throw Error(e);
				}
				let r = new URL(e), i = zn();
				if (!i) throw Error("Invalid extension context");
				if (r.protocol === "chrome-extension:") {
					if (r.hostname !== i) throw Error("Invalid responseUri origin");
				} else {
					if (r.protocol !== "https:") throw Error("Invalid responseUri protocol");
					{
						let e = r.hostname.split(".");
						if (e.length !== 3 || e[1] !== "chromiumapp" || e[2] !== "org" || e[0] !== i) throw Error("Invalid responseUri origin");
					}
				}
				let a = r.searchParams.get("privy_oauth_state"), o = r.searchParams.get("privy_oauth_code");
				if (!a || !o) throw Error("Invalid responseUri - missing required parameters");
				t({
					privyOAuthState: a,
					privyOAuthCode: o
				});
			} catch (e) {
				n(e);
			}
		})) : n(Error("Chrome identity API not available"));
	}));
}
function Un() {
	return _.base64urlnopad.fromBytes(In(36));
}
function Wn() {
	return Un();
}
async function Gn(e, t = "S256") {
	if (t != "S256") return e;
	{
		let t = await async function(e) {
			let t = new TextEncoder().encode(e);
			return new Uint8Array(await crypto.subtle.digest("SHA-256", t));
		}(e);
		return _.base64urlnopad.fromBytes(t);
	}
}
var Kn = class {
	addCaptchaToken(e) {
		this.meta.captchaToken = e;
	}
	isActive() {
		return !!(this.meta.authorizationCode && this.meta.stateCode && this.meta.provider);
	}
	async authenticate() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.authorizationCode || !this.meta.stateCode) throw new R("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling authenticate.");
		if (this.meta.authorizationCode === "undefined") throw new R("User denied confirmation during OAuth flow");
		let e = function() {
			let e = F.get(S);
			if (!e) throw new R("Authentication error.");
			return e;
		}();
		try {
			let t = await this.api.post(vt, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: e,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
			return F.del(S), F.del(w), F.del(x), t;
		} catch (e) {
			let t = B(e);
			throw t.privyErrorCode ? new R(t.message || "Invalid code during OAuth flow.", void 0, t.privyErrorCode) : t.message === "User denied confirmation during OAuth flow" ? new R("Invalid code during oauth flow.", void 0, V.OAUTH_USER_DENIED) : new R("Invalid code during OAuth flow.", void 0, V.UNKNOWN_AUTH_ERROR);
		}
	}
	async link() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.authorizationCode || !this.meta.stateCode) throw new R("[OAuth AuthFlow] Authorization and state codes code must be set prior to calling link.");
		if (this.meta.authorizationCode === "undefined") throw new R("User denied confirmation during OAuth flow");
		let e = F.get(S);
		if (!e) throw new R("Authentication error.");
		try {
			let t = await this.api.post(yt, {
				authorization_code: this.meta.authorizationCode,
				state_code: this.meta.stateCode,
				code_verifier: e
			});
			return F.del(S), t;
		} catch (e) {
			throw B(e);
		}
	}
	async getAuthorizationUrl() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.provider) throw new R("Provider must be set when initializing OAuth authentication.");
		let e = Un();
		F.put(S, e);
		let t = Wn();
		F.put(ce, t);
		let n = await Gn(e);
		this.meta.withPrivyUi || F.put("privy:headless_oauth", !0), this.meta.disableSignup ? F.put(x, !0) : F.del(x);
		let r = Nn(this.meta.withPrivyUi), i = window.location.href, a = function() {
			let e = zn();
			if (e) return `https://${e}.chromiumapp.org`;
		}();
		a && (i = a);
		try {
			return await this.api.post(_t, {
				provider: this.meta.provider,
				redirect_to: this.meta.customOAuthRedirectUrl || i,
				token: this.meta.captchaToken,
				code_challenge: n,
				state_code: t
			}, { headers: { ...r } });
		} catch (e) {
			throw B(e);
		}
	}
	constructor(e) {
		this.meta = e;
	}
}, Q = class {
	execute(e) {
		return this.promise === null && (this.promise = (async () => {
			try {
				return await this.fn(e);
			} finally {
				this.promise = null;
			}
		})()), this.promise;
	}
	constructor(e) {
		this.promise = null, this.fn = e;
	}
}, qn = ({ address: e, chainId: t, nonce: n }) => `${window.location.host} wants you to sign in with your Ethereum account:\n${e}\n\nBy signing, you are proving you own this wallet and logging in. This does not initiate a transaction or cost any fees.\n\nURI: ${window.location.origin}\nVersion: 1\nChain ID: ${t}\nNonce: ${n}\nIssued At: ${(/* @__PURE__ */ new Date()).toISOString()}\nResources:\n- https://privy.io`, Jn = class {
	get meta() {
		return {
			connectorType: this.wallet?.connectorType,
			walletClientType: this.wallet?.walletClientType,
			chainId: this.wallet?.chainId,
			address: this.wallet?.address,
			disableSignup: this._meta.disableSignup
		};
	}
	async authenticate() {
		if (!this.client) throw new R("SiweFlow has no client instance");
		try {
			if (this.preparedMessage && this.signature) return await this.client.authenticateWithSiweInternal({
				message: this.preparedMessage,
				signature: this.signature,
				chainId: this.wallet?.chainId,
				walletClientType: this.walletClientType ?? this.wallet?.walletClientType,
				connectorType: this.connectorType ?? this.wallet?.connectorType,
				mode: this._meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
			if (!this.wallet) throw new R("SiweFlow has no wallet instance");
			let { message: e, signature: t } = await this.sign();
			return await this.client.authenticateWithSiweInternal({
				message: e,
				signature: t,
				chainId: this.wallet.chainId,
				walletClientType: this.wallet.walletClientType,
				connectorType: this.wallet.connectorType,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw B(e);
		}
	}
	async link() {
		if (!this.client) throw new R("SiweFlow has no client instance");
		try {
			if (!this.wallet) throw new R("SiweFlow has no wallet instance");
			let { message: e, signature: t } = await this.sign();
			return await this.client.linkWithSiweInternal({
				message: e,
				signature: t,
				chainId: this.wallet.chainId,
				walletClientType: this.wallet.walletClientType,
				connectorType: this.wallet.connectorType
			});
		} catch (e) {
			throw B(e);
		}
	}
	async sign() {
		if (!this.client) throw new R("SiweFlow has no client instance");
		if (await this.buildMessage(), !this.preparedMessage) throw new R("Could not prepare SIWE message");
		if (!this.wallet) throw new R("SiweFlow has no wallet instance");
		let e = await this.wallet.sign(this.preparedMessage);
		return {
			message: this.preparedMessage,
			signature: e
		};
	}
	async _getNonceOnce() {
		if (!this.client) throw new R("SiweFlow has no client instance");
		if (!this.wallet) throw new R("UI SiweFlow has no wallet instance");
		return await this.client.generateSiweNonce({
			address: this.wallet.address,
			captchaToken: this.captchaToken
		});
	}
	async buildMessage() {
		if (!this.client) throw new R("SiweFlow has no client instance");
		if (!this.wallet) throw new R("SiweFlow has no wallet instance");
		let e = this.wallet.address, t = this.wallet.chainId.replace("eip155:", "");
		return this.nonce ||= await this.getNonceOnce.execute(), this.preparedMessage = qn({
			address: e,
			chainId: t,
			nonce: this.nonce
		}), this.preparedMessage;
	}
	constructor(e, t, n, r = !1, i) {
		this._meta = { disableSignup: !1 }, this.getNonceOnce = new Q(this._getNonceOnce.bind(this)), this.wallet = t, this.captchaToken = n, this.client = e, this._meta.disableSignup = r, this.preparedMessage = i?.message, this.signature = i?.signature, this.walletClientType = i?.walletClientType, this.connectorType = i?.connectorType;
	}
}, Yn = class {
	async authenticate() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.phoneNumber || !this.meta.smsCode) throw new R("phone number and sms code must be set prior to calling authenticate.");
		try {
			return await this.api.post(mt, {
				phoneNumber: this.meta.phoneNumber,
				code: this.meta.smsCode,
				mode: this.meta.disableSignup ? "no-signup" : "login-or-sign-up"
			});
		} catch (e) {
			throw B(e);
		}
	}
	async link() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.phoneNumber || !this.meta.smsCode) throw new R("phone number and sms code must be set prior to calling authenticate.");
		try {
			return await this.api.post(ft, {
				phoneNumber: this.meta.phoneNumber,
				code: this.meta.smsCode
			});
		} catch (e) {
			throw B(e);
		}
	}
	async sendSmsCode({ phoneNumber: e, captchaToken: t, withPrivyUi: n }) {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (e && (this.meta.phoneNumber = e), t && (this.meta.captchaToken = t), !this.meta.phoneNumber) throw new R("phone nNumber must be set when initialzing authentication.");
		let r = Nn(n);
		try {
			return await this.api.post(dt, {
				phoneNumber: this.meta.phoneNumber,
				token: this.meta.captchaToken
			}, { headers: { ...r } });
		} catch (e) {
			throw B(e);
		}
	}
	constructor({ phoneNumber: e, captchaToken: t, disableSignup: n }) {
		this.meta = {
			phoneNumber: e,
			captchaToken: t,
			disableSignup: n ?? !1
		};
	}
}, Xn = class extends Yn {
	async link() {
		if (!this.api) throw new R("Auth flow has no API instance");
		if (!this.meta.phoneNumber || !this.meta.smsCode || !this.meta.oldPhoneNumber) throw new R("Phone number, sms code, and an old phone number must be set prior to calling update.");
		try {
			return await this.api.post(ht, {
				old_phone_number: this.meta.oldPhoneNumber,
				new_phone_number: this.meta.phoneNumber,
				code: this.meta.smsCode
			});
		} catch (e) {
			throw B(e);
		}
	}
	constructor(e, t, n) {
		super({
			phoneNumber: t,
			captchaToken: n
		}), this.meta = {
			phoneNumber: t,
			captchaToken: n,
			oldPhoneNumber: e,
			disableSignup: !1
		};
	}
}, Zn, $ = ((Zn = {}).PRIVY = "privy_access_token", Zn.CUSTOMER = "customer_access_token", Zn), Qn = class {
	get token() {
		return this.privyAccessToken || this.customerAccessToken;
	}
	getToken(e) {
		return e === "privy_access_token" ? this.privyAccessToken : this.customerAccessToken;
	}
	get customerAccessToken() {
		return this._getToken(E);
	}
	get privyAccessToken() {
		return this._getToken(P);
	}
	_getToken(e) {
		try {
			let t = F.get(e);
			return typeof t == "string" ? G.throwIfNotWellFormedJwt(t) : null;
		} catch (e) {
			return console.error(e), this.destroyLocalState(), null;
		}
	}
	get refreshToken() {
		try {
			let e = F.get(ge);
			return typeof e == "string" ? e : null;
		} catch (e) {
			return console.error(e), this.destroyLocalState(), null;
		}
	}
	getProviderAccessToken(e) {
		try {
			let t = F.get(C(e));
			if (typeof t != "string") return null;
			{
				let n = new G(t);
				return n.isExpired() ? (F.del(C(e)), null) : n.value;
			}
		} catch (e) {
			return console.error(e), null;
		}
	}
	get mightHaveServerCookies() {
		try {
			let e = f.get(j);
			return e !== void 0 && e.length > 0;
		} catch (e) {
			console.error(e);
		}
		return !1;
	}
	hasRefreshCredentials(e = "privy_access_token") {
		let t = typeof this.getToken(e) == "string", n = typeof this.refreshToken == "string" && this.refreshToken !== "deprecated";
		return this.mightHaveServerCookies || t && n;
	}
	hasActiveAccessToken(e) {
		let t = G.parse(this.getToken(e));
		return t !== null && !t.isExpired(30);
	}
	authenticate(e) {
		return this.authenticateOnce.execute(e);
	}
	link(e) {
		return this.linkOnce.execute(e);
	}
	refresh() {
		return this.refreshOnce.execute();
	}
	destroy() {
		return this.destroyOnce.execute();
	}
	storeProviderAccessToken(e, t) {
		typeof t == "string" ? F.put(C(e), t) : F.del(C(e));
	}
	updateIdentityToken(e) {
		typeof e == "string" ? this.storeIdentityToken(e) : this.clearIdentityToken();
	}
	async _authenticate(e) {
		try {
			let t = await e.authenticate(), { user: n, is_new_user: r, oauth_tokens: i } = t;
			this.handleTokenResponse(t);
			let a = i ? {
				provider: i.provider,
				accessToken: i.access_token,
				accessTokenExpiresInSeconds: i.access_token_expires_in_seconds,
				refreshToken: i.refresh_token,
				refreshTokenExpiresInSeconds: i.refresh_token_expires_in_seconds,
				scopes: i.scopes
			} : void 0;
			return this._trackAuthenticateEvents(e, r), {
				user: D(n),
				isNewUser: r,
				oAuthTokens: a
			};
		} catch (e) {
			throw console.warn("Error authenticating session"), z(e);
		}
	}
	_trackAuthenticateEvents(e, t) {
		let n = function(e) {
			return e instanceof Pn ? "email" : e instanceof Yn ? "sms" : e instanceof Jn ? "siwe" : e instanceof Ln ? "guest" : e instanceof Mn ? "custom_auth" : e instanceof Kn ? e.meta.provider : null;
		}(e);
		n && this.client && this.client.createAnalyticsEvent({
			eventName: "sdk_authenticate",
			payload: {
				method: n,
				isNewUser: t
			}
		}), n === "siwe" && this.client && this.client.createAnalyticsEvent({
			eventName: "sdk_authenticate_siwe",
			payload: {
				connectorType: e.meta.connectorType,
				walletClientType: e.meta.walletClientType
			}
		});
	}
	async _link(e) {
		try {
			let t = await e.link(), n = t.oauth_tokens, r = n ? {
				provider: n.provider,
				accessToken: n.access_token,
				accessTokenExpiresInSeconds: n.access_token_expires_in_seconds,
				refreshToken: n.refresh_token,
				refreshTokenExpiresInSeconds: n.refresh_token_expires_in_seconds,
				scopes: n.scopes
			} : void 0;
			return {
				user: D(t),
				oAuthTokens: r
			};
		} catch (e) {
			throw console.warn("Error linking account"), z(e);
		}
	}
	async _refresh() {
		if (!this.api) throw new R("Session has no API instance");
		if (!this.client) throw new R("Session has no PrivyClient instance");
		await this.client.getAccessToken({ disableAutoRefresh: !0 });
		let e = this.token, t = this.refreshToken;
		if (this.client.useServerCookies && !this.mightHaveServerCookies && this.token && window.location.origin === this.client.apiUrl) return this.destroyLocalState(), null;
		try {
			let n;
			if (!(e && t || this.mightHaveServerCookies)) return null;
			{
				let r = {};
				e && (r.authorization = `Bearer ${e}`), n = await this.api.post(Ve, t ? { refresh_token: t } : {}, { headers: r });
			}
			return this.handleTokenResponse(n), D(n.user);
		} catch (e) {
			if (e instanceof Ne && e.privyErrorCode === V.MISSING_OR_INVALID_TOKEN) return console.warn("Unable to refresh tokens - token is missing or no longer valid"), this.destroyLocalState(), null;
			throw z(e);
		}
	}
	handleTokenResponse(e) {
		e.session_update_action && e.session_update_action !== "set" ? e.session_update_action === "clear" ? this.destroyLocalState() : e.session_update_action === "ignore" && (e.token && (this.storeCustomerAccessToken(e.token), this.storePrivyAccessToken(e.privy_access_token)), e.identity_token && this.storeIdentityToken(e.identity_token)) : this._storeAllTokens(e);
	}
	_storeAllTokens(e) {
		this.storeRefreshToken(e.refresh_token), this.storeCustomerAccessToken(e.token), this.storePrivyAccessToken(e.privy_access_token), e.identity_token && this.storeIdentityToken(e.identity_token);
	}
	async _destroy() {
		try {
			await this.api?.post(He, { refresh_token: this.refreshToken });
		} catch {
			console.warn("Error destroying session");
		}
		this.destroyLocalState();
	}
	destroyLocalState() {
		this.storeRefreshToken(null), this.storeCustomerAccessToken(null), this.storePrivyAccessToken(null), this.clearIdentityToken();
	}
	storeCustomerAccessToken(e) {
		if (typeof e == "string") {
			let t = F.get(E);
			F.put(E, e);
			let n = G.parse(e)?.expiration;
			this.writeCookie(v, e, { expires: n ? /* @__PURE__ */ new Date(1e3 * n) : void 0 }), t !== e && this.client?.onStoreCustomerAccessToken?.(e);
		} else F.del(E), f.remove(v), this.client?.onDeleteCustomerAccessToken?.();
	}
	storeRefreshToken(e) {
		typeof e == "string" ? (F.put(ge, e), this.writeCookie(j, "t", { expires: 30 })) : (F.del(ge), f.remove(k), f.remove(j));
	}
	storePrivyAccessToken(e) {
		typeof e == "string" ? F.put(P, e) : F.del(P);
	}
	storeIdentityToken(e) {
		if (En.setState({ identityToken: e }), this.client?.useServerCookies) return;
		F.put(ae, e);
		let t = G.parse(e)?.expiration;
		this.writeCookie(b, e, { expires: t ? /* @__PURE__ */ new Date(1e3 * t) : void 0 });
	}
	writeCookie(e, t, n) {
		u({
			useServerCookies: this.client?.useServerCookies,
			cookieWriteBehavior: this.client?.cookieWriteBehavior
		}) && f.set(e, t, {
			sameSite: "Strict",
			secure: !(Be.isSafari && window.location.origin.startsWith("http://localhost")),
			...n
		});
	}
	clearIdentityToken() {
		F.del(ae), En.setState({ identityToken: null }), f.remove(b);
	}
	constructor() {
		this.authenticateOnce = new Q((async (e) => this._authenticate(e))), this.linkOnce = new Q((async (e) => this._link(e))), this.refreshOnce = new Q(this._refresh.bind(this)), this.destroyOnce = new Q(this._destroy.bind(this));
	}
}, $n, er, tr = 0, nr = "__private_" + tr++ + "__getOrGenerateClientAnalyticsId", rr = class {
	getAppId() {
		return this.appId;
	}
	initializeConnectorManager({ walletConnectCloudProjectId: e, rpcConfig: t, chains: n, defaultChain: r, store: i, walletList: a, shouldEnforceDefaultChainOnConnect: o, externalWalletConfig: s, appName: c, walletChainType: l, setBaseAccountSdk: u, connectorsDebugLogs: d }) {
		this.connectors ||= new Tn(this.appId, e, t, n, r, i, a, o, s, c, u, l, d);
	}
	generateApi() {
		let e = new kn({
			appId: this.appId,
			appClientId: this.appClientId,
			client: this,
			defaults: {
				baseURL: this.apiUrl,
				timeout: this.timeout
			}
		});
		return this.session.api = e, e;
	}
	updateApiUrl(e) {
		this.apiUrl = e || this.fallbackApiUrl, this.api = this.generateApi(), e && (this.useServerCookies = !0);
	}
	authenticate() {
		if (!this.authFlow) throw new R("No auth flow in progress.");
		return this.session.authenticate(this.authFlow);
	}
	async link() {
		if (!this.authFlow) throw new R("No auth flow in progress.");
		let { oAuthTokens: e } = await this.session.link(this.authFlow);
		return {
			user: await this.getAuthenticatedUser(),
			oAuthTokens: e
		};
	}
	storeProviderAccessToken(e, t) {
		this.session.storeProviderAccessToken(e, t);
	}
	getProviderAccessToken(e) {
		return this.session.getProviderAccessToken(e);
	}
	async logout() {
		await this.session.destroy(), this.authFlow = void 0;
	}
	clearProviderAcccessTokens(e) {
		e.linkedAccounts.filter(((e) => e.type === "cross_app")).forEach(((e) => {
			this.storeProviderAccessToken(e.providerApp.id, null);
		}));
	}
	startAuthFlow(e) {
		return e.api = this.api, this.authFlow = e, this.authFlow;
	}
	async initMfaSmsVerification() {
		try {
			await this.api.post(Ft, { action: "verify" });
		} catch (e) {
			throw B(e);
		}
	}
	async initMfaPasskeyVerification() {
		try {
			return An((await this.api.post(It, {})).options);
		} catch (e) {
			throw B(e);
		}
	}
	async getCrossAppProviderDetails(e) {
		try {
			return this._cachedProviderAppDetails[e] || (this._cachedProviderAppDetails[e] = await this.api.get(`/api/v1/apps/${e}/cross-app/details`)), this._cachedProviderAppDetails[e];
		} catch (e) {
			console.error("Error fetching cross app provider details", e);
		}
	}
	async acceptTerms() {
		try {
			let e = await this.api.post(Lt, {});
			return D(e);
		} catch (e) {
			throw z(e);
		}
	}
	async unlinkEmail(e) {
		try {
			let t = await this.api.post(ct, { address: e });
			return await this.getAuthenticatedUser() ?? D(t);
		} catch (e) {
			throw z(e);
		}
	}
	async unlinkPhone(e) {
		try {
			let t = await this.api.post(pt, { phoneNumber: e });
			return await this.getAuthenticatedUser() ?? D(t);
		} catch (e) {
			throw z(e);
		}
	}
	async unlinkEthereumWallet(e) {
		try {
			let t = await this.api.post(qe, { address: e });
			return await this.getAuthenticatedUser() ?? D(t);
		} catch (e) {
			throw z(e);
		}
	}
	async unlinkSolanaWallet(e) {
		try {
			let t = await this.api.post(Ze, { address: e });
			return await this.getAuthenticatedUser() ?? D(t);
		} catch (e) {
			throw z(e);
		}
	}
	async unlinkOAuth(e, t) {
		try {
			let n = await this.api.post(bt, {
				provider: e,
				subject: t
			});
			return await this.getAuthenticatedUser() ?? D(n);
		} catch (e) {
			throw z(e);
		}
	}
	async unlinkFarcaster(e) {
		try {
			let t = await this.api.post(rt, { fid: e });
			return await this.getAuthenticatedUser() ?? D(t);
		} catch (e) {
			throw z(e);
		}
	}
	async unlinkTelegram(e) {
		try {
			let t = await this.api.post(Nt, { telegram_user_id: e });
			return await this.getAuthenticatedUser() ?? D(t);
		} catch (e) {
			throw z(e);
		}
	}
	async revokeDelegatedWallet() {
		try {
			await this.api.post(Gt, {});
		} catch (e) {
			throw z(e);
		}
	}
	async createAnalyticsEvent({ eventName: e, payload: t, timestamp: n, options: r }) {
		if (typeof window < "u") try {
			if (!this.clientAnalyticsId) return void console.warn("No client analytics id set, refusing to send analytics event");
			await this.api.post(Rt, {
				event_name: e,
				client_id: this.clientAnalyticsId,
				payload: {
					...t || {},
					clientTimestamp: n ? n.toISOString() : (/* @__PURE__ */ new Date()).toISOString()
				}
			}, {
				retry: -1,
				keepalive: r?.keepAlive ?? !1
			});
		} catch {}
	}
	async signMoonpayOnRampUrl(e) {
		try {
			return this.api.post(Ht, e);
		} catch (e) {
			throw z(e);
		}
	}
	async initCoinbaseOnRamp(e) {
		try {
			return this.api.post(Ut, e);
		} catch (e) {
			throw z(e);
		}
	}
	async getCoinbaseOnRampStatus({ partnerUserId: e }) {
		try {
			return this.api.get(`${Wt}?partnerUserId=${e}`);
		} catch (e) {
			throw z(e);
		}
	}
	async getAuthenticatedUser() {
		return this.session.hasRefreshCredentials() ? this.session.refresh() : null;
	}
	async getAccessToken(e) {
		if (!e?.disableAutoRefresh && this.useServerCookies && this.session.mightHaveServerCookies && !this.session.getToken($.PRIVY) && !this.session.getToken($.CUSTOMER)) {
			await this.session.refresh();
			let e = { disableAutoRefresh: !0 };
			return await this.getPrivyAccessToken(e) || await this.getCustomerAccessToken(e);
		}
		return await this.getPrivyAccessToken(e) || await this.getCustomerAccessToken(e);
	}
	async getCustomerAccessToken(e) {
		return await this._getToken($.CUSTOMER, e);
	}
	async getPrivyAccessToken(e) {
		return await this._getToken($.PRIVY, e);
	}
	async _getToken(e, t) {
		if (this.session.getToken(e)) {
			if (this.session.hasActiveAccessToken(e)) return this.session.hasRefreshCredentials(e) ? Zt.parse(this.session.getToken(e))?.appId === this.appId ? this.session.getToken(e) : (await this.logout(), null) : (this.session.destroyLocalState(), null);
			{
				if (t?.disableAutoRefresh || !this.session.hasRefreshCredentials(e)) return null;
				let n = W(jn);
				if (n) {
					let t = async () => (await this.session.refresh(), this.session.getToken(e));
					return await n.withRefreshLock({
						onLeader: t,
						onFollowerReleased: async () => this.session.hasActiveAccessToken(e) ? this.session.getToken(e) : t()
					});
				}
				return await this.session.refresh(), this.session.getToken(e);
			}
		}
		{
			let n = e === $.PRIVY ? $.CUSTOMER : $.PRIVY;
			return !t?.disableAutoRefresh && this.useServerCookies && this.session.mightHaveServerCookies && !this.session.getToken(n) ? (await this.session.refresh(), this.session.getToken(e)) : null;
		}
	}
	async getUsdTokenPrice(e) {
		try {
			return (await this.api.get(`/api/v1/token_price?chainId=${e.id}&tokenSymbol=${e.nativeCurrency.symbol}`)).usd;
		} catch {
			console.error(`Unable to fetch token price for chain with id ${e.id}`);
			return;
		}
	}
	async getUsdPriceForSol() {
		try {
			return (await this.api.get("/api/v1/token_price?chainId=0&tokenSymbol=SOL")).usd;
		} catch {
			console.error("Unable to fetch token price for SOL");
			return;
		}
	}
	async getSplTokenMetadata({ mintAddress: e, cluster: t }) {
		try {
			return await this.api.get(`/api/v1/spl_token_info?mint_address=${e}&cluster=${t}`);
		} catch {
			console.error(`Unable to fetch token metadata for ${t}:${e}`);
			return;
		}
	}
	async requestFarcasterSignerStatus(e) {
		try {
			return await this.api.post("/api/v1/farcaster/signer/status", { ed25519_public_key: e });
		} catch (e) {
			throw console.error("Unable to fetch Farcaster signer status"), e;
		}
	}
	async generateSiweNonce({ address: e, captchaToken: t }) {
		try {
			return (await this.api.post(Ue, {
				address: e,
				token: t
			})).nonce;
		} catch (e) {
			throw z(e);
		}
	}
	async authenticateWithSiweInternal({ message: e, signature: t, chainId: n, walletClientType: r, connectorType: i, mode: a }) {
		return await this.api.post(We, {
			message: e,
			signature: t,
			chainId: n,
			walletClientType: r,
			connectorType: i,
			mode: a
		});
	}
	async linkWithSiweInternal({ message: e, signature: t, chainId: n, walletClientType: r, connectorType: i }) {
		return await this.api.post(Ge, {
			message: e,
			signature: t,
			chainId: n,
			walletClientType: r,
			connectorType: i
		});
	}
	async linkSmartWallet({ message: e, signature: t, smartWalletType: n, smartWalletVersion: r }) {
		try {
			let i = await this.api.post(Ke, {
				message: e,
				signature: t,
				smart_wallet_type: n,
				smart_wallet_version: r
			});
			return D(i);
		} catch (e) {
			throw z(e);
		}
	}
	async linkWithSiwe({ message: e, signature: t, chainId: n, walletClientType: r, connectorType: i }) {
		try {
			let a = await this.linkWithSiweInternal({
				message: e,
				signature: t,
				chainId: n,
				walletClientType: r,
				connectorType: i
			});
			return D(a);
		} catch (e) {
			throw z(e);
		}
	}
	async generateSiwsNonce({ address: e, captchaToken: t }) {
		try {
			return (await this.api.post(Je, {
				address: e,
				token: t
			})).nonce;
		} catch (e) {
			throw z(e);
		}
	}
	async authenticateWithSiwsInternal({ message: e, signature: t, walletClientType: n, connectorType: r, mode: i, messageType: a = "plain" }) {
		return await this.api.post(Ye, {
			message: e,
			signature: t,
			walletClientType: n,
			connectorType: r,
			mode: i,
			message_type: a
		});
	}
	async authenticateWithSiws({ message: e, signature: t, walletClientType: n, connectorType: r, mode: i, messageType: a = "plain" }) {
		let o = await this.authenticateWithSiwsInternal({
			message: e,
			signature: t,
			walletClientType: n,
			connectorType: r,
			mode: i,
			messageType: a
		});
		this.session.handleTokenResponse(o);
		let s = D(o.user);
		if (!s) throw Error("Authentication failed - no user returned");
		return {
			user: s,
			isNewUser: o.is_new_user || !1
		};
	}
	async sendAccountTransferRequest({ nonce: e, account: t, accountType: n, externalWalletMetadata: r, telegramAuthResult: i, telegramWebAppData: a, farcasterEmbeddedAddress: o, oAuthUserInfo: s }) {
		try {
			let c, l;
			switch (n) {
				case "email":
					c = ut, l = {
						nonce: e,
						email: t
					};
					break;
				case "sms":
					c = gt, l = {
						nonce: e,
						phoneNumber: t
					};
					break;
				case "siwe":
					if (c = "/api/v1/siwe/transfer", !r) throw Error("Wallet parameters must be defined");
					l = {
						nonce: e,
						address: t,
						...r
					};
					break;
				case "farcaster":
					c = it, l = {
						nonce: e,
						farcaster_id: t,
						farcaster_embedded_address: o
					};
					break;
				case "telegram":
					c = Pt, l = {
						nonce: e,
						telegram_auth_result: i,
						telegram_web_app_data: a
					};
					break;
				case "siws":
					c = Qe, l = {
						nonce: e,
						address: t,
						...r
					};
					break;
				case "custom":
				case "guest":
				case "passkey": throw Error("Invalid transfer account type");
				default: c = xt, l = {
					nonce: e,
					userInfo: s
				};
			}
			let u = await this.api.post(c, l);
			return await this.getAuthenticatedUser() ?? D(u);
		} catch (e) {
			throw z(e);
		}
	}
	async linkWithSiwsInternal({ message: e, signature: t, walletClientType: n, connectorType: r, messageType: i = "plain" }) {
		return await this.api.post(Xe, {
			message: e,
			signature: t,
			walletClientType: n,
			connectorType: r,
			message_type: i
		});
	}
	async linkWithSiws({ message: e, signature: t, walletClientType: n, connectorType: r, messageType: i = "plain" }) {
		try {
			let a = await this.linkWithSiwsInternal({
				message: e,
				signature: t,
				walletClientType: n,
				connectorType: r,
				messageType: i
			});
			return D(a);
		} catch (e) {
			throw z(e);
		}
	}
	async updateUserAndIdToken() {
		try {
			let e = await this.api.get(Kt);
			return this.session.updateIdentityToken(e.identity_token), D(e.user);
		} catch (e) {
			throw z(e);
		}
	}
	async scanTransaction(e) {
		try {
			return await this.api.post(qt, e);
		} catch (e) {
			throw z(e);
		}
	}
	constructor({ apiUrl: e = de, appId: t, appClientId: n, timeout: r = ue, cookieWriteBehavior: i }) {
		Object.defineProperty(this, nr, { value: ir }), this._cachedProviderAppDetails = {}, this.apiUrl = e, this.fallbackApiUrl = this.apiUrl, this.useServerCookies = e !== "https://auth.privy.io" && e.startsWith("https://privy."), this.cookieWriteBehavior = i, this.timeout = r, this.appId = t, this.appClientId = n, this.clientAnalyticsId = function(e, t) {
			if (!Object.prototype.hasOwnProperty.call(e, t)) throw TypeError("attempted to use private field on non-instance");
			return e;
		}(this, nr)[nr](), $n ||= new Qn(), this.session = $n, this.api = this.generateApi(), this.session.client = this;
	}
};
function ir() {
	if (typeof window > "u") return null;
	try {
		let e = F.get(pe);
		if (typeof e == "string" && e.length > 0) return e;
	} catch {}
	let e = crypto.randomUUID();
	try {
		return F.put(pe, e), e;
	} catch {
		return e;
	}
}
function ar() {
	if (!er) throw new R("No global PrivyClient instance found. Please ensure you have initialized the PrivyProvider.");
	return er;
}
function or(e) {
	er ||= new rr({
		appId: e.appId,
		appClientId: e.clientId,
		apiUrl: e.apiUrl,
		cookieWriteBehavior: e.config?.sessions?.cookieWriteBehavior
	});
}
async function sr() {
	let e = ar();
	return e ? e.getAccessToken() : Promise.resolve(F.get("privy:pat") || F.get("privy:token") || null);
}
var cr = () => {
	let { ethereumEmbedded: e, ethereumExternal: t } = Le.getState();
	return [...e, ...t];
}, lr = () => {
	let e = Ie();
	return (0, H.useCallback)(((...t) => e((() => ne(...t)))), [e]);
};
async function ur(e, t, n, r) {
	let i = m(e), { chain: a, authorizationList: o, ...c } = await (async () => r ? await r() : await t.prepareTransactionRequest({
		...i,
		account: {
			address: n,
			type: "json-rpc"
		}
	}))();
	return {
		...c,
		type: s[c.type],
		authorizationList: e.authorizationList
	};
}
var dr = () => {
	let e = N(), { user: t, authenticated: n } = y(), { appId: a, client: o, privy: s, walletProxy: l, recoverEmbeddedWallet: u, isHeadlessSigning: f, openModal: ee } = fe(), { setModalData: te } = oe(), m = (0, H.useContext)(g), h = lr();
	return (0, H.useCallback)((({ transaction: g, sponsor: _, uiOptions: ne, fundWalletConfig: re, address: v, signOnly: y }) => new Promise((async (b, x) => {
		let { requesterAppId: S } = ne || {}, C = y ? "signTransaction" : "sendTransaction", w = v ? he(t, v) : le(t);
		if (!w && v) {
			let e = se(cr(), v);
			if (e) {
				if (_) return x(new R("Cannot sponsor transactions for externally connected wallet.")), void p(m, C, "onError", V.TRANSACTION_FAILURE);
				try {
					let t = await e.getEthereumProvider(), n = g.data, r = W(d);
					r && (n = r.appendDataSuffix({ data: n }));
					let a = {
						...g,
						from: v,
						chainId: g.chainId || Number(e.chainId.replace("eip155:", "")),
						value: g.value === void 0 ? void 0 : i(g.value),
						data: n
					}, o = await t.request({
						method: C === "sendTransaction" ? "eth_sendTransaction" : "eth_signTransaction",
						params: [a]
					});
					p(m, C, "onSuccess", { hash: o }), b({ hash: o });
					return;
				} catch (e) {
					p(m, C, "onError", V.TRANSACTION_FAILURE), x(e ?? new q("Unable to " + C + e));
					return;
				}
			}
		}
		if (!w) return p(m, C, "onError", V.EMBEDDED_WALLET_NOT_FOUND), void x(new R("No embedded or connected wallet found for address."));
		if (!n || !t) return p(m, C, "onError", V.MUST_BE_AUTHENTICATED), void x(Error("User must be authenticated before signing with a Privy wallet"));
		let T = w.address, E = w.walletIndex ?? 0, { entropyId: D, entropyIdVerifier: O } = Re(t, w), ae = se(cr(), T);
		if (!ae) return p(m, C, "onError", V.EMBEDDED_WALLET_NOT_FOUND), void x(Error("Must have a Privy wallet before signing"));
		let oe = await (await ae.getEthereumProvider()).request({ method: "eth_chainId" }), k = g.chainId ? Number(g.chainId) : ye(oe);
		if (!e.chains.map(((e) => e.id)).includes(k)) return void x(new L(`Chain ID ${k} is not supported. It must be added to the config.supportedChains property of the PrivyProvider.`, V.UNSUPPORTED_CHAIN_ID));
		let A = W(d), j = g.data;
		A && !_ && (j = A.appendDataSuffix({ data: j }));
		let M = {
			...g,
			from: g.from ?? T,
			chainId: k,
			data: j
		}, N = await sr();
		if (!N || !l) return p(m, C, "onError", V.EMBEDDED_WALLET_NOT_FOUND), void x(Error("Must have valid access token and Privy wallet to send transaction"));
		let ce = await ze(M.chainId, e.chains, e.rpcConfig, { appId: a }), P = ie(w), ue = async ({ transactionRequest: e }) => {
			try {
				let t;
				if (!await u({ address: T })) throw p(m, C, "onError", V.UNKNOWN_CONNECT_WALLET_ERROR), x(Error("Unable to connect to wallet")), Error("Unable to connect to wallet");
				if (_) {
					let t = await (async ({ transactionRequest: e }) => {
						if (!P) throw new R("Sponsoring is only supported for wallets on the TEE stack");
						if (y) throw new R("Cannot sponsor a sign transaction request");
						let t = (e) => e == null ? void 0 : i(e), n = await h(s, (async ({ message: e }) => await l.signWithUserSigner({
							accessToken: N,
							requesterAppId: S,
							message: e
						})), {
							chain_type: "ethereum",
							method: "eth_sendTransaction",
							caip2: Ce(i(e.chainId)),
							sponsor: !0,
							...A ? { experimental_data_suffix: A.suffix } : {},
							params: { transaction: {
								from: e.from,
								to: e.to,
								chain_id: t(e.chainId),
								data: r(e.data) ? e.data ? e.data : i(Uint8Array.from(e.data)) : void 0,
								value: t(e.value)
							} },
							wallet_id: w.id
						});
						if (n.data && "hash" in n.data) return n.data.hash;
						throw new q("Unable to sign transaction");
					})({ transactionRequest: e });
					return p(m, "sendTransaction", "onSuccess", { hash: t }), t;
				}
				if (P) {
					let n = await h(s, (async ({ message: e }) => await l.signWithUserSigner({
						accessToken: N,
						requesterAppId: S,
						message: e
					})), {
						chain_type: "ethereum",
						method: "eth_signTransaction",
						params: { transaction: c(e) },
						wallet_id: w.id
					});
					if (!n.data || !("signed_transaction" in n.data)) throw new q("Unable to sign transaction");
					t = n.data.signed_transaction;
				} else t = await async function({ accessToken: e, entropyId: t, entropyIdVerifier: n, transactingWalletIndex: r, walletProxy: i, transactionRequest: a, requesterAppId: o }) {
					return (await i.rpc({
						entropyId: t,
						entropyIdVerifier: n,
						hdWalletIndex: r ?? 0,
						chainType: "ethereum",
						accessToken: e,
						requesterAppId: o,
						request: {
							method: "eth_signTransaction",
							params: [a]
						}
					})).response.data;
				}({
					accessToken: N,
					entropyId: D,
					entropyIdVerifier: O,
					transactingWalletIndex: E,
					walletProxy: l,
					transactionRequest: e,
					requesterAppId: S
				});
				if (y) return p(m, "signTransaction", "onSuccess", { signature: t }), t;
				{
					let e = await ce.sendRawTransaction({ serializedTransaction: t });
					return p(m, "sendTransaction", "onSuccess", { hash: e }), e;
				}
			} catch (e) {
				throw p(m, C, "onError", V.TRANSACTION_FAILURE), e;
			}
		};
		if (f({ showWalletUIs: ne?.showWalletUIs })) try {
			let e = await ue({ transactionRequest: y || _ ? M : await ur(M, ce, M.from) });
			y ? p(m, "signTransaction", "onSuccess", { signature: e }) : p(m, "sendTransaction", "onSuccess", { hash: e }), b({ hash: e });
		} catch (e) {
			p(m, C, "onError", V.TRANSACTION_FAILURE), x(e);
		}
		else {
			let t = {
				connectingWalletAddress: T,
				recoveryMethod: w.recoveryMethod,
				entropyId: D,
				entropyIdVerifier: O,
				onCompleteNavigateTo: "SendTransactionScreen",
				isUnifiedWallet: P,
				onFailure: (e) => {
					p(m, C, "onError", V.UNKNOWN_CONNECT_WALLET_ERROR), x(e);
				}
			}, n = (de = e).fundingConfig && Te(de.fundingConfig.options).length >= 1 ? ve({
				address: T,
				appConfig: e,
				fundWalletConfig: re,
				methodScreen: "FundingMethodSelectionScreen",
				chainIdOverride: M.chainId,
				comingFromSendTransactionScreen: !0
			}) : void 0;
			te({
				connectWallet: t,
				sendTransaction: {
					transactionRequest: M,
					transactingWalletIndex: E,
					transactingWalletAddress: T,
					entropyId: D,
					entropyIdVerifier: O,
					signOnly: y,
					scanTransaction: async () => {
						let t = await ur(M, ce, M.from);
						return await o.scanTransaction({
							metadata: { domain: e.embeddedWallets.transactionScanning.domain },
							chain_id: t.chainId.toString(),
							request: {
								method: "eth_sendTransaction",
								params: [{
									from: t.from,
									to: t.to,
									value: t.value?.toString(),
									gas: t.gas?.toString(),
									gasPrice: t.gasPrice?.toString(),
									nonce: t.nonce?.toString(),
									data: t.data
								}]
							}
						});
					},
					getIsSponsored: async () => !!_,
					onConfirm: ({ transactionRequest: e }) => ue({ transactionRequest: e }),
					onSuccess: (e) => {
						y ? p(m, "signTransaction", "onSuccess", { signature: e.hash }) : p(m, "sendTransaction", "onSuccess", { hash: e.hash }), b(e);
					},
					onFailure: (e) => {
						p(m, C, "onError", V.TRANSACTION_FAILURE), x(e);
					},
					uiOptions: ne || {},
					fundWalletConfig: re,
					requesterAppId: S
				},
				funding: n
			}), ee("EmbeddedWalletConnectingScreen");
		}
		var de;
	}))), [
		e,
		t,
		n,
		a,
		o,
		s,
		l,
		u,
		f,
		ee,
		te,
		m,
		h
	]);
}, fr = () => {
	let e = dr();
	return (0, H.useCallback)((async (t, n) => await e({
		transaction: t,
		sponsor: n?.sponsor,
		uiOptions: n?.uiOptions,
		fundWalletConfig: n?.fundWalletConfig,
		address: n?.address,
		signOnly: !1
	})), [e]);
}, pr = () => {
	let e = dr();
	return (0, H.useCallback)((async (t, n) => ({ signature: (await e({
		transaction: t,
		uiOptions: n?.uiOptions,
		address: n?.address,
		signOnly: !0
	})).hash })), [e]);
};
export { At as $, Bn as A, W as B, en as C, ur as D, $t as E, xn as F, St as G, _t as H, yn as I, Tt as J, Ct as K, Fn as L, pr as M, on as N, ar as O, fr as P, kt as Q, Wn as R, Q as S, Kn as T, vt as U, Yt as V, yt as W, Dt as X, Et as Y, Ot as Z, sr as _, Un as a, $e as at, Hn as b, or as c, Xn as d, jt as et, nn as f, q as g, Yn as h, tn as i, tt as it, Mn as j, cr as k, lr as l, Qt as m, Nn as n, nt, cn as o, Gn as p, wt as q, Jn as r, et as rt, dn as s, X as t, Mt as tt, rn as u, qn as v, Y as w, Pn as x, K as y, Xt as z };
