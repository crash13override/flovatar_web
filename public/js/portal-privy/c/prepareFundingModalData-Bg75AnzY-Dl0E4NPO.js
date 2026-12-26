import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { At as r, Dt as i, Et as a, Mt as o, Ot as s, Tt as c, bt as l, dt as u, gt as d, it as f, jt as p, k as m, ut as h, vt as g, wt as _, y as ee, yt as te } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { c as v, i as ne } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { s as re } from "./get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
import { t as ie } from "./lib-CvC0QcIM.js";
// node_modules/@privy-io/react-auth/dist/esm/prepareFundingModalData-Bg75AnzY.mjs
var ae = /* @__PURE__ */ e(t(), 1), y = n(), b = /* @__PURE__ */ e(ie(), 1), x = f((() => ({
	listings: [],
	loading: !1
}))), S = x.setState, oe = (e) => x.getState().listings.find((({ slug: t }) => T(t) === T(e))), C = (e) => {
	let t;
	try {
		t = new URL(e).hostname;
	} catch {
		return;
	}
	return x.getState().listings.find((({ homepage: e }) => {
		let n;
		try {
			n = new URL(e).hostname;
		} catch {
			return !1;
		}
		return t.includes(n);
	}));
}, w = (e = !0) => {
	let t = m(), n = x(((e) => e.listings)), r = x(((e) => e.loading)), i = !!n.length;
	return (0, ae.useEffect)((() => {
		e && !i && (S({
			listings: [],
			loading: !0
		}), (async (e) => {
			let t = new URL("v3/wallets", "https://explorer-api.walletconnect.com");
			t.searchParams.append("projectId", e);
			let n = await fetch(t);
			return n.ok ? Object.values((await n.json()).listings).sort((({ slug: e }, { slug: t }) => e === "rainbow" && t === "metamask" ? 1 : e === "metamask" || e === "rainbow" ? -1 : 1)) : (console.debug(`Failed to fetch WalletConnect listings: ${await n.text().catch((() => "No response."))}`), []);
		})(t.walletConnectCloudProjectId).then(((e) => S({
			listings: e,
			loading: !1
		}))).catch(((e) => {
			console.error(e), S({
				listings: [],
				loading: !1
			});
		})));
	}), [
		e,
		i,
		t.walletConnectCloudProjectId
	]), {
		listings: n,
		loading: r
	};
}, se = (e) => {
	let { listings: t } = w();
	return t.find((({ slug: t }) => T(t) === T(e)));
};
function T(e) {
	return e === "cryptocom" ? "cryptocom-defi" : e === "binance" ? "binance-defi" : e.replace(/[-_]wallet$/, "");
}
function ce(e) {
	return [
		"wallet_connect",
		"backpack",
		"binance",
		"binanceus",
		"bitget_wallet",
		"bybit_wallet",
		"cryptocom",
		"haha_wallet",
		"jupiter",
		"metamask",
		"okx_wallet",
		"phantom",
		"rabby_wallet",
		"rainbow",
		"ronin_wallet",
		"safe",
		"solflare",
		"uniswap",
		"zerion",
		"kraken_wallet",
		"robinhood_wallet"
	].some(((t) => e?.includes(t)));
}
var E = (e) => e.isApexWallet ? "Apex Wallet" : e.isAvalanche ? "Core Wallet" : e.isBackpack ? "Backpack" : e.isBifrost ? "Bifrost Wallet" : e.isBitKeep ? "BitKeep" : e.isBitski ? "Bitski" : e.isBlockWallet ? "BlockWallet" : e.isBraveWallet ? "Brave Wallet" : e.isClover ? "Clover" : e.isCoin98 ? "Coin98 Wallet" : e.isCoinbaseWallet ? "Coinbase Wallet" : e.isDawn ? "Dawn Wallet" : e.isDefiant ? "Defiant" : e.isDesig ? "Desig Wallet" : e.isEnkrypt ? "Enkrypt" : e.isExodus ? "Exodus" : e.isFordefi ? "Fordefi" : e.isFrame ? "Frame" : e.isFrontier ? "Frontier Wallet" : e.isGamestop ? "GameStop Wallet" : e.isHaqqWallet ? "HAQQ Wallet" : e.isHyperPay ? "HyperPay Wallet" : e.isImToken ? "ImToken" : e.isHaloWallet ? "Halo Wallet" : e.isKuCoinWallet ? "KuCoin Wallet" : e.isMathWallet ? "MathWallet" : e.isNovaWallet ? "Nova Wallet" : e.isOkxWallet || e.isOKExWallet ? "OKX Wallet" : e.isOneInchIOSWallet || e.isOneInchAndroidWallet ? "1inch Wallet" : e.isOneKey ? "OneKey Wallet" : e.isOpera ? "Opera" : e.isPhantom || "isPhantom" in e ? "Phantom" : e.isPortal ? "Ripio Portal" : e.isRabby ? "Rabby Wallet" : e.isRainbow ? "Rainbow" : e.isSafePal ? "SafePal Wallet" : e.isStatus ? "Status" : e.isSubWallet ? "SubWallet" : e.isTalisman ? "Talisman" : e.isTally || e.isTaho ? "Taho" : e.isTokenPocket ? "TokenPocket" : e.isTokenary ? "Tokenary" : e.isTrust || e.isTrustWallet ? "Trust Wallet" : e.isTTWallet ? "TTWallet" : e.isXDEFI ? "XDEFI Wallet" : e.isZeal ? "Zeal" : e.isZerion ? "Zerion" : e.isMetaMask ? "MetaMask" : void 0, D = (e, t) => {
	if (!e.isMetaMask) return !1;
	if (e.isMetaMask && !t) return !0;
	if (e.isBraveWallet && !e._events && !e._state || E(e) !== "MetaMask") return !1;
	if (e.providers) {
		for (let t of e.providers) if (!D(t)) return !1;
	}
	return !0;
}, O = () => {
	let e = window;
	if (!e.ethereum) return !1;
	if (e.ethereum.isCoinbaseWallet) return !0;
	if (e.ethereum.providers) {
		for (let t of e.ethereum.providers) if (t && t.isCoinbaseWallet) return !0;
	}
	return !1;
}, k = (e, t) => {
	let n = [], r = [];
	for (let [i, a] of e.entries()) i < t ? n.push(a) : r.push(a);
	return [n, r];
}, A = (e) => !!String(e).toLowerCase().match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/), j = (e, t) => {
	let n = e.slice(0), r = [];
	for (; n.length;) r.push(n.splice(0, t));
	return r;
}, M = (e, t = 3, n = 4, r = "ethereum") => {
	if (!e) return "";
	let i = r === "ethereum" ? 2 : 0;
	return t + n + i + 3 >= e.length ? e : `${e.slice(0, i + t)}...${e.slice(e.length - n, e.length)}`;
}, N = (e, t = 3, n = 4) => M(e, t, n, "solana"), P = (e) => new Promise(((t) => setTimeout(t, e)));
function F(e, { interval: t = 100, timeout: n = 5e3 } = {}) {
	return new Promise(((r, i) => {
		let a, o = 0, s = () => {
			o >= n ? i("Max attempts reached without result") : (a = e(), o += t, a == null ? setTimeout(s, t) : r(a));
		};
		s();
	}));
}
var I = (e, t = {}) => {
	let n = t.delayMs || 150, r = t.maxAttempts || 270;
	return new Promise((async (i, a) => {
		let o = !1, s = 0;
		for (; !o && s < r;) {
			if (t.abortSignal?.aborted) return;
			e().then(((e) => {
				o = !0, i(e);
			}), ((...e) => {
				o = !0, a(...e);
			})), s += 1, await P(n);
		}
		o || a(Error("Exceeded max attempts before resolving function"));
	}));
}, L = (e) => e.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, ""), R = (e) => typeof e == "string" ? e : "0x" + e.toString(16);
async function z({ store: e, walletList: t, externalWalletConfig: n, walletChainType: r, timeout: i = 3e3 }) {
	let a = !1, o = window;
	return new Promise(((s) => {
		function c() {
			if (a) return;
			a = !0, window.removeEventListener("ethereum#initialized", c);
			let i = e.getProviders();
			console.debug("Detected injected providers:", i.map(((e) => e.info)));
			let o = [];
			for (let e of i) t.includes("coinbase_wallet") && e.info.rdns === "com.coinbase.wallet" || r === "solana-only" && e.info.rdns === "app.phantom" || o.push({
				type: e.info.name.toLowerCase().replace(/\s/g, "_"),
				eip6963InjectedProvider: e
			});
			if (r !== "solana-only") for (let e of function() {
				let e = window, t = e.ethereum;
				if (!t) return [];
				let n = [];
				if (t.providers?.length) for (let e of t.providers) e && n.push(e);
				return n.push(e.ethereum), n;
			}()) {
				let t = E(e);
				if (!i.some(((e) => e.info.name === t))) {
					if (D(e, !0) && !o.find(((e) => e.type === "metamask"))) {
						o.push({
							type: "metamask",
							legacyInjectedProvider: e
						});
						continue;
					}
					if (t === "Phantom" && !o.find(((e) => e.type === "phantom"))) {
						o.push({
							type: "phantom",
							legacyInjectedProvider: e
						});
						continue;
					}
					if (t === "Coinbase Wallet" && !o.find(((e) => e.type === "coinbase_wallet" && n.coinbaseWallet?.config?.preference?.options !== "smartWalletOnly"))) {
						o.push({
							type: "coinbase_wallet",
							legacyInjectedProvider: e
						});
						continue;
					}
					o.find(((e) => e.type === "unknown_browser_extension")) || o.push({
						type: "unknown_browser_extension",
						legacyInjectedProvider: e
					});
				}
			}
			s(o);
		}
		o.ethereum ? c() : (window.addEventListener("ethereum#initialized", c, { once: !0 }), setTimeout((() => {
			c();
		}), i));
	}));
}
function B(e) {
	return `eip155:${String(Number(e))}`;
}
var V = (e, t, n, r) => {
	let i = Number(e), a = t.find(((e) => e.id === i));
	if (!a) throw new v(`Unsupported chainId ${e}`, 4901);
	return re(a, n, r);
}, H = (e, t) => {
	let n = Number(e), r = t.find(((e) => e.id === n));
	if (!r) throw new v(`Unsupported chainId ${e}`, 4901);
	return r.blockExplorers?.default.url;
}, U = (e) => {
	let t = {
		name: "string",
		version: "string",
		chainId: "uint256",
		verifyingContract: "address",
		salt: "bytes32"
	}, n = e.types.EIP712Domain ?? Object.entries(e.domain).map((([e, n]) => {
		if (n != null && typeof e == "string" && e in t) return {
			name: e,
			type: t[e]
		};
	})).filter(((e) => e !== void 0));
	return {
		...e,
		types: {
			...e.types,
			EIP712Domain: n
		}
	};
};
function le(e, { min: t, max: n }) {
	return Math.min(Math.max(e, t), n);
}
var W = (e) => e?.map(((e) => ({
	signer_id: e.signerId,
	override_policy_ids: e.policyIds
}))), G = "[Privy:Connectors]";
function K(e) {
	if (!e || Object.keys(e).length === 0) return "";
	let t = Object.entries(e).filter((([, e]) => e != null)).map((([e, t]) => `${e}=${String(t)}`));
	return t.length > 0 ? ` (${t.join(", ")})` : "";
}
var ue = new class {
	setEnabled(e) {
		this._enabled = e, e && this.info("Debug logging enabled");
	}
	get enabled() {
		return this._enabled;
	}
	debug(e, t) {
		this._enabled && console.debug(`${G} ${e}${K(t)}`);
	}
	info(e, t) {
		this._enabled && console.info(`${G} ${e}${K(t)}`);
	}
	warn(e, t) {
		this._enabled && console.warn(`${G} ${e}${K(t)}`);
	}
	error(e, t, n) {
		if (!this._enabled) return;
		let r = t instanceof Error ? t.message : t ? String(t) : void 0, i = r ? {
			...n,
			error: r
		} : n;
		console.error(`${G} ${e}${K(i)}`);
	}
	connectionStart(e, t, n) {
		this.info("Connection attempt started", {
			wallet: e,
			method: t,
			...n
		});
	}
	connectionSuccess(e, t) {
		this.info("Connection successful", {
			wallet: e,
			...t
		});
	}
	connectionFailed(e, t, n) {
		this.error("Connection failed", t, {
			wallet: e,
			...n
		});
	}
	connectorInit(e, t, n) {
		this.debug("Connector initialized", {
			connector: e,
			wallet: t,
			...n
		});
	}
	connectorCreated(e, t, n) {
		this.debug("Connector created", {
			connector: e,
			wallet: t,
			...n
		});
	}
	providerEvent(e, t, n) {
		this.debug(`Provider event: ${e}`, {
			wallet: t,
			...n
		});
	}
	rpcRequest(e, t, n) {
		this.debug(`RPC request: ${e}`, {
			wallet: t,
			...n
		});
	}
	rpcResponse(e, t, n) {
		this.debug(`RPC response: ${e}`, {
			wallet: t,
			...n
		});
	}
	constructor() {
		this._enabled = !1;
	}
}(), q = class {
	get(e) {
		let t = localStorage.getItem(e);
		return t === null ? void 0 : JSON.parse(t);
	}
	put(e, t) {
		t === void 0 ? this.del(e) : localStorage.setItem(e, JSON.stringify(t));
	}
	del(e) {
		localStorage.removeItem(e);
	}
	getKeys() {
		return Object.entries(localStorage).map((([e]) => e));
	}
};
function de() {
	try {
		let e = "privy:__session_storage__test", t = new q();
		return t.put(e, "blobby"), t.del(e), !0;
	} catch {
		return !1;
	}
}
var fe = typeof window < "u" && window.localStorage ? new q() : new class {
	get(e) {
		return this._cache[e];
	}
	put(e, t) {
		t === void 0 ? this.del(e) : this._cache[e] = t;
	}
	del(e) {
		delete this._cache[e];
	}
	getKeys() {
		return Object.keys(this._cache);
	}
	constructor() {
		this._cache = {};
	}
}();
function pe(e) {
	return e.type === "ethereum";
}
var me = ({ ...e } = {}) => /*#__PURE__*/ (0, y.jsxs)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "32",
	height: "32",
	viewBox: "0 0 32 32",
	fill: "none",
	...e,
	children: [/*#__PURE__*/ (0, y.jsx)("rect", {
		width: "32",
		height: "32",
		rx: "6",
		fill: "#121314"
	}), /*#__PURE__*/ (0, y.jsx)("g", {
		transform: "translate(4, 4)",
		children: /*#__PURE__*/ (0, y.jsxs)("svg", {
			width: "24",
			height: "24",
			viewBox: "0 0 318.6 318.6",
			children: [
				/*#__PURE__*/ (0, y.jsx)("style", { children: ".s1{stroke-linecap:round;stroke-linejoin:round}.s2{fill:#e4761b;stroke:#e4761b}.s3{fill:#f6851b;stroke:#f6851b}" }),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#e2761b",
					stroke: "#e2761b",
					className: "s1",
					d: "m274.1 35.5-99.5 73.9L193 65.8z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					d: "m44.4 35.5 98.7 74.6-17.5-44.3zm193.9 171.3-26.5 40.6 56.7 15.6 16.3-55.3zm-204.4.9L50.1 263l56.7-15.6-26.5-40.6z",
					className: "s1 s2"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					d: "m103.6 138.2-15.8 23.9 56.3 2.5-2-60.5zm111.3 0-39-34.8-1.3 61.2 56.2-2.5zM106.8 247.4l33.8-16.5-29.2-22.8zm71.1-16.5 33.9 16.5-4.7-39.3z",
					className: "s1 s2"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#d7c1b3",
					stroke: "#d7c1b3",
					className: "s1",
					d: "m211.8 247.4-33.9-16.5 2.7 22.1-.3 9.3zm-105 0 31.5 14.9-.2-9.3 2.5-22.1z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#233447",
					stroke: "#233447",
					className: "s1",
					d: "m138.8 193.5-28.2-8.3 19.9-9.1zm40.9 0 8.3-17.4 20 9.1z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#cd6116",
					stroke: "#cd6116",
					className: "s1",
					d: "m106.8 247.4 4.8-40.6-31.3.9zM207 206.8l4.8 40.6 26.5-39.7zm23.8-44.7-56.2 2.5 5.2 28.9 8.3-17.4 20 9.1zm-120.2 23.1 20-9.1 8.2 17.4 5.3-28.9-56.3-2.5z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#e4751f",
					stroke: "#e4751f",
					className: "s1",
					d: "m87.8 162.1 23.6 46-.8-22.9zm120.3 23.1-1 22.9 23.7-46zm-64-20.6-5.3 28.9 6.6 34.1 1.5-44.9zm30.5 0-2.7 18 1.2 45 6.7-34.1z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					d: "m179.8 193.5-6.7 34.1 4.8 3.3 29.2-22.8 1-22.9zm-69.2-8.3.8 22.9 29.2 22.8 4.8-3.3-6.6-34.1z",
					className: "s3"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#c0ad9e",
					stroke: "#c0ad9e",
					className: "s1",
					d: "m180.3 262.3.3-9.3-2.5-2.2h-37.7l-2.3 2.2.2 9.3-31.5-14.9 11 9 22.3 15.5h38.3l22.4-15.5 11-9z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#161616",
					stroke: "#161616",
					className: "s1",
					d: "m177.9 230.9-4.8-3.3h-27.7l-4.8 3.3-2.5 22.1 2.3-2.2h37.7l2.5 2.2z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					fill: "#763d16",
					stroke: "#763d16",
					className: "s1",
					d: "m278.3 114.2 8.5-40.8-12.7-37.9-96.2 71.4 37 31.3 52.3 15.3 11.6-13.5-5-3.6 8-7.3-6.2-4.8 8-6.1zM31.8 73.4l8.5 40.8-5.4 4 8 6.1-6.1 4.8 8 7.3-5 3.6 11.5 13.5 52.3-15.3 37-31.3-96.2-71.4z"
				}),
				/*#__PURE__*/ (0, y.jsx)("path", {
					d: "m267.2 153.5-52.3-15.3 15.9 23.9-23.7 46 31.2-.4h46.5zm-163.6-15.3-52.3 15.3-17.4 54.2h46.4l31.1.4-23.6-46zm71 26.4 3.3-57.7 15.2-41.1h-67.5l15 41.1 3.5 57.7 1.2 18.2.1 44.8h27.7l.2-44.8z",
					className: "s3"
				})
			]
		})
	})]
}), J = Object.freeze({
	phantom: {
		client: "phantom",
		name: "Phantom",
		installLink: b.isFirefox ? "https://addons.mozilla.org/en-US/firefox/addon/phantom-app/" : "https://chrome.google.com/webstore/detail/phantom/bfnaelmomeimhlpmgjnjophhpkkoljpa?hl=en",
		chainTypes: ["ethereum", "solana"],
		get isInstalled() {
			if ("phantom" in window) {
				let e = window;
				if (e?.phantom?.ethereum?.isPhantom && e?.phantom?.ethereum?.chainId || e?.phantom?.solana?.isPhantom) return !0;
			}
			return !1;
		},
		getMobileRedirect({ useUniversalLink: e, isSolana: t, connectOnly: n }) {
			let r = Y({
				client: this.client,
				isSolana: t,
				connectOnly: n
			});
			return `${e ? "phantom://" : "https://phantom.app/ul/"}browse/${r}?ref=${r}`;
		}
	},
	solflare: {
		client: "solflare",
		name: "Solflare",
		installLink: b.isFirefox ? "https://addons.mozilla.org/es/firefox/addon/solflare-wallet/" : "https://chromewebstore.google.com/detail/solflare-wallet/bhhhlbepdkbapadjdnnojkbgioiodbic",
		chainTypes: ["solana"],
		get isInstalled() {
			return "solflare" in window && !!window?.solflare?.isSolflare;
		},
		getMobileRedirect({ useUniversalLink: e, isSolana: t, connectOnly: n }) {
			let r = Y({
				client: this.client,
				isSolana: t,
				connectOnly: n
			});
			return `${e ? "solflare://ul/v1/" : "https://solflare.com/ul/v1/"}browse/${r}?ref=${r}`;
		}
	},
	jupiter: {
		client: "jupiter",
		name: "Jupiter Wallet",
		installLink: "https://chromewebstore.google.com/detail/jupiter-wallet/iledlaeogohbilgbfhmbgkgmpplbfboh",
		chainTypes: ["solana"],
		get isInstalled() {
			return "jupiter" in window && !!window?.jupiter?.isJupiter;
		},
		getMobileRedirect({ isSolana: e, connectOnly: t }) {
			let n = Y({
				client: this.client,
				isSolana: e,
				connectOnly: t
			});
			return `jupjupjup://jup.ag/browse/${n}?ref=${n}`;
		}
	},
	backpack: {
		client: "backpack",
		name: "Backpack",
		installLink: "https://chromewebstore.google.com/detail/backpack/aflkmfhebedbjioipglgcbcmnbpgliof",
		chainTypes: ["ethereum", "solana"],
		get isInstalled() {
			return !(!("backpack" in window) || !window?.backpack?.ethereum?.isBackpack && !window?.backpack?.solana?.isBackpack);
		},
		getMobileRedirect({ useUniversalLink: e, isSolana: t, connectOnly: n }) {
			let r = Y({
				client: this.client,
				isSolana: t,
				connectOnly: n
			});
			return `${e ? "backpack://ul/v1/" : "https://backpack.app/ul/v1/"}browse/${r}?ref=${r}`;
		}
	},
	okx_wallet: {
		client: "okx_wallet",
		name: "OKX Wallet",
		installLink: "https://chromewebstore.google.com/detail/okx-wallet/mcohilncbfahbmgdjkbpemcciiolgcge",
		chainTypes: ["ethereum", "solana"],
		get isInstalled() {
			return "okxwallet" in window && !!window?.okxwallet?.isOkxWallet;
		},
		getMobileRedirect({ isSolana: e, connectOnly: t }) {
			return `okx://wallet/dapp/url?dappUrl=${Y({
				client: this.client,
				isSolana: e,
				connectOnly: t
			})}`;
		}
	}
});
function he({ connectorType: e, walletClientType: t }) {
	for (let n of ee) if (e === n || t === n) return J[n];
}
function ge({ isMobile: e, walletConfig: t }) {
	return !e && t?.client === "phantom";
}
function Y({ client: e, isSolana: t, connectOnly: n }) {
	let r = new URL(window.location.href);
	return r.searchParams.set("privy_connector", t ? "solana_adapter" : "injected"), r.searchParams.set("privy_wallet_client", e), r.searchParams.set("privy_connect_only", String(n)), encodeURIComponent(r.href.replace(/\/$/g, ""));
}
function X(e) {
	return e.chainType === "solana";
}
function _e(e) {
	return e.type === "solana";
}
function Z(e) {
	let t = e.replace("eip155:", "");
	if (t) return parseInt(t);
	throw Error("Chain ID not compatible with CAIP-2 format.");
}
var ve = {
	method: "wallets",
	provider: ""
}, Q = (e) => {
	let t = e.filter(((e) => e.method === "wallets" || (e.method === "exchange" ? e.provider === "coinbase" : e.method === "card" || e.method === "payment-request" ? e.provider === "coinbase" || e.provider === "moonpay" : (e.method, !1))));
	return t.some(((e) => e.method === "wallets")) || t.push(ve), t;
}, $ = {
	[o.id]: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
	[u.id]: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
	[p.id]: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
	[d.id]: "0x5fd84259d66Cd46123540766Be93DFE6D43130D7",
	[h.id]: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
	[r.id]: "0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582",
	[g.id]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
	[c.id]: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
	[i.id]: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
	[l.id]: "0x5425890298aed601595a70ab815c96711a31bc65",
	[s.id]: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
	[_.id]: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d",
	[te.id]: "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
	[a.id]: "0x754704Bc059F8C67012fEd69BC8A327a5aafb603"
}, ye = ({ address: e, appConfig: t, fundWalletConfig: n, methodScreen: r, chainIdOverride: i, comingFromSendTransactionScreen: a = !1, onComplete: o, onError: s }) => {
	let c, l;
	if (!t.fundingConfig) throw Error("Wallet funding is not enabled");
	let u = Q(t.fundingConfig.options);
	if (u.length < 1) throw Error("Wallet funding is not enabled");
	c = i || (n?.chain ? n.chain.id : Z(t.fundingConfig.defaultRecommendedCurrency.chain));
	let d = t.chains.find(((e) => e.id === c));
	if (!d) throw new ne(`Funding chain ${c} is not in PrivyProvider chains list`);
	let f = n?.amount ?? t.fundingConfig.defaultRecommendedAmount, p = !1;
	function m() {
		if (!c) return;
		let e = $[c];
		u.find(((e) => e.method === "wallets")) && !e && console.warn("Attempting to fund with USDC on chain where USDC address is not known. Funding via external wallet will be disabled."), l = e, p = !0;
	}
	var h;
	n && "asset" in n ? n.asset === "USDC" ? m() : typeof n.asset != "string" && "erc20" in n.asset && (h = l = n.asset.erc20, p = h === $[d.id]) : t.fundingConfig.defaultRecommendedCurrency.asset === "USDC" && m();
	let g = n?.defaultFundingMethod;
	return {
		chainType: "ethereum",
		address: e,
		amount: f,
		chain: d,
		erc20Address: l,
		erc20ContractInfo: p ? {
			symbol: "USDC",
			decimals: 6
		} : void 0,
		isUSDC: p,
		methodScreen: r,
		supportedOptions: u,
		comingFromSendTransactionScreen: a,
		defaultFundingMethod: g,
		usingDefaultFundingMethod: !!g,
		preferredCardProvider: n?.card?.preferredProvider,
		crossChainBridgingEnabled: t.fundingConfig.crossChainBridgingEnabled ?? !1,
		solanaChain: "solana:mainnet",
		uiConfig: n && "uiConfig" in n ? n.uiConfig : void 0,
		externalSolanaFundingScreen: null,
		onComplete: o ?? (() => {}),
		onError: s ?? (() => {})
	};
};
function be({ address: e, fundWalletConfig: t, appConfig: n, comingFromSendTransactionScreen: r, externalSolanaFundingScreen: i, methodScreen: a }) {
	if (!n.fundingConfig) throw Error("Wallet funding is not enabled");
	let o = Q(n.fundingConfig.options);
	if (o.length < 1) throw Error("Wallet funding is not enabled");
	if (t?.asset === "USDC" && t?.chain === "solana:testnet") throw Error("USDC funding is not supported on the Solana testnet");
	let s = t?.amount ?? n.fundingConfig.defaultRecommendedAmount, c = t?.defaultFundingMethod;
	return {
		chainType: "solana",
		address: e,
		supportedOptions: o,
		amount: s,
		isUSDC: t?.asset === "USDC",
		methodScreen: a,
		comingFromSendTransactionScreen: r,
		chain: t?.chain || "solana:mainnet",
		crossChainBridgingEnabled: n.fundingConfig.crossChainBridgingEnabled ?? !1,
		defaultFundingMethod: c,
		preferredCardProvider: t?.card?.preferredProvider,
		usingDefaultFundingMethod: !!c,
		uiConfig: t?.uiConfig,
		externalSolanaFundingScreen: i,
		onComplete: () => {},
		onError: () => {}
	};
}
export { J as A, be as C, ye as D, Z as E, he as F, ge as I, _e as L, de as M, me as N, pe as O, B as P, fe as S, ue as T, A as _, le as a, V as b, H as c, M as d, I as f, N as g, W as h, C as i, Q as j, ce as k, R as l, se as m, j as n, z as o, k as p, oe as r, O as s, F as t, L as u, P as v, X as w, w as x, U as y };
