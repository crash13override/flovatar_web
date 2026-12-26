import { o as e, t } from "./rolldown-runtime-Dio7Ijwn.js";
import { n } from "./jsx-runtime-DGf0nAQJ.js";
import { a as r, i, n as a, o, r as s, s as c } from "./esm-RZFNv95X.js";
import { Wt as l } from "./call-CzYIhsR4.js";
import { C as u } from "./AbiItem-DqXzfrn1.js";
import { M as d, b as f, g as p, m, r as h } from "./getAddress-CHQ-dWP5.js";
import { i as ee, n as te } from "./_esm-DvgOagL1.js";
import { At as ne, Ct as re, Dt as g, Et as _, Mt as v, Nt as ie, Ot as y, St as ae, Tt as oe, bt as se, dt as ce, ft as le, gt as ue, it as de, jt as fe, kt as pe, pt as me, ut as b, vt as x, wt as he } from "./user-BZiv2Qhr-HPXqvCkM.js";
// node_modules/@privy-io/encoding/dist/esm/index.mjs
var ge = /* @__PURE__ */ e(n(), 1), _e = (e) => s.encode(e), ve = (e) => {
	try {
		return Uint8Array.from(s.decode(e));
	} catch (t) {
		if (t instanceof Error && t.message.includes("string should have whole number of bytes")) return Uint8Array.from(i.decode(e));
		throw t;
	}
}, ye = (e) => i.encode(e), be = (e) => Uint8Array.from(i.decode(e)), xe = (e) => r.encode(e), Se = (e) => Uint8Array.from(r.decode(e)), Ce = (e) => o.encode(e), we = (e) => Uint8Array.from(o.decode(e)), Te = (e) => Uint8Array.from(c.decode(e.startsWith("0x") ? e.slice(2) : e)), Ee = (e) => c.encode(e), De = new TextEncoder(), Oe = (e) => Uint8Array.from(De.encode(e)), ke = new TextDecoder(), Ae = new TextDecoder("utf-8", { fatal: !0 }), S = {
	utf8: {
		fromBytes: (e, t) => (t?.fatal ? Ae : ke).decode(e),
		toBytes: Oe
	},
	base64: {
		fromBytes: _e,
		toBytes: ve
	},
	base64nopad: {
		fromBytes: ye,
		toBytes: be
	},
	base64url: {
		fromBytes: xe,
		toBytes: Se
	},
	base64urlnopad: {
		fromBytes: Ce,
		toBytes: we
	},
	hex: {
		fromBytes: Ee,
		toBytes: Te
	}
}, je = {
	path: "/api/v1/analytics_events",
	method: "POST"
}, Me = {
	path: "/api/v1/apps/:app_id",
	method: "GET"
}, Ne = {
	path: "/api/v1/funding/coinbase_on_ramp/init",
	method: "POST"
}, Pe = {
	path: "/api/v1/funding/coinbase_on_ramp/status",
	method: "GET"
}, Fe = {
	path: "/api/v1/apps/:app_id/cross-app/connections",
	method: "GET"
}, Ie = {
	path: "/api/v1/custom_jwt_account/authenticate",
	method: "POST"
}, Le = {
	path: "/api/v1/custom_jwt_account/link",
	method: "POST"
}, Re = {
	path: "/api/v1/farcaster/init",
	method: "POST"
}, ze = {
	path: "/api/v1/farcaster/authenticate",
	method: "POST"
}, Be = {
	path: "/api/v1/farcaster/link",
	method: "POST"
}, Ve = {
	path: "/api/v1/farcaster/unlink",
	method: "POST"
}, He = {
	path: "/api/v1/farcaster/status",
	method: "GET"
}, Ue = {
	path: "/api/v2/farcaster/init",
	method: "POST"
}, We = {
	path: "/api/v2/farcaster/authenticate",
	method: "POST"
}, Ge = {
	path: "/api/v1/guest/authenticate",
	method: "POST"
}, Ke = {
	path: "/api/v1/mfa/passkeys/init",
	method: "POST"
}, qe = {
	path: "/api/v1/mfa/passwordless_sms/init",
	method: "POST"
}, Je = {
	path: "/api/v1/oauth/authenticate",
	method: "POST"
}, Ye = {
	path: "/api/v1/oauth/init",
	method: "POST"
}, Xe = {
	path: "/api/v1/oauth/link",
	method: "POST"
}, Ze = {
	path: "/api/v1/oauth/unlink",
	method: "POST"
}, Qe = {
	path: "/api/v1/passkeys/link",
	method: "POST"
}, $e = {
	path: "/api/v1/passkeys/authenticate",
	method: "POST"
}, et = {
	path: "/api/v1/passkeys/register",
	method: "POST"
}, tt = {
	path: "/api/v1/passkeys/authenticate/init",
	method: "POST"
}, nt = {
	path: "/api/v1/passkeys/register/init",
	method: "POST"
}, rt = {
	path: "/api/v1/passkeys/link/init",
	method: "POST"
}, it = {
	path: "/api/v1/passwordless/authenticate",
	method: "POST"
}, at = {
	path: "/api/v1/passwordless/init",
	method: "POST"
}, ot = {
	path: "/api/v1/passwordless/link",
	method: "POST"
}, st = {
	path: "/api/v1/passwordless/unlink",
	method: "POST"
}, ct = {
	path: "/api/v1/passwordless/update",
	method: "POST"
}, lt = {
	path: "/api/v1/passwordless_sms/authenticate",
	method: "POST"
}, ut = {
	path: "/api/v1/passwordless_sms/init",
	method: "POST"
}, dt = {
	path: "/api/v1/passwordless_sms/link",
	method: "POST"
}, ft = {
	path: "/api/v1/passwordless_sms/unlink",
	method: "POST"
}, pt = {
	path: "/api/v1/passwordless_sms/update",
	method: "POST"
}, mt = {
	path: "/api/v1/embedded_wallets/:address/recovery/key_material",
	method: "POST"
}, ht = {
	path: "/api/v1/recovery/oauth/init",
	method: "POST"
}, gt = {
	path: "/api/v1/recovery/oauth/authenticate",
	method: "POST"
}, _t = {
	path: "/api/v1/recovery/oauth/init_icloud",
	method: "POST"
}, vt = {
	path: "/api/v1/recovery/configuration_icloud",
	method: "POST"
}, yt = {
	path: "/api/v1/onramp/deposit_addresses/quote",
	method: "POST"
}, bt = {
	path: "/api/v1/onramp/deposit_addresses/orders/:order_id",
	method: "GET"
}, xt = {
	path: "/api/v1/onramp/deposit_addresses/:deposit_address_id/next_order",
	method: "GET"
}, St = {
	path: "/api/v1/onramp/deposit_addresses/deposit_config",
	method: "GET"
}, Ct = {
	path: "/api/v1/wallets/:wallet_id/deposit_accounts/crypto",
	method: "POST"
}, wt = {
	path: "/api/v1/deposit_accounts/crypto/config",
	method: "GET"
}, Tt = {
	path: "/api/v1/deposit_accounts/crypto/config/search",
	method: "GET"
}, Et = {
	path: "/api/v1/deposit_accounts/crypto/quote",
	method: "POST"
}, Dt = {
	path: "/api/v1/wallets/:wallet_id/deposit_accounts/crypto/orders/:order_id",
	method: "GET"
}, Ot = {
	path: "/api/v1/wallets/:wallet_id/deposit_accounts/crypto/next_order",
	method: "GET"
}, kt = (e, t) => t ? Object.entries(t).reduce((e, [t, n]) => e.replace(`:${t}`, `${n}`), e) : e, At = {
	path: "/api/v1/sessions",
	method: "POST"
}, jt = {
	path: "/api/v1/sessions/logout",
	method: "POST"
}, Mt = {
	path: "/api/v1/apps/:app_id/smart_wallets",
	method: "GET"
}, Nt = {
	path: "/api/v1/siwe/init",
	method: "POST"
}, Pt = {
	path: "/api/v1/siwe/authenticate",
	method: "POST"
}, Ft = {
	path: "/api/v1/siwe/link",
	method: "POST"
}, It = {
	path: "/api/v1/siwe/link_smart_wallet",
	method: "POST"
}, Lt = {
	path: "/api/v1/siwe/unlink",
	method: "POST"
}, Rt = {
	path: "/api/v1/siws/init",
	method: "POST"
}, zt = {
	path: "/api/v1/siws/authenticate",
	method: "POST"
}, Bt = {
	path: "/api/v1/siws/link",
	method: "POST"
}, Vt = {
	path: "/api/v1/siws/unlink",
	method: "POST"
}, Ht = {
	path: "/api/v1/users/me/accept_terms",
	method: "POST"
}, Ut = {
	path: "/api/v1/telegram/authenticate",
	method: "POST"
}, Wt = {
	path: "/api/v1/telegram/link",
	method: "POST"
}, Gt = {
	path: "/api/v1/telegram/unlink",
	method: "POST"
}, Kt = {
	path: "/api/v1/plugins/moonpay_on_ramp/sign",
	method: "POST"
}, qt = {
	path: "/api/v1/onramp/stripe/create_link_auth_intent",
	method: "POST"
}, Jt = {
	path: "/api/v1/onramp/stripe/exchange_tokens",
	method: "POST"
}, Yt = {
	path: "/api/v1/onramp/stripe/customer",
	method: "GET"
}, Xt = {
	path: "/api/v1/onramp/stripe/customer/wallets",
	method: "GET"
}, Zt = {
	path: "/api/v1/onramp/stripe/customer/payment_tokens",
	method: "GET"
}, Qt = {
	path: "/api/v1/onramp/stripe/create_onramp_session",
	method: "POST"
}, $t = {
	path: "/api/v1/onramp/stripe/quote/:session_id",
	method: "POST"
}, en = {
	path: "/api/v1/onramp/stripe/checkout/:session_id",
	method: "POST"
}, tn = {
	path: "/api/v1/onramp/stripe/transaction_limits",
	method: "GET"
}, nn = {
	path: "/api/v1/users/me",
	method: "GET"
}, rn = {
	path: "/api/v1/wallets",
	method: "POST"
}, an = {
	path: "/api/v1/wallets/:wallet_id/rpc",
	method: "POST"
}, on = {
	path: "/api/v1/wallets/revoke",
	method: "POST"
};
new TextEncoder();
var sn = new TextDecoder(), cn = (e) => {
	let t = atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}, ln = (e) => {
	let t = e;
	t instanceof Uint8Array && (t = sn.decode(t)), t = t.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "");
	try {
		return cn(t);
	} catch {
		throw TypeError("The input to be decoded is not correctly encoded.");
	}
}, un = class extends Error {
	static get code() {
		return "ERR_JOSE_GENERIC";
	}
	constructor(e) {
		var t;
		super(e), this.code = "ERR_JOSE_GENERIC", this.name = this.constructor.name, (t = Error.captureStackTrace) == null || t.call(Error, this, this.constructor);
	}
}, C = class extends un {
	constructor() {
		super(...arguments), this.code = "ERR_JWT_INVALID";
	}
	static get code() {
		return "ERR_JWT_INVALID";
	}
};
// node_modules/jose/dist/browser/lib/is_object.js
function dn(e) {
	return typeof e == "object" && !!e;
}
function fn(e) {
	if (!dn(e) || Object.prototype.toString.call(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
// node_modules/jose/dist/browser/util/base64url.js
var pn = ln;
// node_modules/jose/dist/browser/util/decode_jwt.js
function mn(e) {
	if (typeof e != "string") throw new C("JWTs must use Compact JWS serialization, JWT must be a string");
	let { 1: t, length: n } = e.split(".");
	if (n === 5) throw new C("Only JWTs using Compact JWS serialization can be decoded");
	if (n !== 3) throw new C("Invalid JWT");
	if (!t) throw new C("JWTs must contain a payload");
	let r;
	try {
		r = pn(t);
	} catch {
		throw new C("Failed to base64url decode the payload");
	}
	let i;
	try {
		i = JSON.parse(sn.decode(r));
	} catch {
		throw new C("Failed to parse the decoded payload as JSON");
	}
	if (!fn(i)) throw new C("Invalid JWT Claims Set");
	return i;
}
// node_modules/eventemitter3/index.mjs
var hn = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1));
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn !== t || i && !o.once || n && o.context !== n || s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})))(), 1), gn = hn.default, _n = {
	0: "legacy",
	1: "eip2930",
	2: "eip1559",
	3: "eip4844",
	4: "eip7702"
}, vn = {
	legacy: 0,
	eip2930: 1,
	eip1559: 2,
	eip4844: 3,
	eip7702: 4
}, w = (e) => e === void 0 ? void 0 : BigInt(e);
function yn(e) {
	let { type: t = 2, authorizationList: n, ...r } = typeof e == "string" ? JSON.parse(e) : e, i;
	r.accessList && Array.isArray(r.accessList) ? i = r.accessList.map((e) => Array.isArray(e) ? {
		address: e[0],
		storageKeys: e[1]
	} : e) : r.accessList && (i = Object.entries(r.accessList).map((e) => ({
		address: e[0],
		storageKeys: e[1]
	})));
	let a = Number(r.chainId ?? 1), o = d(r.data) ? r.data : r.data ? m(Uint8Array.from(r.data)) : void 0, s = r.nonce === void 0 ? void 0 : Number(r.nonce), c = {
		chainId: a,
		data: o,
		nonce: s,
		value: w(r.value),
		gas: w(r.gas ?? r.gasLimit)
	}, l = Number(t);
	if (l === 0) return {
		...r,
		type: _n[l],
		...c,
		gasPrice: w(r.gasPrice),
		accessList: void 0,
		maxFeePerGas: void 0,
		maxPriorityFeePerGas: void 0
	};
	if (l === 1) return {
		...r,
		type: _n[l],
		...c,
		gasPrice: w(r.gasPrice),
		accessList: i,
		maxFeePerGas: void 0,
		maxPriorityFeePerGas: void 0
	};
	if (l === 2) return {
		...r,
		type: _n[l],
		...c,
		nonce: s,
		accessList: i,
		maxFeePerGas: w(r.maxFeePerGas),
		maxPriorityFeePerGas: w(r.maxPriorityFeePerGas),
		gasPrice: void 0,
		maxFeePerBlobGas: void 0
	};
	if (l === 4) {
		let e = (n ?? []).map((e) => ({
			address: e.address,
			chainId: Number(e.chainId),
			nonce: Number(e.nonce),
			r: e.r,
			s: e.s,
			yParity: e.yParity ?? (e.v === void 0 ? 0 : Number(e.v) - 27)
		}));
		return {
			...r,
			type: _n[l],
			...c,
			nonce: s,
			accessList: i,
			maxFeePerGas: w(r.maxFeePerGas),
			maxPriorityFeePerGas: w(r.maxPriorityFeePerGas),
			authorizationList: e,
			gasPrice: void 0,
			maxFeePerBlobGas: void 0
		};
	}
	throw Error(`Unsupported transaction type: ${t}`);
}
var bn = "tempo", xn = (e, t) => {
	if (e === void 0) return;
	let n = Number(e);
	if (!Number.isSafeInteger(n) || n < 0) throw Error(`Invalid Tempo ${t}: ${String(e)}`);
	return n;
}, Sn = (e) => {
	if (typeof e == "string") {
		if (!d(e)) throw Error("Invalid Tempo nonce");
		try {
			e = p(f(e), { size: 8 });
		} catch {
			throw Error("Invalid Tempo nonce");
		}
	}
	let t = Number(e);
	if (e === void 0 || Number.isSafeInteger(t) || Number.isNaN(t)) return xn(e, "nonce");
	let n = typeof e == "number" ? -1n : BigInt(e);
	if (n < 0n || n > 18446744073709551615n) throw Error(`Invalid Tempo nonce: ${String(e)}`);
	return n;
};
function T(e) {
	if (!e || typeof e != "object") return !1;
	let t = e.type;
	if (!(t === 118 || typeof t == "string" && t.toLowerCase() === "tempo")) return !1;
	let n = e.calls;
	return Array.isArray(n) && n.length > 0;
}
function Cn(e) {
	let t;
	if (typeof e == "string") try {
		t = JSON.parse(e);
	} catch (e) {
		let t = e instanceof Error ? e.message : String(e);
		throw Error(`Invalid Tempo transaction JSON: ${t}`);
	}
	else t = e;
	let n;
	if (t.accessList && Array.isArray(t.accessList) ? n = t.accessList.map((e) => Array.isArray(e) ? {
		address: e[0],
		storageKeys: e[1]
	} : e) : t.accessList && (n = Object.entries(t.accessList).map((e) => ({
		address: e[0],
		storageKeys: e[1]
	}))), t.chainId === void 0 || t.chainId === null) throw Error("Tempo transactions require a chainId");
	let r = Number(t.chainId);
	if (!Number.isSafeInteger(r) || r <= 0) throw Error(`Invalid Tempo chainId: ${String(t.chainId)}`);
	let i = Sn(t.nonce);
	if (!Array.isArray(t.calls) || t.calls.length === 0) throw Error("Tempo transactions require at least one call");
	let a = t.calls.map((e) => ({
		to: e.to,
		data: e.data,
		value: w(e.value)
	}));
	return {
		type: bn,
		chainId: r,
		from: t.from,
		nonce: i,
		gas: w(t.gasLimit),
		maxFeePerGas: w(t.maxFeePerGas),
		maxPriorityFeePerGas: w(t.maxPriorityFeePerGas),
		calls: a,
		feeToken: t.feeToken,
		nonceKey: w(t.nonceKey),
		validBefore: xn(t.validBefore, "validBefore"),
		validAfter: xn(t.validAfter, "validAfter"),
		feePayerSignature: t.feePayerSignature,
		accessList: n
	};
}
function wn(e, t) {
	let { chain: n, gas: r, ...i } = e;
	return {
		...i,
		...r !== void 0 && t === void 0 ? { gasLimit: r } : {}
	};
}
// node_modules/@privy-io/api-base/dist/esm/index.mjs
var Tn = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	t.exports = function e(t) {
		if (typeof t == "number" && isNaN(t)) throw Error("NaN is not allowed");
		if (typeof t == "number" && !isFinite(t)) throw Error("Infinity is not allowed");
		return typeof t != "object" || !t ? JSON.stringify(t) : t.toJSON instanceof Function ? e(t.toJSON()) : Array.isArray(t) ? `[${t.reduce((t, n, r) => `${t}${r === 0 ? "" : ","}${e(n === void 0 || typeof n == "symbol" ? null : n)}`, "")}]` : `{${Object.keys(t).sort().reduce((n, r) => t[r] === void 0 || typeof t[r] == "symbol" ? n : `${n}${n.length === 0 ? "" : ","}${e(r)}:${e(t[r])}`, "")}}`;
	};
})))(), 1), En = function(e) {
	return e.OAUTH_ACCOUNT_SUSPENDED = "oauth_account_suspended", e.MISSING_OR_INVALID_PRIVY_APP_ID = "missing_or_invalid_privy_app_id", e.MISSING_OR_INVALID_PRIVY_CLIENT_ID = "missing_or_invalid_privy_client_id", e.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID = "missing_or_invalid_privy_account_id", e.MISSING_OR_INVALID_TOKEN = "missing_or_invalid_token", e.MISSING_MFA_ENROLLMENT = "missing_mfa_enrollment", e.MISSING_OR_INVALID_MFA = "missing_or_invalid_mfa", e.MFA_REQUIRED = "mfa_required", e.EXPIRED_OR_INVALID_MFA_TOKEN = "expired_or_invalid_mfa_token", e.INVALID_DATA = "invalid_data", e.INVALID_CREDENTIALS = "invalid_credentials", e.PASSKEY_NOT_REGISTERED = "passkey_not_registered", e.INVALID_CAPTCHA = "invalid_captcha", e.LINKED_TO_ANOTHER_USER = "linked_to_another_user", e.ALLOWLIST_REJECTED = "allowlist_rejected", e.CANNOT_UNLINK_EMBEDDED_WALLET = "cannot_unlink_embedded_wallet", e.CANNOT_UNLINK_SOLE_ACCOUNT = "cannot_unlink_sole_account", e.CANNOT_LINK_MORE_OF_TYPE = "cannot_link_more_of_type", e.LINKED_ACCOUNT_NOT_FOUND = "linked_account_not_found", e.TOO_MANY_REQUESTS = "too_many_requests", e.RESOURCE_CONFLICT = "resource_conflict", e.INVALID_ORIGIN = "invalid_origin", e.MISSING_ORIGIN = "missing_origin", e.INVALID_NATIVE_APP_ID = "invalid_native_app_id", e.TOKEN_ALREADY_USED = "token_already_used", e.ALREADY_LOGGED_OUT = "already_logged_out", e.NOT_SUPPORTED = "not_supported", e.USER_UNSUBSCRIBED = "user_unsubscribed", e.MAX_APPS_REACHED = "max_apps_reached", e.USER_LIMIT_REACHED = "max_accounts_reached", e.DEVICE_REVOKED = "device_revoked", e.INVALID_DEVICE = "invalid_device", e.WALLET_PASSWORD_EXISTS = "wallet_password_exists", e.OAUTH_STATE_MISMATCH = "oauth_state_mismatch", e.MAX_DENYLIST_ENTRIES_REACHED = "max_denylist_entries_reached", e.MAX_TEST_ACCOUNTS_REACHED = "max_test_accounts_reached", e.DISALLOWED_LOGIN_METHOD = "disallowed_login_method", e.DISALLOWED_PLUS_EMAIL = "disallowed_plus_email", e.DISALLOWED_RECOVERY_METHOD = "disallowed_recovery_method", e.LEGACY_DASHBOARD_LOGIN_CONFIGURATION = "legacy_dashboard_login_configuration", e.CANNOT_SET_PASSWORD = "cannot_set_password", e.INVALID_PKCE_PARAMETERS = "invalid_pkce_parameters", e.INVALID_APP_URL_SCHEME_CONFIGURATION = "invalid_app_url_scheme_configuration", e.CROSS_APP_CONNECTION_NOT_ALLOWED = "cross_app_connection_not_allowed", e.USER_DOES_NOT_EXIST = "user_does_not_exist", e.ALREADY_EXISTS = "resource_already_exists", e.ACCOUNT_TRANSFER_REQUIRED = "account_transfer_required", e.USER_HAS_NOT_DELEGATED_WALLET = "user_has_not_delegated_wallet", e.FEATURE_NOT_ENABLED = "feature_not_enabled", e.ONRAMP_MINIMUM_IDENTITY_VERIFICATION_REQUIRED = "onramp_minimum_identity_verification_required", e.ONRAMP_IDENTITY_VERIFICATION_REQUIRED = "onramp_identity_verification_required", e.ONRAMP_DOCUMENT_VERIFICATION_REQUIRED = "onramp_document_verification_required", e.ONRAMP_UNSUPPORTED_INFORMATION = "onramp_unsupported_information", e.ONRAMP_TRANSACTION_LIMIT_REACHED = "transaction_limit_reached", e.ONRAMP_QUOTE_EXPIRED = "onramp_quote_expired", e.ONRAMP_WALLET_OWNERSHIP_REQUIRED = "onramp_wallet_ownership_required", e.INSUFFICIENT_FUNDS = "insufficient_funds", e.INSUFFICIENT_LIQUIDITY = "insufficient_liquidity", e.TRANSACTION_BROADCAST_FAILURE = "transaction_broadcast_failure", e.TRANSACTION_EXECUTION_FAILURE = "transaction_execution_failure", e.INVALID_SOLANA_TRANSACTION = "invalid_solana_transaction", e.INVALID_POLICY_FORMAT = "invalid_policy_format", e.INVALID_AGGREGATION_FORMAT = "invalid_aggregation_format", e.POLICY_VIOLATION = "policy_violation", e.PENDING_QUORUM_APPROVAL = "pending_quorum_approval", e.AUTHORIZATION_KEY_HAS_ASSOCIATED_WALLETS = "authorization_key_has_associated_wallets", e.COMPLIANCE_BLOCKED = "compliance_blocked", e.INVALID_REQUEST = "invalid_request", e.SIGNUP_DISABLED = "signup_disabled", e.INVALID_STATE = "invalid_state", e.WALLET_ENTITY_ASSIGNMENT_FAILED = "wallet_entity_assignment_failed", e.WALLET_ENTITY_LIMIT_EXCEEDED = "wallet_entity_limit_exceeded", e.WALLET_ENTITY_ALREADY_SET = "wallet_entity_already_set", e.INSUFFICIENT_APP_SECRET_PERMISSIONS = "insufficient_app_secret_permissions", e.REGISTERED_WITH_TMMF_PROVIDER = "registered_with_tmmf_provider", e;
}({}), Dn = (e) => new Promise((t) => {
	setTimeout(() => {
		t();
	}, e);
}), On = (e) => 3 ** e * 500, kn = [
	408,
	409,
	425,
	500,
	502,
	503,
	504
], An = (e, { retryableStatusCodes: t = kn, retryCount: n = 3, retryDelayMilliseconds: r = On, includeRetryAttemptHeader: i = !0 } = {}) => async (a, o) => {
	let s = a instanceof Request ? a : new Request(a, o), c = o?.signal ?? s.signal, l, u = !1, d;
	for (let a = 0; a <= n; a++) {
		let f = new Headers(o?.headers ?? s.headers);
		i && f.set("privy-retry-attempt", String(a));
		try {
			let n = await e(s.clone(), {
				...o,
				headers: f
			});
			if (!t.includes(n.status)) return n;
			d = n, u = !1;
		} catch (e) {
			if (c?.aborted) throw e;
			l === void 0 && (l = e), u = !0;
		}
		a < n && await Dn(r(a));
	}
	if (!u && d !== void 0) return d;
	throw l;
};
// node_modules/js-cookie/dist/js.cookie.mjs
function jn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t];
		for (var r in n) r !== "__proto__" && (e[r] = n[r]);
	}
	return e;
}
var Mn = {
	read: function(e) {
		return e[0] === "\"" && (e = e.slice(1, -1)), e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
	},
	write: function(e) {
		return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
	}
};
function Nn(e, t) {
	function n(n, r, i) {
		if (typeof document < "u") {
			i = jn({}, t, i), typeof i.expires == "number" && (i.expires = new Date(Date.now() + i.expires * 864e5)), i.expires && (i.expires = i.expires.toUTCString()), n = encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
			var a = "";
			for (var o in i) i[o] && (a += "; " + o, i[o] !== !0 && (a += "=" + i[o].split(";")[0]));
			return document.cookie = n + "=" + e.write(r, n) + a;
		}
	}
	function r(t) {
		if (!(typeof document > "u" || arguments.length && !t)) {
			for (var n = document.cookie ? document.cookie.split("; ") : [], r = {}, i = 0; i < n.length; i++) {
				var a = n[i].split("="), o = a.slice(1).join("=");
				try {
					var s = decodeURIComponent(a[0]);
					if (s in r || (r[s] = e.read(o, s)), t === s) break;
				} catch {}
			}
			return t ? r[t] : r;
		}
	}
	return Object.create({
		set: n,
		get: r,
		remove: function(e, t) {
			n(e, "", jn({}, t, { expires: -1 }));
		},
		withAttributes: function(e) {
			return Nn(this.converter, jn({}, this.attributes, e));
		},
		withConverter: function(e) {
			return Nn(jn({}, this.converter, e), this.attributes);
		}
	}, {
		attributes: { value: Object.freeze(t) },
		converter: { value: Object.freeze(e) }
	});
}
var Pn = Nn(Mn, { path: "/" }), Fn = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : (n = typeof globalThis < "u" ? globalThis : n || self, n.fetchRetry = i());
	})(n, (function() {
		var e = function(e, r) {
			if (r ||= {}, typeof e != "function") throw new n("fetch must be a function");
			if (typeof r != "object") throw new n("defaults must be an object");
			if (r.retries !== void 0 && !t(r.retries)) throw new n("retries must be a positive integer");
			if (r.retryDelay !== void 0 && !t(r.retryDelay) && typeof r.retryDelay != "function") throw new n("retryDelay must be a positive integer or a function returning a positive integer");
			if (r.retryOn !== void 0 && !Array.isArray(r.retryOn) && typeof r.retryOn != "function") throw new n("retryOn property expects an array or function");
			return r = Object.assign({
				retries: 3,
				retryDelay: 1e3,
				retryOn: []
			}, r), function(i, a) {
				var o = r.retries, s = r.retryDelay, c = r.retryOn;
				if (a && a.retries !== void 0) {
					if (t(a.retries)) o = a.retries;
					else throw new n("retries must be a positive integer");
				}
				if (a && a.retryDelay !== void 0) {
					if (t(a.retryDelay) || typeof a.retryDelay == "function") s = a.retryDelay;
					else throw new n("retryDelay must be a positive integer or a function returning a positive integer");
				}
				if (a && a.retryOn) {
					if (Array.isArray(a.retryOn) || typeof a.retryOn == "function") c = a.retryOn;
					else throw new n("retryOn property expects an array or function");
				}
				return new Promise(function(t, n) {
					var r = function(r) {
						e(typeof Request < "u" && i instanceof Request ? i.clone() : i, a).then(function(e) {
							if (Array.isArray(c) && c.indexOf(e.status) === -1) t(e);
							else if (typeof c == "function") try {
								return Promise.resolve(c(r, null, e)).then(function(n) {
									n ? l(r, null, e) : t(e);
								}).catch(n);
							} catch (e) {
								n(e);
							}
							else r < o ? l(r, null, e) : t(e);
						}).catch(function(e) {
							if (typeof c == "function") try {
								Promise.resolve(c(r, e, null)).then(function(t) {
									t ? l(r, e, null) : n(e);
								}).catch(function(e) {
									n(e);
								});
							} catch (e) {
								n(e);
							}
							else r < o ? l(r, e, null) : n(e);
						});
					};
					function l(e, t, n) {
						var i = typeof s == "function" ? s(e, t, n) : s;
						setTimeout(function() {
							r(++e);
						}, i);
					}
					r(0);
				});
			};
		};
		function t(e) {
			return Number.isInteger(e) && e >= 0;
		}
		function n(e) {
			this.name = "ArgumentError", this.message = e;
		}
		return e;
	}));
})))(), 1), In = {
	AC: "40123",
	AD: "312345",
	AE: "501234567",
	AF: "701234567",
	AG: "2684641234",
	AI: "2642351234",
	AL: "672123456",
	AM: "77123456",
	AO: "923123456",
	AR: "91123456789",
	AS: "6847331234",
	AT: "664123456",
	AU: "412345678",
	AW: "5601234",
	AX: "412345678",
	AZ: "401234567",
	BA: "61123456",
	BB: "2462501234",
	BD: "1812345678",
	BE: "450001234",
	BF: "70123456",
	BG: "43012345",
	BH: "36001234",
	BI: "79561234",
	BJ: "0195123456",
	BL: "690001234",
	BM: "4413701234",
	BN: "7123456",
	BO: "71234567",
	BQ: "3181234",
	BR: "11961234567",
	BS: "2423591234",
	BT: "17123456",
	BW: "71123456",
	BY: "294911911",
	BZ: "6221234",
	CA: "5062345678",
	CC: "412345678",
	CD: "991234567",
	CF: "70012345",
	CG: "061234567",
	CH: "781234567",
	CI: "0123456789",
	CK: "71234",
	CL: "221234567",
	CM: "671234567",
	CN: "13123456789",
	CO: "3211234567",
	CR: "83123456",
	CU: "51234567",
	CV: "9911234",
	CW: "95181234",
	CX: "412345678",
	CY: "96123456",
	CZ: "601123456",
	DE: "15123456789",
	DJ: "77831001",
	DK: "34412345",
	DM: "7672251234",
	DO: "8092345678",
	DZ: "551234567",
	EC: "991234567",
	EE: "51234567",
	EG: "1001234567",
	EH: "650123456",
	ER: "7123456",
	ES: "612345678",
	ET: "911234567",
	FI: "412345678",
	FJ: "7012345",
	FK: "51234",
	FM: "3501234",
	FO: "211234",
	FR: "612345678",
	GA: "06031234",
	GB: "7400123456",
	GD: "4734031234",
	GE: "555123456",
	GF: "694201234",
	GG: "7781123456",
	GH: "231234567",
	GI: "57123456",
	GL: "221234",
	GM: "3012345",
	GN: "601123456",
	GP: "690001234",
	GQ: "222123456",
	GR: "6912345678",
	GT: "51234567",
	GU: "6713001234",
	GW: "955012345",
	GY: "6091234",
	HK: "51234567",
	HN: "91234567",
	HR: "921234567",
	HT: "34101234",
	HU: "201234567",
	ID: "812345678",
	IE: "850123456",
	IL: "502345678",
	IM: "7924123456",
	IN: "8123456789",
	IO: "3801234",
	IQ: "7912345678",
	IR: "9123456789",
	IS: "6111234",
	IT: "3123456789",
	JE: "7797712345",
	JM: "8762101234",
	JO: "790123456",
	JP: "9012345678",
	KE: "712123456",
	KG: "700123456",
	KH: "91234567",
	KI: "72001234",
	KM: "3212345",
	KN: "8697652917",
	KP: "1921234567",
	KR: "1020000000",
	KW: "50012345",
	KY: "3453231234",
	KZ: "7710009998",
	LA: "2023123456",
	LB: "71123456",
	LC: "7582845678",
	LI: "660234567",
	LK: "712345678",
	LR: "770123456",
	LS: "50123456",
	LT: "61234567",
	LU: "628123456",
	LV: "21234567",
	LY: "912345678",
	MA: "650123456",
	MC: "612345678",
	MD: "62112345",
	ME: "60123456",
	MF: "690001234",
	MG: "321234567",
	MH: "2351234",
	MK: "72345678",
	ML: "65012345",
	MM: "92123456",
	MN: "88123456",
	MO: "66123456",
	MP: "6702345678",
	MQ: "696201234",
	MR: "22123456",
	MS: "6644923456",
	MT: "96961234",
	MU: "52512345",
	MV: "7712345",
	MW: "991234567",
	MX: "2221234567",
	MY: "123456789",
	MZ: "821234567",
	NA: "811234567",
	NC: "751234",
	NE: "93123456",
	NF: "381234",
	NG: "8021234567",
	NI: "81234567",
	NL: "612345678",
	NO: "40612345",
	NP: "9841234567",
	NR: "5551234",
	NU: "8884012",
	NZ: "211234567",
	OM: "92123456",
	PA: "61234567",
	PE: "912345678",
	PF: "87123456",
	PG: "70123456",
	PH: "9051234567",
	PK: "3012345678",
	PL: "512345678",
	PM: "551234",
	PR: "7872345678",
	PS: "599123456",
	PT: "912345678",
	PW: "6201234",
	PY: "961456789",
	QA: "33123456",
	RE: "692123456",
	RO: "712034567",
	RS: "601234567",
	RU: "9123456789",
	RW: "720123456",
	SA: "512345678",
	SB: "7421234",
	SC: "2510123",
	SD: "911231234",
	SE: "701234567",
	SG: "81234567",
	SH: "51234",
	SI: "31234567",
	SJ: "41234567",
	SK: "912123456",
	SL: "25123456",
	SM: "66661212",
	SN: "701234567",
	SO: "71123456",
	SR: "7412345",
	SS: "977123456",
	ST: "9812345",
	SV: "70123456",
	SX: "7215205678",
	SY: "944567890",
	SZ: "76123456",
	TA: "8999",
	TC: "6492311234",
	TD: "63012345",
	TG: "90112345",
	TH: "812345678",
	TJ: "917123456",
	TK: "7290",
	TL: "77212345",
	TM: "66123456",
	TN: "20123456",
	TO: "7715123",
	TR: "5012345678",
	TT: "8682911234",
	TV: "901234",
	TW: "912345678",
	TZ: "621234567",
	UA: "501234567",
	UG: "712345678",
	US: "2015550123",
	UY: "94231234",
	UZ: "912345678",
	VA: "3123456789",
	VC: "7844301234",
	VE: "4121234567",
	VG: "2843001234",
	VI: "3406421234",
	VN: "912345678",
	VU: "5912345",
	WF: "821234",
	WS: "7212345",
	XK: "43201234",
	YE: "712345678",
	YT: "639012345",
	ZA: "711234567",
	ZM: "955123456",
	ZW: "712345678"
}, Ln = {
	version: 4,
	country_calling_codes: {
		1: [
			"US",
			"AG",
			"AI",
			"AS",
			"BB",
			"BM",
			"BS",
			"CA",
			"DM",
			"DO",
			"GD",
			"GU",
			"JM",
			"KN",
			"KY",
			"LC",
			"MP",
			"MS",
			"PR",
			"SX",
			"TC",
			"TT",
			"VC",
			"VG",
			"VI"
		],
		7: ["RU", "KZ"],
		20: ["EG"],
		27: ["ZA"],
		30: ["GR"],
		31: ["NL"],
		32: ["BE"],
		33: ["FR"],
		34: ["ES"],
		36: ["HU"],
		39: ["IT", "VA"],
		40: ["RO"],
		41: ["CH"],
		43: ["AT"],
		44: [
			"GB",
			"GG",
			"IM",
			"JE"
		],
		45: ["DK"],
		46: ["SE"],
		47: ["NO", "SJ"],
		48: ["PL"],
		49: ["DE"],
		51: ["PE"],
		52: ["MX"],
		53: ["CU"],
		54: ["AR"],
		55: ["BR"],
		56: ["CL"],
		57: ["CO"],
		58: ["VE"],
		60: ["MY"],
		61: [
			"AU",
			"CC",
			"CX"
		],
		62: ["ID"],
		63: ["PH"],
		64: ["NZ"],
		65: ["SG"],
		66: ["TH"],
		81: ["JP"],
		82: ["KR"],
		84: ["VN"],
		86: ["CN"],
		90: ["TR"],
		91: ["IN"],
		92: ["PK"],
		93: ["AF"],
		94: ["LK"],
		95: ["MM"],
		98: ["IR"],
		211: ["SS"],
		212: ["MA", "EH"],
		213: ["DZ"],
		216: ["TN"],
		218: ["LY"],
		220: ["GM"],
		221: ["SN"],
		222: ["MR"],
		223: ["ML"],
		224: ["GN"],
		225: ["CI"],
		226: ["BF"],
		227: ["NE"],
		228: ["TG"],
		229: ["BJ"],
		230: ["MU"],
		231: ["LR"],
		232: ["SL"],
		233: ["GH"],
		234: ["NG"],
		235: ["TD"],
		236: ["CF"],
		237: ["CM"],
		238: ["CV"],
		239: ["ST"],
		240: ["GQ"],
		241: ["GA"],
		242: ["CG"],
		243: ["CD"],
		244: ["AO"],
		245: ["GW"],
		246: ["IO"],
		247: ["AC"],
		248: ["SC"],
		249: ["SD"],
		250: ["RW"],
		251: ["ET"],
		252: ["SO"],
		253: ["DJ"],
		254: ["KE"],
		255: ["TZ"],
		256: ["UG"],
		257: ["BI"],
		258: ["MZ"],
		260: ["ZM"],
		261: ["MG"],
		262: ["RE", "YT"],
		263: ["ZW"],
		264: ["NA"],
		265: ["MW"],
		266: ["LS"],
		267: ["BW"],
		268: ["SZ"],
		269: ["KM"],
		290: ["SH", "TA"],
		291: ["ER"],
		297: ["AW"],
		298: ["FO"],
		299: ["GL"],
		350: ["GI"],
		351: ["PT"],
		352: ["LU"],
		353: ["IE"],
		354: ["IS"],
		355: ["AL"],
		356: ["MT"],
		357: ["CY"],
		358: ["FI", "AX"],
		359: ["BG"],
		370: ["LT"],
		371: ["LV"],
		372: ["EE"],
		373: ["MD"],
		374: ["AM"],
		375: ["BY"],
		376: ["AD"],
		377: ["MC"],
		378: ["SM"],
		380: ["UA"],
		381: ["RS"],
		382: ["ME"],
		383: ["XK"],
		385: ["HR"],
		386: ["SI"],
		387: ["BA"],
		389: ["MK"],
		420: ["CZ"],
		421: ["SK"],
		423: ["LI"],
		500: ["FK"],
		501: ["BZ"],
		502: ["GT"],
		503: ["SV"],
		504: ["HN"],
		505: ["NI"],
		506: ["CR"],
		507: ["PA"],
		508: ["PM"],
		509: ["HT"],
		590: [
			"GP",
			"BL",
			"MF"
		],
		591: ["BO"],
		592: ["GY"],
		593: ["EC"],
		594: ["GF"],
		595: ["PY"],
		596: ["MQ"],
		597: ["SR"],
		598: ["UY"],
		599: ["CW", "BQ"],
		670: ["TL"],
		672: ["NF"],
		673: ["BN"],
		674: ["NR"],
		675: ["PG"],
		676: ["TO"],
		677: ["SB"],
		678: ["VU"],
		679: ["FJ"],
		680: ["PW"],
		681: ["WF"],
		682: ["CK"],
		683: ["NU"],
		685: ["WS"],
		686: ["KI"],
		687: ["NC"],
		688: ["TV"],
		689: ["PF"],
		690: ["TK"],
		691: ["FM"],
		692: ["MH"],
		850: ["KP"],
		852: ["HK"],
		853: ["MO"],
		855: ["KH"],
		856: ["LA"],
		880: ["BD"],
		886: ["TW"],
		960: ["MV"],
		961: ["LB"],
		962: ["JO"],
		963: ["SY"],
		964: ["IQ"],
		965: ["KW"],
		966: ["SA"],
		967: ["YE"],
		968: ["OM"],
		970: ["PS"],
		971: ["AE"],
		972: ["IL"],
		973: ["BH"],
		974: ["QA"],
		975: ["BT"],
		976: ["MN"],
		977: ["NP"],
		992: ["TJ"],
		993: ["TM"],
		994: ["AZ"],
		995: ["GE"],
		996: ["KG"],
		998: ["UZ"]
	},
	countries: {
		AC: [
			"247",
			"00",
			"(?:[01589]\\d|[2-467])\\d{4}",
			[5, 6]
		],
		AD: [
			"376",
			"00",
			"(?:1|6\\d)\\d{7}|[135-9]\\d{5}",
			[
				6,
				8,
				9
			],
			[
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["[135-9]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["1"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6"]
				]
			]
		],
		AE: [
			"971",
			"00",
			"(?:[4-7]\\d|9[0-689])\\d{7}|800\\d{2,9}|[2-4679]\\d{7}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{2,9})",
					"$1 $2",
					["60|8"]
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[236]|[479][2-8]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{5})",
					"$1 $2 $3",
					["[479]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["5"],
					"0$1"
				]
			],
			"0"
		],
		AF: [
			"93",
			"00",
			"[2-7]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[2-7]"],
				"0$1"
			]],
			"0"
		],
		AG: [
			"1",
			"011",
			"(?:268|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([457]\\d{6})$|1",
			"268$1",
			0,
			"268"
		],
		AI: [
			"1",
			"011",
			"(?:264|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2457]\\d{6})$|1",
			"264$1",
			0,
			"264"
		],
		AL: [
			"355",
			"00",
			"(?:700\\d\\d|900)\\d{3}|8\\d{5,7}|(?:[2-5]|6\\d)\\d{7}",
			[
				6,
				7,
				8,
				9
			],
			[
				[
					"(\\d{3})(\\d{3,4})",
					"$1 $2",
					["80|9"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["4[2-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2358][2-5]|4"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[23578]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["6"],
					"0$1"
				]
			],
			"0"
		],
		AM: [
			"374",
			"00",
			"(?:[1-489]\\d|55|60|77)\\d{6}",
			[8],
			[
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["[89]0"],
					"0 $1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["2|3[12]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["1|47"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["[3-9]"],
					"0$1"
				]
			],
			"0"
		],
		AO: [
			"244",
			"00",
			"[29]\\d{8}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[29]"]
			]]
		],
		AR: [
			"54",
			"00",
			"(?:11|[89]\\d\\d)\\d{8}|[2368]\\d{9}",
			[10, 11],
			[
				[
					"(\\d{4})(\\d{2})(\\d{4})",
					"$1 $2-$3",
					[
						"2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9])",
						"2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8]))|2(?:2[24-9]|3[1-59]|47)",
						"2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5[56][46]|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]",
						"2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|58|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|54(?:4|5[13-7]|6[89])|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:454|85[56])[46]|3(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"
					],
					"0$1",
					1
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2-$3",
					["1"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[68]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2-$3",
					["[23]"],
					"0$1",
					1
				],
				[
					"(\\d)(\\d{4})(\\d{2})(\\d{4})",
					"$2 15-$3-$4",
					[
						"9(?:2[2-469]|3[3-578])",
						"9(?:2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9]))",
						"9(?:2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8])))|92(?:2[24-9]|3[1-59]|47)",
						"9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5(?:[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]",
						"9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|5(?:4(?:4|5[13-7]|6[89])|[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"
					],
					"0$1",
					0,
					"$1 $2 $3-$4"
				],
				[
					"(\\d)(\\d{2})(\\d{4})(\\d{4})",
					"$2 15-$3-$4",
					["91"],
					"0$1",
					0,
					"$1 $2 $3-$4"
				],
				[
					"(\\d{3})(\\d{3})(\\d{5})",
					"$1-$2-$3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{4})",
					"$2 15-$3-$4",
					["9"],
					"0$1",
					0,
					"$1 $2 $3-$4"
				]
			],
			"0",
			0,
			"0?(?:(11|2(?:2(?:02?|[13]|2[13-79]|4[1-6]|5[2457]|6[124-8]|7[1-4]|8[13-6]|9[1267])|3(?:02?|1[467]|2[03-6]|3[13-8]|[49][2-6]|5[2-8]|[67])|4(?:7[3-578]|9)|6(?:[0136]|2[24-6]|4[6-8]?|5[15-8])|80|9(?:0[1-3]|[19]|2\\d|3[1-6]|4[02568]?|5[2-4]|6[2-46]|72?|8[23]?))|3(?:3(?:2[79]|6|8[2578])|4(?:0[0-24-9]|[12]|3[5-8]?|4[24-7]|5[4-68]?|6[02-9]|7[126]|8[2379]?|9[1-36-8])|5(?:1|2[1245]|3[237]?|4[1-46-9]|6[2-4]|7[1-6]|8[2-5]?)|6[24]|7(?:[069]|1[1568]|2[15]|3[145]|4[13]|5[14-8]|7[2-57]|8[126])|8(?:[01]|2[15-7]|3[2578]?|4[13-6]|5[4-8]?|6[1-357-9]|7[36-8]?|8[5-8]?|9[124])))15)?",
			"9$1"
		],
		AS: [
			"1",
			"011",
			"(?:[58]\\d\\d|684|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([267]\\d{6})$|1",
			"684$1",
			0,
			"684"
		],
		AT: [
			"43",
			"00",
			"1\\d{3,12}|2\\d{6,12}|43(?:(?:0\\d|5[02-9])\\d{3,9}|2\\d{4,5}|[3467]\\d{4}|8\\d{4,6}|9\\d{4,7})|5\\d{4,12}|8\\d{7,12}|9\\d{8,12}|(?:[367]\\d|4[0-24-9])\\d{4,11}",
			[
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d)(\\d{3,12})",
					"$1 $2",
					["1(?:11|[2-9])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})",
					"$1 $2",
					["517"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3,5})",
					"$1 $2",
					["5[079]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,10})",
					"$1 $2",
					["(?:31|4)6|51|6(?:48|5[0-3579]|[6-9])|7(?:20|32|8)|[89]", "(?:31|4)6|51|6(?:485|5[0-3579]|[6-9])|7(?:20|32|8)|[89]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3,9})",
					"$1 $2",
					["[2-467]|5[2-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["5"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4,7})",
					"$1 $2 $3",
					["5"],
					"0$1"
				]
			],
			"0"
		],
		AU: [
			"61",
			"001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011",
			"1(?:[0-79]\\d{7}(?:\\d(?:\\d{2})?)?|8[0-24-9]\\d{7})|[2-478]\\d{8}|1\\d{4,7}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				12
			],
			[
				[
					"(\\d{2})(\\d{3,4})",
					"$1 $2",
					["16"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2,4})",
					"$1 $2 $3",
					["16"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["14|4"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[2378]"],
					"(0$1)"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1(?:30|[89])"]
				]
			],
			"0",
			0,
			"(183[12])|0",
			0,
			0,
			0,
			[
				["(?:(?:241|349)0\\d\\d|8(?:51(?:0(?:0[03-9]|[12479]\\d|3[2-9]|5[0-8]|6[1-9]|8[0-7])|1(?:[0235689]\\d|1[0-69]|4[0-589]|7[0-47-9])|2(?:0[0-79]|[18][13579]|2[14-9]|3[0-46-9]|[4-6]\\d|7[89]|9[0-4])|[34]\\d\\d)|91(?:(?:[0-58]\\d|6[0135-9])\\d|7(?:0[0-24-9]|[1-9]\\d)|9(?:[0-46-9]\\d|5[0-79]))))\\d{3}|(?:2(?:[0-26-9]\\d|3[0-8]|4[02-9]|5[0135-9])|3(?:[0-3589]\\d|4[0-578]|6[1-9]|7[0-35-9])|7(?:[013-57-9]\\d|2[0-8])|8(?:55|6[0-8]|[78]\\d|9[02-9]))\\d{6}", [9]],
				["4(?:79[01]|83[0-36-9]|9(?:5[0-3]|6[0-4]))\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}", [9]],
				["180(?:0\\d{3}|2)\\d{3}", [7, 10]],
				["190[0-26]\\d{6}", [10]],
				0,
				0,
				0,
				["163\\d{2,6}", [
					5,
					6,
					7,
					8,
					9
				]],
				["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]],
				["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [
					6,
					8,
					10,
					12
				]]
			],
			"0011"
		],
		AW: [
			"297",
			"00",
			"(?:[25-79]\\d\\d|800)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[25-9]"]
			]]
		],
		AX: [
			"358",
			"00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))",
			"2\\d{4,9}|35\\d{4,5}|(?:60\\d\\d|800)\\d{4,6}|7\\d{5,11}|(?:[14]\\d|3[0-46-9]|50)\\d{4,8}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			0,
			"0",
			0,
			0,
			0,
			0,
			"18",
			0,
			"00"
		],
		AZ: [
			"994",
			"00",
			"365\\d{6}|(?:[124579]\\d|60|88)\\d{7}",
			[9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["90"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					[
						"1[28]|2|365|46",
						"1[28]|2|365[45]|46",
						"1[28]|2|365(?:4|5[02])|46"
					],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[13-9]"],
					"0$1"
				]
			],
			"0"
		],
		BA: [
			"387",
			"00",
			"6\\d{8}|(?:[35689]\\d|49|70)\\d{6}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6[1-3]|[7-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2-$3",
					["[3-5]|6[56]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["6"],
					"0$1"
				]
			],
			"0"
		],
		BB: [
			"1",
			"011",
			"(?:246|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"246$1",
			0,
			"246"
		],
		BD: [
			"880",
			"00",
			"[1-469]\\d{9}|8[0-79]\\d{7,8}|[2-79]\\d{8}|[2-9]\\d{7}|[3-9]\\d{6}|[57-9]\\d{5}",
			[
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{4,6})",
					"$1-$2",
					["31[5-8]|[459]1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,7})",
					"$1-$2",
					["3(?:[67]|8[013-9])|4(?:6[168]|7|[89][18])|5(?:6[128]|9)|6(?:[15]|28)|7[2-589]|8(?:0[014-9]|[12])|9[358]|(?:3[2-5]|4[235]|5[2-578]|6[0389]|76|8[3-7]|9[24])1|(?:44|66)[01346-9]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3,6})",
					"$1-$2",
					["[13-9]|2[23]"],
					"0$1"
				],
				[
					"(\\d)(\\d{7,8})",
					"$1-$2",
					["2"],
					"0$1"
				]
			],
			"0"
		],
		BE: [
			"32",
			"00",
			"4\\d{8}|[1-9]\\d{7}",
			[8, 9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["(?:80|9)0"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[239]|4[23]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[15-8]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["4"],
					"0$1"
				]
			],
			"0"
		],
		BF: [
			"226",
			"00",
			"[024-7]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[024-7]"]
			]]
		],
		BG: [
			"359",
			"00",
			"00800\\d{7}|[2-7]\\d{6,7}|[89]\\d{6,8}|2\\d{5}",
			[
				6,
				7,
				8,
				9,
				12
			],
			[
				[
					"(\\d)(\\d)(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["43[1-6]|70[1-9]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2,3})",
					"$1 $2 $3",
					["[356]|4[124-7]|7[1-9]|8[1-6]|9[1-7]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["(?:70|8)0"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})",
					"$1 $2 $3",
					["43[1-7]|7"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[48]|9[08]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["9"],
					"0$1"
				]
			],
			"0"
		],
		BH: [
			"973",
			"00",
			"[136-9]\\d{7}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[13679]|8[02-4679]"]
			]]
		],
		BI: [
			"257",
			"00",
			"(?:[267]\\d|31)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[2367]"]
			]]
		],
		BJ: [
			"229",
			"00",
			"01\\d{8}",
			[10],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4 $5",
				["0"]
			]]
		],
		BL: [
			"590",
			"00",
			"7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:59(?:0(?:2[7-9]|3[3-7]|5[12]|87)|87\\d)|80[6-9]\\d\\d)\\d{4}"],
				["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],
				["80[0-5]\\d{6}"],
				["8[129]\\d{7}"],
				0,
				0,
				0,
				0,
				["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]
			]
		],
		BM: [
			"1",
			"011",
			"(?:441|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"441$1",
			0,
			"441"
		],
		BN: [
			"673",
			"00",
			"[2-578]\\d{6}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-578]"]
			]]
		],
		BO: [
			"591",
			"00(?:1\\d)?",
			"(?:[2-7]\\d\\d|8001)\\d{5}",
			[8, 9],
			[
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["[23]|4[46]|50"]
				],
				[
					"(\\d{8})",
					"$1",
					["[5-7]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["8"]
				]
			],
			"0",
			0,
			"0(1\\d)?"
		],
		BQ: [
			"599",
			"00",
			"(?:[34]1|7\\d)\\d{5}",
			[7],
			0,
			0,
			0,
			0,
			0,
			0,
			"[347]"
		],
		BR: [
			"55",
			"00(?:1[245]|2[1-35]|31|4[13]|[56]5|99)",
			"[1-467]\\d{9,10}|55[0-46-9]\\d{8}|[34]\\d{7}|55\\d{7,8}|(?:5[0-46-9]|[89]\\d)\\d{7,9}",
			[
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{4})(\\d{4})",
					"$1-$2",
					["300|4(?:0[02]|37|86)", "300|4(?:0(?:0|20)|370|864)"]
				],
				[
					"(\\d{3})(\\d{2,3})(\\d{4})",
					"$1 $2 $3",
					["(?:[358]|90)0"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2-$3",
					["(?:[14689][1-9]|2[12478]|3[1-578]|5[13-5]|7[13-579])[2-57]"],
					"($1)"
				],
				[
					"(\\d{2})(\\d{5})(\\d{4})",
					"$1 $2-$3",
					["[16][1-9]|[2-57-9]"],
					"($1)"
				]
			],
			"0",
			0,
			"(?:0|90)(?:(1[245]|2[1-35]|31|4[13]|[56]5|99)(\\d{10,11}))?",
			"$2"
		],
		BS: [
			"1",
			"011",
			"(?:242|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([3-8]\\d{6})$|1",
			"242$1",
			0,
			"242"
		],
		BT: [
			"975",
			"00",
			"[178]\\d{7}|[2-8]\\d{6}",
			[7, 8],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[2-6]|7[246]|8[2-4]"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["1[67]|[78]"]
			]]
		],
		BW: [
			"267",
			"00",
			"90\\d{5}|(?:0800|[2-6]|(?:7|800)\\d)\\d{6}",
			[
				7,
				8,
				10
			],
			[
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["90"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[2-6]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["7"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		BY: [
			"375",
			"810",
			"(?:[12]\\d|33|44|902)\\d{7}|8(?:0[0-79]\\d{5,7}|[1-7]\\d{9})|8(?:1[0-489]|[5-79]\\d)\\d{7}|8[1-79]\\d{6,7}|8[0-79]\\d{5}|8\\d{5}",
			[
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["800"],
					"8 $1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,4})",
					"$1 $2 $3",
					["800"],
					"8 $1"
				],
				[
					"(\\d{4})(\\d{2})(\\d{3})",
					"$1 $2-$3",
					["1(?:5[169]|6[3-5]|7[179])|2(?:1[35]|2[34]|3[3-5])", "1(?:5[169]|6(?:3[1-3]|4|5[125])|7(?:1[3-9]|7[0-24-6]|9[2-7]))|2(?:1[35]|2[34]|3[3-5])"],
					"8 0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["1(?:[56]|7[467])|2[1-3]"],
					"8 0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["[1-4]"],
					"8 0$1"
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"8 $1"
				]
			],
			"8",
			0,
			"0|80?",
			0,
			0,
			0,
			0,
			"8~10"
		],
		BZ: [
			"501",
			"00",
			"(?:0800\\d|[2-8])\\d{6}",
			[7, 11],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["[2-8]"]
			], [
				"(\\d)(\\d{3})(\\d{4})(\\d{3})",
				"$1-$2-$3-$4",
				["0"]
			]]
		],
		CA: [
			"1",
			"011",
			"[2-9]\\d{9}|3\\d{6}",
			[7, 10],
			0,
			"1",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:2(?:04|[23]6|[48]9|5[07]|[67]3)|3(?:06|43|54|6[578]|82)|4(?:03|1[68]|[26]8|3[178]|50|74)|5(?:06|1[49]|48|79|8[147])|6(?:04|[18]3|39|47|72)|7(?:0[59]|42|53|78|8[02])|8(?:[06]7|19|25|7[39])|9(?:0[25]|42))[2-9]\\d{6}", [10]],
				["", [10]],
				["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}", [10]],
				["900[2-9]\\d{6}", [10]],
				["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|(?:5(?:2[125-9]|3[23]|44|66|77|88)|6(?:22|33))[2-9]\\d{6}", [10]],
				0,
				["310\\d{4}", [7]],
				0,
				["600[2-9]\\d{6}", [10]]
			]
		],
		CC: [
			"61",
			"001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011",
			"1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}",
			[
				6,
				7,
				8,
				9,
				10,
				12
			],
			0,
			"0",
			0,
			"([59]\\d{7})$|0",
			"8$1",
			0,
			0,
			[
				["8(?:51(?:0(?:02|31|60|89)|1(?:18|76)|223)|91(?:0(?:1[0-2]|29)|1(?:[28]2|50|79)|2(?:10|64)|3(?:[06]8|22)|4[29]8|62\\d|70[23]|959))\\d{3}", [9]],
				["4(?:79[01]|83[0-36-9]|9(?:5[0-3]|6[0-4]))\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}", [9]],
				["180(?:0\\d{3}|2)\\d{3}", [7, 10]],
				["190[0-26]\\d{6}", [10]],
				0,
				0,
				0,
				0,
				["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]],
				["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [
					6,
					8,
					10,
					12
				]]
			],
			"0011"
		],
		CD: [
			"243",
			"00",
			"(?:(?:[189]|5\\d)\\d|2)\\d{7}|[1-68]\\d{6}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["88"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["[1-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["5"],
					"0$1"
				]
			],
			"0"
		],
		CF: [
			"236",
			"00",
			"8776\\d{4}|(?:[27]\\d|61)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[26-8]"]
			]]
		],
		CG: [
			"242",
			"00",
			"222\\d{6}|(?:0\\d|80)\\d{7}",
			[9],
			[[
				"(\\d)(\\d{4})(\\d{4})",
				"$1 $2 $3",
				["8"]
			], [
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[02]"]
			]]
		],
		CH: [
			"41",
			"00",
			"8\\d{11}|[2-9]\\d{8}",
			[9, 12],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8[047]|90"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[2-79]|81"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4 $5",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		CI: [
			"225",
			"00",
			"[02]\\d{9}",
			[10],
			[[
				"(\\d{2})(\\d{2})(\\d)(\\d{5})",
				"$1 $2 $3 $4",
				["2"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{4})",
				"$1 $2 $3 $4",
				["0"]
			]]
		],
		CK: [
			"682",
			"00",
			"[2-578]\\d{4}",
			[5],
			[[
				"(\\d{2})(\\d{3})",
				"$1 $2",
				["[2-578]"]
			]]
		],
		CL: [
			"56",
			"(?:0|1(?:1[0-69]|2[02-5]|5[13-58]|69|7[0167]|8[018]))0",
			"12300\\d{6}|6\\d{9,10}|[2-9]\\d{8}",
			[
				9,
				10,
				11
			],
			[
				[
					"(\\d{5})(\\d{4})",
					"$1 $2",
					["219", "2196"],
					"($1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["60|809"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["44"]
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2[1-36]"],
					"($1)"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["9(?:10|[2-9])"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["3[2-5]|[47]|5[1-3578]|6[13-57]|8(?:0[1-8]|[1-9])"],
					"($1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["60|8"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["60"]
				]
			]
		],
		CM: [
			"237",
			"00",
			"[26]\\d{8}|88\\d{6,7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["88"]
			], [
				"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4 $5",
				["[26]|88"]
			]]
		],
		CN: [
			"86",
			"00|1(?:[12]\\d|79)\\d\\d00",
			"(?:(?:1[03-689]|2\\d)\\d\\d|6)\\d{8}|1\\d{10}|[126]\\d{6}(?:\\d(?:\\d{2})?)?|86\\d{5,6}|(?:[3-579]\\d|8[0-57-9])\\d{5,9}",
			[
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					[
						"101",
						"1010",
						"10100"
					],
					"0$1"
				],
				[
					"(\\d{2})(\\d{5,6})",
					"$1 $2",
					[
						"(?:10|2[0-57-9])[19]|3(?:[15]|35|49|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3|4[13]|5[1-5]|9[0-35-9])|[39]7[0-79]",
						"10(?:12|9[56])|2[0-57-9](?:1[02]|9[56])|(?:3(?:[15]\\d|35|49|7[0-79]|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))1",
						"10(?:123|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|(?:3(?:[15]\\d|35|49|7[0-79]|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))12",
						"10(?:123|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|(?:3(?:[15]\\d|35|49|7[0-79]|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))123"
					],
					"0$1"
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["101", "1010"]
				],
				[
					"(\\d{3})(\\d{5,6})",
					"$1 $2",
					[
						"3(?:[15]|35|49|7[0-79]|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]|4[13]|5[1-5])",
						"(?:3(?:[15]\\d|35|49|7[0-79]|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))[19]",
						"(?:3(?:[15]\\d|35|49|7[0-79]|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:10|9[56])",
						"(?:3(?:[15]\\d|35|49|7[0-79]|9[1-68])|4(?:1[125-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-35]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:100|9[56])"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[48]0"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					[
						"10|2(?:[02-57-9]|1[1-9])",
						"10|2(?:[02-57-9]|1[1-9])",
						"10[0-79]|2(?:[02-57-9]|1[1-79])|(?:10|21)8(?:0[1-9]|[1-9])"
					],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["3(?:[3-59]|7[02-6])|4(?:1[25-9]|[26-8]|3[3-9]|5[2-9])|5(?:3[03-9]|[468]|7[028]|9[2-46-9])|6|7(?:[0-247]|3[04-9]|5[0-4689]|6[2368])|8(?:[1-358]|9[1-7])|9(?:[013479]|5[1-5])|(?:31|55|79|87)[02-9]"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{7,8})",
					"$1 $2",
					["9"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[3-578]"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["1[3-9]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3 $4",
					["[12]"],
					"0$1",
					1
				]
			],
			"0",
			0,
			"(1(?:[12]\\d|79)\\d\\d)|0",
			0,
			0,
			0,
			0,
			"00"
		],
		CO: [
			"57",
			"00(?:4(?:[14]4|56)|[579])",
			"(?:46|60\\d\\d)\\d{6}|(?:1\\d|[39])\\d{9}",
			[
				8,
				10,
				11
			],
			[
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["46"]
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["6|90"],
					"($1)"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["3[0-357]|94"]
				],
				[
					"(\\d)(\\d{3})(\\d{7})",
					"$1-$2-$3",
					["1"],
					"0$1",
					0,
					"$1 $2 $3"
				]
			],
			"0",
			0,
			"0([3579]|4(?:[14]4|56))?"
		],
		CR: [
			"506",
			"00",
			"(?:8\\d|90)\\d{8}|(?:[24-8]\\d{3}|3005)\\d{4}",
			[8, 10],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2-7]|8[3-9]"]
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"$1-$2-$3",
				["[89]"]
			]],
			0,
			0,
			"(19(?:0[01589]|1[129]|20|5[45]|6[56]|75|88|99))"
		],
		CU: [
			"53",
			"119",
			"(?:[2-7]|8\\d\\d)\\d{7}|[2-47]\\d{6}|[34]\\d{5}",
			[
				6,
				7,
				8,
				10
			],
			[
				[
					"(\\d{2})(\\d{4,6})",
					"$1 $2",
					["2[1-4]|[34]"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{6,7})",
					"$1 $2",
					["7"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["[56]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		CV: [
			"238",
			"0",
			"(?:[2-59]\\d\\d|800)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["[2-589]"]
			]]
		],
		CW: [
			"599",
			"00",
			"(?:[34]1|60|(?:7|9\\d)\\d)\\d{5}",
			[7, 8],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[3467]"]
			], [
				"(\\d)(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["9[4-8]"]
			]],
			0,
			0,
			0,
			0,
			0,
			"[69]"
		],
		CX: [
			"61",
			"001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011",
			"1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}",
			[
				6,
				7,
				8,
				9,
				10,
				12
			],
			0,
			"0",
			0,
			"([59]\\d{7})$|0",
			"8$1",
			0,
			0,
			[
				["8(?:51(?:0(?:01|30|59|88)|1(?:17|46|75)|2(?:22|35))|91(?:00[6-9]|1(?:[28]1|49|78)|2(?:09|63)|3(?:12|26|75)|4(?:56|97)|64\\d|7(?:0[01]|1[0-2])|958))\\d{3}", [9]],
				["4(?:79[01]|83[0-36-9]|9(?:5[0-3]|6[0-4]))\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}", [9]],
				["180(?:0\\d{3}|2)\\d{3}", [7, 10]],
				["190[0-26]\\d{6}", [10]],
				0,
				0,
				0,
				0,
				["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]],
				["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [
					6,
					8,
					10,
					12
				]]
			],
			"0011"
		],
		CY: [
			"357",
			"00",
			"(?:[279]\\d|[58]0)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{6})",
				"$1 $2",
				["[257-9]"]
			]]
		],
		CZ: [
			"420",
			"00",
			"(?:[2-578]\\d|60)\\d{7}|9\\d{8,11}",
			[
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2-8]|9[015-7]"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{2})",
					"$1 $2 $3 $4",
					["96"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["9"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["9"]
				]
			]
		],
		DE: [
			"49",
			"00",
			"[2579]\\d{5,14}|49(?:[34]0|69|8\\d)\\d\\d?|49(?:37|49|60|7[089]|9\\d)\\d{1,3}|49(?:2[024-9]|3[2-689]|7[1-7])\\d{1,8}|(?:1|[368]\\d|4[0-8])\\d{3,13}|49(?:[015]\\d|2[13]|31|[46][1-8])\\d{1,9}",
			[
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
				15
			],
			[
				[
					"(\\d{2})(\\d{3,13})",
					"$1 $2",
					["3[02]|40|[68]9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,12})",
					"$1 $2",
					["2(?:0[1-389]|1[124]|2[18]|3[14])|3(?:[35-9][15]|4[015])|906|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1", "2(?:0[1-389]|12[0-8])|3(?:[35-9][15]|4[015])|906|2(?:[13][14]|2[18])|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{2,11})",
					"$1 $2",
					["[24-6]|3(?:[3569][02-46-9]|4[2-4679]|7[2-467]|8[2-46-8])|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]", "[24-6]|3(?:3(?:0[1-467]|2[127-9]|3[124578]|7[1257-9]|8[1256]|9[145])|4(?:2[135]|4[13578]|9[1346])|5(?:0[14]|2[1-3589]|6[1-4]|7[13468]|8[13568])|6(?:2[1-489]|3[124-6]|6[13]|7[12579]|8[1-356]|9[135])|7(?:2[1-7]|4[145]|6[1-5]|7[1-4])|8(?:21|3[1468]|6|7[1467]|8[136])|9(?:0[12479]|2[1358]|4[134679]|6[1-9]|7[136]|8[147]|9[1468]))|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]|3[68]4[1347]|3(?:47|60)[1356]|3(?:3[46]|46|5[49])[1246]|3[4579]3[1357]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["138"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{2,10})",
					"$1 $2",
					["3"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5,11})",
					"$1 $2",
					["181"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{4,10})",
					"$1 $2 $3",
					["1(?:3|80)|9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7,8})",
					"$1 $2",
					["1[67]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7,12})",
					"$1 $2",
					["8"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{6})",
					"$1 $2",
					[
						"185",
						"1850",
						"18500"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{7})",
					"$1 $2",
					["18[68]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{7})",
					"$1 $2",
					["15[1279]"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{6})",
					"$1 $2",
					["15[03-68]", "15(?:[0568]|3[13]|41)"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{8})",
					"$1 $2",
					["18"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{7,8})",
					"$1 $2 $3",
					["1(?:6[023]|7)"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{2})(\\d{7})",
					"$1 $2 $3",
					["15[279]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{8})",
					"$1 $2 $3",
					["15"],
					"0$1"
				]
			],
			"0"
		],
		DJ: [
			"253",
			"00",
			"(?:2\\d|77)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[27]"]
			]]
		],
		DK: [
			"45",
			"00",
			"[2-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[2-9]"]
			]]
		],
		DM: [
			"1",
			"011",
			"(?:[58]\\d\\d|767|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-7]\\d{6})$|1",
			"767$1",
			0,
			"767"
		],
		DO: [
			"1",
			"011",
			"(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			0,
			0,
			0,
			"8001|8[024]9"
		],
		DZ: [
			"213",
			"00",
			"(?:[1-4]|[5-79]\\d|80)\\d{7}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[1-4]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[5-8]"],
					"0$1"
				]
			],
			"0"
		],
		EC: [
			"593",
			"00",
			"1\\d{9,10}|(?:[2-7]|9\\d)\\d{7}",
			[
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2-$3",
					["[2-7]"],
					"(0$1)",
					0,
					"$1-$2-$3"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["1"]
				]
			],
			"0"
		],
		EE: [
			"372",
			"00",
			"8\\d{9}|[4578]\\d{7}|(?:[3-8]\\d|90)\\d{5}",
			[
				7,
				8,
				10
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[369]|4[3-8]|5(?:[0-2]|4[67]|5[0-478]|6[45])|7[1-9]|88", "[369]|4[3-8]|5(?:[02]|1(?:[0-8]|95)|4[67]0|5[0-478]|6(?:4[0-4]|5[1-589]))|7[1-9]|88"]
				],
				[
					"(\\d{4})(\\d{3,4})",
					"$1 $2",
					["[45]|8(?:00|[1-49])", "[45]|8(?:00[1-9]|[1-49])"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["7"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		EG: [
			"20",
			"00",
			"[189]\\d{8,9}|[24-6]\\d{8}|[135]\\d{7}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{7,8})",
					"$1 $2",
					["[23]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{6,7})",
					"$1 $2",
					["1[35]|[4-6]|8[2468]|9[235-7]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{8})",
					"$1 $2",
					["1"],
					"0$1"
				]
			],
			"0"
		],
		EH: [
			"212",
			"00",
			"[5-8]\\d{8}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["528[89]\\d{5}"],
				["(?:6(?:[0-79]\\d|8[0-247-9])|7(?:[016-8]\\d|2[0-8]|3[01]|5[0-5]))\\d{6}"],
				["80[0-7]\\d{6}"],
				["89\\d{7}"],
				0,
				0,
				0,
				0,
				["(?:592(?:4[0-2]|93)|80[89]\\d\\d)\\d{4}"]
			]
		],
		ER: [
			"291",
			"00",
			"[178]\\d{6}",
			[7],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[178]"],
				"0$1"
			]],
			"0"
		],
		ES: [
			"34",
			"00",
			"400\\d{6}|(?:51|[6-9]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[89]00"]
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[4-9]"]
			]]
		],
		ET: [
			"251",
			"00",
			"(?:11|[2-57-9]\\d)\\d{7}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[1-57-9]"],
				"0$1"
			]],
			"0"
		],
		FI: [
			"358",
			"00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))",
			"[1-35689]\\d{4}|7\\d{10,11}|(?:[124-7]\\d|3[0-46-9])\\d{8}|[1-9]\\d{5,8}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{5})",
					"$1",
					["20[2-59]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3,7})",
					"$1 $2",
					["(?:[1-3]0|[68])0|70[07-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4,8})",
					"$1 $2",
					["[14]|2[09]|50|7[135]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{6,10})",
					"$1 $2",
					["7"],
					"0$1"
				],
				[
					"(\\d)(\\d{4,9})",
					"$1 $2",
					["(?:19|[2568])[1-8]|3(?:0[1-9]|[1-9])|9"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			"1[03-79]|[2-9]",
			0,
			"00"
		],
		FJ: [
			"679",
			"0(?:0|52)",
			"45\\d{5}|(?:0800\\d|[235-9])\\d{6}",
			[7, 11],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[235-9]|45"]
			], [
				"(\\d{4})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["0"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		FK: [
			"500",
			"00",
			"[2-7]\\d{4}",
			[5]
		],
		FM: [
			"691",
			"00",
			"(?:[39]\\d\\d|820)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[389]"]
			]]
		],
		FO: [
			"298",
			"00",
			"[2-9]\\d{5}",
			[6],
			[[
				"(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["[2-9]"]
			]],
			0,
			0,
			"(10(?:01|[12]0|88))"
		],
		FR: [
			"33",
			"00",
			"[1-9]\\d{8}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"],
				"0 $1"
			], [
				"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4 $5",
				["[1-79]"],
				"0$1"
			]],
			"0"
		],
		GA: [
			"241",
			"00",
			"(?:[067]\\d|11)\\d{6}|[2-7]\\d{6}",
			[7, 8],
			[
				[
					"(\\d)(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[2-7]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["0"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["11|[67]"],
					"0$1"
				]
			],
			0,
			0,
			"0(11\\d{6}|60\\d{6}|61\\d{6}|6[256]\\d{6}|7[467]\\d{6})",
			"$1"
		],
		GB: [
			"44",
			"00",
			"[1-357-9]\\d{9}|[18]\\d{8}|8\\d{6}",
			[
				7,
				9,
				10
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					[
						"800",
						"8001",
						"80011",
						"800111",
						"8001111"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					[
						"845",
						"8454",
						"84546",
						"845464"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["800"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{4,5})",
					"$1 $2",
					[
						"1(?:38|5[23]|69|76|94)",
						"1(?:(?:38|69)7|5(?:24|39)|768|946)",
						"1(?:3873|5(?:242|39[4-6])|(?:697|768)[347]|9467)"
					],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5,6})",
					"$1 $2",
					["1(?:[2-69][02-9]|[78])"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[25]|7(?:0|6[02-9])", "[25]|7(?:0|6(?:[03-9]|2[356]))"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{6})",
					"$1 $2",
					["7"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[1389]"],
					"0$1"
				]
			],
			"0",
			0,
			"0|180020",
			0,
			0,
			0,
			[
				["(?:1(?:1(?:3(?:[0-58]\\d\\d|73[0-5])|4(?:(?:[0-5]\\d|70)\\d|69[7-9])|(?:(?:5[0-26-9]|[78][0-49])\\d|6(?:[0-4]\\d|5[01]))\\d)|(?:2(?:(?:0[024-9]|2[3-9]|3[3-79]|4[1-689]|[58][02-9]|6[0-47-9]|7[013-9]|9\\d)\\d|1(?:[0-7]\\d|8[0-3]))|(?:3(?:0\\d|1[0-8]|[25][02-9]|3[02-579]|[468][0-46-9]|7[1-35-79]|9[2-578])|4(?:0[03-9]|[137]\\d|[28][02-57-9]|4[02-69]|5[0-8]|[69][0-79])|5(?:0[1-35-9]|[16]\\d|2[024-9]|3[015689]|4[02-9]|5[03-9]|7[0-35-9]|8[0-468]|9[0-57-9])|6(?:0[034689]|1\\d|2[0-35689]|[38][013-9]|4[1-467]|5[0-69]|6[13-9]|7[0-8]|9[0-24578])|7(?:0[0246-9]|2\\d|3[0236-8]|4[03-9]|5[0-46-9]|6[013-9]|7[0-35-9]|8[024-9]|9[02-9])|8(?:0[35-9]|2[1-57-9]|3[02-578]|4[0-578]|5[124-9]|6[2-69]|7\\d|8[02-9]|9[02569])|9(?:0[02-589]|[18]\\d|2[02-689]|3[1-57-9]|4[2-9]|5[0-579]|6[2-47-9]|7[0-24578]|9[2-57]))\\d)\\d)|2(?:0[013478]|3[0189]|4[017]|8[0-46-9]|9[0-2])\\d{3})\\d{4}|1(?:2(?:0(?:46[1-4]|87[2-9])|545[1-79]|76(?:2\\d|3[1-8]|6[1-6])|9(?:7(?:2[0-4]|3[2-5])|8(?:2[2-8]|7[0-47-9]|8[3-5])))|3(?:6(?:38[2-5]|47[23])|8(?:47[04-9]|64[0157-9]))|4(?:044[1-7]|20(?:2[23]|8\\d)|6(?:0(?:30|5[2-57]|6[1-8]|7[2-8])|140)|8(?:052|87[1-3]))|5(?:2(?:4(?:3[2-79]|6\\d)|76\\d)|6(?:26[06-9]|686))|6(?:06(?:4\\d|7[4-79])|295[5-7]|35[34]\\d|47(?:24|61)|59(?:5[08]|6[67]|74)|9(?:55[0-4]|77[23]))|7(?:26(?:6[13-9]|7[0-7])|(?:442|688)\\d|50(?:2[0-3]|[3-68]2|76))|8(?:27[56]\\d|37(?:5[2-5]|8[239])|843[2-58])|9(?:0(?:0(?:6[1-8]|85)|52\\d)|3583|4(?:66[1-8]|9(?:2[01]|81))|63(?:23|3[1-4])|9561))\\d{3}", [9, 10]],
				["7(?:457[0-57-9]|700[01]|911[028])\\d{5}|7(?:[1-3]\\d\\d|4(?:[0-46-9]\\d|5[0-689])|5(?:0[0-8]|[13-9]\\d|2[0-35-9])|7(?:0[1-9]|[1-7]\\d|8[02-9]|9[0-689])|8(?:[014-9]\\d|[23][0-8])|9(?:[024-9]\\d|1[02-9]|3[0-689]))\\d{6}", [10]],
				["80[08]\\d{7}|800\\d{6}|8001111"],
				["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[2-49]))\\d{7}|845464\\d", [7, 10]],
				["70\\d{8}", [10]],
				0,
				["(?:3[0347]|55)\\d{8}", [10]],
				["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]],
				["56\\d{8}", [10]]
			],
			0,
			" x"
		],
		GD: [
			"1",
			"011",
			"(?:473|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"473$1",
			0,
			"473"
		],
		GE: [
			"995",
			"00",
			"(?:[3-57]\\d\\d|800)\\d{6}",
			[9],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["70"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["32"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[57]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[348]"],
					"0$1"
				]
			],
			"0"
		],
		GF: [
			"594",
			"00",
			"(?:694\\d|7093)\\d{5}|(?:59|[89]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-7]|80[6-9]|9[47]"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[89]"],
				"0$1"
			]],
			"0"
		],
		GG: [
			"44",
			"00",
			"(?:1481|[357-9]\\d{3})\\d{6}|8\\d{6}(?:\\d{2})?",
			[
				7,
				9,
				10
			],
			0,
			"0",
			0,
			"([25-9]\\d{5})$|0|180020",
			"1481$1",
			0,
			0,
			[
				["1481[25-9]\\d{5}", [10]],
				["7(?:(?:781|839)\\d|911[17])\\d{5}", [10]],
				["80[08]\\d{7}|800\\d{6}|8001111"],
				["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[0-3]))\\d{7}|845464\\d", [7, 10]],
				["70\\d{8}", [10]],
				0,
				["(?:3[0347]|55)\\d{8}", [10]],
				["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]],
				["56\\d{8}", [10]]
			]
		],
		GH: [
			"233",
			"00",
			"[235]\\d{8}|800\\d{5,6}",
			[8, 9],
			[[
				"(\\d{3})(\\d{5})",
				"$1 $2",
				["8"],
				"0$1"
			], [
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[2358]"],
				"0$1"
			]],
			"0"
		],
		GI: [
			"350",
			"00",
			"(?:[25]\\d|60)\\d{6}",
			[8],
			[[
				"(\\d{3})(\\d{5})",
				"$1 $2",
				["2"]
			]]
		],
		GL: [
			"299",
			"00",
			"(?:19|[2-689]\\d|70)\\d{4}",
			[6],
			[[
				"(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["19|[2-9]"]
			]]
		],
		GM: [
			"220",
			"00",
			"[48]\\d{8}|[2-9]\\d{6}",
			[7, 9],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[235-9]|4(?:[0-35]|4[16-9])"]
			], [
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[48]"]
			]]
		],
		GN: [
			"224",
			"00",
			"722\\d{6}|(?:3|6\\d)\\d{7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["3"]
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[67]"]
			]]
		],
		GP: [
			"590",
			"00",
			"7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-79]|80[6-9]"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"],
				"0$1"
			]],
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:59(?:0(?:0[1-68]|[14][0-24-9]|2[0-68]|3[1-9]|5[3-579]|[68][0-689]|7[08]|9\\d)|87\\d)|80[6-9]\\d\\d)\\d{4}"],
				["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],
				["80[0-5]\\d{6}"],
				["8[129]\\d{7}"],
				0,
				0,
				0,
				0,
				["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]
			]
		],
		GQ: [
			"240",
			"00",
			"222\\d{6}|(?:3\\d|55|[89]0)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[235]"]
			], [
				"(\\d{3})(\\d{6})",
				"$1 $2",
				["[89]"]
			]]
		],
		GR: [
			"30",
			"00",
			"5005000\\d{3}|8\\d{9,11}|(?:[269]\\d|70)\\d{8}",
			[
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["21|7"]
				],
				[
					"(\\d{4})(\\d{6})",
					"$1 $2",
					["2(?:2|3[2-57-9]|4[2-469]|5[2-59]|6[2-9]|7[2-69]|8[2-49])|5"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2689]"]
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{5})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		GT: [
			"502",
			"00",
			"80\\d{6}|(?:1\\d{3}|[2-7])\\d{7}",
			[8, 11],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2-8]"]
			], [
				"(\\d{4})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["1"]
			]]
		],
		GU: [
			"1",
			"011",
			"(?:[58]\\d\\d|671|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"671$1",
			0,
			"671"
		],
		GW: [
			"245",
			"00",
			"[49]\\d{8}|4\\d{6}",
			[7, 9],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["40"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[49]"]
			]]
		],
		GY: [
			"592",
			"001",
			"(?:[2-8]\\d{3}|9008)\\d{3}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-9]"]
			]]
		],
		HK: [
			"852",
			"00(?:30|5[09]|[126-9]?)",
			"8[0-46-9]\\d{6,7}|9\\d{4,7}|(?:[2-7]|9\\d{3})\\d{7}",
			[
				5,
				6,
				7,
				8,
				9,
				11
			],
			[
				[
					"(\\d{3})(\\d{2,5})",
					"$1 $2",
					["900", "9003"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[2-7]|8[1-4]|9(?:0[1-9]|[1-8])"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["9"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		HN: [
			"504",
			"00",
			"8\\d{10}|[237-9]\\d{7}",
			[8, 11],
			[[
				"(\\d{4})(\\d{4})",
				"$1-$2",
				["[237-9]"]
			]]
		],
		HR: [
			"385",
			"00",
			"[2-69]\\d{8}|80\\d{5,7}|[1-79]\\d{7}|6\\d{6}",
			[
				7,
				8,
				9
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["6[01]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["6|7[245]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2-57]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		HT: [
			"509",
			"00",
			"[2-589]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{4})",
				"$1 $2 $3",
				["[2-589]"]
			]]
		],
		HU: [
			"36",
			"00",
			"[235-7]\\d{8}|[1-9]\\d{7}",
			[8, 9],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"(06 $1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[27][2-9]|3[2-7]|4[24-9]|5[2-79]|6|8[2-57-9]|9[2-69]"],
					"(06 $1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2-9]"],
					"06 $1"
				]
			],
			"06"
		],
		ID: [
			"62",
			"00[89]",
			"00[1-9]\\d{9,14}|(?:[1-36]|8\\d{5})\\d{6}|00\\d{9}|[1-9]\\d{8,10}|[2-9]\\d{7}",
			[
				7,
				8,
				9,
				10,
				11,
				12,
				13,
				14,
				15,
				16,
				17
			],
			[
				[
					"(\\d)(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["15"]
				],
				[
					"(\\d{2})(\\d{5,9})",
					"$1 $2",
					["2[124]|[36]1"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{5,7})",
					"$1 $2",
					["800"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5,8})",
					"$1 $2",
					["[2-79]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{3})",
					"$1-$2-$3",
					["8[1-35-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6,8})",
					"$1 $2",
					["1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["804"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["80"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})(\\d{4,5})",
					"$1-$2-$3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		IE: [
			"353",
			"00",
			"(?:1\\d|[2569])\\d{6,8}|4\\d{6,9}|7\\d{8}|8\\d{8,9}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["2[24-9]|47|58|6[237-9]|9[35-9]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[45]0"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2569]|4[1-69]|7[14]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["70|81"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[78]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["4"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3 $4",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		IL: [
			"972",
			"0(?:0|1(?:05|[2-9]))",
			"1\\d{6}(?:\\d{3,5})?|[57]\\d{8}|[1-489]\\d{7}",
			[
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{4})(\\d{3})",
					"$1-$2",
					["125"]
				],
				[
					"(\\d{4})(\\d{2})(\\d{2})",
					"$1-$2-$3",
					["121"]
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[2-489]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[57]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1-$2-$3",
					["12"]
				],
				[
					"(\\d{4})(\\d{6})",
					"$1-$2",
					["159"]
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{3})",
					"$1-$2-$3-$4",
					["1[7-9]"]
				],
				[
					"(\\d{3})(\\d{1,2})(\\d{3})(\\d{4})",
					"$1-$2 $3-$4",
					["15"]
				]
			],
			"0"
		],
		IM: [
			"44",
			"00",
			"1624\\d{6}|(?:[3578]\\d|90)\\d{8}",
			[10],
			0,
			"0",
			0,
			"([25-8]\\d{5})$|0|180020",
			"1624$1",
			0,
			"74576|(?:16|7[56])24"
		],
		IN: [
			"91",
			"00",
			"(?:000800|[2-9]\\d\\d)\\d{7}|1\\d{7,12}",
			[
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d{8})",
					"$1",
					[
						"5(?:0|2[23]|3[03]|[67]1|88)",
						"5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|888)",
						"5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|8888)"
					],
					0,
					1
				],
				[
					"(\\d{4})(\\d{4,5})",
					"$1 $2",
					["180", "1800"],
					0,
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["140"],
					0,
					1
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					[
						"11|2[02]|33|4[04]|79[1-5]|80[2-46]",
						"11|2[02]|33|4[04]|79[1-5]|80(?:[2-4]|6[0-589])",
						"11|2[02]|33|4[04]|79(?:[1245]|3(?:[02-9]|1[0-24-9]))|80(?:[2-4]|6[0-589])"
					],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					[
						"1(?:2[0-249]|3[0-25]|4[145]|[68]|7[1257])|2(?:1[257]|3[013]|4[01]|5[0137]|6[0158]|78|8[1568])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|5[12]|[78]1)|6(?:12|[2-4]1|5[17]|6[13]|80)|7(?:12|3[134]|61|88)|8(?:16|2[014]|3[126]|6[136]|7[078]|8[34]|91)|(?:43|59|75)[15]|(?:1[59]|29|67)[14]",
						"1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|674|7(?:(?:3[34]|5[15])[2-6]|61[346]|88[0-8])|8(?:70[2-6]|84[235-7]|91[3-7])|(?:1(?:29|60|8[06])|261|552|6(?:12|[2-47]1|5[17]|6[13]|80)|7(?:12|31)|8(?:16|2[014]|3[126]|6[136]|7[78]|83))[2-7]",
						"1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|6(?:12(?:[2-6]|7[0-8])|74[2-7])|7(?:3171|5[15][2-6]|61[346]|88(?:[2-7]|82))|8(?:70[2-6]|84(?:[2356]|7[19])|91(?:[3-6]|7[19]))|73[134][2-6]|8(?:16|2[014]|3[126]|6[136]|7[78]|83)(?:[2-6]|7[19])|(?:1(?:29|60|8[06])|261|552|6(?:[2-4]1|5[17]|6[13]|7(?:1|4[0189])|80)|7(?:12|88[01]))[2-7]"
					],
					"0$1",
					1
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					[
						"1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2[2457-9]|3[2-5]|4[235-7]|5[2-689]|6[24578]|7[235689]|8[1-6])|7(?:1[013-9]|3[129]|5[29]|6[02-5]|70)|807",
						"1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2(?:[2457]|84|95)|3(?:[2-4]|55)|4[235-7]|5[2-689]|6[24578]|7(?:[23569]|8[0-57-9])|8[1-6])|7(?:1(?:[013-8]|9[6-9])|3(?:17|2[0-49]|9[2-57])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4|5[0-367])|70[13-7])|807[19]",
						"1(?:[2-479]|5(?:[0236-9]|5[013-9]))|[2-5]|6(?:2(?:84|95)|355|8(?:28[235-7]|3))|73179|807(?:1|9[1-3])|(?:1552|6(?:(?:1[1358]|2[2457]|3[2-4]|4[235-7]|5[2-689]|6[24578])\\d|7(?:[23569]\\d|8[0-57-9])|8(?:[14-6]\\d|2[0-79]))|7(?:1(?:[013-8]\\d|9[6-9])|3(?:2[0-49]|9[2-57])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4\\d|5[0-367])|70[13-7]))[2-7]"
					],
					"0$1",
					1
				],
				[
					"(\\d{5})(\\d{5})",
					"$1 $2",
					["16|[6-9]"],
					"0$1",
					1
				],
				[
					"(\\d{4})(\\d{2,4})(\\d{4})",
					"$1 $2 $3",
					["18[06]", "18[06]0"],
					0,
					1
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["18"],
					0,
					1
				]
			],
			"0"
		],
		IO: [
			"246",
			"00",
			"3\\d{6}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["3"]
			]]
		],
		IQ: [
			"964",
			"00",
			"(?:1|7\\d\\d)\\d{7}|[2-6]\\d{7,8}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[2-6]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"0$1"
				]
			],
			"0"
		],
		IR: [
			"98",
			"00",
			"[1-9]\\d{9}|(?:[1-8]\\d\\d|9)\\d{3,4}",
			[
				4,
				5,
				6,
				7,
				10
			],
			[
				[
					"(\\d{4,5})",
					"$1",
					["96"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4,5})",
					"$1 $2",
					["(?:1[137]|2[13-68]|3[1458]|4[145]|5[1468]|6[16]|7[1467]|8[13467])[12689]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[1-8]"],
					"0$1"
				]
			],
			"0"
		],
		IS: [
			"354",
			"00|1(?:0(?:01|[12]0)|100)",
			"(?:38\\d|[4-9])\\d{6}",
			[7, 9],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[4-9]"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["3"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		IT: [
			"39",
			"00",
			"0\\d{5,11}|1\\d{8,10}|3(?:[0-8]\\d{7,10}|9\\d{7,8})|(?:43|55|70)\\d{8}|8\\d{5}(?:\\d{2,4})?",
			[
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{4,6})",
					"$1 $2",
					["0[26]"]
				],
				[
					"(\\d{3})(\\d{3,6})",
					"$1 $2",
					["0[13-57-9][0159]|8(?:03|4[17]|9[2-5])", "0[13-57-9][0159]|8(?:03|4[17]|9(?:2|3[04]|[45][0-4]))"]
				],
				[
					"(\\d{4})(\\d{2,6})",
					"$1 $2",
					["0(?:[13-579][2-46-8]|8[236-8])"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["894"]
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["0[26]|5"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["1(?:44|[679])|[378]|43"]
				],
				[
					"(\\d{3})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["0[13-57-9][0159]|14"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{5})",
					"$1 $2 $3",
					["0[26]"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{4,5})",
					"$1 $2 $3",
					["[03]"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				["0(?:669[0-79]\\d{1,6}|831\\d{2,8})|0(?:1(?:[0159]\\d|[27][1-5]|31|4[1-4]|6[1356]|8[2-57])|2\\d\\d|3(?:[0159]\\d|2[1-4]|3[12]|[48][1-6]|6[2-59]|7[1-7])|4(?:[0159]\\d|[23][1-9]|4[245]|6[1-5]|7[1-4]|81)|5(?:[0159]\\d|2[1-5]|3[2-6]|4[1-79]|6[4-6]|7[1-578]|8[3-8])|6(?:[0-57-9]\\d|6[0-8])|7(?:[0159]\\d|2[12]|3[1-7]|4[2-46]|6[13569]|7[13-6]|8[1-59])|8(?:[0159]\\d|2[3-578]|3[2356]|[6-8][1-5])|9(?:[0159]\\d|[238][1-5]|4[12]|6[1-8]|7[1-6]))\\d{2,7}"],
				["3[2-9]\\d{7,8}|(?:31|43)\\d{8}", [9, 10]],
				["80(?:0\\d{3}|3)\\d{3}", [6, 9]],
				["(?:0878\\d{3}|89(?:2\\d|3[04]|4(?:[0-4]|[5-9]\\d\\d)|5[0-4]))\\d\\d|(?:1(?:44|6[346])|89(?:38|5[5-9]|9))\\d{6}", [
					6,
					8,
					9,
					10
				]],
				["1(?:78\\d|99)\\d{6}", [9, 10]],
				["3[2-8]\\d{9,10}", [11, 12]],
				0,
				0,
				["55\\d{8}", [10]],
				["84(?:[08]\\d{3}|[17])\\d{3}", [6, 9]]
			]
		],
		JE: [
			"44",
			"00",
			"1534\\d{6}|(?:[3578]\\d|90)\\d{8}",
			[10],
			0,
			"0",
			0,
			"([0-24-8]\\d{5})$|0|180020",
			"1534$1",
			0,
			0,
			[
				["1534[0-24-8]\\d{5}"],
				["7(?:(?:(?:50|82)9|937)\\d|7(?:00[378]|97\\d))\\d{5}"],
				["80(?:07(?:35|81)|8901)\\d{4}"],
				["(?:8(?:4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|90(?:066[59]|1810|71(?:07|55)))\\d{4}"],
				["701511\\d{4}"],
				0,
				["(?:3(?:0(?:07(?:35|81)|8901)|3\\d{4}|4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|55\\d{4})\\d{4}"],
				["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}"],
				["56\\d{8}"]
			]
		],
		JM: [
			"1",
			"011",
			"(?:[58]\\d\\d|658|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			0,
			0,
			0,
			"658|876"
		],
		JO: [
			"962",
			"00",
			"(?:(?:[2689]|7\\d)\\d|32|427|53)\\d{6}",
			[8, 9],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2356]|87"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{5,6})",
					"$1 $2",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["70"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[47]"],
					"0$1"
				]
			],
			"0"
		],
		JP: [
			"81",
			"010",
			"00[1-9]\\d{6,14}|[25-9]\\d{9}|(?:00|[1-9]\\d\\d)\\d{6}",
			[
				8,
				9,
				10,
				11,
				12,
				13,
				14,
				15,
				16,
				17
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1-$2-$3",
					["(?:12|57|99)0"],
					"0$1"
				],
				[
					"(\\d{4})(\\d)(\\d{4})",
					"$1-$2-$3",
					[
						"1(?:26|3[79]|4[56]|5[4-68]|6[3-5])|499|5(?:76|97)|746|8(?:3[89]|47|51)|9(?:80|9[16])",
						"1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:76|97)9|7468|8(?:3(?:8[7-9]|96)|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]",
						"1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:769|979[2-69])|7468|8(?:3(?:8[7-9]|96[2457-9])|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]"
					],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["60"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1-$2-$3",
					["3|4(?:2[09]|7[01])|6[1-9]", "3|4(?:2(?:0|9[02-69])|7(?:0[019]|1))|6[1-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					[
						"1(?:1|5[45]|77|88|9[69])|2(?:2[1-37]|3[0-269]|4[59]|5|6[24]|7[1-358]|8[1369]|9[0-38])|4(?:[28][1-9]|3[0-57]|[45]|6[248]|7[2-579]|9[29])|5(?:2|3[0459]|4[0-369]|5[29]|8[02389]|9[0-389])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9[2-6])|8(?:2[124589]|3[26-9]|49|51|6|7[0-468]|8[68]|9[019])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9[1-489])",
						"1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2(?:[127]|3[014-9])|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9[19])|62|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|8[1-9]|9[29])|5(?:2|3(?:[045]|9[0-8])|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0-2469])|3(?:[29]|60)|49|51|6(?:[0-24]|36|5[0-3589]|7[23]|9[01459])|7[0-468]|8[68])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9(?:[1289]|3[34]|4[0178]))|(?:264|837)[016-9]|2(?:57|93)[015-9]|(?:25[0468]|422|838)[01]|(?:47[59]|59[89]|8(?:6[68]|9))[019]",
						"1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3(?:[045]|9(?:[0-58]|6[4-9]|7[0-35689]))|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0169])|3(?:[29]|60|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[2-57-9]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|7(?:2[2-468]|3[78])|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:8294|96)[1-3]|2(?:57|93)[015-9]|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|8292|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1-$2-$3",
					["[14]|[289][2-9]|5[3-9]|7[2-4679]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["800"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1-$2-$3",
					["[25-9]"],
					"0$1"
				]
			],
			"0",
			0,
			"(000[2569]\\d{4,6})$|(?:(?:003768)0?)|0",
			"$1"
		],
		KE: [
			"254",
			"000",
			"(?:[17]\\d\\d|900)\\d{6}|(?:2|80)0\\d{6,7}|[4-6]\\d{6,8}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{5,7})",
					"$1 $2",
					["[24-6]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["[17]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				]
			],
			"0"
		],
		KG: [
			"996",
			"00",
			"8\\d{9}|[235-9]\\d{8}",
			[9, 10],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["3(?:1[346]|[24-79])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[235-79]|88"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d)(\\d{2,3})",
					"$1 $2 $3 $4",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		KH: [
			"855",
			"00[14-9]",
			"1\\d{9}|[1-9]\\d{7,8}",
			[
				8,
				9,
				10
			],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[1-9]"],
				"0$1"
			], [
				"(\\d{4})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["1"]
			]],
			"0"
		],
		KI: [
			"686",
			"00",
			"(?:[37]\\d|6[0-79])\\d{6}|(?:[2-48]\\d|50)\\d{3}",
			[5, 8],
			0,
			"0"
		],
		KM: [
			"269",
			"00",
			"[3478]\\d{6}",
			[7],
			[[
				"(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["[3478]"]
			]]
		],
		KN: [
			"1",
			"011",
			"(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-7]\\d{6})$|1",
			"869$1",
			0,
			"869"
		],
		KP: [
			"850",
			"00|99",
			"85\\d{6}|(?:19\\d|[2-7])\\d{7}",
			[8, 10],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2-7]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				]
			],
			"0"
		],
		KR: [
			"82",
			"00(?:[125689]|3(?:[46]5|91)|7(?:00|27|3|55|6[126]))",
			"00[1-9]\\d{8,11}|(?:[12]|5\\d{3})\\d{7}|[13-6]\\d{9}|(?:[1-6]\\d|80)\\d{7}|[3-6]\\d{4,5}|(?:00|7)0\\d{8}",
			[
				5,
				6,
				8,
				9,
				10,
				11,
				12,
				13,
				14
			],
			[
				[
					"(\\d{2})(\\d{3,4})",
					"$1-$2",
					["(?:3[1-3]|[46][1-4]|5[1-5])1"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{4})",
					"$1-$2",
					["1"]
				],
				[
					"(\\d)(\\d{3,4})(\\d{4})",
					"$1-$2-$3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1-$2-$3",
					["[36]0|8"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1-$2-$3",
					["[1346]|5[1-5]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1-$2-$3",
					["[57]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{5})(\\d{4})",
					"$1-$2-$3",
					["5"],
					"0$1"
				]
			],
			"0",
			0,
			"0(8(?:[1-46-8]|5\\d\\d))?"
		],
		KW: [
			"965",
			"00",
			"18\\d{5}|(?:[2569]\\d|41)\\d{6}",
			[7, 8],
			[[
				"(\\d{4})(\\d{3,4})",
				"$1 $2",
				["[169]|2(?:[235]|4[1-35-9])|52"]
			], [
				"(\\d{3})(\\d{5})",
				"$1 $2",
				["[245]"]
			]]
		],
		KY: [
			"1",
			"011",
			"(?:345|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"345$1",
			0,
			"345"
		],
		KZ: [
			"7",
			"810",
			"8\\d{13}|[78]\\d{9}",
			[10, 14],
			0,
			"8",
			0,
			0,
			0,
			0,
			"7",
			0,
			"8~10"
		],
		LA: [
			"856",
			"00",
			"(?:2\\d|3)\\d{8}|(?:[235-8]\\d|41)\\d{6}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2[13]|3[14]|[4-8]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["3"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["2"],
					"0$1"
				]
			],
			"0"
		],
		LB: [
			"961",
			"00",
			"[27-9]\\d{7}|[13-9]\\d{6}",
			[7, 8],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[13-69]|7(?:[2-57]|62|8[0-6]|9[04-9])|8[02-9]"],
				"0$1"
			], [
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[27-9]"]
			]],
			"0"
		],
		LC: [
			"1",
			"011",
			"(?:[58]\\d\\d|758|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-8]\\d{6})$|1",
			"758$1",
			0,
			"758"
		],
		LI: [
			"423",
			"00",
			"[68]\\d{8}|(?:[2378]\\d|90)\\d{5}",
			[7, 9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["[2379]|8(?:0[09]|7)", "[2379]|8(?:0(?:02|9)|7)"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["8"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["69"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6"]
				]
			],
			"0",
			0,
			"(1001)|0"
		],
		LK: [
			"94",
			"00",
			"[1-9]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["7"],
				"0$1"
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[1-689]"],
				"0$1"
			]],
			"0"
		],
		LR: [
			"231",
			"00",
			"(?:[2457]\\d|33|88)\\d{7}|(?:2\\d|[4-6])\\d{6}",
			[
				7,
				8,
				9
			],
			[
				[
					"(\\d)(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["4[67]|[56]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2-578]"],
					"0$1"
				]
			],
			"0"
		],
		LS: [
			"266",
			"00",
			"(?:[256]\\d\\d|800)\\d{5}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2568]"]
			]]
		],
		LT: [
			"370",
			"00",
			"(?:[3469]\\d|52|[78]0)\\d{6}",
			[8],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["52[0-7]"],
					"(0-$1)",
					1
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["[7-9]"],
					"0 $1",
					1
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["37|4(?:[15]|6[1-8])"],
					"(0-$1)",
					1
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[3-6]"],
					"(0-$1)",
					1
				]
			],
			"0",
			0,
			"[08]"
		],
		LU: [
			"352",
			"00",
			"35[013-9]\\d{4,8}|6\\d{8}|35\\d{2,4}|(?:[2457-9]\\d|3[0-46-9])\\d{2,9}",
			[
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{2})(\\d{3})",
					"$1 $2",
					["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["20[2-689]"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})",
					"$1 $2 $3 $4",
					["20"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{1,5})",
					"$1 $2 $3 $4",
					["[3-57]|8[13-9]|9(?:0[89]|[2-579])|(?:2|80)[2-9]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["80[01]|90[015]"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3 $4",
					["20"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})",
					"$1 $2 $3 $4 $5",
					["20"]
				]
			],
			0,
			0,
			"(15(?:0[06]|1[12]|[35]5|4[04]|6[26]|77|88|99)\\d)"
		],
		LV: [
			"371",
			"00",
			"(?:[268]\\d|78|90)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[2679]|8[01]"]
			]]
		],
		LY: [
			"218",
			"00",
			"[2-9]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{7})",
				"$1-$2",
				["[2-9]"],
				"0$1"
			]],
			"0"
		],
		MA: [
			"212",
			"00",
			"[5-8]\\d{8}",
			[9],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1-$2",
					["892"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1-$2",
					["8(?:0[0-7]|9)"],
					"0$1"
				],
				[
					"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4 $5",
					["[5-8]"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			"[5-8]"
		],
		MC: [
			"377",
			"00",
			"(?:[3489]|[67]\\d)\\d{7}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["4"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[389]"]
				],
				[
					"(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4 $5",
					["[67]"],
					"0$1"
				]
			],
			"0"
		],
		MD: [
			"373",
			"00",
			"(?:[235-7]\\d|[89]0)\\d{6}",
			[8],
			[
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["22|3"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["[25-7]"],
					"0$1"
				]
			],
			"0"
		],
		ME: [
			"382",
			"00",
			"(?:20|[3-79]\\d)\\d{6}|80\\d{6,7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[2-9]"],
				"0$1"
			]],
			"0"
		],
		MF: [
			"590",
			"00",
			"7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["(?:59(?:0(?:0[079]|[14]3|[27][79]|3[03-7]|5[0-268]|87)|87\\d)|80[6-9]\\d\\d)\\d{4}"],
				["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],
				["80[0-5]\\d{6}"],
				["8[129]\\d{7}"],
				0,
				0,
				0,
				0,
				["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]
			]
		],
		MG: [
			"261",
			"00",
			"[23]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{2})(\\d{3})(\\d{2})",
				"$1 $2 $3 $4",
				["[23]"],
				"0$1"
			]],
			"0",
			0,
			"([24-9]\\d{6})$|0",
			"20$1"
		],
		MH: [
			"692",
			"011",
			"329\\d{4}|(?:[256]\\d|45)\\d{5}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["[2-6]"]
			]],
			"1"
		],
		MK: [
			"389",
			"00",
			"[2-578]\\d{7}",
			[8],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["2|34[47]|4(?:[37]7|5[47]|64)"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[347]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d)(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[58]"],
					"0$1"
				]
			],
			"0"
		],
		ML: [
			"223",
			"00",
			"[24-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[24-9]"]
			]]
		],
		MM: [
			"95",
			"00",
			"1\\d{5,7}|95\\d{6}|(?:[4-7]|9[0-46-9])\\d{6,8}|(?:2|8\\d)\\d{5,8}",
			[
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["16|2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["4(?:[2-46]|5[3-5])|5|6(?:[1-689]|7[235-7])|7(?:[0-4]|5[2-7])|8[1-5]|(?:60|86)[23]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[12]|452|678|86", "[12]|452|6788|86"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[4-7]|8[1-35]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4,6})",
					"$1 $2 $3",
					["9(?:2[0-4]|[35-9]|4[137-9])"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["92"],
					"0$1"
				],
				[
					"(\\d)(\\d{5})(\\d{4})",
					"$1 $2 $3",
					["9"],
					"0$1"
				]
			],
			"0"
		],
		MN: [
			"976",
			"001",
			"[12]\\d{7,9}|[5-9]\\d{7}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["11|2[16]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[5-9]"]
				],
				[
					"(\\d{3})(\\d{5,6})",
					"$1 $2",
					["[12]2[1-3]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5,6})",
					"$1 $2",
					["[12](?:27|3[2-8]|4[2-68]|5[1-4689])", "[12](?:27|3[2-8]|4[2-68]|5[1-4689])[0-3]"],
					"0$1"
				],
				[
					"(\\d{5})(\\d{4,5})",
					"$1 $2",
					["[12]"],
					"0$1"
				]
			],
			"0"
		],
		MO: [
			"853",
			"00",
			"0800\\d{3}|(?:28|[68]\\d)\\d{6}",
			[7, 8],
			[[
				"(\\d{4})(\\d{3})",
				"$1 $2",
				["0"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[268]"]
			]]
		],
		MP: [
			"1",
			"011",
			"[58]\\d{9}|(?:67|90)0\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"670$1",
			0,
			"670"
		],
		MQ: [
			"596",
			"00",
			"7091\\d{5}|(?:[56]9|[89]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-79]|8(?:0[6-9]|[36])"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"],
				"0$1"
			]],
			"0"
		],
		MR: [
			"222",
			"00",
			"800\\d{5}|(?:[2-4]\\d|77)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[2-478]"]
			]]
		],
		MS: [
			"1",
			"011",
			"(?:[58]\\d\\d|664|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([34]\\d{6})$|1",
			"664$1",
			0,
			"664"
		],
		MT: [
			"356",
			"00",
			"3550\\d{4}|(?:[2579]\\d\\d|800)\\d{5}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[2357-9]"]
			]]
		],
		MU: [
			"230",
			"0(?:0|[24-7]0|3[03])",
			"(?:[57]|8\\d\\d)\\d{7}|[2-468]\\d{6}",
			[
				7,
				8,
				10
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[2-46]|8[013]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[57]"]
				],
				[
					"(\\d{5})(\\d{5})",
					"$1 $2",
					["8"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"020"
		],
		MV: [
			"960",
			"0(?:0|19)",
			"(?:800|9[0-57-9]\\d)\\d{7}|[34679]\\d{6}",
			[7, 10],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["[34679]"]
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[89]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		MW: [
			"265",
			"00",
			"(?:[1289]\\d|31|77)\\d{7}|1\\d{6}",
			[7, 9],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["1[2-9]"],
				"0$1"
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[1-37-9]"],
				"0$1"
			]],
			"0"
		],
		MX: [
			"52",
			"0[09]",
			"[2-9]\\d{9}",
			[10],
			[[
				"(\\d{2})(\\d{4})(\\d{4})",
				"$1 $2 $3",
				["33|5[56]|81"]
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[2-9]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		MY: [
			"60",
			"00",
			"1\\d{8,9}|(?:3\\d|[4-9])\\d{7}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1-$2 $3",
					["[4-79]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1-$2 $3",
					["1(?:[02469]|[378][1-9]|53)|8", "1(?:[02469]|[37][1-9]|53|8(?:[1-46-9]|5[7-9]))|8"],
					"0$1"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1-$2 $3",
					["3"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{2})(\\d{4})",
					"$1-$2-$3-$4",
					["1(?:[367]|80)"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1-$2 $3",
					["15"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1-$2 $3",
					["1"],
					"0$1"
				]
			],
			"0"
		],
		MZ: [
			"258",
			"00",
			"(?:2|8\\d)\\d{7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["2|8[2-9]"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["8"]
			]]
		],
		NA: [
			"264",
			"00",
			"[68]\\d{7,8}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["88"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["6"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["87"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		NC: [
			"687",
			"00",
			"(?:050|[2-57-9]\\d\\d)\\d{3}",
			[6],
			[[
				"(\\d{2})(\\d{2})(\\d{2})",
				"$1.$2.$3",
				["[02-57-9]"]
			]]
		],
		NE: [
			"227",
			"00",
			"[027-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["08"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[089]|2[013]|7[0467]"]
			]]
		],
		NF: [
			"672",
			"00",
			"[13]\\d{5}",
			[6],
			[[
				"(\\d{2})(\\d{4})",
				"$1 $2",
				["1[0-3]"]
			], [
				"(\\d)(\\d{5})",
				"$1 $2",
				["[13]"]
			]],
			0,
			0,
			"([0-258]\\d{4})$",
			"3$1"
		],
		NG: [
			"234",
			"009",
			"(?:20|9\\d)\\d{8}|[78]\\d{9,13}",
			[
				10,
				11,
				12,
				13,
				14
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[7-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["20[129]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{4})(\\d{4,5})",
					"$1 $2 $3",
					["[78]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})(\\d{5,6})",
					"$1 $2 $3",
					["[78]"],
					"0$1"
				]
			],
			"0"
		],
		NI: [
			"505",
			"00",
			"(?:1800|[25-8]\\d{3})\\d{4}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[125-8]"]
			]]
		],
		NL: [
			"31",
			"00",
			"(?:[124-7]\\d\\d|3(?:[02-9]\\d|1[0-8]))\\d{6}|8\\d{6,9}|9\\d{6,10}|1\\d{4,5}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{4,7})",
					"$1 $2",
					["[89]0"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["66"],
					"0$1"
				],
				[
					"(\\d)(\\d{8})",
					"$1 $2",
					["6"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1[16-8]|2[259]|3[124]|4[17-9]|5[124679]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[1-578]|91"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{5})",
					"$1 $2 $3",
					["9"],
					"0$1"
				]
			],
			"0"
		],
		NO: [
			"47",
			"00",
			"(?:0|[2-9]\\d{3})\\d{4}",
			[5, 8],
			[[
				"(\\d{3})(\\d{2})(\\d{3})",
				"$1 $2 $3",
				["[489]"]
			], [
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[235-7]"]
			]],
			0,
			0,
			0,
			0,
			0,
			"[02-689]|7[0-8]"
		],
		NP: [
			"977",
			"00",
			"(?:1\\d|9)\\d{9}|[1-9]\\d{7}",
			[
				8,
				10,
				11
			],
			[
				[
					"(\\d)(\\d{7})",
					"$1-$2",
					["1[2-6]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1-$2",
					["1[01]|[2-8]|9(?:[1-59]|[67][2-6])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1-$2",
					["9"]
				]
			],
			"0"
		],
		NR: [
			"674",
			"00",
			"(?:222|444|(?:55|8\\d)\\d|666|777|999)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[24-9]"]
			]]
		],
		NU: [
			"683",
			"00",
			"(?:[4-7]|888\\d)\\d{3}",
			[4, 7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["8"]
			]]
		],
		NZ: [
			"64",
			"0(?:0|161)",
			"11\\d{8,12}|[29]\\d{7,9}|(?:[34]\\d|6[0-35-9])\\d{6}|50\\d{5}(?:\\d{2,3})?|7\\d{7,8}|8\\d{4,9}",
			[
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12,
				13,
				14
			],
			[
				[
					"(\\d{2})(\\d{3,8})",
					"$1 $2",
					["8[1-79]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["50[036-8]|8|90", "50(?:[0367]|88)|8|90"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["24|[346]|7[2-57-9]|9[2-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["2(?:10|74)|[589]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["2[028]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{2,6})",
					"$1 $2 $3 $4",
					["1"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,5})",
					"$1 $2 $3",
					["2(?:[169]|7[0-35-9])|7"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		OM: [
			"968",
			"00",
			"(?:1505|[279]\\d{3}|500)\\d{4}|800\\d{5,6}",
			[
				7,
				8,
				9
			],
			[
				[
					"(\\d{3})(\\d{4,6})",
					"$1 $2",
					["[58]"]
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["2"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[179]"]
				]
			]
		],
		PA: [
			"507",
			"00",
			"(?:00800|8\\d{3})\\d{6}|[68]\\d{7}|[1-57-9]\\d{6}",
			[
				7,
				8,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1-$2",
					["[1-57-9]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1-$2",
					["[68]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		PE: [
			"51",
			"00|19(?:1[124]|77|90)00",
			"(?:[14-8]|9\\d)\\d{7}",
			[8, 9],
			[
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["80"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["1"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["[4-8]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["9"]
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00",
			" Anexo "
		],
		PF: [
			"689",
			"00",
			"4\\d{5}(?:\\d{2})?|8\\d{7,8}",
			[
				6,
				8,
				9
			],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["44"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["4|8[7-9]"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["8"]
				]
			]
		],
		PG: [
			"675",
			"00|140[1-3]",
			"(?:180|[78]\\d{3})\\d{4}|(?:[2-589]\\d|64)\\d{5}",
			[7, 8],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["18|[2-69]|85[02-46-9]"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[78]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		PH: [
			"63",
			"00",
			"(?:[2-7]|9\\d)\\d{8}|2\\d{5}|(?:1800|8)\\d{7,9}",
			[
				6,
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d)(\\d{5})",
					"$1 $2",
					["2"],
					"(0$1)"
				],
				[
					"(\\d{4})(\\d{4,6})",
					"$1 $2",
					["3(?:23|39|46)|4(?:2[3-6]|[35]9|4[26]|76)|544|88[245]|(?:52|64|86)2", "3(?:230|397|461)|4(?:2(?:35|[46]4|51)|396|4(?:22|63)|59[347]|76[15])|5(?:221|446)|642[23]|8(?:622|8(?:[24]2|5[13]))"],
					"(0$1)"
				],
				[
					"(\\d{5})(\\d{4})",
					"$1 $2",
					["346|4(?:27|9[35])|883", "3469|4(?:279|9(?:30|56))|8834"],
					"(0$1)"
				],
				[
					"(\\d)(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[3-7]|8[2-8]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"]
				],
				[
					"(\\d{4})(\\d{1,2})(\\d{3})(\\d{4})",
					"$1 $2 $3 $4",
					["1"]
				]
			],
			"0"
		],
		PK: [
			"92",
			"00",
			"122\\d{6}|[24-8]\\d{10,11}|9(?:[013-9]\\d{8,10}|2(?:[01]\\d\\d|2(?:[06-8]\\d|1[01]))\\d{7})|(?:[2-8]\\d{3}|92(?:[0-7]\\d|8[1-9]))\\d{6}|[24-9]\\d{8}|[89]\\d{7}",
			[
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{2,7})",
					"$1 $2 $3",
					["[89]0"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["1"]
				],
				[
					"(\\d{3})(\\d{6,7})",
					"$1 $2",
					["2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:2[2-8]|3[27-9]|4[2-6]|6[3569]|9[25-8])", "9(?:2[3-8]|98)|(?:2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:22|3[27-9]|4[2-6]|6[3569]|9[25-7]))[2-9]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{7,8})",
					"$1 $2",
					["(?:2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91)[2-9]"],
					"(0$1)"
				],
				[
					"(\\d{5})(\\d{5})",
					"$1 $2",
					["58"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{7})",
					"$1 $2",
					["3"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["[24-9]"],
					"(0$1)"
				]
			],
			"0"
		],
		PL: [
			"48",
			"00",
			"(?:6|8\\d\\d)\\d{7}|[1-9]\\d{6}(?:\\d{2})?|[26]\\d{5}",
			[
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{5})",
					"$1",
					["19"]
				],
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["11|20|64"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["30|(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])1", "30|(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])19"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["64"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["21|39|45|5[0137]|6[0469]|7[02389]|8(?:0[14]|8)"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["1[2-8]|[2-7]|8[1-79]|9[145]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["8"]
				]
			]
		],
		PM: [
			"508",
			"00",
			"[78]\\d{8}|[2-9]\\d{5}",
			[6, 9],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3",
					["[2-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["7"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		PR: [
			"1",
			"011",
			"(?:[589]\\d\\d|787)\\d{7}",
			[10],
			0,
			"1",
			0,
			0,
			0,
			0,
			"787|939"
		],
		PS: [
			"970",
			"00",
			"[2489]2\\d{6}|(?:1\\d|5)\\d{8}",
			[
				8,
				9,
				10
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[2489]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["5"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1"]
				]
			],
			"0"
		],
		PT: [
			"351",
			"00",
			"1693\\d{5}|(?:[26-9]\\d|30)\\d{7}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["2[12]"]
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["16|[236-9]"]
			]]
		],
		PW: [
			"680",
			"01[12]",
			"(?:[24-8]\\d\\d|345|900)\\d{4}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-9]"]
			]]
		],
		PY: [
			"595",
			"00",
			"[36-8]\\d{5,8}|4\\d{6,8}|59\\d{6}|9\\d{5,10}|(?:2\\d|5[0-8])\\d{6,7}",
			[
				6,
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{3})(\\d{3,6})",
					"$1 $2",
					["[2-9]0"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["3[289]|4[246-8]|61|7[1-3]|8[1-36]"],
					"(0$1)"
				],
				[
					"(\\d{3})(\\d{4,5})",
					"$1 $2",
					["2[279]|3[13-5]|4[359]|5|6(?:[34]|7[1-46-8])|7[46-8]|85"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["2[14-68]|3[26-9]|4[1246-8]|6(?:1|75)|7[1-35]|8[1-36]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["87"]
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["9(?:[5-79]|8[1-8])"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2-8]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["9"]
				]
			],
			"0"
		],
		QA: [
			"974",
			"00",
			"800\\d{4}|(?:2|800)\\d{6}|(?:0080|[3-7])\\d{7}",
			[
				7,
				8,
				9,
				11
			],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["2[136]|8"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[3-7]"]
			]]
		],
		RE: [
			"262",
			"00",
			"709\\d{6}|(?:26|[689]\\d)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[26-9]"],
				"0$1"
			]],
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["2631[0-6]\\d{4}|26(?:2\\d|30|88)\\d{5}"],
				["(?:69(?:2\\d\\d|3(?:[06][0-6]|1[0-3]|2[0-2]|3[0-39]|4\\d|5[0-5]|7[0-37]|8[0-8]|9[0-479]))|7092[0-3])\\d{4}"],
				["80\\d{7}"],
				["89[1-37-9]\\d{6}"],
				0,
				0,
				0,
				0,
				["9(?:399[0-3]|479[0-6]|76(?:2[278]|3[0-37]))\\d{4}"],
				["8(?:1[019]|2[0156]|84|90)\\d{6}"]
			]
		],
		RO: [
			"40",
			"00",
			"(?:[2378]\\d|90)\\d{7}|[23]\\d{5}",
			[6, 9],
			[
				[
					"(\\d{3})(\\d{3})",
					"$1 $2",
					["2[3-6]", "2[3-6]\\d9"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})",
					"$1 $2",
					["219|31"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[23]1"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[237-9]"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			" int "
		],
		RS: [
			"381",
			"00",
			"38[02-9]\\d{6,9}|6\\d{7,9}|90\\d{4,8}|38\\d{5,6}|(?:7\\d\\d|800)\\d{3,9}|(?:[12]\\d|3[0-79])\\d{5,10}",
			[
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			[[
				"(\\d{3})(\\d{3,9})",
				"$1 $2",
				["(?:2[389]|39)0|[7-9]"],
				"0$1"
			], [
				"(\\d{2})(\\d{5,10})",
				"$1 $2",
				["[1-36]"],
				"0$1"
			]],
			"0"
		],
		RU: [
			"7",
			"810",
			"8\\d{13}|[347-9]\\d{9}",
			[10, 14],
			[
				[
					"(\\d{4})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					[
						"7(?:1[0-8]|2[1-9])",
						"7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:1[23]|[2-9]2))",
						"7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:13[03-69]|62[013-9]))|72[1-57-9]2"
					],
					"8 ($1)",
					1
				],
				[
					"(\\d{5})(\\d)(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					[
						"7(?:1[0-68]|2[1-9])",
						"7(?:1(?:[06][3-6]|[18]|2[35]|[3-5][3-5])|2(?:[13][3-5]|[24-689]|7[457]))",
						"7(?:1(?:0(?:[356]|4[023])|[18]|2(?:3[013-9]|5)|3[45]|43[013-79]|5(?:3[1-8]|4[1-7]|5)|6(?:3[0-35-9]|[4-6]))|2(?:1(?:3[178]|[45])|[24-689]|3[35]|7[457]))|7(?:14|23)4[0-8]|71(?:33|45)[1-79]"
					],
					"8 ($1)",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"8 ($1)",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["[349]|8(?:[02-7]|1[1-8])"],
					"8 ($1)",
					1
				],
				[
					"(\\d{4})(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["8"],
					"8 ($1)"
				]
			],
			"8",
			0,
			0,
			0,
			0,
			"[3489]",
			0,
			"8~10"
		],
		RW: [
			"250",
			"00",
			"(?:06|[27]\\d\\d|[89]00)\\d{6}",
			[8, 9],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["0"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[7-9]"],
					"0$1"
				]
			],
			"0"
		],
		SA: [
			"966",
			"00",
			"(?:[15]\\d|800|92)\\d{7}",
			[9, 10],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["9"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["5"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"]
				]
			],
			"0"
		],
		SB: [
			"677",
			"0[01]",
			"[6-9]\\d{6}|[1-6]\\d{4}",
			[5, 7],
			[[
				"(\\d{2})(\\d{5})",
				"$1 $2",
				["6[89]|7|8[4-9]|9(?:[0-8]|9[0-8])"]
			]]
		],
		SC: [
			"248",
			"010|0[0-2]",
			"(?:[2489]\\d|64)\\d{5}",
			[7],
			[[
				"(\\d)(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[246]|9[57]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		SD: [
			"249",
			"00",
			"[19]\\d{8}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{4})",
				"$1 $2 $3",
				["[19]"],
				"0$1"
			]],
			"0"
		],
		SE: [
			"46",
			"00",
			"(?:[26]\\d\\d|9)\\d{9}|[1-9]\\d{8}|[1-689]\\d{7}|[1-4689]\\d{6}|2\\d{5}",
			[
				6,
				7,
				8,
				9,
				10,
				12
			],
			[
				[
					"(\\d{2})(\\d{2,3})(\\d{2})",
					"$1-$2 $3",
					["20"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d{3})(\\d{4})",
					"$1-$2",
					["9(?:00|39|44|9)"],
					"0$1",
					0,
					"$1 $2"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})",
					"$1-$2 $3",
					["[12][136]|3[356]|4[0246]|6[03]|90[1-9]"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d)(\\d{2,3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["8"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2,3})(\\d{2})",
					"$1-$2 $3",
					["1[2457]|2(?:[247-9]|5[0138])|3[0247-9]|4[1357-9]|5[0-35-9]|6(?:[125689]|4[02-57]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d{3})(\\d{2,3})(\\d{3})",
					"$1-$2 $3",
					["9(?:00|39|44)"],
					"0$1",
					0,
					"$1 $2 $3"
				],
				[
					"(\\d{2})(\\d{2,3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["1[13689]|2[0136]|3[1356]|4[0246]|54|6[03]|90[1-9]"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["10|7"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{2})",
					"$1-$2 $3 $4",
					["8"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4",
					["[13-5]|2(?:[247-9]|5[0138])|6(?:[124-689]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2})(\\d{2})(\\d{3})",
					"$1-$2 $3 $4",
					["9"],
					"0$1",
					0,
					"$1 $2 $3 $4"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1-$2 $3 $4 $5",
					["[26]"],
					"0$1",
					0,
					"$1 $2 $3 $4 $5"
				]
			],
			"0"
		],
		SG: [
			"65",
			"0[0-3]\\d",
			"(?:(?:1\\d|8)\\d\\d|7000)\\d{7}|[3689]\\d{7}",
			[
				8,
				10,
				11
			],
			[
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[369]|8(?:0[1-9]|[1-9])"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"]
				],
				[
					"(\\d{4})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["7"]
				],
				[
					"(\\d{4})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["1"]
				]
			]
		],
		SH: [
			"290",
			"00",
			"(?:[2569]\\d|8)\\d{3}",
			[4, 5],
			0,
			0,
			0,
			0,
			0,
			0,
			"[2569]"
		],
		SI: [
			"386",
			"00|10(?:22|66|88|99)",
			"[1-7]\\d{7}|8\\d{4,7}|90\\d{4,6}",
			[
				5,
				6,
				7,
				8
			],
			[
				[
					"(\\d{2})(\\d{3,6})",
					"$1 $2",
					["8[09]|9"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["59|8"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[37][01]|4[013]|51|6"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[1-57]"],
					"(0$1)"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		SJ: [
			"47",
			"00",
			"0\\d{4}|(?:[489]\\d|79)\\d{6}",
			[5, 8],
			0,
			0,
			0,
			0,
			0,
			0,
			"79"
		],
		SK: [
			"421",
			"00",
			"[2-689]\\d{8}|[2-59]\\d{6}|[2-5]\\d{5}",
			[
				6,
				7,
				9
			],
			[
				[
					"(\\d)(\\d{2})(\\d{3,4})",
					"$1 $2 $3",
					["21"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{2,3})",
					"$1 $2 $3",
					["[3-5][1-8]1", "[3-5][1-8]1[67]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3})(\\d{3})(\\d{2})",
					"$1 $2 $3 $4",
					["2"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[689]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[3-5]"],
					"0$1"
				]
			],
			"0"
		],
		SL: [
			"232",
			"00",
			"(?:[237-9]\\d|66)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{6})",
				"$1 $2",
				["[236-9]"],
				"(0$1)"
			]],
			"0"
		],
		SM: [
			"378",
			"00",
			"(?:0549|[5-7]\\d)\\d{6}",
			[8, 10],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[5-7]"]
			], [
				"(\\d{4})(\\d{6})",
				"$1 $2",
				["0"]
			]],
			0,
			0,
			"([89]\\d{5})$",
			"0549$1"
		],
		SN: [
			"221",
			"00",
			"(?:[378]\\d|93)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"]
			], [
				"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[379]"]
			]]
		],
		SO: [
			"252",
			"00",
			"[346-9]\\d{8}|[12679]\\d{7}|[1-5]\\d{6}|[1348]\\d{5}",
			[
				6,
				7,
				8,
				9
			],
			[
				[
					"(\\d{2})(\\d{4})",
					"$1 $2",
					["8[125]"]
				],
				[
					"(\\d{6})",
					"$1",
					["[134]"]
				],
				[
					"(\\d)(\\d{6})",
					"$1 $2",
					["[15]|2[0-79]|3[0-46-8]|4[0-7]"]
				],
				[
					"(\\d{2})(\\d{5,7})",
					"$1 $2",
					["1|28|9[2-9]"]
				],
				[
					"(\\d)(\\d{7})",
					"$1 $2",
					["[267]|904"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[346-9]"]
				]
			],
			"0"
		],
		SR: [
			"597",
			"00",
			"(?:[2-5]|[6-9]\\d)\\d{5}",
			[6, 7],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})",
					"$1-$2-$3",
					["56"]
				],
				[
					"(\\d{3})(\\d{3})",
					"$1-$2",
					["[2-5]"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1-$2",
					["[6-9]"]
				]
			]
		],
		SS: [
			"211",
			"00",
			"[19]\\d{8}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[19]"],
				"0$1"
			]],
			"0"
		],
		ST: [
			"239",
			"00",
			"(?:22|9\\d)\\d{5}",
			[7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[29]"]
			]]
		],
		SV: [
			"503",
			"00",
			"[25-7]\\d{7}|(?:80\\d|900)\\d{4}(?:\\d{4})?",
			[
				7,
				8,
				11
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[89]"]
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[25-7]"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["[89]"]
				]
			]
		],
		SX: [
			"1",
			"011",
			"7215\\d{6}|(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"(5\\d{6})$|1",
			"721$1",
			0,
			"721"
		],
		SY: [
			"963",
			"00",
			"[1-359]\\d{8}|[1-5]\\d{7}",
			[8, 9],
			[[
				"(\\d{2})(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[1-4]|5[1-3]"],
				"0$1",
				1
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[59]"],
				"0$1",
				1
			]],
			"0"
		],
		SZ: [
			"268",
			"00",
			"0800\\d{4}|(?:[237]\\d|900)\\d{6}",
			[8, 9],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[0237]"]
			], [
				"(\\d{5})(\\d{4})",
				"$1 $2",
				["9"]
			]]
		],
		TA: [
			"290",
			"00",
			"8\\d{3}",
			[4],
			0,
			0,
			0,
			0,
			0,
			0,
			"8"
		],
		TC: [
			"1",
			"011",
			"(?:[58]\\d\\d|649|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-479]\\d{6})$|1",
			"649$1",
			0,
			"649"
		],
		TD: [
			"235",
			"00|16",
			"(?:22|[3689]\\d|77)\\d{6}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[236-9]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"00"
		],
		TG: [
			"228",
			"00",
			"[279]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[279]"]
			]]
		],
		TH: [
			"66",
			"00[1-9]",
			"(?:001800|[2-57]|[689]\\d)\\d{7}|1\\d{7,9}",
			[
				8,
				9,
				10,
				13
			],
			[
				[
					"(\\d)(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["2"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[13-9]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["1"]
				]
			],
			"0"
		],
		TJ: [
			"992",
			"810",
			"(?:[0-57-9]\\d|66)\\d{7}",
			[9],
			[
				[
					"(\\d{6})(\\d)(\\d{2})",
					"$1 $2 $3",
					["331", "3317"]
				],
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["44[02-479]|[34]7"]
				],
				[
					"(\\d{4})(\\d)(\\d{4})",
					"$1 $2 $3",
					["3(?:[1245]|3[12])"]
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["\\d"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"8~10"
		],
		TK: [
			"690",
			"00",
			"[2-47]\\d{3,6}",
			[
				4,
				5,
				6,
				7
			]
		],
		TL: [
			"670",
			"00",
			"7\\d{7}|(?:[2-47]\\d|[89]0)\\d{5}",
			[7, 8],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[2-489]|70"]
			], [
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["7"]
			]]
		],
		TM: [
			"993",
			"810",
			"[1-7]\\d{7}",
			[8],
			[
				[
					"(\\d{2})(\\d{2})(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["12"],
					"(8 $1)"
				],
				[
					"(\\d{3})(\\d)(\\d{2})(\\d{2})",
					"$1 $2-$3-$4",
					["[1-5]"],
					"(8 $1)"
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["[67]"],
					"8 $1"
				]
			],
			"8",
			0,
			0,
			0,
			0,
			0,
			0,
			"8~10"
		],
		TN: [
			"216",
			"00",
			"[2-57-9]\\d{7}",
			[8],
			[[
				"(\\d{2})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[2-57-9]"]
			]]
		],
		TO: [
			"676",
			"00",
			"(?:0800|(?:[5-8]\\d\\d|999)\\d)\\d{3}|[2-8]\\d{4}",
			[5, 7],
			[
				[
					"(\\d{2})(\\d{3})",
					"$1-$2",
					["[2-4]|50|6[09]|7[0-24-69]|8[05]"]
				],
				[
					"(\\d{4})(\\d{3})",
					"$1 $2",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[5-9]"]
				]
			]
		],
		TR: [
			"90",
			"00",
			"4\\d{6}|8\\d{11,12}|(?:[2-58]\\d\\d|900)\\d{7}",
			[
				7,
				10,
				12,
				13
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["512|8[01589]|90"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["5"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["[24][1-8]|3[1-9]"],
					"(0$1)",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{6,7})",
					"$1 $2 $3",
					["80"],
					"0$1",
					1
				]
			],
			"0"
		],
		TT: [
			"1",
			"011",
			"(?:[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-46-8]\\d{6})$|1",
			"868$1",
			0,
			"868"
		],
		TV: [
			"688",
			"00",
			"(?:2|7\\d\\d|90)\\d{4}",
			[
				5,
				6,
				7
			],
			[
				[
					"(\\d{2})(\\d{3})",
					"$1 $2",
					["2"]
				],
				[
					"(\\d{2})(\\d{4})",
					"$1 $2",
					["90"]
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["7"]
				]
			]
		],
		TW: [
			"886",
			"0(?:0[25-79]|19)",
			"[2-689]\\d{8}|7\\d{9,10}|[2-8]\\d{7}|2\\d{6}",
			[
				7,
				8,
				9,
				10,
				11
			],
			[
				[
					"(\\d{2})(\\d)(\\d{4})",
					"$1 $2 $3",
					["202"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["826"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{2})(\\d{3})",
					"$1 $2 $3",
					["83"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["82"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[25]0|37|49|8[09]"],
					"0$1"
				],
				[
					"(\\d)(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["[23568]|4(?:0[02-48]|[1-478])|7[1-9]", "[23568]|4(?:0[2-48]|[1-478])|(?:400|7)[1-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[49]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{4})(\\d{4,5})",
					"$1 $2 $3",
					["7"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			"#"
		],
		TZ: [
			"255",
			"00[056]",
			"(?:[25-8]\\d|41|90)\\d{7}",
			[9],
			[
				[
					"(\\d{3})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[24]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["5"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[67]"],
					"0$1"
				]
			],
			"0"
		],
		UA: [
			"380",
			"00",
			"[89]\\d{9}|[3-9]\\d{8}",
			[9, 10],
			[
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["6[12][29]|(?:3[1-8]|4[136-8]|5[12457]|6[49])2|(?:56|65)[24]", "6[12][29]|(?:35|4[1378]|5[12457]|6[49])2|(?:56|65)[24]|(?:3[1-46-8]|46)2[013-9]"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					["3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6[0135689]|7[4-6])|6(?:[12][3-7]|[459])", "3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6(?:[015689]|3[02389])|7[4-6])|6(?:[12][3-7]|[459])"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[3-7]|89|9[1-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["[89]"],
					"0$1"
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"0~0"
		],
		UG: [
			"256",
			"00[057]",
			"800\\d{6}|(?:[29]0|[347]\\d)\\d{7}",
			[9],
			[
				[
					"(\\d{4})(\\d{5})",
					"$1 $2",
					[
						"202",
						"2024",
						"20240"
					],
					"0$1"
				],
				[
					"(\\d{3})(\\d{6})",
					"$1 $2",
					["20[0-35-7]|4(?:6[45]|[7-9])|[7-9]", "20(?:[0135-7]|2[5-9])|4(?:6[45]|[7-9])|[7-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["[2-4]"],
					"0$1"
				]
			],
			"0"
		],
		US: [
			"1",
			"011",
			"[2-9]\\d{9}|3\\d{6}",
			[10],
			[[
				"(\\d{3})(\\d{4})",
				"$1-$2",
				["310"],
				0,
				1
			], [
				"(\\d{3})(\\d{3})(\\d{4})",
				"($1) $2-$3",
				["[2-9]"],
				0,
				1,
				"$1-$2-$3"
			]],
			"1",
			0,
			0,
			0,
			0,
			0,
			[
				["983[2-57-9]\\d{6}|(?:2(?:0[1-35-9]|1[02-9]|2[03-57-9]|3[1459]|4[08]|5[1-46]|6[0279]|7[02469]|8[13])|3(?:0[1-57-9]|1[02-9]|2[013-79]|3[0-24679]|4[167]|5[0-3]|6[01349]|8[056])|4(?:0[124-9]|1[02-579]|2[3-5]|3[0245]|4[023578]|58|6[349]|7[02589]|8[04])|5(?:0[1-57-9]|1[0235-8]|20|3[0149]|4[01]|5[179]|6[1-47]|7[0-5]|8[0256])|6(?:0[1-35-9]|1[024-9]|2[03689]|3[016]|4[0156]|5[01679]|6[0-279]|78|8[0-269])|7(?:0[1-46-8]|1[2-9]|2[04-8]|3[0-2478]|4[0378]|5[47]|6[02359]|7[0-59]|8[156])|8(?:0[1-68]|1[02-8]|2[0168]|3[0-2589]|4[03578]|5[046-9]|6[02-5]|7[028])|9(?:0[1346-9]|1[02-9]|2[0589]|3[0146-8]|4[01357-9]|5[12469]|7[0-3589]|8[04-69]))[2-9]\\d{6}"],
				[""],
				["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}"],
				["900[2-9]\\d{6}"],
				["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|5(?:00|2[125-9]|3[23]|44|66|77|88)[2-9]\\d{6}"]
			]
		],
		UY: [
			"598",
			"0(?:0|1[3-9]\\d)",
			"0004\\d{2,9}|[1249]\\d{7}|2\\d{3,4}|(?:[49]\\d|80)\\d{5}",
			[
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12,
				13
			],
			[
				[
					"(\\d{4,5})",
					"$1",
					["21"]
				],
				[
					"(\\d{3})(\\d{3,4})",
					"$1 $2",
					["0"]
				],
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["[49]0|8"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["9"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{4})",
					"$1 $2",
					["[124]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{2,4})",
					"$1 $2 $3",
					["0"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{2,4})",
					"$1 $2 $3 $4",
					["0"]
				]
			],
			"0",
			0,
			0,
			0,
			0,
			0,
			0,
			"00",
			" int. "
		],
		UZ: [
			"998",
			"00",
			"(?:20|33|[5-9]\\d)\\d{7}",
			[9],
			[[
				"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["[235-9]"]
			]]
		],
		VA: [
			"39",
			"00",
			"0\\d{5,10}|3[0-8]\\d{7,10}|55\\d{8}|8\\d{5}(?:\\d{2,4})?|(?:1\\d|39)\\d{7,8}",
			[
				6,
				7,
				8,
				9,
				10,
				11,
				12
			],
			0,
			0,
			0,
			0,
			0,
			0,
			"06698"
		],
		VC: [
			"1",
			"011",
			"(?:[58]\\d\\d|784|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-7]\\d{6})$|1",
			"784$1",
			0,
			"784"
		],
		VE: [
			"58",
			"00",
			"[68]00\\d{7}|(?:[24]\\d|[59]0)\\d{8}",
			[10],
			[[
				"(\\d{3})(\\d{7})",
				"$1-$2",
				["[24-689]"],
				"0$1"
			]],
			"0"
		],
		VG: [
			"1",
			"011",
			"(?:284|[58]\\d\\d|900)\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-578]\\d{6})$|1",
			"284$1",
			0,
			"284"
		],
		VI: [
			"1",
			"011",
			"[58]\\d{9}|(?:34|90)0\\d{7}",
			[10],
			0,
			"1",
			0,
			"([2-9]\\d{6})$|1",
			"340$1",
			0,
			"340"
		],
		VN: [
			"84",
			"00",
			"[12]\\d{9}|[135-9]\\d{8}|[16]\\d{6,7}|7\\d{6}",
			[
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{4})(\\d{4,6})",
					"$1 $2",
					["1(?:2[02]|[89])"],
					0,
					1
				],
				[
					"(\\d{2})(\\d{3})(\\d{2})(\\d{2})",
					"$1 $2 $3 $4",
					["1[26]|6"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[1357-9]"],
					"0$1",
					1
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["2[48]"],
					"0$1",
					1
				],
				[
					"(\\d{3})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["2"],
					"0$1",
					1
				]
			],
			"0"
		],
		VU: [
			"678",
			"00",
			"[57-9]\\d{6}|(?:[238]\\d|48)\\d{3}",
			[5, 7],
			[[
				"(\\d{3})(\\d{4})",
				"$1 $2",
				["[57-9]"]
			]]
		],
		WF: [
			"681",
			"00",
			"(?:40|72|8\\d{4})\\d{4}|[89]\\d{5}",
			[6, 9],
			[[
				"(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3",
				["[47-9]"]
			], [
				"(\\d{3})(\\d{2})(\\d{2})(\\d{2})",
				"$1 $2 $3 $4",
				["8"]
			]]
		],
		WS: [
			"685",
			"0",
			"(?:[2-6]|8\\d{5})\\d{4}|[78]\\d{6}|[68]\\d{5}",
			[
				5,
				6,
				7,
				10
			],
			[
				[
					"(\\d{5})",
					"$1",
					["[2-5]|6[1-9]"]
				],
				[
					"(\\d{3})(\\d{3,7})",
					"$1 $2",
					["[68]"]
				],
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["7"]
				]
			]
		],
		XK: [
			"383",
			"00",
			"2\\d{7,8}|3\\d{7,11}|(?:4\\d\\d|[89]00)\\d{5}",
			[
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{5})",
					"$1 $2",
					["[89]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["[2-4]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["2|39"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7,10})",
					"$1 $2",
					["3"],
					"0$1"
				]
			],
			"0"
		],
		YE: [
			"967",
			"00",
			"(?:1|7\\d)\\d{7}|[1-7]\\d{6}",
			[
				7,
				8,
				9
			],
			[[
				"(\\d)(\\d{3})(\\d{3,4})",
				"$1 $2 $3",
				["[1-6]|7(?:[24-6]|8[0-7])"],
				"0$1"
			], [
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["7"],
				"0$1"
			]],
			"0"
		],
		YT: [
			"262",
			"00",
			"(?:639\\d|7093)\\d{5}|(?:26|80|9\\d)\\d{7}",
			[9],
			0,
			"0",
			0,
			0,
			0,
			0,
			0,
			[
				["26(?:89\\d|9(?:0[0-467]|15|5[0-4]|6\\d|[78]0))\\d{4}"],
				["(?:639(?:0[0-79]|1[019]|[267]\\d|3[09]|40|5[05-9]|9[04-79])|7093[5-7])\\d{4}"],
				["80\\d{7}"],
				0,
				0,
				0,
				0,
				0,
				["9(?:(?:39|47)8[01]|769\\d)\\d{4}"]
			]
		],
		ZA: [
			"27",
			"00",
			"[1-79]\\d{8}|8\\d{4,9}",
			[
				5,
				6,
				7,
				8,
				9,
				10
			],
			[
				[
					"(\\d{2})(\\d{3,4})",
					"$1 $2",
					["8[1-4]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{2,3})",
					"$1 $2 $3",
					["8[1-4]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["860"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["[1-9]"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["8"],
					"0$1"
				]
			],
			"0"
		],
		ZM: [
			"260",
			"00",
			"800\\d{6}|(?:21|[579]\\d|63)\\d{7}",
			[9],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[28]"],
				"0$1"
			], [
				"(\\d{2})(\\d{7})",
				"$1 $2",
				["[579]"],
				"0$1"
			]],
			"0"
		],
		ZW: [
			"263",
			"00",
			"8\\d{6}(?:\\d{3})?|[235-8]\\d{8}",
			[
				7,
				9,
				10
			],
			[
				[
					"(\\d{3})(\\d{4})",
					"$1 $2",
					["80"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["29[013-9]"],
					"0$1"
				],
				[
					"(\\d{2})(\\d{7})",
					"$1 $2",
					["[256]|39|8[13-59]"],
					"(0$1)"
				],
				[
					"(\\d{2})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["7"],
					"0$1"
				],
				[
					"(\\d{3})(\\d{3})(\\d{3,4})",
					"$1 $2 $3",
					["3"],
					"0$1"
				],
				[
					"(\\d{4})(\\d{6})",
					"$1 $2",
					["8"],
					"0$1"
				]
			],
			"0"
		]
	},
	nonGeographic: {
		800: [
			"800",
			0,
			"(?:00|[1-9]\\d)\\d{6}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["\\d"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				["(?:00|[1-9]\\d)\\d{6}"]
			]
		],
		808: [
			"808",
			0,
			"[1-9]\\d{7}",
			[8],
			[[
				"(\\d{4})(\\d{4})",
				"$1 $2",
				["[1-9]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				["[1-9]\\d{7}"]
			]
		],
		870: [
			"870",
			0,
			"7\\d{11}|[235-7]\\d{8}",
			[9, 12],
			[[
				"(\\d{3})(\\d{3})(\\d{3})",
				"$1 $2 $3",
				["[235-7]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				["(?:[356]|774[45])\\d{8}|7[6-8]\\d{7}"],
				0,
				0,
				0,
				0,
				0,
				0,
				["2\\d{8}", [9]]
			]
		],
		878: [
			"878",
			0,
			"10\\d{10}",
			[12],
			[[
				"(\\d{2})(\\d{5})(\\d{5})",
				"$1 $2 $3",
				["1"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				["10\\d{10}"]
			]
		],
		881: [
			"881",
			0,
			"6\\d{9}|[0-36-9]\\d{8}",
			[9, 10],
			[[
				"(\\d)(\\d{3})(\\d{5})",
				"$1 $2 $3",
				["[0-37-9]"]
			], [
				"(\\d)(\\d{3})(\\d{5,6})",
				"$1 $2 $3",
				["6"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[0, ["6\\d{9}|[0-36-9]\\d{8}"]]
		],
		882: [
			"882",
			0,
			"[13]\\d{6}(?:\\d{2,5})?|[19]\\d{7}|(?:[25]\\d\\d|4)\\d{7}(?:\\d{2})?",
			[
				7,
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{2})(\\d{5})",
					"$1 $2",
					["16|342"]
				],
				[
					"(\\d{2})(\\d{6})",
					"$1 $2",
					["49"]
				],
				[
					"(\\d{2})(\\d{2})(\\d{4})",
					"$1 $2 $3",
					["1[36]|9"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{3})",
					"$1 $2 $3",
					["3[23]"]
				],
				[
					"(\\d{2})(\\d{3,4})(\\d{4})",
					"$1 $2 $3",
					["16"]
				],
				[
					"(\\d{2})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["10|23|3(?:[15]|4[57])|4|5[12]"]
				],
				[
					"(\\d{3})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["34"]
				],
				[
					"(\\d{2})(\\d{4,5})(\\d{5})",
					"$1 $2 $3",
					["[1-35]"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				["342\\d{4}|(?:337|49)\\d{6}|(?:3(?:2|47|7\\d{3})|5(?:0\\d{3}|2[0-2]))\\d{7}", [
					7,
					8,
					9,
					10,
					12
				]],
				0,
				0,
				0,
				["348[57]\\d{7}", [11]],
				0,
				0,
				["1(?:3(?:0[0347]|[13][0139]|2[035]|4[013568]|6[0459]|7[06]|8[15-8]|9[0689])\\d{4}|6\\d{5,10})|(?:345\\d|9[89])\\d{6}|(?:10|2(?:3|85\\d)|3(?:[15]|[69]\\d\\d)|4[15-8]|51)\\d{8}"]
			]
		],
		883: [
			"883",
			0,
			"(?:[1-4]\\d|51)\\d{6,10}",
			[
				8,
				9,
				10,
				11,
				12
			],
			[
				[
					"(\\d{3})(\\d{3})(\\d{2,8})",
					"$1 $2 $3",
					["[14]|2[24-689]|3[02-689]|51[24-9]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3",
					["510"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{4})",
					"$1 $2 $3",
					["21"]
				],
				[
					"(\\d{4})(\\d{4})(\\d{4})",
					"$1 $2 $3",
					["51[13]"]
				],
				[
					"(\\d{3})(\\d{3})(\\d{3})(\\d{3})",
					"$1 $2 $3 $4",
					["[235]"]
				]
			],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				["(?:2(?:00\\d\\d|10)|(?:370[1-9]|51\\d0)\\d)\\d{7}|51(?:00\\d{5}|[24-9]0\\d{4,7})|(?:1[0-79]|2[24-689]|3[02-689]|4[0-4])0\\d{5,9}"]
			]
		],
		888: [
			"888",
			0,
			"\\d{11}",
			[11],
			[["(\\d{3})(\\d{3})(\\d{5})", "$1 $2 $3"]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				0,
				0,
				0,
				["\\d{11}"]
			]
		],
		979: [
			"979",
			0,
			"[1359]\\d{8}",
			[9],
			[[
				"(\\d)(\\d{4})(\\d{4})",
				"$1 $2 $3",
				["[1359]"]
			]],
			0,
			0,
			0,
			0,
			0,
			0,
			[
				0,
				0,
				0,
				["[1359]\\d{8}"]
			]
		]
	}
};
// node_modules/libphonenumber-js/min/exports/withMetadataArgument.js
function Rn(e, t) {
	var n = Array.prototype.slice.call(t);
	return n.push(Ln), e.apply(this, n);
}
// node_modules/libphonenumber-js/es6/tools/semver-compare.js
function zn(e, t) {
	e = e.split("-"), t = t.split("-");
	for (var n = e[0].split("."), r = t[0].split("."), i = 0; i < 3; i++) {
		var a = Number(n[i]), o = Number(r[i]);
		if (a > o) return 1;
		if (o > a) return -1;
		if (!isNaN(a) && isNaN(o)) return 1;
		if (isNaN(a) && !isNaN(o)) return -1;
	}
	return e[1] && t[1] ? e[1] > t[1] ? 1 : e[1] < t[1] ? -1 : 0 : !e[1] && t[1] ? 1 : e[1] && !t[1] ? -1 : 0;
}
// node_modules/libphonenumber-js/es6/helpers/isObject.js
var Bn = {}.constructor;
function E(e) {
	return e != null && e.constructor === Bn;
}
// node_modules/libphonenumber-js/es6/helpers/isCallingCode.js
var Vn = /^\d+$/;
function Hn(e) {
	return Vn.test(e);
}
// node_modules/libphonenumber-js/es6/metadata.js
function D(e) {
	"@babel/helpers - typeof";
	return D = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, D(e);
}
function Un(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Wn(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, Kn(r.key), r);
	}
}
function Gn(e, t, n) {
	return t && Wn(e.prototype, t), n && Wn(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Kn(e) {
	var t = qn(e, "string");
	return D(t) == "symbol" ? t : t + "";
}
function qn(e, t) {
	if (D(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (D(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Jn = "1.2.0", Yn = "1.7.35", Xn = " ext. ", O = /*#__PURE__*/ function() {
	function e(t) {
		Un(this, e), nr(t), this.metadata = t, or.call(this, t);
	}
	return Gn(e, [
		{
			key: "getCountries",
			value: function() {
				return Object.keys(this.metadata.countries).filter(function(e) {
					return e !== "001";
				});
			}
		},
		{
			key: "getCountryMetadata",
			value: function(e) {
				return this.metadata.countries[e];
			}
		},
		{
			key: "nonGeographic",
			value: function() {
				if (!(this.v1 || this.v2 || this.v3)) return this.metadata.nonGeographic || this.metadata.nonGeographical;
			}
		},
		{
			key: "hasCountry",
			value: function(e) {
				return this.getCountryMetadata(e) !== void 0;
			}
		},
		{
			key: "hasCallingCode",
			value: function(e) {
				if (this.getCountryCodesForCallingCode(e)) return !0;
				if (this.nonGeographic()) {
					if (this.nonGeographic()[e]) return !0;
				} else {
					var t = this.countryCallingCodes()[e];
					if (t && t.length === 1 && t[0] === "001") return !0;
				}
			}
		},
		{
			key: "isNonGeographicCallingCode",
			value: function(e) {
				return this.nonGeographic() ? !!this.nonGeographic()[e] : !this.getCountryCodesForCallingCode(e);
			}
		},
		{
			key: "country",
			value: function(e) {
				return this.selectNumberingPlan(e);
			}
		},
		{
			key: "selectNumberingPlan",
			value: function(e, t) {
				var n, r;
				if (e && (Hn(e) ? r = e : n = e), t && (r = t), n && n !== "001") {
					var i = this.getCountryMetadata(n);
					if (!i) throw Error(`Unknown country: ${n}`);
					this.numberingPlan = new Zn(i, this);
				} else if (r) {
					if (!this.hasCallingCode(r)) throw Error(`Unknown calling code: ${r}`);
					this.numberingPlan = new Zn(this.getNumberingPlanMetadata(r), this);
				} else this.numberingPlan = void 0;
				return this;
			}
		},
		{
			key: "getCountryCodesForCallingCode",
			value: function(e) {
				var t = this.countryCallingCodes()[e];
				if (t) return t.length === 1 && t[0].length === 3 ? void 0 : t;
			}
		},
		{
			key: "getCountryCodeForCallingCode",
			value: function(e) {
				var t = this.getCountryCodesForCallingCode(e);
				if (t) return t[0];
			}
		},
		{
			key: "getNumberingPlanMetadata",
			value: function(e) {
				var t = this.getCountryCodeForCallingCode(e);
				if (t) return this.getCountryMetadata(t);
				if (this.nonGeographic()) {
					var n = this.nonGeographic()[e];
					if (n) return n;
				} else {
					var r = this.countryCallingCodes()[e];
					if (r && r.length === 1 && r[0] === "001") return this.metadata.countries["001"];
				}
			}
		},
		{
			key: "countryCallingCode",
			value: function() {
				return this.numberingPlan.callingCode();
			}
		},
		{
			key: "IDDPrefix",
			value: function() {
				return this.numberingPlan.IDDPrefix();
			}
		},
		{
			key: "defaultIDDPrefix",
			value: function() {
				return this.numberingPlan.defaultIDDPrefix();
			}
		},
		{
			key: "nationalNumberPattern",
			value: function() {
				return this.numberingPlan.nationalNumberPattern();
			}
		},
		{
			key: "possibleLengths",
			value: function() {
				return this.numberingPlan.possibleLengths();
			}
		},
		{
			key: "formats",
			value: function() {
				return this.numberingPlan.formats();
			}
		},
		{
			key: "nationalPrefixForParsing",
			value: function() {
				return this.numberingPlan.nationalPrefixForParsing();
			}
		},
		{
			key: "nationalPrefixTransformRule",
			value: function() {
				return this.numberingPlan.nationalPrefixTransformRule();
			}
		},
		{
			key: "leadingDigits",
			value: function() {
				return this.numberingPlan.leadingDigits();
			}
		},
		{
			key: "hasTypes",
			value: function() {
				return this.numberingPlan.hasTypes();
			}
		},
		{
			key: "type",
			value: function(e) {
				return this.numberingPlan.type(e);
			}
		},
		{
			key: "ext",
			value: function() {
				return this.numberingPlan.ext();
			}
		},
		{
			key: "countryCallingCodes",
			value: function() {
				return this.v1 ? this.metadata.country_phone_code_to_countries : this.metadata.country_calling_codes;
			}
		},
		{
			key: "chooseCountryByCountryCallingCode",
			value: function(e) {
				return this.selectNumberingPlan(e);
			}
		},
		{
			key: "hasSelectedNumberingPlan",
			value: function() {
				return this.numberingPlan !== void 0;
			}
		}
	]);
}(), Zn = /*#__PURE__*/ function() {
	function e(t, n) {
		Un(this, e), this.globalMetadataObject = n, this.metadata = t, or.call(this, n.metadata);
	}
	return Gn(e, [
		{
			key: "callingCode",
			value: function() {
				return this.metadata[0];
			}
		},
		{
			key: "_getDefaultCountryMetadataForThisCallingCode",
			value: function() {
				return this.globalMetadataObject.getNumberingPlanMetadata(this.callingCode());
			}
		},
		{
			key: "getDefaultCountryMetadataForRegion",
			value: function() {
				return this._getDefaultCountryMetadataForThisCallingCode();
			}
		},
		{
			key: "IDDPrefix",
			value: function() {
				if (!(this.v1 || this.v2)) return this.metadata[1];
			}
		},
		{
			key: "defaultIDDPrefix",
			value: function() {
				if (!(this.v1 || this.v2)) return this.metadata[12];
			}
		},
		{
			key: "nationalNumberPattern",
			value: function() {
				return this.v1 || this.v2 ? this.metadata[1] : this.metadata[2];
			}
		},
		{
			key: "possibleLengths",
			value: function() {
				if (!this.v1) return this.metadata[this.v2 ? 2 : 3];
			}
		},
		{
			key: "_getFormats",
			value: function(e) {
				return e[this.v1 ? 2 : this.v2 ? 3 : 4];
			}
		},
		{
			key: "formats",
			value: function() {
				var e = this;
				return (this._getFormats(this.metadata) || this._getFormats(this._getDefaultCountryMetadataForThisCallingCode()) || []).map(function(t) {
					return new Qn(t, e);
				});
			}
		},
		{
			key: "nationalPrefix",
			value: function() {
				return this.metadata[this.v1 ? 3 : this.v2 ? 4 : 5];
			}
		},
		{
			key: "_getNationalPrefixFormattingRule",
			value: function(e) {
				return e[this.v1 ? 4 : this.v2 ? 5 : 6];
			}
		},
		{
			key: "nationalPrefixFormattingRule",
			value: function() {
				return this._getNationalPrefixFormattingRule(this.metadata) || this._getNationalPrefixFormattingRule(this._getDefaultCountryMetadataForThisCallingCode());
			}
		},
		{
			key: "_nationalPrefixForParsing",
			value: function() {
				return this.metadata[this.v1 ? 5 : this.v2 ? 6 : 7];
			}
		},
		{
			key: "nationalPrefixForParsing",
			value: function() {
				return this._nationalPrefixForParsing() || this.nationalPrefix();
			}
		},
		{
			key: "nationalPrefixTransformRule",
			value: function() {
				return this.metadata[this.v1 ? 6 : this.v2 ? 7 : 8];
			}
		},
		{
			key: "_getNationalPrefixIsOptionalWhenFormatting",
			value: function() {
				return !!this.metadata[this.v1 ? 7 : this.v2 ? 8 : 9];
			}
		},
		{
			key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat",
			value: function() {
				return this._getNationalPrefixIsOptionalWhenFormatting(this.metadata) || this._getNationalPrefixIsOptionalWhenFormatting(this._getDefaultCountryMetadataForThisCallingCode());
			}
		},
		{
			key: "leadingDigits",
			value: function() {
				return this.metadata[this.v1 ? 8 : this.v2 ? 9 : 10];
			}
		},
		{
			key: "types",
			value: function() {
				return this.metadata[this.v1 ? 9 : this.v2 ? 10 : 11];
			}
		},
		{
			key: "hasTypes",
			value: function() {
				return this.types() && this.types().length === 0 ? !1 : !!this.types();
			}
		},
		{
			key: "type",
			value: function(e) {
				if (this.hasTypes() && tr(this.types(), e)) return new er(tr(this.types(), e), this);
			}
		},
		{
			key: "ext",
			value: function() {
				return this.v1 || this.v2 ? Xn : this.metadata[13] || Xn;
			}
		}
	]);
}(), Qn = /*#__PURE__*/ function() {
	function e(t, n) {
		Un(this, e), this._format = t, this.metadata = n;
	}
	return Gn(e, [
		{
			key: "pattern",
			value: function() {
				return this._format[0];
			}
		},
		{
			key: "format",
			value: function() {
				return this._format[1];
			}
		},
		{
			key: "leadingDigitsPatterns",
			value: function() {
				return this._format[2] || [];
			}
		},
		{
			key: "nationalPrefixFormattingRule",
			value: function() {
				return this._format[3] || this.metadata.nationalPrefixFormattingRule();
			}
		},
		{
			key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat",
			value: function() {
				return !!this._format[4] || this.metadata.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
			}
		},
		{
			key: "nationalPrefixIsMandatoryWhenFormattingInNationalFormat",
			value: function() {
				return this.usesNationalPrefix() && !this.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
			}
		},
		{
			key: "usesNationalPrefix",
			value: function() {
				return !(!this.nationalPrefixFormattingRule() || $n.test(this.nationalPrefixFormattingRule()));
			}
		},
		{
			key: "internationalFormat",
			value: function() {
				return this._format[5] || this.format();
			}
		}
	]);
}(), $n = /^\(?\$1\)?$/, er = /*#__PURE__*/ function() {
	function e(t, n) {
		Un(this, e), this.type = t, this.metadata = n;
	}
	return Gn(e, [{
		key: "pattern",
		value: function() {
			return this.metadata.v1 ? this.type : this.type[0];
		}
	}, {
		key: "possibleLengths",
		value: function() {
			if (!this.metadata.v1) return this.type[1] || this.metadata.possibleLengths();
		}
	}]);
}();
function tr(e, t) {
	switch (t) {
		case "FIXED_LINE": return e[0];
		case "MOBILE": return e[1];
		case "TOLL_FREE": return e[2];
		case "PREMIUM_RATE": return e[3];
		case "PERSONAL_NUMBER": return e[4];
		case "VOICEMAIL": return e[5];
		case "UAN": return e[6];
		case "PAGER": return e[7];
		case "VOIP": return e[8];
		case "SHARED_COST": return e[9];
	}
}
function nr(e) {
	if (!e) throw Error("[libphonenumber-js] `metadata` argument not passed. Check your arguments.");
	if (!E(e) || !E(e.countries)) throw Error(`[libphonenumber-js] \`metadata\` argument was passed but it's not a valid metadata. Must be an object having \`.countries\` child object property. Got ${E(e) ? "an object of shape: { " + Object.keys(e).join(", ") + " }" : "a " + rr(e) + ": " + e}.`);
}
/* istanbul ignore next */
var rr = function(e) {
	return D(e);
};
function ir(e, t) {
	var n = new O(t);
	if (n.hasCountry(e)) return n.selectNumberingPlan(e).countryCallingCode();
	throw Error(`Unknown country: ${e}`);
}
function ar(e, t) {
	return t.countries.hasOwnProperty(e);
}
function or(e) {
	var t = e.version;
	typeof t == "number" ? (this.v1 = t === 1, this.v2 = t === 2, this.v3 = t === 3, this.v4 = t === 4) : t ? zn(t, Jn) === -1 ? this.v2 = !0 : zn(t, Yn) === -1 ? this.v3 = !0 : this.v4 = !0 : this.v1 = !0;
}
// node_modules/libphonenumber-js/es6/helpers/mergeArrays.js
function sr(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = cr(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function cr(e, t) {
	if (e) {
		if (typeof e == "string") return lr(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lr(e, t) : void 0;
	}
}
function lr(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ur(e, t) {
	for (var n = e.slice(), r = sr(t), i; !(i = r()).done;) {
		var a = i.value;
		e.indexOf(a) < 0 && n.push(a);
	}
	return n.sort(function(e, t) {
		return e - t;
	});
}
// node_modules/libphonenumber-js/es6/helpers/checkNumberLength.js
function dr(e, t, n) {
	return fr(e, void 0, t, n);
}
function fr(e, t, n, r) {
	n && (r = new O(r.metadata), r.selectNumberingPlan(n));
	var i = r.type(t), a = i && i.possibleLengths() || r.possibleLengths();
	if (!a) return "IS_POSSIBLE";
	if (t === "FIXED_LINE_OR_MOBILE") {
		/* istanbul ignore next */
		if (!r.type("FIXED_LINE")) return fr(e, "MOBILE", n, r);
		var o = r.type("MOBILE");
		o && (a = ur(a, o.possibleLengths()));
	} else if (t && !i) return "INVALID_LENGTH";
	var s = e.length, c = a[0];
	return c === s ? "IS_POSSIBLE" : c > s ? "TOO_SHORT" : a[a.length - 1] < s ? "TOO_LONG" : a.indexOf(s, 1) >= 0 ? "IS_POSSIBLE" : "INVALID_LENGTH";
}
// node_modules/libphonenumber-js/es6/isPossible.js
function pr(e, t, n) {
	/* istanbul ignore if */
	t === void 0 && (t = {});
	var r = new O(n);
	if (t.v2) {
		if (!e.countryCallingCode) throw Error("Invalid phone number object passed");
		r.selectNumberingPlan(e.country || e.countryCallingCode);
	} else {
		if (!e.phone) return !1;
		if (e.country) {
			if (!r.hasCountry(e.country)) throw Error(`Unknown country: ${e.country}`);
			r.selectNumberingPlan(e.country);
		} else {
			if (!e.countryCallingCode) throw Error("Invalid phone number object passed");
			r.selectNumberingPlan(e.countryCallingCode);
		}
	}
	if (r.possibleLengths()) return mr(e.phone || e.nationalNumber, r);
	if (e.countryCallingCode && r.isNonGeographicCallingCode(e.countryCallingCode)) return !0;
	throw Error("Missing \"possibleLengths\" in metadata. Perhaps the metadata has been generated before v1.0.18.");
}
function mr(e, t) {
	return dr(e, void 0, t) === "IS_POSSIBLE";
}
// node_modules/libphonenumber-js/es6/helpers/matchesEntirely.js
function k(e, t) {
	return e ||= "", RegExp("^(?:" + t + ")$").test(e);
}
// node_modules/libphonenumber-js/es6/helpers/getNumberType.js
function hr(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = gr(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function gr(e, t) {
	if (e) {
		if (typeof e == "string") return _r(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _r(e, t) : void 0;
	}
}
function _r(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
var vr = [
	"MOBILE",
	"PREMIUM_RATE",
	"TOLL_FREE",
	"SHARED_COST",
	"VOIP",
	"PERSONAL_NUMBER",
	"PAGER",
	"UAN",
	"VOICEMAIL"
];
function yr(e, t, n) {
	if (t ||= {}, e.country || e.countryCallingCode) {
		var r = new O(n);
		r.selectNumberingPlan(e.country || e.countryCallingCode);
		var i = t.v2 ? e.nationalNumber : e.phone;
		if (k(i, r.nationalNumberPattern())) {
			if (br(i, "FIXED_LINE", r)) return r.type("MOBILE") && r.type("MOBILE").pattern() === "" || !r.type("MOBILE") || br(i, "MOBILE", r) ? "FIXED_LINE_OR_MOBILE" : "FIXED_LINE";
			for (var a = hr(vr), o; !(o = a()).done;) {
				var s = o.value;
				if (br(i, s, r)) return s;
			}
		}
	}
}
function br(e, t, n) {
	var r = n.type(t);
	return !r || !r.pattern() || r.possibleLengths() && r.possibleLengths().indexOf(e.length) < 0 ? !1 : k(e, r.pattern());
}
// node_modules/libphonenumber-js/es6/isValid.js
function xr(e, t, n) {
	t ||= {};
	var r = new O(n);
	return r.selectNumberingPlan(e.country || e.countryCallingCode), r.hasTypes() ? yr(e, t, r.metadata) !== void 0 : k(t.v2 ? e.nationalNumber : e.phone, r.nationalNumberPattern());
}
// node_modules/libphonenumber-js/es6/helpers/isCountryCode.js
var Sr = /^[A-Z]{2}$/;
function Cr(e) {
	return Sr.test(e);
}
function wr(e, t) {
	var n, r, i = new O(t);
	return Cr(e) ? (n = e, i.selectNumberingPlan(n), r = i.countryCallingCode()) : r = e, {
		country: n,
		callingCode: r
	};
}
// node_modules/libphonenumber-js/es6/helpers/getPossibleCountriesForNumber.js
function Tr(e, t, n) {
	var r = new O(n).getCountryCodesForCallingCode(e);
	return r ? r.filter(function(e) {
		return Er(t, e, n);
	}) : [];
}
function Er(e, t, n) {
	var r = new O(n);
	return r.selectNumberingPlan(t), r.numberingPlan.possibleLengths().indexOf(e.length) >= 0;
}
// node_modules/libphonenumber-js/es6/constants.js
var A = "0-9０-９٠-٩۰-۹", j = "-‐-―−ー－／/．. \xA0­​⁠　()（）［］\\[\\]~⁓∼～", Dr = "+＋", Or = RegExp("([" + A + "])");
function kr(e, t, n, r) {
	if (t) {
		var i = new O(r);
		i.selectNumberingPlan(t || n);
		var a = new RegExp(i.IDDPrefix());
		if (e.search(a) === 0) {
			e = e.slice(e.match(a)[0].length);
			var o = e.match(Or);
			if (!(o && o[1] != null && o[1].length > 0 && o[1] === "0")) return e;
		}
	}
}
// node_modules/libphonenumber-js/es6/helpers/extractNationalNumberFromPossiblyIncompleteNumber.js
function Ar(e, t) {
	if (e && t.numberingPlan.nationalPrefixForParsing()) {
		var n = RegExp("^(?:" + t.numberingPlan.nationalPrefixForParsing() + ")"), r = n.exec(e);
		if (r) {
			var i, a, o = r.length - 1, s = o > 0 && r[o];
			if (t.nationalPrefixTransformRule() && s) i = e.replace(n, t.nationalPrefixTransformRule()), o > 1 && (a = r[1]);
			else {
				var c = r[0];
				i = e.slice(c.length), s && (a = r[1]);
			}
			var l;
			if (s) {
				var u = e.indexOf(r[1]);
				e.slice(0, u) === t.numberingPlan.nationalPrefix() && (l = t.numberingPlan.nationalPrefix());
			} else l = r[0];
			return {
				nationalNumber: i,
				nationalPrefix: l,
				carrierCode: a
			};
		}
	}
	return { nationalNumber: e };
}
// node_modules/libphonenumber-js/es6/helpers/getCountryByNationalNumber.js
function jr(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = Mr(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Mr(e, t) {
	if (e) {
		if (typeof e == "string") return Nr(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Nr(e, t) : void 0;
	}
}
function Nr(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Pr(e, t, n) {
	for (var r = new O(n), i = jr(t), a; !(a = i()).done;) {
		var o = a.value;
		if (r.selectNumberingPlan(o), r.leadingDigits()) {
			if (e && e.search(r.leadingDigits()) === 0) return o;
		} else if (yr({
			phone: e,
			country: o
		}, void 0, r.metadata)) return o;
	}
}
function Fr(e, t) {
	var n = t.nationalNumber, r = t.metadata, i = r.getCountryCodesForCallingCode(e);
	if (i) return i.length === 1 ? i[0] : Pr(n, i, r.metadata);
}
// node_modules/libphonenumber-js/es6/helpers/extractNationalNumber.js
function Ir(e, t, n) {
	var r = Ar(e, n), i = r.carrierCode, a = r.nationalNumber;
	return a !== e && (!Lr(e, a, n) || n.numberingPlan.possibleLengths() && (t ||= Fr(n.numberingPlan.callingCode(), {
		nationalNumber: a,
		metadata: n
	}), !Rr(a, t, n))) ? { nationalNumber: e } : {
		nationalNumber: a,
		carrierCode: i
	};
}
function Lr(e, t, n) {
	return !(k(e, n.nationalNumberPattern()) && !k(t, n.nationalNumberPattern()));
}
function Rr(e, t, n) {
	switch (dr(e, t, n)) {
		case "TOO_SHORT":
		case "INVALID_LENGTH": return !1;
		default: return !0;
	}
}
// node_modules/libphonenumber-js/es6/helpers/extractCountryCallingCodeFromInternationalNumberWithoutPlusSign.js
function zr(e, t, n, r, i) {
	if (!(t || n || r)) return { number: e };
	var a = t || n ? ir(t || n, i) : r;
	if (e.indexOf(a) === 0) {
		var o = new O(i);
		o.selectNumberingPlan(t || n || r);
		var s = e.slice(a.length), c = Ir(s, void 0, o).nationalNumber, l = Ir(e, void 0, o).nationalNumber;
		if (!k(l, o.nationalNumberPattern()) && k(c, o.nationalNumberPattern()) || dr(l, void 0, o) === "TOO_LONG") return {
			countryCallingCode: a,
			number: s
		};
	}
	return { number: e };
}
// node_modules/libphonenumber-js/es6/helpers/extractCountryCallingCode.js
function Br(e, t, n, r, i) {
	if (!e) return {};
	var a;
	if (e[0] !== "+") {
		var o = kr(e, t || n, r, i);
		if (o && o !== e) a = !0, e = "+" + o;
		else {
			if (t || n || r) {
				var s = zr(e, t, n, r, i), c = s.countryCallingCode, l = s.number;
				if (c) return {
					countryCallingCodeSource: "FROM_NUMBER_WITHOUT_PLUS_SIGN",
					countryCallingCode: c,
					number: l
				};
			}
			return { number: e };
		}
	}
	if (e[1] === "0") return {};
	for (var u = new O(i), d = 2; d - 1 <= 3 && d <= e.length;) {
		var f = e.slice(1, d);
		if (u.hasCallingCode(f)) return u.selectNumberingPlan(f), {
			countryCallingCodeSource: a ? "FROM_NUMBER_WITH_IDD" : "FROM_NUMBER_WITH_PLUS_SIGN",
			countryCallingCode: f,
			number: e.slice(d)
		};
		d++;
	}
	return {};
}
// node_modules/libphonenumber-js/es6/helpers/applyInternationalSeparatorStyle.js
function Vr(e) {
	return e.replace(RegExp(`[${j}]+`, "g"), " ").trim();
}
// node_modules/libphonenumber-js/es6/helpers/formatNationalNumberUsingFormat.js
var Hr = /(\$\d)/;
function Ur(e, t, n) {
	var r = n.useInternationalFormat, i = n.withNationalPrefix;
	n.carrierCode, n.metadata;
	var a = e.replace(new RegExp(t.pattern()), r ? t.internationalFormat() : i && t.nationalPrefixFormattingRule() ? t.format().replace(Hr, t.nationalPrefixFormattingRule()) : t.format());
	return r ? Vr(a) : a;
}
// node_modules/libphonenumber-js/es6/helpers/getIddPrefix.js
var Wr = /^[\d]+(?:[~\u2053\u223C\uFF5E][\d]+)?$/;
function Gr(e, t, n) {
	var r = new O(n);
	if (r.selectNumberingPlan(e || t), r.defaultIDDPrefix()) return r.defaultIDDPrefix();
	if (Wr.test(r.IDDPrefix())) return r.IDDPrefix();
}
// node_modules/libphonenumber-js/es6/helpers/extension/createExtensionPattern.js
var Kr = ";ext=", M = function(e) {
	return `([${A}]{1,${e}})`;
};
function qr(e) {
	var t = "20", n = "15", r = "9", i = "6", a = "[ \xA0\\t,]*", o = "[:\\.．]?[ \xA0\\t,-]*", s = "#?", c = "(?:e?xt(?:ensi(?:ó?|ó))?n?|ｅ?ｘｔｎ?|доб|anexo)", l = "(?:[xｘ#＃~～]|int|ｉｎｔ)", u = "[- ]+", d = "[ \xA0\\t]*", f = "(?:,{2}|;)", p = Kr + M(t), m = a + c + o + M(t) + s, h = a + l + o + M(r) + s, ee = u + M(i) + "#", te = d + f + o + M(n) + s, ne = d + "(?:,)+" + o + M(r) + s;
	return p + "|" + m + "|" + h + "|" + ee + "|" + te + "|" + ne;
}
// node_modules/libphonenumber-js/es6/helpers/isViablePhoneNumber.js
var Jr = "[" + A + "]{2}", Yr = "[" + Dr + "]{0,1}(?:[" + j + "]*[" + A + "]){3,}[" + j + A + "]*", Xr = RegExp("^[" + Dr + "]{0,1}(?:[" + j + "]*[" + A + "]){1,2}$", "i"), Zr = Yr + "(?:" + qr() + ")?", Qr = RegExp("^" + Jr + "$|^" + Zr + "$", "i");
function $r(e) {
	return e.length >= 2 && Qr.test(e);
}
function ei(e) {
	return Xr.test(e);
}
// node_modules/libphonenumber-js/es6/helpers/RFC3966.js
function ti(e) {
	var t = e.number, n = e.ext;
	if (!t) return "";
	if (t[0] !== "+") throw Error("\"formatRFC3966()\" expects \"number\" to be in E.164 format.");
	return `tel:${t}${n ? ";ext=" + n : ""}`;
}
// node_modules/libphonenumber-js/es6/format.js
var ni = { formatExtension: function(e, t, n) {
	return `${e}${n.ext()}${t}`;
} };
function ri(e, t, n, r) {
	n = n ? ci({}, ni, n) : ni;
	var i = new O(r);
	if (e.country && e.country !== "001") {
		if (!i.hasCountry(e.country)) throw Error(`Unknown country: ${e.country}`);
		i.selectNumberingPlan(e.country);
	} else if (e.countryCallingCode) i.selectNumberingPlan(e.countryCallingCode);
	else return e.phone || "";
	var a = i.countryCallingCode(), o = n.v2 ? e.nationalNumber : e.phone, s;
	switch (t) {
		case "NATIONAL": return o ? (s = ii(o, e.carrierCode, "NATIONAL", i, n), oi(s, e.ext, i, n.formatExtension)) : "";
		case "INTERNATIONAL": return o ? (s = ii(o, null, "INTERNATIONAL", i, n), s = `+${a} ${s}`, oi(s, e.ext, i, n.formatExtension)) : `+${a}`;
		case "E.164": return `+${a}${o}`;
		case "RFC3966": return ti({
			number: `+${a}${o}`,
			ext: e.ext
		});
		case "IDD":
			if (!n.fromCountry) return;
			var c = si(o, e.carrierCode, a, n.fromCountry, i);
			return c ? oi(c, e.ext, i, n.formatExtension) : void 0;
		default: throw Error(`Unknown "format" argument passed to "formatNumber()": "${t}"`);
	}
}
function ii(e, t, n, r, i) {
	var a = ai(r.formats(), e);
	return a ? Ur(e, a, {
		useInternationalFormat: n === "INTERNATIONAL",
		withNationalPrefix: !(a.nationalPrefixIsOptionalWhenFormattingInNationalFormat() && i && i.nationalPrefix === !1),
		carrierCode: t,
		metadata: r
	}) : e;
}
function ai(e, t) {
	return li(e, function(e) {
		if (e.leadingDigitsPatterns().length > 0) {
			var n = e.leadingDigitsPatterns()[e.leadingDigitsPatterns().length - 1];
			if (t.search(n) !== 0) return !1;
		}
		return k(t, e.pattern());
	});
}
function oi(e, t, n, r) {
	return t ? r(e, t, n) : e;
}
function si(e, t, n, r, i) {
	if (ir(r, i.metadata) === n) {
		var a = ii(e, t, "NATIONAL", i);
		return n === "1" ? n + " " + a : a;
	}
	var o = Gr(r, void 0, i.metadata);
	if (o) return `${o} ${n} ${ii(e, null, "INTERNATIONAL", i)}`;
}
function ci() {
	for (var e = 1, t = [...arguments]; e < t.length;) {
		if (t[e]) for (var n in t[e]) t[0][n] = t[e][n];
		e++;
	}
	return t[0];
}
function li(e, t) {
	for (var n = 0; n < e.length;) {
		if (t(e[n])) return e[n];
		n++;
	}
}
// node_modules/libphonenumber-js/es6/PhoneNumber.js
function ui(e) {
	"@babel/helpers - typeof";
	return ui = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, ui(e);
}
function di(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function fi(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? di(Object(n), !0).forEach(function(t) {
			pi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : di(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function pi(e, t, n) {
	return (t = _i(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function mi(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function hi(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, _i(r.key), r);
	}
}
function gi(e, t, n) {
	return t && hi(e.prototype, t), n && hi(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _i(e) {
	var t = vi(e, "string");
	return ui(t) == "symbol" ? t : t + "";
}
function vi(e, t) {
	if (ui(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (ui(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var yi = /*#__PURE__*/ function() {
	function e(t, n, r) {
		if (mi(this, e), !t) throw TypeError("First argument is required");
		if (typeof t != "string") throw TypeError("First argument must be a string");
		if (t[0] === "+" && !n) throw TypeError("`metadata` argument not passed");
		if (E(n) && E(n.countries)) {
			r = n;
			var i = t;
			if (!bi.test(i)) throw Error("Invalid `number` argument passed: must consist of a \"+\" followed by digits");
			var a = Br(i, void 0, void 0, void 0, r), o = a.countryCallingCode;
			if (n = a.number, t = o, !n) throw Error("Invalid `number` argument passed: too short");
		}
		if (!n) throw TypeError("`nationalNumber` argument is required");
		if (typeof n != "string") throw TypeError("`nationalNumber` argument must be a string");
		nr(r);
		var s = wr(t, r), c = s.country, l = s.callingCode;
		this.country = c, this.countryCallingCode = l, this.nationalNumber = n, this.number = "+" + this.countryCallingCode + this.nationalNumber, this.getMetadata = function() {
			return r;
		};
	}
	return gi(e, [
		{
			key: "setExt",
			value: function(e) {
				this.ext = e;
			}
		},
		{
			key: "getPossibleCountries",
			value: function() {
				return this.country ? [this.country] : Tr(this.countryCallingCode, this.nationalNumber, this.getMetadata());
			}
		},
		{
			key: "isPossible",
			value: function() {
				return pr(this, { v2: !0 }, this.getMetadata());
			}
		},
		{
			key: "isValid",
			value: function() {
				return xr(this, { v2: !0 }, this.getMetadata());
			}
		},
		{
			key: "isNonGeographic",
			value: function() {
				return new O(this.getMetadata()).isNonGeographicCallingCode(this.countryCallingCode);
			}
		},
		{
			key: "isEqual",
			value: function(e) {
				return this.number === e.number && this.ext === e.ext;
			}
		},
		{
			key: "getType",
			value: function() {
				return yr(this, { v2: !0 }, this.getMetadata());
			}
		},
		{
			key: "format",
			value: function(e, t) {
				return ri(this, e, t ? fi(fi({}, t), {}, { v2: !0 }) : { v2: !0 }, this.getMetadata());
			}
		},
		{
			key: "formatNational",
			value: function(e) {
				return this.format("NATIONAL", e);
			}
		},
		{
			key: "formatInternational",
			value: function(e) {
				return this.format("INTERNATIONAL", e);
			}
		},
		{
			key: "getURI",
			value: function(e) {
				return this.format("RFC3966", e);
			}
		}
	]);
}(), bi = /^\+\d+$/;
// node_modules/libphonenumber-js/es6/ParseError.js
function N(e) {
	"@babel/helpers - typeof";
	return N = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, N(e);
}
function xi(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, Ci(r.key), r);
	}
}
function Si(e, t, n) {
	return t && xi(e.prototype, t), n && xi(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Ci(e) {
	var t = wi(e, "string");
	return N(t) == "symbol" ? t : t + "";
}
function wi(e, t) {
	if (N(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (N(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Ti(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Ei(e, t, n) {
	return t = Fi(t), Di(e, Mi() ? Reflect.construct(t, n || [], Fi(e).constructor) : t.apply(e, n));
}
function Di(e, t) {
	if (t && (N(t) == "object" || typeof t == "function")) return t;
	if (t !== void 0) throw TypeError("Derived constructors may only return object or undefined");
	return Oi(e);
}
function Oi(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function ki(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Pi(e, t);
}
function Ai(e) {
	var t = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
	return Ai = function(e) {
		if (e === null || !Ni(e)) return e;
		if (typeof e != "function") throw TypeError("Super expression must either be null or a function");
		if (t !== void 0) {
			if (t.has(e)) return t.get(e);
			t.set(e, n);
		}
		function n() {
			return ji(e, arguments, Fi(this).constructor);
		}
		return n.prototype = Object.create(e.prototype, { constructor: {
			value: n,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), Pi(n, e);
	}, Ai(e);
}
function ji(e, t, n) {
	if (Mi()) return Reflect.construct.apply(null, arguments);
	var r = [null];
	r.push.apply(r, t);
	var i = new (e.bind.apply(e, r))();
	return n && Pi(i, n.prototype), i;
}
function Mi() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return (Mi = function() {
		return !!e;
	})();
}
function Ni(e) {
	try {
		return Function.toString.call(e).indexOf("[native code]") !== -1;
	} catch {
		return typeof e == "function";
	}
}
function Pi(e, t) {
	return Pi = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, Pi(e, t);
}
function Fi(e) {
	return Fi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, Fi(e);
}
var P = /*#__PURE__*/ function(e) {
	function t(e) {
		var n;
		return Ti(this, t), n = Ei(this, t, [e]), Object.setPrototypeOf(n, t.prototype), n.name = n.constructor.name, n;
	}
	return ki(t, e), Si(t);
}(/*#__PURE__*/ Ai(Error)), Ii = RegExp("(?:" + qr() + ")$", "i");
function Li(e) {
	var t = e.search(Ii);
	if (t < 0) return {};
	for (var n = e.slice(0, t), r = e.match(Ii), i = 1; i < r.length;) {
		if (r[i]) return {
			number: n,
			ext: r[i]
		};
		i++;
	}
}
// node_modules/libphonenumber-js/es6/helpers/parseDigits.js
function Ri(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = zi(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function zi(e, t) {
	if (e) {
		if (typeof e == "string") return Bi(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Bi(e, t) : void 0;
	}
}
function Bi(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
var Vi = {
	0: "0",
	1: "1",
	2: "2",
	3: "3",
	4: "4",
	5: "5",
	6: "6",
	7: "7",
	8: "8",
	9: "9",
	"０": "0",
	"１": "1",
	"２": "2",
	"３": "3",
	"４": "4",
	"５": "5",
	"６": "6",
	"７": "7",
	"８": "8",
	"９": "9",
	"٠": "0",
	"١": "1",
	"٢": "2",
	"٣": "3",
	"٤": "4",
	"٥": "5",
	"٦": "6",
	"٧": "7",
	"٨": "8",
	"٩": "9",
	"۰": "0",
	"۱": "1",
	"۲": "2",
	"۳": "3",
	"۴": "4",
	"۵": "5",
	"۶": "6",
	"۷": "7",
	"۸": "8",
	"۹": "9"
};
function Hi(e) {
	return Vi[e];
}
function Ui(e) {
	for (var t = "", n = Ri(e.split("")), r; !(r = n()).done;) {
		var i = Hi(r.value);
		i && (t += i);
	}
	return t;
}
// node_modules/libphonenumber-js/es6/parseIncompletePhoneNumber.js
function Wi(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = Gi(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Gi(e, t) {
	if (e) {
		if (typeof e == "string") return Ki(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ki(e, t) : void 0;
	}
}
function Ki(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function qi(e) {
	for (var t = "", n = Wi(e.split("")), r; !(r = n()).done;) {
		var i = r.value;
		t += Ji(i, t) || "";
	}
	return t;
}
function Ji(e, t, n) {
	if (e === "+") {
		if (t) {
			typeof n == "function" && n("end");
			return;
		}
		return "+";
	}
	return Hi(e);
}
var Yi = "([" + A + "]|[\\-\\.\\(\\)]?)", Xi = "^\\+" + Yi + "*[" + A + "]" + Yi + "*$", Zi = new RegExp(Xi, "g"), Qi = A, $i = "[" + Qi + "]+((\\-)*[" + Qi + "])*", ea = "[a-zA-Z]+((\\-)*[" + Qi + "])*", ta = "^(" + $i + "\\.)*" + ea + "\\.?$", na = new RegExp(ta, "g"), ra = "tel:", ia = ";phone-context=", aa = ";isub=";
function oa(e) {
	var t = e.indexOf(ia);
	if (t < 0) return null;
	var n = t + ia.length;
	if (n >= e.length) return "";
	var r = e.indexOf(";", n);
	return r >= 0 ? e.substring(n, r) : e.substring(n);
}
function sa(e) {
	return e === null ? !0 : e.length === 0 ? !1 : Zi.test(e) || na.test(e);
}
// node_modules/libphonenumber-js/es6/helpers/extractFormattedPhoneNumberFromPossibleRfc3966NumberUri.js
function ca(e, t) {
	var n = t.extractFormattedPhoneNumber, r = oa(e);
	if (!sa(r)) throw new P("NOT_A_NUMBER");
	var i;
	if (r === null) i = n(e) || "";
	else {
		i = "", r.charAt(0) === "+" && (i += r);
		var a = e.indexOf(ra), o = a >= 0 ? a + ra.length : 0, s = e.indexOf(ia);
		i += e.substring(o, s);
	}
	var c = i.indexOf(aa);
	if (c > 0 && (i = i.substring(0, c)), i !== "") return i;
}
// node_modules/libphonenumber-js/es6/parse.js
var la = 250, ua = RegExp("[" + Dr + A + "]"), da = RegExp("[^" + A + "#]+$");
function fa(e, t, n) {
	t ||= {};
	var r = new O(n);
	if (t.defaultCountry && !r.hasCountry(t.defaultCountry)) throw t.v2 ? new P("INVALID_COUNTRY") : Error(`Unknown country: ${t.defaultCountry}`);
	var i = ma(e, t.v2, t.extract), a = i.number, o = i.ext, s = i.error;
	if (!a) {
		if (t.v2) throw s === "TOO_SHORT" ? new P("TOO_SHORT") : new P("NOT_A_NUMBER");
		return {};
	}
	var c = ga(a, t.defaultCountry, t.defaultCallingCode, r), l = c.country, u = c.nationalNumber, d = c.countryCallingCode, f = c.countryCallingCodeSource, p = c.carrierCode;
	if (!r.hasSelectedNumberingPlan()) {
		if (t.v2) throw new P("INVALID_COUNTRY");
		return {};
	}
	if (!u || u.length < 2) {
		/* istanbul ignore if */
		if (t.v2) throw new P("TOO_SHORT");
		return {};
	}
	if (u.length > 17) {
		if (t.v2) throw new P("TOO_LONG");
		return {};
	}
	if (t.v2) {
		var m = new yi(d, u, r.metadata);
		return l && (m.country = l), p && (m.carrierCode = p), o && (m.ext = o), m.__countryCallingCodeSource = f, m;
	}
	var h = (t.extended ? r.hasSelectedNumberingPlan() : l) ? k(u, r.nationalNumberPattern()) : !1;
	return t.extended ? {
		country: l,
		countryCallingCode: d,
		carrierCode: p,
		valid: h,
		possible: h ? !0 : !!(t.extended === !0 && r.possibleLengths() && mr(u, r)),
		phone: u,
		ext: o
	} : h ? ha(l, u, o) : {};
}
function pa(e, t, n) {
	if (e) {
		if (e.length > la) {
			if (n) throw new P("TOO_LONG");
		} else {
			if (t === !1) return e;
			var r = e.search(ua);
			if (!(r < 0)) return e.slice(r).replace(da, "");
		}
	}
}
function ma(e, t, n) {
	var r = ca(e, { extractFormattedPhoneNumber: function(e) {
		return pa(e, n, t);
	} });
	if (!r) return {};
	if (!$r(r)) return ei(r) ? { error: "TOO_SHORT" } : {};
	var i = Li(r);
	return i.ext ? i : { number: r };
}
function ha(e, t, n) {
	var r = {
		country: e,
		phone: t
	};
	return n && (r.ext = n), r;
}
function ga(e, t, n, r) {
	var i = Br(qi(e), void 0, t, n, r.metadata), a = i.countryCallingCodeSource, o = i.countryCallingCode, s = i.number, c;
	if (o) r.selectNumberingPlan(o);
	else if (s && (t || n)) t ? (c = t, r.selectNumberingPlan(t), o = r.numberingPlan.callingCode()) : (r.selectNumberingPlan(n), o = n);
	else return {};
	if (!s) return {
		countryCallingCodeSource: a,
		countryCallingCode: o
	};
	var l = Ir(qi(s), void 0, r), u = l.nationalNumber, d = l.carrierCode, f = Fr(o, {
		nationalNumber: u,
		metadata: r
	});
	return f && (c = f, f === "001" || r.selectNumberingPlan(c)), {
		country: c,
		countryCallingCode: o,
		countryCallingCodeSource: a,
		nationalNumber: u,
		carrierCode: d
	};
}
// node_modules/libphonenumber-js/es6/parsePhoneNumberWithError_.js
function F(e) {
	"@babel/helpers - typeof";
	return F = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, F(e);
}
function _a(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function va(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? _a(Object(n), !0).forEach(function(t) {
			ya(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _a(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ya(e, t, n) {
	return (t = ba(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ba(e) {
	var t = xa(e, "string");
	return F(t) == "symbol" ? t : t + "";
}
function xa(e, t) {
	if (F(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (F(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Sa(e, t, n) {
	return fa(e, va(va({}, t), {}, { v2: !0 }), n);
}
// node_modules/libphonenumber-js/es6/normalizeArguments.js
function I(e) {
	"@babel/helpers - typeof";
	return I = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, I(e);
}
function Ca(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function wa(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ca(Object(n), !0).forEach(function(t) {
			Ta(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ca(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ta(e, t, n) {
	return (t = Ea(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ea(e) {
	var t = Da(e, "string");
	return I(t) == "symbol" ? t : t + "";
}
function Da(e, t) {
	if (I(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (I(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Oa(e, t) {
	return Na(e) || Ma(e, t) || Aa(e, t) || ka();
}
function ka() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Aa(e, t) {
	if (e) {
		if (typeof e == "string") return ja(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ja(e, t) : void 0;
	}
}
function ja(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Ma(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Na(e) {
	if (Array.isArray(e)) return e;
}
function Pa(e) {
	var t = Oa(Array.prototype.slice.call(e), 4), n = t[0], r = t[1], i = t[2], a = t[3], o, s, c;
	if (typeof n == "string") o = n;
	else throw TypeError("A text for parsing must be a string.");
	if (!r || typeof r == "string") a ? (s = i, c = a) : (s = void 0, c = i), r && (s = wa({ defaultCountry: r }, s));
	else if (E(r)) i ? (s = r, c = i) : c = r;
	else throw Error(`Invalid second argument: ${r}`);
	return {
		text: o,
		options: s,
		metadata: c
	};
}
// node_modules/libphonenumber-js/es6/parsePhoneNumber_.js
function L(e) {
	"@babel/helpers - typeof";
	return L = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, L(e);
}
function Fa(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ia(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Fa(Object(n), !0).forEach(function(t) {
			La(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fa(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function La(e, t, n) {
	return (t = Ra(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ra(e) {
	var t = za(e, "string");
	return L(t) == "symbol" ? t : t + "";
}
function za(e, t) {
	if (L(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (L(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Ba(e, t, n) {
	t && t.defaultCountry && !ar(t.defaultCountry, n) && (t = Ia(Ia({}, t), {}, { defaultCountry: void 0 }));
	try {
		return Sa(e, t, n);
	} catch (e) {
		/* istanbul ignore else */
		if (!(e instanceof P)) throw e;
	}
}
// node_modules/libphonenumber-js/es6/parsePhoneNumber.js
function Va() {
	var e = Pa(arguments);
	return Ba(e.text, e.options, e.metadata);
}
// node_modules/libphonenumber-js/es6/isPossiblePhoneNumber.js
function R(e) {
	"@babel/helpers - typeof";
	return R = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, R(e);
}
function Ha(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ua(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ha(Object(n), !0).forEach(function(t) {
			Wa(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ha(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Wa(e, t, n) {
	return (t = Ga(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ga(e) {
	var t = Ka(e, "string");
	return R(t) == "symbol" ? t : t + "";
}
function Ka(e, t) {
	if (R(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (R(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function qa() {
	var e = Pa(arguments), t = e.text, n = e.options, r = e.metadata;
	n = Ua(Ua({}, n), {}, { extract: !1 });
	var i = Ba(t, n, r);
	return i && i.isPossible() || !1;
}
// node_modules/libphonenumber-js/es6/AsYouTypeState.js
function z(e) {
	"@babel/helpers - typeof";
	return z = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, z(e);
}
function Ja(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Ya(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, Za(r.key), r);
	}
}
function Xa(e, t, n) {
	return t && Ya(e.prototype, t), n && Ya(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Za(e) {
	var t = Qa(e, "string");
	return z(t) == "symbol" ? t : t + "";
}
function Qa(e, t) {
	if (z(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (z(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var $a = /*#__PURE__*/ function() {
	function e(t) {
		var n = t.onCountryChange, r = t.onCallingCodeChange;
		Ja(this, e), this.onCountryChange = n, this.onCallingCodeChange = r;
	}
	return Xa(e, [
		{
			key: "reset",
			value: function(e) {
				var t = e.country, n = e.callingCode;
				this.international = !1, this.missingPlus = !1, this.IDDPrefix = void 0, this.callingCode = void 0, this.digits = "", this.resetNationalSignificantNumber(), this.initCountryAndCallingCode(t, n);
			}
		},
		{
			key: "resetNationalSignificantNumber",
			value: function() {
				this.nationalSignificantNumber = this.getNationalDigits(), this.nationalSignificantNumberIsModified = !1, this.nationalPrefix = void 0, this.carrierCode = void 0, this.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix = void 0;
			}
		},
		{
			key: "update",
			value: function(e) {
				for (var t = 0, n = Object.keys(e); t < n.length; t++) {
					var r = n[t];
					this[r] = e[r];
				}
			}
		},
		{
			key: "initCountryAndCallingCode",
			value: function(e, t) {
				this.setCountry(e), this.setCallingCode(t);
			}
		},
		{
			key: "setCountry",
			value: function(e) {
				this.country = e, this.onCountryChange(e);
			}
		},
		{
			key: "setCallingCode",
			value: function(e) {
				this.callingCode = e, this.onCallingCodeChange(e, this.country);
			}
		},
		{
			key: "startInternationalNumber",
			value: function(e, t) {
				this.international = !0, this.initCountryAndCallingCode(e, t);
			}
		},
		{
			key: "appendDigits",
			value: function(e) {
				this.digits += e;
			}
		},
		{
			key: "appendNationalSignificantNumberDigits",
			value: function(e) {
				this.nationalSignificantNumber += e;
			}
		},
		{
			key: "getNationalDigits",
			value: function() {
				return this.international ? this.digits.slice((this.IDDPrefix ? this.IDDPrefix.length : 0) + (this.callingCode ? this.callingCode.length : 0)) : this.digits;
			}
		},
		{
			key: "getDigitsWithoutInternationalPrefix",
			value: function() {
				return this.international && this.IDDPrefix ? this.digits.slice(this.IDDPrefix.length) : this.digits;
			}
		}
	]);
}();
// node_modules/libphonenumber-js/es6/AsYouTypeFormatter.util.js
function eo(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = to(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function to(e, t) {
	if (e) {
		if (typeof e == "string") return no(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
	}
}
function no(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
var ro = /* @__PURE__ */ RegExp("x");
function io(e, t) {
	if (t < 1) return "";
	for (var n = ""; t > 1;) t & 1 && (n += e), t >>= 1, e += e;
	return n + e;
}
function ao(e, t) {
	return e[t] === ")" && t++, oo(e.slice(0, t));
}
function oo(e) {
	for (var t = [], n = 0; n < e.length;) e[n] === "(" ? t.push(n) : e[n] === ")" && t.pop(), n++;
	var r = 0, i = "";
	t.push(e.length);
	for (var a = 0, o = t; a < o.length; a++) {
		var s = o[a];
		i += e.slice(r, s), r = s + 1;
	}
	return i;
}
function so(e, t, n) {
	for (var r = eo(n.split("")), i; !(i = r()).done;) {
		var a = i.value;
		if (e.slice(t + 1).search(ro) < 0) return;
		t = e.search(ro), e = e.replace(ro, a);
	}
	return [e, t];
}
// node_modules/libphonenumber-js/es6/AsYouTypeFormatter.complete.js
function co(e, t, n) {
	var r = n.metadata, i = n.shouldTryNationalPrefixFormattingRule, a = n.getSeparatorAfterNationalPrefix;
	if (RegExp(`^(?:${t.pattern()})\$`).test(e.nationalSignificantNumber)) return uo(e, t, {
		metadata: r,
		shouldTryNationalPrefixFormattingRule: i,
		getSeparatorAfterNationalPrefix: a
	});
}
function lo(e, t) {
	return dr(e, void 0, t) === "IS_POSSIBLE";
}
function uo(e, t, n) {
	var r = n.metadata, i = n.shouldTryNationalPrefixFormattingRule, a = n.getSeparatorAfterNationalPrefix;
	if (e.nationalSignificantNumber, e.international, e.nationalPrefix, e.carrierCode, i(t)) {
		var o = fo(e, t, {
			useNationalPrefixFormattingRule: !0,
			getSeparatorAfterNationalPrefix: a,
			metadata: r
		});
		if (o) return o;
	}
	return fo(e, t, {
		useNationalPrefixFormattingRule: !1,
		getSeparatorAfterNationalPrefix: a,
		metadata: r
	});
}
function fo(e, t, n) {
	var r = n.metadata, i = n.useNationalPrefixFormattingRule, a = n.getSeparatorAfterNationalPrefix, o = Ur(e.nationalSignificantNumber, t, {
		carrierCode: e.carrierCode,
		useInternationalFormat: e.international,
		withNationalPrefix: i,
		metadata: r
	});
	if (i || (e.nationalPrefix ? o = e.nationalPrefix + a(t) + o : e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix && (o = e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix + " " + o)), po(o, e)) return o;
}
function po(e, t) {
	return Ui(e) === t.getNationalDigits();
}
// node_modules/libphonenumber-js/es6/AsYouTypeFormatter.PatternParser.js
function B(e) {
	"@babel/helpers - typeof";
	return B = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, B(e);
}
function mo(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function ho(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, _o(r.key), r);
	}
}
function go(e, t, n) {
	return t && ho(e.prototype, t), n && ho(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _o(e) {
	var t = vo(e, "string");
	return B(t) == "symbol" ? t : t + "";
}
function vo(e, t) {
	if (B(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (B(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var yo = /*#__PURE__*/ function() {
	function e() {
		mo(this, e);
	}
	return go(e, [
		{
			key: "parse",
			value: function(e) {
				if (this.context = [{
					or: !0,
					instructions: []
				}], this.parsePattern(e), this.context.length !== 1) throw Error("Non-finalized contexts left when pattern parse ended");
				var t = this.context[0], n = t.branches, r = t.instructions;
				if (n) return {
					op: "|",
					args: n.concat([Co(r)])
				};
				/* istanbul ignore if */
				if (r.length === 0) throw Error("Pattern is required");
				return r.length === 1 ? r[0] : r;
			}
		},
		{
			key: "startContext",
			value: function(e) {
				this.context.push(e);
			}
		},
		{
			key: "endContext",
			value: function() {
				this.context.pop();
			}
		},
		{
			key: "getContext",
			value: function() {
				return this.context[this.context.length - 1];
			}
		},
		{
			key: "parsePattern",
			value: function(e) {
				if (!e) throw Error("Pattern is required");
				var t = e.match(So);
				if (t) {
					var n = t[1], r = e.slice(0, t.index), i = e.slice(t.index + n.length);
					switch (n) {
						case "(?:":
							r && this.parsePattern(r), this.startContext({
								or: !0,
								instructions: [],
								branches: []
							});
							break;
						case ")":
							if (!this.getContext().or) throw Error("\")\" operator must be preceded by \"(?:\" operator");
							if (r && this.parsePattern(r), this.getContext().instructions.length === 0) throw Error("No instructions found after \"|\" operator in an \"or\" group");
							var a = this.getContext().branches;
							a.push(Co(this.getContext().instructions)), this.endContext(), this.getContext().instructions.push({
								op: "|",
								args: a
							});
							break;
						case "|":
							if (!this.getContext().or) throw Error("\"|\" operator can only be used inside \"or\" groups");
							if (r && this.parsePattern(r), !this.getContext().branches) {
								/* istanbul ignore else */
								if (this.context.length === 1) this.getContext().branches = [];
								else throw Error("\"branches\" not found in an \"or\" group context");
							}
							this.getContext().branches.push(Co(this.getContext().instructions)), this.getContext().instructions = [];
							break;
						case "[":
							r && this.parsePattern(r), this.startContext({ oneOfSet: !0 });
							break;
						case "]":
							if (!this.getContext().oneOfSet) throw Error("\"]\" operator must be preceded by \"[\" operator");
							this.endContext(), this.getContext().instructions.push({
								op: "[]",
								args: bo(r)
							});
							break;
						/* istanbul ignore next */
						default: throw Error(`Unknown operator: ${n}`);
					}
					i && this.parsePattern(i);
				} else {
					if (xo.test(e)) throw Error(`Illegal characters found in a pattern: ${e}`);
					this.getContext().instructions = this.getContext().instructions.concat(e.split(""));
				}
			}
		}
	]);
}();
function bo(e) {
	for (var t = [], n = 0; n < e.length;) {
		if (e[n] === "-") {
			if (n === 0 || n === e.length - 1) throw Error(`Couldn't parse a one-of set pattern: ${e}`);
			for (var r = e[n - 1].charCodeAt(0) + 1, i = e[n + 1].charCodeAt(0) - 1, a = r; a <= i;) t.push(String.fromCharCode(a)), a++;
		} else t.push(e[n]);
		n++;
	}
	return t;
}
var xo = /[\(\)\[\]\?\:\|]/, So = /* @__PURE__ */ RegExp("(\\||\\(\\?\\:|\\)|\\[|\\])");
function Co(e) {
	return e.length === 1 ? e[0] : e;
}
// node_modules/libphonenumber-js/es6/AsYouTypeFormatter.PatternMatcher.js
function wo(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = To(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function To(e, t) {
	if (e) {
		if (typeof e == "string") return Eo(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Eo(e, t) : void 0;
	}
}
function Eo(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Do(e) {
	"@babel/helpers - typeof";
	return Do = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Do(e);
}
function Oo(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function ko(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, jo(r.key), r);
	}
}
function Ao(e, t, n) {
	return t && ko(e.prototype, t), n && ko(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function jo(e) {
	var t = Mo(e, "string");
	return Do(t) == "symbol" ? t : t + "";
}
function Mo(e, t) {
	if (Do(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (Do(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var No = /*#__PURE__*/ function() {
	function e(t) {
		Oo(this, e), this.matchTree = new yo().parse(t);
	}
	return Ao(e, [{
		key: "match",
		value: function(e) {
			var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).allowOverflow;
			if (!e) throw Error("String is required");
			var n = Po(e.split(""), this.matchTree, !0);
			if (n && n.match && delete n.matchedChars, !(n && n.overflow && !t)) return n;
		}
	}]);
}();
function Po(e, t, n) {
	if (typeof t == "string") {
		var r = e.join("");
		return t.indexOf(r) === 0 ? 
		/* istanbul ignore else */
		e.length === t.length ? {
			match: !0,
			matchedChars: e
		} : { partialMatch: !0 } : r.indexOf(t) === 0 ? n && e.length > t.length ? { overflow: !0 } : {
			match: !0,
			matchedChars: e.slice(0, t.length)
		} : void 0;
	}
	if (Array.isArray(t)) {
		for (var i = e.slice(), a = 0; a < t.length;) {
			var o = t[a], s = Po(i, o, n && a === t.length - 1);
			if (!s) return;
			if (s.overflow) return s;
			if (s.match) {
				if (i = i.slice(s.matchedChars.length), i.length === 0) return a === t.length - 1 ? {
					match: !0,
					matchedChars: e
				} : { partialMatch: !0 };
			} else if (s.partialMatch) return { partialMatch: !0 };
			else throw Error(`Unsupported match result:
${JSON.stringify(s, null, 2)}`);
			a++;
		}
		return n ? { overflow: !0 } : {
			match: !0,
			matchedChars: e.slice(0, e.length - i.length)
		};
	}
	switch (t.op) {
		case "|":
			for (var c, l = wo(t.args), u; !(u = l()).done;) {
				var d = Po(e, u.value, n);
				if (d) {
					if (d.overflow) return d;
					if (d.match) return {
						match: !0,
						matchedChars: d.matchedChars
					};
					if (d.partialMatch) c = !0;
					else throw Error(`Unsupported match result:
${JSON.stringify(d, null, 2)}`);
				}
			}
			return c ? { partialMatch: !0 } : void 0;
		case "[]":
			for (var f = wo(t.args), p; !(p = f()).done;) {
				var m = p.value;
				if (e[0] === m) return e.length === 1 ? {
					match: !0,
					matchedChars: e
				} : n ? { overflow: !0 } : {
					match: !0,
					matchedChars: [m]
				};
			}
			return;
		/* istanbul ignore next */
		default: throw Error(`Unsupported instruction tree: ${t}`);
	}
}
// node_modules/libphonenumber-js/es6/AsYouTypeFormatter.js
function Fo(e) {
	"@babel/helpers - typeof";
	return Fo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Fo(e);
}
function Io(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = Lo(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Lo(e, t) {
	if (e) {
		if (typeof e == "string") return Ro(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ro(e, t) : void 0;
	}
}
function Ro(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function zo(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Bo(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, Ho(r.key), r);
	}
}
function Vo(e, t, n) {
	return t && Bo(e.prototype, t), n && Bo(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Ho(e) {
	var t = Uo(e, "string");
	return Fo(t) == "symbol" ? t : t + "";
}
function Uo(e, t) {
	if (Fo(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (Fo(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Wo = "9", Go = io(Wo, 15), Ko = /[- ]/, qo = !0, Jo = qo && function() {
	return /\[([^\[\]])*\]/g;
}, Yo = qo && function() {
	return /\d(?=[^,}][^,}])/g;
}, Xo = RegExp("[" + j + "]*\\$1[" + j + "]*(\\$\\d[" + j + "]*)*$"), Zo = 3, Qo = /*#__PURE__*/ function() {
	function e(t) {
		t.state;
		var n = t.metadata;
		zo(this, e), this.metadata = n, this.resetFormat();
	}
	return Vo(e, [
		{
			key: "resetFormat",
			value: function() {
				this.chosenFormat = void 0, this.template = void 0, this.nationalNumberTemplate = void 0, this.populatedNationalNumberTemplate = void 0, this.populatedNationalNumberTemplatePosition = -1;
			}
		},
		{
			key: "reset",
			value: function(e, t) {
				this.resetFormat(), e ? (this.isNANP = e.callingCode() === "1", this.matchingFormats = e.formats(), t.nationalSignificantNumber && this.narrowDownMatchingFormats(t)) : (this.isNANP = void 0, this.matchingFormats = []);
			}
		},
		{
			key: "format",
			value: function(e, t) {
				var n = this;
				if (lo(t.nationalSignificantNumber, this.metadata)) for (var r = Io(this.matchingFormats), i; !(i = r()).done;) {
					var a = i.value, o = co(t, a, {
						metadata: this.metadata,
						shouldTryNationalPrefixFormattingRule: function(e) {
							return n.shouldTryNationalPrefixFormattingRule(e, {
								international: t.international,
								nationalPrefix: t.nationalPrefix
							});
						},
						getSeparatorAfterNationalPrefix: function(e) {
							return n.getSeparatorAfterNationalPrefix(e);
						}
					});
					if (o) return this.resetFormat(), this.chosenFormat = a, this.setNationalNumberTemplate(o.replace(/\d/g, "x"), t), this.populatedNationalNumberTemplate = o, this.populatedNationalNumberTemplatePosition = this.template.lastIndexOf("x"), o;
				}
				return this.formatNationalNumberWithNextDigits(e, t);
			}
		},
		{
			key: "formatNationalNumberWithNextDigits",
			value: function(e, t) {
				var n = this.chosenFormat, r = this.chooseFormat(t);
				if (r) return r === n ? this.formatNextNationalNumberDigits(e) : this.formatNextNationalNumberDigits(t.getNationalDigits());
			}
		},
		{
			key: "narrowDownMatchingFormats",
			value: function(e) {
				var t = this, n = e.nationalSignificantNumber, r = e.nationalPrefix, i = e.international, a = n, o = a.length - Zo;
				o < 0 && (o = 0), this.matchingFormats = this.matchingFormats.filter(function(e) {
					return t.formatSuits(e, i, r) && t.formatMatches(e, a, o);
				}), this.chosenFormat && this.matchingFormats.indexOf(this.chosenFormat) === -1 && this.resetFormat();
			}
		},
		{
			key: "formatSuits",
			value: function(e, t, n) {
				return !(n && !e.usesNationalPrefix() && !e.nationalPrefixIsOptionalWhenFormattingInNationalFormat() || !t && !n && e.nationalPrefixIsMandatoryWhenFormattingInNationalFormat());
			}
		},
		{
			key: "formatMatches",
			value: function(e, t, n) {
				var r = e.leadingDigitsPatterns().length;
				if (r === 0) return !0;
				n = Math.min(n, r - 1);
				var i = e.leadingDigitsPatterns()[n];
				if (t.length < Zo) try {
					return new No(i).match(t, { allowOverflow: !0 }) !== void 0;
				} catch (e) /* istanbul ignore next */ {
					return console.error(e), !0;
				}
				return RegExp(`^(${i})`).test(t);
			}
		},
		{
			key: "getFormatFormat",
			value: function(e, t) {
				return t ? e.internationalFormat() : e.format();
			}
		},
		{
			key: "chooseFormat",
			value: function(e) {
				/* istanbul ignore next */
				for (var t = this, n = function() {
					var n = a.value;
					return t.chosenFormat === n ? 0 : 
					/* istanbul ignore if */
					Xo.test(t.getFormatFormat(n, e.international)) ? t.createTemplateForFormat(n, e) ? (t.chosenFormat = n, 0) : (t.matchingFormats = t.matchingFormats.filter(function(e) {
						return e !== n;
					}), 1) : 1;
				}, r, i = Io(this.matchingFormats.slice()), a; !(a = i()).done && (r = n(), r !== 0););
				return this.chosenFormat || this.resetFormat(), this.chosenFormat;
			}
		},
		{
			key: "createTemplateForFormat",
			value: function(e, t) {
				/* istanbul ignore if */
				if (!(qo && e.pattern().indexOf("|") >= 0)) {
					var n = this.getTemplateForFormat(e, t);
					if (n) return this.setNationalNumberTemplate(n, t), !0;
				}
			}
		},
		{
			key: "getSeparatorAfterNationalPrefix",
			value: function(e) {
				return this.isNANP || e && e.nationalPrefixFormattingRule() && Ko.test(e.nationalPrefixFormattingRule()) ? " " : "";
			}
		},
		{
			key: "getInternationalPrefixBeforeCountryCallingCode",
			value: function(e, t) {
				var n = e.IDDPrefix, r = e.missingPlus;
				return n ? t && t.spacing === !1 ? n : n + " " : r ? "" : "+";
			}
		},
		{
			key: "getTemplate",
			value: function(e) {
				if (this.template) {
					for (var t = -1, n = 0, r = e.international ? this.getInternationalPrefixBeforeCountryCallingCode(e, { spacing: !1 }) : ""; n < r.length + e.getDigitsWithoutInternationalPrefix().length;) t = this.template.indexOf("x", t + 1), n++;
					return ao(this.template, t + 1);
				}
			}
		},
		{
			key: "setNationalNumberTemplate",
			value: function(e, t) {
				this.nationalNumberTemplate = e, this.populatedNationalNumberTemplate = e, this.populatedNationalNumberTemplatePosition = -1, this.template = t.international ? this.getInternationalPrefixBeforeCountryCallingCode(t).replace(/[\d\+]/g, "x") + io("x", t.callingCode.length) + " " + e : e;
			}
		},
		{
			key: "getTemplateForFormat",
			value: function(e, t) {
				var n = t.nationalSignificantNumber, r = t.international, i = t.nationalPrefix, a = t.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix, o = e.pattern();
				/* istanbul ignore else */
				qo && (o = o.replace(Jo(), "\\d").replace(Yo(), "\\d"));
				var s = Go.match(o)[0];
				if (!(n.length > s.length)) {
					var c = RegExp("^" + o + "$"), l = n.replace(/\d/g, Wo);
					c.test(l) && (s = l);
					var u = this.getFormatFormat(e, r), d;
					if (this.shouldTryNationalPrefixFormattingRule(e, {
						international: r,
						nationalPrefix: i
					})) {
						var f = u.replace(Hr, e.nationalPrefixFormattingRule());
						/* istanbul ignore else */
						if (Ui(e.nationalPrefixFormattingRule()) === (i || "") + Ui("$1") && (u = f, d = !0, i)) for (var p = i.length; p > 0;) u = u.replace(/\d/, "x"), p--;
					}
					var m = s.replace(new RegExp(o), u).replace(new RegExp(Wo, "g"), "x");
					return d || (a ? m = io("x", a.length) + " " + m : i && (m = io("x", i.length) + this.getSeparatorAfterNationalPrefix(e) + m)), r && (m = Vr(m)), m;
				}
			}
		},
		{
			key: "formatNextNationalNumberDigits",
			value: function(e) {
				var t = so(this.populatedNationalNumberTemplate, this.populatedNationalNumberTemplatePosition, e);
				if (!t) this.resetFormat();
				else return this.populatedNationalNumberTemplate = t[0], this.populatedNationalNumberTemplatePosition = t[1], ao(this.populatedNationalNumberTemplate, this.populatedNationalNumberTemplatePosition + 1);
			}
		},
		{
			key: "shouldTryNationalPrefixFormattingRule",
			value: function(e, t) {
				var n = t.international, r = t.nationalPrefix;
				if (e.nationalPrefixFormattingRule()) {
					var i = e.usesNationalPrefix();
					if (i && r || !i && !n) return !0;
				}
			}
		}
	]);
}();
// node_modules/libphonenumber-js/es6/AsYouTypeParser.js
function $o(e) {
	"@babel/helpers - typeof";
	return $o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, $o(e);
}
function es(e, t) {
	return as(e) || is(e, t) || ns(e, t) || ts();
}
function ts() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ns(e, t) {
	if (e) {
		if (typeof e == "string") return rs(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? rs(e, t) : void 0;
	}
}
function rs(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function is(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function as(e) {
	if (Array.isArray(e)) return e;
}
function os(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function ss(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, ls(r.key), r);
	}
}
function cs(e, t, n) {
	return t && ss(e.prototype, t), n && ss(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function ls(e) {
	var t = us(e, "string");
	return $o(t) == "symbol" ? t : t + "";
}
function us(e, t) {
	if ($o(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if ($o(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ds = "[" + j + A + "]+", fs = RegExp("^" + ds + "$", "i"), ps = "(?:[" + Dr + "][" + j + A + "]*|[" + j + A + "]+)", ms = RegExp("[^" + j + A + "]+.*$"), hs = /[^\d\[\]]/, gs = /*#__PURE__*/ function() {
	function e(t) {
		var n = t.defaultCountry, r = t.defaultCallingCode, i = t.metadata, a = t.onNationalSignificantNumberChange;
		os(this, e), this.defaultCountry = n, this.defaultCallingCode = r, this.metadata = i, this.onNationalSignificantNumberChange = a;
	}
	return cs(e, [
		{
			key: "input",
			value: function(e, t) {
				var n = es(ys(e), 2), r = n[0], i = n[1], a = Ui(r), o;
				return i && (t.digits || (t.startInternationalNumber(void 0, void 0), a || (o = !0))), a && this.inputDigits(a, t), {
					digits: a,
					justLeadingPlus: o
				};
			}
		},
		{
			key: "inputDigits",
			value: function(e, t) {
				var n = t.digits, r = n.length < 3 && n.length + e.length >= 3;
				if (t.appendDigits(e), r && this.extractIddPrefix(t), this.isWaitingForCountryCallingCode(t)) {
					if (!this.extractCountryCallingCode(t)) return;
				} else t.appendNationalSignificantNumberDigits(e);
				t.international || this.hasExtractedNationalSignificantNumber || this.extractNationalSignificantNumber(t.getNationalDigits(), function(e) {
					return t.update(e);
				});
			}
		},
		{
			key: "isWaitingForCountryCallingCode",
			value: function(e) {
				var t = e.international, n = e.callingCode;
				return t && !n;
			}
		},
		{
			key: "extractCountryCallingCode",
			value: function(e) {
				var t = Br("+" + e.getDigitsWithoutInternationalPrefix(), e.country, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata), n = t.countryCallingCode, r = t.number;
				if (n) return e.setCallingCode(n), e.update({ nationalSignificantNumber: r }), !0;
			}
		},
		{
			key: "reset",
			value: function(e) {
				if (e) {
					this.hasSelectedNumberingPlan = !0;
					var t = e._nationalPrefixForParsing();
					this.couldPossiblyExtractAnotherNationalSignificantNumber = t && hs.test(t);
				} else this.hasSelectedNumberingPlan = void 0, this.couldPossiblyExtractAnotherNationalSignificantNumber = void 0;
			}
		},
		{
			key: "extractNationalSignificantNumber",
			value: function(e, t) {
				if (this.hasSelectedNumberingPlan) {
					var n = Ar(e, this.metadata), r = n.nationalPrefix, i = n.nationalNumber, a = n.carrierCode;
					if (i !== e) return this.onExtractedNationalNumber(r, a, i, e, t), !0;
				}
			}
		},
		{
			key: "extractAnotherNationalSignificantNumber",
			value: function(e, t, n) {
				if (!this.hasExtractedNationalSignificantNumber) return this.extractNationalSignificantNumber(e, n);
				if (this.couldPossiblyExtractAnotherNationalSignificantNumber) {
					var r = Ar(e, this.metadata), i = r.nationalPrefix, a = r.nationalNumber, o = r.carrierCode;
					/* istanbul ignore if */
					if (a !== t) return this.onExtractedNationalNumber(i, o, a, e, n), !0;
				}
			}
		},
		{
			key: "onExtractedNationalNumber",
			value: function(e, t, n, r, i) {
				var a = !1, o, s = r.lastIndexOf(n);
				if (s < 0 || s !== r.length - n.length) a = !0;
				else {
					var c = r.slice(0, s);
					/* istanbul ignore if */
					c && c !== e && (o = c);
				}
				i({
					nationalPrefix: e,
					carrierCode: t,
					nationalSignificantNumber: n,
					nationalSignificantNumberIsModified: a,
					prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix: o
				}), this.hasExtractedNationalSignificantNumber = !0, this.onNationalSignificantNumberChange();
			}
		},
		{
			key: "reExtractNationalSignificantNumber",
			value: function(e) {
				if (this.extractAnotherNationalSignificantNumber(e.getNationalDigits(), e.nationalSignificantNumber, function(t) {
					return e.update(t);
				})) return !0;
				if (this.extractIddPrefix(e) || this.fixMissingPlus(e)) return this.extractCallingCodeAndNationalSignificantNumber(e), !0;
			}
		},
		{
			key: "extractIddPrefix",
			value: function(e) {
				var t = e.international, n = e.IDDPrefix, r = e.digits;
				if (e.nationalSignificantNumber, !(t || n)) {
					var i = kr(r, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata);
					if (i !== void 0 && i !== r) return e.update({ IDDPrefix: r.slice(0, r.length - i.length) }), this.startInternationalNumber(e, {
						country: void 0,
						callingCode: void 0
					}), !0;
				}
			}
		},
		{
			key: "fixMissingPlus",
			value: function(e) {
				if (!e.international) {
					var t = zr(e.digits, e.country, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata).countryCallingCode;
					if (t) return e.update({ missingPlus: !0 }), this.startInternationalNumber(e, {
						country: e.country,
						callingCode: t
					}), !0;
				}
			}
		},
		{
			key: "startInternationalNumber",
			value: function(e, t) {
				var n = t.country, r = t.callingCode;
				e.startInternationalNumber(n, r), e.nationalSignificantNumber && (e.resetNationalSignificantNumber(), this.onNationalSignificantNumberChange(), this.hasExtractedNationalSignificantNumber = void 0);
			}
		},
		{
			key: "extractCallingCodeAndNationalSignificantNumber",
			value: function(e) {
				this.extractCountryCallingCode(e) && this.extractNationalSignificantNumber(e.getNationalDigits(), function(t) {
					return e.update(t);
				});
			}
		}
	]);
}();
function _s(e) {
	var t = e.search(ps);
	if (!(t < 0)) {
		e = e.slice(t);
		var n;
		return e[0] === "+" && (n = !0, e = e.slice(1)), e = e.replace(ms, ""), n && (e = "+" + e), e;
	}
}
function vs(e) {
	var t = _s(e) || "";
	return t[0] === "+" ? [t.slice(1), !0] : [t];
}
function ys(e) {
	var t = es(vs(e), 2), n = t[0], r = t[1];
	return fs.test(n) || (n = ""), [n, r];
}
// node_modules/libphonenumber-js/es6/AsYouType.js
function bs(e) {
	"@babel/helpers - typeof";
	return bs = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, bs(e);
}
function xs(e, t) {
	return Es(e) || Ts(e, t) || Cs(e, t) || Ss();
}
function Ss() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Cs(e, t) {
	if (e) {
		if (typeof e == "string") return ws(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ws(e, t) : void 0;
	}
}
function ws(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Ts(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Es(e) {
	if (Array.isArray(e)) return e;
}
function Ds(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Os(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, As(r.key), r);
	}
}
function ks(e, t, n) {
	return t && Os(e.prototype, t), n && Os(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function As(e) {
	var t = js(e, "string");
	return bs(t) == "symbol" ? t : t + "";
}
function js(e, t) {
	if (bs(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (bs(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Ms = /*#__PURE__*/ function() {
	function e(t, n) {
		Ds(this, e), this.metadata = new O(n);
		var r = xs(this.getCountryAndCallingCode(t), 2), i = r[0], a = r[1];
		this.defaultCountry = i, this.defaultCallingCode = a, this.reset();
	}
	return ks(e, [
		{
			key: "getCountryAndCallingCode",
			value: function(e) {
				var t, n;
				return e && (E(e) ? (t = e.defaultCountry, n = e.defaultCallingCode) : t = e), t && !this.metadata.hasCountry(t) && (t = void 0), [t, n];
			}
		},
		{
			key: "input",
			value: function(e) {
				var t = this.parser.input(e, this.state), n = t.digits;
				if (t.justLeadingPlus) this.formattedOutput = "+";
				else if (n) {
					this.determineTheCountryIfNeeded(), this.state.nationalSignificantNumber && this.formatter.narrowDownMatchingFormats(this.state);
					var r;
					if (this.metadata.hasSelectedNumberingPlan() && (r = this.formatter.format(n, this.state)), r === void 0 && this.parser.reExtractNationalSignificantNumber(this.state)) {
						this.determineTheCountryIfNeeded();
						var i = this.state.getNationalDigits();
						i && (r = this.formatter.format(i, this.state));
					}
					this.formattedOutput = r ? this.getFullNumber(r) : this.getNonFormattedNumber();
				}
				return this.formattedOutput;
			}
		},
		{
			key: "reset",
			value: function() {
				var e = this;
				return this.state = new $a({
					onCountryChange: function(t) {
						e.country = t;
					},
					onCallingCodeChange: function(t, n) {
						e.metadata.selectNumberingPlan(n || t), e.formatter.reset(e.metadata.numberingPlan, e.state), e.parser.reset(e.metadata.numberingPlan);
					}
				}), this.formatter = new Qo({
					state: this.state,
					metadata: this.metadata
				}), this.parser = new gs({
					defaultCountry: this.defaultCountry,
					defaultCallingCode: this.defaultCallingCode,
					metadata: this.metadata,
					state: this.state,
					onNationalSignificantNumberChange: function() {
						e.determineTheCountryIfNeeded(), e.formatter.reset(e.metadata.numberingPlan, e.state);
					}
				}), this.state.reset({
					country: this.defaultCountry,
					callingCode: this.defaultCallingCode
				}), this.formattedOutput = "", this;
			}
		},
		{
			key: "isInternational",
			value: function() {
				return this.state.international;
			}
		},
		{
			key: "getCallingCode",
			value: function() {
				if (this.isInternational()) return this.state.callingCode;
			}
		},
		{
			key: "getCountryCallingCode",
			value: function() {
				return this.getCallingCode();
			}
		},
		{
			key: "getCountry",
			value: function() {
				if (this.state.digits) return this._getCountry();
			}
		},
		{
			key: "_getCountry",
			value: function() {
				return this.state.country;
			}
		},
		{
			key: "determineTheCountryIfNeeded",
			value: function() {
				(!this.state.country || this.isCountryCallingCodeAmbiguous()) && this.determineTheCountry();
			}
		},
		{
			key: "getFullNumber",
			value: function(e) {
				var t = this;
				if (this.isInternational()) {
					var n = function(e) {
						return t.formatter.getInternationalPrefixBeforeCountryCallingCode(t.state, { spacing: !!e }) + e;
					}, r = this.state.callingCode;
					return n(r ? e ? `${r} ${e}` : r : `${this.state.getDigitsWithoutInternationalPrefix()}`);
				}
				return e;
			}
		},
		{
			key: "getNonFormattedNationalNumberWithPrefix",
			value: function() {
				var e = this.state, t = e.nationalSignificantNumber, n = e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix, r = e.nationalPrefix, i = t, a = n || r;
				return a && (i = a + i), i;
			}
		},
		{
			key: "getNonFormattedNumber",
			value: function() {
				var e = this.state.nationalSignificantNumberIsModified;
				return this.getFullNumber(e ? this.state.getNationalDigits() : this.getNonFormattedNationalNumberWithPrefix());
			}
		},
		{
			key: "getNonFormattedTemplate",
			value: function() {
				var e = this.getNonFormattedNumber();
				if (e) return e.replace(/[\+\d]/g, "x");
			}
		},
		{
			key: "isCountryCallingCodeAmbiguous",
			value: function() {
				var e = this.state.callingCode, t = this.metadata.getCountryCodesForCallingCode(e);
				return t && t.length > 1;
			}
		},
		{
			key: "determineTheCountry",
			value: function() {
				var e = Fr(this.isInternational() ? this.state.callingCode : this.defaultCallingCode, {
					nationalNumber: this.state.nationalSignificantNumber,
					metadata: this.metadata
				});
				e !== this.state.country && (this.state.setCountry(e), e && this.metadata.selectNumberingPlan(e));
			}
		},
		{
			key: "getNumberValue",
			value: function() {
				var e = this.state, t = e.digits, n = e.callingCode, r = e.country, i = e.nationalSignificantNumber;
				if (t) {
					if (this.isInternational()) return n ? "+" + n + i : "+" + t;
					if (r || n) return "+" + (r ? this.metadata.countryCallingCode() : n) + i;
				}
			}
		},
		{
			key: "getNumber",
			value: function() {
				var e = this.state, t = e.nationalSignificantNumber, n = e.carrierCode, r = e.callingCode;
				if (t) {
					var i = this._getCountry();
					if (i || r) {
						if (i && i === this.defaultCountry) {
							var a = Ns(this.metadata.numberingPlan.callingCode(), t, this.metadata);
							a && (i = a);
						}
						var o = new yi(i || r, t, this.metadata.metadata);
						return n && (o.carrierCode = n), o;
					}
				}
			}
		},
		{
			key: "isPossible",
			value: function() {
				var e = this.getNumber();
				return e ? e.isPossible() : !1;
			}
		},
		{
			key: "isValid",
			value: function() {
				var e = this.getNumber();
				return e ? e.isValid() : !1;
			}
		},
		{
			key: "validateLength",
			value: function() {
				var e = this.state, t = e.digits, n = e.nationalSignificantNumber;
				if (!t) return "NOT_A_NUMBER";
				if (!this.metadata.numberingPlan) return "INVALID_COUNTRY";
				if (!n) return "TOO_SHORT";
				var r = dr(n, void 0, this.metadata);
				if (r !== "IS_POSSIBLE") return r;
			}
		},
		{
			key: "getNationalNumber",
			value: function() {
				return this.state.nationalSignificantNumber;
			}
		},
		{
			key: "getChars",
			value: function() {
				return (this.state.international ? "+" : "") + this.state.digits;
			}
		},
		{
			key: "getTemplate",
			value: function() {
				return this.formatter.getTemplate(this.state) || this.getNonFormattedTemplate() || "";
			}
		}
	]);
}();
function Ns(e, t, n) {
	var r = n.getCountryCodesForCallingCode(e);
	if (r.length > 1) return Pr(t, r, n.metadata);
}
// node_modules/libphonenumber-js/es6/getCountries.js
function Ps(e) {
	return new O(e).getCountries();
}
// node_modules/libphonenumber-js/es6/getExampleNumber.js
function Fs(e, t, n) {
	if (t[e]) return new yi(e, t[e], n);
}
// node_modules/libphonenumber-js/min/exports/parsePhoneNumber.js
function Is() {
	return Rn(Va, arguments);
}
// node_modules/libphonenumber-js/min/exports/isPossiblePhoneNumber.js
function Ls() {
	return Rn(qa, arguments);
}
// node_modules/libphonenumber-js/min/exports/AsYouType.js
function Rs(e) {
	return Ms.call(this, e, Ln);
}
Rs.prototype = Object.create(Ms.prototype, {}), Rs.prototype.constructor = Rs;
// node_modules/libphonenumber-js/min/exports/getCountries.js
function zs() {
	return Rn(Ps, arguments);
}
// node_modules/libphonenumber-js/min/exports/getCountryCallingCode.js
function Bs() {
	return Rn(ir, arguments);
}
// node_modules/libphonenumber-js/min/exports/getExampleNumber.js
function Vs() {
	return Rn(Fs, arguments);
}
// node_modules/@privy-io/js-sdk-core/dist/esm/index.mjs
var Hs = Object.defineProperty, Us = (e, t) => {
	let n = {};
	for (var r in e) Hs(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || Hs(n, Symbol.toStringTag, { value: "Module" }), n;
};
function Ws(e) {
	return {
		digest: e?.digest ?? ((e, t) => globalThis.crypto.subtle.digest(e, t)),
		randomUUID: e?.randomUUID ?? (() => globalThis.crypto.randomUUID())
	};
}
var Gs = (e) => /^0x[0-9a-fA-F]*$/.test(e), Ks = (e) => `0x${S.hex.fromBytes(e)}`, qs = (e) => Gs(e) ? e : Ks(S.utf8.toBytes(e)), Js = Symbol("data-suffix-plugin");
function Ys(e = []) {
	return e.find((e) => e.id === Js);
}
var Xs = class {
	_privyInternal;
	_smartWalletConfig;
	constructor(e) {
		this._privyInternal = e;
	}
	getConfig() {
		return this._privyInternal.config;
	}
	async getSmartWalletConfig() {
		return this._smartWalletConfig ||= await this._privyInternal.fetch(Mt, { params: { app_id: this.appId } }), this._smartWalletConfig;
	}
	get appId() {
		return this._privyInternal.appId;
	}
}, V = class e extends Error {
	name = "PrivyApiError";
	error;
	code;
	status;
	retryAfterSeconds;
	constructor({ error: e, code: t, status: n, retryAfterSeconds: r }) {
		super(e), this.error = e, this.code = t, this.status = n, this.retryAfterSeconds = r;
	}
	static async fromResponse(t) {
		let n = {};
		try {
			let e = JSON.parse(await t.text());
			e && typeof e == "object" && (n = e);
		} catch {}
		let r = typeof n.error == "string" && n.error.trim() ? n.error : Zs(t.status);
		return new e({
			...n,
			error: r,
			status: t.status,
			retryAfterSeconds: Qs(t.headers.get("retry-after"))
		});
	}
};
function Zs(e) {
	return e === 429 ? "Too many requests. Please wait a moment and try again." : e === 401 || e === 403 ? "The request was not authorized." : e >= 500 ? "Privy is temporarily unavailable. Please try again." : `The request failed with status ${e}.`;
}
function Qs(e) {
	if (!e) return;
	let t = Number(e);
	if (Number.isFinite(t) && t >= 0) return t;
	let n = Date.parse(e);
	return Number.isNaN(n) ? void 0 : Math.max(0, Math.ceil((n - Date.now()) / 1e3));
}
var H = class extends Error {
	error;
	code;
	cause;
	constructor({ error: e, code: t, cause: n }) {
		super(e), this.code = t, this.error = e, n !== void 0 && (this.cause = n);
	}
}, $s = class extends Error {
	error;
	code;
	response;
	constructor({ error: e, code: t, response: n }) {
		super(e), this.code = t, this.error = e, this.response = n;
	}
}, U = class e {
	static parse(t) {
		try {
			return new e(t);
		} catch {
			return null;
		}
	}
	value;
	_decoded;
	constructor(e) {
		this.value = e, this._decoded = mn(e);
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
		return Date.now() >= (this.expiration - e) * 1e3;
	}
}, ec = class e {
	_storage;
	_privyInternal;
	constructor(e, t) {
		this._privyInternal = e, this._storage = t;
	}
	static providerAccessTokenStorageKey = (e) => `privy:cross-app:${e}`;
	async updateOnCrossAppAuthentication(t, n) {
		let r = n.access_token, i = U.parse(r);
		if (!i || i.issuer !== `privy:${t}`) throw new H({
			code: "cross_app_invalid_app",
			error: "Cross-app token issuer does not match the provider app."
		});
		let a = e.providerAccessTokenStorageKey(t);
		await this._storage.put(a, r);
	}
	async getProviderAccessToken(t) {
		let n = e.providerAccessTokenStorageKey(t), r = await this._storage.get(n);
		if (typeof r != "string") return null;
		try {
			let e = new U(r);
			return e.isExpired() || e.issuer !== `privy:${t}` ? (await this._storage.del(n), null) : r;
		} catch {
			return await this._storage.del(n), null;
		}
	}
	async getCrossAppConnections() {
		return await this._privyInternal.fetch(Fe, { params: { app_id: this._privyInternal.appId } });
	}
}, tc = class {
	_privyInternal;
	constructor(e) {
		this._privyInternal = e;
	}
	async revoke() {
		await this._privyInternal.fetch(on, {});
	}
}, W = (e) => !!e.id && e.recovery_method === "privy-v2", nc = class {
	_proxy;
	_privyInternal;
	_account;
	_entropyId;
	_entropyIdVerifier;
	constructor({ proxy: e, privyInternal: t, account: n, entropyId: r, entropyIdVerifier: i }) {
		this._proxy = e, this._privyInternal = t, this._account = n, this._entropyId = r, this._entropyIdVerifier = i;
	}
	async sign({ message: e }) {
		return await this.request({
			method: "sign",
			params: { message: new TextDecoder("utf8").decode(e) }
		});
	}
	async signTransaction({ psbt: e }) {
		return await this.request({
			method: "signTransaction",
			params: { psbt: e }
		});
	}
	async request(e) {
		if (W(this._account)) throw new H({
			code: "unsupported_wallet_type",
			error: "Bitcoin wallet providers are only supported for on-device execution and this app uses TEE execution. Use the useSignRawHash hook from @privy-io/expo/extended-chains to sign over a hash with this wallet. Learn more at https://docs.privy.io/recipes/tee-wallet-migration-guide"
		});
		if (!await this._privyInternal.getAccessTokenInternal()) throw new H({
			error: "Missing access token",
			code: "attempted_rpc_call_before_logged_in"
		});
		return this.handleIFrameRpc(e);
	}
	async handleIFrameRpc(e) {
		try {
			let t = await this._privyInternal.getAccessTokenInternal();
			if (!t) throw Error("Missing access token. User must be authenticated.");
			return (await this._proxy.rpcWallet({
				accessToken: t,
				request: e,
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				hdWalletIndex: this._account.wallet_index,
				chainType: this._account.chain_type
			})).response.data;
		} catch (t) {
			console.error(t);
			let n = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: e.method,
				address: this._account.address,
				error: n
			}), new H({
				code: "embedded_wallet_request_error",
				error: n
			});
		}
	}
	toJSON() {
		return `PrivyEmbeddedBitcoinProvider { address: '${this._account.address}', request: [Function] }`;
	}
}, rc = (e) => {
	let t = new AbortController();
	return setTimeout(() => t.abort(new H({
		code: "request_timeout",
		error: "The request timed out. Please try again."
	})), e), t.signal;
}, ic = class {
	callbacks = {};
	enqueue(e, t) {
		this.callbacks[e] = t;
	}
	flush(e) {
		let t = Object.values(this.callbacks);
		this.callbacks = {};
		for (let { reject: n } of t) n(e);
	}
	cancel(e, t) {
		let n = this.callbacks[e];
		n && (delete this.callbacks[e], n.reject(t));
	}
	dequeue(e, t) {
		let n = this.callbacks[t];
		if (!n) return console.warn(`[Privy] No callback found for "${e}" (id: ${t})`), null;
		switch (delete this.callbacks[t], e) {
			case "privy:iframe:ready":
			case "privy:wallets:create":
			case "privy:user-signer:sign":
			case "privy:wallets:add":
			case "privy:wallets:set-recovery":
			case "privy:wallets:connect":
			case "privy:wallets:recover":
			case "privy:wallets:rpc":
			case "privy:wallets:import":
			case "privy:wallet:create":
			case "privy:wallet:connect":
			case "privy:wallet:recover":
			case "privy:wallet:rpc":
			case "privy:solana-wallet:create":
			case "privy:solana-wallet:create-additional":
			case "privy:solana-wallet:connect":
			case "privy:solana-wallet:recover":
			case "privy:solana-wallet:rpc":
			case "privy:delegated-actions:consent":
			case "privy:mfa:verify":
			case "privy:mfa:init-enrollment":
			case "privy:mfa:submit-enrollment":
			case "privy:mfa:unenroll":
			case "privy:mfa:clear":
			case "privy:auth:unlink-passkey": return n;
			default: throw Error(`invalid wallet event type ${e}`);
		}
	}
}, ac = [
	"error",
	"invalid_request_arguments",
	"wallet_not_on_device",
	"invalid_recovery_pin",
	"insufficient_funds",
	"mfa_timeout",
	"missing_or_invalid_mfa",
	"mfa_verification_max_attempts_reached"
];
(function(e) {
	return e.MISSING_OR_INVALID_PRIVY_APP_ID = "missing_or_invalid_privy_app_id", e.MISSING_OR_INVALID_PRIVY_ACCOUNT_ID = "missing_or_invalid_privy_account_id", e.INVALID_DATA = "invalid_data", e.LINKED_TO_ANOTHER_USER = "linked_to_another_user", e.ALLOWLIST_REJECTED = "allowlist_rejected", e.OAUTH_USER_DENIED = "oauth_user_denied", e.UNKNOWN_AUTH_ERROR = "unknown_auth_error", e.USER_EXITED_AUTH_FLOW = "exited_auth_flow", e.MUST_BE_AUTHENTICATED = "must_be_authenticated", e.UNKNOWN_CONNECT_WALLET_ERROR = "unknown_connect_wallet_error", e.GENERIC_CONNECT_WALLET_ERROR = "generic_connect_wallet_error", e.CLIENT_REQUEST_TIMEOUT = "client_request_timeout", e.INVALID_CREDENTIALS = "invalid_credentials", e;
})({});
var oc = class extends Error {
	cause;
	privyErrorCode;
	constructor(e, t, n) {
		super(e), t instanceof Error && (this.cause = t), this.privyErrorCode = n;
	}
	toString() {
		return `${this.type}${this.privyErrorCode ? `-${this.privyErrorCode}` : ""}: ${this.message}${this.cause ? ` [cause: ${this.cause}]` : ""}`;
	}
}, sc = class extends Error {
	type;
	constructor(e, t) {
		super(t), this.type = e;
	}
}, cc = {
	ready: "The embedded wallet took too long to become ready, so the request was not sent. Try again.",
	request: "The embedded wallet did not respond in time. The request may still have completed, so check before trying again.",
	mfa: "Timed out waiting for MFA to complete. Try again."
}, lc = class extends Error {
	stage;
	operation;
	timeoutMs;
	elapsedMs;
	requestMayHaveBeenSent;
	constructor({ stage: e, operation: t, timeoutMs: n, elapsedMs: r }) {
		super(cc[e]), this.name = "EmbeddedWalletProxyError", this.stage = e, this.operation = t, this.timeoutMs = n, this.elapsedMs = r, this.requestMayHaveBeenSent = e !== "ready";
	}
}, uc = class extends oc {
	type = "connector_error";
	constructor(e, t, n) {
		super(e, t, n);
	}
}, dc = class extends Error {
	code;
	data;
	constructor(e, t, n) {
		super(e), this.code = t, this.data = n;
	}
}, fc = {
	UNKNOWN_ERROR: {
		eipCode: 0,
		message: "Unknown error",
		detail: "Unknown error",
		retryable: !0
	},
	E4001_DEFAULT_USER_REJECTED_REQUEST: {
		eipCode: 4001,
		message: "User Rejected Request",
		detail: "The user rejected the request.",
		default: !0,
		retryable: !0
	},
	E4100_DEFAULT_UNAUTHORIZED: {
		eipCode: 4100,
		message: "Unauthorized",
		detail: "The requested method and/or account has not been authorized by the user.",
		default: !0,
		retryable: !1
	},
	E4200_DEFAULT_UNSUPPORTED_METHOD: {
		eipCode: 4200,
		message: "Unsupported Method",
		detail: "The Provider does not support the requested method.",
		default: !0,
		retryable: !1
	},
	E4900_DEFAULT_DISCONNECTED: {
		eipCode: 4900,
		message: "Disconnected",
		detail: "The Provider is disconnected from all chains.",
		default: !0,
		retryable: !0
	},
	E4901_DEFAULT_CHAIN_DISCONNECTED: {
		eipCode: 4901,
		message: "Chain Disconnected",
		detail: "The Provider is not connected to the requested chain.",
		default: !0,
		retryable: !0
	},
	E32700_DEFAULT_PARSE_ERROR: {
		eipCode: -32700,
		message: "Parse error",
		detail: "Invalid JSON",
		default: !0,
		retryable: !1
	},
	E32600_DEFAULT_INVALID_REQUEST: {
		eipCode: -32600,
		message: "Invalid request",
		detail: "JSON is not a valid request object",
		default: !0,
		retryable: !1
	},
	E32601_DEFAULT_METHOD_NOT_FOUND: {
		eipCode: -32601,
		message: "Method not found",
		detail: "Method does not exist",
		default: !0,
		retryable: !1
	},
	E32602_DEFAULT_INVALID_PARAMS: {
		eipCode: -32602,
		message: "Invalid params",
		detail: "Invalid method parameters",
		default: !0,
		retryable: !1
	},
	E32603_DEFAULT_INTERNAL_ERROR: {
		eipCode: -32603,
		message: "Internal error",
		detail: "Internal JSON-RPC error",
		default: !0,
		retryable: !0
	},
	E32000_DEFAULT_INVALID_INPUT: {
		eipCode: -32e3,
		message: "Invalid input",
		detail: "Missing or invalid parameters",
		default: !0,
		retryable: !1
	},
	E32001_DEFAULT_RESOURCE_NOT_FOUND: {
		eipCode: -32001,
		message: "Resource not found",
		detail: "Requested resource not found",
		default: !0,
		retryable: !1
	},
	E32002_DEFAULT_RESOURCE_UNAVAILABLE: {
		eipCode: -32002,
		message: "Resource unavailable",
		detail: "Requested resource not available",
		default: !0,
		retryable: !0
	},
	E32003_DEFAULT_TRANSACTION_REJECTED: {
		eipCode: -32003,
		message: "Transaction rejected",
		detail: "Transaction creation failed",
		default: !0,
		retryable: !0
	},
	E32004_DEFAULT_METHOD_NOT_SUPPORTED: {
		eipCode: -32004,
		message: "Method not supported",
		detail: "Method is not implemented",
		default: !0,
		retryable: !1
	},
	E32005_DEFAULT_LIMIT_EXCEEDED: {
		eipCode: -32005,
		message: "Limit exceeded",
		detail: "Request exceeds defined limit",
		default: !0,
		retryable: !1
	},
	E32006_DEFAULT_JSON_RPC_VERSION_NOT_SUPPORTED: {
		eipCode: -32006,
		message: "JSON-RPC version not supported",
		detail: "Version of JSON-RPC protocol is not supported",
		default: !0,
		retryable: !1
	},
	E32002_CONNECTION_ALREADY_PENDING: {
		eipCode: -32002,
		message: "Connection request already pending",
		detail: "Don’t see your wallet? Check your other browser windows.",
		retryable: !1
	},
	E32002_REQUEST_ALREADY_PENDING: {
		eipCode: -32002,
		message: "Resource request already pending",
		detail: "Don’t see your wallet? Check your other browser windows.",
		retryable: !1
	},
	E32002_WALLET_LOCKED: {
		eipCode: -32002,
		message: "Wallet might be locked",
		detail: "Unlock your wallet and try again.",
		retryable: !0
	},
	E4001_USER_REJECTED_REQUEST: {
		eipCode: 4001,
		message: "Signature rejected",
		detail: "Please try signing again.",
		retryable: !0
	}
};
function pc(e) {
	let t = e.type;
	return typeof t == "string" && ac.includes(t);
}
function mc(e) {
	return pc(e) && e.type === "wallet_not_on_device";
}
var hc = (e, t) => t ? new Promise((n, r) => {
	let i = () => r(gc());
	t.aborted ? i() : t.addEventListener("abort", i, { once: !0 }), e.then(n, r).finally(() => t.removeEventListener("abort", i));
}) : e, gc = () => Error("Embedded wallet operation was cancelled");
async function _c(e, t, n, r, i = !1, a, o, s) {
	let c = i, l = async (a) => {
		if (c) {
			a === +!i ? r() : n.current?.reject(new sc("missing_or_invalid_mfa", "MFA verification failed, retry."));
			let c, l = new Promise((e, r) => {
				t.current = {
					resolve: e,
					reject: r
				}, c = setTimeout(() => {
					let e = new sc("mfa_timeout", "Timed out waiting for MFA code");
					n.current?.reject(e), r(e);
				}, o);
			}), u;
			try {
				u = await hc(l, s);
			} finally {
				clearTimeout(c);
			}
			return await e(u);
		}
		return await e();
	}, u = null;
	for (let e = 0; e < a; e++) try {
		u = await l(e), n.current?.resolve(void 0);
		break;
	} catch (e) {
		if (e.type === "missing_or_invalid_mfa" && !s.aborted) c = !0;
		else throw n.current?.resolve(void 0), e;
	}
	if (u === null) {
		let e = new sc("mfa_verification_max_attempts_reached", "Max MFA verification attempts reached");
		throw n.current?.reject(e), e;
	}
	return u;
}
function vc(e) {
	return e.error !== void 0;
}
var yc = (function(e) {
	return () => `id-${e++}`;
})(0), bc = (e, t) => typeof t == "bigint" ? t.toString() : t, xc = (e, t) => `${e}${JSON.stringify(t, bc)}`, Sc = class extends Error {}, Cc = new ic(), wc = class {
	ready;
	_waitForReadyPromise = null;
	cache;
	_embeddedWalletMessagePoster;
	mfa;
	constructor(e, t) {
		this.ready = !1, this.cache = /* @__PURE__ */ new Map(), this._embeddedWalletMessagePoster = e, this.mfa = t;
	}
	async withTimeout(e, { ms: t, operation: n, stage: r }) {
		let i = t ?? 15e3, a = rc(i), o = { stage: "ready" }, s = Date.now();
		try {
			return await e(a, o);
		} catch (e) {
			let t = e instanceof Sc;
			throw a.aborted || t ? new lc({
				stage: t ? "ready" : r ?? o.stage,
				operation: n,
				timeoutMs: i,
				elapsedMs: Date.now() - s
			}) : e;
		}
	}
	async afterReady(e, t, n) {
		return await this.waitForReady(t), e.stage = "request", await n();
	}
	invokeWithMfa(e, t) {
		return this.withTimeout((n) => _c((n) => this.withTimeout((t, r) => this.afterReady(r, t, () => e(n, t)), {
			operation: t.operation,
			ms: t.timeoutMs
		}), this.mfa.rootPromise, this.mfa.submitPromise, () => this.mfa.emit("mfaRequired"), t.mfaAlwaysRequired ?? !1, 4, 3e5, n), {
			operation: t.operation,
			stage: "mfa",
			ms: 126e4
		});
	}
	reload() {
		return this.ready = !1, this._waitForReadyPromise = null, Cc.flush(Error("Embedded wallet WebView was reloaded")), this.cache.clear(), this._embeddedWalletMessagePoster.reload();
	}
	retarget(e) {
		e !== this._embeddedWalletMessagePoster && (this._embeddedWalletMessagePoster = e, this.ready = !1);
	}
	onBackground() {
		this.ready = !1;
	}
	ping(e = 15e3) {
		return this.withTimeout((e, t) => (t.stage = "request", this.invoke("privy:iframe:ready", {}, e)), {
			operation: "ping",
			ms: e
		});
	}
	create(e) {
		return this.withTimeout((t, n) => this.afterReady(n, t, () => this.invoke("privy:wallet:create", e, t)), { operation: "create" });
	}
	rpc(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:wallet:rpc", {
			...t,
			...e
		}, n), { operation: "rpc" });
	}
	createSolana(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:solana-wallet:create", {
			...t,
			...e
		}, n), {
			operation: "create",
			timeoutMs: 6e4
		});
	}
	createAdditionalSolana(e) {
		return this.withTimeout((t, n) => this.afterReady(n, t, () => this.invoke("privy:solana-wallet:create-additional", e, t)), { operation: "create" });
	}
	solanaRpc(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:solana-wallet:rpc", {
			...t,
			...e
		}, n), { operation: "solana-rpc" });
	}
	delegateWallets(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:delegated-actions:consent", {
			...t,
			...e
		}, n), { operation: "delegated-actions:consent" });
	}
	verifyMfa(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:mfa:verify", {
			...t,
			...e
		}, n), {
			operation: "mfa:verify",
			mfaAlwaysRequired: !0
		});
	}
	initEnrollMfa(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:mfa:init-enrollment", {
			...t,
			...e
		}, n), { operation: "mfa:init-enrollment" });
	}
	submitEnrollMfa(e) {
		return e.method === "passkey" ? this.invokeWithMfa((t, n) => this.invoke("privy:mfa:submit-enrollment", {
			...t,
			...e
		}, n), { operation: "mfa:submit-enrollment" }) : this.withTimeout((t, n) => this.afterReady(n, t, () => this.invoke("privy:mfa:submit-enrollment", e, t)), { operation: "mfa:submit-enrollment" });
	}
	unenrollMfa(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:mfa:unenroll", {
			...t,
			...e
		}, n), {
			operation: "mfa:unenroll",
			mfaAlwaysRequired: !0
		});
	}
	unlinkPasskey(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:auth:unlink-passkey", {
			...t,
			...e
		}, n), {
			operation: "auth:unlink-passkey",
			mfaAlwaysRequired: !0
		});
	}
	clearMfa(e) {
		return this.withTimeout((t, n) => this.afterReady(n, t, () => this.invoke("privy:mfa:clear", e, t)), { operation: "mfa:clear" });
	}
	createWallet(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:wallets:create", {
			...t,
			...e
		}, n), {
			operation: "create",
			timeoutMs: 6e4
		});
	}
	signWithUserSigner(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:user-signer:sign", {
			...t,
			...e
		}, n), { operation: "user-signer:sign" });
	}
	addWallet(e) {
		return this.withTimeout((t, n) => this.afterReady(n, t, () => this.invoke("privy:wallets:add", e, t)), { operation: "wallets:add" });
	}
	importWallet(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:wallets:import", {
			...t,
			...e
		}, n), {
			operation: "wallets:import",
			timeoutMs: 6e4
		});
	}
	setRecovery(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:wallets:set-recovery", {
			...t,
			...e
		}, n), {
			operation: "wallets:set-recovery",
			timeoutMs: 6e4
		});
	}
	connect(e) {
		return this.withTimeout((t, n) => this.afterReady(n, t, () => this.invoke("privy:wallets:connect", e, t)), { operation: "wallets:connect" });
	}
	recover(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:wallets:recover", {
			...t,
			...e
		}, n), {
			operation: "wallets:recover",
			timeoutMs: 6e4
		});
	}
	rpcWallet(e) {
		return this.invokeWithMfa((t, n) => this.invoke("privy:wallets:rpc", {
			...t,
			...e
		}, n), { operation: "wallets:rpc" });
	}
	handleEmbeddedWalletMessages(e) {
		if (!e.event.startsWith("privy:")) {
			console.warn(`Unsupported event type: ${e.event}`);
			return;
		}
		let t = Cc.dequeue(e.event, e.id);
		if (t) return vc(e) ? t.reject(new sc(e.error.type, e.error.message)) : t.resolve(e.data);
	}
	waitForReady(e) {
		return this.ready ? Promise.resolve() : (this._waitForReadyPromise ||= new Promise((e, t) => {
			(async () => {
				for (let t = 0; t < 100 && !this.ready; t++) this.invoke("privy:iframe:ready", {}).then(() => {
					this.ready = !0, this._waitForReadyPromise = null, e();
				}).catch(() => {}), await new Promise((e) => setTimeout(e, 150));
				this.ready || (this._waitForReadyPromise = null, t(new Sc()));
			})();
		}), hc(this._waitForReadyPromise, e));
	}
	invoke(e, t, n) {
		if (n?.aborted) return Promise.reject(gc());
		let r = xc(e, t), i = e === "privy:wallet:create" || e === "privy:solana-wallet:create";
		if (i) {
			let e = this.cache.get(r);
			if (e) return hc(e, n);
		}
		let a = yc(), o = i ? void 0 : n, s = () => Cc.cancel(a, gc()), c = new Promise((n, r) => {
			Cc.enqueue(a, {
				resolve: n,
				reject: r
			}), this._embeddedWalletMessagePoster.postMessage(JSON.stringify({
				id: a,
				event: e,
				data: t
			}), "*");
		}).finally(() => {
			this.cache.delete(r), o?.removeEventListener("abort", s);
		});
		return o?.addEventListener("abort", s, { once: !0 }), this.cache.set(r, c), i ? hc(c, n) : c;
	}
};
function Tc({ transaction: e, address: t }) {
	let { messageBytes: n, signerAddresses: r } = Dc(e), i = r.indexOf(t);
	if (i === -1) throw Error(`Transaction does not require a signature from ${t}`);
	return {
		messageBytes: new Uint8Array(n),
		signerIndex: i
	};
}
function Ec({ transaction: e, signerIndex: t, signature: n }) {
	if (n.length !== 64) throw Error("Solana signatures must be 64 bytes");
	let { signaturesOffset: r, signerAddresses: i } = Dc(e);
	if (!Number.isInteger(t) || t < 0 || t >= i.length) throw Error(`Invalid signer index ${t}`);
	let a = new Uint8Array(e);
	return a.set(n, r + t * 64), a;
}
function Dc(e) {
	if (e.length === 0) throw Error("Cannot decode an empty Solana transaction");
	return e[0] === 129 ? Oc(e) : kc(e);
}
function Oc(e) {
	let t = Ac(e, 1), n = e.length - t * 64;
	if (n <= 41) throw Error("Malformed V1 Solana transaction");
	let r = e.subarray(0, n);
	if (Ac(r, 41) < t) throw Error("Malformed V1 Solana transaction");
	return {
		messageBytes: r,
		signaturesOffset: n,
		signerAddresses: Mc(r, 42, t)
	};
}
function kc(e) {
	let [t, n] = jc(e, 0), r = n + t * 64, i = Ac(e, r), a = r;
	if (i & 128) {
		let e = i & -129;
		if (e !== 0) throw Error(`Unsupported Solana transaction version ${e}`);
		a += 1;
	}
	let o = Ac(e, a);
	if (o !== t) throw Error("Solana transaction signature count does not match its message header");
	let [s, c] = jc(e, a + 3);
	if (s < o) throw Error("Malformed Solana transaction");
	return {
		messageBytes: e.subarray(r),
		signaturesOffset: n,
		signerAddresses: Mc(e, c, o)
	};
}
function Ac(e, t) {
	let n = e[t];
	if (n === void 0) throw Error("Malformed Solana transaction");
	return n;
}
function jc(e, t) {
	let n = 0;
	for (let r = 0; r < 3; r++) {
		let i = Ac(e, t + r);
		if (n |= (i & 127) << 7 * r, !(i & 128)) return [n, t + r + 1];
	}
	throw Error("Malformed Solana transaction");
}
function Mc(e, t, n) {
	if (t + n * 32 > e.length) throw Error("Malformed Solana transaction");
	return Array.from({ length: n }, (n, r) => a.encode(e.subarray(t + r * 32, t + (r + 1) * 32)));
}
function Nc(e) {
	return "version" in e;
}
function Pc(e, t) {
	let n = (Nc(e) ? e.message : e.compileMessage()).staticAccountKeys.find((e) => e.toBase58() === t);
	if (!n) throw Error(`Transaction does not contain public key ${t}`);
	return n;
}
var Fc = class {
	_privyInternal;
	_account;
	constructor({ privyInternal: e, account: t }) {
		this._privyInternal = e, this._account = t;
	}
	async request(e) {
		if (!await this._privyInternal.getAccessTokenInternal()) throw new H({
			error: "Missing access token",
			code: "attempted_rpc_call_before_logged_in"
		});
		switch (e.method) {
			case "signAndSendTransaction": return await this.handleSignAndSendTransaction(e);
			case "signTransaction": return await this.handleSignTransaction(e);
			default: return await this.handleIFrameRpc(e);
		}
	}
	get _publicKey() {
		return this._account.address;
	}
	async signTransactionObject(e, t) {
		if (Nc(e) && e.version === 1) throw Error("V1 transactions cannot be serialized by web3.js. Pass the serialized transaction as a Uint8Array instead.");
		let n = Pc(e, this._account.address), r = Nc(e) ? e.message.serialize() : e.serializeMessage(), { signature: i } = await this.signMessageRpc({
			method: "signMessage",
			params: { message: S.base64.fromBytes(r) }
		}, t);
		e.addSignature(n, S.base64.toBytes(i));
	}
	async handleIFrameRpc(e) {
		try {
			let t = await this._privyInternal.getAccessTokenInternal();
			if (!t) throw Error("Missing privy token. User must be logged in");
			return await this.prepare(t), await this.signMessageRpc(e, t);
		} catch (t) {
			console.error(t);
			let n = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: e.method,
				address: this._account.address,
				error: n
			}), new H({
				code: "embedded_wallet_request_error",
				error: n,
				cause: t
			});
		}
	}
	async handleSignAndSendTransaction(e) {
		try {
			let t = await this._privyInternal.getAccessTokenInternal();
			if (!t) throw Error("Missing privy token. User must be logged in");
			await this.prepare(t);
			let { transaction: n, connection: r, options: i } = e.params, a;
			return n instanceof Uint8Array ? a = await this.signSerializedTransaction(n, t) : (await this.signTransactionObject(n, t), a = n.serialize()), { signature: await r.sendRawTransaction(a, i) };
		} catch (t) {
			console.error(t);
			let n = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: e.method,
				address: this._account.address,
				error: n
			}), new H({
				code: "embedded_wallet_request_error",
				error: n,
				cause: t
			});
		}
	}
	async handleSignTransaction(e) {
		try {
			let t = await this._privyInternal.getAccessTokenInternal();
			if (!t) throw Error("Missing privy token. User must be logged in");
			await this.prepare(t);
			let { transaction: n } = e.params;
			return n instanceof Uint8Array ? { signedTransaction: await this.signSerializedTransaction(n, t) } : (await this.signTransactionObject(n, t), { signedTransaction: n });
		} catch (t) {
			console.error(t);
			let n = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: e.method,
				address: this._account.address,
				error: n
			}), new H({
				code: "embedded_wallet_request_error",
				error: n,
				cause: t
			});
		}
	}
	toJSON() {
		return `PrivyEmbeddedSolanaProvider { address: '${this._account.address}', request: [Function] }`;
	}
}, Ic = class extends Fc {
	_proxy;
	_entropyId;
	_entropyIdVerifier;
	_onNeedsRecovery;
	constructor({ proxy: e, entropyId: t, entropyIdVerifier: n, onNeedsRecovery: r, ...i }) {
		super(i), this._proxy = e, this._entropyId = t, this._entropyIdVerifier = n, this._onNeedsRecovery = r;
	}
	async prepare(e) {
		try {
			await this._proxy.connect({
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				accessToken: e
			});
		} catch (t) {
			let n = mc(t);
			if (n && this._account.recovery_method === "privy") await this._proxy.recover({
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				accessToken: e
			});
			else if (n && this._onNeedsRecovery) {
				let e;
				await new Promise(async (t, n) => {
					e = setTimeout(() => n(new H({
						code: "embedded_wallet_recovery_error",
						error: "User-owned recovery timed out"
					})), 12e4), await this._onNeedsRecovery?.({
						recoveryMethod: this._account.recovery_method,
						onRecovered: () => t(!0)
					});
				}).finally(() => clearTimeout(e));
			} else throw t;
		}
	}
	async signMessageRpc(e, t) {
		return (await this._proxy.rpcWallet({
			accessToken: t,
			request: e,
			chainType: "solana",
			hdWalletIndex: this._account.wallet_index,
			entropyId: this._entropyId,
			entropyIdVerifier: this._entropyIdVerifier
		})).response.data;
	}
	async signSerializedTransaction(e, t) {
		let { messageBytes: n, signerIndex: r } = Tc({
			transaction: e,
			address: this._account.address
		}), { signature: i } = await this.signMessageRpc({
			method: "signMessage",
			params: { message: S.base64.fromBytes(n) }
		}, t);
		return Ec({
			transaction: e,
			signerIndex: r,
			signature: S.base64.toBytes(i)
		});
	}
}, G;
async function Lc() {
	if (!G) {
		let { tempo: e, tempoModerato: t } = await import("./tempoChains-CJGgHPcv-BNgyz3kR.js");
		G = {
			tempo: e,
			tempoModerato: t
		};
	}
	return G;
}
function Rc() {
	return G !== void 0;
}
var zc = (e, t, n, r) => {
	let i = Number(e), a = t.find((e) => e.id === i);
	if (!a) throw new uc(`Unsupported chainId ${e}`, 4901);
	let o = Vc(a, n, r.appId);
	if (Bc(i)) {
		if (!G) throw new uc(`Tempo chains are not loaded for chainId ${e}; await loadTempoChains() first`, 4901);
		let t = i === re.id ? G.tempo : G.tempoModerato;
		return ee({
			transport: te(o),
			chain: t
		});
	}
	return ee({
		transport: te(o),
		chain: a
	});
};
function Bc(e) {
	return e === re.id || e === pe.id;
}
var Vc = (e, t, n) => {
	let r = e.id, i = Number(e.id), a;
	if (e.rpcUrls.privyWalletOverride && e.rpcUrls.privyWalletOverride.http[0]) a = e.rpcUrls.privyWalletOverride.http[0];
	else if (t.rpcUrls && t.rpcUrls[i]) a = t.rpcUrls[i];
	else if (e.rpcUrls.privy?.http[0]) {
		let t = new URL(e.rpcUrls.privy.http[0]);
		t.searchParams.append("privyAppId", n), a = t.toString();
	} else a = e.rpcUrls.public?.http[0] ? e.rpcUrls.public.http[0] : e.rpcUrls.default?.http[0];
	if (!a) throw new uc(`No RPC url found for ${r}`);
	return a;
};
function Hc({ currentRecoveryMethod: e, upgradeToRecoveryMethod: t }) {
	switch (e) {
		case "privy":
		case "user-passcode":
		case "recovery-encryption-key": return !0;
		case "icloud":
		case "google-drive":
			if (e === t) throw Error("Cannot upgrade to the existing cloud platform");
			return !0;
		default: throw Error("Unknown recovery method");
	}
}
var Uc = /* @__PURE__ */ new Set([
	"eth_sign",
	"personal_sign",
	"eth_signTypedData_v4",
	"csw_signUserOperation",
	"secp256k1_sign"
]), Wc = class extends gn {
	_privyInternal;
	_account;
	_chainId;
	_chains;
	_client;
	_clientReady;
	_appApi;
	_dataSuffixPlugin;
	constructor({ privyInternal: e, account: t, chains: n, chainId: r = n[0].id, appApi: i, dataSuffixPlugin: a }) {
		super(), this._privyInternal = e, this._account = t, this._chainId = r, this._chains = n, this.updateClient(i.appId), this._appApi = i, this._dataSuffixPlugin = a;
	}
	async request(e) {
		if (await this.awaitClientReady(), Uc.has(e.method)) return this.handleIFrameRpc(e);
		switch (e.method) {
			case "eth_accounts":
			case "eth_requestAccounts": return this._account.address ? [this._account.address] : [];
			case "eth_chainId": return `0x${this._chainId.toString(16)}`;
			case "wallet_switchEthereumChain": return this.handleSwitchEthereumChain(e);
			case "eth_estimateGas": return this.handleEstimateGas(e);
			case "eth_signTransaction": {
				let t = this.applyDataSuffix(e.params?.[0]);
				return this.handleSignTransaction(t);
			}
			case "eth_sendTransaction": {
				let t = this.applyDataSuffix(e.params?.[0]);
				return this.handleSendTransaction(t);
			}
			case "eth_populateTransactionRequest": {
				let t = e.params?.[0];
				return this.handlePopulateTransaction(t);
			}
			default: return this.handleJsonRpc(e);
		}
	}
	applyDataSuffix(e) {
		if (!this._dataSuffixPlugin || T(e)) return e;
		let t = typeof e.data == "string" ? e.data : "0x";
		return {
			...e,
			data: this._dataSuffixPlugin.appendDataSuffix({ data: t })
		};
	}
	async ensureChainId(e) {
		let t = {
			chainId: this._chainId,
			...e
		};
		return this.internalSwitchEthereumChain(t.chainId), await this.awaitClientReady(), t;
	}
	async awaitClientReady() {
		for (; this._clientReady;) {
			let e = this._clientReady;
			await e, this._clientReady === e && (this._clientReady = void 0);
		}
	}
	internalSwitchEthereumChain(e) {
		!e || Number(e) === this._chainId || (this._chainId = Number(e), this.updateClient(this._privyInternal.appId), this.emit("chainChanged", e));
	}
	updateClient(e) {
		let t = this._chainId, n = () => zc(t, this._chains, { rpcUrls: [] }, { appId: e });
		if (!Bc(t) || Rc()) {
			this._client = n(), this._clientReady = void 0;
			return;
		}
		let r = Lc().then(() => {
			this._chainId === t && (this._client = n());
		});
		this._clientReady = r, r.catch(() => {});
	}
	async handlePopulateTransaction(e) {
		let t = await this.ensureChainId(e);
		if (T(t)) {
			let e = Cn(t), n = wn(await this.requireTempoClient().prepareTransactionRequest({
				account: t.from ?? this._account.address,
				...e,
				nonce: e.nonce
			}), t.gasLimit);
			return {
				...t,
				...n,
				type: 118
			};
		}
		let n = yn(t), { gas: r, ...i } = await this._client.prepareTransactionRequest({
			account: t.from ?? this._account.address,
			...n
		});
		return {
			...i,
			gasLimit: r,
			type: vn[i.type],
			authorizationList: t.authorizationList
		};
	}
	async handleSignTransaction(e) {
		let t = { ...e };
		for (let e of Object.keys(t)) {
			let n = t[e];
			typeof n == "bigint" && (t[e] = m(n));
		}
		return T(t) && (t.calls = t.calls.map((e) => ({
			...e,
			value: typeof e.value == "bigint" ? m(e.value) : e.value
		}))), await this.handleIFrameRpc({
			method: "eth_signTransaction",
			params: [t]
		});
	}
	async handleSendTransaction(e) {
		let t = await this.handlePopulateTransaction(e), n = await this.handleSignTransaction(t);
		return await this.handleJsonRpc({
			method: "eth_sendRawTransaction",
			params: [n]
		});
	}
	async handleEstimateGas(e) {
		if (!e.params || !Array.isArray(e.params)) throw Error("Invalid params for eth_estimateGas");
		let t = e.params?.[0], n = await this.ensureChainId(t);
		if (T(n)) {
			let e = Cn(n);
			return await this.requireTempoClient().estimateGas({
				account: n.from ?? this._account.address,
				...e,
				nonce: e.nonce
			});
		}
		let r = yn(n);
		return await this._client.estimateGas({
			account: n.from ?? this._account.address,
			...r
		});
	}
	handleSwitchEthereumChain(e) {
		if (!e.params || !Array.isArray(e.params)) throw new dc(`Invalid params for ${e.method}`, 4200);
		let t;
		if (typeof e.params[0] == "string") t = e.params[0];
		else if ("chainId" in e.params[0] && typeof e.params[0].chainId == "string") t = e.params[0].chainId;
		else throw new dc(`Invalid params for ${e.method}`, 4200);
		this.internalSwitchEthereumChain(t);
	}
	async handleIFrameRpc(e) {
		try {
			let t = await this._privyInternal.getAccessTokenInternal();
			if (!t) throw Error("Missing privy token. User must be logged in");
			return await this.signWithWallet(e, t);
		} catch (t) {
			console.error(t);
			let n = t instanceof Error ? t.message : "Unable to make wallet request";
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_rpc_failed", {
				method: e.method,
				address: this._account.address,
				error: n
			}), new H({
				code: "embedded_wallet_request_error",
				error: n,
				cause: t
			});
		}
	}
	async handleJsonRpc(e) {
		return this._client.request(e);
	}
	requireTempoClient() {
		if (!Bc(this._chainId)) throw new dc(`Cannot send a Tempo (type 118) transaction on chain ${this._chainId}`, 4901);
		return this._client;
	}
	toJSON() {
		return `PrivyEIP1193Provider { address: '${this._account.address}', chainId: ${this._chainId}, request: [Function] }`;
	}
}, Gc = class extends Wc {
	_walletProxy;
	_entropyId;
	_entropyIdVerifier;
	_onNeedsRecovery;
	constructor({ walletProxy: e, entropyId: t, entropyIdVerifier: n, onNeedsRecovery: r, ...i }) {
		super(i), this._walletProxy = e, this._entropyId = t, this._entropyIdVerifier = n, this._onNeedsRecovery = r;
	}
	async signWithWallet(e, t) {
		try {
			await this._walletProxy.connect({
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				accessToken: t
			});
		} catch (e) {
			let n = mc(e);
			if (n && this._account.recovery_method === "privy") await this._walletProxy.recover({
				entropyId: this._entropyId,
				entropyIdVerifier: this._entropyIdVerifier,
				accessToken: t
			});
			else if (n && this._onNeedsRecovery) {
				let e;
				await new Promise(async (t, n) => {
					e = setTimeout(() => n(new H({
						code: "embedded_wallet_recovery_error",
						error: "User-owned recovery timed out"
					})), 12e4), await this._onNeedsRecovery?.({
						recoveryMethod: this._account.recovery_method,
						onRecovered: () => t(!0)
					});
				}).finally(() => clearTimeout(e));
			} else throw e;
		}
		return (await this._walletProxy.rpcWallet({
			accessToken: t,
			request: e,
			entropyId: this._entropyId,
			entropyIdVerifier: this._entropyIdVerifier,
			hdWalletIndex: this._account.wallet_index,
			chainType: "ethereum"
		})).response.data;
	}
};
async function Kc(e, t) {
	let n;
	if (t instanceof Uint8Array) n = S.base64.fromBytes(t);
	else {
		let e = (0, Tn.default)(t);
		if (e === void 0) throw new H({
			error: "Failed to prepare the payload for signing",
			code: "invalid_input"
		});
		n = S.base64.fromBytes(S.utf8.toBytes(e));
	}
	let { signature: r } = await e({ message: n });
	return { signature: r };
}
var qc = "privy-request-expiry", Jc = 18e5;
async function K(e, t, { wallet_id: n, headers: r, ...i }) {
	let a = e.getCompiledPath(an, { params: { wallet_id: n } }), o = String(Date.now() + Jc), { signature: s } = await Kc(t, {
		version: 1,
		url: a,
		method: an.method,
		headers: {
			"privy-app-id": e.app.appId,
			[qc]: o
		},
		body: { ...i }
	});
	if (Date.now() > Number(o)) throw new H({
		error: "Wallet request expired before it could be sent. Please try again.",
		code: "embedded_wallet_request_expired"
	});
	return await e.fetchPrivyRoute(an, {
		body: i,
		params: { wallet_id: n },
		headers: {
			"privy-authorization-signature": s,
			[qc]: o,
			...r ?? {}
		}
	});
}
function Yc(e) {
	return T(e) ? Zc(e) : Xc(e);
}
function Xc(e) {
	return {
		from: e.from,
		to: e.to ?? void 0,
		nonce: q(e.nonce),
		chain_id: q(e.chainId),
		data: tl(e.data),
		value: q(e.value),
		type: rl(e.type),
		gas_limit: q(e.gasLimit ?? e.gas),
		gas_price: q(e.gasPrice),
		max_fee_per_gas: q(e.maxFeePerGas),
		max_priority_fee_per_gas: q(e.maxPriorityFeePerGas),
		authorization_list: e.authorizationList?.map((e) => {
			let t = e.yParity ?? (e.v === void 0 ? 0 : Number(e.v) - 27);
			if (t !== 0 && t !== 1) throw Error("EIP-7702 authorizations require a valid yParity value");
			return {
				contract: e.address,
				chain_id: al(e.chainId, "chainId"),
				nonce: al(e.nonce, "nonce"),
				r: e.r,
				s: e.s,
				y_parity: t
			};
		})
	};
}
function Zc(e) {
	return {
		type: 118,
		from: e.from,
		chain_id: q(e.chainId),
		nonce: q(e.nonce),
		nonce_key: q(e.nonceKey),
		gas_limit: q(e.gasLimit),
		max_fee_per_gas: q(e.maxFeePerGas),
		max_priority_fee_per_gas: q(e.maxPriorityFeePerGas),
		fee_token: e.feeToken,
		valid_after: q(e.validAfter),
		valid_before: q(e.validBefore),
		fee_payer_signature: $c(e.feePayerSignature),
		access_list: Qc(e.accessList),
		calls: e.calls.map((e) => ({
			to: e.to,
			data: e.data,
			value: q(e.value)
		}))
	};
}
function Qc(e) {
	if (e) return Array.isArray(e) ? e.map((e) => "address" in e ? {
		address: e.address,
		storage_keys: [...e.storageKeys]
	} : {
		address: e[0],
		storage_keys: [...e[1]]
	}) : Object.entries(e).map(([e, t]) => ({
		address: e,
		storage_keys: [...t]
	}));
}
function $c(e) {
	if (!e) return;
	let t = el(e);
	if (t !== 0 && t !== 1) throw Error("Tempo fee payer signatures require a valid yParity value");
	return {
		r: e.r,
		s: e.s,
		y_parity: t
	};
}
function el(e) {
	if (e.yParity !== void 0) return e.yParity;
	if (e.v !== void 0) return Number(e.v) - 27;
}
function tl(e) {
	if (e !== void 0) return typeof e == "string" ? qs(e) : Ks(Uint8Array.from(e));
}
var nl = [
	0,
	2,
	4
];
function rl(e) {
	if (e == null) return;
	let t = Number(e);
	if (!il(t)) throw Error(`Invalid transaction type: expected ${nl.join(", ")} as a number or hex string, got "${e}".`);
	return t;
}
function il(e) {
	return nl.includes(e);
}
function q(e) {
	if (typeof e == "number" || typeof e == "bigint") return `0x${BigInt(e).toString(16)}`;
	if (typeof e == "string") {
		if (Gs(e)) return e;
		throw Error(`Invalid quantity string: expected a hex-prefixed value (0x…), got "${e}". Use a number, bigint, or hex string instead.`);
	}
}
function al(e, t) {
	let n = q(e);
	if (n === void 0) throw Error(`EIP-7702 authorization ${t} is required`);
	return n;
}
function ol(e) {
	return typeof e == "string" && (e = JSON.parse(e)), {
		types: e.types,
		primary_type: String(e.primaryType),
		domain: e.domain,
		message: e.message
	};
}
async function sl({ context: e, account: t, rpcRequest: n }) {
	switch (n.chainType) {
		case "ethereum": return cl({
			context: e,
			account: t,
			rpcRequest: n.request
		});
		case "solana": return ll({
			context: e,
			account: t,
			rpcRequest: n.request
		});
	}
}
async function cl({ context: e, account: t, rpcRequest: n }) {
	switch (n.method) {
		case "personal_sign": {
			let [r] = n.params, i = await K(e, e.signRequest, {
				chain_type: "ethereum",
				method: "personal_sign",
				wallet_id: t.id,
				params: r.startsWith("0x") ? {
					message: r.slice(2),
					encoding: "hex"
				} : {
					message: r,
					encoding: "utf-8"
				}
			});
			if (i.method !== "personal_sign") throw Error("Unable to sign message");
			return { data: i.data.signature };
		}
		case "eth_signTransaction": {
			let [r] = n.params, i = await K(e, e.signRequest, {
				chain_type: "ethereum",
				method: "eth_signTransaction",
				wallet_id: t.id,
				params: { transaction: Yc(r) }
			});
			if (i.method !== "eth_signTransaction") throw Error("Unable to sign transaction");
			return { data: i.data.signed_transaction };
		}
		case "eth_signTypedData_v4": {
			let [, r] = n.params, i = await K(e, e.signRequest, {
				chain_type: "ethereum",
				method: n.method,
				wallet_id: t.id,
				params: { typed_data: ol(r) }
			});
			if (i.method !== "eth_signTypedData_v4") throw Error("Unable to sign typed data");
			return { data: i.data.signature };
		}
		case "eth_sign": {
			let [, r] = n.params, i = await K(e, e.signRequest, {
				chain_type: "ethereum",
				method: "secp256k1_sign",
				wallet_id: t.id,
				params: { hash: qs(r) }
			});
			if (i.method !== "secp256k1_sign") throw Error("Unable to sign message");
			return { data: i.data.signature };
		}
		case "secp256k1_sign": {
			let [r] = n.params, i = await K(e, e.signRequest, {
				chain_type: "ethereum",
				method: "secp256k1_sign",
				wallet_id: t.id,
				params: { hash: qs(r) }
			});
			if (i.method !== "secp256k1_sign") throw Error("Unable to sign message");
			return { data: i.data.signature };
		}
		case "csw_signUserOperation":
		case "eth_sendTransaction":
		case "eth_populateTransactionRequest": throw Error(`This wallet does not support the method: ${n.method}`);
	}
}
async function ll({ context: e, account: t, rpcRequest: n }) {
	switch (n.method) {
		case "signMessage": {
			let { message: r } = n.params, i = await K(e, e.signRequest, {
				chain_type: "solana",
				method: "signMessage",
				wallet_id: t.id,
				params: {
					message: r,
					encoding: "base64"
				}
			});
			if (i.method !== "signMessage") throw Error("Unable to sign message");
			return { data: i.data.signature };
		}
		case "signTransaction": {
			let { transaction: r } = n.params, i = await K(e, e.signRequest, {
				chain_type: "solana",
				method: "signTransaction",
				wallet_id: t.id,
				params: {
					transaction: r,
					encoding: "base64"
				}
			});
			if (i.method !== "signTransaction") throw Error("Unable to sign transaction");
			return { data: i.data.signed_transaction };
		}
	}
}
var ul = async ({ callback: e, onMfaEnrollmentRequired: t, onMfaVerificationRequired: n }) => {
	let r = !1, i = !1;
	for (;;) try {
		return await e();
	} catch (e) {
		if (!(e instanceof V)) throw e;
		if (e.code === En.MISSING_MFA_ENROLLMENT) {
			if (!t || r) throw e;
			r = !0;
			let { user: n } = await t({ error: e });
			if (!n?.mfa_methods.length) throw e;
			continue;
		}
		if (e.code === En.MFA_REQUIRED) {
			if (!n || i) throw e;
			i = !0, await n({ error: e });
			continue;
		}
		throw e;
	}
}, dl = class extends Fc {
	_app;
	_signRequest;
	_onMfaEnrollmentRequired;
	_onMfaVerificationRequired;
	constructor({ app: e, signRequest: t, onMfaEnrollmentRequired: n, onMfaVerificationRequired: r, ...i }) {
		super(i), this._app = e, this._signRequest = t, this._onMfaEnrollmentRequired = n, this._onMfaVerificationRequired = r;
	}
	async prepare() {}
	async signMessageRpc(e) {
		return { signature: await this.signWithWallet(e) };
	}
	async signSerializedTransaction(e) {
		let t = await this.signWithWallet({
			method: "signTransaction",
			params: { transaction: S.base64.fromBytes(e) }
		});
		return new Uint8Array(S.base64.toBytes(t));
	}
	async signWithWallet(e) {
		return await ul({
			callback: async () => {
				let { data: t } = await sl({
					context: {
						app: this._app,
						fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
						getCompiledPath: (...e) => this._privyInternal.getPath(...e),
						signRequest: this._signRequest
					},
					account: this._account,
					rpcRequest: {
						chainType: "solana",
						request: e
					}
				});
				return t;
			},
			onMfaEnrollmentRequired: this._onMfaEnrollmentRequired,
			onMfaVerificationRequired: this._onMfaVerificationRequired
		});
	}
}, fl = class extends Wc {
	_signRequest;
	_onMfaEnrollmentRequired;
	_onMfaVerificationRequired;
	constructor({ signRequest: e, onMfaEnrollmentRequired: t, onMfaVerificationRequired: n, ...r }) {
		super(r), this._signRequest = e, this._onMfaEnrollmentRequired = t, this._onMfaVerificationRequired = n;
	}
	async signWithWallet(e) {
		return await ul({
			callback: async () => {
				let { data: t } = await sl({
					context: {
						app: this._appApi,
						fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
						getCompiledPath: (...e) => this._privyInternal.getPath(...e),
						signRequest: this._signRequest
					},
					account: this._account,
					rpcRequest: {
						chainType: "ethereum",
						request: e
					}
				});
				return t;
			},
			onMfaEnrollmentRequired: this._onMfaEnrollmentRequired,
			onMfaVerificationRequired: this._onMfaVerificationRequired
		});
	}
};
async function pl(e, { request: t, headers: n }) {
	return await e.fetchPrivyRoute(rn, {
		body: t,
		headers: n
	});
}
async function ml({ context: e, chainType: t, idempotencyKey: n }) {
	return { wallet: await pl(e, {
		request: {
			chain_type: t,
			owner_id: void 0
		},
		headers: n ? { "privy-idempotency-key": n } : void 0
	}) };
}
var hl = (e) => e.type === "wallet" && e.wallet_client_type === "privy" && e.connector_type === "embedded", gl = class {
	_privyInternal;
	_proxy;
	_chains = Array.from(me);
	_mfa;
	_mfaPromises;
	_appApi;
	_dataSuffixPlugin;
	_signRequest = (e) => this.signWithUserSigner(e);
	constructor(e, t, n, r, i, a, o) {
		if (this._privyInternal = e, t && (this._proxy = new wc(t, i), r.setProxy(this._proxy)), n) {
			let e = le(n);
			this._chains = e;
		}
		this._mfa = r, this._mfaPromises = i, this._appApi = a, this._dataSuffixPlugin = o;
	}
	setMessagePoster(e) {
		this._proxy ? this._proxy.retarget(e) : (this._proxy = new wc(e, this._mfaPromises), this._mfa.setProxy(this._proxy));
	}
	async signWithUserSigner(e) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		let t = await this._privyInternal.getAccessTokenInternal();
		if (!t) throw new H({
			error: "User must be logged in to sign a message with the user signer",
			code: "user_signer_sign_error"
		});
		let { signature: n } = await this._proxy.signWithUserSigner({
			accessToken: t,
			message: e.message
		});
		return { signature: n };
	}
	async add(e) {
		let t;
		if (this._privyInternal.config?.embedded_wallet_config.mode === "user-controlled-server-wallets-only") t = (await ml({
			context: {
				app: this._appApi,
				fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
				getCompiledPath: (...e) => this._privyInternal.getPath(...e)
			},
			chainType: e.chainType
		})).wallet.address;
		else {
			if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
			if (!e.entropyId) throw new H({
				error: "Missing entropy details for wallet creation",
				code: "embedded_wallet_creation_error"
			});
			let n = await this._privyInternal.getAccessTokenInternal();
			if (!n) throw new H({
				error: "User must be logged in to create an embedded wallet",
				code: "embedded_wallet_creation_error"
			});
			t = (await this._proxy.addWallet({
				accessToken: n,
				...e
			})).address;
		}
		let { user: n } = await this._privyInternal.refreshSession();
		return {
			user: n,
			account: n.linked_accounts.filter(hl).find((n) => n.chain_type === e.chainType && ie(n.address, t))
		};
	}
	async getBitcoinProvider({ wallet: e, entropyId: t, entropyIdVerifier: n, recoveryPassword: r, recoveryAccessToken: i, recoverySecretOverride: a }) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		if (!await this._privyInternal.getAccessTokenInternal()) throw Error("User must be logged in to create an embedded wallet");
		return W(e) || await this._load({
			entropyId: t,
			entropyIdVerifier: n,
			wallet: e,
			recoveryPassword: r,
			recoveryAccessToken: i,
			recoverySecretOverride: a
		}), new nc({
			account: e,
			privyInternal: this._privyInternal,
			proxy: this._proxy,
			entropyId: t,
			entropyIdVerifier: n
		});
	}
	async create(e) {
		return (await this.createEthereumWallet(e)).user;
	}
	async createEthereumWallet({ password: e, recoveryMethod: t, recoveryToken: n, recoveryKey: r, recoverySecretOverride: i, iCloudRecordNameOverride: a, solanaAccount: o, skipCallbacks: s, idempotencyKey: c }) {
		let l;
		if (this._privyInternal.config?.embedded_wallet_config.mode === "user-controlled-server-wallets-only") {
			if (t && !t.startsWith("privy")) throw new H({
				error: "User-controlled server wallets do not support custom recovery methods",
				code: "embedded_wallet_creation_error"
			});
			l = (await ml({
				context: {
					app: this._appApi,
					fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
					getCompiledPath: (...e) => this._privyInternal.getPath(...e)
				},
				chainType: "ethereum",
				idempotencyKey: c
			})).wallet.address;
		} else {
			if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
			let s;
			if (s = t || (e ? "user-passcode" : "privy"), e && typeof e != "string") throw Error("Invalid recovery password, must be a string");
			if (s === "privy" && this._privyInternal.config?.embedded_wallet_config.require_user_password_on_create) throw Error("Password not provided yet is required by App configuration");
			let c = await this._privyInternal.getAccessTokenInternal();
			if (!c) throw Error("User must be logged in to create an embedded wallet");
			let { address: u } = await this._proxy.create({
				accessToken: c,
				recoveryMethod: s,
				recoveryKey: r,
				recoveryPassword: e,
				recoveryAccessToken: n,
				recoverySecretOverride: i,
				iCloudRecordNameOverride: a,
				solanaAddress: o?.address
			});
			if (!u) throw Error("Failed to create wallet");
			l = u;
		}
		return this._refreshSessionWithWallet({
			address: l,
			chainType: "ethereum",
			skipCallbacks: s
		});
	}
	async importWallet({ privateKey: e, chainType: t, additionalSigners: n }) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		let r = this._privyInternal.config?.embedded_wallet_config.mode === "user-controlled-server-wallets-only" ? "tee" : "on-device";
		if (n && r === "on-device") throw new H({
			error: "Specifying additionalSigners is only supported for TEE execution and this app uses on-device execution. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide",
			code: "invalid_input"
		});
		let i = await this._privyInternal.getAccessTokenInternal();
		if (!i) throw new H({
			error: "User must be logged in to import an embedded wallet",
			code: "embedded_wallet_before_logged_in"
		});
		let { address: a } = await this._proxy.importWallet({
			accessToken: i,
			privateKey: e,
			chainType: t,
			mode: r,
			additionalSigners: n
		});
		if (!a) throw new H({
			error: "Failed to import wallet",
			code: "embedded_wallet_creation_error"
		});
		let { session_update_action: o, ...s } = await this._privyInternal.refreshSession();
		return {
			address: a,
			user: s
		};
	}
	async createSolana(e) {
		return (await this.createSolanaWallet(e)).user;
	}
	async createSolanaWallet(e) {
		let t;
		if (this._privyInternal.config?.embedded_wallet_config.mode === "user-controlled-server-wallets-only") t = (await ml({
			context: {
				app: this._appApi,
				fetchPrivyRoute: (...e) => this._privyInternal.fetch(...e),
				getCompiledPath: (...e) => this._privyInternal.getPath(...e)
			},
			chainType: "solana",
			idempotencyKey: e?.idempotencyKey
		})).wallet.address;
		else {
			if (!this._proxy) throw new H({
				error: "Embedded wallet proxy not initialized",
				code: "embedded_wallet_creation_error"
			});
			let n = await this._privyInternal.getAccessTokenInternal();
			if (!n) throw new H({
				error: "User must be logged in to create an embedded wallet",
				code: "embedded_wallet_creation_error"
			});
			e?.ethereumAccount && await this.getProvider(e.ethereumAccount);
			let { publicKey: r } = await this._proxy.createSolana({
				accessToken: n,
				ethereumAddress: e?.ethereumAccount?.address
			});
			if (!r) throw new H({
				error: "Failed to create wallet",
				code: "embedded_wallet_creation_error"
			});
			t = r;
		}
		return this._refreshSessionWithWallet({
			address: t,
			chainType: "solana"
		});
	}
	async delegateWallets({ delegatedWallets: e, rootWallet: t }) {
		if (!this._proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_creation_error"
		});
		let n = await this._privyInternal.getAccessTokenInternal();
		if (!n) throw new H({
			error: "User must be logged in to create an embedded wallet",
			code: "embedded_wallet_creation_error"
		});
		await this._proxy.delegateWallets({
			accessToken: n,
			delegatedWallets: e,
			rootWallet: t
		});
	}
	async getProvider(e, t, n, r, i, a, o) {
		if (W(e)) return new fl({
			account: e,
			privyInternal: this._privyInternal,
			chains: this._chains,
			signRequest: this._signRequest,
			appApi: this._appApi,
			dataSuffixPlugin: this._dataSuffixPlugin,
			onMfaEnrollmentRequired: a,
			onMfaVerificationRequired: o
		});
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		return await this._load({
			wallet: e,
			entropyId: e.address,
			entropyIdVerifier: "ethereum-address-verifier",
			recoveryPassword: t,
			recoveryKey: i,
			recoveryAccessToken: n,
			recoverySecretOverride: r
		}), new Gc({
			account: e,
			entropyId: e.address,
			entropyIdVerifier: "ethereum-address-verifier",
			privyInternal: this._privyInternal,
			chains: this._chains,
			walletProxy: this._proxy,
			appApi: this._appApi,
			dataSuffixPlugin: this._dataSuffixPlugin
		});
	}
	async getEthereumProvider({ wallet: e, entropyId: t, entropyIdVerifier: n, recoveryPassword: r, recoveryAccessToken: i, recoverySecretOverride: a, recoveryKey: o, onNeedsRecovery: s, onMfaEnrollmentRequired: c, onMfaVerificationRequired: l }) {
		if (!await this._privyInternal.getAccessTokenInternal()) throw Error("User must be logged in to create an embedded wallet");
		if (W(e)) return new fl({
			account: e,
			privyInternal: this._privyInternal,
			chains: this._chains,
			signRequest: this._signRequest,
			appApi: this._appApi,
			dataSuffixPlugin: this._dataSuffixPlugin,
			onMfaEnrollmentRequired: c,
			onMfaVerificationRequired: l
		});
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		return (!s || r || i || a || o) && await this._load({
			entropyId: t,
			entropyIdVerifier: n,
			wallet: e,
			recoveryPassword: r,
			recoveryAccessToken: i,
			recoverySecretOverride: a,
			recoveryKey: o
		}), new Gc({
			account: e,
			entropyId: t,
			entropyIdVerifier: "ethereum-address-verifier",
			privyInternal: this._privyInternal,
			chains: this._chains,
			walletProxy: this._proxy,
			onNeedsRecovery: s,
			appApi: this._appApi,
			dataSuffixPlugin: this._dataSuffixPlugin
		});
	}
	async getSolanaProvider(e, t, n, r, i, a, o, s, c) {
		if (W(e)) return new dl({
			account: e,
			privyInternal: this._privyInternal,
			signRequest: this._signRequest,
			app: this._appApi,
			onMfaEnrollmentRequired: s,
			onMfaVerificationRequired: c
		});
		if (!this._proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return (!o || r || i || a) && await this._load({
			wallet: e,
			entropyId: t,
			entropyIdVerifier: n,
			recoveryPassword: r,
			recoveryAccessToken: i,
			recoverySecretOverride: a
		}), new Ic({
			account: e,
			privyInternal: this._privyInternal,
			proxy: this._proxy,
			entropyId: t,
			entropyIdVerifier: n,
			onNeedsRecovery: o
		});
	}
	async setRecovery(e) {
		let { wallet: t, ...n } = e;
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		if (W(t)) throw new H({
			error: "This wallet does not support setting recovery methods",
			code: "unsupported_recovery_method"
		});
		Hc({
			currentRecoveryMethod: t.recovery_method,
			upgradeToRecoveryMethod: n.recoveryMethod === "icloud-native" ? "icloud" : n.recoveryMethod
		}), await this._load(t.chain_type === "solana" ? {
			wallet: t,
			entropyId: t.address,
			entropyIdVerifier: "solana-address-verifier"
		} : {
			wallet: t,
			entropyId: t.address,
			entropyIdVerifier: "ethereum-address-verifier"
		});
		let r = await this._privyInternal.getAccessTokenInternal();
		if (!r) throw Error("User must be logged in to interact with embedded wallets");
		let i = t.recovery_method;
		this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_set_recovery_started", {
			address: t.address,
			target_recovery_method: n.recoveryMethod,
			existing_recovery_method: i
		});
		try {
			let e;
			if (n.recoveryMethod === "user-passcode") e = {
				recoveryMethod: "user-passcode",
				recoveryPassword: n.password
			};
			else if (n.recoveryMethod === "google-drive") e = {
				recoveryMethod: "google-drive",
				recoveryAccessToken: n.recoveryAccessToken
			};
			else if (n.recoveryMethod === "icloud") e = {
				recoveryMethod: "icloud",
				recoveryAccessToken: n.recoveryAccessToken
			};
			else if (n.recoveryMethod === "icloud-native") e = {
				recoveryMethod: "icloud-native",
				iCloudRecordNameOverride: n.iCloudRecordNameOverride,
				recoverySecretOverride: n.recoverySecretOverride
			};
			else if (n.recoveryMethod === "recovery-encryption-key") e = {
				recoveryMethod: "recovery-encryption-key",
				recoveryKey: n.recoveryKey
			};
			else if (n.recoveryMethod === "privy") e = { recoveryMethod: "privy" };
			else throw Error(`Unknown recovery method: ${n.recoveryMethod}`);
			await this._proxy.setRecovery({
				accessToken: r,
				entropyId: t.address,
				entropyIdVerifier: t.chain_type === "solana" ? "solana-address-verifier" : "ethereum-address-verifier",
				...e
			}), this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_set_recovery_completed", {
				address: t.address,
				target_recovery_method: n.recoveryMethod,
				existing_recovery_method: i
			});
			let { user: a } = await this._privyInternal.refreshSession();
			return {
				user: a,
				provider: t.chain_type === "ethereum" ? new Gc({
					account: t,
					entropyId: t.address,
					entropyIdVerifier: "ethereum-address-verifier",
					privyInternal: this._privyInternal,
					chains: this._chains,
					walletProxy: this._proxy,
					appApi: this._appApi,
					dataSuffixPlugin: this._dataSuffixPlugin
				}) : null
			};
		} catch (e) {
			throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_set_recovery_failed", {
				address: t.address,
				recovery_method: t.recovery_method,
				error: e instanceof Error ? e.message : "Unable to recover wallet"
			}), e;
		}
	}
	getURL() {
		return this._buildURL(this._privyInternal.caid);
	}
	async getURLAsync() {
		return this._buildURL(await this._privyInternal.getClientAnalyticsId());
	}
	_buildURL(e) {
		let t = new URL(`${this._privyInternal.baseUrl}/apps/${this._privyInternal.appId}/embedded-wallets`);
		return e && t.searchParams.append("caid", e), this._privyInternal.appClientId && t.searchParams.append("client_id", this._privyInternal.appClientId), t.href;
	}
	get chains() {
		return this._chains;
	}
	onMessage(e) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		return this._proxy.handleEmbeddedWalletMessages(e);
	}
	reload() {
		this._proxy ? this._proxy.reload() : this._privyInternal.logger.warn("Attempted to reload proxy before initialized");
	}
	onBackground() {
		this._proxy?.onBackground();
	}
	async ping(e) {
		try {
			if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
			return await this._proxy.ping(e), !0;
		} catch (e) {
			return this._privyInternal.logger.debug(e), !1;
		}
	}
	async _load({ entropyId: e, entropyIdVerifier: t, wallet: n, recoveryPassword: r, recoveryKey: i, recoveryAccessToken: a, recoverySecretOverride: o }) {
		if (!this._proxy) throw Error("Embedded wallet proxy not initialized");
		let s = await this._privyInternal.getAccessTokenInternal();
		if (!s) throw Error("User must be logged in to interact with embedded wallets");
		try {
			return await this._proxy.connect({
				accessToken: s,
				entropyId: e,
				entropyIdVerifier: t
			}), e;
		} catch (c) {
			if (mc(c)) {
				try {
					if (n.recovery_method === "privy") {
						this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
							address: n.address,
							recovery_method: n.recovery_method
						});
						let r = await this._proxy.recover({
							accessToken: s,
							entropyId: e,
							entropyIdVerifier: t
						});
						return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
							address: n.address,
							recovery_method: n.recovery_method
						}), r.entropyId;
					}
					if (n.recovery_method === "user-passcode" && r) {
						this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
							address: n.address,
							recovery_method: n.recovery_method
						});
						let i = await this._proxy.recover({
							accessToken: s,
							recoveryPassword: r,
							entropyId: e,
							entropyIdVerifier: t
						});
						return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
							address: n.address,
							recovery_method: n.recovery_method
						}), i.entropyId;
					}
					if (["google-drive", "icloud"].includes(n.recovery_method) && a) {
						this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
							address: n.address,
							recovery_method: n.recovery_method
						});
						let r = await this._proxy.recover({
							accessToken: s,
							recoveryAccessToken: a,
							entropyId: e,
							entropyIdVerifier: t
						});
						return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
							address: n.address,
							recovery_method: n.recovery_method
						}), r.entropyId;
					}
					if (n.recovery_method === "icloud" && o) {
						this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
							address: n.address,
							recovery_method: "icloud-native"
						});
						let r = await this._proxy.recover({
							accessToken: s,
							recoverySecretOverride: o,
							entropyId: e,
							entropyIdVerifier: t
						});
						return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
							address: n.address,
							recovery_method: "icloud-native"
						}), r.entropyId;
					}
					if (n.recovery_method === "recovery-encryption-key" && i) {
						this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_started", {
							address: n.address,
							recovery_method: n.recovery_method
						});
						let r = await this._proxy.recover({
							accessToken: s,
							recoveryKey: i,
							entropyId: e,
							entropyIdVerifier: t
						});
						return this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_completed", {
							address: n.address,
							recovery_method: n.recovery_method
						}), r.entropyId;
					}
				} catch (t) {
					throw this._privyInternal.createAnalyticsEvent("embedded_wallet_sdk_recovery_failed", {
						address: n.address,
						recovery_method: n.recovery_method,
						error: t instanceof Error ? t.message : `Unable to recover wallet: ${e}`
					}), t;
				}
				throw c;
			}
			throw c;
		}
	}
	async _refreshSessionWithWallet({ address: e, chainType: t, skipCallbacks: n = !1 }) {
		let r = (n) => n.linked_accounts.find((n) => hl(n) && n.chain_type === t && ie(n.address, e)), { session_update_action: i, ...a } = await this._privyInternal.refreshSession(n), o = r(a.user);
		if (o) return {
			user: a,
			wallet: o
		};
		let { user: s, identity_token: c } = await this._privyInternal.fetch(nn, {});
		await this._privyInternal.session.storeIdentityToken(c), n || this._privyInternal.callbacks?.setUser?.(s);
		let l = r(s);
		if (!l) throw new H({
			code: "embedded_wallet_creation_error",
			error: "Created wallet not found on the user"
		});
		return {
			user: {
				...a,
				user: s,
				identity_token: c ?? void 0
			},
			wallet: l
		};
	}
}, _l = class extends gn {
	rootPromise;
	submitPromise;
	constructor() {
		super(), this.rootPromise = { current: null }, this.submitPromise = { current: null };
	}
}, vl = [
	"chrome-extension:",
	"moz-extension:",
	"safari-web-extension:"
], yl = !1, bl = () => {
	if (yl) return !0;
	try {
		let e = globalThis, t = e.chrome?.runtime?.id ?? e.browser?.runtime?.id, n = e.location?.protocol;
		yl = typeof t == "string" && t.length > 0 || typeof n == "string" && vl.includes(n);
	} catch {
		yl = !0;
	}
	return yl;
}, J = {
	get(e) {
		return Pn.get(e);
	},
	set(e, t, n) {
		bl() || Pn.set(e, t, n);
	},
	remove(e) {
		Pn.remove(e);
	}
}, xl = ({ useServerCookies: e, cookieWriteBehavior: t }) => e || t === "never" ? !1 : !bl(), Sl = "privy:active-user", Cl = "privy:saved-users", wl = (e) => e ? `privy:${e}:token` : "privy:token", Y = (e) => e ? `privy:${e}:pat` : "privy:pat", Tl = (e) => e ? `privy:${e}:refresh_token` : "privy:refresh_token", El = (e) => e ? `privy:${e}:id-token` : "privy:id-token", Dl = (e) => e ? `privy-${e}-token` : "privy-token", Ol = (e) => e ? `privy-${e}-refresh-token` : "privy-refresh-token", kl = (e) => e ? `privy-${e}-id-token` : "privy-id-token", Al = (e) => e ? `privy-${e}-session` : "privy-session", jl = Promise.allSettled.bind(Promise) ?? ((e) => Promise.all(e.map((e) => e.then((e) => ({
	status: "fulfilled",
	value: e
})).catch((e) => ({
	status: "rejected",
	reason: e
}))))), Ml = [
	"storage_cleared",
	"token_cleared",
	"refresh_token_cleared",
	"identity_token_cleared",
	"token_stored",
	"refresh_token_stored",
	"identity_token_stored",
	"oauth_tokens_granted",
	"error_storing_tokens"
], Nl = class extends gn {
	static events = Ml;
	_storage;
	_isUsingServerCookies = !1;
	_cookieWriteBehavior;
	GUEST_CREDENTIAL_STORAGE_KEY;
	_setStoredUsers;
	_hasEmittedStoredUsers = !1;
	constructor(e) {
		super(), this._storage = e.storage, this._isUsingServerCookies = e.isUsingServerCookies, this._cookieWriteBehavior = e.cookieWriteBehavior, this.GUEST_CREDENTIAL_STORAGE_KEY = `privy:guest:${e.appId}`, this._setStoredUsers = e.setStoredUsers;
	}
	set isUsingServerCookies(e) {
		this._isUsingServerCookies = e;
	}
	shouldWriteCookies() {
		return xl({
			useServerCookies: this._isUsingServerCookies,
			cookieWriteBehavior: this._cookieWriteBehavior
		});
	}
	writeCookie(e, t, n) {
		this.shouldWriteCookies() && J.set(e, t, n);
	}
	setStoredUsersCallback(e) {
		this._setStoredUsers = e, this.getSavedUserIds().then((e) => {
			this._hasEmittedStoredUsers || this._setStoredUsers?.({ users: e.map((e) => ({ id: e })) });
		});
	}
	async getCustomerAccessToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(wl(e));
		try {
			return typeof t == "string" ? new U(t).value : null;
		} catch (e) {
			return console.error(e), await this.destroyLocalState({ reason: "getToken_error" }), null;
		}
	}
	async getPrivyAccessToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(Y(e));
		try {
			return typeof t == "string" ? new U(t).value : null;
		} catch (e) {
			return console.error(e), await this.destroyLocalState({ reason: "getToken_error" }), null;
		}
	}
	async getRefreshToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(Tl(e));
		return typeof t == "string" ? t : null;
	}
	async getIdentityToken() {
		let e = await this.getActiveUserId(), t = await this._storage.get(El(e));
		return typeof t == "string" ? t : null;
	}
	async mightHaveServerCookies() {
		try {
			let e = await this.getActiveUserId(), t = J.get(Al(e));
			if (t !== void 0 && t.length > 0) return !0;
			let n = J.get(Al(null));
			return n !== void 0 && n.length > 0;
		} catch (e) {
			console.error(e);
		}
		return !1;
	}
	async hasRefreshCredentials(e, t) {
		return await this.mightHaveServerCookies() || typeof e == "string" && typeof t == "string";
	}
	tokenIsActive(e) {
		if (!e) return !1;
		let t = U.parse(e);
		return t !== null && !t.isExpired(30);
	}
	async destroyLocalState(e) {
		let t = await this.getActiveUserId(), n = [
			this._storage.del(wl(null)),
			this._storage.del(Y(null)),
			this._storage.del(Tl(null)),
			this._storage.del(El(null)),
			this._storage.del(this.GUEST_CREDENTIAL_STORAGE_KEY),
			this._storage.del(Sl)
		];
		t && n.push(this._storage.del(wl(t)), this._storage.del(Y(t)), this._storage.del(Tl(t)), this._storage.del(El(t)), this.removeSavedUserId(t)), await jl(n), J.remove(Dl(null)), J.remove(Ol(null)), J.remove(kl(null)), J.remove(Al(null)), t && (J.remove(Dl(t)), J.remove(Ol(t)), J.remove(kl(t)), J.remove(Al(t))), e?.reason && this.emit("storage_cleared", { reason: e.reason });
	}
	async storeCustomerAccessToken(e) {
		let t = await this.getActiveUserId();
		Pl(t, e), await this.storeCustomerAccessTokenForUser(t, e);
	}
	async storeCustomerAccessTokenForUser(e, t) {
		let n = wl(e), r = Dl(e);
		if (typeof t == "string") {
			let e = await this._storage.get(n);
			await this._storage.put(n, t);
			let i = U.parse(t)?.expiration;
			this.writeCookie(r, t, {
				sameSite: "Strict",
				secure: !0,
				expires: i ? /* @__PURE__ */ new Date(i * 1e3) : void 0
			}), e !== t && this.emit("token_stored", { cookiesEnabled: this._isUsingServerCookies });
		} else {
			let e = await this._storage.get(n);
			await this._storage.del(n), J.remove(r), e !== null && this.emit("token_cleared", { reason: "set_with_non_string_value" });
		}
	}
	async storePrivyAccessToken(e) {
		let t = await this.getActiveUserId();
		Pl(t, e), await this.storePrivyAccessTokenForUser(t, e);
	}
	async storePrivyAccessTokenForUser(e, t) {
		let n = Y(e);
		typeof t == "string" ? await this._storage.put(n, t) : await this._storage.del(n);
	}
	async storeRefreshTokenForUser(e, t) {
		let n = Tl(e), r = Ol(e), i = Al(e);
		typeof t == "string" ? (await this._storage.put(n, t), this.writeCookie(i, "t", {
			sameSite: "Strict",
			secure: !0,
			expires: 30
		}), this.writeCookie(r, t, {
			sameSite: "Strict",
			secure: !0,
			expires: 30
		}), this.emit("refresh_token_stored", { cookiesEnabled: this._isUsingServerCookies })) : (await this._storage.del(n), J.remove(r), J.remove(i), this.emit("refresh_token_cleared", { reason: "set_with_non_string_value" }));
	}
	async updateWithTokensResponse(e) {
		let t = e.user.id, n = (await jl([
			this.storeCustomerAccessTokenForUser(t, e.token),
			this.storePrivyAccessTokenForUser(t, e.privy_access_token),
			this.storeRefreshTokenForUser(t, e.refresh_token),
			this.storeIdentityTokenForUser(t, e.identity_token)
		])).filter((e) => e.status === "rejected");
		if (n.length > 0) {
			this.emit("error_storing_tokens", n.map((e) => String(e.reason)).join(", "));
			return;
		}
		let r = (await jl([
			this.storeCustomerAccessTokenForUser(null, e.token),
			this.storePrivyAccessTokenForUser(null, e.privy_access_token),
			this.storeRefreshTokenForUser(null, e.refresh_token),
			this.storeIdentityTokenForUser(null, e.identity_token)
		])).filter((e) => e.status === "rejected");
		if (r.length > 0) {
			this.emit("error_storing_tokens", r.map((e) => String(e.reason)).join(", "));
			return;
		}
		await this.storeActiveUserId(t);
		let i = (await jl([this.processOAuthTokens(e.oauth_tokens)])).filter((e) => e.status === "rejected");
		i.length > 0 && this.emit("error_storing_tokens", i.map((e) => String(e.reason)).join(", "));
	}
	async backfillLegacySession() {
		if (await this.getActiveUserId()) return;
		let [e, t, n, r] = await Promise.all([
			this._storage.get(wl(null)),
			this._storage.get(Y(null)),
			this._storage.get(Tl(null)),
			this._storage.get(El(null))
		]);
		if (typeof e != "string" || typeof n != "string") return;
		let i = U.parse(e)?.subject;
		if (typeof i != "string" || i.length === 0) return;
		let a = [this.storeCustomerAccessTokenForUser(i, e), this.storeRefreshTokenForUser(i, n)];
		typeof t == "string" && a.push(this.storePrivyAccessTokenForUser(i, t)), typeof r == "string" && a.push(this.storeIdentityTokenForUser(i, r));
		let o = (await jl(a)).filter((e) => e.status === "rejected");
		o.length > 0 ? this.emit("error_storing_tokens", o.map((e) => String(e.reason)).join(", ")) : await this.storeActiveUserId(i);
	}
	async processOAuthTokens(e) {
		e && this.emit("oauth_tokens_granted", e);
	}
	async storeIdentityToken(e) {
		let t = await this.getActiveUserId();
		Pl(t, e), await this.storeIdentityTokenForUser(t, e);
	}
	async storeIdentityTokenForUser(e, t) {
		let n = El(e), r = kl(e);
		if (typeof t == "string") {
			let e = await this._storage.get(n);
			await this._storage.put(n, t);
			let i = U.parse(t)?.expiration;
			this.writeCookie(r, t, {
				sameSite: "Strict",
				secure: !0,
				expires: i ? /* @__PURE__ */ new Date(i * 1e3) : void 0
			}), e !== t && this.emit("identity_token_stored", { cookiesEnabled: this._isUsingServerCookies });
		} else {
			let e = await this._storage.get(n);
			await this._storage.del(n), J.remove(r), e !== null && this.emit("identity_token_cleared", { reason: "set_with_non_string_value" });
		}
	}
	async getOrCreateGuestCredential() {
		let e = await this._storage.get(this.GUEST_CREDENTIAL_STORAGE_KEY);
		if (e && typeof e == "string") return e;
		let t = S.base64urlnopad.fromBytes(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32)));
		return await this._storage.put(this.GUEST_CREDENTIAL_STORAGE_KEY, t), t;
	}
	async getActiveUserId() {
		let e = await this._storage.get(Sl);
		return typeof e == "string" ? e : null;
	}
	async storeActiveUserId(e) {
		let t = await this.getSavedUserIds();
		await this.storeSavedUserIds([...t, e]), await this._storage.put(Sl, e);
	}
	async getSavedUserIds() {
		let e = await this._storage.get(Cl);
		if (typeof e != "string") return [];
		try {
			let t = JSON.parse(e), n = Array.isArray(t) ? t.filter((e) => typeof e == "string") : [];
			return [...new Set(n)];
		} catch {
			return [];
		}
	}
	async storeSavedUserIds(e) {
		let t = [...new Set(e)];
		t.length > 0 ? await this._storage.put(Cl, JSON.stringify(t)) : await this._storage.del(Cl), this._setStoredUsers && (this._hasEmittedStoredUsers = !0, this._setStoredUsers({ users: t.map((e) => ({ id: e })) }));
	}
	async removeSavedUserId(e) {
		let t = await this.getSavedUserIds();
		await this.storeSavedUserIds(t.filter((t) => t !== e));
	}
	async switchActiveUserId(e) {
		if (!(await this.getSavedUserIds()).includes(e)) throw new H({
			code: "invalid_input",
			error: "Cannot switch active user because the user ID is not saved on this device"
		});
		await this._storage.put(Sl, e);
	}
};
function Pl(e, t) {
	let n = U.parse(t)?.subject;
	if (e && n && n !== e) throw new H({
		code: "session_changed_during_refresh",
		error: "Session changed during refresh"
	});
}
var Fl = (e) => {
	let t = new AbortController(), n = e.filter((e) => !!e), r = () => {
		for (let e of n) e.removeEventListener("abort", r);
		t.abort(n.find((e) => e.aborted)?.reason);
	};
	if (n.some((e) => e.aborted)) r();
	else for (let e of n) e.addEventListener("abort", r);
	return t.signal;
};
async function Il(e, t, n) {
	try {
		return await e(t, n);
	} catch (e) {
		let t = n.signal;
		throw t?.aborted && t.reason instanceof H ? t.reason : t?.aborted ? e : e instanceof TypeError ? new H({
			code: "connection_failed",
			error: "We couldn't connect. Check your connection and try again.",
			cause: e
		}) : e;
	}
}
function Ll(e) {
	let t = new URLSearchParams();
	for (let n in e) e[n] != null && t.append(n, String(e[n]));
	return Array.from(t).length ? "?" + t.toString() : "";
}
var Rl = () => void 0, X = {
	NONE: -1 / 0,
	ERROR: 1,
	WARN: 2,
	INFO: 3,
	DEBUG: 1 / 0
}, zl = ({ level: e, logger: t }) => ({
	get level() {
		return e;
	},
	error: X[e] >= X.ERROR ? t.error : Rl,
	warn: X[e] >= X.WARN ? t.warn : Rl,
	info: X[e] >= X.INFO ? t.info : Rl,
	debug: X[e] >= X.DEBUG ? t.debug : Rl
}), Bl = "privy:caid", Vl = class {
	baseUrl;
	callbacks;
	appId;
	appClientId;
	logger;
	session;
	_config;
	_analyticsId;
	_storage;
	_sdkVersion = "js-sdk-core:0.82.0";
	_fetch;
	nativeAppIdentifier;
	_crypto;
	isMultiUserModeEnabled;
	_cache = /* @__PURE__ */ new Map();
	constructor(e) {
		this.logger = zl({
			level: e.logger?.level ?? e.logLevel ?? "ERROR",
			logger: e.logger ?? console
		}), this._storage = e.storage, this._crypto = e.crypto, this._analyticsId = null, this._getOrGenerateClientAnalyticsId(), this.baseUrl = e.baseUrl ?? "https://auth.privy.io", this.appId = e.appId, this.appClientId = e.appClientId, this._sdkVersion = e.sdkVersion ?? this._sdkVersion, this.callbacks = e.callbacks, this.nativeAppIdentifier = e.nativeAppIdentifier, this.isMultiUserModeEnabled = e.isMultiUserModeEnabled, this.session = new Nl({
			storage: this._storage,
			isUsingServerCookies: !1,
			cookieWriteBehavior: e.cookieWriteBehavior,
			appId: e.appId,
			setStoredUsers: e.callbacks?.setStoredUsers
		}), this._fetch = An(globalThis.fetch), this.session.on("error_storing_tokens", (e) => {
			this.createAnalyticsEvent("error_updating_tokens_in_storage", { reason: e });
		});
	}
	setCallbacks(e) {
		this.callbacks = {
			...this.callbacks,
			...e
		}, this.session.setStoredUsersCallback(this.callbacks?.setStoredUsers);
	}
	get isReady() {
		return !!this._config;
	}
	get config() {
		return this._config;
	}
	get caid() {
		return this._analyticsId;
	}
	async _initialize() {
		if (this.isReady) this.callbacks?.setIsReady?.(!0);
		else {
			if (!await this.isStorageAccessible()) throw new H({
				code: "storage_error",
				error: "Unable to access storage"
			});
			this._config = await this.getAppConfig(), this._config?.custom_api_url && (this.baseUrl = this._config.custom_api_url, this.session.isUsingServerCookies = !0), this.isMultiUserModeEnabled && await this.session.backfillLegacySession(), this.callbacks?.setIsReady?.(!0), this._sdkVersion.startsWith("js-sdk-core:") && this.createAnalyticsEvent("sdk_initialize", {});
		}
	}
	getPath(e, { params: t, query: n }) {
		return `${this.baseUrl}${kt(e.path, t)}${Ll(n)}`;
	}
	async fetchWithoutAuthentication(e, t) {
		if (!this.isMultiUserModeEnabled) throw new H({
			code: "invalid_input",
			error: "Unauthenticated requests require sessions.mode to be set to \"multi-user\""
		});
		return this.fetch(e, {
			...t,
			onRequest: this._beforeRequestWithoutAuth.bind(this)
		});
	}
	async fetchForLogin(e, t) {
		return this.isMultiUserModeEnabled ? this.fetchWithoutAuthentication(e, t) : this.fetch(e, t);
	}
	async fetch(e, { body: t, params: n, query: r, headers: i, signal: a, onRequest: o = this._beforeRequest.bind(this) }) {
		let s = new Request(this.getPath(e, {
			params: n,
			query: r
		}), {
			method: e.method,
			body: JSON.stringify(t),
			headers: i
		}), c = await o(s);
		a && (c.signal = Fl([a, c.signal]));
		let l = await Il(this._fetch, s, c);
		if (!l.ok) throw await V.fromResponse(l);
		return await l.json();
	}
	async fetchRaw(e, { body: t, params: n, query: r, headers: i, onRequest: a = this._beforeRequest.bind(this) }) {
		let o = new Request(this.getPath(e, {
			params: n,
			query: r
		}), {
			method: e.method,
			body: JSON.stringify(t),
			headers: i
		}), s = await a(o), c = await Il(this._fetch, o, s);
		if (!c.ok) throw await V.fromResponse(c);
		return c;
	}
	async _beforeRequestWithoutInitialize(e) {
		let t = await this.session.getPrivyAccessToken() ?? await this.session.getCustomerAccessToken(), n = new Headers(e.headers);
		n.set("privy-app-id", this.appId), this.appClientId && n.set("privy-client-id", this.appClientId), n.set("privy-client", this._sdkVersion), t && n.set("Authorization", `Bearer ${t}`), n.set("Content-Type", "application/json"), n.set("Accept", "application/json");
		let r = await this._getOrGenerateClientAnalyticsId();
		return r && n.set("privy-ca-id", r), this.nativeAppIdentifier && n.set("x-native-app-identifier", this.nativeAppIdentifier), {
			signal: rc(2e4),
			headers: n,
			credentials: "include"
		};
	}
	async beforeRequestWithoutRefresh(e) {
		return await this._initialize(), this._beforeRequestWithoutInitialize(e);
	}
	async _beforeRequestWithoutAuth(e) {
		await this._initialize();
		let t = new Headers(e.headers);
		t.set("privy-app-id", this.appId), this.appClientId && t.set("privy-client-id", this.appClientId), t.set("privy-client", this._sdkVersion), t.set("Content-Type", "application/json"), t.set("Accept", "application/json");
		let n = await this._getOrGenerateClientAnalyticsId();
		return n && t.set("privy-ca-id", n), this.nativeAppIdentifier && t.set("x-native-app-identifier", this.nativeAppIdentifier), {
			signal: rc(2e4),
			headers: t
		};
	}
	async _beforeRequest(e) {
		return await this._initialize(), await this.getAccessTokenInternal(), this.beforeRequestWithoutRefresh(e);
	}
	async getAppConfig() {
		return await this.fetch(Me, {
			params: { app_id: this.appId },
			onRequest: this._beforeRequestWithoutInitialize.bind(this)
		});
	}
	getClientAnalyticsId() {
		return this._getOrGenerateClientAnalyticsId();
	}
	async _getOrGenerateClientAnalyticsId() {
		if (this._analyticsId) return this._analyticsId;
		try {
			let e = await this._storage.get(Bl);
			if (typeof e == "string" && e.length > 0) return this._analyticsId = e, e;
		} catch (e) {
			this.logger.error("Unable to load clientId", e);
		}
		try {
			this._analyticsId = this._crypto.randomUUID();
		} catch (e) {
			this.logger.error("Unable to generate uuidv4", e);
		}
		if (this._analyticsId) {
			try {
				await this._storage.put(Bl, this._analyticsId);
			} catch (e) {
				this.logger.error(`Unable to store clientId: ${this._analyticsId}`, e);
			}
			return this._analyticsId;
		}
	}
	async destroyClientAnalyticsId() {
		try {
			return await this._storage.del(Bl);
		} catch (e) {
			this.logger.error("Unable to delete clientId", e);
		}
	}
	async createAnalyticsEvent(e, t) {
		try {
			await this.fetch(je, {
				body: {
					event_name: e,
					client_id: await this._getOrGenerateClientAnalyticsId(),
					payload: t
				},
				onRequest: this.beforeRequestWithoutRefresh.bind(this)
			});
		} catch {}
	}
	async refreshSession(e = !1) {
		if (!await this.isStorageAccessible()) throw new H({
			code: "storage_error",
			error: "Unable to access storage"
		});
		let t = await this.session.getRefreshToken() ?? void 0, n = t ?? "key", r = this._cache.get(n);
		if (r) return this.logger.debug("[privy:refresh] found in-flight session refresh request, deduping"), await r;
		let i = this._refreshSession(t, e);
		this._cache.set(n, i);
		try {
			return await i;
		} finally {
			this._cache.delete(n);
		}
	}
	async _refreshSession(e, t) {
		let n = await this.session.getCustomerAccessToken();
		if (!await this.session.hasRefreshCredentials(n, e ?? null)) throw this.logger.debug("[privy:refresh] missing tokens, skipping request"), await this._initialize(), new V({
			code: En.MISSING_OR_INVALID_TOKEN,
			error: "No tokens found in storage",
			status: 401
		});
		let r;
		try {
			this.logger.debug(`[privy:refresh] fetching: ${At.path}`), r = await this.fetch(At, {
				body: { refresh_token: e },
				onRequest: this.beforeRequestWithoutRefresh.bind(this)
			});
		} catch (n) {
			if (this.logger.debug(`[privy:refresh] error: ${n.message ?? "unknown error"}`), n instanceof V && n.code === En.MISSING_OR_INVALID_TOKEN) {
				if (await this.hasRefreshTokenChanged(e)) return this.logger.debug("[privy:refresh] session replaced during refresh, refreshing again"), await this.refreshSession(t);
				await this.session.destroyLocalState(), !t && this.callbacks?.setUser?.(null);
			}
			throw n;
		}
		if (await this.hasRefreshTokenChanged(e)) return this.logger.debug("[privy:refresh] session replaced during refresh, refreshing again"), await this.refreshSession(t);
		let i = r.session_update_action;
		return this.logger.debug(`[privy:refresh] response: ${i}`), i === "set" && (await this.session.updateWithTokensResponse(r), this.logger.debug("[privy:refresh] tokens stored")), i === "clear" && (await this.session.destroyLocalState(), this.logger.debug("[privy:refresh] tokens cleared"), !t && this.callbacks?.setUser?.(null)), i === "ignore" && (r.token && (await this.session.storeCustomerAccessToken(r.token), this.logger.debug("[privy:refresh] token stored (CAT)")), r.privy_access_token && (await this.session.storePrivyAccessToken(r.privy_access_token), this.logger.debug("[privy:refresh] token stored (PAT)")), r.identity_token && (this.logger.debug("[privy:refresh] token stored (IDT)"), await this.session.storeIdentityToken(r.identity_token))), this.logger.debug("[privy:refresh] returning response"), !t && this.callbacks?.setUser?.(r.user), r;
	}
	async hasRefreshTokenChanged(e) {
		return (await this.session.getRefreshToken() ?? void 0) !== e;
	}
	async getAccessToken() {
		let [e, t] = await Promise.all([this.session.getCustomerAccessToken(), this.session.getRefreshToken()]);
		if (e && !this.session.tokenIsActive(e) && await this.session.hasRefreshCredentials(e, t)) {
			let t = await this.refreshSession(), n = await this.session.getCustomerAccessToken();
			t.token || this.logger.debug("[privy:getAccessToken] expected token received null"), t.token === e && this.logger.debug("[privy:getAccessToken] expected new token in response received existing"), n === e && this.logger.debug("[privy:getAccessToken] expected new token in storage received existing");
			let r = t.token ?? n, i = U.parse(e)?.subject, a = U.parse(r)?.subject;
			if (i && a && i !== a) throw new H({
				code: "session_changed_during_refresh",
				error: "Session changed during refresh"
			});
			return r;
		}
		return e && !this.session.tokenIsActive(e) ? (this.logger.debug("[privy:getAccessToken] unable to refresh inactive token"), this.callbacks?.setUser?.(null), await this.session.destroyLocalState(), null) : e;
	}
	async getAccessTokenInternal() {
		let e = await this.getAccessToken();
		return await this.session.getPrivyAccessToken() ?? e;
	}
	async getIdentityToken() {
		return await this.session.getIdentityToken();
	}
	async isStorageAccessible() {
		try {
			let e = `privy:__storage__test-${this._crypto.randomUUID()}`, t = "blobby";
			await this._storage.put(e, t);
			let n = await this._storage.get(e);
			return await this._storage.del(e), n === t;
		} catch (e) {
			return this.logger.error(e), !1;
		}
	}
}, Hl = class {
	_privyInternal;
	_embedded;
	_isMultiUserModeEnabled;
	constructor(e, t, n) {
		this._privyInternal = e, this._embedded = t, this._isMultiUserModeEnabled = n;
	}
	async get() {
		let { user: e } = await this._privyInternal.refreshSession();
		return { user: e };
	}
	async acceptTerms() {
		let e = await this._privyInternal.fetch(Ht, {});
		return this._privyInternal.callbacks?.setUser?.(e), { user: e };
	}
	async refreshUser() {
		let { user: e, identity_token: t } = await this._privyInternal.fetch(nn, {});
		return await this._privyInternal.session.storeIdentityToken(t), this._privyInternal.callbacks?.setUser?.(e), { user: e };
	}
	async switchActiveUser(e) {
		if (!this._isMultiUserModeEnabled) throw new H({
			code: "invalid_input",
			error: "User switching requires sessions.mode to be set to \"multi-user\""
		});
		await this._privyInternal.session.switchActiveUserId(e.userId);
		try {
			this._embedded.reload();
			let { user: t } = await this._privyInternal.refreshSession(!0);
			if (t.id !== e.userId) throw new H({
				code: "invalid_input",
				error: "Cannot switch active user because the refreshed user did not match the requested user ID"
			});
			return this._privyInternal.callbacks?.setUser?.(t), { user: t };
		} catch (e) {
			throw await this._privyInternal.session.destroyLocalState(), this._privyInternal.callbacks?.setUser?.(null), e;
		}
	}
}, Ul = (e) => e ? e.linked_accounts.filter(hl).filter((e) => e.chain_type === "ethereum").sort((e, t) => e.wallet_index - t.wallet_index) : [], Wl = (e) => {
	let t = Ul(e);
	return t.find(W) ?? t.find((e) => e.wallet_index === 0) ?? null;
}, Gl = (e) => e ? e.linked_accounts.filter(hl).filter((e) => e.chain_type === "solana").sort((e, t) => e.wallet_index - t.wallet_index) : [], Kl = (e) => {
	let t = Gl(e);
	return t.find(W) ?? t.find((e) => e.wallet_index === 0) ?? null;
}, ql = (e, t) => t === "off" || Ul(e).length > 0 ? !1 : e.linked_accounts.filter((e) => e.type === "wallet" && e.chain_type === "ethereum").length > 0 ? t === "all-users" : !0, Jl = (e, t) => t === "off" || Gl(e).length > 0 ? !1 : e.linked_accounts.filter((e) => e.type === "wallet" && e.chain_type === "solana").length > 0 ? t === "all-users" : !0, Yl = (e, t) => ({
	...e,
	is_new_user: t.is_new_user,
	oauth_tokens: t.oauth_tokens
}), Z = async (e, t, n) => {
	let r = ql(t.user, n?.ethereum?.createOnLogin ?? "off"), i = Jl(t.user, n?.solana?.createOnLogin ?? "off");
	if (r && i) {
		let { wallet: n } = await e.createEthereumWallet({
			recoveryMethod: "privy",
			skipCallbacks: !0
		}), { user: r } = await e.createSolanaWallet({ ethereumAccount: n });
		return Yl(r, t);
	}
	if (r) {
		let { user: n } = await e.createEthereumWallet({
			recoveryMethod: "privy",
			solanaAccount: Kl(t.user) ?? void 0
		});
		return Yl(n, t);
	}
	if (i) {
		let { user: n } = await e.createSolanaWallet({ ethereumAccount: Wl(t.user) ?? void 0 });
		return Yl(n, t);
	}
	return t;
}, Xl = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async syncWithToken(e, t, n) {
		let r = await this._privyInternal.fetchForLogin(Ie, { body: {
			token: e,
			mode: n
		} });
		await this._privyInternal.session.updateWithTokensResponse(r);
		let i = await Z(this._embedded, r, t?.embedded);
		return this._privyInternal.callbacks?.setUser?.(i.user), i;
	}
	async linkWithToken(e) {
		await this._privyInternal.fetch(Le, { body: { token: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
}, Zl = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async sendCode(e, t) {
		return this._privyInternal.fetch(at, { body: {
			email: e,
			token: t
		} });
	}
	async loginWithCode(e, t, n, r) {
		let i = await this._privyInternal.fetchForLogin(it, { body: {
			email: e,
			code: t,
			mode: n
		} });
		await this._privyInternal.session.updateWithTokensResponse(i);
		let a = await Z(this._embedded, i, r?.embedded);
		return this._privyInternal.callbacks?.setUser?.(a.user), a;
	}
	async linkWithCode(e, t) {
		await this._privyInternal.fetch(ot, { body: {
			email: e,
			code: t
		} });
		let n = await this._privyInternal.refreshSession();
		return {
			user: n.user,
			identity_token: n.identity_token
		};
	}
	async updateEmail({ oldEmailAddress: e, newEmailAddress: t, code: n }) {
		await this._privyInternal.fetch(ct, { body: {
			oldAddress: e,
			newAddress: t,
			code: n
		} });
		let r = await this._privyInternal.refreshSession();
		return {
			user: r.user,
			identity_token: r.identity_token
		};
	}
	async unlink(e) {
		await this._privyInternal.fetch(st, { body: { address: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
}, Ql = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async initializeAuth({ relyingParty: e, redirectUrl: t, token: n }) {
		return await this._privyInternal.fetch(Re, { body: {
			relying_party: e,
			redirect_url: t,
			token: n
		} });
	}
	async getFarcasterStatus({ channel_token: e }) {
		return await this._privyInternal.fetch(He, { headers: { "farcaster-channel-token": e } });
	}
	async authenticate({ channel_token: e, message: t, signature: n, fid: r, mode: i }, a) {
		let o = await this._privyInternal.fetchForLogin(ze, { body: {
			channel_token: e,
			message: t,
			signature: n,
			fid: r,
			mode: i
		} });
		await this._privyInternal.session.updateWithTokensResponse(o);
		let s = await Z(this._embedded, o, a?.embedded);
		return this._privyInternal.callbacks?.setUser?.(s.user), s;
	}
	async link({ channel_token: e, message: t, signature: n, fid: r }) {
		await this._privyInternal.fetch(Be, { body: {
			channel_token: e,
			message: t,
			signature: n,
			fid: r
		} });
		let i = await this._privyInternal.refreshSession();
		return {
			user: i.user,
			identity_token: i.identity_token
		};
	}
	async unlink({ fid: e }) {
		await this._privyInternal.fetch(Ve, { body: { fid: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
}, $l = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async initializeAuth() {
		return await this._privyInternal.fetch(Ue, { body: {} });
	}
	async authenticate({ message: e, signature: t, fid: n }, r) {
		let i = await this._privyInternal.fetchForLogin(We, { body: {
			message: e,
			signature: t,
			fid: n
		} });
		await this._privyInternal.session.updateWithTokensResponse(i);
		let a = await Z(this._embedded, i, r?.embedded);
		return this._privyInternal.callbacks?.setUser?.(a.user), a;
	}
}, eu = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async create(e) {
		let t = await this._privyInternal.session.getOrCreateGuestCredential(), n = await this._privyInternal.fetch(Ge, { body: { guest_credential: t } });
		await this._privyInternal.session.updateWithTokensResponse(n);
		let r = await Z(this._embedded, n, e?.embedded);
		return this._privyInternal.callbacks?.setUser?.(r.user), r;
	}
}, Q = "privy:state_code", $ = "privy:code_verifier";
async function tu(e, t) {
	let n = await t("SHA-256", new TextEncoder().encode(e));
	return new Uint8Array(n);
}
function nu(e) {
	return crypto.getRandomValues(new Uint8Array(e));
}
function ru() {
	return S.base64urlnopad.fromBytes(nu(36));
}
function iu() {
	return ru();
}
async function au({ codeVerifier: e, method: t = "S256", digest: n }) {
	if (t == "S256") {
		let t = await tu(e, n);
		return S.base64urlnopad.fromBytes(t);
	}
	return e;
}
var ou = class {
	_privyInternal;
	_storage;
	_crypto;
	_embedded;
	constructor(e, t, n, r) {
		this._privyInternal = e, this._embedded = t, this._storage = n, this._crypto = r;
	}
	async generateURL(e, t) {
		let n = ru(), r = iu(), i = await au({
			codeVerifier: n,
			digest: this._crypto.digest
		});
		return await Promise.all([this._storage.put($, n), this._storage.put(Q, r)]), this._privyInternal.fetchForLogin(Ye, { body: {
			redirect_to: t,
			provider: e,
			code_challenge: i,
			state_code: r
		} });
	}
	async loginWithCode(e, t, n, r, i, a) {
		let [o, s] = await Promise.all([this._storage.get($), this._storage.get(Q)]);
		if (s !== t) throw this._privyInternal.createAnalyticsEvent("possible_phishing_attempt", {
			flow: "oauth",
			provider: n,
			storedStateCode: s ?? "",
			returnedStateCode: t ?? ""
		}), new H({
			code: "pkce_state_code_mismatch",
			error: "Unexpected auth flow. This may be a phishing attempt."
		});
		let c = await this._privyInternal.fetchForLogin(Je, { body: {
			authorization_code: e,
			code_type: r,
			state_code: s,
			code_verifier: o,
			mode: i
		} });
		await this._privyInternal.session.updateWithTokensResponse(c);
		let l = await Z(this._embedded, c, a?.embedded);
		return await Promise.all([this._storage.del($), this._storage.del(Q)]), this._privyInternal.callbacks?.setUser?.(l.user), l;
	}
	async linkWithCode(e, t, n, r) {
		let [i, a] = await Promise.all([this._storage.get($), this._storage.get(Q)]);
		if (a !== t) throw this._privyInternal.createAnalyticsEvent("possible_phishing_attempt", {
			flow: "oauth",
			provider: n,
			storedStateCode: a ?? "",
			returnedStateCode: t ?? ""
		}), new H({
			code: "pkce_state_code_mismatch",
			error: "Unexpected auth flow. This may be a phishing attempt."
		});
		let o = await this._privyInternal.fetch(Xe, { body: {
			authorization_code: e,
			code_type: r,
			state_code: a,
			code_verifier: i
		} });
		await this._privyInternal.session.processOAuthTokens(o.oauth_tokens);
		let s = await this._privyInternal.refreshSession();
		return await Promise.all([this._storage.del($), this._storage.del(Q)]), {
			user: s.user,
			identity_token: s.identity_token,
			oauth_tokens: o.oauth_tokens
		};
	}
	async unlink(e, t) {
		await this._privyInternal.fetch(Ze, { body: {
			provider: e,
			subject: t
		} });
		let n = await this._privyInternal.refreshSession();
		return {
			user: n.user,
			identity_token: n.identity_token
		};
	}
}, su = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async generateRegistrationOptions(e) {
		return await this._privyInternal.fetch(rt, { body: { relying_party: e } });
	}
	async generateAuthenticationOptions(e) {
		return await this._privyInternal.fetch(tt, { body: { relying_party: e } });
	}
	async generateSignupOptions(e) {
		return await this._privyInternal.fetch(nt, { body: { relying_party: e } });
	}
	async loginWithPasskey(e, t, n, r) {
		let i = await this._privyInternal.fetchForLogin($e, { body: {
			relying_party: n,
			challenge: t,
			authenticator_response: this._transformAuthenticationResponseToSnakeCase(e)
		} });
		await this._privyInternal.session.updateWithTokensResponse(i);
		let a = await Z(this._embedded, i, r?.embedded);
		return this._privyInternal.callbacks?.setUser?.(a.user), a;
	}
	async signupWithPasskey(e, t, n) {
		let r = await this._privyInternal.fetchForLogin(et, { body: {
			relying_party: t,
			authenticator_response: this._transformRegistrationResponseToSnakeCase(e)
		} });
		await this._privyInternal.session.updateWithTokensResponse(r);
		let i = await Z(this._embedded, r, n?.embedded);
		return this._privyInternal.callbacks?.setUser?.(i.user), i;
	}
	async linkWithPasskey(e, t) {
		await this._privyInternal.fetch(Qe, { body: {
			relying_party: t,
			authenticator_response: this._transformRegistrationResponseToSnakeCase(e)
		} });
		let n = await this._privyInternal.refreshSession();
		return {
			user: n.user,
			identity_token: n.identity_token
		};
	}
	_transformRegistrationResponseToSnakeCase(e) {
		return {
			type: e.type,
			id: e.id,
			raw_id: e.rawId,
			response: {
				client_data_json: e.response.clientDataJSON,
				attestation_object: e.response.attestationObject,
				authenticator_data: e.response.authenticatorData || void 0,
				transports: e.response.transports || void 0,
				public_key: e.response.publicKey || void 0,
				public_key_algorithm: e.response.publicKeyAlgorithm || void 0
			},
			authenticator_attachment: e.authenticatorAttachment || void 0,
			client_extension_results: {
				app_id: e.clientExtensionResults.appid || void 0,
				cred_props: e.clientExtensionResults.credProps || void 0,
				hmac_create_secret: e.clientExtensionResults.hmacCreateSecret || void 0
			}
		};
	}
	_transformAuthenticationResponseToSnakeCase(e) {
		return {
			type: e.type,
			id: e.id,
			raw_id: e.rawId,
			response: {
				signature: e.response.signature,
				client_data_json: e.response.clientDataJSON,
				authenticator_data: e.response.authenticatorData,
				user_handle: e.response.userHandle || void 0
			},
			authenticator_attachment: e.authenticatorAttachment || void 0,
			client_extension_results: {
				app_id: e.clientExtensionResults.appid || void 0,
				cred_props: e.clientExtensionResults.credProps || void 0,
				hmac_create_secret: e.clientExtensionResults.hmacCreateSecret || void 0
			}
		};
	}
}, cu = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async sendCode(e, t) {
		return this._privyInternal.fetch(ut, { body: {
			phoneNumber: e,
			token: t
		} });
	}
	async loginWithCode(e, t, n, r) {
		let i = await this._privyInternal.fetchForLogin(lt, { body: {
			phoneNumber: e,
			code: t,
			mode: n
		} });
		await this._privyInternal.session.updateWithTokensResponse(i);
		let a = await Z(this._embedded, i, r?.embedded);
		return this._privyInternal.callbacks?.setUser?.(a.user), a;
	}
	async linkWithCode(e, t) {
		await this._privyInternal.fetch(dt, { body: {
			phoneNumber: e,
			code: t
		} });
		let n = await this._privyInternal.refreshSession();
		return {
			user: n.user,
			identity_token: n.identity_token
		};
	}
	async updatePhone({ oldPhoneNumber: e, newPhoneNumber: t, code: n }) {
		await this._privyInternal.fetch(pt, { body: {
			old_phone_number: e,
			new_phone_number: t,
			code: n
		} });
		let r = await this._privyInternal.refreshSession();
		return {
			user: r.user,
			identity_token: r.identity_token
		};
	}
	async unlink(e) {
		await this._privyInternal.fetch(ft, { body: { phoneNumber: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
}, lu = class {
	_privyInternal;
	_embedded;
	_wallet = void 0;
	_preparedMessage;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async unlinkWallet(e) {
		await this._privyInternal.fetch(Lt, { body: { address: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
	async linkWithSiwe(e, t, n) {
		let r = t || this._wallet, i = n || this._preparedMessage;
		if (!r) throw Error("A wallet must be provided in the init step or as an argument to linkWithSiwe");
		if (!i) throw Error("A message must be generated and signed before being used to link a wallet to privy");
		await this._privyInternal.fetch(Ft, { body: {
			message: i,
			signature: e,
			chainId: r.chainId,
			walletClientType: r.walletClientType ?? null,
			connectorType: r.connectorType ?? null
		} });
		let a = await this._privyInternal.refreshSession();
		return {
			user: a.user,
			identity_token: a.identity_token
		};
	}
	async loginWithSiwe(e, t, n, r, i) {
		let a = t || this._wallet, o = n || this._preparedMessage;
		if (!a) throw Error("A wallet must be provided in the init step or as an argument to loginWithSiwe");
		if (!o) throw Error("A message must be generated and signed before being used to login to privy with a wallet");
		let s = await this._privyInternal.fetchForLogin(Pt, { body: {
			signature: e,
			message: o,
			chainId: a.chainId,
			walletClientType: a.walletClientType ?? null,
			connectorType: a.connectorType ?? null,
			mode: r
		} });
		await this._privyInternal.session.updateWithTokensResponse(s);
		let c = await Z(this._embedded, s, i?.embedded);
		return this._privyInternal.callbacks?.setUser?.(c.user), c;
	}
	async init(e, t, n) {
		this._wallet = e;
		let { nonce: r } = await this._privyInternal.fetch(Nt, { body: { address: e.address } }), i = uu({
			chainId: e.chainId.toString().replace("eip155:", ""),
			address: e.address,
			issuedAt: (/* @__PURE__ */ new Date()).toISOString(),
			statement: "By signing, you are proving you own this wallet and logging in. This does not initiate a transaction or cost any fees.",
			domain: t,
			nonce: r,
			uri: n
		});
		return this._preparedMessage = i, {
			nonce: r,
			message: i
		};
	}
};
function uu(e) {
	return `${e.domain} wants you to sign in with your Ethereum account:
${e.address}

${e.statement}

URI: ${e.uri}
Version: 1
Chain ID: ${e.chainId}
Nonce: ${e.nonce}
Issued At: ${e.issuedAt}
Resources:
- https://privy.io`;
}
var du = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async unlink({ address: e }) {
		await this._privyInternal.fetch(Vt, { body: { address: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
	async link({ message: e, signature: t, walletClientType: n, connectorType: r }) {
		await this._privyInternal.fetch(Bt, { body: {
			message: e,
			signature: t,
			walletClientType: n ?? null,
			connectorType: r ?? null
		} });
		let i = await this._privyInternal.refreshSession();
		return {
			user: i.user,
			identity_token: i.identity_token
		};
	}
	async login({ mode: e, message: t, signature: n, walletClientType: r, connectorType: i, opts: a }) {
		let o = await this._privyInternal.fetchForLogin(zt, { body: {
			signature: n,
			message: t,
			walletClientType: r ?? null,
			connectorType: i ?? null,
			mode: e
		} });
		await this._privyInternal.session.updateWithTokensResponse(o);
		let s = await Z(this._embedded, o, a?.embedded);
		return this._privyInternal.callbacks?.setUser?.(s.user), s;
	}
	async fetchNonce({ address: e }) {
		let { nonce: t } = await this._privyInternal.fetch(Rt, { body: { address: e } });
		return { nonce: t };
	}
}, fu = class {
	_privyInternal;
	constructor(e) {
		this._privyInternal = e;
	}
	async link(e, t, n, r) {
		await this._privyInternal.fetch(It, { body: {
			message: e,
			signature: t,
			smart_wallet_type: n,
			smart_wallet_version: r
		} });
		let i = await this._privyInternal.refreshSession();
		return {
			user: i.user,
			identity_token: i.identity_token
		};
	}
	async init(e) {
		let { nonce: t } = await this._privyInternal.fetch(Nt, { body: { address: e.address } });
		return {
			nonce: t,
			message: pu({
				chainId: e.chainId.toString().replace("eip155:", ""),
				address: e.address,
				issuedAt: (/* @__PURE__ */ new Date()).toISOString(),
				statement: "By signing, you are proving you own this wallet and logging in. This does not initiate a transaction or cost any fees.",
				domain: "privy.io",
				uri: "https://auth.privy.io",
				nonce: t
			})
		};
	}
};
function pu(e) {
	return `${e.domain} wants you to sign in with your Ethereum account:
${e.address}

${e.statement}

URI: ${e.uri}
Version: 1
Chain ID: ${e.chainId}
Nonce: ${e.nonce}
Issued At: ${e.issuedAt}
Resources:
- https://privy.io`;
}
var mu = class {
	_privyInternal;
	_embedded;
	constructor(e, t) {
		this._privyInternal = e, this._embedded = t;
	}
	async authenticate({ telegramWebAppData: e, telegramAuthResult: t, captchaToken: n, mode: r = "login-or-sign-up" }, i) {
		let a = await this._privyInternal.fetchForLogin(Ut, { body: {
			telegram_web_app_data: e,
			telegram_auth_result: t,
			captcha_token: n,
			mode: r
		} });
		await this._privyInternal.session.updateWithTokensResponse(a);
		let o = await Z(this._embedded, a, i?.embedded);
		return this._privyInternal.callbacks?.setUser?.(o.user), o;
	}
	async link({ telegramWebAppData: e, telegramAuthResult: t, captchaToken: n }) {
		await this._privyInternal.fetch(Wt, { body: {
			telegram_web_app_data: e,
			telegram_auth_result: t,
			captcha_token: n
		} });
		let r = await this._privyInternal.refreshSession();
		return {
			user: r.user,
			identity_token: r.identity_token
		};
	}
	async unlink({ telegramUserId: e }) {
		await this._privyInternal.fetch(Gt, { body: { telegram_user_id: e } });
		let t = await this._privyInternal.refreshSession();
		return {
			user: t.user,
			identity_token: t.identity_token
		};
	}
}, hu = class {
	_privyInternal;
	_embedded;
	_mfa;
	customProvider;
	phone;
	email;
	oauth;
	siwe;
	siws;
	smartWallet;
	passkey;
	farcaster;
	farcasterV2;
	guest;
	telegram;
	constructor(e, t, n, r, i) {
		this._privyInternal = e, this._embedded = t, this._mfa = i, this.customProvider = new Xl(this._privyInternal, t), this.phone = new cu(this._privyInternal, t), this.email = new Zl(this._privyInternal, t), this.oauth = new ou(this._privyInternal, t, n, r), this.guest = new eu(this._privyInternal, t), this.siwe = new lu(this._privyInternal, t), this.siws = new du(this._privyInternal, t), this.smartWallet = new fu(this._privyInternal), this.passkey = new su(this._privyInternal, t), this.farcaster = new Ql(this._privyInternal, t), this.farcasterV2 = new $l(this._privyInternal, t), this.telegram = new mu(this._privyInternal, t);
	}
	async logout(e) {
		try {
			this._embedded.reload();
		} catch {
			this._privyInternal.logger.warn("Error reloading embedded wallet");
		}
		let t = await this._prepareSessionRevocation();
		await Promise.all([
			this._privyInternal.session.destroyLocalState({ reason: "logout" }),
			this._privyInternal.destroyClientAnalyticsId(),
			e?.userId && this._mfa.clearMfa({ userId: e.userId }).catch((e) => {
				this._privyInternal.logger.warn("Error clearing MFA state", e);
			})
		]), this._privyInternal.callbacks?.setUser?.(null), t && this._privyInternal.fetch(jt, {
			body: { refresh_token: t.refresh_token },
			onRequest: () => t.init
		}).catch(() => {
			console.warn("Error destroying session");
		});
	}
	async _prepareSessionRevocation() {
		try {
			let e = await this._privyInternal.beforeRequestWithoutRefresh(new Request(this._privyInternal.baseUrl));
			return {
				refresh_token: await this._privyInternal.session.getRefreshToken() ?? void 0,
				init: e
			};
		} catch {
			console.warn("Error preparing session revocation");
			return;
		}
	}
}, gu = class {
	_privyInternal;
	constructor(e) {
		this._privyInternal = e;
	}
	async initOnRampSession(e) {
		return await this._privyInternal.fetch(Ne, { body: e });
	}
	async getStatus(e) {
		return await this._privyInternal.fetch(Pe, { query: { partnerUserId: e } });
	}
}, _u = {
	prod: {
		url: "https://api.moonpay.com/v1",
		key: "pk_live_hirbpu0cVcLHrjktC9l7fbc9ctjv0SL"
	},
	sandbox: {
		url: "https://api.moonpay.com/v1",
		key: "pk_test_fqWjXZMSFwloh7orvJsRfjiUHXJqFzI"
	}
}, vu = /* @__PURE__ */ new Set([
	v.id,
	y.id,
	x.id,
	b.id,
	g.id,
	ae.id,
	_.id
]), yu = /* @__PURE__ */ new Set([
	v.id,
	y.id,
	fe.id,
	x.id,
	b.id,
	g.id
]);
function bu(e, t) {
	switch (t) {
		case "native-currency": return vu.has(e);
		case "USDC": return yu.has(e);
		default: return console.warn("Unknown asset passed to MoonPay Onramp"), !1;
	}
}
function xu(e, t) {
	switch (e) {
		case y.id: return t === "native-currency" ? "ETH_ARBITRUM" : "USDC_ARBITRUM";
		case g.id: return t === "native-currency" ? "AVAX_CCHAIN" : "USDC_CCHAIN";
		case x.id: return t === "native-currency" ? "ETH_BASE" : "USDC_BASE";
		case ae.id: return "CELO_CELO";
		case b.id: return t === "native-currency" ? "MATIC_POLYGON" : "USDC_POLYGON";
		case _.id: return "MON_MON";
		case v.id: return t === "native-currency" ? "ETH_ETHEREUM" : "USDC_ETHEREUM";
		default: return console.warn(`Chain ${e} not supported by Moonpay, defaulting to Ethereum mainnet`), "ETH_ETHEREUM";
	}
}
var Su = class {
	_privyInternal;
	constructor(e) {
		this._privyInternal = e;
	}
	async sign(e) {
		return await this._privyInternal.fetch(Kt, { body: e });
	}
	async getTransactionStatus({ transactionId: e, useSandbox: t }) {
		let { url: n, key: r } = _u[t ? "sandbox" : "prod"], i = await (0, Fn.default)(fetch, {
			retries: 3,
			retryDelay: 500
		})(`${n}/transactions/ext/${e}?apiKey=${r}`);
		if (!i.ok) throw new $s({
			error: `Failed to fetch transaction status for Transaction ${e}`,
			code: "failed_to_fetch_moonpay_transaction_status",
			response: i
		});
		let a = await i.json();
		return Array.isArray(a) ? a.at(0) : void 0;
	}
}, Cu = class {
	moonpay;
	coinbase;
	constructor(e) {
		this.moonpay = new Su(e), this.coinbase = new gu(e);
	}
}, wu = class {
	_privyInternal;
	constructor(e) {
		this._privyInternal = e;
	}
	async generateAuthenticationOptions(e) {
		return await this._privyInternal.fetch(Ke, { body: e });
	}
}, Tu = class {
	_privyInternal;
	constructor(e) {
		this._privyInternal = e;
	}
	async sendCode(e) {
		return await this._privyInternal.fetch(qe, { body: e });
	}
}, Eu = class {
	privyInternal;
	proxy;
	sms;
	passkey;
	constructor(e, t) {
		this.proxy = t, this.privyInternal = e, this.sms = new Tu(e), this.passkey = new wu(e);
	}
	setProxy(e) {
		this.proxy = e;
	}
	async getAccessTokenInternal() {
		let e = await this.privyInternal.getAccessTokenInternal();
		if (!e) throw new H({
			error: "Missing access token",
			code: "attempted_rpc_call_before_logged_in"
		});
		return e;
	}
	async verifyMfa() {
		if (!this.proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return await this.proxy.verifyMfa({ accessToken: await this.getAccessTokenInternal() });
	}
	async initEnrollMfa(e) {
		if (!this.proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return await this.proxy.initEnrollMfa({
			...e,
			accessToken: await this.getAccessTokenInternal()
		});
	}
	async submitEnrollMfa(e) {
		if (!this.proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		let t = await this.proxy.submitEnrollMfa({
			...e,
			accessToken: await this.getAccessTokenInternal()
		}), n = await this.privyInternal.refreshSession();
		if (n.user.mfa_methods.length === 0) try {
			await this.proxy.clearMfa({ userId: n.user.id });
		} catch {}
		return t;
	}
	async unenrollMfa(e) {
		if (!this.proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		let t = await this.proxy.unenrollMfa({
			method: e,
			accessToken: await this.getAccessTokenInternal()
		}), n = await this.privyInternal.refreshSession();
		if (n.user.mfa_methods.length === 0) try {
			await this.proxy.clearMfa({ userId: n.user.id });
		} catch {}
		return t;
	}
	async unlinkPasskey({ credentialId: e, removeAsMfa: t }) {
		if (!this.proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		await this.proxy.unlinkPasskey({
			credentialId: e,
			removeAsMfa: t,
			accessToken: await this.getAccessTokenInternal()
		});
		let n = await this.privyInternal.refreshSession();
		if (n.user.mfa_methods.length === 0) try {
			await this.proxy.clearMfa({ userId: n.user.id });
		} catch {}
	}
	async clearMfa(e) {
		if (!this.proxy) throw new H({
			error: "Embedded wallet proxy not initialized",
			code: "embedded_wallet_webview_not_loaded"
		});
		return await this.proxy.clearMfa(e);
	}
}, Du = class {
	_privyInternal;
	constructor(e) {
		this._privyInternal = e;
	}
	async init(e) {
		return this._privyInternal.fetch(_t, { body: { client_type: e } });
	}
	async getICloudConfiguration(e) {
		return this._privyInternal.fetch(vt, { body: { client_type: e } });
	}
}, Ou = class {
	_privyInternal;
	_storage;
	_crypto;
	constructor(e, t, n) {
		this._privyInternal = e, this._storage = t, this._crypto = n;
	}
	async generateURL(e) {
		let t = ru(), n = iu(), r = await au({
			codeVerifier: t,
			digest: this._crypto.digest
		});
		return await Promise.all([this._storage.put($, t), this._storage.put(Q, n)]), this._privyInternal.fetch(ht, { body: {
			redirect_to: e,
			code_challenge: r,
			state_code: n
		} });
	}
	async authorize(e, t) {
		let [n, r] = await Promise.all([this._storage.get($), this._storage.get(Q)]);
		if (r !== t) throw this._privyInternal.createAnalyticsEvent("possible_phishing_attempt", {
			flow: "recovery_oauth",
			storedStateCode: r ?? "",
			returnedStateCode: t ?? ""
		}), new H({
			code: "pkce_state_code_mismatch",
			error: "Unexpected auth flow. This may be a phishing attempt."
		});
		let i = await this._privyInternal.fetch(gt, { body: {
			authorization_code: e,
			state_code: r,
			code_verifier: n
		} });
		return await Promise.all([this._storage.del($), this._storage.del(Q)]), i;
	}
}, ku = class {
	_privyInternal;
	auth;
	icloudAuth;
	constructor(e, t, n) {
		this._privyInternal = e, this.auth = new Ou(this._privyInternal, t, n), this.icloudAuth = new Du(this._privyInternal);
	}
	async getRecoveryKeyMaterial(e, t) {
		return this._privyInternal.fetch(mt, {
			body: { chain_type: t },
			params: { address: e }
		});
	}
}, Au = class {
	plugins;
	auth;
	user;
	embeddedWallet;
	recovery;
	mfa;
	app;
	mfaPromises;
	funding;
	delegated;
	crossApp;
	isMultiUserModeEnabled;
	_privyInternal;
	constructor({ clientId: e, sessions: t, plugins: n = [], ...r }) {
		let i = Ws(r.crypto);
		this.isMultiUserModeEnabled = t?.mode === "multi-user", this.plugins = [...n], this._privyInternal = new Vl({
			...r,
			appClientId: e,
			crypto: i,
			isMultiUserModeEnabled: this.isMultiUserModeEnabled,
			cookieWriteBehavior: t?.cookieWriteBehavior
		}), this.mfa = new Eu(this._privyInternal), this.mfaPromises = new _l(), this.app = new Xs(this._privyInternal), this.embeddedWallet = new gl(this._privyInternal, r.embeddedWalletMessagePoster, r.supportedChains, this.mfa, this.mfaPromises, this.app, Ys(this.plugins)), this.user = new Hl(this._privyInternal, this.embeddedWallet, t?.mode === "multi-user"), this.auth = new hu(this._privyInternal, this.embeddedWallet, r.storage, i, this.mfa), this.recovery = new ku(this._privyInternal, r.storage, i), this.funding = new Cu(this._privyInternal), this.delegated = new tc(this._privyInternal), this.crossApp = new ec(this._privyInternal, r.storage);
	}
	async initialize() {
		await this._privyInternal._initialize();
	}
	setMessagePoster(e) {
		this.embeddedWallet.setMessagePoster(e);
	}
	addOAuthTokensListener(e) {
		return this._privyInternal.session.on("oauth_tokens_granted", e), { unsubscribe: () => {
			this._privyInternal.session.removeListener("oauth_tokens_granted", e);
		} };
	}
	setCallbacks(e) {
		this._privyInternal.setCallbacks(e);
	}
	getAccessToken() {
		return this._privyInternal.getAccessToken();
	}
	getIdentityToken() {
		return this._privyInternal.getIdentityToken();
	}
	track({ name: e, properties: t }) {
		this._privyInternal.createAnalyticsEvent(e, t);
	}
	getCompiledPath(e, t) {
		return this._privyInternal.getPath(e, t);
	}
	async fetchPrivyRoute(e, t) {
		return this._privyInternal.fetch(e, t);
	}
	async fetchPrivyRouteRaw(e, t) {
		return this._privyInternal.fetchRaw(e, t);
	}
	get logger() {
		return this._privyInternal.logger;
	}
}, ju = (e, t) => Ls(String(e), t), Mu = (e) => Is(e, "US")?.format("E.164") ?? e.replace(/[\s()-]/g, ""), Nu = (e, t) => `+${Bs(t)} ${e}`, Pu = (e) => `*${e.replaceAll("-", "").slice(-4)}`, Fu = (e) => new Rs(e), Iu = zs().map((e) => ({
	code: e,
	callCode: Bs(e)
})), Lu = (e) => {
	let t = Vs(e, In)?.formatInternational();
	return t?.substring(t.indexOf(" ") + 1);
}, Ru = (e) => {
	let t = new Rs();
	t.input(e);
	let n = t.getCountry() || "US", r = t.getCallingCode() || "1";
	return {
		countryCode: n,
		phone: e.replace("+" + r, "")
	};
}, zu = (e, t = !0) => e.reduce((e, n) => ({
	...e,
	[n]: t
}), {}), Bu = {
	[v.id]: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
	[ce.id]: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
	[fe.id]: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
	[ue.id]: "0x5fd84259d66Cd46123540766Be93DFE6D43130D7",
	[b.id]: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
	[ne.id]: "0x41e94eb019c0762f9bfcf9fb1e58725bfb0e7582",
	[x.id]: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
	[oe.id]: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
	[g.id]: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
	[se.id]: "0x5425890298aed601595a70ab815c96711a31bc65",
	[y.id]: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
	[he.id]: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d"
}, Vu = {
	"mainnet-beta": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
	devnet: "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU",
	testnet: ""
};
async function Hu(e, t) {
	let n = `${e}-auto-${t === "ethereum" ? "eth" : "sol"}`, r = new TextEncoder().encode(n), i = await crypto.subtle.digest("SHA-256", r);
	return Array.from(new Uint8Array(i)).map((e) => e.toString(16).padStart(2, "0")).join("");
}
var Uu = /* @__PURE__ */ new Set([
	v.id,
	x.id,
	fe.id,
	b.id,
	y.id,
	g.id,
	_.id
]), Wu = /* @__PURE__ */ new Set([
	v.id,
	x.id,
	b.id,
	fe.id,
	y.id,
	g.id,
	_.id
]), Gu = {
	buy: "CARD",
	send: "CRYPTO_ACCOUNT"
}, Ku = {
	USDC: "2b92315d-eab7-5bef-84fa-089a131333f5",
	ETH: "d85dce9b-5b73-5c3c-8978-522ce1d1c1b4",
	BTC: "5b71fc48-3dd3-540c-809b-f8c94d0e68b5",
	SOL: "4f039497-3af8-5bb3-951c-6df9afa9be1c",
	POL: "026bcc1e-9163-591c-a709-34dd18b2e7a1",
	MON: "92aa538f-b005-45cc-a237-71d6466f54d9"
};
v.id, x.id, fe.id, b.id, y.id, g.id, _.id;
function qu(e) {
	return e.startsWith(".") ? `0${e}` : e;
}
function Ju({ appId: e, input: t, amount: n, blockchain: r, asset: i, experience: a }) {
	let o = new URL("https://pay.coinbase.com/buy/select-asset");
	return o.searchParams.set("appId", t.app_id), o.searchParams.set("sessionToken", t.session_token), o.searchParams.set("endPartnerName", `privy:${e}`), o.searchParams.set("defaultExperience", a), o.searchParams.set("presetCryptoAmount", qu(n)), o.searchParams.set("defaultNetwork", r), o.searchParams.set("defaultPaymentMethod", Gu[a]), o.searchParams.set("defaultAsset", Ku[i]), o.searchParams.set("partnerUserId", t.partner_user_id), { url: o };
}
var Yu = (e, t) => {
	switch (t) {
		case "native-currency": return Uu.has(e);
		case "USDC": return Wu.has(e);
		default: return console.warn("Unknown asset passed to Coinbase Onramp"), !1;
	}
};
function Xu(e, t) {
	return t === "USDC" ? "USDC" : e === b.id ? "POL" : e === _.id ? "MON" : "ETH";
}
var Zu = (e) => e.provider.replace(/-sandbox$/, ""), Qu = {
	BINANCECONNECT: "BINANCE_CONNECT",
	COINBASEPAY: "COINBASE"
}, $u = (e) => {
	let t = (e.sub_provider?.trim() || Zu(e)).toUpperCase();
	return Qu[t] ?? t;
}, ed = ({ address: e, nonce: t, domain: n, uri: r, chain: i = "solana:mainnet" }) => `${n} wants you to sign in with your Solana account:
${e}

You are proving you own ${e}.

URI: ${r}
Version: 1
Chain ID: ${i.replace("solana:", "")}
Nonce: ${t}
Issued At: ${(/* @__PURE__ */ new Date()).toISOString()}
Resources:
- https://privy.io`, td = "solana offchain", nd = 1232;
function rd(e) {
	let t = S.utf8.toBytes(e), n = /* @__PURE__ */ new Uint8Array(32);
	return n.set(t.slice(0, 32)), n;
}
function id({ message: e, signerPublicKey: t, domain: n }) {
	let r = S.utf8.toBytes(e);
	if (t.length !== 32) throw Error("Signer public key must be 32 bytes");
	let i = 85 + r.length;
	if (i > nd) throw Error(`Combined message length (${i}) exceeds maximum (${nd})`);
	let a = rd(n), o = new Uint8Array(i), s = 0;
	o[s] = 255, s += 1;
	let c = S.utf8.toBytes(td);
	return o.set(c, s), s += c.length, o[s] = 0, s += 1, o.set(a, s), s += 32, o[s] = 1, s += 1, o[s] = 1, s += 1, o.set(t, s), s += 32, o[s] = r.length & 255, o[s + 1] = r.length >> 8 & 255, s += 2, o.set(r, s), o;
}
var ad = ["privy"], od = [
	"metamask",
	"phantom",
	"brave_wallet",
	"rainbow"
], sd = ["coinbase_wallet"], cd = "metamask.trust.safe.rainbow.uniswap.zerion.argent.spot.omni.cryptocom.blockchain.safepal.bitget_wallet.zengo.1inch.binance.exodus.mew_wallet.alphawallet.keyring_pro.mathwallet.unstoppable.obvious.ambire.internet_money_wallet.coin98.abc_wallet.arculus_wallet.haha.cling_wallet.broearn.copiosa.burrito_wallet.enjin_wallet.plasma_wallet.avacus.bee.pitaka.pltwallet.minerva.kryptogo.prema.slingshot.kriptonio.timeless.secux.bitizen.blocto.safemoon".split("."), ld = ["unknown"];
[
	...od,
	...sd,
	...cd,
	...ad,
	...ld
];
function ud(e) {
	return e ? `${e.slice(0, 5)}…${e.slice(-4)}` : "";
}
function dd({ wei: e, precision: t = 3 }) {
	return parseFloat(l(e)).toFixed(t).replace(/0+$/, "").replace(/\.$/, "");
}
function fd({ amount: e, decimals: t }) {
	return u(BigInt(e), t);
}
var pd = (e) => [...Ul(e), ...Gl(e)], md = (e, t) => e.imported ? e : Wl(t) ?? Kl(t), hd = (e) => async ({ address: t, chainType: n }) => {
	let { user: r } = await e.user.get();
	if (!r) throw new H({
		code: "delegated_actions_before_logged_in",
		error: "Must be logged in to delegate wallets"
	});
	if (n !== "solana" && n !== "ethereum") throw new H({
		code: "unsupported_chain_type",
		error: "Only Solana and Ethereum embedded wallets are supported for delegation and revocation."
	});
	let i = pd(r).find((e) => e.chain_type === n && e.address === t);
	if (!i) throw new H({
		code: "delegated_actions_wallet_not_found",
		error: "Address to delegate is not associated with current user."
	});
	if (W(i)) throw new H({
		code: "unsupported_wallet_type",
		error: "useDelegatedActions is only supported for on-device execution and this app uses TEE execution. Use the useSessionSigners hook to provision server side access on behalf of your users. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide"
	});
	if (i.delegated) return { user: r };
	let a = md(i, r);
	if (!a) throw new H({
		code: "delegated_actions_wallet_not_found",
		error: "Address to delegate is not associated with current user."
	});
	await e.embeddedWallet.delegateWallets({
		rootWallet: {
			address: a.address,
			chainType: a.chain_type,
			imported: a.imported
		},
		delegatedWallets: [{
			address: i.address,
			chainType: i.chain_type,
			walletIndex: i.wallet_index
		}]
	});
	let { user: o } = await e.user.get();
	return { user: o };
}, gd = (e) => async () => {
	let { user: t } = await e.user.get();
	if (!t) throw new H({
		code: "delegated_actions_before_logged_in",
		error: "Must be logged in to revoke delegated wallets"
	});
	let n = pd(t);
	if (n.some(W)) throw new H({
		code: "unsupported_wallet_type",
		error: "revokeWallets is only supported for on-device execution and this app uses TEE execution. Use the useSessionSigners hook to manage server side access on behalf of your users. Learn more https://docs.privy.io/recipes/tee-wallet-migration-guide"
	});
	if (n.every((e) => !e.delegated)) throw new H({
		code: "delegated_actions_no_wallet_to_revoke",
		error: "User has no delegated wallets to revoke."
	});
	await e.delegated.revoke();
	let { user: r } = await e.user.get();
	return { user: r };
};
Us({
	delegateWallet: () => hd,
	revokeWallets: () => gd
});
var _d = ({ client: e, openAuthSession: t }) => async ({ providerAppId: n, redirectUrl: r, loginOptions: i }) => {
	let a = `privy:${n}`, { url: o } = await e.auth.oauth.generateURL(a, r), s = await t(o, r), c = s.privy_oauth_state, l = s.privy_oauth_code;
	if (!c || !l) throw new H({
		code: "login_with_oauth_returned_with_invalid_credentials",
		error: "Auth session oauth returned invalid credentials"
	});
	let u = await e.auth.oauth.loginWithCode(l, c, a, void 0, void 0, i), d = u.oauth_tokens;
	return d && await e.crossApp.updateOnCrossAppAuthentication(n, d), u;
}, vd = ({ client: e, openAuthSession: t }) => async ({ providerAppId: n, redirectUrl: r }) => {
	let i = `privy:${n}`, { url: a } = await e.auth.oauth.generateURL(i, r), o = await t(a, r), s = o.privy_oauth_state, c = o.privy_oauth_code;
	if (!s || !c) throw new H({
		code: "login_with_oauth_returned_with_invalid_credentials",
		error: "Auth session oauth returned invalid credentials"
	});
	let { user: l, oauth_tokens: u } = await e.auth.oauth.linkWithCode(c, s, i);
	return u && await e.crossApp.updateOnCrossAppAuthentication(n, u), l;
};
function yd(e, t) {
	return e.linked_accounts.filter((e) => e.type === "cross_app").flatMap((e) => e.smart_wallets).some((e) => e.address === t);
}
var bd = (e, t) => e.linked_accounts.filter((e) => e.type === "cross_app").find(({ embedded_wallets: e, smart_wallets: n }) => [...e, ...n].some((e) => e.address === t)), xd = ({ client: e, openAuthSession: t }) => {
	let n = vd({
		client: e,
		openAuthSession: t
	});
	return async ({ providerAppId: t, redirectUrl: r }) => await e.crossApp.getProviderAccessToken(t) || (await n({
		providerAppId: t,
		redirectUrl: r
	}), await e.crossApp.getProviderAccessToken(t));
}, Sd = ({ client: e, openAuthSession: t }) => {
	let n = xd({
		client: e,
		openAuthSession: t
	});
	return async ({ user: r, request: i, redirectUrl: a, address: o }) => {
		let s = bd(r, o);
		if (!s) throw new H({
			code: "cross_app_invalid_wallet",
			error: "Cannot operate with this wallet address"
		});
		let c = s.provider_app_id, { connections: l } = await e.crossApp.getCrossAppConnections(), u = l.find((e) => e.provider_app_id === c);
		if (!u) throw new H({
			code: "cross_app_invalid_app",
			error: "Invalid connected app"
		});
		if (u.read_only) throw new H({
			code: "cross_app_read_only",
			error: "Cannot transact against a read-only provider app"
		});
		let d = await n({
			providerAppId: c,
			redirectUrl: a
		});
		if (!d) throw new H({
			code: "cross_app_request_error",
			error: "Wallet operations require a valid token"
		});
		let f = {
			content: { request: { request: i } },
			timestamp: Date.now(),
			callbackUrl: a
		}, p = new URL(`${u.provider_app_custom_api_url}/oauth/transact`);
		p.searchParams.set("communicationMode", "redirect"), p.searchParams.set("token", d), p.searchParams.set("request", JSON.stringify(f));
		let { privy_cross_app_type: m, privy_cross_app_payload: h } = await t(p.href, a);
		if (!m || !h) throw new H({
			code: "cross_app_request_error",
			error: "Cross app request returned an invalid result"
		});
		if (m === "PRIVY_CROSS_APP_ACTION_ERROR") throw new H({
			code: "cross_app_request_error",
			error: h
		});
		if (m !== "PRIVY_CROSS_APP_ACTION_RESPONSE") throw new H({
			code: "cross_app_request_error",
			error: "Cross app request returned an invalid result"
		});
		return { result: h };
	};
};
function Cd(e) {
	if (!e) throw new H({
		code: "attempted_cross_app_request_before_logged_in",
		error: "Must be logged in to sign messages with a cross-app wallet"
	});
}
var wd = ({ client: e, openAuthSession: t }) => {
	let n = Sd({
		client: e,
		openAuthSession: t
	});
	return async ({ user: e, address: t, message: r, redirectUrl: i }) => {
		Cd(e);
		let a = {
			method: yd(e, t) ? "privy_signSmartWalletMessage" : "personal_sign",
			params: [r, t]
		}, { result: o } = await n({
			user: e,
			request: a,
			address: t,
			redirectUrl: i
		});
		return { signature: o };
	};
};
function Td(e) {
	let t = {
		name: "string",
		version: "string",
		chainId: "uint256",
		verifyingContract: "address",
		salt: "bytes32"
	}, n = e.types.EIP712Domain ?? Object.entries(e.domain ?? {}).map(([e, n]) => {
		if (n != null && typeof e == "string" && e in t) return {
			name: e,
			type: t[e]
		};
	}).filter((e) => !!e), r = { ...e.types };
	return r.EIP712Domain = n, {
		...e,
		types: r
	};
}
var Ed = ({ client: e, openAuthSession: t }) => {
	let n = Sd({
		client: e,
		openAuthSession: t
	});
	return async ({ user: e, typedData: t, address: r, redirectUrl: i }) => {
		Cd(e);
		let a = {
			method: yd(e, r) ? "privy_signSmartWalletTypedData" : "eth_signTypedData_v4",
			params: [r, Td(t)]
		}, { result: o } = await n({
			user: e,
			request: a,
			address: r,
			redirectUrl: i
		});
		return { signature: o };
	};
}, Dd = ({ client: e, openAuthSession: t }) => {
	let n = Sd({
		client: e,
		openAuthSession: t
	});
	return async ({ user: e, transaction: t, address: r, redirectUrl: i }) => {
		Cd(e);
		let a = {
			method: yd(e, r) ? "privy_sendSmartWalletTx" : "eth_sendTransaction",
			params: [t]
		}, { result: o } = await n({
			user: e,
			request: a,
			address: r,
			redirectUrl: i
		});
		return { transactionHash: o };
	};
}, Od = Us({
	sendTransaction: () => Dd,
	signMessage: () => wd,
	signTypedData: () => Ed
});
Us({
	linkWithCrossAppAuth: () => vd,
	loginWithCrossAppAuth: () => _d,
	wallet: () => Od
});
function kd(e) {
	if (e.startsWith("eip155:")) return "ethereum";
	if (e.startsWith("solana:")) return "solana";
	if (e.startsWith("bip122:")) return "bitcoin-segwit";
	if (e.startsWith("tron:")) return "tron";
}
function Ad(e, t) {
	let n = kd(e);
	if (!n) return;
	let r = t.linked_accounts.find((e) => e.type === "wallet" && e.chain_type === n && "address" in e && e.address);
	return r && "address" in r ? r.address : void 0;
}
async function jd(e) {
	let { user: t } = await e.privy.user.get();
	if (!t) return {
		ok: !1,
		error: "NOT_AUTHENTICATED"
	};
	let n = Ad(e.caip2, t);
	if (n) return {
		ok: !0,
		address: n
	};
	let r = kd(e.caip2);
	if (!r) return {
		ok: !1,
		error: "UNSUPPORTED_CHAIN"
	};
	try {
		let t = await e.privy.fetchPrivyRoute(rn, { body: { chain_type: r } });
		return await e.privy.user.get(), await e.onWalletCreated?.(), {
			ok: !0,
			address: t.address
		};
	} catch {
		return {
			ok: !1,
			error: "REFUND_WALLET_CREATION_FAILED"
		};
	}
}
async function Md(e) {
	let { user: t } = await e.privy.user.get();
	if (!t) throw Error("NOT_AUTHENTICATED");
	let n = e.refundAddress;
	if (!n) {
		let t = await jd({
			privy: e.privy,
			caip2: e.sourceChain,
			onWalletCreated: e.onWalletCreated
		});
		if (!t.ok) throw Error(t.error);
		n = t.address;
	}
	let r = await e.privy.fetchPrivyRoute(yt, { body: {
		source_chain: e.sourceChain,
		source_currency: e.sourceCurrency,
		destination_chain: e.destinationChain,
		destination_currency: e.destinationCurrency,
		destination_address: e.destinationAddress,
		refund_address: n,
		...e.slippageBps == null ? {} : { slippage_bps: e.slippageBps }
	} });
	return e.privy.track({
		name: "sdk_deposit_address_headless_quote",
		properties: {
			sourceChain: e.sourceChain,
			sourceCurrency: e.sourceCurrency,
			destinationChain: e.destinationChain,
			destinationCurrency: e.destinationCurrency,
			depositAddressId: r.id
		}
	}), r;
}
function Nd(e) {
	return new Promise((t) => {
		setTimeout(() => {
			t();
		}, e);
	});
}
var Pd = async ({ operation: e, until: t, delay: n, interval: r, attempts: i, signal: a }) => {
	n && await Nd(n);
	let o = 0, s, c;
	for (; o < i;) {
		if (a?.aborted) return {
			status: "aborted",
			result: s,
			attempts: o,
			error: c
		};
		o++;
		try {
			if (c = void 0, s = await e(), t(s)) return {
				status: "success",
				result: s,
				attempts: o
			};
			o < i && await Nd(r);
		} catch (e) {
			e instanceof Error && (c = e), o < i && await Nd(r);
		}
	}
	return {
		status: "max_attempts",
		result: s,
		attempts: o,
		error: c
	};
}, Fd = 2e3, Id = 18e5;
function Ld(e, t) {
	return Math.ceil(t / e);
}
function Rd(e) {
	return e.status === "success" ? e.result ? {
		status: "success",
		order: e.result
	} : { status: "timeout" } : e.status === "aborted" ? {
		status: "aborted",
		error: e.error
	} : {
		status: "timeout",
		error: e.error
	};
}
async function zd(e) {
	return await e.privy.fetchPrivyRoute(bt, { params: { order_id: e.orderId } });
}
async function Bd(e) {
	let t = e.pollIntervalMs ?? Fd, n = e.timeoutMs ?? Id, r = e.signal ?? new AbortController().signal;
	return Rd(await Pd({
		operation: async () => {
			let t = await e.privy.fetchPrivyRoute(xt, {
				params: { deposit_address_id: e.depositAddressId },
				query: { after: e.quoteCreatedAt }
			});
			if (t.order) return await e.privy.fetchPrivyRoute(bt, { params: { order_id: t.order.id } });
		},
		until: (e) => e !== void 0,
		delay: t,
		interval: t,
		attempts: Ld(t, n),
		signal: r
	}));
}
async function Vd(e) {
	let t = e.pollIntervalMs ?? Fd, n = e.timeoutMs ?? Id, r = e.signal ?? new AbortController().signal;
	return Rd(await Pd({
		operation: () => e.privy.fetchPrivyRoute(bt, { params: { order_id: e.orderId } }),
		until: (e) => e.status !== "executing",
		delay: t,
		interval: t,
		attempts: Ld(t, n),
		signal: r
	}));
}
var Hd = Us({
	generateDepositAddress: () => Md,
	getConfig: () => Ud,
	getDeposit: () => zd,
	resolveRefundAddress: () => jd,
	waitForCompletion: () => Vd,
	waitForDeposit: () => Bd
});
async function Ud(e) {
	let t = await e.fetchPrivyRoute(St, {});
	return {
		currencies: t.currencies,
		chains: t.chains
	};
}
function Wd(e) {
	let t = e.depositAddressStrategy === void 0 ? {} : { deposit_address_strategy: e.depositAddressStrategy };
	return e.type === "deposit_config" ? {
		type: "deposit_config",
		deposit_config_id: e.depositConfigId,
		...t
	} : {
		type: "inline_route",
		source: e.source,
		destination: e.destination,
		...t
	};
}
async function Gd(e, t, n) {
	let { walletId: r } = n, i = Wd(n), a = e.getCompiledPath(Ct, { params: { wallet_id: r } }), o = String(Date.now() + Jc), { signature: s } = await Kc(t, {
		version: 1,
		url: a,
		method: Ct.method,
		headers: {
			"privy-app-id": e.app.appId,
			[qc]: o
		},
		body: i
	});
	if (Date.now() > Number(o)) throw new H({
		error: "Wallet request expired before it could be sent. Please try again.",
		code: "embedded_wallet_request_expired"
	});
	let c = await e.fetchPrivyRoute(Ct, {
		body: i,
		params: { wallet_id: r },
		headers: {
			"privy-authorization-signature": s,
			[qc]: o
		}
	});
	return e.track({
		name: "sdk_deposit_address_headless_create",
		properties: {
			version: "v3",
			action: "create",
			walletId: r,
			type: n.type,
			...n.type === "inline_route" ? {
				destinationChain: n.destination.chain,
				destinationCurrency: n.destination.asset
			} : { depositConfigId: n.depositConfigId }
		}
	}), c;
}
async function Kd(e, t) {
	let n = await e.fetchPrivyRoute(Et, { body: {
		source: t.source,
		destination: t.destination,
		...t.inputAmount == null ? {} : { input_amount: t.inputAmount },
		...t.slippageBps == null ? {} : { slippage_bps: t.slippageBps }
	} });
	return e.track({
		name: "sdk_deposit_address_headless_quote",
		properties: {
			version: "v3",
			action: "quote",
			sourceChain: t.source.chain,
			sourceCurrency: t.source.asset,
			destinationChain: t.destination.chain,
			destinationCurrency: t.destination.asset
		}
	}), n;
}
function qd(e) {
	let t = Number(e.input_amount), n = Number(e.estimated_output_amount);
	if (Number.isFinite(t) && Number.isFinite(n) && t !== 0) return String(n / t);
}
async function Jd(e, t) {
	return e.fetchPrivyRoute(Tt, { query: { q: t } });
}
async function Yd(e, t) {
	return e.fetchPrivyRoute(Dt, { params: {
		wallet_id: t.walletId,
		order_id: t.orderId
	} });
}
async function Xd(e, t) {
	return e.fetchPrivyRoute(Ot, {
		params: { wallet_id: t.walletId },
		query: { after: t.after }
	});
}
var Zd = {
	ethereum: "eip155:1",
	arbitrum: "eip155:42161",
	avalanche: "eip155:43114",
	arc: "eip155:5042",
	monad: "eip155:143",
	base: "eip155:8453",
	tempo: "eip155:4217",
	linea: "eip155:59144",
	optimism: "eip155:10",
	polygon: "eip155:137",
	bsc: "eip155:56",
	zksync_era: "eip155:324",
	solana: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",
	tron: "tron:mainnet",
	robinhood: "eip155:4663",
	unichain: "eip155:130",
	worldchain: "eip155:480",
	ink: "eip155:57073",
	soneium: "eip155:1868",
	megaeth: "eip155:4326",
	hyperevm: "eip155:999",
	hypercore: "eip155:1337",
	"tempo_zone:00001": "eip155:421700001",
	"tempo_zone:00002": "eip155:421700002",
	tempo_testnet: "eip155:42431",
	"tempo_testnet_zone:00003": "eip155:1424310003",
	hoodi: "eip155:560048",
	sepolia: "eip155:11155111",
	arbitrum_sepolia: "eip155:421614",
	avalanche_fuji: "eip155:43113",
	base_sepolia: "eip155:84532",
	linea_testnet: "eip155:59140",
	optimism_sepolia: "eip155:11155420",
	polygon_amoy: "eip155:80002",
	bsc_testnet: "eip155:97",
	solana_devnet: "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1",
	solana_testnet: "solana:4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z",
	tron_nile: "tron:nile",
	robinhood_testnet: "eip155:46630",
	ink_sepolia: "eip155:763373"
}, Qd = [
	{
		id: "eth",
		symbol: "ETH"
	},
	{
		id: "sol",
		symbol: "SOL"
	},
	{
		id: "pol",
		symbol: "POL"
	},
	{
		id: "trx",
		symbol: "TRX"
	},
	{
		id: "usdc",
		symbol: "USDC"
	},
	{
		id: "usdc_e",
		symbol: "USDC.e"
	},
	{
		id: "usdt",
		symbol: "USDT"
	},
	{
		id: "usdt0",
		symbol: "USDT0"
	},
	{
		id: "usdb",
		symbol: "USDB"
	},
	{
		id: "eurc",
		symbol: "EURC"
	},
	{
		id: "ousd",
		symbol: "OUSD"
	},
	{
		id: "usdg",
		symbol: "USDG"
	},
	{
		id: "pathusd",
		symbol: "PathUSD"
	}
], $d = /* @__PURE__ */ new Set([
	"native",
	"native-token",
	"0x0000000000000000000000000000000000000000",
	"11111111111111111111111111111111"
]);
function ef(e) {
	return $d.has(e.toLowerCase());
}
function tf(e) {
	return e.includes(":");
}
function nf(e) {
	return tf(e) ? e : Zd[e.toLowerCase()] || (/^\d+$/.test(e) ? `eip155:${e}` : e);
}
function rf(e) {
	return ef(e);
}
function af(e) {
	let t = e.toLowerCase();
	return Qd.find((e) => e.id === t || e.symbol.toLowerCase() === t);
}
function of({ symbol: e, address: t }) {
	return af(e)?.id ?? t;
}
function sf({ asset: e, symbol: t, addresses: n }) {
	let r = e.toLowerCase();
	return t.toLowerCase() === r ? !0 : rf(e) ? n.some(ef) : n.some((e) => e.toLowerCase() === r);
}
function cf({ config: e, chain: t, asset: n }) {
	let r = t ? nf(t) : void 0;
	for (let t of e.currencies) {
		let e = r ? t.chains.filter((e) => nf(e.caip2) === r) : t.chains;
		if (e.length !== 0 && sf({
			asset: n,
			symbol: t.symbol,
			addresses: e.map((e) => e.address)
		})) return t.symbol;
	}
	return n.toUpperCase();
}
function lf(e, t, n) {
	return uf(e, n) === uf(t, n);
}
function uf(e, t) {
	if (/^eip155:\d+$/i.test(e)) return e.toLowerCase();
	let n = nf(e);
	if (n !== e || e.includes(":")) return n;
	let r = e.toLowerCase();
	for (let n of Object.values(t.chains)) if (n.caip2 === e || n.display_name.toLowerCase() === r || String(n.chain_id) === e) return n.caip2;
	return n;
}
function df(e, t) {
	return t.asset === "*" || sf({
		asset: t.asset,
		symbol: e.symbol,
		addresses: e.chains.map((e) => e.address)
	});
}
function ff({ caip2: e, asset: t, config: n }) {
	return !t.chain || t.chain === "*" || lf(t.chain, e, n);
}
function pf({ currency: e, source: t, config: n }) {
	switch (t.mode) {
		case "all": return e.chains;
		case "include": {
			let r = t.values.filter((t) => df(e, t));
			return r.length === 0 ? [] : e.chains.filter((e) => r.some((t) => ff({
				caip2: e.caip2,
				asset: t,
				config: n
			})));
		}
		case "exclude": {
			let r = t.values.filter((t) => df(e, t));
			return r.length === 0 ? e.chains : e.chains.filter((e) => !r.some((t) => ff({
				caip2: e.caip2,
				asset: t,
				config: n
			})));
		}
		default: return e.chains;
	}
}
function mf(e, t) {
	return {
		currencies: e.currencies.map((n) => ({
			...n,
			chains: pf({
				currency: n,
				source: t,
				config: e
			})
		})).filter((e) => e.chains.length > 0),
		chains: e.chains
	};
}
var hf = /^T[1-9A-HJ-NP-Za-km-z]{33}$/, gf = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
function _f(e, t) {
	switch (t) {
		case "evm":
		case "hypevm": return h(e, { strict: !1 });
		case "svm": return gf.test(e) && !hf.test(e);
		case "tron":
		case "tvm": return hf.test(e);
		default: return !1;
	}
}
function vf({ accounts: e, selectedChain: t }) {
	return e.find((e) => _f(e.deposit_address, t.vmType))?.deposit_address;
}
var yf = Us({
	createCryptoDepositAccount: () => Gd,
	filterDepositConfig: () => mf,
	findCatalogSymbol: () => cf,
	getCryptoDepositAccountNextOrder: () => Xd,
	getCryptoDepositAccountOrder: () => Yd,
	getCryptoDepositAccountQuote: () => Kd,
	indicativeRateFromQuote: () => qd,
	isNativeAssetAlias: () => rf,
	pickDepositAddressForChain: () => vf,
	quoteSourceAsset: () => of,
	resolveChainAlias: () => nf,
	searchCryptoDepositAccountConfig: () => Jd
}), bf = (e) => e.steps?.find((e) => e.type === "wisdomtree_settlement") ?? null, xf = class {
	#e;
	#t;
	get standardWallet() {
		return this.#e;
	}
	get address() {
		return this.#t.address;
	}
	constructor({ wallet: e, account: t }) {
		this.#e = e, this.#t = t;
	}
	async disconnect() {
		if (!this.#e.features["standard:disconnect"]?.disconnect) throw Error("Wallet does not support disconnect");
		await this.#e.features["standard:disconnect"].disconnect();
	}
	async signMessage(...e) {
		if (!this.#e.features["solana:signMessage"]?.signMessage) throw Error("Wallet does not support signMessage");
		let t = await this.#e.features["solana:signMessage"].signMessage(...e.map((e) => ({
			...e,
			account: this.#t
		})));
		return e.length === 1 ? t[0] : [...t];
	}
	async signTransaction(...e) {
		if (!this.#e.features["solana:signTransaction"]?.signTransaction) throw Error("Wallet does not support signTransaction");
		let t = await this.#e.features["solana:signTransaction"].signTransaction(...e.map((e) => ({
			...e,
			account: this.#t
		})));
		return e.length === 1 ? t[0] : [...t];
	}
	async signAndSendTransaction(...e) {
		if (!this.#e.features["solana:signAndSendTransaction"]?.signAndSendTransaction) throw Error("Wallet does not support signAndSendTransaction");
		let t = await this.#e.features["solana:signAndSendTransaction"].signAndSendTransaction(...e.map((e) => ({
			...e,
			account: this.#t
		})));
		return e.length === 1 ? t[0] : [...t];
	}
	async signAndSendAllTransactions(e) {
		if (!this.#e.features["solana:signAndSendTransaction"]?.signAndSendTransaction) throw Error("Wallet does not support signAndSendTransaction");
		return [...await this.#e.features["solana:signAndSendTransaction"].signAndSendTransaction(...e.map((e) => ({
			...e,
			account: this.#t
		})))];
	}
}, Sf = new Intl.NumberFormat(void 0, {
	style: "currency",
	currency: "USD",
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}), Cf = (e) => Number.isFinite(e) ? Sf.format(Math.abs(e) / 100) : "", wf = {
	month: "short",
	day: "numeric",
	hour: "numeric",
	minute: "2-digit"
}, Tf = new Intl.DateTimeFormat(void 0, wf), Ef = new Intl.DateTimeFormat(void 0, {
	...wf,
	year: "numeric"
}), Df = ({ unixSeconds: e }) => {
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "" : (t.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? Tf : Ef).format(t);
}, Of = [
	"eip155:11155111",
	"eip155:11155420",
	"eip155:80002",
	"eip155:84532",
	"eip155:421614",
	"eip155:43113"
], kf = ["solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1", "solana:devnet"];
({ ...Object.fromEntries(Of.flatMap((e) => {
	let t = Bu[Number.parseInt(e.replace("eip155:", ""))];
	return t ? [[e, {
		stablecoinAddress: t,
		spenderAddress: "0x8cc0d9e8a157b73d1172a22f5066048bda46c0e3"
	}]] : [];
})) }), { ...Object.fromEntries(kf.map((e) => [e, {
	stablecoinAddress: Vu.devnet,
	programId: "cardWArqhdV5jeRXXjUti7cHAa4mj41Nj3Apc6RPZH2",
	merchantId: 1n
}])) };
var Af = Au, jf = {
	login: {
		onComplete: [],
		onError: []
	},
	logout: { onSuccess: [] },
	connectWallet: {
		onSuccess: [],
		onError: []
	},
	connectOrCreateWallet: {
		onSuccess: [],
		onError: []
	},
	createWallet: {
		onSuccess: [],
		onError: []
	},
	linkAccount: {
		onSuccess: [],
		onError: []
	},
	update: {
		onSuccess: [],
		onError: []
	},
	configureMfa: {
		onMfaRequired: [],
		onMfaEnrollmentRequired: []
	},
	setWalletPassword: {
		onSuccess: [],
		onError: []
	},
	setWalletRecovery: {
		onSuccess: [],
		onError: []
	},
	signMessage: {
		onSuccess: [],
		onError: []
	},
	signTypedData: {
		onSuccess: [],
		onError: []
	},
	sendTransaction: {
		onSuccess: [],
		onError: []
	},
	signTransaction: {
		onSuccess: [],
		onError: []
	},
	accessToken: {
		onAccessTokenGranted: [],
		onAccessTokenRemoved: []
	},
	oAuthAuthorization: { onOAuthTokenGrant: [] },
	fundWallet: { onUserExited: [] },
	fundSolanaWallet: { onUserExited: [] },
	customAuth: {
		onAuthenticated: [],
		onUnauthenticated: []
	}
}, Mf = /*#__PURE__*/ (0, ge.createContext)(void 0), Nf = () => (0, ge.useContext)(Mf);
function Pf(e, t) {
	if (!t) return;
	let n = Nf().current[e];
	return (0, ge.useEffect)((() => {
		for (let [r, i] of Object.entries(t)) Object.prototype.hasOwnProperty.call(n, r) || console.warn(`Invalid event type "${r}" for action "${e}"`), n[r]?.push(i);
		return () => {
			for (let [r, i] of Object.entries(t)) Object.prototype.hasOwnProperty.call(n, r) || console.warn(`Invalid event type "${r}" for action "${e}"`), n[r] = n[r]?.filter(((e) => e !== i));
		};
	}), [t]);
}
function Ff(e, t, n, ...r) {
	let i = (e) => {
		console.warn(`[Privy] ${String(t)}.${String(n)} callback failed. This can affect expected SDK behavior.`, e);
	};
	for (let a of e.current[t][n]) try {
		Promise.resolve(a(...r)).catch(i);
	} catch (e) {
		i(e);
	}
}
function If() {
	let e = Nf();
	return (t, n, ...r) => Ff(e, t, n, ...r);
}
var Lf = de((() => ({
	inProgressMfaFlow: void 0,
	mfaEnrollmentPromise: null,
	mfaEnrollmentUiOpen: !1
}))), Rf = Promise.withResolvers?.bind(Promise) ?? (() => {
	let e, t;
	return {
		promise: new Promise(((n, r) => {
			e = n, t = r;
		})),
		resolve: e,
		reject: t
	};
}), zf = (e = new H({
	error: "MFA enrollment canceled",
	code: "mfa_canceled"
})) => {
	Lf.getState().mfaEnrollmentPromise?.reject(e), Lf.setState({
		mfaEnrollmentPromise: null,
		mfaEnrollmentUiOpen: !1
	});
}, Bf = (e) => {
	let t = (0, ge.useRef)(e);
	return (0, ge.useInsertionEffect)((() => {
		t.current = e;
	})), t;
}, Vf = (e) => {
	let t = Lf.getState().mfaEnrollmentPromise;
	if (t) return t.promise;
	let n = Rf();
	Lf.setState({ mfaEnrollmentPromise: n });
	let r = setTimeout((() => zf()), Hf), i = () => clearTimeout(r);
	return n.promise.then(i).catch(i), Ff(e, "configureMfa", "onMfaEnrollmentRequired"), n.promise;
}, Hf = 3e5;
export { vn as $, Fu as A, fd as B, Yc as C, Ru as D, fc as E, xl as F, Af as G, pl as H, dd as I, ju as J, V as K, Js as L, Yu as M, Zu as N, bf as O, Pd as P, En as Q, zu as R, $u as S, Hu as T, id as U, xu as V, ud as W, J as X, yf as Y, Bs as Z, xf as _, en as _t, If as a, mn as at, Cf as b, Ff as c, Qt as ct, Bu as d, Zt as dt, T as et, Ju as f, Xt as ft, Hd as g, $t as gt, Iu as h, Jt as ht, Lf as i, hn as it, Xu as j, Mu as k, Rf as l, tn as lt, Lu as m, Yt as mt, Bf as n, yn as nt, Vf as o, yt as ot, Nu as p, wt as pt, Pu as q, jf as r, gn as rt, Mf as s, St as st, zf as t, bn as tt, Pf as u, qt as ut, Df as v, S as vt, Vc as w, ed as x, K as y, bu as z };
