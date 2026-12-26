import { a as e, i as t, n, o as r, r as i, t as a } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as o, t as s } from "./dist-Bt2QReYG.js";
import { n as c, t as l } from "./dist-nI4gDZCH.js";
// node_modules/events/events.js
var u = /* @__PURE__ */ a(((e, t) => {
	var n = typeof Reflect == "object" ? Reflect : null, r = n && typeof n.apply == "function" ? n.apply : function(e, t, n) {
		return Function.prototype.apply.call(e, t, n);
	}, i = n && typeof n.ownKeys == "function" ? n.ownKeys : Object.getOwnPropertySymbols ? function(e) {
		return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
	} : function(e) {
		return Object.getOwnPropertyNames(e);
	};
	function a(e) {
		console && console.warn && console.warn(e);
	}
	var o = Number.isNaN || function(e) {
		return e !== e;
	};
	function s() {
		s.init.call(this);
	}
	t.exports = s, t.exports.once = y, s.EventEmitter = s, s.prototype._events = void 0, s.prototype._eventsCount = 0, s.prototype._maxListeners = void 0;
	var c = 10;
	function l(e) {
		if (typeof e != "function") throw TypeError("The \"listener\" argument must be of type Function. Received type " + typeof e);
	}
	Object.defineProperty(s, "defaultMaxListeners", {
		enumerable: !0,
		get: function() {
			return c;
		},
		set: function(e) {
			if (typeof e != "number" || e < 0 || o(e)) throw RangeError("The value of \"defaultMaxListeners\" is out of range. It must be a non-negative number. Received " + e + ".");
			c = e;
		}
	}), s.init = function() {
		(this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
	}, s.prototype.setMaxListeners = function(e) {
		if (typeof e != "number" || e < 0 || o(e)) throw RangeError("The value of \"n\" is out of range. It must be a non-negative number. Received " + e + ".");
		return this._maxListeners = e, this;
	};
	function u(e) {
		return e._maxListeners === void 0 ? s.defaultMaxListeners : e._maxListeners;
	}
	s.prototype.getMaxListeners = function() {
		return u(this);
	}, s.prototype.emit = function(e) {
		for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
		var i = e === "error", a = this._events;
		if (a !== void 0) i &&= a.error === void 0;
		else if (!i) return !1;
		if (i) {
			var o;
			if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
			var s = /* @__PURE__ */ Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
			throw s.context = o, s;
		}
		var c = a[e];
		if (c === void 0) return !1;
		if (typeof c == "function") r(c, this, t);
		else for (var l = c.length, u = g(c, l), n = 0; n < l; ++n) r(u[n], this, t);
		return !0;
	};
	function d(e, t, n, r) {
		var i, o, s;
		if (l(n), o = e._events, o === void 0 ? (o = e._events = Object.create(null), e._eventsCount = 0) : (o.newListener !== void 0 && (e.emit("newListener", t, n.listener ? n.listener : n), o = e._events), s = o[t]), s === void 0) s = o[t] = n, ++e._eventsCount;
		else if (typeof s == "function" ? s = o[t] = r ? [n, s] : [s, n] : r ? s.unshift(n) : s.push(n), i = u(e), i > 0 && s.length > i && !s.warned) {
			s.warned = !0;
			var c = /* @__PURE__ */ Error("Possible EventEmitter memory leak detected. " + s.length + " " + String(t) + " listeners added. Use emitter.setMaxListeners() to increase limit");
			c.name = "MaxListenersExceededWarning", c.emitter = e, c.type = t, c.count = s.length, a(c);
		}
		return e;
	}
	s.prototype.addListener = function(e, t) {
		return d(this, e, t, !1);
	}, s.prototype.on = s.prototype.addListener, s.prototype.prependListener = function(e, t) {
		return d(this, e, t, !0);
	};
	function f() {
		if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
	}
	function p(e, t, n) {
		var r = {
			fired: !1,
			wrapFn: void 0,
			target: e,
			type: t,
			listener: n
		}, i = f.bind(r);
		return i.listener = n, r.wrapFn = i, i;
	}
	s.prototype.once = function(e, t) {
		return l(t), this.on(e, p(this, e, t)), this;
	}, s.prototype.prependOnceListener = function(e, t) {
		return l(t), this.prependListener(e, p(this, e, t)), this;
	}, s.prototype.removeListener = function(e, t) {
		var n, r, i, a, o;
		if (l(t), r = this._events, r === void 0 || (n = r[e], n === void 0)) return this;
		if (n === t || n.listener === t) --this._eventsCount === 0 ? this._events = Object.create(null) : (delete r[e], r.removeListener && this.emit("removeListener", e, n.listener || t));
		else if (typeof n != "function") {
			for (i = -1, a = n.length - 1; a >= 0; a--) if (n[a] === t || n[a].listener === t) {
				o = n[a].listener, i = a;
				break;
			}
			if (i < 0) return this;
			i === 0 ? n.shift() : _(n, i), n.length === 1 && (r[e] = n[0]), r.removeListener !== void 0 && this.emit("removeListener", e, o || t);
		}
		return this;
	}, s.prototype.off = s.prototype.removeListener, s.prototype.removeAllListeners = function(e) {
		var t, n = this._events, r;
		if (n === void 0) return this;
		if (n.removeListener === void 0) return arguments.length === 0 ? (this._events = Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = Object.create(null) : delete n[e]), this;
		if (arguments.length === 0) {
			var i = Object.keys(n), a;
			for (r = 0; r < i.length; ++r) a = i[r], a !== "removeListener" && this.removeAllListeners(a);
			return this.removeAllListeners("removeListener"), this._events = Object.create(null), this._eventsCount = 0, this;
		}
		if (t = n[e], typeof t == "function") this.removeListener(e, t);
		else if (t !== void 0) for (r = t.length - 1; r >= 0; r--) this.removeListener(e, t[r]);
		return this;
	};
	function m(e, t, n) {
		var r = e._events;
		if (r === void 0) return [];
		var i = r[t];
		return i === void 0 ? [] : typeof i == "function" ? n ? [i.listener || i] : [i] : n ? v(i) : g(i, i.length);
	}
	s.prototype.listeners = function(e) {
		return m(this, e, !0);
	}, s.prototype.rawListeners = function(e) {
		return m(this, e, !1);
	}, s.listenerCount = function(e, t) {
		return typeof e.listenerCount == "function" ? e.listenerCount(t) : h.call(e, t);
	}, s.prototype.listenerCount = h;
	function h(e) {
		var t = this._events;
		if (t !== void 0) {
			var n = t[e];
			if (typeof n == "function") return 1;
			if (n !== void 0) return n.length;
		}
		return 0;
	}
	s.prototype.eventNames = function() {
		return this._eventsCount > 0 ? i(this._events) : [];
	};
	function g(e, t) {
		for (var n = Array(t), r = 0; r < t; ++r) n[r] = e[r];
		return n;
	}
	function _(e, t) {
		for (; t + 1 < e.length; t++) e[t] = e[t + 1];
		e.pop();
	}
	function v(e) {
		for (var t = Array(e.length), n = 0; n < t.length; ++n) t[n] = e[n].listener || e[n];
		return t;
	}
	function y(e, t) {
		return new Promise(function(n, r) {
			function i(n) {
				e.removeListener(t, a), r(n);
			}
			function a() {
				typeof e.removeListener == "function" && e.removeListener("error", i), n([].slice.call(arguments));
			}
			x(e, t, a, { once: !0 }), t !== "error" && b(e, i, { once: !0 });
		});
	}
	function b(e, t, n) {
		typeof e.on == "function" && x(e, "error", t, n);
	}
	function x(e, t, n, r) {
		if (typeof e.on == "function") r.once ? e.once(t, n) : e.on(t, n);
		else if (typeof e.addEventListener == "function") e.addEventListener(t, function i(a) {
			r.once && e.removeEventListener(t, i), n(a);
		});
		else throw TypeError("The \"emitter\" argument must be of type EventEmitter. Received type " + typeof e);
	}
})), d = /* @__PURE__ */ i({
	__assign: () => O,
	__asyncDelegator: () => ee,
	__asyncGenerator: () => E,
	__asyncValues: () => te,
	__await: () => T,
	__awaiter: () => _,
	__classPrivateFieldGet: () => ae,
	__classPrivateFieldSet: () => oe,
	__createBinding: () => y,
	__decorate: () => m,
	__exportStar: () => b,
	__extends: () => f,
	__generator: () => v,
	__importDefault: () => ie,
	__importStar: () => re,
	__makeTemplateObject: () => ne,
	__metadata: () => g,
	__param: () => h,
	__read: () => S,
	__rest: () => p,
	__spread: () => C,
	__spreadArrays: () => w,
	__values: () => x
});
function f(e, t) {
	D(e, t);
	function n() {
		this.constructor = e;
	}
	e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
function p(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function m(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
function h(e, t) {
	return function(n, r) {
		t(n, r, e);
	};
}
function g(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
function _(e, t, n, r) {
	function i(e) {
		return e instanceof n ? e : new n(function(t) {
			t(e);
		});
	}
	return new (n ||= Promise)(function(n, a) {
		function o(e) {
			try {
				c(r.next(e));
			} catch (e) {
				a(e);
			}
		}
		function s(e) {
			try {
				c(r.throw(e));
			} catch (e) {
				a(e);
			}
		}
		function c(e) {
			e.done ? n(e.value) : i(e.value).then(o, s);
		}
		c((r = r.apply(e, t || [])).next());
	});
}
function v(e, t) {
	var n = {
		label: 0,
		sent: function() {
			if (a[0] & 1) throw a[1];
			return a[1];
		},
		trys: [],
		ops: []
	}, r, i, a, o = {
		next: s(0),
		throw: s(1),
		return: s(2)
	};
	return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
		return this;
	}), o;
	function s(e) {
		return function(t) {
			return c([e, t]);
		};
	}
	function c(o) {
		if (r) throw TypeError("Generator is already executing.");
		for (; n;) try {
			if (r = 1, i && (a = o[0] & 2 ? i.return : o[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, o[1])).done) return a;
			switch (i = 0, a && (o = [o[0] & 2, a.value]), o[0]) {
				case 0:
				case 1:
					a = o;
					break;
				case 4: return n.label++, {
					value: o[1],
					done: !1
				};
				case 5:
					n.label++, i = o[1], o = [0];
					continue;
				case 7:
					o = n.ops.pop(), n.trys.pop();
					continue;
				default:
					if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (o[0] === 6 || o[0] === 2)) {
						n = 0;
						continue;
					}
					if (o[0] === 3 && (!a || o[1] > a[0] && o[1] < a[3])) {
						n.label = o[1];
						break;
					}
					if (o[0] === 6 && n.label < a[1]) {
						n.label = a[1], a = o;
						break;
					}
					if (a && n.label < a[2]) {
						n.label = a[2], n.ops.push(o);
						break;
					}
					a[2] && n.ops.pop(), n.trys.pop();
					continue;
			}
			o = t.call(e, n);
		} catch (e) {
			o = [6, e], i = 0;
		} finally {
			r = a = 0;
		}
		if (o[0] & 5) throw o[1];
		return {
			value: o[0] ? o[1] : void 0,
			done: !0
		};
	}
}
function y(e, t, n, r) {
	r === void 0 && (r = n), e[r] = t[n];
}
function b(e, t) {
	for (var n in e) n !== "default" && !t.hasOwnProperty(n) && (t[n] = e[n]);
}
function x(e) {
	var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], r = 0;
	if (n) return n.call(e);
	if (e && typeof e.length == "number") return { next: function() {
		return e && r >= e.length && (e = void 0), {
			value: e && e[r++],
			done: !e
		};
	} };
	throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function S(e, t) {
	var n = typeof Symbol == "function" && e[Symbol.iterator];
	if (!n) return e;
	var r = n.call(e), i, a = [], o;
	try {
		for (; (t === void 0 || t-- > 0) && !(i = r.next()).done;) a.push(i.value);
	} catch (e) {
		o = { error: e };
	} finally {
		try {
			i && !i.done && (n = r.return) && n.call(r);
		} finally {
			if (o) throw o.error;
		}
	}
	return a;
}
function C() {
	for (var e = [], t = 0; t < arguments.length; t++) e = e.concat(S(arguments[t]));
	return e;
}
function w() {
	for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
	for (var r = Array(e), i = 0, t = 0; t < n; t++) for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
	return r;
}
function T(e) {
	return this instanceof T ? (this.v = e, this) : new T(e);
}
function E(e, t, n) {
	if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
	var r = n.apply(e, t || []), i, a = [];
	return i = {}, o("next"), o("throw"), o("return"), i[Symbol.asyncIterator] = function() {
		return this;
	}, i;
	function o(e) {
		r[e] && (i[e] = function(t) {
			return new Promise(function(n, r) {
				a.push([
					e,
					t,
					n,
					r
				]) > 1 || s(e, t);
			});
		});
	}
	function s(e, t) {
		try {
			c(r[e](t));
		} catch (e) {
			d(a[0][3], e);
		}
	}
	function c(e) {
		e.value instanceof T ? Promise.resolve(e.value.v).then(l, u) : d(a[0][2], e);
	}
	function l(e) {
		s("next", e);
	}
	function u(e) {
		s("throw", e);
	}
	function d(e, t) {
		e(t), a.shift(), a.length && s(a[0][0], a[0][1]);
	}
}
function ee(e) {
	var t = {}, n;
	return r("next"), r("throw", function(e) {
		throw e;
	}), r("return"), t[Symbol.iterator] = function() {
		return this;
	}, t;
	function r(r, i) {
		t[r] = e[r] ? function(t) {
			return (n = !n) ? {
				value: T(e[r](t)),
				done: r === "return"
			} : i ? i(t) : t;
		} : i;
	}
}
function te(e) {
	if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
	var t = e[Symbol.asyncIterator], n;
	return t ? t.call(e) : (e = typeof x == "function" ? x(e) : e[Symbol.iterator](), n = {}, r("next"), r("throw"), r("return"), n[Symbol.asyncIterator] = function() {
		return this;
	}, n);
	function r(t) {
		n[t] = e[t] && function(n) {
			return new Promise(function(r, a) {
				n = e[t](n), i(r, a, n.done, n.value);
			});
		};
	}
	function i(e, t, n, r) {
		Promise.resolve(r).then(function(t) {
			e({
				value: t,
				done: n
			});
		}, t);
	}
}
function ne(e, t) {
	return Object.defineProperty ? Object.defineProperty(e, "raw", { value: t }) : e.raw = t, e;
}
function re(e) {
	if (e && e.__esModule) return e;
	var t = {};
	if (e != null) for (var n in e) Object.hasOwnProperty.call(e, n) && (t[n] = e[n]);
	return t.default = e, t;
}
function ie(e) {
	return e && e.__esModule ? e : { default: e };
}
function ae(e, t) {
	if (!t.has(e)) throw TypeError("attempted to get private field on non-instance");
	return t.get(e);
}
function oe(e, t, n) {
	if (!t.has(e)) throw TypeError("attempted to set private field on non-instance");
	return t.set(e, n), n;
}
var D, O, se = n((() => {
	D = function(e, t) {
		return D = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
			e.__proto__ = t;
		} || function(e, t) {
			for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
		}, D(e, t);
	}, O = function() {
		return O = Object.assign || function(e) {
			for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
			return e;
		}, O.apply(this, arguments);
	};
}));
s(), c();
var ce = /* @__PURE__ */ r(u()), le = (e) => JSON.stringify(e, (e, t) => typeof t == "bigint" ? t.toString() + "n" : t), ue = (e) => {
	let t = e.replace(/([\[:])?(\d{17,}|(?:[9](?:[1-9]07199254740991|0[1-9]7199254740991|00[8-9]199254740991|007[2-9]99254740991|007199[3-9]54740991|0071992[6-9]4740991|00719925[5-9]740991|007199254[8-9]40991|0071992547[5-9]0991|00719925474[1-9]991|00719925474099[2-9])))([,\}\]])/g, "$1\"$2n\"$3");
	return JSON.parse(t, (e, t) => typeof t == "string" && t.match(/^\d+n$/) ? BigInt(t.substring(0, t.length - 1)) : t);
};
function de(e) {
	if (typeof e != "string") throw Error(`Cannot safe json parse value of type ${typeof e}`);
	try {
		return ue(e);
	} catch {
		return e;
	}
}
function k(e) {
	return typeof e == "string" ? e : le(e) || "";
}
// node_modules/@walletconnect/jsonrpc-utils/dist/esm/constants.js
var fe = "PARSE_ERROR", pe = "INVALID_REQUEST", me = "METHOD_NOT_FOUND", he = "INVALID_PARAMS", A = "INTERNAL_ERROR", j = "SERVER_ERROR", ge = [
	-32700,
	-32600,
	-32601,
	-32602,
	-32603
], M = [-32e3, -32099], N = {
	[fe]: {
		code: -32700,
		message: "Parse error"
	},
	[pe]: {
		code: -32600,
		message: "Invalid Request"
	},
	[me]: {
		code: -32601,
		message: "Method not found"
	},
	[he]: {
		code: -32602,
		message: "Invalid params"
	},
	[A]: {
		code: -32603,
		message: "Internal error"
	},
	[j]: {
		code: -32e3,
		message: "Server error"
	}
}, P = j;
// node_modules/@walletconnect/jsonrpc-utils/dist/esm/error.js
function _e(e) {
	return e <= M[0] && e >= M[1];
}
function F(e) {
	return ge.includes(e);
}
function I(e) {
	return typeof e == "number";
}
function L(e) {
	return Object.keys(N).includes(e) ? N[e] : N[P];
}
function R(e) {
	return Object.values(N).find((t) => t.code === e) || N[P];
}
function ve(e) {
	if (e.error.code === void 0) return {
		valid: !1,
		error: "Missing code for JSON-RPC error"
	};
	if (e.error.message === void 0) return {
		valid: !1,
		error: "Missing message for JSON-RPC error"
	};
	if (!I(e.error.code)) return {
		valid: !1,
		error: `Invalid error code type for JSON-RPC: ${e.error.code}`
	};
	if (F(e.error.code)) {
		let t = R(e.error.code);
		if (t.message !== N.SERVER_ERROR.message && e.error.message === t.message) return {
			valid: !1,
			error: `Invalid error code message for JSON-RPC: ${e.error.code}`
		};
	}
	return { valid: !0 };
}
function z(e, t, n) {
	return e.message.includes("getaddrinfo ENOTFOUND") || e.message.includes("connect ECONNREFUSED") ? /* @__PURE__ */ Error(`Unavailable ${n} RPC url at ${t}`) : e;
}
// node_modules/@walletconnect/environment/dist/cjs/crypto.js
var ye = /* @__PURE__ */ a(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.isBrowserCryptoAvailable = e.getSubtleCrypto = e.getBrowerCrypto = void 0;
	function t() {
		return l?.crypto || l?.msCrypto || {};
	}
	e.getBrowerCrypto = t;
	function n() {
		let e = t();
		return e.subtle || e.webkitSubtle;
	}
	e.getSubtleCrypto = n, e.isBrowserCryptoAvailable = function() {
		return !!t() && !!n();
	};
})), be = /* @__PURE__ */ a(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.isBrowser = e.isNode = e.isReactNative = void 0;
	function t() {
		return typeof document > "u" && typeof navigator < "u" && navigator.product === "ReactNative";
	}
	e.isReactNative = t;
	function n() {
		return o !== void 0 && o.versions !== void 0 && o.versions.node !== void 0;
	}
	e.isNode = n, e.isBrowser = function() {
		return !t() && !n();
	};
})), xe = /* @__PURE__ */ a(((t) => {
	Object.defineProperty(t, "__esModule", { value: !0 });
	var n = (se(), e(d));
	n.__exportStar(ye(), t), n.__exportStar(be(), t);
})), Se = /* @__PURE__ */ i({ isNodeJs: () => we }, 2), Ce = xe();
t(Se, /* @__PURE__ */ r(xe()));
var we = Ce.isNode;
// node_modules/@walletconnect/jsonrpc-utils/dist/esm/format.js
function B(e = 3) {
	return Date.now() * 10 ** e + Math.floor(Math.random() * 10 ** e);
}
function V(e = 6) {
	return BigInt(B(e));
}
function H(e, t, n) {
	return {
		id: n || B(),
		jsonrpc: "2.0",
		method: e,
		params: t
	};
}
function Te(e, t) {
	return {
		id: e,
		jsonrpc: "2.0",
		result: t
	};
}
function U(e, t, n) {
	return {
		id: e,
		jsonrpc: "2.0",
		error: Ee(t, n)
	};
}
function Ee(e, t) {
	return e === void 0 ? L(A) : (typeof e == "string" && (e = Object.assign(Object.assign({}, L(j)), { message: e })), t !== void 0 && (e.data = t), F(e.code) && (e = R(e.code)), e);
}
// node_modules/@walletconnect/jsonrpc-utils/dist/esm/routing.js
function De(e) {
	return e.includes("*") ? G(e) : !/\W/g.test(e);
}
function W(e) {
	return e === "*";
}
function G(e) {
	return W(e) ? !0 : !(!e.includes("*") || e.split("*").length !== 2 || e.split("*").filter((e) => e.trim() === "").length !== 1);
}
function Oe(e) {
	return !W(e) && G(e) && !e.split("*")[0].trim();
}
function ke(e) {
	return !W(e) && G(e) && !e.split("*")[1].trim();
}
// node_modules/@walletconnect/jsonrpc-types/dist/index.es.js
var K = class {}, Ae = class extends K {
	constructor(e) {
		super();
	}
}, je = class extends K {
	constructor() {
		super();
	}
}, Me = class extends je {
	constructor(e) {
		super();
	}
}, Ne = "^https?:", Pe = "^wss?:";
function Fe(e) {
	let t = e.match(/* @__PURE__ */ new RegExp(/^\w+:/, "gi"));
	if (t && t.length) return t[0];
}
function Ie(e, t) {
	let n = Fe(e);
	return n !== void 0 && new RegExp(t).test(n);
}
function q(e) {
	return Ie(e, Ne);
}
function Le(e) {
	return Ie(e, Pe);
}
function Re(e) {
	return (/* @__PURE__ */ RegExp("wss?://localhost(:d{2,5})?")).test(e);
}
// node_modules/@walletconnect/jsonrpc-utils/dist/esm/validators.js
function J(e) {
	return typeof e == "object" && "id" in e && "jsonrpc" in e && e.jsonrpc === "2.0";
}
function ze(e) {
	return J(e) && "method" in e;
}
function Y(e) {
	return J(e) && (X(e) || Z(e));
}
function X(e) {
	return "result" in e;
}
function Z(e) {
	return "error" in e;
}
function Be(e) {
	return "error" in e && e.valid === !1;
}
// node_modules/@walletconnect/jsonrpc-utils/dist/esm/index.js
var Ve = /* @__PURE__ */ i({
	DEFAULT_ERROR: () => P,
	IBaseJsonRpcProvider: () => je,
	IEvents: () => K,
	IJsonRpcConnection: () => Ae,
	IJsonRpcProvider: () => Me,
	INTERNAL_ERROR: () => A,
	INVALID_PARAMS: () => he,
	INVALID_REQUEST: () => pe,
	METHOD_NOT_FOUND: () => me,
	PARSE_ERROR: () => fe,
	RESERVED_ERROR_CODES: () => ge,
	SERVER_ERROR: () => j,
	SERVER_ERROR_CODE_RANGE: () => M,
	STANDARD_ERROR_MAP: () => N,
	formatErrorMessage: () => Ee,
	formatJsonRpcError: () => U,
	formatJsonRpcRequest: () => H,
	formatJsonRpcResult: () => Te,
	getBigIntRpcId: () => V,
	getError: () => L,
	getErrorByCode: () => R,
	isHttpUrl: () => q,
	isJsonRpcError: () => Z,
	isJsonRpcPayload: () => J,
	isJsonRpcRequest: () => ze,
	isJsonRpcResponse: () => Y,
	isJsonRpcResult: () => X,
	isJsonRpcValidationInvalid: () => Be,
	isLocalhostUrl: () => Re,
	isNodeJs: () => we,
	isReservedErrorCode: () => F,
	isServerErrorCode: () => _e,
	isValidDefaultRoute: () => W,
	isValidErrorCode: () => I,
	isValidLeadingWildcardRoute: () => Oe,
	isValidRoute: () => De,
	isValidTrailingWildcardRoute: () => ke,
	isValidWildcardRoute: () => G,
	isWsUrl: () => Le,
	parseConnectionError: () => z,
	payloadId: () => B,
	validateJsonRpcError: () => ve
}, 2);
t(Ve, Se);
// node_modules/@walletconnect/jsonrpc-provider/dist/index.es.js
var He = class extends Me {
	constructor(e) {
		super(e), this.events = new ce.EventEmitter(), this.hasRegisteredEventListeners = !1, this.connection = this.setConnection(e), this.connection.connected && this.registerEventListeners();
	}
	async connect(e = this.connection) {
		await this.open(e);
	}
	async disconnect() {
		await this.close();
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
	async request(e, t) {
		return this.requestStrict(H(e.method, e.params || [], e.id || V().toString()), t);
	}
	async requestStrict(e, t) {
		return new Promise(async (n, r) => {
			if (!this.connection.connected) try {
				await this.open();
			} catch (e) {
				r(e);
			}
			this.events.on(`${e.id}`, (e) => {
				Z(e) ? r(e.error) : n(e.result);
			});
			try {
				await this.connection.send(e, t);
			} catch (e) {
				r(e);
			}
		});
	}
	setConnection(e = this.connection) {
		return e;
	}
	onPayload(e) {
		this.events.emit("payload", e), Y(e) ? this.events.emit(`${e.id}`, e) : this.events.emit("message", {
			type: e.method,
			data: e.params
		});
	}
	onClose(e) {
		e && e.code === 3e3 && this.events.emit("error", /* @__PURE__ */ Error(`WebSocket connection closed abnormally with code: ${e.code} ${e.reason ? `(${e.reason})` : ""}`)), this.events.emit("disconnect");
	}
	async open(e = this.connection) {
		this.connection === e && this.connection.connected || (this.connection.connected && this.close(), typeof e == "string" && (await this.connection.open(e), e = this.connection), this.connection = this.setConnection(e), await this.connection.open(), this.registerEventListeners(), this.events.emit("connect"));
	}
	async close() {
		await this.connection.close();
	}
	registerEventListeners() {
		this.hasRegisteredEventListeners ||= (this.connection.on("payload", (e) => this.onPayload(e)), this.connection.on("close", (e) => this.onClose(e)), this.connection.on("error", (e) => this.events.emit("error", e)), this.connection.on("register_error", (e) => this.onClose()), !0);
	}
}, Q = /* @__PURE__ */ r((/* @__PURE__ */ a(((e, t) => {
	c();
	var n = typeof globalThis < "u" && globalThis || typeof self < "u" && self || l !== void 0 && l, r = (function() {
		function e() {
			this.fetch = !1, this.DOMException = n.DOMException;
		}
		return e.prototype = n, new e();
	})();
	(function(e) {
		(function(t) {
			var n = e !== void 0 && e || typeof self < "u" && self || l !== void 0 && l || {}, r = {
				searchParams: "URLSearchParams" in n,
				iterable: "Symbol" in n && "iterator" in Symbol,
				blob: "FileReader" in n && "Blob" in n && (function() {
					try {
						return new Blob(), !0;
					} catch {
						return !1;
					}
				})(),
				formData: "FormData" in n,
				arrayBuffer: "ArrayBuffer" in n
			};
			function i(e) {
				return e && DataView.prototype.isPrototypeOf(e);
			}
			if (r.arrayBuffer) var a = [
				"[object Int8Array]",
				"[object Uint8Array]",
				"[object Uint8ClampedArray]",
				"[object Int16Array]",
				"[object Uint16Array]",
				"[object Int32Array]",
				"[object Uint32Array]",
				"[object Float32Array]",
				"[object Float64Array]"
			], o = ArrayBuffer.isView || function(e) {
				return e && a.indexOf(Object.prototype.toString.call(e)) > -1;
			};
			function s(e) {
				if (typeof e != "string" && (e = String(e)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(e) || e === "") throw TypeError("Invalid character in header field name: \"" + e + "\"");
				return e.toLowerCase();
			}
			function c(e) {
				return typeof e != "string" && (e = String(e)), e;
			}
			function u(e) {
				var t = { next: function() {
					var t = e.shift();
					return {
						done: t === void 0,
						value: t
					};
				} };
				return r.iterable && (t[Symbol.iterator] = function() {
					return t;
				}), t;
			}
			function d(e) {
				this.map = {}, e instanceof d ? e.forEach(function(e, t) {
					this.append(t, e);
				}, this) : Array.isArray(e) ? e.forEach(function(e) {
					if (e.length != 2) throw TypeError("Headers constructor: expected name/value pair to be length 2, found" + e.length);
					this.append(e[0], e[1]);
				}, this) : e && Object.getOwnPropertyNames(e).forEach(function(t) {
					this.append(t, e[t]);
				}, this);
			}
			d.prototype.append = function(e, t) {
				e = s(e), t = c(t);
				var n = this.map[e];
				this.map[e] = n ? n + ", " + t : t;
			}, d.prototype.delete = function(e) {
				delete this.map[s(e)];
			}, d.prototype.get = function(e) {
				return e = s(e), this.has(e) ? this.map[e] : null;
			}, d.prototype.has = function(e) {
				return this.map.hasOwnProperty(s(e));
			}, d.prototype.set = function(e, t) {
				this.map[s(e)] = c(t);
			}, d.prototype.forEach = function(e, t) {
				for (var n in this.map) this.map.hasOwnProperty(n) && e.call(t, this.map[n], n, this);
			}, d.prototype.keys = function() {
				var e = [];
				return this.forEach(function(t, n) {
					e.push(n);
				}), u(e);
			}, d.prototype.values = function() {
				var e = [];
				return this.forEach(function(t) {
					e.push(t);
				}), u(e);
			}, d.prototype.entries = function() {
				var e = [];
				return this.forEach(function(t, n) {
					e.push([n, t]);
				}), u(e);
			}, r.iterable && (d.prototype[Symbol.iterator] = d.prototype.entries);
			function f(e) {
				if (!e._noBody) {
					if (e.bodyUsed) return Promise.reject(/* @__PURE__ */ TypeError("Already read"));
					e.bodyUsed = !0;
				}
			}
			function p(e) {
				return new Promise(function(t, n) {
					e.onload = function() {
						t(e.result);
					}, e.onerror = function() {
						n(e.error);
					};
				});
			}
			function m(e) {
				var t = new FileReader(), n = p(t);
				return t.readAsArrayBuffer(e), n;
			}
			function h(e) {
				var t = new FileReader(), n = p(t), r = /charset=([A-Za-z0-9_-]+)/.exec(e.type), i = r ? r[1] : "utf-8";
				return t.readAsText(e, i), n;
			}
			function g(e) {
				for (var t = new Uint8Array(e), n = Array(t.length), r = 0; r < t.length; r++) n[r] = String.fromCharCode(t[r]);
				return n.join("");
			}
			function _(e) {
				if (e.slice) return e.slice(0);
				var t = new Uint8Array(e.byteLength);
				return t.set(new Uint8Array(e)), t.buffer;
			}
			function v() {
				return this.bodyUsed = !1, this._initBody = function(e) {
					this.bodyUsed = this.bodyUsed, this._bodyInit = e, e ? typeof e == "string" ? this._bodyText = e : r.blob && Blob.prototype.isPrototypeOf(e) ? this._bodyBlob = e : r.formData && FormData.prototype.isPrototypeOf(e) ? this._bodyFormData = e : r.searchParams && URLSearchParams.prototype.isPrototypeOf(e) ? this._bodyText = e.toString() : r.arrayBuffer && r.blob && i(e) ? (this._bodyArrayBuffer = _(e.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(e) || o(e)) ? this._bodyArrayBuffer = _(e) : this._bodyText = e = Object.prototype.toString.call(e) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof e == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(e) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
				}, r.blob && (this.blob = function() {
					var e = f(this);
					if (e) return e;
					if (this._bodyBlob) return Promise.resolve(this._bodyBlob);
					if (this._bodyArrayBuffer) return Promise.resolve(new Blob([this._bodyArrayBuffer]));
					if (this._bodyFormData) throw Error("could not read FormData body as blob");
					return Promise.resolve(new Blob([this._bodyText]));
				}), this.arrayBuffer = function() {
					if (this._bodyArrayBuffer) return f(this) || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset, this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength)) : Promise.resolve(this._bodyArrayBuffer));
					if (r.blob) return this.blob().then(m);
					throw Error("could not read as ArrayBuffer");
				}, this.text = function() {
					var e = f(this);
					if (e) return e;
					if (this._bodyBlob) return h(this._bodyBlob);
					if (this._bodyArrayBuffer) return Promise.resolve(g(this._bodyArrayBuffer));
					if (this._bodyFormData) throw Error("could not read FormData body as text");
					return Promise.resolve(this._bodyText);
				}, r.formData && (this.formData = function() {
					return this.text().then(S);
				}), this.json = function() {
					return this.text().then(JSON.parse);
				}, this;
			}
			var y = [
				"CONNECT",
				"DELETE",
				"GET",
				"HEAD",
				"OPTIONS",
				"PATCH",
				"POST",
				"PUT",
				"TRACE"
			];
			function b(e) {
				var t = e.toUpperCase();
				return y.indexOf(t) > -1 ? t : e;
			}
			function x(e, t) {
				if (!(this instanceof x)) throw TypeError("Please use the \"new\" operator, this DOM object constructor cannot be called as a function.");
				t ||= {};
				var r = t.body;
				if (e instanceof x) {
					if (e.bodyUsed) throw TypeError("Already read");
					this.url = e.url, this.credentials = e.credentials, t.headers || (this.headers = new d(e.headers)), this.method = e.method, this.mode = e.mode, this.signal = e.signal, !r && e._bodyInit != null && (r = e._bodyInit, e.bodyUsed = !0);
				} else this.url = String(e);
				if (this.credentials = t.credentials || this.credentials || "same-origin", (t.headers || !this.headers) && (this.headers = new d(t.headers)), this.method = b(t.method || this.method || "GET"), this.mode = t.mode || this.mode || null, this.signal = t.signal || this.signal || function() {
					if ("AbortController" in n) return new AbortController().signal;
				}(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && r) throw TypeError("Body not allowed for GET or HEAD requests");
				if (this._initBody(r), (this.method === "GET" || this.method === "HEAD") && (t.cache === "no-store" || t.cache === "no-cache")) {
					var i = /([?&])_=[^&]*/;
					if (i.test(this.url)) this.url = this.url.replace(i, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
					else {
						var a = /\?/;
						this.url += (a.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
					}
				}
			}
			x.prototype.clone = function() {
				return new x(this, { body: this._bodyInit });
			};
			function S(e) {
				var t = new FormData();
				return e.trim().split("&").forEach(function(e) {
					if (e) {
						var n = e.split("="), r = n.shift().replace(/\+/g, " "), i = n.join("=").replace(/\+/g, " ");
						t.append(decodeURIComponent(r), decodeURIComponent(i));
					}
				}), t;
			}
			function C(e) {
				var t = new d();
				return e.replace(/\r?\n[\t ]+/g, " ").split("\r").map(function(e) {
					return e.indexOf("\n") === 0 ? e.substr(1, e.length) : e;
				}).forEach(function(e) {
					var n = e.split(":"), r = n.shift().trim();
					if (r) {
						var i = n.join(":").trim();
						try {
							t.append(r, i);
						} catch (e) {
							console.warn("Response " + e.message);
						}
					}
				}), t;
			}
			v.call(x.prototype);
			function w(e, t) {
				if (!(this instanceof w)) throw TypeError("Please use the \"new\" operator, this DOM object constructor cannot be called as a function.");
				if (t ||= {}, this.type = "default", this.status = t.status === void 0 ? 200 : t.status, this.status < 200 || this.status > 599) throw RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
				this.ok = this.status >= 200 && this.status < 300, this.statusText = t.statusText === void 0 ? "" : "" + t.statusText, this.headers = new d(t.headers), this.url = t.url || "", this._initBody(e);
			}
			v.call(w.prototype), w.prototype.clone = function() {
				return new w(this._bodyInit, {
					status: this.status,
					statusText: this.statusText,
					headers: new d(this.headers),
					url: this.url
				});
			}, w.error = function() {
				var e = new w(null, {
					status: 200,
					statusText: ""
				});
				return e.ok = !1, e.status = 0, e.type = "error", e;
			};
			var T = [
				301,
				302,
				303,
				307,
				308
			];
			w.redirect = function(e, t) {
				if (T.indexOf(t) === -1) throw RangeError("Invalid status code");
				return new w(null, {
					status: t,
					headers: { location: e }
				});
			}, t.DOMException = n.DOMException;
			try {
				new t.DOMException();
			} catch {
				t.DOMException = function(e, t) {
					this.message = e, this.name = t;
					var n = Error(e);
					this.stack = n.stack;
				}, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
			}
			function E(e, i) {
				return new Promise(function(a, o) {
					var l = new x(e, i);
					if (l.signal && l.signal.aborted) return o(new t.DOMException("Aborted", "AbortError"));
					var u = new XMLHttpRequest();
					function f() {
						u.abort();
					}
					u.onload = function() {
						var e = {
							statusText: u.statusText,
							headers: C(u.getAllResponseHeaders() || "")
						};
						e.status = l.url.indexOf("file://") === 0 && (u.status < 200 || u.status > 599) ? 200 : u.status, e.url = "responseURL" in u ? u.responseURL : e.headers.get("X-Request-URL");
						var t = "response" in u ? u.response : u.responseText;
						setTimeout(function() {
							a(new w(t, e));
						}, 0);
					}, u.onerror = function() {
						setTimeout(function() {
							o(/* @__PURE__ */ TypeError("Network request failed"));
						}, 0);
					}, u.ontimeout = function() {
						setTimeout(function() {
							o(/* @__PURE__ */ TypeError("Network request timed out"));
						}, 0);
					}, u.onabort = function() {
						setTimeout(function() {
							o(new t.DOMException("Aborted", "AbortError"));
						}, 0);
					};
					function p(e) {
						try {
							return e === "" && n.location.href ? n.location.href : e;
						} catch {
							return e;
						}
					}
					if (u.open(l.method, p(l.url), !0), l.credentials === "include" ? u.withCredentials = !0 : l.credentials === "omit" && (u.withCredentials = !1), "responseType" in u && (r.blob ? u.responseType = "blob" : r.arrayBuffer && (u.responseType = "arraybuffer")), i && typeof i.headers == "object" && !(i.headers instanceof d || n.Headers && i.headers instanceof n.Headers)) {
						var m = [];
						Object.getOwnPropertyNames(i.headers).forEach(function(e) {
							m.push(s(e)), u.setRequestHeader(e, c(i.headers[e]));
						}), l.headers.forEach(function(e, t) {
							m.indexOf(t) === -1 && u.setRequestHeader(t, e);
						});
					} else l.headers.forEach(function(e, t) {
						u.setRequestHeader(t, e);
					});
					l.signal && (l.signal.addEventListener("abort", f), u.onreadystatechange = function() {
						u.readyState === 4 && l.signal.removeEventListener("abort", f);
					}), u.send(l._bodyInit === void 0 ? null : l._bodyInit);
				});
			}
			return E.polyfill = !0, n.fetch || (n.fetch = E, n.Headers = d, n.Request = x, n.Response = w), t.Headers = d, t.Request = x, t.Response = w, t.fetch = E, Object.defineProperty(t, "__esModule", { value: !0 }), t;
		})({});
	})(r), r.fetch.ponyfill = !0, delete r.fetch.polyfill;
	var i = n.fetch ? n : r;
	e = i.fetch, e.default = i.fetch, e.fetch = i.fetch, e.Headers = i.Headers, e.Request = i.Request, e.Response = i.Response, t.exports = e;
})))()), Ue = Object.defineProperty, We = Object.defineProperties, Ge = Object.getOwnPropertyDescriptors, Ke = Object.getOwnPropertySymbols, qe = Object.prototype.hasOwnProperty, Je = Object.prototype.propertyIsEnumerable, Ye = (e, t, n) => t in e ? Ue(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Xe = (e, t) => {
	for (var n in t ||= {}) qe.call(t, n) && Ye(e, n, t[n]);
	if (Ke) for (var n of Ke(t)) Je.call(t, n) && Ye(e, n, t[n]);
	return e;
}, Ze = (e, t) => We(e, Ge(t)), Qe = {
	headers: {
		Accept: "application/json",
		"Content-Type": "application/json"
	},
	method: "POST"
}, $ = 10, $e = class {
	constructor(e, t = !1) {
		if (this.url = e, this.disableProviderPing = t, this.events = new ce.EventEmitter(), this.isAvailable = !1, this.registering = !1, !q(e)) throw Error(`Provided URL is not compatible with HTTP connection: ${e}`);
		this.url = e, this.disableProviderPing = t;
	}
	get connected() {
		return this.isAvailable;
	}
	get connecting() {
		return this.registering;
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
	async open(e = this.url) {
		await this.register(e);
	}
	async close() {
		if (!this.isAvailable) throw Error("Connection already closed");
		this.onClose();
	}
	async send(e) {
		this.isAvailable || await this.register();
		try {
			let t = k(e), n = await (await (0, Q.default)(this.url, Ze(Xe({}, Qe), { body: t }))).json();
			this.onPayload({ data: n });
		} catch (t) {
			this.onError(e.id, t);
		}
	}
	async register(e = this.url) {
		if (!q(e)) throw Error(`Provided URL is not compatible with HTTP connection: ${e}`);
		if (this.registering) {
			let e = this.events.getMaxListeners();
			return (this.events.listenerCount("register_error") >= e || this.events.listenerCount("open") >= e) && this.events.setMaxListeners(e + 1), new Promise((e, t) => {
				this.events.once("register_error", (e) => {
					this.resetMaxListeners(), t(e);
				}), this.events.once("open", () => {
					if (this.resetMaxListeners(), typeof this.isAvailable > "u") return t(/* @__PURE__ */ Error("HTTP connection is missing or invalid"));
					e();
				});
			});
		}
		this.url = e, this.registering = !0;
		try {
			if (!this.disableProviderPing) {
				let t = k({
					id: 1,
					jsonrpc: "2.0",
					method: "test",
					params: []
				});
				await (0, Q.default)(e, Ze(Xe({}, Qe), { body: t }));
			}
			this.onOpen();
		} catch (e) {
			let t = this.parseError(e);
			throw this.events.emit("register_error", t), this.onClose(), t;
		}
	}
	onOpen() {
		this.isAvailable = !0, this.registering = !1, this.events.emit("open");
	}
	onClose() {
		this.isAvailable = !1, this.registering = !1, this.events.emit("close");
	}
	onPayload(e) {
		if (typeof e.data > "u") return;
		let t = typeof e.data == "string" ? de(e.data) : e.data;
		this.events.emit("payload", t);
	}
	onError(e, t) {
		let n = this.parseError(t), r = U(e, n.message || n.toString());
		this.events.emit("payload", r);
	}
	parseError(e, t = this.url) {
		return z(e, t, "HTTP");
	}
	resetMaxListeners() {
		this.events.getMaxListeners() > $ && this.events.setMaxListeners($);
	}
};
export { k as _, ze as a, u as b, Re as c, H as d, Te as f, de as g, z as h, Z as i, Le as l, B as m, He as n, Y as o, V as p, Ve as r, X as s, $e as t, U as u, se as v, d as y };
