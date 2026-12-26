import { o as e, t } from "./rolldown-runtime-Dio7Ijwn.js";
import { n, t as r } from "./dist-CimwGqRv.js";
import { a as i, i as a, n as o, o as s, r as c } from "./hooks.module-6hVyUMau.js";
import { it as l } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { mt as u } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { c as d } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { E as f, t as p, w as m, y as h } from "./use-sign-transaction-internal-CzzOxxF_-COZQ-Un-.js";
import { T as g } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
// node_modules/@coinbase/wallet-sdk/dist/core/storage/ScopedLocalStorage.js
var _ = class e {
	constructor(e, t) {
		this.scope = e, this.module = t;
	}
	storeObject(e, t) {
		this.setItem(e, JSON.stringify(t));
	}
	loadObject(e) {
		let t = this.getItem(e);
		return t ? JSON.parse(t) : void 0;
	}
	setItem(e, t) {
		localStorage.setItem(this.scopedKey(e), t);
	}
	getItem(e) {
		return localStorage.getItem(this.scopedKey(e));
	}
	removeItem(e) {
		localStorage.removeItem(this.scopedKey(e));
	}
	clear() {
		let e = this.scopedKey(""), t = [];
		for (let n = 0; n < localStorage.length; n++) {
			let r = localStorage.key(n);
			typeof r == "string" && r.startsWith(e) && t.push(r);
		}
		t.forEach((e) => localStorage.removeItem(e));
	}
	scopedKey(e) {
		return `-${this.scope}${this.module ? `:${this.module}` : ""}:${e}`;
	}
	static clearAll() {
		new e("CBWSDK").clear(), new e("walletlink").clear();
	}
}, v = {
	rpc: {
		invalidInput: -32e3,
		resourceNotFound: -32001,
		resourceUnavailable: -32002,
		transactionRejected: -32003,
		methodNotSupported: -32004,
		limitExceeded: -32005,
		parse: -32700,
		invalidRequest: -32600,
		methodNotFound: -32601,
		invalidParams: -32602,
		internal: -32603
	},
	provider: {
		userRejectedRequest: 4001,
		unauthorized: 4100,
		unsupportedMethod: 4200,
		disconnected: 4900,
		chainDisconnected: 4901,
		unsupportedChain: 4902
	}
}, y = {
	"-32700": {
		standard: "JSON RPC 2.0",
		message: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
	},
	"-32600": {
		standard: "JSON RPC 2.0",
		message: "The JSON sent is not a valid Request object."
	},
	"-32601": {
		standard: "JSON RPC 2.0",
		message: "The method does not exist / is not available."
	},
	"-32602": {
		standard: "JSON RPC 2.0",
		message: "Invalid method parameter(s)."
	},
	"-32603": {
		standard: "JSON RPC 2.0",
		message: "Internal JSON-RPC error."
	},
	"-32000": {
		standard: "EIP-1474",
		message: "Invalid input."
	},
	"-32001": {
		standard: "EIP-1474",
		message: "Resource not found."
	},
	"-32002": {
		standard: "EIP-1474",
		message: "Resource unavailable."
	},
	"-32003": {
		standard: "EIP-1474",
		message: "Transaction rejected."
	},
	"-32004": {
		standard: "EIP-1474",
		message: "Method not supported."
	},
	"-32005": {
		standard: "EIP-1474",
		message: "Request limit exceeded."
	},
	4001: {
		standard: "EIP-1193",
		message: "User rejected the request."
	},
	4100: {
		standard: "EIP-1193",
		message: "The requested account and/or method has not been authorized by the user."
	},
	4200: {
		standard: "EIP-1193",
		message: "The requested method is not supported by this Ethereum provider."
	},
	4900: {
		standard: "EIP-1193",
		message: "The provider is disconnected from all chains."
	},
	4901: {
		standard: "EIP-1193",
		message: "The provider is disconnected from the specified chain."
	},
	4902: {
		standard: "EIP-3085",
		message: "Unrecognized chain ID."
	}
}, b = "Unspecified error message.", ee = "Unspecified server error.";
function x(e, t = b) {
	if (e && Number.isInteger(e)) {
		let t = e.toString();
		if (ae(y, t)) return y[t].message;
		if (re(e)) return ee;
	}
	return t;
}
function te(e) {
	return Number.isInteger(e) ? !!(y[e.toString()] || re(e)) : !1;
}
function ne(e, { shouldIncludeStack: t = !1 } = {}) {
	let n = {};
	if (e && typeof e == "object" && !Array.isArray(e) && ae(e, "code") && te(e.code)) {
		let t = e;
		n.code = t.code, t.message && typeof t.message == "string" ? (n.message = t.message, ae(t, "data") && (n.data = t.data)) : (n.message = x(n.code), n.data = { originalError: ie(e) });
	} else n.code = v.rpc.internal, n.message = oe(e, "message") ? e.message : b, n.data = { originalError: ie(e) };
	return t && (n.stack = oe(e, "stack") ? e.stack : void 0), n;
}
function re(e) {
	return e >= -32099 && e <= -32e3;
}
function ie(e) {
	return e && typeof e == "object" && !Array.isArray(e) ? Object.assign({}, e) : e;
}
function ae(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
function oe(e, t) {
	return typeof e == "object" && !!e && t in e && typeof e[t] == "string";
}
// node_modules/@coinbase/wallet-sdk/dist/core/error/errors.js
var S = {
	rpc: {
		parse: (e) => C(v.rpc.parse, e),
		invalidRequest: (e) => C(v.rpc.invalidRequest, e),
		invalidParams: (e) => C(v.rpc.invalidParams, e),
		methodNotFound: (e) => C(v.rpc.methodNotFound, e),
		internal: (e) => C(v.rpc.internal, e),
		server: (e) => {
			if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Ethereum RPC Server errors must provide single object argument.");
			let { code: t } = e;
			if (!Number.isInteger(t) || t > -32005 || t < -32099) throw Error("\"code\" must be an integer such that: -32099 <= code <= -32005");
			return C(t, e);
		},
		invalidInput: (e) => C(v.rpc.invalidInput, e),
		resourceNotFound: (e) => C(v.rpc.resourceNotFound, e),
		resourceUnavailable: (e) => C(v.rpc.resourceUnavailable, e),
		transactionRejected: (e) => C(v.rpc.transactionRejected, e),
		methodNotSupported: (e) => C(v.rpc.methodNotSupported, e),
		limitExceeded: (e) => C(v.rpc.limitExceeded, e)
	},
	provider: {
		userRejectedRequest: (e) => w(v.provider.userRejectedRequest, e),
		unauthorized: (e) => w(v.provider.unauthorized, e),
		unsupportedMethod: (e) => w(v.provider.unsupportedMethod, e),
		disconnected: (e) => w(v.provider.disconnected, e),
		chainDisconnected: (e) => w(v.provider.chainDisconnected, e),
		unsupportedChain: (e) => w(v.provider.unsupportedChain, e),
		custom: (e) => {
			if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Ethereum Provider custom errors must provide single object argument.");
			let { code: t, message: n, data: r } = e;
			if (!n || typeof n != "string") throw Error("\"message\" must be a nonempty string");
			return new le(t, n, r);
		}
	}
};
function C(e, t) {
	let [n, r] = se(t);
	return new ce(e, n || x(e), r);
}
function w(e, t) {
	let [n, r] = se(t);
	return new le(e, n || x(e), r);
}
function se(e) {
	if (e) {
		if (typeof e == "string") return [e];
		if (typeof e == "object" && !Array.isArray(e)) {
			let { message: t, data: n } = e;
			if (t && typeof t != "string") throw Error("Must specify string message.");
			return [t || void 0, n];
		}
	}
	return [];
}
var ce = class extends Error {
	constructor(e, t, n) {
		if (!Number.isInteger(e)) throw Error("\"code\" must be an integer.");
		if (!t || typeof t != "string") throw Error("\"message\" must be a nonempty string.");
		super(t), this.code = e, n !== void 0 && (this.data = n);
	}
}, le = class extends ce {
	constructor(e, t, n) {
		if (!ue(e)) throw Error("\"code\" must be an integer such that: 1000 <= code <= 4999");
		super(e, t, n);
	}
};
function ue(e) {
	return Number.isInteger(e) && e >= 1e3 && e <= 4999;
}
// node_modules/@coinbase/wallet-sdk/dist/core/type/index.js
function T() {
	return (e) => e;
}
var E = T(), de = T(), fe = T();
function D(e) {
	return Math.floor(e);
}
// node_modules/@coinbase/wallet-sdk/dist/core/type/util.js
n();
var pe = /^[0-9]*$/, me = /^[a-f0-9]*$/;
function O(e) {
	return he(crypto.getRandomValues(new Uint8Array(e)));
}
function he(e) {
	return [...e].map((e) => e.toString(16).padStart(2, "0")).join("");
}
function k(e) {
	return new Uint8Array(e.match(/.{1,2}/g).map((e) => Number.parseInt(e, 16)));
}
function A(e, t = !1) {
	let n = e.toString("hex");
	return E(t ? `0x${n}` : n);
}
function ge(e) {
	return A(L(e), !0);
}
function j(e) {
	return fe(e.toString(10));
}
function M(e) {
	return E(`0x${BigInt(e).toString(16)}`);
}
function _e(e) {
	return e.startsWith("0x") || e.startsWith("0X");
}
function N(e) {
	return _e(e) ? e.slice(2) : e;
}
function ve(e) {
	return _e(e) ? `0x${e.slice(2)}` : `0x${e}`;
}
function P(e) {
	if (typeof e != "string") return !1;
	let t = N(e).toLowerCase();
	return me.test(t);
}
function ye(e, t = !1) {
	if (typeof e == "string") {
		let n = N(e).toLowerCase();
		if (me.test(n)) return E(t ? `0x${n}` : n);
	}
	throw S.rpc.invalidParams(`"${String(e)}" is not a hexadecimal string`);
}
function F(e, t = !1) {
	let n = ye(e, !1);
	return n.length % 2 == 1 && (n = E(`0${n}`)), t ? E(`0x${n}`) : n;
}
function I(e) {
	if (typeof e == "string") {
		let t = N(e).toLowerCase();
		if (P(t) && t.length === 40) return de(ve(t));
	}
	throw S.rpc.invalidParams(`Invalid Ethereum address: ${String(e)}`);
}
function L(e) {
	if (r.isBuffer(e)) return e;
	if (typeof e == "string") {
		if (P(e)) {
			let t = F(e, !1);
			return r.from(t, "hex");
		}
		return r.from(e, "utf8");
	}
	throw S.rpc.invalidParams(`Not binary data: ${String(e)}`);
}
function R(e) {
	if (typeof e == "number" && Number.isInteger(e)) return D(e);
	if (typeof e == "string") {
		if (pe.test(e)) return D(Number(e));
		if (P(e)) return D(Number(BigInt(F(e, !0))));
	}
	throw S.rpc.invalidParams(`Not an integer: ${String(e)}`);
}
function z(e) {
	if (e !== null && (typeof e == "bigint" || xe(e))) return BigInt(e.toString(10));
	if (typeof e == "number") return BigInt(R(e));
	if (typeof e == "string") {
		if (pe.test(e)) return BigInt(e);
		if (P(e)) return BigInt(F(e, !0));
	}
	throw S.rpc.invalidParams(`Not an integer: ${String(e)}`);
}
function be(e) {
	if (typeof e == "string") return JSON.parse(e);
	if (typeof e == "object") return e;
	throw S.rpc.invalidParams(`Not a JSON string or an object: ${String(e)}`);
}
function xe(e) {
	if (e == null || typeof e.constructor != "function") return !1;
	let { constructor: t } = e;
	return typeof t.config == "function" && typeof t.EUCLID == "number";
}
// node_modules/@coinbase/wallet-sdk/dist/util/cipher.js
async function Se() {
	return crypto.subtle.generateKey({
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, ["deriveKey"]);
}
async function Ce(e, t) {
	return crypto.subtle.deriveKey({
		name: "ECDH",
		public: t
	}, e, {
		name: "AES-GCM",
		length: 256
	}, !1, ["encrypt", "decrypt"]);
}
async function we(e, t) {
	let n = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12));
	return {
		iv: n,
		cipherText: await crypto.subtle.encrypt({
			name: "AES-GCM",
			iv: n
		}, e, new TextEncoder().encode(t))
	};
}
async function Te(e, { iv: t, cipherText: n }) {
	let r = await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: t
	}, e, n);
	return new TextDecoder().decode(r);
}
function Ee(e) {
	switch (e) {
		case "public": return "spki";
		case "private": return "pkcs8";
	}
}
async function De(e, t) {
	let n = Ee(e), r = await crypto.subtle.exportKey(n, t);
	return he(new Uint8Array(r));
}
async function Oe(e, t) {
	let n = Ee(e), r = k(t).buffer;
	return await crypto.subtle.importKey(n, new Uint8Array(r), {
		name: "ECDH",
		namedCurve: "P-256"
	}, !0, e === "private" ? ["deriveKey"] : []);
}
async function ke(e, t) {
	return we(t, JSON.stringify(e, (e, t) => {
		if (!(t instanceof Error)) return t;
		let n = t;
		return Object.assign(Object.assign({}, n.code ? { code: n.code } : {}), { message: n.message });
	}));
}
async function Ae(e, t) {
	return JSON.parse(await Te(t, e));
}
// node_modules/@coinbase/wallet-sdk/dist/sign/scw/SCWKeyManager.js
var B = {
	storageKey: "ownPrivateKey",
	keyType: "private"
}, V = {
	storageKey: "ownPublicKey",
	keyType: "public"
}, H = {
	storageKey: "peerPublicKey",
	keyType: "public"
}, je = class {
	constructor() {
		this.storage = new _("CBWSDK", "SCWKeyManager"), this.ownPrivateKey = null, this.ownPublicKey = null, this.peerPublicKey = null, this.sharedSecret = null;
	}
	async getOwnPublicKey() {
		return await this.loadKeysIfNeeded(), this.ownPublicKey;
	}
	async getSharedSecret() {
		return await this.loadKeysIfNeeded(), this.sharedSecret;
	}
	async setPeerPublicKey(e) {
		this.sharedSecret = null, this.peerPublicKey = e, await this.storeKey(H, e), await this.loadKeysIfNeeded();
	}
	async clear() {
		this.ownPrivateKey = null, this.ownPublicKey = null, this.peerPublicKey = null, this.sharedSecret = null, this.storage.removeItem(V.storageKey), this.storage.removeItem(B.storageKey), this.storage.removeItem(H.storageKey);
	}
	async generateKeyPair() {
		let e = await Se();
		this.ownPrivateKey = e.privateKey, this.ownPublicKey = e.publicKey, await this.storeKey(B, e.privateKey), await this.storeKey(V, e.publicKey);
	}
	async loadKeysIfNeeded() {
		if (this.ownPrivateKey === null && (this.ownPrivateKey = await this.loadKey(B)), this.ownPublicKey === null && (this.ownPublicKey = await this.loadKey(V)), (this.ownPrivateKey === null || this.ownPublicKey === null) && await this.generateKeyPair(), this.peerPublicKey === null && (this.peerPublicKey = await this.loadKey(H)), this.sharedSecret === null) {
			if (this.ownPrivateKey === null || this.peerPublicKey === null) return;
			this.sharedSecret = await Ce(this.ownPrivateKey, this.peerPublicKey);
		}
	}
	async loadKey(e) {
		let t = this.storage.getItem(e.storageKey);
		return t ? Oe(e.keyType, t) : null;
	}
	async storeKey(e, t) {
		let n = await De(e.keyType, t);
		this.storage.setItem(e.storageKey, n);
	}
}, U = "4.3.2", Me = "@coinbase/wallet-sdk";
// node_modules/@coinbase/wallet-sdk/dist/util/provider.js
async function W(e, t) {
	let n = Object.assign(Object.assign({}, e), {
		jsonrpc: "2.0",
		id: crypto.randomUUID()
	}), { result: r, error: i } = await (await window.fetch(t, {
		method: "POST",
		body: JSON.stringify(n),
		mode: "cors",
		headers: {
			"Content-Type": "application/json",
			"X-Cbw-Sdk-Version": U,
			"X-Cbw-Sdk-Platform": Me
		}
	})).json();
	if (i) throw i;
	return r;
}
function Ne() {
	return globalThis.coinbaseWalletExtension;
}
function Pe() {
	try {
		let e = globalThis;
		return e.ethereum ?? e.top?.ethereum;
	} catch {
		return;
	}
}
function Fe({ metadata: e, preference: t }) {
	var n, r;
	let { appName: i, appLogoUrl: a, appChainIds: o } = e;
	if (t.options !== "smartWalletOnly") {
		let e = Ne();
		if (e) return (n = e.setAppInfo) == null || n.call(e, i, a, o, t), e;
	}
	let s = Pe();
	if (s?.isCoinbaseBrowser) return (r = s.setAppInfo) == null || r.call(s, i, a, o, t), s;
}
function Ie(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw S.rpc.invalidParams({
		message: "Expected a single, non-array, object argument.",
		data: e
	});
	let { method: t, params: n } = e;
	if (typeof t != "string" || t.length === 0) throw S.rpc.invalidParams({
		message: "'args.method' must be a non-empty string.",
		data: e
	});
	if (n !== void 0 && !Array.isArray(n) && (typeof n != "object" || !n)) throw S.rpc.invalidParams({
		message: "'args.params' must be an object or array if provided.",
		data: e
	});
	switch (t) {
		case "eth_sign":
		case "eth_signTypedData_v2":
		case "eth_subscribe":
		case "eth_unsubscribe": throw S.provider.unsupportedMethod();
	}
}
// node_modules/@coinbase/wallet-sdk/dist/sign/scw/SCWSigner.js
var Le = "accounts", Re = "activeChain", ze = "availableChains", Be = "walletCapabilities", Ve = class {
	constructor(e) {
		this.metadata = e.metadata, this.communicator = e.communicator, this.callback = e.callback, this.keyManager = new je(), this.storage = new _("CBWSDK", "SCWStateManager"), this.accounts = this.storage.loadObject(Le) ?? [], this.chain = this.storage.loadObject(Re) || { id: e.metadata.appChainIds?.[0] ?? 1 }, this.handshake = this.handshake.bind(this), this.request = this.request.bind(this), this.createRequestMessage = this.createRequestMessage.bind(this), this.decryptResponseMessage = this.decryptResponseMessage.bind(this);
	}
	async handshake(e) {
		var t, n;
		await (t = this.communicator).waitForPopupLoaded?.call(t);
		let r = await this.createRequestMessage({ handshake: {
			method: e.method,
			params: Object.assign({}, this.metadata, e.params ?? {})
		} }), i = await this.communicator.postRequestAndWaitForResponse(r);
		if ("failure" in i.content) throw i.content.failure;
		let a = await Oe("public", i.sender);
		await this.keyManager.setPeerPublicKey(a);
		let o = (await this.decryptResponseMessage(i)).result;
		if ("error" in o) throw o.error;
		switch (e.method) {
			case "eth_requestAccounts": {
				let e = o.value;
				this.accounts = e, this.storage.storeObject(Le, e), (n = this.callback) == null || n.call(this, "accountsChanged", e);
				break;
			}
		}
	}
	async request(e) {
		var t;
		if (this.accounts.length === 0) {
			if (e.method === "wallet_sendCalls") return this.sendRequestToPopup(e);
			throw S.provider.unauthorized();
		}
		switch (e.method) {
			case "eth_requestAccounts": return (t = this.callback) == null || t.call(this, "connect", { chainId: M(this.chain.id) }), this.accounts;
			case "eth_accounts": return this.accounts;
			case "eth_coinbase": return this.accounts[0];
			case "net_version": return this.chain.id;
			case "eth_chainId": return M(this.chain.id);
			case "wallet_getCapabilities": return this.storage.loadObject(Be);
			case "wallet_switchEthereumChain": return this.handleSwitchChainRequest(e);
			case "eth_ecRecover":
			case "personal_sign":
			case "wallet_sign":
			case "personal_ecRecover":
			case "eth_signTransaction":
			case "eth_sendTransaction":
			case "eth_signTypedData_v1":
			case "eth_signTypedData_v3":
			case "eth_signTypedData_v4":
			case "eth_signTypedData":
			case "wallet_addEthereumChain":
			case "wallet_watchAsset":
			case "wallet_sendCalls":
			case "wallet_showCallsStatus":
			case "wallet_grantPermissions": return this.sendRequestToPopup(e);
			default:
				if (!this.chain.rpcUrl) throw S.rpc.internal("No RPC URL set for chain");
				return W(e, this.chain.rpcUrl);
		}
	}
	async sendRequestToPopup(e) {
		var t;
		await (t = this.communicator).waitForPopupLoaded?.call(t);
		let n = await this.sendEncryptedRequest(e), r = (await this.decryptResponseMessage(n)).result;
		if ("error" in r) throw r.error;
		return r.value;
	}
	async cleanup() {
		this.storage.clear(), await this.keyManager.clear(), this.accounts = [], this.chain = { id: this.metadata.appChainIds?.[0] ?? 1 };
	}
	async handleSwitchChainRequest(e) {
		let t = e.params;
		if (!t || !t[0]?.chainId) throw S.rpc.invalidParams();
		let n = R(t[0].chainId);
		if (this.updateChain(n)) return null;
		let r = await this.sendRequestToPopup(e);
		return r === null && this.updateChain(n), r;
	}
	async sendEncryptedRequest(e) {
		let t = await this.keyManager.getSharedSecret();
		if (!t) throw S.provider.unauthorized("No valid session found, try requestAccounts before other methods");
		let n = await ke({
			action: e,
			chainId: this.chain.id
		}, t), r = await this.createRequestMessage({ encrypted: n });
		return this.communicator.postRequestAndWaitForResponse(r);
	}
	async createRequestMessage(e) {
		let t = await De("public", await this.keyManager.getOwnPublicKey());
		return {
			id: crypto.randomUUID(),
			sender: t,
			content: e,
			timestamp: /* @__PURE__ */ new Date()
		};
	}
	async decryptResponseMessage(e) {
		let t = e.content;
		if ("failure" in t) throw t.failure;
		let n = await this.keyManager.getSharedSecret();
		if (!n) throw S.provider.unauthorized("Invalid session");
		let r = await Ae(t.encrypted, n), i = r.data?.chains;
		if (i) {
			let e = Object.entries(i).map(([e, t]) => ({
				id: Number(e),
				rpcUrl: t
			}));
			this.storage.storeObject(ze, e), this.updateChain(this.chain.id, e);
		}
		let a = r.data?.capabilities;
		return a && this.storage.storeObject(Be, a), r;
	}
	updateChain(e, t) {
		var n;
		let r = (t ?? this.storage.loadObject(ze))?.find((t) => t.id === e);
		return r ? (r !== this.chain && (this.chain = r, this.storage.storeObject(Re, r), (n = this.callback) == null || n.call(this, "chainChanged", M(r.id))), !0) : !1;
	}
}, He = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.output = e.exists = e.hash = e.bytes = e.bool = e.number = e.isBytes = void 0;
	function t(e) {
		if (!Number.isSafeInteger(e) || e < 0) throw Error(`positive integer expected, not ${e}`);
	}
	e.number = t;
	function n(e) {
		if (typeof e != "boolean") throw Error(`boolean expected, not ${e}`);
	}
	e.bool = n;
	function r(e) {
		return e instanceof Uint8Array || typeof e == "object" && !!e && e.constructor.name === "Uint8Array";
	}
	e.isBytes = r;
	function i(e, ...t) {
		if (!r(e)) throw Error("Uint8Array expected");
		if (t.length > 0 && !t.includes(e.length)) throw Error(`Uint8Array expected of length ${t}, not of length=${e.length}`);
	}
	e.bytes = i;
	function a(e) {
		if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.wrapConstructor");
		t(e.outputLen), t(e.blockLen);
	}
	e.hash = a;
	function o(e, t = !0) {
		if (e.destroyed) throw Error("Hash instance has been destroyed");
		if (t && e.finished) throw Error("Hash#digest() has already been called");
	}
	e.exists = o;
	function s(e, t) {
		i(e);
		let n = t.outputLen;
		if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
	}
	e.output = s, e.default = {
		number: t,
		bool: n,
		bytes: i,
		hash: a,
		exists: o,
		output: s
	};
})), Ue = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.add5L = e.add5H = e.add4H = e.add4L = e.add3H = e.add3L = e.add = e.rotlBL = e.rotlBH = e.rotlSL = e.rotlSH = e.rotr32L = e.rotr32H = e.rotrBL = e.rotrBH = e.rotrSL = e.rotrSH = e.shrSL = e.shrSH = e.toBig = e.split = e.fromBig = void 0;
	var t = /* @__PURE__ */ BigInt(2 ** 32 - 1), n = /* @__PURE__ */ BigInt(32);
	function r(e, r = !1) {
		return r ? {
			h: Number(e & t),
			l: Number(e >> n & t)
		} : {
			h: Number(e >> n & t) | 0,
			l: Number(e & t) | 0
		};
	}
	e.fromBig = r;
	function i(e, t = !1) {
		let n = new Uint32Array(e.length), i = new Uint32Array(e.length);
		for (let a = 0; a < e.length; a++) {
			let { h: o, l: s } = r(e[a], t);
			[n[a], i[a]] = [o, s];
		}
		return [n, i];
	}
	e.split = i;
	var a = (e, t) => BigInt(e >>> 0) << n | BigInt(t >>> 0);
	e.toBig = a;
	var o = (e, t, n) => e >>> n;
	e.shrSH = o;
	var s = (e, t, n) => e << 32 - n | t >>> n;
	e.shrSL = s;
	var c = (e, t, n) => e >>> n | t << 32 - n;
	e.rotrSH = c;
	var l = (e, t, n) => e << 32 - n | t >>> n;
	e.rotrSL = l;
	var u = (e, t, n) => e << 64 - n | t >>> n - 32;
	e.rotrBH = u;
	var d = (e, t, n) => e >>> n - 32 | t << 64 - n;
	e.rotrBL = d;
	var f = (e, t) => t;
	e.rotr32H = f;
	var p = (e, t) => e;
	e.rotr32L = p;
	var m = (e, t, n) => e << n | t >>> 32 - n;
	e.rotlSH = m;
	var h = (e, t, n) => t << n | e >>> 32 - n;
	e.rotlSL = h;
	var g = (e, t, n) => t << n - 32 | e >>> 64 - n;
	e.rotlBH = g;
	var _ = (e, t, n) => e << n - 32 | t >>> 64 - n;
	e.rotlBL = _;
	function v(e, t, n, r) {
		let i = (t >>> 0) + (r >>> 0);
		return {
			h: e + n + (i / 2 ** 32 | 0) | 0,
			l: i | 0
		};
	}
	e.add = v;
	var y = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
	e.add3L = y;
	var b = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
	e.add3H = b;
	var ee = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
	e.add4L = ee;
	var x = (e, t, n, r, i) => t + n + r + i + (e / 2 ** 32 | 0) | 0;
	e.add4H = x;
	var te = (e, t, n, r, i) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (i >>> 0);
	e.add5L = te;
	var ne = (e, t, n, r, i, a) => t + n + r + i + a + (e / 2 ** 32 | 0) | 0;
	e.add5H = ne, e.default = {
		fromBig: r,
		split: i,
		toBig: a,
		shrSH: o,
		shrSL: s,
		rotrSH: c,
		rotrSL: l,
		rotrBH: u,
		rotrBL: d,
		rotr32H: f,
		rotr32L: p,
		rotlSH: m,
		rotlSL: h,
		rotlBH: g,
		rotlBL: _,
		add: v,
		add3L: y,
		add3H: b,
		add4L: ee,
		add4H: x,
		add5H: ne,
		add5L: te
	};
})), We = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.crypto = void 0, e.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
})), Ge = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.randomBytes = e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.checkOpts = e.Hash = e.concatBytes = e.toBytes = e.utf8ToBytes = e.asyncLoop = e.nextTick = e.hexToBytes = e.bytesToHex = e.byteSwap32 = e.byteSwapIfBE = e.byteSwap = e.isLE = e.rotl = e.rotr = e.createView = e.u32 = e.u8 = e.isBytes = void 0;
	var t = We(), n = He();
	e.isBytes = function(e) {
		return e instanceof Uint8Array || typeof e == "object" && !!e && e.constructor.name === "Uint8Array";
	}, e.u8 = (e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength), e.u32 = (e) => new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)), e.createView = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), e.rotr = (e, t) => e << 32 - t | e >>> t, e.rotl = (e, t) => e << t | e >>> 32 - t >>> 0, e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, e.byteSwap = (e) => e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255, e.byteSwapIfBE = e.isLE ? (e) => e : (t) => (0, e.byteSwap)(t), e.byteSwap32 = function(t) {
		for (let n = 0; n < t.length; n++) t[n] = (0, e.byteSwap)(t[n]);
	};
	var r = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
	e.bytesToHex = function(e) {
		(0, n.bytes)(e);
		let t = "";
		for (let n = 0; n < e.length; n++) t += r[e[n]];
		return t;
	};
	var i = {
		_0: 48,
		_9: 57,
		_A: 65,
		_F: 70,
		_a: 97,
		_f: 102
	};
	function a(e) {
		if (e >= i._0 && e <= i._9) return e - i._0;
		if (e >= i._A && e <= i._F) return e - (i._A - 10);
		if (e >= i._a && e <= i._f) return e - (i._a - 10);
	}
	e.hexToBytes = function(e) {
		if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
		let t = e.length, n = t / 2;
		if (t % 2) throw Error("padded hex string expected, got unpadded hex of length " + t);
		let r = new Uint8Array(n);
		for (let t = 0, i = 0; t < n; t++, i += 2) {
			let n = a(e.charCodeAt(i)), o = a(e.charCodeAt(i + 1));
			if (n === void 0 || o === void 0) {
				let t = e[i] + e[i + 1];
				throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
			}
			r[t] = n * 16 + o;
		}
		return r;
	}, e.nextTick = async () => {}, e.asyncLoop = async function(t, n, r) {
		let i = Date.now();
		for (let a = 0; a < t; a++) {
			r(a);
			let t = Date.now() - i;
			t >= 0 && t < n || (await (0, e.nextTick)(), i += t);
		}
	};
	function o(e) {
		if (typeof e != "string") throw Error(`utf8ToBytes expected string, got ${typeof e}`);
		return new Uint8Array(new TextEncoder().encode(e));
	}
	e.utf8ToBytes = o;
	function s(e) {
		return typeof e == "string" && (e = o(e)), (0, n.bytes)(e), e;
	}
	e.toBytes = s, e.concatBytes = function(...e) {
		let t = 0;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			(0, n.bytes)(i), t += i.length;
		}
		let r = new Uint8Array(t);
		for (let t = 0, n = 0; t < e.length; t++) {
			let i = e[t];
			r.set(i, n), n += i.length;
		}
		return r;
	}, e.Hash = class {
		clone() {
			return this._cloneInto();
		}
	};
	var c = {}.toString;
	e.checkOpts = function(e, t) {
		if (t !== void 0 && c.call(t) !== "[object Object]") throw Error("Options should be object or undefined");
		return Object.assign(e, t);
	}, e.wrapConstructor = function(e) {
		let t = (t) => e().update(s(t)).digest(), n = e();
		return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
	}, e.wrapConstructorWithOpts = function(e) {
		let t = (t, n) => e(n).update(s(t)).digest(), n = e({});
		return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
	}, e.wrapXOFConstructorWithOpts = function(e) {
		let t = (t, n) => e(n).update(s(t)).digest(), n = e({});
		return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (t) => e(t), t;
	}, e.randomBytes = function(e = 32) {
		if (t.crypto && typeof t.crypto.getRandomValues == "function") return t.crypto.getRandomValues(new Uint8Array(e));
		throw Error("crypto.getRandomValues must be defined");
	};
})), Ke = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.shake256 = e.shake128 = e.keccak_512 = e.keccak_384 = e.keccak_256 = e.keccak_224 = e.sha3_512 = e.sha3_384 = e.sha3_256 = e.sha3_224 = e.Keccak = e.keccakP = void 0;
	var t = He(), n = Ue(), r = Ge(), i = [], a = [], o = [], s = /* @__PURE__ */ BigInt(0), c = /* @__PURE__ */ BigInt(1), l = /* @__PURE__ */ BigInt(2), u = /* @__PURE__ */ BigInt(7), d = /* @__PURE__ */ BigInt(256), f = /* @__PURE__ */ BigInt(113);
	for (let e = 0, t = c, n = 1, r = 0; e < 24; e++) {
		[n, r] = [r, (2 * n + 3 * r) % 5], i.push(2 * (5 * r + n)), a.push((e + 1) * (e + 2) / 2 % 64);
		let p = s;
		for (let e = 0; e < 7; e++) t = (t << c ^ (t >> u) * f) % d, t & l && (p ^= c << (c << /* @__PURE__ */ BigInt(e)) - c);
		o.push(p);
	}
	var [p, m] = /* @__PURE__ */ (0, n.split)(o, !0), h = (e, t, r) => r > 32 ? (0, n.rotlBH)(e, t, r) : (0, n.rotlSH)(e, t, r), g = (e, t, r) => r > 32 ? (0, n.rotlBL)(e, t, r) : (0, n.rotlSL)(e, t, r);
	function _(e, t = 24) {
		let n = /* @__PURE__ */ new Uint32Array(10);
		for (let r = 24 - t; r < 24; r++) {
			for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
			for (let t = 0; t < 10; t += 2) {
				let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = h(a, o, 1) ^ n[r], c = g(a, o, 1) ^ n[r + 1];
				for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
			}
			let t = e[2], o = e[3];
			for (let n = 0; n < 24; n++) {
				let r = a[n], s = h(t, o, r), c = g(t, o, r), l = i[n];
				t = e[l], o = e[l + 1], e[l] = s, e[l + 1] = c;
			}
			for (let t = 0; t < 50; t += 10) {
				for (let r = 0; r < 10; r++) n[r] = e[t + r];
				for (let r = 0; r < 10; r++) e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
			}
			e[0] ^= p[r], e[1] ^= m[r];
		}
		n.fill(0);
	}
	e.keccakP = _;
	var v = class e extends r.Hash {
		constructor(e, n, i, a = !1, o = 24) {
			if (super(), this.blockLen = e, this.suffix = n, this.outputLen = i, this.enableXOF = a, this.rounds = o, this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, (0, t.number)(i), 0 >= this.blockLen || this.blockLen >= 200) throw Error("Sha3 supports only keccak-f1600 function");
			this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = (0, r.u32)(this.state);
		}
		keccak() {
			r.isLE || (0, r.byteSwap32)(this.state32), _(this.state32, this.rounds), r.isLE || (0, r.byteSwap32)(this.state32), this.posOut = 0, this.pos = 0;
		}
		update(e) {
			(0, t.exists)(this);
			let { blockLen: n, state: i } = this;
			e = (0, r.toBytes)(e);
			let a = e.length;
			for (let t = 0; t < a;) {
				let r = Math.min(n - this.pos, a - t);
				for (let n = 0; n < r; n++) i[this.pos++] ^= e[t++];
				this.pos === n && this.keccak();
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
			(0, t.exists)(this, !1), (0, t.bytes)(e), this.finish();
			let n = this.state, { blockLen: r } = this;
			for (let t = 0, i = e.length; t < i;) {
				this.posOut >= r && this.keccak();
				let a = Math.min(r - this.posOut, i - t);
				e.set(n.subarray(this.posOut, this.posOut + a), t), this.posOut += a, t += a;
			}
			return e;
		}
		xofInto(e) {
			if (!this.enableXOF) throw Error("XOF is not possible for this instance");
			return this.writeInto(e);
		}
		xof(e) {
			return (0, t.number)(e), this.xofInto(new Uint8Array(e));
		}
		digestInto(e) {
			if ((0, t.output)(e, this), this.finished) throw Error("digest() was already called");
			return this.writeInto(e), this.destroy(), e;
		}
		digest() {
			return this.digestInto(new Uint8Array(this.outputLen));
		}
		destroy() {
			this.destroyed = !0, this.state.fill(0);
		}
		_cloneInto(t) {
			let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
			return t ||= new e(n, r, i, o, a), t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.destroyed = this.destroyed, t;
		}
	};
	e.Keccak = v;
	var y = (e, t, n) => (0, r.wrapConstructor)(() => new v(t, e, n));
	e.sha3_224 = y(6, 144, 28), e.sha3_256 = y(6, 136, 32), e.sha3_384 = y(6, 104, 48), e.sha3_512 = y(6, 72, 64), e.keccak_224 = y(1, 144, 28), e.keccak_256 = y(1, 136, 32), e.keccak_384 = y(1, 104, 48), e.keccak_512 = y(1, 72, 64);
	var b = (e, t, n) => (0, r.wrapXOFConstructorWithOpts)((r = {}) => new v(t, e, r.dkLen === void 0 ? n : r.dkLen, !0));
	e.shake128 = b(31, 168, 16), e.shake256 = b(31, 136, 32);
})), qe = /* @__PURE__ */ t(((e, t) => {
	n();
	var { keccak_256: i } = Ke();
	function a(e) {
		return r.allocUnsafe(e).fill(0);
	}
	function o(e) {
		return e.toString(2).length;
	}
	function s(e, t) {
		let n = e.toString(16);
		n.length % 2 != 0 && (n = "0" + n);
		let i = n.match(/.{1,2}/g).map((e) => parseInt(e, 16));
		for (; i.length < t;) i.unshift(0);
		return r.from(i);
	}
	function c(e, t) {
		let n = e < 0n, r;
		if (n) {
			let n = (1n << BigInt(t)) - 1n;
			r = (~e & n) + 1n;
		} else r = e;
		return r &= (1n << BigInt(t)) - 1n, r;
	}
	function l(e, t, n) {
		let r = a(t);
		return e = d(e), n ? e.length < t ? (e.copy(r), r) : e.slice(0, t) : e.length < t ? (e.copy(r, t - e.length), r) : e.slice(-t);
	}
	function u(e, t) {
		return l(e, t, !0);
	}
	function d(e) {
		if (!r.isBuffer(e)) {
			if (Array.isArray(e)) e = r.from(e);
			else if (typeof e == "string") e = h(e) ? r.from(m(g(e)), "hex") : r.from(e);
			else if (typeof e == "number") e = intToBuffer(e);
			else if (e == null) e = r.allocUnsafe(0);
			else if (typeof e == "bigint") e = s(e);
			else if (e.toArray) e = r.from(e.toArray());
			else throw Error("invalid type");
		}
		return e;
	}
	function f(e) {
		return e = d(e), "0x" + e.toString("hex");
	}
	function p(e, t) {
		if (e = d(e), t ||= 256, t !== 256) throw Error("unsupported");
		return r.from(i(new Uint8Array(e)));
	}
	function m(e) {
		return e.length % 2 ? "0" + e : e;
	}
	function h(e) {
		return typeof e == "string" && e.match(/^0x[0-9A-Fa-f]*$/);
	}
	function g(e) {
		return typeof e == "string" && e.startsWith("0x") ? e.slice(2) : e;
	}
	t.exports = {
		zeros: a,
		setLength: l,
		setLengthRight: u,
		isHexString: h,
		stripHexPrefix: g,
		toBuffer: d,
		bufferToHex: f,
		keccak: p,
		bitLengthFromBigInt: o,
		bufferBEFromBigInt: s,
		twosFromBigInt: c
	};
})), Je = /* @__PURE__ */ t(((e, t) => {
	n();
	var i = qe();
	function a(e) {
		return e.startsWith("int[") ? "int256" + e.slice(3) : e === "int" ? "int256" : e.startsWith("uint[") ? "uint256" + e.slice(4) : e === "uint" ? "uint256" : e.startsWith("fixed[") ? "fixed128x128" + e.slice(5) : e === "fixed" ? "fixed128x128" : e.startsWith("ufixed[") ? "ufixed128x128" + e.slice(6) : e === "ufixed" ? "ufixed128x128" : e;
	}
	function o(e) {
		return Number.parseInt(/^\D+(\d+)$/.exec(e)[1], 10);
	}
	function s(e) {
		var t = /^\D+(\d+)x(\d+)$/.exec(e);
		return [Number.parseInt(t[1], 10), Number.parseInt(t[2], 10)];
	}
	function c(e) {
		var t = e.match(/(.*)\[(.*?)\]$/);
		return t ? t[2] === "" ? "dynamic" : Number.parseInt(t[2], 10) : null;
	}
	function l(e) {
		var t = typeof e;
		if (t === "string" || t === "number") return BigInt(e);
		if (t === "bigint") return e;
		throw Error("Argument is not a number");
	}
	function u(e, t) {
		var n, a, d, p;
		if (e === "address") return u("uint160", l(t));
		if (e === "bool") return u("uint8", +!!t);
		if (e === "string") return u("bytes", new r(t, "utf8"));
		if (f(e)) {
			if (t.length === void 0) throw Error("Not an array?");
			if (n = c(e), n !== "dynamic" && n !== 0 && t.length > n) throw Error("Elements exceed array size: " + n);
			for (p in d = [], e = e.slice(0, e.lastIndexOf("[")), typeof t == "string" && (t = JSON.parse(t)), t) d.push(u(e, t[p]));
			if (n === "dynamic") {
				var m = u("uint256", t.length);
				d.unshift(m);
			}
			return r.concat(d);
		}
		if (e === "bytes") return t = new r(t), d = r.concat([u("uint256", t.length), t]), t.length % 32 != 0 && (d = r.concat([d, i.zeros(32 - t.length % 32)])), d;
		if (e.startsWith("bytes")) {
			if (n = o(e), n < 1 || n > 32) throw Error("Invalid bytes<N> width: " + n);
			return i.setLengthRight(t, 32);
		}
		if (e.startsWith("uint")) {
			if (n = o(e), n % 8 || n < 8 || n > 256) throw Error("Invalid uint<N> width: " + n);
			a = l(t);
			let r = i.bitLengthFromBigInt(a);
			if (r > n) throw Error("Supplied uint exceeds width: " + n + " vs " + r);
			if (a < 0) throw Error("Supplied uint is negative");
			return i.bufferBEFromBigInt(a, 32);
		}
		if (e.startsWith("int")) {
			if (n = o(e), n % 8 || n < 8 || n > 256) throw Error("Invalid int<N> width: " + n);
			a = l(t);
			let r = i.bitLengthFromBigInt(a);
			if (r > n) throw Error("Supplied int exceeds width: " + n + " vs " + r);
			let s = i.twosFromBigInt(a, 256);
			return i.bufferBEFromBigInt(s, 32);
		}
		if (e.startsWith("ufixed")) {
			if (n = s(e), a = l(t), a < 0) throw Error("Supplied ufixed is negative");
			return u("uint256", a * BigInt(2) ** BigInt(n[1]));
		}
		if (e.startsWith("fixed")) return n = s(e), u("int256", l(t) * BigInt(2) ** BigInt(n[1]));
		throw Error("Unsupported or invalid type: " + e);
	}
	function d(e) {
		return e === "string" || e === "bytes" || c(e) === "dynamic";
	}
	function f(e) {
		return e.lastIndexOf("]") === e.length - 1;
	}
	function p(e, t) {
		var n = [], i = [], o = 32 * e.length;
		for (var s in e) {
			var c = a(e[s]), l = u(c, t[s]);
			d(c) ? (n.push(u("uint256", o)), i.push(l), o += l.length) : n.push(l);
		}
		return r.concat(n.concat(i));
	}
	function m(e, t) {
		if (e.length !== t.length) throw Error("Number of types are not matching the values");
		for (var n, s, c = [], u = 0; u < e.length; u++) {
			var d = a(e[u]), f = t[u];
			if (d === "bytes") c.push(f);
			else if (d === "string") c.push(new r(f, "utf8"));
			else if (d === "bool") c.push(new r(f ? "01" : "00", "hex"));
			else if (d === "address") c.push(i.setLength(f, 20));
			else if (d.startsWith("bytes")) {
				if (n = o(d), n < 1 || n > 32) throw Error("Invalid bytes<N> width: " + n);
				c.push(i.setLengthRight(f, n));
			} else if (d.startsWith("uint")) {
				if (n = o(d), n % 8 || n < 8 || n > 256) throw Error("Invalid uint<N> width: " + n);
				s = l(f);
				let e = i.bitLengthFromBigInt(s);
				if (e > n) throw Error("Supplied uint exceeds width: " + n + " vs " + e);
				c.push(i.bufferBEFromBigInt(s, n / 8));
			} else if (d.startsWith("int")) {
				if (n = o(d), n % 8 || n < 8 || n > 256) throw Error("Invalid int<N> width: " + n);
				s = l(f);
				let e = i.bitLengthFromBigInt(s);
				if (e > n) throw Error("Supplied int exceeds width: " + n + " vs " + e);
				let t = i.twosFromBigInt(s, n);
				c.push(i.bufferBEFromBigInt(t, n / 8));
			} else throw Error("Unsupported or invalid type: " + d);
		}
		return r.concat(c);
	}
	function h(e, t) {
		return i.keccak(m(e, t));
	}
	t.exports = {
		rawEncode: p,
		solidityPack: m,
		soliditySHA3: h
	};
})), Ye = /* @__PURE__ */ t(((e, t) => {
	n();
	var i = qe(), a = Je(), o = {
		type: "object",
		properties: {
			types: {
				type: "object",
				additionalProperties: {
					type: "array",
					items: {
						type: "object",
						properties: {
							name: { type: "string" },
							type: { type: "string" }
						},
						required: ["name", "type"]
					}
				}
			},
			primaryType: { type: "string" },
			domain: { type: "object" },
			message: { type: "object" }
		},
		required: [
			"types",
			"primaryType",
			"domain",
			"message"
		]
	}, s = {
		encodeData(e, t, n, o = !0) {
			let s = ["bytes32"], c = [this.hashType(e, n)];
			if (o) {
				let l = (e, t, s) => {
					if (n[t] !== void 0) return ["bytes32", s == null ? "0x0000000000000000000000000000000000000000000000000000000000000000" : i.keccak(this.encodeData(t, s, n, o))];
					if (s === void 0) throw Error(`missing value for field ${e} of type ${t}`);
					if (t === "bytes") return ["bytes32", i.keccak(s)];
					if (t === "string") return typeof s == "string" && (s = r.from(s, "utf8")), ["bytes32", i.keccak(s)];
					if (t.lastIndexOf("]") === t.length - 1) {
						let n = t.slice(0, t.lastIndexOf("[")), r = s.map((t) => l(e, n, t));
						return ["bytes32", i.keccak(a.rawEncode(r.map(([e]) => e), r.map(([, e]) => e)))];
					}
					return [t, s];
				};
				for (let r of n[e]) {
					let [e, n] = l(r.name, r.type, t[r.name]);
					s.push(e), c.push(n);
				}
			} else for (let a of n[e]) {
				let e = t[a.name];
				if (e !== void 0) {
					if (a.type === "bytes") s.push("bytes32"), e = i.keccak(e), c.push(e);
					else if (a.type === "string") s.push("bytes32"), typeof e == "string" && (e = r.from(e, "utf8")), e = i.keccak(e), c.push(e);
					else if (n[a.type] !== void 0) s.push("bytes32"), e = i.keccak(this.encodeData(a.type, e, n, o)), c.push(e);
					else if (a.type.lastIndexOf("]") === a.type.length - 1) throw Error("Arrays currently unimplemented in encodeData");
					else s.push(a.type), c.push(e);
				}
			}
			return a.rawEncode(s, c);
		},
		encodeType(e, t) {
			let n = "", r = this.findTypeDependencies(e, t).filter((t) => t !== e);
			r = [e].concat(r.sort());
			for (let e of r) {
				if (!t[e]) throw Error("No type definition specified: " + e);
				n += e + "(" + t[e].map(({ name: e, type: t }) => t + " " + e).join(",") + ")";
			}
			return n;
		},
		findTypeDependencies(e, t, n = []) {
			if (e = e.match(/^\w*/)[0], n.includes(e) || t[e] === void 0) return n;
			n.push(e);
			for (let r of t[e]) for (let e of this.findTypeDependencies(r.type, t, n)) !n.includes(e) && n.push(e);
			return n;
		},
		hashStruct(e, t, n, r = !0) {
			return i.keccak(this.encodeData(e, t, n, r));
		},
		hashType(e, t) {
			return i.keccak(this.encodeType(e, t));
		},
		sanitizeData(e) {
			let t = {};
			for (let n in o.properties) e[n] && (t[n] = e[n]);
			return t.types &&= Object.assign({ EIP712Domain: [] }, t.types), t;
		},
		hash(e, t = !0) {
			let n = this.sanitizeData(e), a = [r.from("1901", "hex")];
			return a.push(this.hashStruct("EIP712Domain", n.domain, n.types, t)), n.primaryType !== "EIP712Domain" && a.push(this.hashStruct(n.primaryType, n.message, n.types, t)), i.keccak(r.concat(a));
		}
	};
	t.exports = {
		TYPED_MESSAGE_SCHEMA: o,
		TypedDataUtils: s,
		hashForSignTypedDataLegacy: function(e) {
			return c(e.data);
		},
		hashForSignTypedData_v3: function(e) {
			return s.hash(e.data, !1);
		},
		hashForSignTypedData_v4: function(e) {
			return s.hash(e.data);
		}
	};
	function c(e) {
		let t = /* @__PURE__ */ Error("Expect argument to be non-empty array");
		if (typeof e != "object" || !e.length) throw t;
		let n = e.map(function(e) {
			return e.type === "bytes" ? i.toBuffer(e.value) : e.value;
		}), r = e.map(function(e) {
			return e.type;
		}), o = e.map(function(e) {
			if (!e.name) throw t;
			return e.type + " " + e.name;
		});
		return a.soliditySHA3(["bytes32", "bytes32"], [a.soliditySHA3(Array(e.length).fill("string"), o), a.soliditySHA3(r, n)]);
	}
})), Xe = "walletUsername", G = "Addresses", Ze = "AppVersion";
// node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/type/Web3Response.js
function K(e) {
	return e.errorMessage !== void 0;
}
// node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/connection/WalletLinkCipher.js
var Qe = class {
	constructor(e) {
		this.secret = e;
	}
	async encrypt(e) {
		let t = this.secret;
		if (t.length !== 64) throw Error("secret must be 256 bits");
		let n = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), r = await crypto.subtle.importKey("raw", k(t), { name: "aes-gcm" }, !1, ["encrypt", "decrypt"]), i = new TextEncoder(), a = await window.crypto.subtle.encrypt({
			name: "AES-GCM",
			iv: n
		}, r, i.encode(e)), o = a.slice(a.byteLength - 16), s = a.slice(0, a.byteLength - 16), c = new Uint8Array(o), l = new Uint8Array(s);
		return he(new Uint8Array([
			...n,
			...c,
			...l
		]));
	}
	async decrypt(e) {
		let t = this.secret;
		if (t.length !== 64) throw Error("secret must be 256 bits");
		return new Promise((n, r) => {
			(async function() {
				let i = await crypto.subtle.importKey("raw", k(t), { name: "aes-gcm" }, !1, ["encrypt", "decrypt"]), a = k(e), o = a.slice(0, 12), s = a.slice(12, 28), c = a.slice(28), l = new Uint8Array([...c, ...s]), u = {
					name: "AES-GCM",
					iv: new Uint8Array(o)
				};
				try {
					let e = await window.crypto.subtle.decrypt(u, i, l);
					n(new TextDecoder().decode(e));
				} catch (e) {
					r(e);
				}
			})();
		});
	}
}, $e = class {
	constructor(e, t, n) {
		this.linkAPIUrl = e, this.sessionId = t;
		let r = `${t}:${n}`;
		this.auth = `Basic ${btoa(r)}`;
	}
	async markUnseenEventsAsSeen(e) {
		return Promise.all(e.map((e) => fetch(`${this.linkAPIUrl}/events/${e.eventId}/seen`, {
			method: "POST",
			headers: { Authorization: this.auth }
		}))).catch((e) => console.error("Unabled to mark event as failed:", e));
	}
	async fetchUnseenEvents() {
		let e = await fetch(`${this.linkAPIUrl}/events?unseen=true`, { headers: { Authorization: this.auth } });
		if (e.ok) {
			let { events: t, error: n } = await e.json();
			if (n) throw Error(`Check unseen events failed: ${n}`);
			let r = t?.filter((e) => e.event === "Web3Response").map((e) => ({
				type: "Event",
				sessionId: this.sessionId,
				eventId: e.id,
				event: e.event,
				data: e.data
			})) ?? [];
			return this.markUnseenEventsAsSeen(r), r;
		}
		throw Error(`Check unseen events failed: ${e.status}`);
	}
}, q;
(function(e) {
	e[e.DISCONNECTED = 0] = "DISCONNECTED", e[e.CONNECTING = 1] = "CONNECTING", e[e.CONNECTED = 2] = "CONNECTED";
})(q ||= {});
var et = class {
	setConnectionStateListener(e) {
		this.connectionStateListener = e;
	}
	setIncomingDataListener(e) {
		this.incomingDataListener = e;
	}
	constructor(e, t = WebSocket) {
		this.WebSocketClass = t, this.webSocket = null, this.pendingData = [], this.url = e.replace(/^http/, "ws");
	}
	async connect() {
		if (this.webSocket) throw Error("webSocket object is not null");
		return new Promise((e, t) => {
			var n;
			let r;
			try {
				this.webSocket = r = new this.WebSocketClass(this.url);
			} catch (e) {
				t(e);
				return;
			}
			(n = this.connectionStateListener) == null || n.call(this, q.CONNECTING), r.onclose = (e) => {
				var n;
				this.clearWebSocket(), t(/* @__PURE__ */ Error(`websocket error ${e.code}: ${e.reason}`)), (n = this.connectionStateListener) == null || n.call(this, q.DISCONNECTED);
			}, r.onopen = (t) => {
				var n;
				e(), (n = this.connectionStateListener) == null || n.call(this, q.CONNECTED), this.pendingData.length > 0 && ([...this.pendingData].forEach((e) => this.sendData(e)), this.pendingData = []);
			}, r.onmessage = (e) => {
				var t, n;
				if (e.data === "h") (t = this.incomingDataListener) == null || t.call(this, { type: "Heartbeat" });
				else try {
					let t = JSON.parse(e.data);
					(n = this.incomingDataListener) == null || n.call(this, t);
				} catch {}
			};
		});
	}
	disconnect() {
		var e;
		let { webSocket: t } = this;
		if (t) {
			this.clearWebSocket(), (e = this.connectionStateListener) == null || e.call(this, q.DISCONNECTED), this.connectionStateListener = void 0, this.incomingDataListener = void 0;
			try {
				t.close();
			} catch {}
		}
	}
	sendData(e) {
		let { webSocket: t } = this;
		t ? t.send(e) : (this.pendingData.push(e), this.connect());
	}
	clearWebSocket() {
		let { webSocket: e } = this;
		e && (this.webSocket = null, e.onclose = null, e.onerror = null, e.onmessage = null, e.onopen = null);
	}
}, tt = 1e4, nt = 6e4, rt = class {
	constructor({ session: e, linkAPIUrl: t, listener: n }) {
		this.destroyed = !1, this.lastHeartbeatResponse = 0, this.nextReqId = D(1), this._connected = !1, this._linked = !1, this.shouldFetchUnseenEventsOnConnect = !1, this.requestResolutions = /* @__PURE__ */ new Map(), this.handleSessionMetadataUpdated = (e) => {
			e && (/* @__PURE__ */ new Map([
				["__destroyed", this.handleDestroyed],
				["EthereumAddress", this.handleAccountUpdated],
				["WalletUsername", this.handleWalletUsernameUpdated],
				["AppVersion", this.handleAppVersionUpdated],
				["ChainId", (t) => e.JsonRpcUrl && this.handleChainUpdated(t, e.JsonRpcUrl)]
			])).forEach((t, n) => {
				let r = e[n];
				r !== void 0 && t(r);
			});
		}, this.handleDestroyed = (e) => {
			var t;
			e === "1" && ((t = this.listener) == null || t.resetAndReload());
		}, this.handleAccountUpdated = async (e) => {
			var t;
			let n = await this.cipher.decrypt(e);
			(t = this.listener) == null || t.accountUpdated(n);
		}, this.handleMetadataUpdated = async (e, t) => {
			var n;
			let r = await this.cipher.decrypt(t);
			(n = this.listener) == null || n.metadataUpdated(e, r);
		}, this.handleWalletUsernameUpdated = async (e) => {
			this.handleMetadataUpdated(Xe, e);
		}, this.handleAppVersionUpdated = async (e) => {
			this.handleMetadataUpdated(Ze, e);
		}, this.handleChainUpdated = async (e, t) => {
			var n;
			let r = await this.cipher.decrypt(e), i = await this.cipher.decrypt(t);
			(n = this.listener) == null || n.chainUpdated(r, i);
		}, this.session = e, this.cipher = new Qe(e.secret), this.listener = n;
		let r = new et(`${t}/rpc`, WebSocket);
		r.setConnectionStateListener(async (e) => {
			let t = !1;
			switch (e) {
				case q.DISCONNECTED:
					if (!this.destroyed) {
						let e = async () => {
							await new Promise((e) => setTimeout(e, 5e3)), this.destroyed || r.connect().catch(() => {
								e();
							});
						};
						e();
					}
					break;
				case q.CONNECTED:
					t = await this.handleConnected(), this.updateLastHeartbeat(), setInterval(() => {
						this.heartbeat();
					}, tt), this.shouldFetchUnseenEventsOnConnect && this.fetchUnseenEventsAPI();
					break;
				case q.CONNECTING:
			}
			this.connected !== t && (this.connected = t);
		}), r.setIncomingDataListener((e) => {
			var t;
			switch (e.type) {
				case "Heartbeat":
					this.updateLastHeartbeat();
					return;
				case "IsLinkedOK":
				case "Linked": {
					let t = e.type === "IsLinkedOK" ? e.linked : void 0;
					this.linked = t || e.onlineGuests > 0;
					break;
				}
				case "GetSessionConfigOK":
				case "SessionConfigUpdated":
					this.handleSessionMetadataUpdated(e.metadata);
					break;
				case "Event": this.handleIncomingEvent(e);
			}
			e.id !== void 0 && ((t = this.requestResolutions.get(e.id)) == null || t(e));
		}), this.ws = r, this.http = new $e(t, e.id, e.key);
	}
	connect() {
		if (this.destroyed) throw Error("instance is destroyed");
		this.ws.connect();
	}
	async destroy() {
		this.destroyed || (await this.makeRequest({
			type: "SetSessionConfig",
			id: D(this.nextReqId++),
			sessionId: this.session.id,
			metadata: { __destroyed: "1" }
		}, { timeout: 1e3 }), this.destroyed = !0, this.ws.disconnect(), this.listener = void 0);
	}
	get connected() {
		return this._connected;
	}
	set connected(e) {
		this._connected = e;
	}
	get linked() {
		return this._linked;
	}
	set linked(e) {
		var t, n;
		this._linked = e, e && ((t = this.onceLinked) == null || t.call(this)), (n = this.listener) == null || n.linkedUpdated(e);
	}
	setOnceLinked(e) {
		return new Promise((t) => {
			this.linked ? e().then(t) : this.onceLinked = () => {
				e().then(t), this.onceLinked = void 0;
			};
		});
	}
	async handleIncomingEvent(e) {
		var t;
		if (e.type !== "Event" || e.event !== "Web3Response") return;
		let n = await this.cipher.decrypt(e.data), r = JSON.parse(n);
		if (r.type !== "WEB3_RESPONSE") return;
		let { id: i, response: a } = r;
		(t = this.listener) == null || t.handleWeb3ResponseMessage(i, a);
	}
	async checkUnseenEvents() {
		if (!this.connected) this.shouldFetchUnseenEventsOnConnect = !0;
		else {
			await new Promise((e) => setTimeout(e, 250));
			try {
				await this.fetchUnseenEventsAPI();
			} catch (e) {
				console.error("Unable to check for unseen events", e);
			}
		}
	}
	async fetchUnseenEventsAPI() {
		this.shouldFetchUnseenEventsOnConnect = !1, (await this.http.fetchUnseenEvents()).forEach((e) => this.handleIncomingEvent(e));
	}
	async publishEvent(e, t, n = !1) {
		let r = await this.cipher.encrypt(JSON.stringify(Object.assign(Object.assign({}, t), {
			origin: location.origin,
			location: location.href,
			relaySource: "coinbaseWalletExtension" in window && window.coinbaseWalletExtension ? "injected_sdk" : "sdk"
		}))), i = {
			type: "PublishEvent",
			id: D(this.nextReqId++),
			sessionId: this.session.id,
			event: e,
			data: r,
			callWebhook: n
		};
		return this.setOnceLinked(async () => {
			let e = await this.makeRequest(i);
			if (e.type === "Fail") throw Error(e.error || "failed to publish event");
			return e.eventId;
		});
	}
	sendData(e) {
		this.ws.sendData(JSON.stringify(e));
	}
	updateLastHeartbeat() {
		this.lastHeartbeatResponse = Date.now();
	}
	heartbeat() {
		if (Date.now() - this.lastHeartbeatResponse > tt * 2) this.ws.disconnect();
		else try {
			this.ws.sendData("h");
		} catch {}
	}
	async makeRequest(e, t = { timeout: nt }) {
		let n = e.id;
		this.sendData(e);
		let r;
		return Promise.race([new Promise((e, i) => {
			r = window.setTimeout(() => {
				i(/* @__PURE__ */ Error(`request ${n} timed out`));
			}, t.timeout);
		}), new Promise((e) => {
			this.requestResolutions.set(n, (t) => {
				clearTimeout(r), e(t), this.requestResolutions.delete(n);
			});
		})]);
	}
	async handleConnected() {
		return (await this.makeRequest({
			type: "HostSession",
			id: D(this.nextReqId++),
			sessionId: this.session.id,
			sessionKey: this.session.key
		})).type !== "Fail" && (this.sendData({
			type: "IsLinked",
			id: D(this.nextReqId++),
			sessionId: this.session.id
		}), this.sendData({
			type: "GetSessionConfig",
			id: D(this.nextReqId++),
			sessionId: this.session.id
		}), !0);
	}
}, it = class {
	constructor() {
		this._nextRequestId = 0, this.callbacks = /* @__PURE__ */ new Map();
	}
	makeRequestId() {
		this._nextRequestId = (this._nextRequestId + 1) % 0x7fffffff;
		let e = this._nextRequestId, t = ve(e.toString(16));
		return this.callbacks.get(t) && this.callbacks.delete(t), e;
	}
};
// node_modules/@noble/hashes/esm/_assert.js
function at(e) {
	return e instanceof Uint8Array || typeof e == "object" && !!e && e.constructor.name === "Uint8Array";
}
function ot(e, ...t) {
	if (!at(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error(`Uint8Array expected of length ${t}, not of length=${e.length}`);
}
function st(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function ct(e, t) {
	ot(e);
	let n = t.outputLen;
	if (e.length < n) throw Error(`digestInto() expects output buffer of length at least ${n}`);
}
// node_modules/@noble/hashes/esm/utils.js
var lt = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), J = (e, t) => e << 32 - t | e >>> t;
new Uint8Array(new Uint32Array([287454020]).buffer)[0];
var ut = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function dt(e) {
	ot(e);
	let t = "";
	for (let n = 0; n < e.length; n++) t += ut[e[n]];
	return t;
}
function ft(e) {
	if (typeof e != "string") throw Error(`utf8ToBytes expected string, got ${typeof e}`);
	return new Uint8Array(new TextEncoder().encode(e));
}
function pt(e) {
	return typeof e == "string" && (e = ft(e)), ot(e), e;
}
var mt = class {
	clone() {
		return this._cloneInto();
	}
};
({}).toString;
function ht(e) {
	let t = (t) => e().update(pt(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
// node_modules/@noble/hashes/esm/_md.js
function gt(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
var _t = (e, t, n) => e & t ^ ~e & n, vt = (e, t, n) => e & t ^ e & n ^ t & n, yt = class extends mt {
	constructor(e, t, n, r) {
		super(), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = lt(this.buffer);
	}
	update(e) {
		st(this);
		let { view: t, buffer: n, blockLen: r } = this;
		e = pt(e);
		let i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = lt(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		st(this), ct(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, this.buffer.subarray(a).fill(0), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		gt(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = lt(e), s = this.outputLen;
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
		return e.length = r, e.pos = o, e.finished = i, e.destroyed = a, r % t && e.buffer.set(n), e;
	}
}, bt = /* @__PURE__ */ new Uint32Array([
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
]), Y = /* @__PURE__ */ new Uint32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), X = /* @__PURE__ */ new Uint32Array(64), xt = class extends yt {
	constructor() {
		super(64, 32, 8, !1), this.A = Y[0] | 0, this.B = Y[1] | 0, this.C = Y[2] | 0, this.D = Y[3] | 0, this.E = Y[4] | 0, this.F = Y[5] | 0, this.G = Y[6] | 0, this.H = Y[7] | 0;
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
		for (let n = 0; n < 16; n++, t += 4) X[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = X[e - 15], n = X[e - 2], r = J(t, 7) ^ J(t, 18) ^ t >>> 3, i = J(n, 17) ^ J(n, 19) ^ n >>> 10;
			X[e] = i + X[e - 7] + r + X[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = J(o, 6) ^ J(o, 11) ^ J(o, 25), u = l + t + _t(o, s, c) + bt[e] + X[e] | 0, d = (J(n, 2) ^ J(n, 13) ^ J(n, 22)) + vt(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		X.fill(0);
	}
	destroy() {
		this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
	}
}, St = /* @__PURE__ */ ht(() => new xt()), Ct = "session:id", wt = "session:secret", Tt = "session:linked", Et = class e {
	constructor(e, t, n, r = !1) {
		this.storage = e, this.id = t, this.secret = n, this.key = dt(St(`${t}, ${n} WalletLink`)), this._linked = !!r;
	}
	static create(t) {
		let n = O(16), r = O(32);
		return new e(t, n, r).save();
	}
	static load(t) {
		let n = t.getItem(Ct), r = t.getItem(Tt), i = t.getItem(wt);
		return n && i ? new e(t, n, i, r === "1") : null;
	}
	get linked() {
		return this._linked;
	}
	set linked(e) {
		this._linked = e, this.persistLinked();
	}
	save() {
		return this.storage.setItem(Ct, this.id), this.storage.setItem(wt, this.secret), this.persistLinked(), this;
	}
	persistLinked() {
		this.storage.setItem(Tt, this._linked ? "1" : "0");
	}
};
// node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/util.js
function Dt() {
	try {
		return window.frameElement !== null;
	} catch {
		return !1;
	}
}
function Ot() {
	try {
		return Dt() && window.top ? window.top.location : window.location;
	} catch {
		return window.location;
	}
}
function kt() {
	return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test((window == null ? void 0 : window.navigator)?.userAgent);
}
function At() {
	return (window == null ? void 0 : window.matchMedia)?.call(window, "(prefers-color-scheme: dark)").matches ?? !1;
}
// node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/cssReset/cssReset-css.js
var jt = "@namespace svg \"http://www.w3.org/2000/svg\";.-cbwsdk-css-reset,.-cbwsdk-css-reset *{animation:none;animation-delay:0;animation-direction:normal;animation-duration:0;animation-fill-mode:none;animation-iteration-count:1;animation-name:none;animation-play-state:running;animation-timing-function:ease;backface-visibility:visible;background:0;background-attachment:scroll;background-clip:border-box;background-color:rgba(0,0,0,0);background-image:none;background-origin:padding-box;background-position:0 0;background-position-x:0;background-position-y:0;background-repeat:repeat;background-size:auto auto;border:0;border-style:none;border-width:medium;border-color:inherit;border-bottom:0;border-bottom-color:inherit;border-bottom-left-radius:0;border-bottom-right-radius:0;border-bottom-style:none;border-bottom-width:medium;border-collapse:separate;border-image:none;border-left:0;border-left-color:inherit;border-left-style:none;border-left-width:medium;border-radius:0;border-right:0;border-right-color:inherit;border-right-style:none;border-right-width:medium;border-spacing:0;border-top:0;border-top-color:inherit;border-top-left-radius:0;border-top-right-radius:0;border-top-style:none;border-top-width:medium;box-shadow:none;box-sizing:border-box;caption-side:top;clear:none;clip:auto;color:inherit;columns:auto;column-count:auto;column-fill:balance;column-gap:normal;column-rule:medium none currentColor;column-rule-color:currentColor;column-rule-style:none;column-rule-width:none;column-span:1;column-width:auto;counter-increment:none;counter-reset:none;direction:ltr;empty-cells:show;float:none;font:normal;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Helvetica Neue\",Arial,sans-serif;font-size:medium;font-style:normal;font-variant:normal;font-weight:normal;height:auto;hyphens:none;letter-spacing:normal;line-height:normal;list-style:none;list-style-image:none;list-style-position:outside;list-style-type:disc;margin:0;margin-bottom:0;margin-left:0;margin-right:0;margin-top:0;opacity:1;orphans:0;outline:0;outline-color:invert;outline-style:none;outline-width:medium;overflow:visible;overflow-x:visible;overflow-y:visible;padding:0;padding-bottom:0;padding-left:0;padding-right:0;padding-top:0;page-break-after:auto;page-break-before:auto;page-break-inside:auto;perspective:none;perspective-origin:50% 50%;pointer-events:auto;position:static;quotes:\"\\201C\" \"\\201D\" \"\\2018\" \"\\2019\";tab-size:8;table-layout:auto;text-align:inherit;text-align-last:auto;text-decoration:none;text-decoration-color:inherit;text-decoration-line:none;text-decoration-style:solid;text-indent:0;text-shadow:none;text-transform:none;transform:none;transform-style:flat;transition:none;transition-delay:0s;transition-duration:0s;transition-property:none;transition-timing-function:ease;unicode-bidi:normal;vertical-align:baseline;visibility:visible;white-space:normal;widows:0;word-spacing:normal;z-index:auto}.-cbwsdk-css-reset strong{font-weight:bold}.-cbwsdk-css-reset *{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Helvetica Neue\",Arial,sans-serif;line-height:1}.-cbwsdk-css-reset [class*=container]{margin:0;padding:0}.-cbwsdk-css-reset style{display:none}";
// node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/cssReset/cssReset.js
function Mt() {
	let e = document.createElement("style");
	e.type = "text/css", e.appendChild(document.createTextNode(jt)), document.documentElement.appendChild(e);
}
// node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/relay/ui/components/Snackbar/Snackbar-css.js
var Nt = ".-cbwsdk-css-reset .-gear-container{margin-left:16px !important;margin-right:9px !important;display:flex;align-items:center;justify-content:center;width:24px;height:24px;transition:opacity .25s}.-cbwsdk-css-reset .-gear-container *{user-select:none}.-cbwsdk-css-reset .-gear-container svg{opacity:0;position:absolute}.-cbwsdk-css-reset .-gear-icon{height:12px;width:12px;z-index:10000}.-cbwsdk-css-reset .-cbwsdk-snackbar{align-items:flex-end;display:flex;flex-direction:column;position:fixed;right:0;top:0;z-index:2147483647}.-cbwsdk-css-reset .-cbwsdk-snackbar *{user-select:none}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance{display:flex;flex-direction:column;margin:8px 16px 0 16px;overflow:visible;text-align:left;transform:translateX(0);transition:opacity .25s,transform .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header:hover .-gear-container svg{opacity:1}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header{display:flex;align-items:center;background:#fff;overflow:hidden;border:1px solid #e7ebee;box-sizing:border-box;border-radius:8px;cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header-cblogo{margin:8px 8px 8px 8px}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header *{cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-header-message{color:#000;font-size:13px;line-height:1.5;user-select:none}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu{background:#fff;transition:opacity .25s ease-in-out,transform .25s linear,visibility 0s;visibility:hidden;border:1px solid #e7ebee;box-sizing:border-box;border-radius:8px;opacity:0;flex-direction:column;padding-left:8px;padding-right:8px}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:last-child{margin-bottom:8px !important}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:hover{background:#f5f7f8;border-radius:6px;transition:background .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:hover span{color:#050f19;transition:color .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item:hover svg path{fill:#000;transition:fill .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item{visibility:inherit;height:35px;margin-top:8px;margin-bottom:0;display:flex;flex-direction:row;align-items:center;padding:8px;cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item *{visibility:inherit;cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover{background:rgba(223,95,103,.2);transition:background .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover *{cursor:pointer}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover svg path{fill:#df5f67;transition:fill .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-is-red:hover span{color:#df5f67;transition:color .25s}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-menu-item-info{color:#aaa;font-size:13px;margin:0 8px 0 32px;position:absolute}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-hidden{opacity:0;text-align:left;transform:translateX(25%);transition:opacity .5s linear}.-cbwsdk-css-reset .-cbwsdk-snackbar-instance-expanded .-cbwsdk-snackbar-instance-menu{opacity:1;display:flex;transform:translateY(8px);visibility:visible}", Pt = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEuNDkyIDEwLjQxOWE4LjkzIDguOTMgMCAwMTguOTMtOC45M2gxMS4xNjNhOC45MyA4LjkzIDAgMDE4LjkzIDguOTN2MTEuMTYzYTguOTMgOC45MyAwIDAxLTguOTMgOC45M0gxMC40MjJhOC45MyA4LjkzIDAgMDEtOC45My04LjkzVjEwLjQxOXoiIGZpbGw9IiMxNjUyRjAiLz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTEwLjQxOSAwSDIxLjU4QzI3LjMzNSAwIDMyIDQuNjY1IDMyIDEwLjQxOVYyMS41OEMzMiAyNy4zMzUgMjcuMzM1IDMyIDIxLjU4MSAzMkgxMC40MkM0LjY2NSAzMiAwIDI3LjMzNSAwIDIxLjU4MVYxMC40MkMwIDQuNjY1IDQuNjY1IDAgMTAuNDE5IDB6bTAgMS40ODhhOC45MyA4LjkzIDAgMDAtOC45MyA4LjkzdjExLjE2M2E4LjkzIDguOTMgMCAwMDguOTMgOC45M0gyMS41OGE4LjkzIDguOTMgMCAwMDguOTMtOC45M1YxMC40MmE4LjkzIDguOTMgMCAwMC04LjkzLTguOTNIMTAuNDJ6IiBmaWxsPSIjZmZmIi8+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNS45OTggMjYuMDQ5Yy01LjU0OSAwLTEwLjA0Ny00LjQ5OC0xMC4wNDctMTAuMDQ3IDAtNS41NDggNC40OTgtMTAuMDQ2IDEwLjA0Ny0xMC4wNDYgNS41NDggMCAxMC4wNDYgNC40OTggMTAuMDQ2IDEwLjA0NiAwIDUuNTQ5LTQuNDk4IDEwLjA0Ny0xMC4wNDYgMTAuMDQ3eiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xMi43NjIgMTQuMjU0YzAtLjgyMi42NjctMS40ODkgMS40ODktMS40ODloMy40OTdjLjgyMiAwIDEuNDg4LjY2NiAxLjQ4OCAxLjQ4OXYzLjQ5N2MwIC44MjItLjY2NiAxLjQ4OC0xLjQ4OCAxLjQ4OGgtMy40OTdhMS40ODggMS40ODggMCAwMS0xLjQ4OS0xLjQ4OHYtMy40OTh6IiBmaWxsPSIjMTY1MkYwIi8+PC9zdmc+", Ft = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEyIDYuNzV2LTEuNWwtMS43Mi0uNTdjLS4wOC0uMjctLjE5LS41Mi0uMzItLjc3bC44MS0xLjYyLTEuMDYtMS4wNi0xLjYyLjgxYy0uMjQtLjEzLS41LS4yNC0uNzctLjMyTDYuNzUgMGgtMS41bC0uNTcgMS43MmMtLjI3LjA4LS41My4xOS0uNzcuMzJsLTEuNjItLjgxLTEuMDYgMS4wNi44MSAxLjYyYy0uMTMuMjQtLjI0LjUtLjMyLjc3TDAgNS4yNXYxLjVsMS43Mi41N2MuMDguMjcuMTkuNTMuMzIuNzdsLS44MSAxLjYyIDEuMDYgMS4wNiAxLjYyLS44MWMuMjQuMTMuNS4yMy43Ny4zMkw1LjI1IDEyaDEuNWwuNTctMS43MmMuMjctLjA4LjUyLS4xOS43Ny0uMzJsMS42Mi44MSAxLjA2LTEuMDYtLjgxLTEuNjJjLjEzLS4yNC4yMy0uNS4zMi0uNzdMMTIgNi43NXpNNiA4LjVhMi41IDIuNSAwIDAxMC01IDIuNSAyLjUgMCAwMTAgNXoiIGZpbGw9IiMwNTBGMTkiLz48L3N2Zz4=", It = class {
	constructor() {
		this.items = /* @__PURE__ */ new Map(), this.nextItemKey = 0, this.root = null, this.darkMode = At();
	}
	attach(e) {
		this.root = document.createElement("div"), this.root.className = "-cbwsdk-snackbar-root", e.appendChild(this.root), this.render();
	}
	presentItem(e) {
		let t = this.nextItemKey++;
		return this.items.set(t, e), this.render(), () => {
			this.items.delete(t), this.render();
		};
	}
	clear() {
		this.items.clear(), this.render();
	}
	render() {
		this.root && i(s("div", null, s(Lt, { darkMode: this.darkMode }, Array.from(this.items.entries()).map(([e, t]) => s(Rt, Object.assign({}, t, { key: e }))))), this.root);
	}
}, Lt = (e) => s("div", { class: a("-cbwsdk-snackbar-container") }, s("style", null, Nt), s("div", { class: "-cbwsdk-snackbar" }, e.children)), Rt = ({ autoExpand: e, message: t, menuItems: n }) => {
	let [r, i] = o(!0), [l, u] = o(e ?? !1);
	return c(() => {
		let e = [window.setTimeout(() => {
			i(!1);
		}, 1), window.setTimeout(() => {
			u(!0);
		}, 1e4)];
		return () => {
			e.forEach(window.clearTimeout);
		};
	}), s("div", { class: a("-cbwsdk-snackbar-instance", r && "-cbwsdk-snackbar-instance-hidden", l && "-cbwsdk-snackbar-instance-expanded") }, s("div", {
		class: "-cbwsdk-snackbar-instance-header",
		onClick: () => {
			u(!l);
		}
	}, s("img", {
		src: Pt,
		class: "-cbwsdk-snackbar-instance-header-cblogo"
	}), " ", s("div", { class: "-cbwsdk-snackbar-instance-header-message" }, t), s("div", { class: "-gear-container" }, !l && s("svg", {
		width: "24",
		height: "24",
		viewBox: "0 0 24 24",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg"
	}, s("circle", {
		cx: "12",
		cy: "12",
		r: "12",
		fill: "#F5F7F8"
	})), s("img", {
		src: Ft,
		class: "-gear-icon",
		title: "Expand"
	}))), n && n.length > 0 && s("div", { class: "-cbwsdk-snackbar-instance-menu" }, n.map((e, t) => s("div", {
		class: a("-cbwsdk-snackbar-instance-menu-item", e.isRed && "-cbwsdk-snackbar-instance-menu-item-is-red"),
		onClick: e.onClick,
		key: t
	}, s("svg", {
		width: e.svgWidth,
		height: e.svgHeight,
		viewBox: "0 0 10 11",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg"
	}, s("path", {
		"fill-rule": e.defaultFillRule,
		"clip-rule": e.defaultClipRule,
		d: e.path,
		fill: "#AAAAAA"
	})), s("span", { class: a("-cbwsdk-snackbar-instance-menu-item-info", e.isRed && "-cbwsdk-snackbar-instance-menu-item-info-is-red") }, e.info)))));
}, zt = "M5.00008 0.96875C6.73133 0.96875 8.23758 1.94375 9.00008 3.375L10.0001 2.375V5.5H9.53133H7.96883H6.87508L7.80633 4.56875C7.41258 3.3875 6.31258 2.53125 5.00008 2.53125C3.76258 2.53125 2.70633 3.2875 2.25633 4.36875L0.812576 3.76875C1.50008 2.125 3.11258 0.96875 5.00008 0.96875ZM2.19375 6.43125C2.5875 7.6125 3.6875 8.46875 5 8.46875C6.2375 8.46875 7.29375 7.7125 7.74375 6.63125L9.1875 7.23125C8.5 8.875 6.8875 10.0312 5 10.0312C3.26875 10.0312 1.7625 9.05625 1 7.625L0 8.625V5.5H0.46875H2.03125H3.125L2.19375 6.43125Z", Bt = class {
	constructor() {
		this.attached = !1, this.snackbar = new It();
	}
	attach() {
		if (this.attached) throw Error("Coinbase Wallet SDK UI is already attached");
		let e = document.documentElement, t = document.createElement("div");
		t.className = "-cbwsdk-css-reset", e.appendChild(t), this.snackbar.attach(t), this.attached = !0, Mt();
	}
	showConnecting(e) {
		let t;
		return t = e.isUnlinkedErrorState ? {
			autoExpand: !0,
			message: "Connection lost",
			menuItems: [{
				isRed: !1,
				info: "Reset connection",
				svgWidth: "10",
				svgHeight: "11",
				path: "M5.00008 0.96875C6.73133 0.96875 8.23758 1.94375 9.00008 3.375L10.0001 2.375V5.5H9.53133H7.96883H6.87508L7.80633 4.56875C7.41258 3.3875 6.31258 2.53125 5.00008 2.53125C3.76258 2.53125 2.70633 3.2875 2.25633 4.36875L0.812576 3.76875C1.50008 2.125 3.11258 0.96875 5.00008 0.96875ZM2.19375 6.43125C2.5875 7.6125 3.6875 8.46875 5 8.46875C6.2375 8.46875 7.29375 7.7125 7.74375 6.63125L9.1875 7.23125C8.5 8.875 6.8875 10.0312 5 10.0312C3.26875 10.0312 1.7625 9.05625 1 7.625L0 8.625V5.5H0.46875H2.03125H3.125L2.19375 6.43125Z",
				defaultFillRule: "evenodd",
				defaultClipRule: "evenodd",
				onClick: e.onResetConnection
			}]
		} : {
			message: "Confirm on phone",
			menuItems: [{
				isRed: !0,
				info: "Cancel transaction",
				svgWidth: "11",
				svgHeight: "11",
				path: "M10.3711 1.52346L9.21775 0.370117L5.37109 4.21022L1.52444 0.370117L0.371094 1.52346L4.2112 5.37012L0.371094 9.21677L1.52444 10.3701L5.37109 6.53001L9.21775 10.3701L10.3711 9.21677L6.53099 5.37012L10.3711 1.52346Z",
				defaultFillRule: "inherit",
				defaultClipRule: "inherit",
				onClick: e.onCancel
			}, {
				isRed: !1,
				info: "Reset connection",
				svgWidth: "10",
				svgHeight: "11",
				path: zt,
				defaultFillRule: "evenodd",
				defaultClipRule: "evenodd",
				onClick: e.onResetConnection
			}]
		}, this.snackbar.presentItem(t);
	}
}, Vt = ".-cbwsdk-css-reset .-cbwsdk-redirect-dialog-backdrop{position:fixed;top:0;left:0;right:0;bottom:0;transition:opacity .25s;background-color:rgba(10,11,13,.5)}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-backdrop-hidden{opacity:0}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box{display:block;position:fixed;top:50%;left:50%;transform:translate(-50%, -50%);padding:20px;border-radius:8px;background-color:#fff;color:#0a0b0d}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box p{display:block;font-weight:400;font-size:14px;line-height:20px;padding-bottom:12px;color:#5b636e}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box button{appearance:none;border:none;background:none;color:#0052ff;padding:0;text-decoration:none;display:block;font-weight:600;font-size:16px;line-height:24px}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.dark{background-color:#0a0b0d;color:#fff}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.dark button{color:#0052ff}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.light{background-color:#fff;color:#0a0b0d}.-cbwsdk-css-reset .-cbwsdk-redirect-dialog-box.light button{color:#0052ff}", Ht = class {
	constructor() {
		this.root = null, this.darkMode = At();
	}
	attach() {
		let e = document.documentElement;
		this.root = document.createElement("div"), this.root.className = "-cbwsdk-css-reset", e.appendChild(this.root), Mt();
	}
	present(e) {
		this.render(e);
	}
	clear() {
		this.render(null);
	}
	render(e) {
		this.root && (i(null, this.root), e && i(s(Ut, Object.assign({}, e, {
			onDismiss: () => {
				this.clear();
			},
			darkMode: this.darkMode
		})), this.root));
	}
}, Ut = ({ title: e, buttonText: t, darkMode: n, onButtonClick: r, onDismiss: i }) => {
	let o = n ? "dark" : "light";
	return s(Lt, { darkMode: n }, s("div", { class: "-cbwsdk-redirect-dialog" }, s("style", null, Vt), s("div", {
		class: "-cbwsdk-redirect-dialog-backdrop",
		onClick: i
	}), s("div", { class: a("-cbwsdk-redirect-dialog-box", o) }, s("p", null, e), s("button", { onClick: r }, t))));
}, Wt = "https://keys.coinbase.com/connect", Gt = "https://rpc.wallet.coinbase.com", Kt = "https://www.walletlink.org", qt = "https://go.cb-w.com/walletlink", Jt = class {
	constructor() {
		this.attached = !1, this.redirectDialog = new Ht();
	}
	attach() {
		if (this.attached) throw Error("Coinbase Wallet SDK UI is already attached");
		this.redirectDialog.attach(), this.attached = !0;
	}
	redirectToCoinbaseWallet(e) {
		let t = new URL(qt);
		t.searchParams.append("redirect_url", Ot().href), e && t.searchParams.append("wl_url", e);
		let n = document.createElement("a");
		n.target = "cbw-opener", n.href = t.href, n.rel = "noreferrer noopener", n.click();
	}
	openCoinbaseWalletDeeplink(e) {
		this.redirectDialog.present({
			title: "Redirecting to Coinbase Wallet...",
			buttonText: "Open",
			onButtonClick: () => {
				this.redirectToCoinbaseWallet(e);
			}
		}), setTimeout(() => {
			this.redirectToCoinbaseWallet(e);
		}, 99);
	}
	showConnecting(e) {
		return () => {
			this.redirectDialog.clear();
		};
	}
}, Yt = class e {
	constructor(t) {
		this.chainCallbackParams = {
			chainId: "",
			jsonRpcUrl: ""
		}, this.isMobileWeb = kt(), this.linkedUpdated = (e) => {
			this.isLinked = e;
			let t = this.storage.getItem(G);
			if (e && (this._session.linked = e), this.isUnlinkedErrorState = !1, t) {
				let n = t.split(" "), r = this.storage.getItem("IsStandaloneSigning") === "true";
				n[0] !== "" && !e && this._session.linked && !r && (this.isUnlinkedErrorState = !0);
			}
		}, this.metadataUpdated = (e, t) => {
			this.storage.setItem(e, t);
		}, this.chainUpdated = (e, t) => {
			(this.chainCallbackParams.chainId !== e || this.chainCallbackParams.jsonRpcUrl !== t) && (this.chainCallbackParams = {
				chainId: e,
				jsonRpcUrl: t
			}, this.chainCallback && this.chainCallback(t, Number.parseInt(e, 10)));
		}, this.accountUpdated = (t) => {
			this.accountsCallback && this.accountsCallback([t]), e.accountRequestCallbackIds.size > 0 && (Array.from(e.accountRequestCallbackIds.values()).forEach((e) => {
				this.invokeCallback(e, {
					method: "requestEthereumAccounts",
					result: [t]
				});
			}), e.accountRequestCallbackIds.clear());
		}, this.resetAndReload = this.resetAndReload.bind(this), this.linkAPIUrl = t.linkAPIUrl, this.storage = t.storage, this.metadata = t.metadata, this.accountsCallback = t.accountsCallback, this.chainCallback = t.chainCallback;
		let { session: n, ui: r, connection: i } = this.subscribe();
		this._session = n, this.connection = i, this.relayEventManager = new it(), this.ui = r, this.ui.attach();
	}
	subscribe() {
		let e = Et.load(this.storage) || Et.create(this.storage), { linkAPIUrl: t } = this, n = new rt({
			session: e,
			linkAPIUrl: t,
			listener: this
		}), r = this.isMobileWeb ? new Jt() : new Bt();
		return n.connect(), {
			session: e,
			ui: r,
			connection: n
		};
	}
	resetAndReload() {
		this.connection.destroy().then(() => {
			Et.load(this.storage)?.id === this._session.id && _.clearAll(), document.location.reload();
		}).catch((e) => {});
	}
	signEthereumTransaction(e) {
		return this.sendRequest({
			method: "signEthereumTransaction",
			params: {
				fromAddress: e.fromAddress,
				toAddress: e.toAddress,
				weiValue: j(e.weiValue),
				data: A(e.data, !0),
				nonce: e.nonce,
				gasPriceInWei: e.gasPriceInWei ? j(e.gasPriceInWei) : null,
				maxFeePerGas: e.gasPriceInWei ? j(e.gasPriceInWei) : null,
				maxPriorityFeePerGas: e.gasPriceInWei ? j(e.gasPriceInWei) : null,
				gasLimit: e.gasLimit ? j(e.gasLimit) : null,
				chainId: e.chainId,
				shouldSubmit: !1
			}
		});
	}
	signAndSubmitEthereumTransaction(e) {
		return this.sendRequest({
			method: "signEthereumTransaction",
			params: {
				fromAddress: e.fromAddress,
				toAddress: e.toAddress,
				weiValue: j(e.weiValue),
				data: A(e.data, !0),
				nonce: e.nonce,
				gasPriceInWei: e.gasPriceInWei ? j(e.gasPriceInWei) : null,
				maxFeePerGas: e.maxFeePerGas ? j(e.maxFeePerGas) : null,
				maxPriorityFeePerGas: e.maxPriorityFeePerGas ? j(e.maxPriorityFeePerGas) : null,
				gasLimit: e.gasLimit ? j(e.gasLimit) : null,
				chainId: e.chainId,
				shouldSubmit: !0
			}
		});
	}
	submitEthereumTransaction(e, t) {
		return this.sendRequest({
			method: "submitEthereumTransaction",
			params: {
				signedTransaction: A(e, !0),
				chainId: t
			}
		});
	}
	getWalletLinkSession() {
		return this._session;
	}
	sendRequest(e) {
		let t = null, n = O(8), r = (r) => {
			this.publishWeb3RequestCanceledEvent(n), this.handleErrorResponse(n, e.method, r), t?.();
		};
		return new Promise((i, a) => {
			t = this.ui.showConnecting({
				isUnlinkedErrorState: this.isUnlinkedErrorState,
				onCancel: r,
				onResetConnection: this.resetAndReload
			}), this.relayEventManager.callbacks.set(n, (e) => {
				if (t?.(), K(e)) return a(Error(e.errorMessage));
				i(e);
			}), this.publishWeb3RequestEvent(n, e);
		});
	}
	publishWeb3RequestEvent(e, t) {
		let n = {
			type: "WEB3_REQUEST",
			id: e,
			request: t
		};
		this.publishEvent("Web3Request", n, !0).then((e) => {}).catch((e) => {
			this.handleWeb3ResponseMessage(n.id, {
				method: t.method,
				errorMessage: e.message
			});
		}), this.isMobileWeb && this.openCoinbaseWalletDeeplink(t.method);
	}
	openCoinbaseWalletDeeplink(e) {
		if (this.ui instanceof Jt) switch (e) {
			case "requestEthereumAccounts":
			case "switchEthereumChain": return;
			default: window.addEventListener("blur", () => {
				window.addEventListener("focus", () => {
					this.connection.checkUnseenEvents();
				}, { once: !0 });
			}, { once: !0 }), this.ui.openCoinbaseWalletDeeplink();
		}
	}
	publishWeb3RequestCanceledEvent(e) {
		let t = {
			type: "WEB3_REQUEST_CANCELED",
			id: e
		};
		this.publishEvent("Web3RequestCanceled", t, !1).then();
	}
	publishEvent(e, t, n) {
		return this.connection.publishEvent(e, t, n);
	}
	handleWeb3ResponseMessage(t, n) {
		n.method === "requestEthereumAccounts" ? (e.accountRequestCallbackIds.forEach((e) => this.invokeCallback(e, n)), e.accountRequestCallbackIds.clear()) : this.invokeCallback(t, n);
	}
	handleErrorResponse(e, t, n) {
		let r = n?.message ?? "Unspecified error message.";
		this.handleWeb3ResponseMessage(e, {
			method: t,
			errorMessage: r
		});
	}
	invokeCallback(e, t) {
		let n = this.relayEventManager.callbacks.get(e);
		n && (n(t), this.relayEventManager.callbacks.delete(e));
	}
	requestEthereumAccounts() {
		let { appName: t, appLogoUrl: n } = this.metadata, r = {
			method: "requestEthereumAccounts",
			params: {
				appName: t,
				appLogoUrl: n
			}
		}, i = O(8);
		return new Promise((t, n) => {
			this.relayEventManager.callbacks.set(i, (e) => {
				if (K(e)) return n(Error(e.errorMessage));
				t(e);
			}), e.accountRequestCallbackIds.add(i), this.publishWeb3RequestEvent(i, r);
		});
	}
	watchAsset(e, t, n, r, i, a) {
		let o = {
			method: "watchAsset",
			params: {
				type: e,
				options: {
					address: t,
					symbol: n,
					decimals: r,
					image: i
				},
				chainId: a
			}
		}, s = null, c = O(8);
		return s = this.ui.showConnecting({
			isUnlinkedErrorState: this.isUnlinkedErrorState,
			onCancel: (e) => {
				this.publishWeb3RequestCanceledEvent(c), this.handleErrorResponse(c, o.method, e), s?.();
			},
			onResetConnection: this.resetAndReload
		}), new Promise((e, t) => {
			this.relayEventManager.callbacks.set(c, (n) => {
				if (s?.(), K(n)) return t(Error(n.errorMessage));
				e(n);
			}), this.publishWeb3RequestEvent(c, o);
		});
	}
	addEthereumChain(e, t, n, r, i, a) {
		let o = {
			method: "addEthereumChain",
			params: {
				chainId: e,
				rpcUrls: t,
				blockExplorerUrls: r,
				chainName: i,
				iconUrls: n,
				nativeCurrency: a
			}
		}, s = null, c = O(8);
		return s = this.ui.showConnecting({
			isUnlinkedErrorState: this.isUnlinkedErrorState,
			onCancel: (e) => {
				this.publishWeb3RequestCanceledEvent(c), this.handleErrorResponse(c, o.method, e), s?.();
			},
			onResetConnection: this.resetAndReload
		}), new Promise((e, t) => {
			this.relayEventManager.callbacks.set(c, (n) => {
				if (s?.(), K(n)) return t(Error(n.errorMessage));
				e(n);
			}), this.publishWeb3RequestEvent(c, o);
		});
	}
	switchEthereumChain(e, t) {
		let n = {
			method: "switchEthereumChain",
			params: Object.assign({ chainId: e }, { address: t })
		}, r = null, i = O(8);
		return r = this.ui.showConnecting({
			isUnlinkedErrorState: this.isUnlinkedErrorState,
			onCancel: (e) => {
				this.publishWeb3RequestCanceledEvent(i), this.handleErrorResponse(i, n.method, e), r?.();
			},
			onResetConnection: this.resetAndReload
		}), new Promise((e, t) => {
			this.relayEventManager.callbacks.set(i, (n) => {
				if (r?.(), K(n) && n.errorCode) return t(S.provider.custom({
					code: n.errorCode,
					message: "Unrecognized chain ID. Try adding the chain using addEthereumChain first."
				}));
				if (K(n)) return t(Error(n.errorMessage));
				e(n);
			}), this.publishWeb3RequestEvent(i, n);
		});
	}
};
// node_modules/@coinbase/wallet-sdk/dist/sign/walletlink/WalletLinkSigner.js
Yt.accountRequestCallbackIds = /* @__PURE__ */ new Set(), n();
var Z = /* @__PURE__ */ e(Ye(), 1), Xt = "DefaultChainId", Zt = "DefaultJsonRpcUrl", Qt = class {
	constructor(e) {
		this._relay = null, this._addresses = [], this.metadata = e.metadata, this._storage = new _("walletlink", Kt), this.callback = e.callback || null;
		let t = this._storage.getItem(G);
		if (t) {
			let e = t.split(" ");
			e[0] !== "" && (this._addresses = e.map((e) => I(e)));
		}
		this.initializeRelay();
	}
	getSession() {
		let { id: e, secret: t } = this.initializeRelay().getWalletLinkSession();
		return {
			id: e,
			secret: t
		};
	}
	async handshake() {
		await this._eth_requestAccounts();
	}
	get selectedAddress() {
		return this._addresses[0] || void 0;
	}
	get jsonRpcUrl() {
		return this._storage.getItem(Zt) ?? void 0;
	}
	set jsonRpcUrl(e) {
		this._storage.setItem(Zt, e);
	}
	updateProviderInfo(e, t) {
		var n;
		this.jsonRpcUrl = e;
		let r = this.getChainId();
		this._storage.setItem(Xt, t.toString(10)), R(t) !== r && ((n = this.callback) == null || n.call(this, "chainChanged", M(t)));
	}
	async watchAsset(e) {
		let t = Array.isArray(e) ? e[0] : e;
		if (!t.type) throw S.rpc.invalidParams("Type is required");
		if (t?.type !== "ERC20") throw S.rpc.invalidParams(`Asset of type '${t.type}' is not supported`);
		if (!t?.options) throw S.rpc.invalidParams("Options are required");
		if (!t?.options.address) throw S.rpc.invalidParams("Address is required");
		let n = this.getChainId(), { address: r, symbol: i, image: a, decimals: o } = t.options, s = await this.initializeRelay().watchAsset(t.type, r, i, o, a, n?.toString());
		return !K(s) && !!s.result;
	}
	async addEthereumChain(e) {
		let t = e[0];
		if (t.rpcUrls?.length === 0) throw S.rpc.invalidParams("please pass in at least 1 rpcUrl");
		if (!t.chainName || t.chainName.trim() === "") throw S.rpc.invalidParams("chainName is a required field");
		if (!t.nativeCurrency) throw S.rpc.invalidParams("nativeCurrency is a required field");
		let n = Number.parseInt(t.chainId, 16);
		if (n === this.getChainId()) return !1;
		let r = this.initializeRelay(), { rpcUrls: i = [], blockExplorerUrls: a = [], chainName: o, iconUrls: s = [], nativeCurrency: c } = t, l = await r.addEthereumChain(n.toString(), i, s, a, o, c);
		if (K(l)) return !1;
		if (l.result?.isApproved === !0) return this.updateProviderInfo(i[0], n), null;
		throw S.rpc.internal("unable to add ethereum chain");
	}
	async switchEthereumChain(e) {
		let t = e[0], n = Number.parseInt(t.chainId, 16), r = await this.initializeRelay().switchEthereumChain(n.toString(10), this.selectedAddress || void 0);
		if (K(r)) throw r;
		let i = r.result;
		return i.isApproved && i.rpcUrl.length > 0 && this.updateProviderInfo(i.rpcUrl, n), null;
	}
	async cleanup() {
		this.callback = null, this._relay && this._relay.resetAndReload(), this._storage.clear();
	}
	_setAddresses(e, t) {
		var n;
		if (!Array.isArray(e)) throw Error("addresses is not an array");
		let r = e.map((e) => I(e));
		JSON.stringify(r) !== JSON.stringify(this._addresses) && (this._addresses = r, (n = this.callback) == null || n.call(this, "accountsChanged", r), this._storage.setItem(G, r.join(" ")));
	}
	async request(e) {
		let t = e.params || [];
		switch (e.method) {
			case "eth_accounts": return [...this._addresses];
			case "eth_coinbase": return this.selectedAddress || null;
			case "net_version": return this.getChainId().toString(10);
			case "eth_chainId": return M(this.getChainId());
			case "eth_requestAccounts": return this._eth_requestAccounts();
			case "eth_ecRecover":
			case "personal_ecRecover": return this.ecRecover(e);
			case "personal_sign": return this.personalSign(e);
			case "eth_signTransaction": return this._eth_signTransaction(t);
			case "eth_sendRawTransaction": return this._eth_sendRawTransaction(t);
			case "eth_sendTransaction": return this._eth_sendTransaction(t);
			case "eth_signTypedData_v1":
			case "eth_signTypedData_v3":
			case "eth_signTypedData_v4":
			case "eth_signTypedData": return this.signTypedData(e);
			case "wallet_addEthereumChain": return this.addEthereumChain(t);
			case "wallet_switchEthereumChain": return this.switchEthereumChain(t);
			case "wallet_watchAsset": return this.watchAsset(t);
			default:
				if (!this.jsonRpcUrl) throw S.rpc.internal("No RPC URL set for chain");
				return W(e, this.jsonRpcUrl);
		}
	}
	_ensureKnownAddress(e) {
		let t = I(e);
		if (!this._addresses.map((e) => I(e)).includes(t)) throw Error("Unknown Ethereum address");
	}
	_prepareTransactionParams(e) {
		let t = e.from ? I(e.from) : this.selectedAddress;
		if (!t) throw Error("Ethereum address is unavailable");
		return this._ensureKnownAddress(t), {
			fromAddress: t,
			toAddress: e.to ? I(e.to) : null,
			weiValue: e.value == null ? BigInt(0) : z(e.value),
			data: e.data ? L(e.data) : r.alloc(0),
			nonce: e.nonce == null ? null : R(e.nonce),
			gasPriceInWei: e.gasPrice == null ? null : z(e.gasPrice),
			maxFeePerGas: e.maxFeePerGas == null ? null : z(e.maxFeePerGas),
			maxPriorityFeePerGas: e.maxPriorityFeePerGas == null ? null : z(e.maxPriorityFeePerGas),
			gasLimit: e.gas == null ? null : z(e.gas),
			chainId: e.chainId ? R(e.chainId) : this.getChainId()
		};
	}
	async ecRecover(e) {
		let { method: t, params: n } = e;
		if (!Array.isArray(n)) throw S.rpc.invalidParams();
		let r = await this.initializeRelay().sendRequest({
			method: "ethereumAddressFromSignedMessage",
			params: {
				message: ge(n[0]),
				signature: ge(n[1]),
				addPrefix: t === "personal_ecRecover"
			}
		});
		if (K(r)) throw r;
		return r.result;
	}
	getChainId() {
		return Number.parseInt(this._storage.getItem(Xt) ?? "1", 10);
	}
	async _eth_requestAccounts() {
		var e, t;
		if (this._addresses.length > 0) return (e = this.callback) == null || e.call(this, "connect", { chainId: M(this.getChainId()) }), this._addresses;
		let n = await this.initializeRelay().requestEthereumAccounts();
		if (K(n)) throw n;
		if (!n.result) throw Error("accounts received is empty");
		return this._setAddresses(n.result), (t = this.callback) == null || t.call(this, "connect", { chainId: M(this.getChainId()) }), this._addresses;
	}
	async personalSign({ params: e }) {
		if (!Array.isArray(e)) throw S.rpc.invalidParams();
		let t = e[1], n = e[0];
		this._ensureKnownAddress(t);
		let r = await this.initializeRelay().sendRequest({
			method: "signEthereumMessage",
			params: {
				address: I(t),
				message: ge(n),
				addPrefix: !0,
				typedDataJson: null
			}
		});
		if (K(r)) throw r;
		return r.result;
	}
	async _eth_signTransaction(e) {
		let t = this._prepareTransactionParams(e[0] || {}), n = await this.initializeRelay().signEthereumTransaction(t);
		if (K(n)) throw n;
		return n.result;
	}
	async _eth_sendRawTransaction(e) {
		let t = L(e[0]), n = await this.initializeRelay().submitEthereumTransaction(t, this.getChainId());
		if (K(n)) throw n;
		return n.result;
	}
	async _eth_sendTransaction(e) {
		let t = this._prepareTransactionParams(e[0] || {}), n = await this.initializeRelay().signAndSubmitEthereumTransaction(t);
		if (K(n)) throw n;
		return n.result;
	}
	async signTypedData(e) {
		let { method: t, params: n } = e;
		if (!Array.isArray(n)) throw S.rpc.invalidParams();
		let r = (e) => A({
			eth_signTypedData_v1: Z.default.hashForSignTypedDataLegacy,
			eth_signTypedData_v3: Z.default.hashForSignTypedData_v3,
			eth_signTypedData_v4: Z.default.hashForSignTypedData_v4,
			eth_signTypedData: Z.default.hashForSignTypedData_v4
		}[t]({ data: be(e) }), !0), i = n[+(t === "eth_signTypedData_v1")], a = n[t === "eth_signTypedData_v1" ? 0 : 1];
		this._ensureKnownAddress(i);
		let o = await this.initializeRelay().sendRequest({
			method: "signEthereumMessage",
			params: {
				address: I(i),
				message: r(a),
				typedDataJson: JSON.stringify(a, null, 2),
				addPrefix: !1
			}
		});
		if (K(o)) throw o;
		return o.result;
	}
	initializeRelay() {
		return this._relay ||= new Yt({
			linkAPIUrl: Kt,
			storage: this._storage,
			metadata: this.metadata,
			accountsCallback: this._setAddresses.bind(this),
			chainCallback: this.updateProviderInfo.bind(this)
		}), this._relay;
	}
}, $t = "SignerType", en = new _("CBWSDK", "SignerConfigurator");
function tn() {
	return en.getItem($t);
}
function nn(e) {
	en.setItem($t, e);
}
async function rn(e) {
	let { communicator: t, metadata: n, handshakeRequest: r, callback: i } = e;
	on(t, n, i).catch(() => {});
	let a = {
		id: crypto.randomUUID(),
		event: "selectSignerType",
		data: Object.assign(Object.assign({}, e.preference), { handshakeRequest: r })
	}, { data: o } = await t.postRequestAndWaitForResponse(a);
	return o;
}
function an(e) {
	let { signerType: t, metadata: n, communicator: r, callback: i } = e;
	switch (t) {
		case "scw": return new Ve({
			metadata: n,
			callback: i,
			communicator: r
		});
		case "walletlink": return new Qt({
			metadata: n,
			callback: i
		});
	}
}
async function on(e, t, n) {
	await e.onMessage(({ event: e }) => e === "WalletLinkSessionRequest");
	let r = new Qt({
		metadata: t,
		callback: n
	});
	e.postMessage({
		event: "WalletLinkUpdate",
		data: { session: r.getSession() }
	}), await r.handshake(), e.postMessage({
		event: "WalletLinkUpdate",
		data: { connected: !0 }
	});
}
// node_modules/@coinbase/wallet-sdk/dist/util/checkCrossOriginOpenerPolicy.js
var sn = "Coinbase Wallet SDK requires the Cross-Origin-Opener-Policy header to not be set to 'same-origin'. This is to ensure that the SDK can communicate with the Coinbase Smart Wallet app.\n\nPlease see https://www.smartwallet.dev/guides/tips/popup-tips#cross-origin-opener-policy for more information.", { checkCrossOriginOpenerPolicy: cn, getCrossOriginOpenerPolicy: ln } = (() => {
	let e;
	return {
		getCrossOriginOpenerPolicy: () => e === void 0 ? "undefined" : e,
		checkCrossOriginOpenerPolicy: async () => {
			if (typeof window > "u") e = "non-browser-env";
			else try {
				let t = `${window.location.origin}${window.location.pathname}`, n = await fetch(t, { method: "HEAD" });
				if (!n.ok) throw Error(`HTTP error! status: ${n.status}`);
				e = n.headers.get("Cross-Origin-Opener-Policy") ?? "null", e === "same-origin" && console.error(sn);
			} catch (t) {
				console.error("Error checking Cross-Origin-Opener-Policy:", t.message), e = "error";
			}
		}
	};
})(), un = 420, dn = 540, fn = {
	isRed: !1,
	info: "Retry",
	svgWidth: "10",
	svgHeight: "11",
	path: zt,
	defaultFillRule: "evenodd",
	defaultClipRule: "evenodd"
}, pn = "Popup was blocked. Try again.", Q = null;
function mn(e) {
	let t = (window.innerWidth - un) / 2 + window.screenX, n = (window.innerHeight - dn) / 2 + window.screenY;
	gn(e);
	function r() {
		let r = `wallet_${crypto.randomUUID()}`, i = window.open(e, r, `width=${un}, height=${dn}, left=${t}, top=${n}`);
		return i?.focus(), i || null;
	}
	let i = r();
	if (!i) {
		let e = _n();
		return new Promise((t, n) => {
			e.presentItem({
				autoExpand: !0,
				message: pn,
				menuItems: [Object.assign(Object.assign({}, fn), { onClick: () => {
					i = r(), i ? t(i) : n(S.rpc.internal("Popup window was blocked")), e.clear();
				} })]
			});
		});
	}
	return Promise.resolve(i);
}
function hn(e) {
	e && !e.closed && e.close();
}
function gn(e) {
	let t = {
		sdkName: Me,
		sdkVersion: U,
		origin: window.location.origin,
		coop: ln()
	};
	for (let [n, r] of Object.entries(t)) e.searchParams.append(n, r.toString());
}
function _n() {
	if (!Q) {
		let e = document.createElement("div");
		e.className = "-cbwsdk-css-reset", document.body.appendChild(e), Q = new It(), Q.attach(e);
	}
	return Q;
}
// node_modules/@coinbase/wallet-sdk/dist/core/communicator/Communicator.js
var vn = class {
	constructor({ url: e = Wt, metadata: t, preference: n }) {
		this.popup = null, this.listeners = /* @__PURE__ */ new Map(), this.postMessage = async (e) => {
			(await this.waitForPopupLoaded()).postMessage(e, this.url.origin);
		}, this.postRequestAndWaitForResponse = async (e) => {
			let t = this.onMessage(({ requestId: t }) => t === e.id);
			return this.postMessage(e), await t;
		}, this.onMessage = async (e) => new Promise((t, n) => {
			let r = (n) => {
				if (n.origin !== this.url.origin) return;
				let i = n.data;
				e(i) && (t(i), window.removeEventListener("message", r), this.listeners.delete(r));
			};
			window.addEventListener("message", r), this.listeners.set(r, { reject: n });
		}), this.disconnect = () => {
			hn(this.popup), this.popup = null, this.listeners.forEach(({ reject: e }, t) => {
				e(S.provider.userRejectedRequest("Request rejected")), window.removeEventListener("message", t);
			}), this.listeners.clear();
		}, this.waitForPopupLoaded = async () => this.popup && !this.popup.closed ? (this.popup.focus(), this.popup) : (this.popup = await mn(this.url), this.onMessage(({ event: e }) => e === "PopupUnload").then(this.disconnect).catch(() => {}), this.onMessage(({ event: e }) => e === "PopupLoaded").then((e) => {
			this.postMessage({
				requestId: e.id,
				data: {
					version: U,
					metadata: this.metadata,
					preference: this.preference,
					location: window.location.toString()
				}
			});
		}).then(() => {
			if (!this.popup) throw S.rpc.internal();
			return this.popup;
		})), this.url = new URL(e), this.metadata = t, this.preference = n;
	}
};
// node_modules/@coinbase/wallet-sdk/dist/core/error/serialize.js
function yn(e) {
	let t = ne(bn(e), { shouldIncludeStack: !0 }), n = new URL("https://docs.cloud.coinbase.com/wallet-sdk/docs/errors");
	return n.searchParams.set("version", U), n.searchParams.set("code", t.code.toString()), n.searchParams.set("message", t.message), Object.assign(Object.assign({}, t), { docUrl: n.href });
}
function bn(e) {
	if (typeof e == "string") return {
		message: e,
		code: v.rpc.internal
	};
	if (K(e)) {
		let t = e.errorMessage, n = e.errorCode ?? (t.match(/(denied|rejected)/i) ? v.provider.userRejectedRequest : void 0);
		return Object.assign(Object.assign({}, e), {
			message: t,
			code: n,
			data: { method: e.method }
		});
	}
	return e;
}
// node_modules/@coinbase/wallet-sdk/dist/core/provider/interface.js
var xn = class extends l.default {}, Sn = function(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}, Cn = class extends xn {
	constructor(e) {
		var { metadata: t } = e, n = e.preference, { keysUrl: r } = n, i = Sn(n, ["keysUrl"]);
		super(), this.signer = null, this.isCoinbaseWallet = !0, this.metadata = t, this.preference = i, this.communicator = new vn({
			url: r,
			metadata: t,
			preference: i
		});
		let a = tn();
		a && (this.signer = this.initSigner(a));
	}
	async request(e) {
		try {
			if (Ie(e), !this.signer) switch (e.method) {
				case "eth_requestAccounts": {
					let t = await this.requestSignerSelection(e), n = this.initSigner(t);
					await n.handshake(e), this.signer = n, nn(t);
					break;
				}
				case "wallet_sendCalls": {
					let t = this.initSigner("scw");
					await t.handshake({ method: "handshake" });
					let n = await t.request(e);
					return await t.cleanup(), n;
				}
				case "wallet_getCallsStatus": return W(e, Gt);
				case "net_version": return 1;
				case "eth_chainId": return M(1);
				default: throw S.provider.unauthorized("Must call 'eth_requestAccounts' before other methods");
			}
			return await this.signer.request(e);
		} catch (e) {
			let { code: t } = e;
			return t === v.provider.unauthorized && this.disconnect(), Promise.reject(yn(e));
		}
	}
	async enable() {
		return console.warn(".enable() has been deprecated. Please use .request({ method: \"eth_requestAccounts\" }) instead."), await this.request({ method: "eth_requestAccounts" });
	}
	async disconnect() {
		await this.signer?.cleanup(), this.signer = null, _.clearAll(), this.emit("disconnect", S.provider.disconnected("User initiated disconnection"));
	}
	requestSignerSelection(e) {
		return rn({
			communicator: this.communicator,
			preference: this.preference,
			metadata: this.metadata,
			handshakeRequest: e,
			callback: this.emit.bind(this)
		});
	}
	initSigner(e) {
		return an({
			signerType: e,
			metadata: this.metadata,
			communicator: this.communicator,
			callback: this.emit.bind(this)
		});
	}
};
// node_modules/@coinbase/wallet-sdk/dist/util/validatePreferences.js
function wn(e) {
	if (e) {
		if (![
			"all",
			"smartWalletOnly",
			"eoaOnly"
		].includes(e.options)) throw Error(`Invalid options: ${e.options}`);
		if (e.attribution && e.attribution.auto !== void 0 && e.attribution.dataSuffix !== void 0) throw Error("Attribution cannot contain both auto and dataSuffix properties");
	}
}
// node_modules/@coinbase/wallet-sdk/dist/createCoinbaseWalletProvider.js
function Tn(e) {
	let t = {
		metadata: e.metadata,
		preference: e.preference
	};
	return Fe(t) ?? new Cn(t);
}
// node_modules/@coinbase/wallet-sdk/dist/createCoinbaseWalletSDK.js
var En = { options: "all" };
function Dn(e) {
	new _("CBWSDK").setItem("VERSION", U), cn();
	let t = {
		metadata: {
			appName: e.appName || "Dapp",
			appLogoUrl: e.appLogoUrl || "",
			appChainIds: e.appChainIds || []
		},
		preference: Object.assign(En, e.preference ?? {})
	};
	wn(t.preference);
	let n = null;
	return { getProvider: () => (n ||= Tn(t), n) };
}
// node_modules/@privy-io/react-auth/dist/esm/coinbase-BJWseF6w.mjs
var $, On = [
	1,
	0xaa36a7,
	137,
	10,
	8453,
	84532,
	42161,
	7777777,
	43114,
	56
], kn = class extends m {
	async initialize() {
		await this.syncAccounts(), this.initialized = !0, this.emit("initialized");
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
			icon: f,
			id: "com.coinbase.wallet"
		};
	}
	async promptConnection() {
		g.debug("Prompting connection via Coinbase Wallet", { wallet: this.walletClientType });
		try {
			g.rpcRequest("eth_requestAccounts", this.walletClientType);
			let e = await this.proxyProvider.request({ method: "eth_requestAccounts" });
			if (g.rpcResponse("eth_requestAccounts", this.walletClientType), !e || e.length === 0 || !e[0]) throw new d("Unable to retrieve accounts");
			this.connected = !0, await this.syncAccounts([e[0]]);
		} catch (e) {
			throw g.connectionFailed(this.walletClientType, e, { method: "coinbase_wallet" }), h(e);
		}
	}
	updateConnectionPreference(e) {
		this.coinbaseWalletConfig = {
			...this.coinbaseWalletConfig,
			preference: {
				...this.coinbaseWalletConfig.preference,
				options: e
			}
		}, this.walletClientType = e === "smartWalletOnly" ? "coinbase_smart_wallet" : "coinbase_wallet", $ = Dn({ ...this.coinbaseWalletConfig }), this.proxyProvider.setWalletProvider($.getProvider());
	}
	constructor(e, t, n, r) {
		if (super("coinbase_wallet", e, t, n), this.connectorType = "coinbase_wallet", this.displayName = "Coinbase Wallet", this.proxyProvider = new p(void 0, this.rpcTimeoutDuration), this.subscribeListeners(), this.coinbaseWalletConfig = {
			...r,
			appChainIds: [t.id].concat(e.map(((e) => e.id)))
		}, this.walletClientType = this.coinbaseWalletConfig.preference?.options === "smartWalletOnly" ? "coinbase_smart_wallet" : "coinbase_wallet", this.walletClientType === "coinbase_smart_wallet" && (this.displayName = "Coinbase Smart Wallet"), !$) {
			let e = this.coinbaseWalletConfig.preference?.options === "eoaOnly" ? [] : (this.coinbaseWalletConfig.appChainIds ?? []).filter(((e) => !On.includes(e)));
			e.length > 0 && !e.every(((e) => u.has(e))) && console.info(`The configured chains are not supported by Coinbase Smart Wallet: ${e.join(", ")}`), $ = Dn(this.coinbaseWalletConfig);
		}
		this.proxyProvider.setWalletProvider($.getProvider());
	}
};
export { kn as CoinbaseWalletConnector };
