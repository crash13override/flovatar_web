import { o as e, t } from "./c/rolldown-runtime-Dio7Ijwn.js";
import { n } from "./c/jsx-runtime-DGf0nAQJ.js";
import { n as r, t as i } from "./c/dist-Bt2QReYG.js";
import { t as a } from "./c/react-dom-AYXXukc-.js";
import { S as o, f as s, m as c, o as l, t as u } from "./c/index-Dds9DavK-QXoOBD8r.js";
import { b as d, d as f, n as p, r as m, x as h } from "./c/useWallets-DA6JWIHQ-B8Df2e8S.js";
import { i as g } from "./c/useActiveWallet-BfNLzpL1-Dv_bvyIk.js";
import { n as _ } from "./c/dist-CimwGqRv.js";
import { t as v } from "./c/lib-CvC0QcIM.js";
import { D as y, E as b, F as x, I as ee, L as te, M as ne, N as re, O as ie, P as ae, R as S, dt as oe, ft as se, j as ce, lt as C, ut as le } from "./c/index.browser-CiSQ0byf.js";
import { t as ue } from "./c/index.browser-Jw4fn-50.js";
import { C as de, H as fe, O as pe, _ as me, k as he, st as ge, v as _e } from "./c/user-BZiv2Qhr-HPXqvCkM.js";
import { u as ve } from "./c/start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { C as ye } from "./c/prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { i as be } from "./c/errors-DfUuyeiY-gq4Sb4MC.js";
import { l as xe } from "./c/get-entropy-details-for-user-CaVKWq4H-yUWLskPO.js";
// node_modules/scheduler/cjs/scheduler.production.js
var Se = /* @__PURE__ */ t(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, ee || (ee = !0, S());
			else {
				var t = n(l);
				t !== null && ce(x, t.startTime - e);
			}
		}
	}
	var ee = !1, te = -1, ne = 5, re = -1;
	function ie() {
		return g ? !0 : !(e.unstable_now() - re < ne);
	}
	function ae() {
		if (g = !1, ee) {
			var t = e.unstable_now();
			re = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(te), te = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ie());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ce(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? S() : ee = !1;
			}
		}
	}
	var S;
	if (typeof y == "function") S = function() {
		y(ae);
	};
	else if (typeof MessageChannel < "u") {
		var oe = new MessageChannel(), se = oe.port2;
		oe.port1.onmessage = ae, S = function() {
			se.postMessage(null);
		};
	} else S = function() {
		_(ae, 0);
	};
	function ce(t, n) {
		te = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ne = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(te), te = -1) : h = !0, ce(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, ee || (ee = !0, S()))), r;
	}, e.unstable_shouldYield = ie, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), Ce = /* @__PURE__ */ t(((e, t) => {
	t.exports = Se();
})), we = /* @__PURE__ */ t(((e) => {
	i();
	var t = Ce(), o = n(), s = a();
	function c(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function l(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function u(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function d(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function p(e) {
		if (u(e) !== e) throw Error(c(188));
	}
	function m(e) {
		var t = e.alternate;
		if (!t) {
			if (t = u(e), t === null) throw Error(c(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return p(i), e;
					if (a === r) return p(i), t;
					a = a.sibling;
				}
				throw Error(c(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var o = !1, s = i.child; s;) {
					if (s === n) {
						o = !0, n = i, r = a;
						break;
					}
					if (s === r) {
						o = !0, r = i, n = a;
						break;
					}
					s = s.sibling;
				}
				if (!o) {
					for (s = a.child; s;) {
						if (s === n) {
							o = !0, n = a, r = i;
							break;
						}
						if (s === r) {
							o = !0, r = a, n = i;
							break;
						}
						s = s.sibling;
					}
					if (!o) throw Error(c(189));
				}
			}
			if (n.alternate !== r) throw Error(c(190));
		}
		if (n.tag !== 3) throw Error(c(188));
		return n.stateNode.current === n ? e : t;
	}
	function h(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = h(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function g(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function _(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function v(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function y(e) {
		var t = [null, null], n = _(e);
		return n === null || b(t, e, n.child, { foundSelf: !1 }), t;
	}
	function b(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && b(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function x(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(c(559));
		}
	}
	var ee = null, te = null;
	function ne(e, t, n) {
		return e === n || e === t && (ee = e, !0);
	}
	function re(e, t, n) {
		return e === n ? (te = e, !1) : e === t && (te !== null && (ee = e), !0);
	}
	function ie(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ae(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var S = Object.assign, oe = Symbol.for("react.element"), se = Symbol.for("react.transitional.element"), ce = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), ue = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), fe = Symbol.for("react.context"), pe = Symbol.for("react.forward_ref"), me = Symbol.for("react.suspense"), he = Symbol.for("react.suspense_list"), ge = Symbol.for("react.memo"), _e = Symbol.for("react.lazy"), ve = Symbol.for("react.activity"), ye = Symbol.for("react.legacy_hidden"), be = Symbol.for("react.memo_cache_sentinel"), xe = Symbol.for("react.view_transition"), Se = Symbol.for("react.recoverable"), we = Symbol.iterator;
	function Te(e) {
		return typeof e != "object" || !e ? null : (e = we && e[we] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var Ee = Symbol.for("react.client.reference");
	function De(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === Ee ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case C: return "Fragment";
			case ue: return "Profiler";
			case le: return "StrictMode";
			case me: return "Suspense";
			case he: return "SuspenseList";
			case ve: return "Activity";
			case xe: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ce: return "Portal";
			case fe: return e.displayName || "Context";
			case de: return (e._context.displayName || "Context") + ".Consumer";
			case pe:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case ge: return t = e.displayName || null, t === null ? De(e.type) || "Memo" : t;
			case _e:
				t = e._payload, e = e._init;
				try {
					return De(e(t));
				} catch {}
		}
		return null;
	}
	var Oe = Array.isArray, w = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, T = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ke = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Ae = [], je = -1;
	function Me(e) {
		return { current: e };
	}
	function E(e) {
		0 > je || (e.current = Ae[je], Ae[je] = null, je--);
	}
	function D(e, t) {
		je++, Ae[je] = e.current, e.current = t;
	}
	var Ne = Me(null), Pe = Me(null), Fe = Me(null), Ie = Me(null);
	function Le(e, t) {
		switch (D(Fe, t), D(Pe, e), D(Ne, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? fp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = fp(t), e = pp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		E(Ne), D(Ne, e);
	}
	function Re() {
		E(Ne), E(Pe), E(Fe);
	}
	function ze(e) {
		var t = e.memoizedState;
		t !== null && (lh._currentValue = t.memoizedState, D(Ie, e)), t = Ne.current;
		var n = pp(t, e.type);
		t !== n && (D(Pe, e), D(Ne, n));
	}
	function Be(e) {
		Pe.current === e && (E(Ne), E(Pe)), Ie.current === e && (E(Ie), lh._currentValue = ke);
	}
	var Ve, He;
	function Ue(e) {
		if (Ve === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Ve = t && t[1] || "", He = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Ve + e + He;
	}
	var We = !1;
	function Ge(e, t) {
		if (!e || We) return "";
		We = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			We = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ue(n) : "";
	}
	function Ke(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ue(e.type);
			case 16: return Ue("Lazy");
			case 13: return e.child !== t && t !== null ? Ue("Suspense Fallback") : Ue("Suspense");
			case 19: return Ue("SuspenseList");
			case 0:
			case 15: return Ge(e.type, !1);
			case 11: return Ge(e.type.render, !1);
			case 1: return Ge(e.type, !0);
			case 31: return Ue("Activity");
			case 30: return Ue("ViewTransition");
			default: return "";
		}
	}
	function qe(e) {
		try {
			var t = "", n = null;
			do
				t += Ke(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Je = Object.prototype.hasOwnProperty, Ye = t.unstable_scheduleCallback, Xe = t.unstable_cancelCallback, Ze = t.unstable_shouldYield, Qe = t.unstable_requestPaint, $e = t.unstable_now, et = t.unstable_getCurrentPriorityLevel, tt = t.unstable_ImmediatePriority, nt = t.unstable_UserBlockingPriority, rt = t.unstable_NormalPriority, it = t.unstable_LowPriority, at = t.unstable_IdlePriority, ot = t.log, st = t.unstable_setDisableYieldValue, ct = null, lt = null;
	function ut(e) {
		if (typeof ot == "function" && st(e), lt && typeof lt.setStrictMode == "function") try {
			lt.setStrictMode(ct, e);
		} catch {}
	}
	var O = Math.clz32 ? Math.clz32 : pt, dt = Math.log, ft = Math.LN2;
	function pt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (dt(e) / ft | 0) | 0;
	}
	var mt = 256, ht = 262144, gt = 4194304;
	function _t(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function vt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = _t(n))) : i = _t(o) : i = _t(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = _t(n))) : i = _t(o)) : i = _t(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function yt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function bt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - O(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function xt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function St() {
		var e = gt;
		return gt <<= 1, !(gt & 62914560) && (gt = 4194304), e;
	}
	function Ct(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function wt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Tt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - O(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Et(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Et(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - O(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function Dt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - O(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Ot(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : kt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function kt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function At(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function jt() {
		var e = T.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Th(e.type)) : e;
	}
	function Mt(e, t) {
		var n = T.p;
		try {
			return T.p = e, t();
		} finally {
			T.p = n;
		}
	}
	var Nt = Math.random().toString(36).slice(2), Pt = "__reactFiber$" + Nt, Ft = "__reactProps$" + Nt, It = "__reactContainer$" + Nt, Lt = "__reactEvents$" + Nt, Rt = "__reactListeners$" + Nt, zt = "__reactHandles$" + Nt, Bt = "__reactResources$" + Nt, Vt = "__reactMarker$" + Nt, Ht = "__reactLoad$" + Nt;
	function Ut(e) {
		delete e[Pt], delete e[Ft], delete e[Rt], delete e[zt];
	}
	function Wt(e) {
		var t;
		if (t = e[Pt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[It] || n[Pt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = mm(e); e !== null;) {
					if (n = e[Pt]) return n;
					e = mm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Gt(e) {
		if (e = e[Pt] || e[It]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Kt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(c(33));
	}
	function qt(e) {
		var t = e[Bt];
		return t ||= e[Bt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function k(e) {
		e[Vt] = !0;
	}
	function Jt(e) {
		e[Ht] = void 0;
	}
	var Yt = /* @__PURE__ */ new Set(), Xt = {};
	function Zt(e, t) {
		Qt(e, t), Qt(e + "Capture", t);
	}
	function Qt(e, t) {
		for (Xt[e] = t, e = 0; e < t.length; e++) Yt.add(t[e]);
	}
	var $t = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), en = {}, tn = {};
	function nn(e) {
		return Je.call(tn, e) ? !0 : Je.call(en, e) ? !1 : $t.test(e) ? tn[e] = !0 : (en[e] = !0, !1);
	}
	var A = !1;
	function rn() {
		var e = A;
		return A = !1, e;
	}
	function an(e, t, n) {
		if (nn(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function on(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function sn(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function cn(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ln(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function un(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function dn(e) {
		if (!e._valueTracker) {
			var t = ln(e) ? "checked" : "value";
			e._valueTracker = un(e, t, "" + e[t]);
		}
	}
	function fn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ln(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var pn = /[\n"\\]/g;
	function mn(e) {
		return e.replace(pn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function hn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + cn(t)) : e.value !== "" + cn(t) && (e.value = "" + cn(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : _n(e, cn(n)) : o === "number" && e.value == t ? _n(e, cn(e.value)) : _n(e, cn(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + cn(s) : e.removeAttribute("name");
	}
	function gn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				dn(e);
				return;
			}
			n = n == null ? "" : "" + cn(n), t = t == null ? n : "" + cn(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), dn(e);
	}
	function _n(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function vn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + cn(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function yn(e, t, n) {
		t != null && (t = "" + cn(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + cn(n);
	}
	function bn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(c(92));
				if (Oe(r)) {
					if (1 < r.length) throw Error(c(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = cn(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), dn(e);
	}
	function xn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Sn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Cn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Sn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function wn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(c(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", A = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (Cn(e, i, r), A = !0);
		} else for (var a in t) t.hasOwnProperty(a) && Cn(e, a, t[a]);
	}
	function Tn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var En = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Dn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function On(e) {
		return Dn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function kn() {}
	var An = null;
	function jn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Mn = null, Nn = null;
	function Pn(e) {
		var t = Gt(e);
		if (t && (e = t.stateNode)) {
			var n = e[Ft] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (hn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + mn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[Ft] || null;
								if (!i) throw Error(c(90));
								hn(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && fn(r);
					}
					break;
				case "textarea":
					yn(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && vn(e, !!n.multiple, t, !1);
			}
		}
	}
	var Fn = !1;
	function In(e, t, n) {
		if (Fn) return e(t, n);
		Fn = !0;
		try {
			return e(t);
		} finally {
			if (Fn = !1, (Mn !== null || Nn !== null) && (Vd(), Mn && (t = Mn, e = Nn, Nn = Mn = null, Pn(t), e))) for (t = 0; t < e.length; t++) Pn(e[t]);
		}
	}
	function Ln(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Ft] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(c(231, t, typeof n));
		return n;
	}
	var Rn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, zn = !1;
	if (Rn) try {
		var Bn = {};
		Object.defineProperty(Bn, "passive", { get: function() {
			zn = !0;
		} }), window.addEventListener("test", Bn, Bn), window.removeEventListener("test", Bn, Bn);
	} catch {
		zn = !1;
	}
	var Vn = null, Hn = null, Un = null;
	function Wn() {
		if (Un) return Un;
		var e, t = Hn, n = t.length, r, i = "value" in Vn ? Vn.value : Vn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Un = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Gn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Kn() {
		return !0;
	}
	function qn() {
		return !1;
	}
	function Jn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Kn : qn, this.isPropagationStopped = qn, this;
		}
		return S(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Kn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Kn);
			},
			persist: function() {},
			isPersistent: Kn
		}), t;
	}
	var Yn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Xn = Jn(Yn), Zn = S({}, Yn, {
		view: 0,
		detail: 0
	}), Qn = Jn(Zn), $n, er, tr, nr = S({}, Zn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: pr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== tr && (tr && e.type === "mousemove" ? ($n = e.screenX - tr.screenX, er = e.screenY - tr.screenY) : er = $n = 0, tr = e), $n);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : er;
		}
	}), rr = Jn(nr), ir = Jn(S({}, nr, { dataTransfer: 0 })), ar = Jn(S({}, Zn, { relatedTarget: 0 })), or = Jn(S({}, Yn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), sr = Jn(S({}, Yn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), cr = Jn(S({}, Yn, { data: 0 })), lr = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, ur = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, dr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function fr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = dr[e]) ? !!t[e] : !1;
	}
	function pr() {
		return fr;
	}
	var mr = Jn(S({}, Zn, {
		key: function(e) {
			if (e.key) {
				var t = lr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Gn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ur[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: pr,
		charCode: function(e) {
			return e.type === "keypress" ? Gn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Gn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), hr = Jn(S({}, nr, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), gr = Jn(S({}, Yn, { submitter: 0 })), _r = Jn(S({}, Zn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: pr
	})), vr = Jn(S({}, Yn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), yr = Jn(S({}, nr, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), br = Jn(S({}, Yn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), xr = [
		9,
		13,
		27,
		32
	], Sr = Rn && "CompositionEvent" in window, Cr = null;
	Rn && "documentMode" in document && (Cr = document.documentMode);
	var wr = Rn && "TextEvent" in window && !Cr, Tr = Rn && (!Sr || Cr && 8 < Cr && 11 >= Cr), Er = " ", Dr = !1;
	function Or(e, t) {
		switch (e) {
			case "keyup": return xr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function kr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Ar = !1;
	function jr(e, t) {
		switch (e) {
			case "compositionend": return kr(t);
			case "keypress": return t.which === 32 ? (Dr = !0, Er) : null;
			case "textInput": return e = t.data, e === Er && Dr ? null : e;
			default: return null;
		}
	}
	function Mr(e, t) {
		if (Ar) return e === "compositionend" || !Sr && Or(e, t) ? (e = Wn(), Un = Hn = Vn = null, Ar = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Tr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Nr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Pr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Nr[e.type] : t === "textarea";
	}
	function Fr(e, t, n, r) {
		Mn ? Nn ? Nn.push(r) : Nn = [r] : Mn = r, t = Xf(t, "onChange"), 0 < t.length && (n = new Xn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Ir = null, Lr = null;
	function Rr(e) {
		Uf(e, 0);
	}
	function zr(e) {
		if (fn(Kt(e))) return e;
	}
	function Br(e, t) {
		if (e === "change") return t;
	}
	var Vr = !1;
	if (Rn) {
		var Hr;
		if (Rn) {
			var Ur = "oninput" in document;
			if (!Ur) {
				var Wr = document.createElement("div");
				Wr.setAttribute("oninput", "return;"), Ur = typeof Wr.oninput == "function";
			}
			Hr = Ur;
		} else Hr = !1;
		Vr = Hr && (!document.documentMode || 9 < document.documentMode);
	}
	function Gr() {
		Ir && (Ir.detachEvent("onpropertychange", Kr), Lr = Ir = null);
	}
	function Kr(e) {
		if (e.propertyName === "value" && zr(Lr)) {
			var t = [];
			Fr(t, Lr, e, jn(e)), In(Rr, t);
		}
	}
	function qr(e, t, n) {
		e === "focusin" ? (Gr(), Ir = t, Lr = n, Ir.attachEvent("onpropertychange", Kr)) : e === "focusout" && Gr();
	}
	function Jr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return zr(Lr);
	}
	function Yr(e, t) {
		if (e === "click") return zr(t);
	}
	function Xr(e, t) {
		if (e === "input" || e === "change") return zr(t);
	}
	function Zr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Qr = typeof Object.is == "function" ? Object.is : Zr;
	function $r(e, t) {
		if (Qr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Je.call(t, i) || !Qr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ei(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ti(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ni(e, t) {
		var n = ti(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = ti(n);
		}
	}
	function ri(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ri(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ii(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ei(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ei(e.document);
		}
		return t;
	}
	function ai(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var oi = Rn && "documentMode" in document && 11 >= document.documentMode, si = null, ci = null, li = null, ui = !1;
	function di(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ui || si == null || si !== ei(r) || (r = si, "selectionStart" in r && ai(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), li && $r(li, r) || (li = r, r = Xf(ci, "onSelect"), 0 < r.length && (t = new Xn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = si)));
	}
	function fi(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var pi = {
		animationend: fi("Animation", "AnimationEnd"),
		animationiteration: fi("Animation", "AnimationIteration"),
		animationstart: fi("Animation", "AnimationStart"),
		transitionrun: fi("Transition", "TransitionRun"),
		transitionstart: fi("Transition", "TransitionStart"),
		transitioncancel: fi("Transition", "TransitionCancel"),
		transitionend: fi("Transition", "TransitionEnd")
	}, mi = {}, hi = {};
	Rn && (hi = document.createElement("div").style, "AnimationEvent" in window || (delete pi.animationend.animation, delete pi.animationiteration.animation, delete pi.animationstart.animation), "TransitionEvent" in window || delete pi.transitionend.transition);
	function gi(e) {
		if (mi[e]) return mi[e];
		if (!pi[e]) return e;
		var t = pi[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in hi) return mi[e] = t[n];
		return e;
	}
	var _i = gi("animationend"), vi = gi("animationiteration"), yi = gi("animationstart"), bi = gi("transitionrun"), xi = gi("transitionstart"), Si = gi("transitioncancel"), Ci = gi("transitionend"), wi = /* @__PURE__ */ new Map(), Ti = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ti.push("scrollEnd");
	function Ei(e, t) {
		wi.set(e, t), Zt(t, [e]);
	}
	var Di = 0;
	function Oi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = Sd.identifierPrefix;
		var n = Di++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function ki(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Ad;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Ai(e, t) {
		return e = ki(e), t = ki(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var ji = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof r == "object" && typeof r.emit == "function") {
			r.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Mi = [], Ni = 0, Pi = 0;
	function Fi() {
		for (var e = Ni, t = Pi = Ni = 0; t < e;) {
			var n = Mi[t];
			Mi[t++] = null;
			var r = Mi[t];
			Mi[t++] = null;
			var i = Mi[t];
			Mi[t++] = null;
			var a = Mi[t];
			if (Mi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && zi(n, i, a);
		}
	}
	function Ii(e, t, n, r) {
		Mi[Ni++] = e, Mi[Ni++] = t, Mi[Ni++] = n, Mi[Ni++] = r, Pi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Li(e, t, n, r) {
		return Ii(e, t, n, r), Bi(e);
	}
	function Ri(e, t) {
		return Ii(e, null, null, t), Bi(e);
	}
	function zi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - O(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Bi(e) {
		if (50 < jd) throw jd = 0, Md = null, Error(c(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Vi = {};
	function Hi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ui(e, t, n, r) {
		return new Hi(e, t, n, r);
	}
	function Wi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Gi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ui(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ki(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function qi(e, t, n, r, i, a) {
		var o = 0;
		if (r = e, typeof r == "function") Wi(r) && (o = 1);
		else if (typeof r == "string") o = Ym(e, n, Ne.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ve: return e = Ui(31, n, t, i), e.elementType = ve, e.lanes = a, e;
			case C: return Ji(n.children, i, a, t);
			case le:
				o = 8, i |= 24;
				break;
			case ue: return e = Ui(12, n, t, i | 2), e.elementType = ue, e.lanes = a, e;
			case me: return e = Ui(13, n, t, i), e.elementType = me, e.lanes = a, e;
			case he: return e = Ui(19, n, t, i), e.elementType = he, e.lanes = a, e;
			case ye:
			case xe: return e = i | 32, e = Ui(30, n, t, e), e.elementType = xe, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case fe:
						o = 10;
						break e;
					case de:
						o = 9;
						break e;
					case pe:
						o = 11;
						break e;
					case ge:
						o = 14;
						break e;
					case _e:
						o = 16, r = null;
						break e;
				}
				o = 29, n = Error(c(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ui(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function Ji(e, t, n, r) {
		return e = Ui(7, e, r, t), e.lanes = n, e;
	}
	function Yi(e, t, n) {
		return e = Ui(6, e, null, t), e.lanes = n, e;
	}
	function Xi(e) {
		var t = Ui(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Zi(e, t, n) {
		return t = Ui(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Qi = /* @__PURE__ */ new WeakMap();
	function $i(e, t) {
		if (typeof e == "object" && e) {
			var n = Qi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: qe(t)
			}, Qi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: qe(t)
		};
	}
	var ea = [], ta = 0, na = null, ra = 0, ia = [], aa = 0, oa = null, sa = 1, ca = "";
	function la(e, t) {
		ea[ta++] = ra, ea[ta++] = na, na = e, ra = t;
	}
	function ua(e, t, n) {
		ia[aa++] = sa, ia[aa++] = ca, ia[aa++] = oa, oa = e;
		var r = sa;
		e = ca;
		var i = 32 - O(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - O(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, sa = 1 << 32 - O(t) + i | n << i | r, ca = a + e;
		} else sa = 1 << a | n << i | r, ca = e;
	}
	function da(e) {
		e.return !== null && (la(e, 1), ua(e, 1, 0));
	}
	function fa(e) {
		for (; e === na;) na = ea[--ta], ea[ta] = null, ra = ea[--ta], ea[ta] = null;
		for (; e === oa;) oa = ia[--aa], ia[aa] = null, ca = ia[--aa], ia[aa] = null, sa = ia[--aa], ia[aa] = null;
	}
	function pa(e, t) {
		ia[aa++] = sa, ia[aa++] = ca, ia[aa++] = oa, sa = t.id, ca = t.overflow, oa = e;
	}
	var j = null, M = null, N = !1, ma = null, ha = !1, ga = Error(c(519));
	function _a(e) {
		throw Ca($i(Error(c(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ga;
	}
	function va(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Pt] = e, t[Ft] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Vf.length; n++) Q(Vf[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), gn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), bn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || np(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = kn), t = !0) : t = !1, t || _a(e, !0);
	}
	function ya(e) {
		for (j = e.return; j;) switch (j.tag) {
			case 5:
			case 31:
			case 13:
				ha = !1;
				return;
			case 27:
			case 3:
				ha = !0;
				return;
			default: j = j.return;
		}
	}
	function ba(e) {
		if (e !== j) return !1;
		if (!N) return ya(e), N = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || hp(e.type, e.memoizedProps)), n = !n), n && M && _a(e), ya(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(c(317));
			M = pm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(c(317));
			M = pm(e);
		} else t === 27 ? (t = M, wp(e.type) ? (e = fm, fm = null, M = e) : M = t) : M = j ? dm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function xa() {
		M = j = null, N = !1;
	}
	function Sa() {
		var e = ma;
		return e !== null && (hd === null ? hd = e : hd.push.apply(hd, e), ma = null), e;
	}
	function Ca(e) {
		ma === null ? ma = [e] : ma.push(e);
	}
	var wa = Me(null), Ta = null, Ea = null;
	function Da(e, t, n) {
		D(wa, t._currentValue), t._currentValue = n;
	}
	function Oa(e) {
		e._currentValue = wa.current, E(wa);
	}
	function ka(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Aa(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var s = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (s.context === t[l]) {
						a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ka(a.return, n, e), r || (o = null);
						break e;
					}
					a = s.next;
				}
			} else if (i.tag === 18) {
				if (o = i.return, o === null) throw Error(c(341));
				o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), ka(o, n, e), o = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), ka(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if (i = o.sibling, i !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function ja(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(c(387));
				if (o = o.memoizedProps, o !== null) {
					var s = i.type;
					Qr(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
				}
			} else if (i === Ie.current) {
				if (o = i.alternate, o === null) throw Error(c(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [lh] : e.push(lh));
			}
			i = i.return;
		}
		return e !== null && Aa(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Ma(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Qr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Na(e) {
		Ta = e, Ea = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Pa(e) {
		return Ia(Ta, e);
	}
	function Fa(e, t) {
		return Ta === null && Na(e), Ia(e, t);
	}
	function Ia(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Ea === null) {
			if (e === null) throw Error(c(308));
			Ea = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Ea = Ea.next = t;
		return n;
	}
	var La = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Ra = t.unstable_scheduleCallback, za = t.unstable_NormalPriority, P = {
		$$typeof: fe,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Ba() {
		return {
			controller: new La(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Va(e) {
		e.refCount--, e.refCount === 0 && Ra(za, function() {
			e.controller.abort();
		});
	}
	function Ha(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ua = null;
	function Wa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ga = null, Ka = 0, qa = 0, Ja = null;
	function Ya(e, t) {
		if (Ga === null) {
			var n = Ga = [];
			Ka = 0, qa = If(), Ja = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ka++, t.then(Xa, Xa), t;
	}
	function Xa() {
		if (--Ka === 0 && (Ua = null, Ga !== null)) {
			Ja !== null && (Ja.status = "fulfilled");
			var e = Ga;
			Ga = null, qa = 0, Ja = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Za(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Qa = w.S;
	w.S = function(e, t) {
		if (vd = $e(), typeof t == "object" && t && typeof t.then == "function" && Ya(e, t), Ua !== null) for (var n = Sf; n !== null;) Ha(n, Ua), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = Sf; r !== null;) Ha(r, n), r = r.next;
			if (qa !== 0) {
				r = Ua, r === null && (r = Ua = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Qa !== null && Qa(e, t);
	};
	var $a = Me(null);
	function eo() {
		var e = $a.current;
		return e === null ? G.pooledCache : e;
	}
	function to(e, t) {
		t === null ? D($a, $a.current) : D($a, t.pool);
	}
	function no() {
		var e = eo();
		return e === null ? null : {
			parent: P._currentValue,
			pool: e
		};
	}
	var ro = Error(c(460)), io = Error(c(474)), ao = Error(c(542)), oo = { then: function() {} };
	function so(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function co(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(kn, kn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, po(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
			default:
				if (typeof t.status == "string") t.then(kn, kn);
				else {
					if (e = G, e !== null && 100 < e.shellSuspendCounter) throw Error(c(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, po(e), e;
				}
				throw uo = t, ro;
		}
	}
	function lo(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (uo = e, ro) : e;
		}
	}
	var uo = null;
	function fo() {
		if (uo === null) throw Error(c(459));
		var e = uo;
		return uo = null, e;
	}
	function po(e) {
		if (e === ro || e === ao) throw Error(c(483));
	}
	var mo = null, ho = 0;
	function go(e) {
		var t = ho;
		return ho += 1, mo === null && (mo = []), co(mo, e, t);
	}
	function _o(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function vo(e, t) {
		throw t.$$typeof === oe ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(c(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function yo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = Gi(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function s(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Yi(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === C ? (e = d(e, t, n.props.children, r, n.key), _o(e, n), e) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === _e && lo(a) === t.type) ? (t = i(t, n.props), _o(t, n), t.return = e, t) : (t = qi(n.type, n.key, n.props, null, e.mode, r), _o(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Zi(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = Ji(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Yi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case se: return n = qi(t.type, t.key, t.props, null, e.mode, n), _o(n, t), n.return = e, n;
					case ce: return t = Zi(t, e.mode, n), t.return = e, t;
					case _e: return t = lo(t), f(e, t, n);
				}
				if (Oe(t) || Te(t)) return t = Ji(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, go(t), n);
				if (t.$$typeof === fe) return f(e, Fa(e, t), n);
				vo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case se: return n.key === i ? l(e, t, n, r) : null;
					case ce: return n.key === i ? u(e, t, n, r) : null;
					case _e: return n = lo(n), p(e, t, n, r);
				}
				if (Oe(n) || Te(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, go(n), r);
				if (n.$$typeof === fe) return p(e, t, Fa(e, n), r);
				vo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case se: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ce: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case _e: return r = lo(r), m(e, t, n, r, i);
				}
				if (Oe(r) || Te(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, go(r), i);
				if (r.$$typeof === fe) return m(e, t, n, Fa(t, r), i);
				vo(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), N && la(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return N && la(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), N && la(i, h), l;
		}
		function g(i, o, s, l) {
			if (s == null) throw Error(c(151));
			for (var u = null, d = null, h = o, g = o = 0, _ = null, v = s.next(); h !== null && !v.done; g++, v = s.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), N && la(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = s.next()) v = f(i, v.value, l), v !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return N && la(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = s.next()) v = m(h, i, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), N && la(i, g), u;
		}
		function _(e, r, a, s) {
			if (typeof a == "object" && a && a.type === C && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
				switch (a.$$typeof) {
					case se:
						e: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if (l = a.type, l === C) {
										if (r.tag === 7) {
											n(e, r.sibling), s = i(r, a.props.children), _o(s, a), s.return = e, e = s;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === _e && lo(l) === r.type) {
										n(e, r.sibling), s = i(r, a.props), _o(s, a), s.return = e, e = s;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							a.type === C ? (s = Ji(a.props.children, e.mode, s, a.key), _o(s, a), s.return = e, e = s) : (s = qi(a.type, a.key, a.props, null, e.mode, s), _o(s, a), s.return = e, e = s);
						}
						return o(e);
					case ce:
						e: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), s = i(r, a.children || []), s.return = e, e = s;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							s = Zi(a, e.mode, s), s.return = e, e = s;
						}
						return o(e);
					case _e: return a = lo(a), _(e, r, a, s);
				}
				if (Oe(a)) return h(e, r, a, s);
				if (Te(a)) {
					if (l = Te(a), typeof l != "function") throw Error(c(150));
					return a = l.call(a), g(e, r, a, s);
				}
				if (typeof a.then == "function") return _(e, r, go(a), s);
				if (a.$$typeof === fe) return _(e, r, Fa(e, a), s);
				vo(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), s = i(r, a), s.return = e, e = s) : (n(e, r), s = Yi(a, e.mode, s), s.return = e, e = s), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ho = 0;
				var i = _(e, t, n, r);
				return mo = null, i;
			} catch (t) {
				if (t === ro || t === ao) throw t;
				var a = Ui(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var bo = yo(!0), xo = yo(!1), So = !1;
	function Co(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function wo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function To(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Eo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, W & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Bi(e), zi(e, null, n), t;
		}
		return Ii(e, r, t, n), Bi(e);
	}
	function Do(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Dt(e, n);
		}
	}
	function Oo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var ko = !1;
	function Ao() {
		if (ko) {
			var e = Ja;
			if (e !== null) throw e;
		}
	}
	function jo(e, t, n, r) {
		ko = !1;
		var i = e.updateQueue;
		So = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (q & f) === f : (r & f) === f) {
					f !== 0 && f === qa && (ko = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = S({}, d, f);
								break e;
							case 2: So = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), ld |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Mo(e, t) {
		if (typeof e != "function") throw Error(c(191, e));
		e.call(t);
	}
	function No(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Mo(n[e], t);
	}
	var Po = Me(null), Fo = Me(0);
	function Io(e, t) {
		e = cd, D(Fo, e), D(Po, t), cd = e | t.baseLanes;
	}
	function Lo() {
		D(Fo, cd), D(Po, Po.current);
	}
	function Ro() {
		cd = Fo.current, E(Po), E(Fo);
	}
	var zo = Me(null), Bo = null;
	function Vo(e) {
		var t = e.alternate;
		D(Ko, Ko.current & 1), D(zo, e), Bo === null && (t === null || Po.current !== null || t.memoizedState !== null) && (Bo = e);
	}
	function Ho(e) {
		D(Ko, Ko.current), D(zo, e), Bo === null && (Bo = e);
	}
	function Uo(e) {
		e.tag === 22 ? (D(Ko, Ko.current), D(zo, e), Bo === null && (Bo = e)) : Wo();
	}
	function Wo() {
		D(Ko, Ko.current), D(zo, zo.current);
	}
	function Go(e) {
		E(zo), Bo === e && (Bo = null), E(Ko);
	}
	var Ko = Me(0);
	function qo(e, t) {
		D(zo, zo.current), D(Ko, t);
	}
	function Jo(e) {
		E(Ko), E(zo), Bo === e && (Bo = null);
	}
	function Yo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || cm(n) || lm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Xo = 0, F = null, I = null, L = null, Zo = !1, Qo = !1, $o = !1, es = 0, ts = 0, ns = null, rs = 0;
	function R() {
		throw Error(c(321));
	}
	function is(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Qr(e[n], t[n])) return !1;
		return !0;
	}
	function as(e, t, n, r, i, a) {
		return Xo = a, F = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, w.H = e === null || e.memoizedState === null ? xc : Sc, $o = !1, a = n(r, i), $o = !1, Qo && (a = ss(t, n, r, i)), os(e), a;
	}
	function os(e) {
		w.H = bc;
		var t = I !== null && I.next !== null;
		if (Xo = 0, L = I = F = null, Zo = !1, ts = 0, ns = null, t) throw Error(c(300));
		e === null || B || (e = e.dependencies, e !== null && Ma(e) && (B = !0));
	}
	function ss(e, t, n, r) {
		F = e;
		var i = 0;
		do {
			if (Qo && (ns = null), ts = 0, Qo = !1, 25 <= i) throw Error(c(301));
			if (i += 1, L = I = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			w.H = Cc, a = t(n, r);
		} while (Qo);
		return a;
	}
	function cs() {
		var e = w.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ms(t) : t, e = e.useState()[0], (I === null ? null : I.memoizedState) !== e && (F.flags |= 1024), t;
	}
	function ls() {
		var e = es !== 0;
		return es = 0, e;
	}
	function us(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ds(e) {
		if (Zo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Zo = !1;
		}
		Xo = 0, L = I = F = null, Qo = !1, ts = es = 0, ns = null;
	}
	function fs() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return L === null ? F.memoizedState = L = e : L = L.next = e, L;
	}
	function z() {
		if (I === null) {
			var e = F.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = I.next;
		var t = L === null ? F.memoizedState : L.next;
		if (t !== null) L = t, I = e;
		else {
			if (e === null) throw F.alternate === null ? Error(c(467)) : Error(c(310));
			I = e, e = {
				memoizedState: I.memoizedState,
				baseState: I.baseState,
				baseQueue: I.baseQueue,
				queue: I.queue,
				next: null
			}, L === null ? F.memoizedState = L = e : L = L.next = e;
		}
		return L;
	}
	function ps() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ms(e) {
		var t = ts;
		return ts += 1, ns === null && (ns = []), e = co(ns, e, t), t = F, (L === null ? t.memoizedState : L.next) === null && (t = t.alternate, w.H = t === null || t.memoizedState === null ? xc : Sc), e;
	}
	function hs(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ms(e);
			if (e.$$typeof === Se) return;
			if (e.$$typeof === fe) return Pa(e);
		}
		throw Error(c(438, String(e)));
	}
	function gs(e) {
		var t = null, n = F.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = F.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ps(), F.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = be;
		return t.index++, n;
	}
	function _s(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function vs(e) {
		return ys(z(), I, e);
	}
	function ys(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(c(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var s = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Xo & f) === f : (q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === qa && (d = !0);
					else if ((Xo & p) === p) {
						u = u.next, p === qa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (s = l = f, o = a) : l = l.next = f, F.lanes |= p, ld |= p;
					f = u.action, $o && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (s = l = p, o = a) : l = l.next = p, F.lanes |= f, ld |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = s, !Qr(a, e.memoizedState) && (B = !0, d && (n = Ja, n !== null))) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function bs(e) {
		var t = z(), n = t.queue;
		if (n === null) throw Error(c(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			Qr(a, t.memoizedState) || (B = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function xs(e, t, n) {
		var r = F, i = z(), a = N;
		if (a) {
			if (n === void 0) throw Error(c(407));
			n = n();
		} else n = t();
		var o = !Qr((I || i).memoizedState, n);
		if (o && (i.memoizedState = n, B = !0), i = i.queue, Ks(ws.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || L !== null && !!(L.memoizedState.tag & 1), Vs(e ? 9 : 8, { destroy: void 0 }, Cs.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, G === null) throw Error(c(349));
			a || Xo & 127 || Ss(r, t, n);
		}
		return n;
	}
	function Ss(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = F.updateQueue, t === null ? (t = ps(), F.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Cs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Ts(t) && Es(e);
	}
	function ws(e, t, n) {
		return n(function() {
			Ts(t) && Es(e);
		});
	}
	function Ts(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Qr(e, n);
		} catch {
			return !0;
		}
	}
	function Es(e) {
		var t = Ri(e, 2);
		t !== null && Id(t, e, 2);
	}
	function Ds(e) {
		var t = fs();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), $o) {
				ut(!0);
				try {
					n();
				} finally {
					ut(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: _s,
			lastRenderedState: e
		}, t;
	}
	function Os(e, t, n, r) {
		return e.baseState = n, ys(e, I, typeof r == "function" ? r : _s);
	}
	function ks(e, t, n, r, i) {
		if (_c(e)) throw Error(c(485));
		if (e = t.action, e !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			w.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, As(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function As(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = w.T, o = {};
			o.types = a === null ? null : a.types, w.T = o;
			try {
				var s = n(i, r), c = w.S;
				c !== null && c(o, s), js(e, t, s);
			} catch (n) {
				Ns(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), w.T = a;
			}
		} else try {
			a = n(i, r), js(e, t, a);
		} catch (n) {
			Ns(e, t, n);
		}
	}
	function js(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Ms(e, t, n);
		}, function(n) {
			return Ns(e, t, n);
		}) : Ms(e, t, n);
	}
	function Ms(e, t, n) {
		t.status = "fulfilled", t.value = n, Ps(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, As(e, n)));
	}
	function Ns(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ps(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ps(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Fs(e, t) {
		return t;
	}
	function Is(e, t) {
		if (N) {
			var n = G.formState;
			if (n !== null) {
				e: {
					var r = F;
					if (N) {
						if (M) {
							t: {
								for (var i = M, a = ha; i.nodeType !== 8;) if (!a || (i = dm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								M = dm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						_a(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = fs(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Fs,
			lastRenderedState: t
		}, n.queue = r, n = mc.bind(null, F, r), r.dispatch = n, r = Ds(!1), a = gc.bind(null, F, !1, r.queue), r = fs(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ks.bind(null, F, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ls(e) {
		return Rs(z(), I, e);
	}
	function Rs(e, t, n) {
		if (t = ys(e, t, Fs)[0], e = vs(_s)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ms(t);
		} catch (e) {
			throw e === ro ? ao : e;
		}
		else r = t;
		t = z();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (F.flags |= 2048, Vs(9, { destroy: void 0 }, zs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function zs(e, t) {
		e.action = t;
	}
	function Bs(e) {
		var t = z(), n = I;
		if (n !== null) return Rs(t, n, e);
		z(), t = t.memoizedState, n = z();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Vs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = F.updateQueue, t === null && (t = ps(), F.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Hs() {
		return z().memoizedState;
	}
	function Us(e, t, n, r) {
		var i = fs();
		F.flags |= e, i.memoizedState = Vs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ws(e, t, n, r) {
		var i = z();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		I !== null && r !== null && is(r, I.memoizedState.deps) ? i.memoizedState = Vs(t, a, n, r) : (F.flags |= e, i.memoizedState = Vs(1 | t, a, n, r));
	}
	function Gs(e, t) {
		Us(8390656, 8, e, t);
	}
	function Ks(e, t) {
		Ws(2048, 8, e, t);
	}
	function qs(e) {
		F.flags |= 4;
		var t = F.updateQueue;
		if (t === null) t = ps(), F.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Js(e) {
		var t = z().memoizedState;
		return qs({
			ref: t,
			nextImpl: e
		}), function() {
			if (W & 2) throw Error(c(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Ys(e, t) {
		return Ws(4, 2, e, t);
	}
	function Xs(e, t) {
		return Ws(4, 4, e, t);
	}
	function Zs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Qs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ws(4, 4, Zs.bind(null, t, e), n);
	}
	function $s() {}
	function ec(e, t) {
		var n = z();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && is(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function tc(e, t) {
		var n = z();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && is(t, r[1])) return r[0];
		if (r = e(), $o) {
			ut(!0);
			try {
				e();
			} finally {
				ut(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function nc(e, t, n) {
		return n === void 0 || Xo & 0x40000000 && !(q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Pd(), F.lanes |= e, ld |= e, n);
	}
	function rc(e, t, n, r) {
		return Qr(n, t) ? n : Po.current === null ? !(Xo & 106) || Xo & 0x40000000 && !(q & 261930) ? (B = !0, e.memoizedState = n) : (e = Pd(), F.lanes |= e, ld |= e, t) : (e = nc(e, n, r), Qr(e, t) || (B = !0), e);
	}
	function ic(e, t, n, r, i) {
		var a = T.p;
		T.p = a !== 0 && 8 > a ? a : 8;
		var o = w.T, s = {};
		s.types = o === null ? null : o.types, w.T = s, gc(e, !1, t, n);
		try {
			var c = i(), l = w.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? hc(e, t, Za(c, r), Nd(e)) : hc(e, t, r, Nd(e));
		} catch (n) {
			hc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Nd());
		} finally {
			T.p = a, o !== null && s.types !== null && (o.types = s.types), w.T = o;
		}
	}
	function ac() {}
	function oc(e, t, n, r) {
		if (e.tag !== 5) throw Error(c(476));
		ic(e, sc(e).queue, t, ke, n === null ? ac : function() {
			return cc(e), n(r);
		});
	}
	function sc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ke,
			baseState: ke,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: _s,
				lastRenderedState: ke
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: _s,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function cc(e) {
		var t = sc(e);
		t.next === null && (t = e.alternate.memoizedState), hc(e, t.next.queue, {}, Nd());
	}
	function lc() {
		return Pa(lh);
	}
	function uc() {
		return z().memoizedState;
	}
	function dc() {
		return z().memoizedState;
	}
	function fc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Nd();
					e = To(n);
					var r = Eo(t, e, n);
					r !== null && (Id(r, t, n), Do(r, t, n)), t = { cache: Ba() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function pc(e, t, n) {
		var r = Nd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, _c(e) ? vc(t, n) : (n = Li(e, t, n, r), n !== null && (Id(n, e, r), yc(n, t, r)));
	}
	function mc(e, t, n) {
		hc(e, t, n, Nd());
	}
	function hc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (_c(e)) vc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Qr(s, o)) return Ii(e, t, i, 0), G === null && Fi(), !1;
			} catch {}
			if (n = Li(e, t, i, r), n !== null) return Id(n, e, r), yc(n, t, r), !0;
		}
		return !1;
	}
	function gc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: If(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, _c(e)) {
			if (t) throw Error(c(479));
		} else t = Li(e, n, r, 2), t !== null && Id(t, e, 2);
	}
	function _c(e) {
		var t = e.alternate;
		return e === F || t !== null && t === F;
	}
	function vc(e, t) {
		Qo = Zo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function yc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Dt(e, n);
		}
	}
	var bc = {
		readContext: Pa,
		use: hs,
		useCallback: R,
		useContext: R,
		useEffect: R,
		useImperativeHandle: R,
		useLayoutEffect: R,
		useInsertionEffect: R,
		useMemo: R,
		useReducer: R,
		useRef: R,
		useState: R,
		useDebugValue: R,
		useDeferredValue: R,
		useTransition: R,
		useSyncExternalStore: R,
		useId: R,
		useHostTransitionStatus: R,
		useFormState: R,
		useActionState: R,
		useOptimistic: R,
		useMemoCache: R,
		useCacheRefresh: R,
		useEffectEvent: R
	}, xc = {
		readContext: Pa,
		use: hs,
		useCallback: function(e, t) {
			return fs().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Pa,
		useEffect: Gs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Us(4194308, 4, Zs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Us(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Us(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = fs();
			t = t === void 0 ? null : t;
			var r = e();
			if ($o) {
				ut(!0);
				try {
					e();
				} finally {
					ut(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = fs();
			if (n !== void 0) {
				var i = n(t);
				if ($o) {
					ut(!0);
					try {
						n(t);
					} finally {
						ut(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = pc.bind(null, F, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = fs();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ds(e);
			var t = e.queue, n = mc.bind(null, F, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: $s,
		useDeferredValue: function(e, t) {
			return nc(fs(), e, t);
		},
		useTransition: function() {
			var e = Ds(!1);
			return e = ic.bind(null, F, e.queue, !0, !1), fs().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = F, i = fs();
			if (N) {
				if (n === void 0) throw Error(c(407));
				n = n();
			} else {
				if (n = t(), G === null) throw Error(c(349));
				q & 127 || Ss(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, Gs(ws.bind(null, r, a, e), [e]), r.flags |= 2048, Vs(9, { destroy: void 0 }, Cs.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = fs(), t = G.identifierPrefix;
			if (N) {
				var n = ca, r = sa;
				n = (r & ~(1 << 32 - O(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = es++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = rs++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: lc,
		useFormState: Is,
		useActionState: Is,
		useOptimistic: function(e) {
			var t = fs();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = gc.bind(null, F, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: gs,
		useCacheRefresh: function() {
			return fs().memoizedState = fc.bind(null, F);
		},
		useEffectEvent: function(e) {
			var t = fs(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (W & 2) throw Error(c(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Sc = {
		readContext: Pa,
		use: hs,
		useCallback: ec,
		useContext: Pa,
		useEffect: Ks,
		useImperativeHandle: Qs,
		useInsertionEffect: Ys,
		useLayoutEffect: Xs,
		useMemo: tc,
		useReducer: vs,
		useRef: Hs,
		useState: function() {
			return vs(_s);
		},
		useDebugValue: $s,
		useDeferredValue: function(e, t) {
			return rc(z(), I.memoizedState, e, t);
		},
		useTransition: function() {
			var e = vs(_s)[0], t = z().memoizedState;
			return [typeof e == "boolean" ? e : ms(e), t];
		},
		useSyncExternalStore: xs,
		useId: uc,
		useHostTransitionStatus: lc,
		useFormState: Ls,
		useActionState: Ls,
		useOptimistic: function(e, t) {
			return Os(z(), I, e, t);
		},
		useMemoCache: gs,
		useCacheRefresh: dc,
		useEffectEvent: Js
	}, Cc = {
		readContext: Pa,
		use: hs,
		useCallback: ec,
		useContext: Pa,
		useEffect: Ks,
		useImperativeHandle: Qs,
		useInsertionEffect: Ys,
		useLayoutEffect: Xs,
		useMemo: tc,
		useReducer: bs,
		useRef: Hs,
		useState: function() {
			return bs(_s);
		},
		useDebugValue: $s,
		useDeferredValue: function(e, t) {
			var n = z();
			return I === null ? nc(n, e, t) : rc(n, I.memoizedState, e, t);
		},
		useTransition: function() {
			var e = bs(_s)[0], t = z().memoizedState;
			return [typeof e == "boolean" ? e : ms(e), t];
		},
		useSyncExternalStore: xs,
		useId: uc,
		useHostTransitionStatus: lc,
		useFormState: Bs,
		useActionState: Bs,
		useOptimistic: function(e, t) {
			var n = z();
			return I === null ? (n.baseState = e, [e, n.queue.dispatch]) : Os(n, I, e, t);
		},
		useMemoCache: gs,
		useCacheRefresh: dc,
		useEffectEvent: Js
	};
	function wc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : S({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Tc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Nd(), i = To(r);
			i.payload = t, n != null && (i.callback = n), t = Eo(e, i, r), t !== null && (Id(t, e, r), Do(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Nd(), i = To(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Eo(e, i, r), t !== null && (Id(t, e, r), Do(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Nd(), r = To(n);
			r.tag = 2, t != null && (r.callback = t), t = Eo(e, r, n), t !== null && (Id(t, e, n), Do(t, e, n));
		}
	};
	function Ec(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !$r(n, r) || !$r(i, a) : !0;
	}
	function Dc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Tc.enqueueReplaceState(t, t.state, null);
	}
	function Oc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = S({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function kc(e) {
		ji(e);
	}
	function Ac(e) {
		console.error(e);
	}
	function jc(e) {
		ji(e);
	}
	function Mc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Nc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Pc(e, t, n) {
		return n = To(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Mc(e, t);
		}, n;
	}
	function Fc(e) {
		return e = To(e), e.tag = 3, e;
	}
	function Ic(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Nc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Nc(t, n, r), typeof i != "function" && (xd === null ? xd = /* @__PURE__ */ new Set([this]) : xd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Lc(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ja(t, n, i, !0), n = zo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Bo === null ? Jd() : n.alternate === null && Y === 0 && (Y = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === oo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), gf(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === oo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), gf(e, r, i)), !1;
				}
				throw Error(c(435, n.tag));
			}
			return gf(e, r, i), Jd(), !1;
		}
		if (N) return t = zo.current, t === null ? (r !== ga && (t = Error(c(423), { cause: r }), Ca($i(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = $i(r, n), i = Pc(e.stateNode, r, i), Oo(e, i), Y !== 4 && (Y = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== ga && (e = Error(c(422), { cause: r }), Ca($i(e, n)))), !1;
		var a = Error(c(520), { cause: r });
		if (a = $i(a, n), md === null ? md = [a] : md.push(a), Y !== 4 && (Y = 2), t === null) return !0;
		r = $i(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Pc(n.stateNode, r, e), Oo(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (xd === null || !xd.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Fc(i), Ic(i, e, n, r), Oo(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Rc = Error(c(461)), B = !1;
	function zc(e, t, n, r) {
		t.child = e === null ? xo(t, null, n, r) : bo(t, e.child, n, r);
	}
	function Bc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Na(t), r = as(e, t, n, o, a, i), s = ls(), e !== null && !B ? (us(e, t, i), ml(e, t, i)) : (N && s && da(t), t.flags |= 1, zc(e, t, r, i), t.child);
	}
	function Vc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Wi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Hc(e, t, a, r, i)) : (e = qi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !hl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? $r : n, n(o, r) && e.ref === t.ref) return ml(e, t, i);
		}
		return t.flags |= 1, e = Gi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Hc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if ($r(a, r) && e.ref === t.ref) {
				if (B = !1, t.pendingProps = r = a, hl(e, i)) e.flags & 131072 && (B = !0);
				else return t.lanes = e.lanes, ml(e, t, i);
			}
		}
		return Xc(e, t, n, r, i);
	}
	function Uc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Gc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && to(t, a === null ? null : a.cachePool), a === null ? Lo() : Io(t, a), Uo(t);
			else return r = t.lanes = 536870912, Gc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && to(t, null), Lo(), Wo()) : (to(t, a.cachePool), Io(t, a), Wo(), t.memoizedState = null);
		return zc(e, t, i, n), t.child;
	}
	function Wc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Gc(e, t, n, r, i) {
		var a = eo();
		return a = a === null ? null : {
			parent: P._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && to(t, null), Lo(), Uo(t), e !== null && ja(e, t, r, !0), t.childLanes = i, null;
	}
	function Kc(e, t) {
		return t = al({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function qc(e, t, n) {
		return bo(t, e.child, null, n), e = Kc(t, t.pendingProps), e.flags |= 2, Go(t), t.memoizedState = null, e;
	}
	function Jc(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (N) {
				if (r.mode === "hidden") return e = Kc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Wc(null, e);
				if (Ho(t), (e = M) ? (e = sm(e, ha), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: oa === null ? null : {
						id: sa,
						overflow: ca
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Xi(e), n.return = t, t.child = n, j = t, M = null)) : e = null, e === null) throw _a(t);
				return t.lanes = 536870912, null;
			}
			return Kc(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (Ho(t), i) {
				if (t.flags & 256) t.flags &= -257, t = qc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(c(558));
			} else if (B || ja(e, t, n, !1), i = (n & e.childLanes) !== 0, B || i) {
				if (Po.current === null) {
					if (r = G, r !== null && (o = Ot(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, Ri(e, o), Id(r, e, o), Rc;
					Jd();
				}
				t = qc(e, t, n);
			} else e = a.treeContext, M = dm(o.nextSibling), j = t, N = !0, ma = null, ha = !1, e !== null && pa(t, e), t = Kc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Gi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Yc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(c(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Xc(e, t, n, r, i) {
		return Na(t), n = as(e, t, n, r, void 0, i), r = ls(), e !== null && !B ? (us(e, t, i), ml(e, t, i)) : (N && r && da(t), t.flags |= 1, zc(e, t, n, i), t.child);
	}
	function Zc(e, t, n, r, i, a) {
		return Na(t), t.updateQueue = null, n = ss(t, r, n, i), os(e), r = ls(), e !== null && !B ? (us(e, t, a), ml(e, t, a)) : (N && r && da(t), t.flags |= 1, zc(e, t, n, a), t.child);
	}
	function Qc(e, t, n, r, i) {
		if (Na(t), t.stateNode === null) {
			var a = Vi, o = n.contextType;
			typeof o == "object" && o && (a = Pa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Tc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Co(t), o = n.contextType, a.context = typeof o == "object" && o ? Pa(o) : Vi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (wc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Tc.enqueueReplaceState(a, a.state, null), jo(t, r, a, i), Ao(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Oc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Vi, typeof u == "object" && u && (o = Pa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Dc(t, a, r, o), So = !1;
			var f = t.memoizedState;
			a.state = f, jo(t, r, a, i), Ao(), l = t.memoizedState, s || f !== l || So ? (typeof d == "function" && (wc(t, n, d, r), l = t.memoizedState), (c = So || Ec(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, wo(e, t), o = t.memoizedProps, u = Oc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Vi, typeof l == "object" && l && (c = Pa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Dc(t, a, r, c), So = !1, f = t.memoizedState, a.state = f, jo(t, r, a, i), Ao();
			var p = t.memoizedState;
			o !== d || f !== p || So || e !== null && e.dependencies !== null && Ma(e.dependencies) ? (typeof s == "function" && (wc(t, n, s, r), p = t.memoizedState), (u = So || Ec(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ma(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Yc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = bo(t, e.child, null, i), t.child = bo(t, null, n, i)) : zc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ml(e, t, i), e;
	}
	function $c(e, t, n, r) {
		return xa(), t.flags |= 256, zc(e, t, n, r), t.child;
	}
	var el = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function tl(e) {
		return {
			baseLanes: e,
			cachePool: no()
		};
	}
	function nl(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= fd), e;
	}
	function rl(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Ko.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (N) {
				if (i ? Vo(t) : Wo(), (e = M) ? (e = sm(e, ha), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: oa === null ? null : {
						id: sa,
						overflow: ca
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Xi(e), n.return = t, t.child = n, j = t, M = null)) : e = null, e === null) throw _a(t);
				return t.lanes = lm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Wo(), i = t.mode, a = al({
				mode: "hidden",
				children: a
			}, i), r = Ji(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = tl(n), r.childLanes = nl(e, o, n), t.memoizedState = el, Wc(null, r)) : (Vo(t), il(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return sl(e, t, a, o, r, c, s, n);
		}
		return i ? (Wo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Gi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Ji(i, a, n, null), i.flags |= 2) : i = Gi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Wc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = tl(n) : (a = i.cachePool, a === null ? a = no() : (s = P._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = nl(e, o, n), t.memoizedState = el, Wc(e.child, r)) : (Vo(t), n = e.child, e = n.sibling, n = Gi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function il(e, t) {
		return t = al({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function al(e, t) {
		return e = Ui(22, e, null, t), e.lanes = 0, e;
	}
	function ol(e, t, n) {
		return bo(t, e.child, null, n), e = il(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function sl(e, t, n, r, i, a, o, s) {
		if (n) return t.flags & 256 ? (Vo(t), t.flags &= -257, ol(e, t, s)) : t.memoizedState === null ? (Wo(), a = i.fallback, o = t.mode, i = al({
			mode: "visible",
			children: i.children
		}, o), a = Ji(a, o, s, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, bo(t, e.child, null, s), i = t.child, i.memoizedState = tl(s), i.childLanes = nl(e, r, s), t.memoizedState = el, Wc(null, i)) : (Wo(), t.child = e.child, t.flags |= 128, null);
		if (Vo(t), lm(a)) {
			if (r = a.nextSibling && a.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (i = Error(c(419)), i.stack = "", i.digest = r, Ca({
				value: i,
				source: null,
				stack: null
			})), ol(e, t, s);
		}
		if (B || ja(e, t, s, !1), r = (s & e.childLanes) !== 0, B || r) {
			if (Po.current !== null) return ol(e, t, s);
			if (r = G, r !== null && (i = Ot(r, s), i !== 0 && i !== o.retryLane)) throw o.retryLane = i, Ri(e, i), Id(r, e, i), Rc;
			return cm(a) || Jd(), ol(e, t, s);
		}
		return cm(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, M = dm(a.nextSibling), j = t, N = !0, ma = null, ha = !1, e !== null && pa(t, e), t = il(t, i.children), t.flags |= 0x8001000, t);
	}
	function cl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ka(e.return, t, n);
	}
	function ll(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Yo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function ul(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function dl(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function fl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Ko.current;
		if (t.flags & 128) return qo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, qo(t, o), i === "backwards" && e !== null ? (dl(e), zc(e, t, r, n), dl(e)) : zc(e, t, r, n), r = N ? ra : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && cl(e, n, t);
			else if (e.tag === 19) cl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = ll(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, dl(t)), ul(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Yo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				ul(t, !0, n, null, a, r);
				break;
			case "together":
				ul(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = ll(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ul(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function pl(e, t, n) {
		var r = t.pendingProps;
		return Da(t, t.type, r.value), zc(e, t, r.children, n), t.child;
	}
	function ml(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), ld |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ja(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(c(153));
		if (t.child !== null) {
			for (e = t.child, n = Gi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Gi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function hl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ma(e)));
	}
	function gl(e, t, n) {
		switch (t.tag) {
			case 3:
				Le(t, t.stateNode.containerInfo), Da(t, P, e.memoizedState.cache), xa();
				break;
			case 27:
			case 5:
				ze(t);
				break;
			case 4:
				Le(t, t.stateNode.containerInfo);
				break;
			case 10:
				Da(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Ho(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Vo(t), t.flags |= 128, null;
					r = ja(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? rl(e, t, n) : (Vo(t), e = ml(e, t, n), e === null ? null : e.sibling);
				}
				Vo(t);
				break;
			case 19:
				if (t.flags & 128) return fl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ja(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return fl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), qo(t, Ko.current), r) break;
				return null;
			case 22: return t.lanes = 0, Uc(e, t, n, t.pendingProps);
			case 24: Da(t, P, e.memoizedState.cache);
		}
		return ml(e, t, n);
	}
	function _l(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) B = !0;
			else {
				if (!hl(e, n) && !(t.flags & 128)) return B = !1, gl(e, t, n);
				B = !!(e.flags & 131072);
			}
		} else B = !1, N && t.flags & 1048576 && ua(t, ra, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = lo(t.elementType), t.type = e, typeof e == "function") Wi(e) ? (r = Oc(e, r), t.tag = 1, t = Qc(null, t, e, r, n)) : (t.tag = 0, t = Xc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === pe) {
								t.tag = 11, t = Bc(null, t, e, r, n);
								break e;
							}
							if (i === ge) {
								t.tag = 14, t = Vc(null, t, e, r, n);
								break e;
							}
							if (i === fe) {
								t.tag = 10, t.type = e, t = pl(null, t, n);
								break e;
							}
						}
						throw t = De(e) || e, Error(c(306, t, ""));
					}
				}
				return t;
			case 0: return Xc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Oc(r, t.pendingProps), Qc(e, t, r, i, n);
			case 3:
				e: {
					if (Le(t, t.stateNode.containerInfo), e === null) throw Error(c(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, wo(e, t), jo(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, Da(t, P, r), r !== a.cache && Aa(t, [P], n, !0), Ao(), r = o.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = $c(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = $i(Error(c(424)), t), Ca(i), t = $c(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, M = dm(e.firstChild), j = t, N = !0, ma = null, ha = !0, n = xo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (xa(), r === i) {
							t = ml(e, t, n);
							break e;
						}
						zc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Yc(e, t), e === null ? (n = Fm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : N || (t.stateNode = mp(t.type, t.pendingProps, Fe.current, t)) : t.memoizedState = Fm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ze(t), e === null && N && (r = t.stateNode = _m(t.type, t.pendingProps, Fe.current), j = t, ha = !0, i = M, wp(t.type) ? (fm = i, M = dm(r.firstChild)) : M = i), zc(e, t, t.pendingProps.children, n), Yc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && N && ((i = r = M) && (r = am(r, t.type, t.pendingProps, ha), r === null ? i = !1 : (t.stateNode = r, j = t, M = dm(r.firstChild), ha = !1, i = !0)), i || _a(t)), ze(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, hp(i, a) ? r = null : o !== null && hp(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = as(e, t, cs, null, null, n), lh._currentValue = i), Yc(e, t), zc(e, t, r, n), t.child;
			case 6: return e === null && N && ((e = n = M) && (n = om(n, t.pendingProps, ha), n === null ? e = !1 : (t.stateNode = n, j = t, M = null, e = !0)), e || _a(t)), null;
			case 13: return rl(e, t, n);
			case 4: return Le(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = bo(t, null, r, n) : zc(e, t, r, n), t.child;
			case 11: return Bc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Yc(e, t), zc(e, t, r, n), t.child;
			case 8:
			case 12: return zc(e, t, t.pendingProps.children, n), t.child;
			case 10: return pl(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, Na(t), i = Pa(i), r = r(i), t.flags |= 1, zc(e, t, r, n), t.child;
			case 14: return Vc(e, t, t.type, t.pendingProps, n);
			case 15: return Hc(e, t, t.type, t.pendingProps, n);
			case 19: return fl(e, t, n);
			case 31: return Jc(e, t, n);
			case 22: return Uc(e, t, n, t.pendingProps);
			case 24: return Na(t), r = Pa(P), e === null ? (i = eo(), i === null && (i = G, a = Ba(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, Co(t), Da(t, P, i)) : ((e.lanes & n) !== 0 && (wo(e, t), jo(t, null, null, n), Ao()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, Da(t, P, r), r !== i.cache && Aa(t, [P], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Da(t, P, r))), zc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : N && da(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Yc(e, t), zc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(c(156, t.tag));
	}
	function vl(e) {
		e.flags |= 4;
	}
	function yl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Xm(t, r) : Xm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Gd()) e.flags |= 8192;
				else throw uo = oo, io;
			}
		} else e.flags &= -16777217;
	}
	function bl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Zm(t)) {
			if (Gd()) e.flags |= 8192;
			else throw uo = oo, io;
		}
	}
	function xl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : St(), e.lanes |= t, pd |= t);
	}
	function Sl(e, t) {
		if (!N) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function V(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Cl(e, t, n) {
		var r = t.pendingProps;
		switch (fa(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return V(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Oa(P), Re(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ba(t) ? vl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Sa())), V(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (vl(t), a === null ? (V(t), yl(t, i, null, r, n)) : (V(t), bl(t, a))) : a ? a === e.memoizedState ? (V(t), t.flags &= -16777217) : (vl(t), V(t), bl(t, a)) : (e = e.memoizedProps, e !== r && vl(t), V(t), yl(t, i, e, r, n)), null;
			case 27:
				if (Be(t), n = Fe.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && vl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(c(166));
						return V(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ne.current, ba(t) ? va(t, e) : (e = _m(i, r, n), t.stateNode = e, vl(t));
				}
				return V(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Be(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && vl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(c(166));
						return V(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = Ne.current, ba(t)) va(t, a);
					else {
						var o = dp(Fe.current);
						switch (a) {
							case 1:
								a = o.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = o.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = o.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? o.createElement("select", { is: r.is }) : o.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[Pt] = t, a[Ft] = r;
						e: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break e;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						switch (t.stateNode = a, ip(a, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && vl(t);
					}
				}
				return V(t), t.subtreeFlags &= -33554433, yl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && vl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(c(166));
					if (e = Fe.current, ba(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = j, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[Pt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || np(e.nodeValue, n)), e || _a(t, !0);
					} else e = dp(e).createTextNode(r), e[Pt] = t, t.stateNode = e;
				}
				return V(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ba(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(c(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(c(557));
							e[Pt] = t;
						} else xa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						V(t), e = !1;
					} else n = Sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Go(t), t) : (Go(t), null);
					if (t.flags & 128) throw Error(c(558));
				}
				return V(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = ba(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(c(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(c(317));
							i[Pt] = t;
						} else xa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						V(t), i = !1;
					} else i = Sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (Go(t), t) : (Go(t), null);
				}
				return Go(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), xl(t, t.updateQueue), V(t), null);
			case 4: return Re(), e === null && Kf(t.stateNode.containerInfo), t.flags |= 67108864, V(t), null;
			case 10: return Oa(t.type), V(t), null;
			case 19:
				if (Jo(t), r = t.memoizedState, r === null) return V(t), null;
				if (i = !!(t.flags & 128), a = r.rendering, a === null) {
					if (i) Sl(r, !1);
					else {
						if (Y !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (a = Yo(e), a !== null) {
								for (t.flags |= 128, Sl(r, !1), e = a.updateQueue, t.updateQueue = e, xl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ki(n, e), n = n.sibling;
								return qo(t, Ko.current & 1 | 2), N && la(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && $e() > yd && (t.flags |= 128, i = !0, Sl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if (e = Yo(a), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, xl(t, e), Sl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !N) return V(t), null;
						} else 2 * $e() - r.renderingStartTime > yd && n !== 536870912 && (t.flags |= 128, i = !0, Sl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = $e(), e.sibling = null, a = Ko.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || N ? qo(t, a) : (n = a, D(zo, t), D(Ko, n), Bo === null && (Bo = t)), N && la(t, r.treeForkCount), e;
				}
				return V(t), null;
			case 22:
			case 23: return Go(t), Ro(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (V(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : V(t), n = t.updateQueue, n !== null && xl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && E($a), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Oa(P), V(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, V(t), null;
		}
		throw Error(c(156, t.tag));
	}
	function wl(e, t) {
		switch (fa(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Oa(P), Re(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Be(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Go(t), t.alternate === null) throw Error(c(340));
					xa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Go(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(c(340));
					xa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Re(), null;
			case 10: return Oa(t.type), null;
			case 22:
			case 23: return Go(t), Ro(), e !== null && E($a), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Oa(P), null;
			default: return null;
		}
	}
	function Tl(e, t) {
		switch (fa(t), t.tag) {
			case 3:
				Oa(P), Re();
				break;
			case 26:
			case 27:
			case 5:
				Be(t);
				break;
			case 4:
				Re();
				break;
			case 31:
				t.memoizedState !== null && Go(t);
				break;
			case 13:
				Go(t);
				break;
			case 19:
				Jo(t);
				break;
			case 10:
				Oa(t.type);
				break;
			case 22:
			case 23:
				Go(t), Ro(), e !== null && E($a);
				break;
			case 24: Oa(P);
		}
	}
	function El(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Dl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Ol(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				No(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function kl(e, t, n) {
		n.props = Oc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Al(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = Oi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Ip(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Lp(e);
							g(e.child, !1, em, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function jl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Ml(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) nm(e.stateNode, t[n]);
	}
	function Nl(e) {
		for (var t = e.return; t !== null && (Il(t) && nm(e.stateNode, t.stateNode), !Fl(t));) t = t.return;
	}
	function Pl(e) {
		for (var t = e.return; t !== null && (Il(t) && rm(e.stateNode, t.stateNode), !Fl(t));) t = t.return;
	}
	function Fl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Il(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Ll(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Rl(e, t, n) {
		try {
			var r = e.stateNode;
			op(r, e.type, n, t), r[Ft] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function zl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && wp(e.type) || e.tag === 4;
	}
	function Bl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || zl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && wp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Vl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = kn)), Ml(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (Ml(e, r), r = null, wp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Vl(e, t, n, r), e = e.sibling; e !== null;) Vl(e, t, n, r), e = e.sibling;
	}
	function Hl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Ml(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (Ml(e, r), r = null, wp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Hl(e, t, n, r), e = e.sibling; e !== null;) Hl(e, t, n, r), e = e.sibling;
	}
	function Ul(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			ip(t, r, n), t[Pt] = e, t[Ft] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var Wl = !1, Gl = null;
	function Kl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Wl = !0);
	}
	var ql = null;
	function Jl() {
		var e = ql;
		return ql = null, e;
	}
	var Yl = 0;
	function Xl(e, t, n, r, i) {
		return Yl = 0, Zl(e.child, t, n, r, i);
	}
	function Zl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Ap(o);
					r.push(s), s.view && (a = !0);
				} else a || Ap(o).view && (a = !0);
				Wl = !0, Dp(o, Yl === 0 ? t : t + "_" + Yl, n), Yl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Zl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Ql(e, t) {
		for (; e !== null;) e.tag === 5 ? Op(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Ql(e.child, t), e = e.sibling;
	}
	function $l(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && ($l(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(c(544));
				var n = t.name;
				t = Ai(t.default, t.share), t !== "none" && (Xl(e, n, t, null, !1) || Ql(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function eu(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Oi(r, n), a = Ai(r.default, n.paired ? r.share : r.enter);
			a === "none" ? $l(e) : Xl(e, i, a, null, !1) ? ($l(e), n.paired || t || Fd(e, r.onEnter)) : Ql(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) eu(e, t), e = e.sibling;
		else $l(e);
	}
	function tu(e) {
		if (Gl !== null && Gl.size !== 0) {
			var t = Gl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Ai(n.default, n.share);
								if (a !== "none" && (Xl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Fd(e, n.onShare)) : Ql(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					tu(e);
				}
				e = e.sibling;
			}
		}
	}
	function nu(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Oi(t, e.stateNode), r = Gl === null ? void 0 : Gl.get(n), i = Ai(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Xl(e, n, i, null, !1) ? r === void 0 ? Fd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Gl.delete(n), Fd(e, t.onShare)) : Ql(e.child, !1)), Gl !== null && tu(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) nu(e), e = e.sibling;
		else Gl !== null && tu(e);
	}
	function ru(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Oi(t, e.stateNode);
				t = Ai(t.default, t.update), e.flags &= -5, t !== "none" && Xl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && ru(e);
			e = e.sibling;
		}
	}
	function iu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Ql(e.child, !1));
				}
				iu(e);
			}
			e = e.sibling;
		}
	}
	function au(e) {
		if (e.tag === 30) e.stateNode.paired = null, Ql(e.child, !1), iu(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) au(e), e = e.sibling;
		else iu(e);
	}
	function ou(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Ql(e.child, !1) : e.subtreeFlags & 33554432 && ou(e), e = e.sibling;
	}
	function su(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Yl < a.length) {
					var l = a[Yl], u = Ap(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Dp(c, Yl === 0 ? n : n + "_" + Yl, i), s && e.flags & 4 || (ql === null && (ql = []), ql.push(c, Yl === 0 ? r : r + "_" + Yl, t.memoizedProps)), Yl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : su(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function cu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Oi(n, r), a = Ai(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(jp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Yl = 0, i = su(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Fd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && cu(e, t);
			e = e.sibling;
		}
	}
	var lu = !1, H = !1, uu = !1, du = !1, fu = typeof WeakSet == "function" ? WeakSet : Set, pu = null, mu = !1, hu = !1, gu = !1, _u = !1;
	function vu(e, t, n) {
		if (e = e.containerInfo, lp = vh, e = ii(e), ai(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (up = {
			focusedElem: e,
			selectionRange: r
		}, vh = !1, n = (n & 335544064) === n, pu = t, t = n ? 9270 : 1024; pu !== null;) {
			if (e = pu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && nu(r[a]);
			if (e.alternate === null && e.flags & 2) n && Kl(e), yu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && nu(r), yu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Kl(e), yu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, pu = r) : (n && ru(e), yu(n));
			}
		}
		Gl = null;
	}
	function yu(e) {
		for (; pu !== null;) {
			var t = pu, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var o = Oc(t.type, i);
							n = a.getSnapshotBeforeUpdate(o, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) im(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								im(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = Oi(r.memoizedProps, r.stateNode), i = t.memoizedProps, i = Ai(i.default, i.update), i !== "none" && Xl(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(c(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, pu = r;
				break;
			}
			pu = t.return;
		}
	}
	function bu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				zu(e, n), r & 4 && El(5, n);
				break;
			case 1:
				if (zu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = Oc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Ol(n), r & 512 && Al(n, n.return);
				break;
			case 3:
				if (zu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						No(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Ul(n);
			case 26:
			case 5:
				zu(e, n), t === null && r & 4 && Ll(n), r & 512 && Al(n, n.return);
				break;
			case 12:
				zu(e, n);
				break;
			case 31:
				zu(e, n), r & 4 && Ou(e, n);
				break;
			case 13:
				zu(e, n), r & 4 && ku(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = yf.bind(null, n), um(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || lu, !r) {
					var a = t !== null && t.memoizedState !== null || H;
					t = lu, i = H, lu = r, (H = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Vu(e, n, r)) : zu(e, n), lu = t, H = i;
				}
				break;
			case 30:
				zu(e, n), r & 512 && Al(n, n.return);
				break;
			case 7: r & 512 && Al(n, n.return);
			default: zu(e, n);
		}
	}
	function xu(e, t) {
		for (e = e.child; e !== null;) Su(e, t), e = e.sibling;
	}
	function Su(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				Cu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, A = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Ep(s, !0) : Ep(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && xu(e, t);
				break;
			default: xu(e, t);
		}
	}
	function Cu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						Su(n, r);
						break e;
					case 22:
						n.memoizedState === null && Cu(n, r);
						break e;
					default: Cu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function wu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, wu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ut(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var U = null, Tu = !1;
	function Eu(e, t, n) {
		for (n = n.child; n !== null;) Du(e, t, n), n = n.sibling;
	}
	function Du(e, t, n) {
		if (lt && typeof lt.onCommitFiberUnmount == "function") try {
			lt.onCommitFiberUnmount(ct, n);
		} catch {}
		switch (n.tag) {
			case 26:
				H || jl(n, t), Eu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !H && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				H || jl(n, t), Pl(n);
				var r = U, i = Tu;
				wp(n.type) && (U = n.stateNode, Tu = !1), Eu(e, t, n), vm(n.stateNode, n.type, n.memoizedProps), U = r, Tu = i;
				break;
			case 5: H || jl(n, t), Pl(n);
			case 6:
				if (n.tag === 6 && Pl(n), r = U, i = Tu, U = null, Eu(e, t, n), U = r, Tu = i, U !== null) {
					if (Tu) try {
						(U.nodeType === 9 ? U.body : U.nodeName === "HTML" ? U.ownerDocument.body : U).removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						U.removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				U !== null && (Tu ? (e = U, Tp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Wh(e)) : Tp(U, n.stateNode));
				break;
			case 4:
				r = U, i = Tu, U = n.stateNode.containerInfo, Tu = !0, Eu(e, t, n), U = r, Tu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Dl(2, n, t), H || Dl(4, n, t), Eu(e, t, n);
				break;
			case 1:
				H || (jl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && kl(n, t, r)), Eu(e, t, n);
				break;
			case 21:
				Eu(e, t, n);
				break;
			case 22:
				H = (r = H) || n.memoizedState !== null, Eu(e, t, n), H = r;
				break;
			case 30:
				jl(n, t), Eu(e, t, n);
				break;
			case 7:
				H || jl(n, t), Eu(e, t, n);
				break;
			default: Eu(e, t, n);
		}
	}
	function Ou(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Wh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function ku(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Wh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Au(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new fu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new fu()), t;
			default: throw Error(c(435, e.tag));
		}
	}
	function ju(e, t) {
		var n = Au(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = bf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Mu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], o = e, s = t, l = s;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (wp(l.type)) {
							U = l.stateNode, Tu = !1;
							break e;
						}
						break;
					case 5:
						U = l.stateNode, Tu = !1;
						break e;
					case 3:
					case 4:
						U = l.stateNode.containerInfo, Tu = !0;
						break e;
				}
				l = l.return;
			}
			if (U === null) throw Error(c(160));
			Du(o, s, a), U = null, Tu = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Pu(t, e, n), t = t.sibling;
	}
	var Nu = null;
	function Pu(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var a = 0; a < r.length; a++) {
					var o = r[a];
					o.ref.impl = o.nextImpl;
				}
				Mu(t, e, n), Fu(e), i & 4 && (Dl(3, e, e.return), El(3, e), Dl(5, e, e.return));
				break;
			case 1:
				Mu(t, e, n), Fu(e), i & 512 && (H || r === null || jl(r, r.return)), i & 64 && lu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (a = Nu, Mu(t, e, n), Fu(e), i & 512 && (H || r === null || jl(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (lu) e.stateNode = mp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case "title":
												r = i.getElementsByTagName("title")[0], (!r || r[Vt] || r[Pt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector("head > title"))), ip(r, t, n), r[Pt] = e, k(r), t = r;
												break e;
											case "link":
												if (a = qm("link", "href", i).get(t + (n.href || ""))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), ip(r, t, n), i.head.appendChild(r);
												break;
											case "meta":
												if (a = qm("meta", "content", i).get(t + (n.content || ""))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), ip(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(c(468, t));
										}
										r[Pt] = e, k(r), t = r;
									}
									e.stateNode = t;
								}
							} else lu || Jm(a, e.type, e.stateNode);
						} else e.stateNode = Hm(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && Rl(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode, t === null || H || t.parentNode.removeChild(t)) : i.count--, n === null ? lu || Jm(a, e.type, e.stateNode) : Hm(a, n, e.memoizedProps));
				}
				break;
			case 27:
				Mu(t, e, n), Fu(e), i & 512 && (H || r === null || jl(r, r.return)), r !== null && i & 4 && Rl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = uu, uu = !1, Mu(t, e, n), uu = a, Fu(e), i & 512 && (H || r === null || jl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						xn(t, ""), A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, Rl(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (du = !0);
				break;
			case 6:
				if (Mu(t, e, n), Fu(e), i & 4) {
					if (e.stateNode === null) throw Error(c(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (A = !1, Km = null, a = Nu, Nu = Sm(t.containerInfo), Mu(t, e, n), Nu = a, Fu(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Wh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				du && (du = !1, Iu(e)), A = !1;
				break;
			case 4:
				i = uu, uu = lu, r = rn(), a = Nu, Nu = Sm(e.stateNode.containerInfo), Mu(t, e, n), Fu(e), Nu = a, A && hu && (gu = !0), A = r, uu = i;
				break;
			case 12:
				Mu(t, e, n), Fu(e);
				break;
			case 31:
				Mu(t, e, n), Fu(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
				break;
			case 13:
				Mu(t, e, n), Fu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (_d = $e()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
				break;
			case 22:
				a = e.memoizedState !== null, o = r !== null && r.memoizedState !== null;
				var s = lu, l = H, u = uu;
				lu = s || a, uu = u || a, H = l || o, Mu(t, e, n), H = l, uu = u, lu = s, Fu(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || o || lu || H || (t = o || H, n = lu, r = H, lu = a || lu, H = t, Bu(e, 2), lu = n, H = r), !a && uu || xu(e, a)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ju(e, n))));
				break;
			case 19:
				Mu(t, e, n), Fu(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
				break;
			case 30:
				i & 512 && (H || r === null || jl(r, r.return)), i = rn(), a = hu, o = (n & 335544064) === n, s = e.memoizedProps, hu = o && Ai(s.default, s.update) !== "none", Mu(t, e, n), Fu(e), o && r !== null && A && (e.flags |= 4), hu = a, A = i;
				break;
			case 21: break;
			case 7: i & 512 && (H || r === null || jl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Mu(t, e, n), Fu(e);
		}
	}
	function Fu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (zl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (Il(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (Fl(i)) break;
					i = i.return;
				}
				var o = r;
				if (n == null) throw Error(c(160));
				switch (n.tag) {
					case 27:
						var s = n.stateNode;
						Hl(e, Bl(e), s, o);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (xn(l, ""), n.flags &= -33), Hl(e, Bl(e), l, o);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Vl(e, Bl(e), u, o);
						break;
					default: throw Error(c(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Iu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Iu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, vh = !0, t.reset(), vh = !1), e = e.sibling;
		}
	}
	function Lu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Ru(t, e), t = t.sibling;
		else cu(t, !1);
	}
	function Ru(e, t) {
		var n = e.alternate;
		if (n === null) eu(e, !1);
		else switch (e.tag) {
			case 3:
				if (_u = mu = !1, Jl(), Lu(t, e), !mu && !gu) {
					if (e = ql, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Op(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), _u = !0;
				}
				ql = null;
				break;
			case 5:
				Lu(t, e);
				break;
			case 4:
				r = mu, mu = !1, Lu(t, e), mu && (gu = !0), mu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Lu(t, e) : eu(e, !1));
				break;
			case 30:
				r = mu, i = Jl(), mu = !1, Lu(t, e), mu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Oi(a, o), o = Oi(n.memoizedProps, o);
				var s = Ai(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Yl = 0, t = su(e, n, t, o, s, a, !0), Yl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Fd(e, e.memoizedProps.onUpdate), ql = i) : i !== null && (i.push.apply(i, ql), ql = i), mu = e.flags & 32 ? !0 : r;
				break;
			default: Lu(t, e);
		}
	}
	function zu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) bu(e, t.alternate, t), t = t.sibling;
	}
	function Bu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Dl(4, n, n.return), Bu(n, r);
					break;
				case 1:
					jl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && kl(n, n.return, i), Bu(n, r);
					break;
				case 27: r & 2 && vm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					jl(n, n.return), n.tag !== 5 && n.tag !== 27 || Pl(n), Bu(n, r);
					break;
				case 6:
					Pl(n);
					break;
				case 26:
					jl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || H || i.parentNode.removeChild(i), Bu(n, r);
					break;
				case 22:
					n.memoizedState === null && Bu(n, r);
					break;
				case 30:
					jl(n, n.return), Bu(n, r);
					break;
				case 7: jl(n, n.return);
				default: Bu(n, r);
			}
			e = e.sibling;
		}
	}
	function Vu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Vu(i, a, n), El(4, a);
					break;
				case 1:
					if (Vu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Mo(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && Ol(a), Al(a, a.return);
					break;
				case 27: n & 2 && Ul(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Nl(a), Vu(i, a, n), s && r === null && o & 4 && Ll(a), Al(a, a.return);
					break;
				case 6:
					Nl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || lu || Jm(Sm(c.ownerDocument), a.type, c), Vu(i, a, n), s && r === null && o & 4 && Ll(a), Al(a, a.return);
					break;
				case 12:
					Vu(i, a, n);
					break;
				case 31:
					Vu(i, a, n), s && o & 4 && Ou(i, a);
					break;
				case 13:
					Vu(i, a, n), s && o & 4 && ku(i, a);
					break;
				case 22:
					a.memoizedState === null && Vu(i, a, n), Al(a, a.return);
					break;
				case 30:
					Vu(i, a, n), Al(a, a.return);
					break;
				case 7: Al(a, a.return);
				default: Vu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Hu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Va(n));
	}
	function Uu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Va(e));
	}
	function Wu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Gu(e, t, n, r), t = t.sibling;
		else i && ou(t);
	}
	function Gu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && au(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Wu(e, t, n, r), a & 2048 && El(9, t);
				break;
			case 1:
				Wu(e, t, n, r);
				break;
			case 3:
				Wu(e, t, n, r), i && _u && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Va(a)));
				break;
			case 12:
				if (a & 2048) {
					Wu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Wu(e, t, n, r);
				break;
			case 31:
			case 13:
				Wu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && au(t), o._visibility & 2 ? Wu(e, t, n, r) : (o._visibility |= 2, Ku(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && au(s), o._visibility & 2 ? Wu(e, t, n, r) : qu(e, t)), a & 2048 && Hu(s, t);
				break;
			case 24:
				Wu(e, t, n, r), a & 2048 && Uu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Ql(a.child, !0), Ql(t.child, !0))), Wu(e, t, n, r);
				break;
			default: Wu(e, t, n, r);
		}
	}
	function Ku(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Ku(a, o, s, c, i), El(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Ku(a, o, s, c, i)) : u._visibility & 2 ? Ku(a, o, s, c, i) : qu(a, o), i && l & 2048 && Hu(o.alternate, o);
					break;
				case 24:
					Ku(a, o, s, c, i), i && l & 2048 && Uu(o.alternate, o);
					break;
				default: Ku(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function qu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					qu(n, r), i & 2048 && Hu(r.alternate, r);
					break;
				case 24:
					qu(n, r), i & 2048 && Uu(r.alternate, r);
					break;
				default: qu(n, r);
			}
			t = t.sibling;
		}
	}
	var Ju = 8192;
	function Yu(e, t, n) {
		if (e.subtreeFlags & Ju) for (e = e.child; e !== null;) Xu(e, t, n), e = e.sibling;
	}
	function Xu(e, t, n) {
		switch (e.tag) {
			case 26:
				Yu(e, t, n), e.flags & Ju && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && $m(n, e)) : eh(n, Nu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Yu(e, t, n), e.flags & Ju && (e = e.stateNode, (t & 335544128) === t && $m(n, e));
				break;
			case 3:
			case 4:
				var r = Nu;
				Nu = Sm(e.stateNode.containerInfo), Yu(e, t, n), Nu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ju, Ju = 16777216, Yu(e, t, n), Ju = r) : Yu(e, t, n));
				break;
			case 30:
				if ((e.flags & Ju) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Gl === null && (Gl = /* @__PURE__ */ new Map()), Gl.set(r, i);
				}
				Yu(e, t, n);
				break;
			default: Yu(e, t, n);
		}
	}
	function Zu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Qu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				pu = r, td(r, e);
			}
			Zu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) $u(e), e = e.sibling;
	}
	function $u(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Qu(e), e.flags & 2048 && Dl(9, e, e.return);
				break;
			case 3:
			case 12:
				Qu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ed(e)) : Qu(e);
				break;
			default: Qu(e);
		}
	}
	function ed(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				pu = r, td(r, e);
			}
			Zu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Dl(8, t, t.return), ed(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ed(t));
					break;
				default: ed(t);
			}
			e = e.sibling;
		}
	}
	function td(e, t) {
		for (; pu !== null;) {
			var n = pu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Dl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Va(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, pu = r;
			else for (n = e; pu !== null;) {
				r = pu;
				var i = r.sibling, a = r.return;
				if (wu(r), r === n) {
					pu = null;
					break;
				}
				if (i !== null) {
					i.return = a, pu = i;
					break;
				}
				pu = a;
			}
		}
	}
	var nd = {
		getCacheForType: function(e) {
			var t = Pa(P), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Pa(P).controller.signal;
		}
	}, rd = typeof WeakMap == "function" ? WeakMap : Map, W = 0, G = null, K = null, q = 0, J = 0, id = null, ad = !1, od = !1, sd = !1, cd = 0, Y = 0, ld = 0, ud = 0, dd = 0, fd = 0, pd = 0, md = null, hd = null, gd = !1, _d = 0, vd = 0, yd = 1e400, bd = null, xd = null, X = 0, Sd = null, Cd = null, wd = 0, Td = 0, Ed = null, Dd = null, Od = null, kd = null, Ad = null, jd = 0, Md = null;
	function Nd() {
		return W & 2 && q !== 0 ? q & -q : w.T === null ? jt() : If();
	}
	function Pd() {
		if (fd === 0) {
			if (!(q & 536870912) || N) {
				var e = ht;
				ht <<= 1, !(ht & 3932160) && (ht = 262144), fd = e;
			} else fd = 536870912;
		}
		return e = zo.current, e !== null && (e.flags |= 32), fd;
	}
	function Fd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Ip(Oi(e.memoizedProps, n))), kd === null && (kd = []), kd.push(t.bind(null, r));
		}
	}
	function Id(e, t, n) {
		(e === G && (J === 2 || J === 9) || e.cancelPendingCommit !== null) && (Ud(e, 0), Bd(e, q, fd, !1)), wt(e, n), W & 2 && e === G || (e === G && (!(W & 2) && (ud |= n), Y === 4 && Bd(e, q, fd, !1)), Of(e));
	}
	function Ld(e, t, n) {
		if (W & 6) throw Error(c(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || yt(e, t), i = r ? Zd(e, t) : Yd(e, t, !0), a = r;
		do {
			if (i === 0) {
				od && !r && Bd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !zd(n)) i = Yd(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						e: {
							var s = e;
							i = md;
							var l = s.current.memoizedState.isDehydrated;
							if (l && (Ud(s, o).flags |= 256), o = Yd(s, o, !1), o !== 2 && o !== 6) {
								if (sd && !l) {
									s.errorRecoveryDisabledLanes |= a, ud |= a, i = 4;
									break e;
								}
								a = hd, hd = i, a !== null && (hd === null ? hd = a : hd.push.apply(hd, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					Ud(e, 0), Bd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i, a) {
						case 0:
						case 1: throw Error(c(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Bd(r, t, fd, !ad);
							break e;
						case 2:
							hd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(c(329));
					}
					if ((t & 62914560) === t && (i = _d + 300 - $e(), 10 < i)) {
						if (Bd(r, t, fd, !ad), vt(r, 0, !0) !== 0) break e;
						wd = t, r.timeoutHandle = vp(Rd.bind(null, r, n, hd, bd, gd, t, fd, ud, pd, ad, a, "Throttled", -0, 0), i);
						break e;
					}
					Rd(r, n, hd, bd, gd, t, fd, ud, pd, ad, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		Of(e);
	}
	function Rd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: kn
		}, Gl = null, Xu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = ih.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? _d - $e() : (a & 4194048) === a ? vd - $e() : 0, m = nh(d, m), m !== null) ? (wd = a, e.cancelPendingCommit = m(af.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Bd(e, a, o, !l)) : af(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function zd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Qr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Bd(e, t, n, r) {
		t = bt(e, t), t &= ~dd, t &= ~ud, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - O(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Et(e, n, t);
	}
	function Vd() {
		return W & 6 ? !0 : (kf(0, !1), !1);
	}
	function Hd() {
		if (K !== null) {
			if (J === 0) var e = K.return;
			else e = K, Ea = Ta = null, ds(e), mo = null, ho = 0, e = K;
			for (; e !== null;) Tl(e.alternate, e), e = e.return;
			K = null;
		}
	}
	function Ud(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, yp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), wd = 0, Hd(), G = e, K = n = Gi(e.current, null), q = t, J = 0, id = null, ad = !1, od = yt(e, t), sd = !1, pd = fd = dd = ud = ld = Y = 0, hd = md = null, gd = !1, cd = bt(e, t), Fi(), n;
	}
	function Wd(e, t) {
		F = null, w.H = bc, t === ro || t === ao ? (t = fo(), J = 3) : t === io ? (t = fo(), J = 4) : J = t === Rc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, id = t, K === null && (Y = 1, Mc(e, $i(t, e.current)));
	}
	function Gd() {
		var e = zo.current;
		return e === null ? !0 : (q & 4194048) === q ? Bo === null : (q & 62914560) === q || q & 536870912 ? e === Bo : !1;
	}
	function Kd() {
		var e = w.H;
		return w.H = bc, e === null ? bc : e;
	}
	function qd() {
		var e = w.A;
		return w.A = nd, e;
	}
	function Jd() {
		Y = 4, ad || (q & 4194048) !== q && zo.current !== null || (od = !0), !(ld & 0x7ffffff) && !(ud & 0x7ffffff) || G === null || Bd(G, q, fd, !1);
	}
	function Yd(e, t, n) {
		var r = W;
		W |= 2;
		var i = Kd(), a = qd();
		(G !== e || q !== t) && (bd = null, Ud(e, t)), t = !1;
		var o = Y;
		e: do
			try {
				if (J !== 0 && K !== null) {
					var s = K, c = id;
					switch (J) {
						case 8:
							Hd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							zo.current === null && (t = !0);
							var l = J;
							if (J = 0, id = null, tf(e, s, c, l), n && od) {
								o = 0;
								break e;
							}
							break;
						default: l = J, J = 0, id = null, tf(e, s, c, l);
					}
				}
				Xd(), o = Y;
				break;
			} catch (t) {
				Wd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Ea = Ta = null, W = r, w.H = i, w.A = a, K === null && (G = null, q = 0, Fi()), o;
	}
	function Xd() {
		for (; K !== null;) $d(K);
	}
	function Zd(e, t) {
		var n = W;
		W |= 2;
		var r = Kd(), i = qd();
		G !== e || q !== t ? (bd = null, yd = $e() + 500, Ud(e, t)) : od = yt(e, t);
		e: do
			try {
				if (J !== 0 && K !== null) {
					t = K;
					var a = id;
					t: switch (J) {
						case 1:
							J = 0, id = null, tf(e, t, a, 1);
							break;
						case 2:
						case 9:
							if (so(a)) {
								J = 0, id = null, ef(t);
								break;
							}
							t = function() {
								J !== 2 && J !== 9 || G !== e || (J = 7), Of(e);
							}, a.then(t, t);
							break e;
						case 3:
							J = 7;
							break e;
						case 4:
							J = 5;
							break e;
						case 7:
							so(a) ? (J = 0, id = null, ef(t)) : (J = 0, id = null, tf(e, t, a, 7));
							break;
						case 5:
							var o = null;
							switch (K.tag) {
								case 26: o = K.memoizedState;
								case 5:
								case 27:
									var s = K;
									if (o ? Zm(o) : s.stateNode.complete) {
										J = 0, id = null;
										var l = s.sibling;
										if (l !== null) K = l;
										else {
											var u = s.return;
											u === null ? K = null : (K = u, nf(u));
										}
										break t;
									}
							}
							J = 0, id = null, tf(e, t, a, 5);
							break;
						case 6:
							J = 0, id = null, tf(e, t, a, 6);
							break;
						case 8:
							Hd(), Y = 6;
							break e;
						default: throw Error(c(462));
					}
				}
				Qd();
				break;
			} catch (t) {
				Wd(e, t);
			}
		while (1);
		return Ea = Ta = null, w.H = r, w.A = i, W = n, K === null ? (G = null, q = 0, Fi(), Y) : 0;
	}
	function Qd() {
		for (; K !== null && !Ze();) $d(K);
	}
	function $d(e) {
		var t = _l(e.alternate, e, cd);
		e.memoizedProps = e.pendingProps, t === null ? nf(e) : K = t;
	}
	function ef(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Zc(n, t, t.pendingProps, t.type, void 0, q);
				break;
			case 11:
				t = Zc(n, t, t.pendingProps, t.type.render, t.ref, q);
				break;
			case 5:
				ds(t);
				var r = t;
				r === j && (N ? (ya(r), r.tag === 5 && r.stateNode != null && (M = r.stateNode)) : (ya(r), N = !0));
			default: Tl(n, t), t = K = Ki(t, cd), t = _l(n, t, cd);
		}
		e.memoizedProps = e.pendingProps, t === null ? nf(e) : K = t;
	}
	function tf(e, t, n, r) {
		Ea = Ta = null, ds(t), mo = null, ho = 0;
		var i = t.return;
		try {
			if (Lc(e, i, t, n, q)) {
				Y = 1, Mc(e, $i(n, e.current)), K = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw K = i, t;
			Y = 1, Mc(e, $i(n, e.current)), K = null;
			return;
		}
		t.flags & 32768 ? (N || r === 1 ? e = !0 : od || q & 536870912 ? e = !1 : (ad = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = zo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), rf(t, e)) : nf(t);
	}
	function nf(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				rf(t, ad);
				return;
			}
			e = t.return;
			var n = Cl(t.alternate, t, cd);
			if (n !== null) {
				K = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				K = t;
				return;
			}
			K = t = e;
		} while (t !== null);
		Y === 0 && (Y = 5);
	}
	function rf(e, t) {
		do {
			var n = wl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, K = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				K = e;
				return;
			}
			K = e = n;
		} while (e !== null);
		Y = 6, K = null;
	}
	function af(e, t, n, r, i, a, o, s, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			pf();
		while (X !== 0);
		if (W & 6) throw Error(c(327));
		if (t !== null) {
			if (t === e.current) throw Error(c(177));
			e === G && (K = G = null, q = 0), Cd = t, Sd = e, wd = n, Ed = i, Dd = r, of(e, t, n, o, s, l, f);
		}
	}
	function of(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Td = s, s |= Pi, Tt(e, n, s, r, i, a), kd = null, (n & 335544064) === n ? (Ad = Wa(e), r = 10262) : (Ad = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, xf(rt, function() {
			return mf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Wl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = w.T, w.T = null, i = T.p, T.p = 2, a = W, W |= 4;
			try {
				vu(e, t, n);
			} finally {
				W = a, T.p = i, w.T = r;
			}
		}
		X = 1, Wl ? Od = Pp(o, e.containerInfo, Ad, lf, uf, cf, df, mf, sf, null, null) : (lf(), uf(), df());
	}
	function sf(e) {
		X !== 0 && (0, Sd.onRecoverableError)(e, { componentStack: null });
	}
	function cf() {
		X === 3 && (X = 0, Ru(Cd, Sd), X = 4);
	}
	function lf() {
		if (X === 1) {
			X = 0;
			var e = Sd, t = Cd, n = wd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = w.T, w.T = null;
				var i = T.p;
				T.p = 2;
				var a = W;
				W |= 4;
				try {
					hu = gu = !1, Pu(t, e, n), n = up;
					var o = ii(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ri(s.ownerDocument.documentElement, s)) {
						if (c !== null && ai(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ni(s, h), v = ni(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					vh = !!lp, up = lp = null;
				} finally {
					W = a, T.p = i, w.T = r;
				}
			}
			e.current = t, X = 2;
		}
	}
	function uf() {
		if (X === 2) {
			X = 0;
			var e = Sd, t = Cd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = w.T, w.T = null;
				var r = T.p;
				T.p = 2;
				var i = W;
				W |= 4;
				try {
					bu(e, t.alternate, t);
				} finally {
					W = i, T.p = r, w.T = n;
				}
			}
			X = 3;
		}
	}
	function df() {
		if (X === 4 || X === 3) {
			X = 0;
			var e = Od;
			Od = null, Qe();
			var t = Sd, n = Cd, r = wd, i = Dd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? X = 5 : (X = 0, Cd = Sd = null, ff(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (xd = null), At(r), n = n.stateNode, lt && typeof lt.onCommitFiberRoot == "function") try {
				lt.onCommitFiberRoot(ct, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = w.T, a = T.p, T.p = 2, w.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					w.T = n, T.p = a;
				}
			}
			if (i = kd, o = Ad, Ad = null, i !== null && (kd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			wd & 3 && pf(), Of(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Md ? jd++ : (jd = 0, Md = t) : (jd = 0, Md = null), kf(0, !1);
		}
	}
	function ff(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Va(t)));
	}
	function pf() {
		return Od !== null && (Od.skipTransition(), Od = null), lf(), uf(), df(), mf();
	}
	function mf() {
		if (X !== 5) return !1;
		var e = Sd, t = Td;
		Td = 0;
		var n = At(wd), r = w.T, i = T.p;
		try {
			T.p = 32 > n ? 32 : n, w.T = null, n = Ed, Ed = null;
			var a = Sd, o = wd;
			if (X = 0, Cd = Sd = null, wd = 0, W & 6) throw Error(c(331));
			var s = W;
			if (W |= 4, $u(a.current), Gu(a, a.current, o, n), W = s, kf(0, !1), lt && typeof lt.onPostCommitFiberRoot == "function") try {
				lt.onPostCommitFiberRoot(ct, a);
			} catch {}
			return !0;
		} finally {
			T.p = i, w.T = r, ff(e, t);
		}
	}
	function hf(e, t, n) {
		t = $i(n, t), t = Pc(e.stateNode, t, 2), e = Eo(e, t, 2), e !== null && (wt(e, 2), Of(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) hf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				hf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (xd === null || !xd.has(r))) {
					e = $i(n, e), n = Fc(2), r = Eo(t, n, 2), r !== null && (Ic(n, r, t, e), wt(r, 2), Of(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function gf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new rd();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (sd = !0, i.add(n), e = _f.bind(null, e, t, n), t.then(e, e));
	}
	function _f(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, G === e && (q & n) === n && (Y === 4 || Y === 3 && (q & 62914560) === q && 300 > $e() - _d ? W & 2 ? dd |= n : Ud(e, 0) : dd |= n, pd === q && (pd = 0)), Of(e);
	}
	function vf(e, t) {
		t === 0 && (t = St()), e = Ri(e, t), e !== null && (wt(e, t), Of(e));
	}
	function yf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), vf(e, n);
	}
	function bf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(c(314));
		}
		r !== null && r.delete(t), vf(e, n);
	}
	function xf(e, t) {
		return Ye(e, t);
	}
	var Sf = null, Cf = null, wf = !1, Tf = !1, Ef = !1, Df = 0;
	function Of(e) {
		e !== Cf && e.next === null && (Cf === null ? Sf = Cf = e : Cf = Cf.next = e), Tf = !0, wf || (wf = !0, Ff());
	}
	function kf(e, t) {
		if (!Ef && Tf) {
			Ef = !0;
			do
				for (var n = !1, r = Sf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - O(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Pf(r, a));
						} else a = q, a = vt(r, r === G ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || yt(r, a) || (n = !0, Pf(r, a));
					}
					r = r.next;
				}
			while (n);
			Ef = !1;
		}
	}
	function Af() {
		jf();
	}
	function jf() {
		Tf = wf = !1;
		var e = 0;
		Df !== 0 && _p() && (e = Df);
		for (var t = $e(), n = null, r = Sf; r !== null;) {
			var i = r.next, a = Mf(r, t);
			a === 0 ? (r.next = null, n === null ? Sf = i : n.next = i, i === null && (Cf = n)) : (n = r, (e !== 0 || a & 3) && (Tf = !0)), r = i;
		}
		X !== 0 && X !== 5 || kf(e, !1), Df !== 0 && (Df = 0);
	}
	function Mf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - O(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = xt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = G, n = q, n = vt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (J === 2 || J === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Xe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || yt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Xe(r), At(n)) {
				case 2:
				case 8:
					n = nt;
					break;
				case 32:
					n = rt;
					break;
				case 268435456:
					n = at;
					break;
				default: n = rt;
			}
			return r = Nf.bind(null, e), n = Ye(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Xe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Nf(e, t) {
		if (X !== 0 && X !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (pf() && e.callbackNode !== n) return null;
		var r = q;
		return r = vt(e, e === G ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Ld(e, r, t), Mf(e, $e()), e.callbackNode != null && e.callbackNode === n ? Nf.bind(null, e) : null);
	}
	function Pf(e, t) {
		if (pf()) return null;
		Ld(e, t, !0);
	}
	function Ff() {
		Sp(function() {
			W & 6 ? Ye(tt, Af) : jf();
		});
	}
	function If() {
		if (Df === 0) {
			var e = qa;
			e === 0 && (e = mt, mt <<= 1, !(mt & 261888) && (mt = 256)), Df = e;
		}
		return Df;
	}
	function Lf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : On(e);
	}
	function Rf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Lf((i[Ft] || null).action), o = r.submitter;
			o && (t = (t = o[Ft] || null) ? Lf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Xn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Df !== 0) {
								var e = new FormData(i, o);
								oc(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), oc(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var zf = 0; zf < Ti.length; zf++) {
		var Bf = Ti[zf];
		Ei(Bf.toLowerCase(), "on" + (Bf[0].toUpperCase() + Bf.slice(1)));
	}
	Ei(_i, "onAnimationEnd"), Ei(vi, "onAnimationIteration"), Ei(yi, "onAnimationStart"), Ei("dblclick", "onDoubleClick"), Ei("focusin", "onFocus"), Ei("focusout", "onBlur"), Ei(bi, "onTransitionRun"), Ei(xi, "onTransitionStart"), Ei(Si, "onTransitionCancel"), Ei(Ci, "onTransitionEnd"), Qt("onMouseEnter", ["mouseout", "mouseover"]), Qt("onMouseLeave", ["mouseout", "mouseover"]), Qt("onPointerEnter", ["pointerout", "pointerover"]), Qt("onPointerLeave", ["pointerout", "pointerover"]), Zt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Zt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Zt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Zt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Vf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Hf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vf));
	function Uf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Lt];
		n === void 0 && (n = t[Lt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (qf(t, e, 2, !1), n.add(r));
	}
	function Wf(e, t, n) {
		var r = 0;
		t && (r |= 4), qf(n, e, r, t);
	}
	var Gf = "_reactListening" + Math.random().toString(36).slice(2);
	function Kf(e) {
		if (!e[Gf]) {
			e[Gf] = !0, Yt.forEach(function(t) {
				t !== "selectionchange" && (Hf.has(t) || Wf(t, !1, e), Wf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Gf] || (t[Gf] = !0, Wf("selectionchange", !1, t));
		}
	}
	function qf(e, t, n, r) {
		switch (Th(t)) {
			case 2:
				var i = yh;
				break;
			case 8:
				i = bh;
				break;
			default: i = xh;
		}
		n = i.bind(null, t, n, e), i = void 0, !zn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Jf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Wt(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		In(function() {
			var r = a, i = jn(n), o = [];
			e: {
				var s = wi.get(e);
				if (s !== void 0) {
					var c = Xn, l = e;
					switch (e) {
						case "keypress": if (Gn(n) === 0) break e;
						case "keydown":
						case "keyup":
							c = mr;
							break;
						case "focusin":
							l = "focus", c = ar;
							break;
						case "focusout":
							l = "blur", c = ar;
							break;
						case "beforeblur":
						case "afterblur":
							c = ar;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = rr;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = ir;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = _r;
							break;
						case _i:
						case vi:
						case yi:
							c = or;
							break;
						case Ci:
							c = vr;
							break;
						case "scroll":
						case "scrollend":
							c = Qn;
							break;
						case "wheel":
							c = yr;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = sr;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							c = hr;
							break;
						case "submit":
							c = gr;
							break;
						case "toggle":
						case "beforetoggle": c = br;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Ln(m, p), g != null && d.push(Yf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, l, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", c && n !== An && (l = n.relatedTarget || n.fromElement) && (Wt(l) || l[It])) break e;
					(s || c) && (l = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, c = c ? Wt(c) : null, c !== null && (f = u(c), d = c.tag, c !== f || d !== 5 && d !== 27 && d !== 6) && (c = null)) : (s = null, c = r), s !== c && (d = rr, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = hr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = s == null ? l : Kt(s), h = c == null ? l : Kt(c), l = new d(g, m + "leave", s, n, i), l.target = f, l.relatedTarget = h, g = null, Wt(i) === r && (d = new d(p, m + "enter", c, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && c ? ae(s, c, Zf) : null, s !== null && Qf(o, l, s, d, !1), c !== null && f !== null && Qf(o, f, c, d, !0)));
				}
				e: {
					if (s = r ? Kt(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var _ = Br;
					else if (Pr(s)) {
						if (Vr) _ = Xr;
						else {
							_ = Jr;
							var v = qr;
						}
					} else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && Tn(r.elementType) && (_ = Br) : _ = Yr;
					if (_ &&= _(e, r)) {
						Fr(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? Kt(r) : window, e) {
					case "focusin":
						(Pr(v) || v.contentEditable === "true") && (si = v, ci = r, li = null);
						break;
					case "focusout":
						li = ci = si = null;
						break;
					case "mousedown":
						ui = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ui = !1, di(o, n, i);
						break;
					case "selectionchange": if (oi) break;
					case "keydown":
					case "keyup": di(o, n, i);
				}
				var y;
				if (Sr) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else Ar ? Or(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (Tr && n.locale !== "ko" && (Ar || b !== "onCompositionStart" ? b === "onCompositionEnd" && Ar && (y = Wn()) : (Vn = i, Hn = "value" in Vn ? Vn.value : Vn.textContent, Ar = !0)), v = Xf(r, b), 0 < v.length && (b = new cr(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = kr(n), y !== null && (b.data = y)))), (y = wr ? jr(e, n) : Mr(e, n)) && (b = Xf(r, "onBeforeInput"), 0 < b.length && (v = new cr("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), Rf(o, e, r, n, i);
			}
			Uf(o, t);
		});
	}
	function Yf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Xf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Ln(e, n), i != null && r.unshift(Yf(e, i, a)), i = Ln(e, t), i != null && r.push(Yf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Zf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Qf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Ln(n, a), l != null && o.unshift(Yf(n, l, c))) : i || (l = Ln(n, a), l != null && o.push(Yf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var $f = /\r\n?/g, ep = /\u0000|\uFFFD/g;
	function tp(e) {
		return (typeof e == "string" ? e : "" + e).replace($f, "\n").replace(ep, "");
	}
	function np(e, t) {
		return t = tp(t), tp(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && xn(e, "" + r);
				else return;
				break;
			case "className":
				on(e, "class", r);
				break;
			case "tabIndex":
				on(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				on(e, n, r);
				break;
			case "style":
				wn(e, r, a);
				return;
			case "data": if (t !== "object") {
				on(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = On(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof a == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = On(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = kn);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(c(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(c(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = On(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), an(e, "popover", r);
				break;
			case "xlinkActuate":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				an(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = En.get(n) || n, an(e, n, r);
			else return;
		}
		A = !0;
	}
	function rp(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				wn(e, r, a);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(c(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(c(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") xn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = kn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Xt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[Ft] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					A = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : an(e, n, r);
				}
				return;
		}
		A = !0;
	}
	function ip(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(c(137, t));
						default: $(e, t, a, o, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var s = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							o = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							s = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(c(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				gn(e, a, s, l, u, o, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i], s != null)) switch (i) {
					case "value":
						a = s;
						break;
					case "defaultValue":
						o = s;
						break;
					case "multiple": r = s;
					default: $(e, t, i, s, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && vn(e, !!r, n, !0) : vn(e, !!r, t, !1);
				return;
			case "textarea":
				for (o in Q("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o], s != null)) switch (o) {
					case "value":
						r = s;
						break;
					case "defaultValue":
						i = s;
						break;
					case "children":
						a = s;
						break;
					case "dangerouslySetInnerHTML":
						if (s != null) throw Error(c(91));
						break;
					default: $(e, t, o, s, n, null);
				}
				bn(e, r, i, a);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Vf.length; r++) Q(Vf[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(c(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (Tn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && rp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (s in n) n.hasOwnProperty(s) && (r = n[s], r != null && $(e, t, s, r, n, null));
	}
	var ap = {};
	function op(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, a = null, o = null, s = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (A = !0), a = m;
							break;
						case "name":
							m !== f && (A = !0), i = m;
							break;
						case "checked":
							m !== f && (A = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (A = !0), d = m;
							break;
						case "value":
							m !== f && (A = !0), o = m;
							break;
						case "defaultValue":
							m !== f && (A = !0), s = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(c(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				hn(e, o, s, l, u, d, a, i);
				return;
			case "select":
				for (a in m = o = s = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						a !== l && (A = !0), p = a;
						break;
					case "defaultValue":
						a !== l && (A = !0), s = a;
						break;
					case "multiple": a !== l && (A = !0), o = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = s, n = o, r = m, p == null ? !!r != !!n && (t == null ? vn(e, !!n, n ? [] : "", !1) : vn(e, !!n, t, !0)) : vn(e, !!n, p, !1);
				return;
			case "textarea":
				for (s in m = p = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
					case "value":
					case "children": break;
					default: $(e, t, s, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case "value":
						i !== a && (A = !0), p = i;
						break;
					case "defaultValue":
						i !== a && (A = !0), m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(c(91));
						break;
					default: i !== a && $(e, t, o, i, r, a);
				}
				yn(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (A = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(c(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (Tn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && rp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || rp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function sp(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function cp() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && sp(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && sp(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var lp = null, up = null;
	function dp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function fp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function pp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function mp(e, t, n, r) {
		return n = dp(n).createElement(e), n[Pt] = r, n[Ft] = t, ip(n, e, t), k(n), n;
	}
	function hp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var gp = null;
	function _p() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== gp && (gp = e, !0) : (gp = null, !1);
	}
	var vp = typeof setTimeout == "function" ? setTimeout : void 0, yp = typeof clearTimeout == "function" ? clearTimeout : void 0, bp = typeof Promise == "function" ? Promise : void 0, xp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vp, Sp = typeof queueMicrotask == "function" ? queueMicrotask : bp === void 0 ? vp : function(e) {
		return bp.resolve(null).then(e).catch(Cp);
	};
	function Cp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function wp(e) {
		return e === "head";
	}
	function Tp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Wh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") ym(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, ym(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Vt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && ym(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Wh(t);
	}
	function Ep(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Dp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Op(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function kp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Ap(e) {
		return kp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function jp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return kp(t, n, e);
	}
	function Mp(e) {
		return e.documentElement.clientHeight;
	}
	function Np(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Pp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Mp(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Qm(f), u > th) {
									s.length = o;
									break;
								}
								f = new Promise(Np.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Fp(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Fp.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : S({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Fp.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Fp.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Ip(e) {
		return {
			name: e,
			group: new Fp("group", e),
			imagePair: new Fp("image-pair", e),
			old: new Fp("old", e),
			new: new Fp("new", e)
		};
	}
	function Lp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Lp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Hp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Bp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), g(this._fragmentFiber.child, !1, Rp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Rp(e, t, n, r) {
		return x(e).addEventListener(t, n, r), !1;
	}
	Lp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Hp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Bp(i.optionsOrUseCapture), g(this._fragmentFiber.child, !1, zp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function zp(e, t, n, r) {
		return x(e).removeEventListener(t, n, r), !1;
	}
	function Bp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function Vp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Hp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = Vp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && Vp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Lp.prototype.dispatchEvent = function(e) {
		var t = _(this._fragmentFiber);
		if (t === null) return !0;
		t = x(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Bp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Bp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Lp.prototype.focus = function(e) {
		g(this._fragmentFiber.child, !0, Up, e, void 0, void 0);
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = x(e), hm(e, t));
	}
	Lp.prototype.focusLast = function(e) {
		var t = [];
		g(this._fragmentFiber.child, !0, Wp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Up(t[n], e); n--);
	};
	function Wp(e, t) {
		return t.push(e), !1;
	}
	Lp.prototype.blur = function() {
		var e = _(this._fragmentFiber);
		e !== null && (e = x(e), e = dp(e).activeElement, e !== null && g(this._fragmentFiber.child, !1, Gp, e, void 0, void 0));
	};
	function Gp(e, t) {
		return e.tag !== 6 && (e = x(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Lp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(this._fragmentFiber.child, !1, Kp, e, void 0, void 0);
	};
	function Kp(e, t) {
		return e.tag === 6 || (e = x(e), t.observe(e)), !1;
	}
	Lp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), g(this._fragmentFiber.child, !1, qp, e, void 0, void 0);
			for (var n = t = 0; n < Jp.length; n++) {
				var r = Jp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Jp[t++] = r;
			}
			Jp.length = t;
		}
	};
	function qp(e, t) {
		return e.tag === 6 || (e = x(e), t.unobserve(e)), !1;
	}
	var Jp = [], Yp = !1;
	function Xp(e, t, n) {
		Jp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), Yp || (Yp = !0, gm(function() {
			Yp = !1;
			var e = Jp;
			Jp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Lp.prototype.getClientRects = function() {
		var e = [];
		return g(this._fragmentFiber.child, !1, Zp, e, void 0, void 0), e;
	};
	function Zp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = x(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Lp.prototype.getRootNode = function(e) {
		var t = _(this._fragmentFiber);
		return t === null ? this : x(t).getRootNode(e);
	}, Lp.prototype.compareDocumentPosition = function(e) {
		var t = _(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		g(this._fragmentFiber.child, !1, Wp, n, void 0, void 0);
		var r = x(t);
		if (n.length === 0) {
			if (n = r, v(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = y(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = x(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = x(n[0]), i = x(n[n.length - 1]);
		var a = v(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Qp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Qp(e, t, n, r, i) {
		var a = Wt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = _(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = ae(n, a, ie), t === null ? t = !1 : (g(t, !0, ne, a, n), a = ee, ee = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = ae(r, a, ie), t === null ? t = !1 : (g(t, !0, re, a, r), a = ee, te = ee = null, t = a !== null)), t) : !1;
	}
	function $p(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Lp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(c(566));
		var t = [];
		g(this._fragmentFiber.child, !1, Wp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = y(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || _(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = x(r), $p(e, n);
				return;
			}
			if (r = x(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = x(i), $p(i, n)) : x(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function em(e, t) {
		return e = x(e), tm(e, t), !1;
	}
	function tm(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function nm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Bp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Jp.length; i++) {
				var a = Jp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Jp[r++] = a);
			}
			Jp.length = r, n.observe(e);
		}), tm(e, t));
	}
	function rm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Bp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Xp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function im(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					im(n), Ut(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function am(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Vt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = dm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function om(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = dm(e.nextSibling), e === null)) return null;
		return e;
	}
	function sm(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = dm(e.nextSibling), e === null)) return null;
		return e;
	}
	function cm(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function lm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function um(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function dm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var fm = null;
	function pm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return dm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function mm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function hm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function gm(e) {
		xp(function() {
			xp(function(t) {
				return e(t);
			});
		});
	}
	function _m(e, t, n) {
		switch (t = dp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(c(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(c(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(c(454));
				return e;
			default: throw Error(c(451));
		}
	}
	function vm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, ap, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === kn && (e.onclick = null), Ut(e);
	}
	function ym(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Ut(e);
	}
	var bm = /* @__PURE__ */ new Map(), xm = /* @__PURE__ */ new Set();
	function Sm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Cm = T.d;
	T.d = {
		f: wm,
		r: Tm,
		D: Om,
		C: km,
		L: Am,
		m: jm,
		X: Nm,
		S: Mm,
		M: Pm
	};
	function wm() {
		var e = Cm.f(), t = Vd();
		return e || t;
	}
	function Tm(e) {
		var t = Gt(e);
		t !== null && t.tag === 5 && t.type === "form" ? cc(t) : Cm.r(e);
	}
	var Em = typeof document > "u" ? null : document;
	function Dm(e, t, n) {
		var r = Em;
		if (r && typeof t == "string" && t) {
			var i = mn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), xm.has(i) || (xm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), ip(t, "link", e), k(t), r.head.appendChild(t)));
		}
	}
	function Om(e) {
		Cm.D(e), Dm("dns-prefetch", e, null);
	}
	function km(e, t) {
		Cm.C(e, t), Dm("preconnect", e, t);
	}
	function Am(e, t, n) {
		Cm.L(e, t, n);
		var r = Em;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + mn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + mn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + mn(n.imageSizes) + "\"]")) : i += "[href=\"" + mn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Im(e);
					break;
				case "script": a = Bm(e);
			}
			if (!(bm.has(a) || (e = S({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), bm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Lm(a)) || t === "script" && r.querySelector(Vm(a))))) {
				var o = r.createElement("link");
				ip(o, "link", e), t === "style" && (o[Ht] = !0, o.onload = o.onerror = function() {
					Jt(o);
				}), k(o), r.head.appendChild(o);
			}
		}
	}
	function jm(e, t) {
		Cm.m(e, t);
		var n = Em;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + mn(r) + "\"][href=\"" + mn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Bm(e);
			}
			if (!bm.has(a) && (e = S({
				rel: "modulepreload",
				href: e
			}, t), bm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Vm(a))) return;
				}
				r = n.createElement("link"), ip(r, "link", e), k(r), n.head.appendChild(r);
			}
		}
	}
	function Mm(e, t, n) {
		Cm.S(e, t, n);
		var r = Em;
		if (r && e) {
			var i = qt(r).hoistableStyles, a = Im(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Lm(a))) s.loading = 5;
				else {
					e = S({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = bm.get(a)) && Wm(e, n);
					var c = o = r.createElement("link");
					k(c), ip(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Um(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Nm(e, t) {
		Cm.X(e, t);
		var n = Em;
		if (n && e) {
			var r = qt(n).hoistableScripts, i = Bm(e), a = r.get(i);
			a || (a = n.querySelector(Vm(i)), a || (e = S({
				src: e,
				async: !0
			}, t), (t = bm.get(i)) && Gm(e, t), a = n.createElement("script"), k(a), ip(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Pm(e, t) {
		Cm.M(e, t);
		var n = Em;
		if (n && e) {
			var r = qt(n).hoistableScripts, i = Bm(e), a = r.get(i);
			a || (a = n.querySelector(Vm(i)), a || (e = S({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = bm.get(i)) && Gm(e, t), a = n.createElement("script"), k(a), ip(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Fm(e, t, n, r) {
		var i = (i = Fe.current) ? Sm(i) : null;
		if (!i) throw Error(c(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Im(n.href), t = qt(i).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Im(n.href);
					var a = qt(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(Lm(e))) ? a._p || (o.instance = a, o.state.loading = 5) : (a = bm.get(e), a || (a = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, bm.set(e, a)), zm(i, e, a, o.state))), t && r === null) throw Error(c(528, ""));
					return o;
				}
				if (t && r !== null) throw Error(c(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Bm(n), t = qt(i).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(c(444, e));
		}
	}
	function Im(e) {
		return "href=\"" + mn(e) + "\"";
	}
	function Lm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Rm(e) {
		return S({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function zm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Ht]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Ht] = !0, t.onload = t.onerror = Jt.bind(null, t), ip(t, "link", n), k(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Bm(e) {
		return "[src=\"" + mn(e) + "\"]";
	}
	function Vm(e) {
		return "script[async]" + e;
	}
	function Hm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + mn(n.href) + "\"]");
				if (r) return t.instance = r, k(r), r;
				var i = S({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), k(r), ip(r, "style", i), Um(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = Im(n.href);
				var a = e.querySelector(Lm(i));
				if (a) return t.state.loading |= 4, t.instance = a, k(a), a;
				r = Rm(n), (i = bm.get(i)) && Wm(r, i), a = (e.ownerDocument || e).createElement("link"), k(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), ip(a, "link", r), t.state.loading |= 4, Um(a, n.precedence, e), t.instance = a;
			case "script": return a = Bm(n.src), (i = e.querySelector(Vm(a))) ? (t.instance = i, k(i), i) : (r = n, (i = bm.get(a)) && (r = S({}, n), Gm(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), k(i), ip(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(c(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Um(r, n.precedence, e));
		return t.instance;
	}
	function Um(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Wm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Gm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Km = null;
	function qm(e, t, n) {
		if (Km === null) {
			var r = /* @__PURE__ */ new Map(), i = Km = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Km, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Vt] || a[Pt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Jm(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Ym(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Xm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Zm(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Qm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function $m(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Qm(t), e.suspenseyImages.push(t)), e = ah.bind(e), t.decode().then(e, e));
	}
	function eh(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Im(r.href), a = t.querySelector(Lm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = ih.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, k(a);
					return;
				}
				a = t.ownerDocument || t, r = Rm(r), (i = bm.get(i)) && Wm(r, i), a = a.createElement("link"), k(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), ip(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = ih.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var th = 0;
	function nh(e, t) {
		return e.stylesheets && e.count === 0 && sh(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && sh(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && th === 0 && (th = 62500 * cp());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && sh(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > th ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function rh(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) sh(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function ih() {
		this.count--, rh(this);
	}
	function ah() {
		this.imgCount--, rh(this);
	}
	var oh = null;
	function sh(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, oh = /* @__PURE__ */ new Map(), t.forEach(ch, e), oh = null, ih.call(e));
	}
	function ch(e, t) {
		if (!(t.state.loading & 4)) {
			var n = oh.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), oh.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = ih.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var lh = {
		$$typeof: fe,
		Provider: null,
		Consumer: null,
		_currentValue: ke,
		_currentValue2: ke,
		_threadCount: 0
	};
	function uh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ct(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ct(0), this.hiddenUpdates = Ct(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function dh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new uh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ui(3, null, null, t), e.current = a, a.stateNode = e, t = Ba(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Co(a), e;
	}
	function fh(e) {
		return e ? (e = Vi, e) : Vi;
	}
	function ph(e, t, n, r, i, a) {
		i = fh(i), r.context === null ? r.context = i : r.pendingContext = i, r = To(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Eo(e, r, t), n !== null && (Id(n, e, t), Do(n, e, t));
	}
	function mh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function hh(e, t) {
		mh(e, t), (e = e.alternate) && mh(e, t);
	}
	function gh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ri(e, 67108864);
			t !== null && Id(t, e, 67108864), hh(e, 67108864);
		}
	}
	function _h(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Nd();
			t = kt(t);
			var n = Ri(e, t);
			n !== null && Id(n, e, t), hh(e, t);
		}
	}
	var vh = !0;
	function yh(e, t, n, r) {
		var i = w.T;
		w.T = null;
		var a = T.p;
		try {
			T.p = 2, xh(e, t, n, r);
		} finally {
			T.p = a, w.T = i;
		}
	}
	function bh(e, t, n, r) {
		var i = w.T;
		w.T = null;
		var a = T.p;
		try {
			T.p = 8, xh(e, t, n, r);
		} finally {
			T.p = a, w.T = i;
		}
	}
	function xh(e, t, n, r) {
		if (vh) {
			var i = Sh(r);
			if (i === null) Jf(e, t, r, Ch, n), Ph(e, r);
			else if (Ih(i, e, t, n, r)) r.stopPropagation();
			else if (Ph(e, r), t & 4 && -1 < Nh.indexOf(e)) {
				for (; i !== null;) {
					var a = Gt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = _t(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - O(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Of(a), !(W & 6) && (yd = $e() + 500, kf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ri(a, 2), s !== null && Id(s, a, 2), Vd(), hh(a, 2);
					}
					if (a = Sh(r), a === null && Jf(e, t, r, Ch, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Jf(e, t, r, null, n);
		}
	}
	function Sh(e) {
		return e = jn(e), wh(e);
	}
	var Ch = null;
	function wh(e) {
		if (Ch = null, e = Wt(e), e !== null) {
			var t = u(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = d(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = f(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Ch = e, null;
	}
	function Th(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (et()) {
				case tt: return 2;
				case nt: return 8;
				case rt:
				case it: return 32;
				case at: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Eh = !1, Dh = null, Oh = null, kh = null, Ah = /* @__PURE__ */ new Map(), jh = /* @__PURE__ */ new Map(), Mh = [], Nh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Ph(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Dh = null;
				break;
			case "dragenter":
			case "dragleave":
				Oh = null;
				break;
			case "mouseover":
			case "mouseout":
				kh = null;
				break;
			case "pointerover":
			case "pointerout":
				Ah.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": jh.delete(t.pointerId);
		}
	}
	function Fh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Gt(t), t !== null && gh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ih(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Dh = Fh(Dh, e, t, n, r, i), !0;
			case "dragenter": return Oh = Fh(Oh, e, t, n, r, i), !0;
			case "mouseover": return kh = Fh(kh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Ah.set(a, Fh(Ah.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, jh.set(a, Fh(jh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Lh(e) {
		var t = Wt(e.target);
		if (t !== null) {
			var n = u(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, Mt(e.priority, function() {
							_h(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = f(n), t !== null) {
						e.blockedOn = t, Mt(e.priority, function() {
							_h(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Rh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = Sh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				An = r, n.target.dispatchEvent(r), An = null;
			} else return t = Gt(n), t !== null && gh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function zh(e, t, n) {
		Rh(e) && n.delete(t);
	}
	function Bh() {
		Eh = !1, Dh !== null && Rh(Dh) && (Dh = null), Oh !== null && Rh(Oh) && (Oh = null), kh !== null && Rh(kh) && (kh = null), Ah.forEach(zh), jh.forEach(zh);
	}
	function Vh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Eh || (Eh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Bh)));
	}
	var Hh = null;
	function Uh(e) {
		Hh !== e && (Hh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Hh === e && (Hh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (wh(r || n) === null) continue;
					break;
				}
				var a = Gt(n);
				a !== null && (e.splice(t, 3), t -= 3, oc(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Wh(e) {
		function t(t) {
			return Vh(t, e);
		}
		Dh !== null && Vh(Dh, e), Oh !== null && Vh(Oh, e), kh !== null && Vh(kh, e), Ah.forEach(t), jh.forEach(t);
		for (var n = 0; n < Mh.length; n++) {
			var r = Mh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Mh.length && (n = Mh[0], n.blockedOn === null);) Lh(n), n.blockedOn === null && Mh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Ft] || null;
			if (typeof a == "function") o || Uh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Ft] || null) s = o.formAction;
					else if (wh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Uh(n);
			}
		}
	}
	function Gh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Kh(e) {
		this._internalRoot = e;
	}
	qh.prototype.render = Kh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(c(409));
		ph(t.current, Nd(), e, t, null, null);
	}, qh.prototype.unmount = Kh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			ph(e.current, 2, null, e, null, null), Vd(), t[It] = null;
		}
	};
	function qh(e) {
		this._internalRoot = e;
	}
	qh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = jt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Mh.length && t !== 0 && t < Mh[n].priority; n++);
			Mh.splice(n, 0, e), n === 0 && Lh(e);
		}
	};
	var Jh = o.version;
	if (Jh !== "19.3.1") throw Error(c(527, Jh, "19.3.1"));
	T.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
		return e = m(t), e = e === null ? null : h(e), e = e === null ? null : e.stateNode, e;
	};
	var Yh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: w,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Xh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Xh.isDisabled && Xh.supportsFiber) try {
			ct = Xh.inject(Yh), lt = Xh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!l(e)) throw Error(c(299));
		var n = !1, r = "", i = kc, a = Ac, o = jc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = dh(e, 1, !1, null, null, n, r, null, i, a, o, Gh), e[It] = t.current, Kf(e), new Kh(t);
	};
})), Te = /* @__PURE__ */ t(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = we();
}));
// node_modules/@solana/promises/dist/index.browser.mjs
function Ee(e) {
	return e !== null && (typeof e == "object" || typeof e == "function");
}
function De(e) {
	let t = /* @__PURE__ */ new Set(), n = {
		deferreds: t,
		settled: !1
	};
	return Promise.resolve(e).then((e) => {
		for (let { resolve: n } of t) n(e);
		t.clear(), n.settled = !0;
	}, (e) => {
		for (let { reject: n } of t) n(e);
		t.clear(), n.settled = !0;
	}), n;
}
var Oe = /* @__PURE__ */ new WeakMap();
async function w(e) {
	let t;
	return await new Promise((n, r) => {
		t = {
			reject: r,
			resolve: n
		};
		for (let i of e) {
			if (!Ee(i)) {
				Promise.resolve(i).then(n, r);
				continue;
			}
			let e = Oe.get(i);
			e === void 0 ? (e = De(i), e.deferreds.add(t), Oe.set(i, e)) : e.settled ? Promise.resolve(i).then(n, r) : e.deferreds.add(t);
		}
	}).finally(() => {
		for (let n of e) Ee(n) && Oe.get(n).deferreds.delete(t);
	});
}
function T(e, t) {
	return t ? w([new Promise((e, n) => {
		t.aborted ? n(t.reason) : t.addEventListener("abort", function() {
			n(this.reason);
		});
	}), e]) : e;
}
// node_modules/@solana/rpc-spec-types/dist/index.browser.mjs
var ke = /* @__PURE__ */ new Set([
	"then",
	"toJSON",
	/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom"),
	Symbol.asyncIterator,
	Symbol.iterator,
	Symbol.toPrimitive,
	Symbol.toStringTag,
	Symbol.asyncDispose,
	Symbol.dispose
].filter((e) => e != null)), Ae = /* @__PURE__ */ new Set([
	"__defineGetter__",
	"__defineSetter__",
	"__lookupGetter__",
	"__lookupSetter__",
	"__proto__",
	"constructor",
	"hasOwnProperty",
	"isPrototypeOf",
	"propertyIsEnumerable",
	"toLocaleString",
	"toString",
	"valueOf"
]);
function je(e, t) {
	if (!ke.has(e)) return Reflect.get(Object.prototype, e, t);
}
function Me(e) {
	return ke.has(e) || Ae.has(e);
}
var E = /^(-?)(\d+)(?:[eE]\+?(\d+))?$/, D = 1e3;
function Ne(e) {
	return JSON.parse(Pe(e), (e, t) => Re(t) ? Le(t) : t);
}
function Pe(e) {
	let t = [], n = !1;
	for (let r = 0; r < e.length; r++) {
		let i = !1;
		if (e[r] === "\\" && (t.push(e[r++]), i = !i), e[r] === "\"") t.push(e[r]), i || (n = !n);
		else {
			if (!n) {
				let n = Fe(e, r);
				if (n?.length) {
					r += n.length - 1, n.match(/\.|[eE]-/) ? t.push(n) : t.push(Ie(n));
					continue;
				}
			}
			t.push(e[r]);
		}
	}
	return t.join("");
}
function Fe(e, t) {
	let n = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/;
	if (!e[t]?.match(/[-\d]/)) return null;
	let r = e.slice(t).match(n);
	return r ? r[0] : null;
}
function Ie(e) {
	return `{"$n":"${e}"}`;
}
function Le({ $n: e }) {
	let t = e.match(E);
	if (t) {
		let [, n, r, i] = t;
		if (r.length + (i ? Number(i) : 0) <= D) return i ? BigInt(`${n}${r}`) * 10n ** BigInt(i) : BigInt(e);
	}
	throw new C(7, { value: e });
}
function Re(e) {
	return !!e && typeof e == "object" && "$n" in e && typeof e.$n == "string";
}
var ze = 0n;
function Be() {
	let e = ze;
	return ze++, e.toString();
}
function Ve(e) {
	return {
		id: Be(),
		jsonrpc: "2.0",
		method: e.methodName,
		params: e.params
	};
}
function He(e, t) {
	return We(JSON.stringify(e, (e, t) => typeof t == "bigint" ? Ue(t) : t, t));
}
function Ue(e) {
	return { $n: `${e}` };
}
function We(e) {
	return e.replace(/\{\s*"\$n"\s*:\s*"(-?\d+)"\s*\}/g, "$1");
}
// node_modules/@solana/subscribable/dist/index.browser.mjs
var Ge = globalThis.AbortController, Ke = globalThis.EventTarget, qe = Object.freeze({
	data: void 0,
	error: void 0,
	status: "idle"
});
function Je(e) {
	let t = qe, n, r = /* @__PURE__ */ new Set();
	function i(e) {
		(t.status !== e.status || t.data !== e.data || t.error !== e.error) && (t = e, r.forEach((e) => e()));
	}
	let a = async (r, ...a) => {
		if (n?.abort(), r?.aborted) throw i({
			data: t.data,
			error: r.reason,
			status: "error"
		}), r.reason;
		let o = new Ge();
		n = o;
		let s = r ? AbortSignal.any([o.signal, r]) : o.signal, c = t.data;
		i({
			data: c,
			error: t.error,
			status: "running"
		});
		try {
			let t = await T(e(s, ...a), s);
			if (s.aborted) throw s.reason;
			return i({
				data: t,
				error: void 0,
				status: "success"
			}), t;
		} catch (e) {
			throw o.signal.aborted ? o.signal.reason : (i({
				data: c,
				error: e,
				status: "error"
			}), e);
		}
	}, o = (...e) => a(void 0, ...e);
	return {
		dispatch: (...e) => {
			o(...e).catch(() => {});
		},
		dispatchAsync: o,
		getState: () => t,
		reset: () => {
			n?.abort(), n = void 0, i(qe);
		},
		subscribe: (e) => (r.add(e), () => {
			r.delete(e);
		}),
		withSignal: (e) => ({
			dispatch: (...t) => {
				a(e, ...t).catch(() => {});
			},
			dispatchAsync: (...t) => a(e, ...t)
		})
	};
}
var Ye;
function Xe() {
	return Symbol(void 0);
}
var Ze = Symbol();
function Qe({ abortSignal: e, dataChannelName: t, dataPublisher: n, errorChannelName: r }) {
	let i = /* @__PURE__ */ new Map();
	function a(e) {
		for (let [t, n] of i.entries()) n.__hasPolled ? (i.delete(t), n.onError(e)) : n.publishQueue.push({
			__type: 1,
			err: e
		});
	}
	let o = new Ge();
	e.addEventListener("abort", () => {
		o.abort(), a(Ye ||= Xe());
	});
	let s = { signal: o.signal }, c = Ze;
	return n.on(r, (e) => {
		c === Ze && (c = e, o.abort(), a(e));
	}, s), n.on(t, (e) => {
		i.forEach((t, n) => {
			if (t.__hasPolled) {
				let { onData: r } = t;
				i.set(n, {
					__hasPolled: !1,
					publishQueue: []
				}), r(e);
			} else t.publishQueue.push({
				__type: 0,
				data: e
			});
		});
	}, s), { async *[Symbol.asyncIterator]() {
		if (e.aborted) return;
		if (c !== Ze) throw c;
		let t = Symbol();
		i.set(t, {
			__hasPolled: !1,
			publishQueue: []
		});
		try {
			for (;;) {
				let e = i.get(t);
				if (!e) throw new C(ie);
				if (e.__hasPolled) throw new C(y);
				let n = e.publishQueue;
				try {
					if (n.length) {
						e.publishQueue = [];
						for (let e of n) if (e.__type === 0) yield e.data;
						else throw e.err;
					} else yield await new Promise((e, n) => {
						i.set(t, {
							__hasPolled: !0,
							onData: e,
							onError: n
						});
					});
				} catch (e) {
					if (e === (Ye ||= Xe())) return;
					throw e;
				}
			}
		} finally {
			i.delete(t);
		}
	} };
}
function $e(e) {
	return { on(t, n, r) {
		function i(e) {
			e instanceof CustomEvent ? n(e.detail) : n();
		}
		return e.addEventListener(t, i, r), () => {
			e.removeEventListener(t, i);
		};
	} };
}
function et(e, t, n) {
	let r, i = new Ke(), a = $e(i);
	return {
		...a,
		on(o, s, c) {
			r ||= {
				dispose: e.on(t, (e) => {
					let t = n(e);
					if (!t) return;
					let [r, a] = t;
					i.dispatchEvent(new CustomEvent(r, { detail: a }));
				}),
				numSubscribers: 0
			}, r.numSubscribers++;
			let l = a.on(o, s, c), u = !0;
			function d() {
				u && (u = !1, c?.signal.removeEventListener("abort", d), r.numSubscribers--, r.numSubscribers === 0 && (r.dispose(), r = void 0), l());
			}
			return c?.signal.addEventListener("abort", d), d;
		}
	};
}
var tt = Object.freeze({
	data: void 0,
	error: void 0,
	status: "idle"
});
function nt({ createDataPublisher: e, dataChannelName: t, errorChannelName: n }) {
	let r = tt, i, a = /* @__PURE__ */ new Set();
	function o() {
		a.forEach((e) => e());
	}
	function s(e) {
		(r.status !== e.status || r.data !== e.data || r.error !== e.error) && (r = e, o());
	}
	function c(a) {
		if (i?.abort(), a?.aborted) {
			s({
				data: r.data,
				error: a.reason,
				status: "error"
			});
			return;
		}
		s({
			data: r.data,
			error: r.error,
			status: "loading"
		});
		let o = new Ge();
		i = o;
		let c = a ? AbortSignal.any([o.signal, a]) : o.signal;
		a && a.addEventListener("abort", () => {
			o.signal.aborted || (s({
				data: r.data,
				error: a.reason,
				status: "error"
			}), o.abort(a.reason));
		}, { signal: o.signal }), e(c).then((e) => {
			c.aborted || (e.on(t, (e) => {
				s({
					data: e,
					error: void 0,
					status: "loaded"
				});
			}, { signal: c }), e.on(n, (e) => {
				r.status !== "error" && (s({
					data: r.data,
					error: e,
					status: "error"
				}), o.abort(e));
			}, { signal: c }));
		}, (e) => {
			c.aborted || (s({
				data: r.data,
				error: e,
				status: "error"
			}), o.abort(e));
		});
	}
	function l() {
		i?.abort(), i = void 0, s(tt);
	}
	return {
		connect() {
			c(void 0);
		},
		getState() {
			return r;
		},
		reset: l,
		subscribe(e) {
			return a.add(e), () => {
				a.delete(e);
			};
		},
		withSignal(e) {
			return { connect() {
				c(e);
			} };
		}
	};
}
// node_modules/@solana/rpc-spec/dist/index.browser.mjs
function rt(e) {
	return it(e);
}
function it(e) {
	return new Proxy(e.api, {
		defineProperty() {
			return !1;
		},
		deleteProperty() {
			return !1;
		},
		get(t, n, r) {
			return Me(n) ? je(n, r) : function(...i) {
				let a = n.toString(), o = Reflect.get(t, a, r);
				if (!o) throw new C(ee, {
					method: a,
					params: i
				});
				return at(e, o(...i));
			};
		}
	});
}
function at({ transport: e }, t) {
	return {
		reactiveStore() {
			return Je((n) => t.execute({
				signal: n,
				transport: e
			}));
		},
		async send(n) {
			return await t.execute({
				signal: n?.abortSignal,
				transport: e
			});
		}
	};
}
function ot(e) {
	return new Proxy({}, {
		defineProperty() {
			return !1;
		},
		deleteProperty() {
			return !1;
		},
		get(...t) {
			let [n, r] = t;
			if (Me(r)) return je(r, t[2]);
			let i = r.toString();
			return function(...t) {
				let n = Object.freeze({
					methodName: i,
					params: t
				}), r = e?.requestTransformer ? e?.requestTransformer(n) : n;
				return Object.freeze({ execute: async ({ signal: t, transport: n }) => {
					let i = await n({
						payload: Ve(r),
						signal: t
					});
					return e?.responseTransformer ? e.responseTransformer(i, r) : i;
				} });
			};
		}
	});
}
function st(e) {
	return typeof e != "object" || !e || Array.isArray(e) ? !1 : "jsonrpc" in e && e.jsonrpc === "2.0" && "method" in e && typeof e.method == "string" && "params" in e;
}
// node_modules/@solana/rpc-transformers/dist/index.browser.mjs
function ct({ commitmentPropertyName: e, params: t, optionsObjectPositionInParams: n, overrideCommitment: r }) {
	let i = t[n];
	if (i === void 0 || i && typeof i == "object" && !Array.isArray(i)) {
		if (i && e in i) {
			if (!i[e] || i[e] === "finalized") {
				let r = [...t], { [e]: a, ...o } = i;
				return Object.keys(o).length > 0 ? r[n] = o : n === r.length - 1 ? r.length-- : r[n] = void 0, r;
			}
		} else if (r !== "finalized") {
			let a = [...t];
			return a[n] = {
				...i,
				[e]: r
			}, a;
		}
	}
	return t;
}
function lt({ defaultCommitment: e, optionsObjectPositionByMethod: t }) {
	return (n) => {
		let { params: r, methodName: i } = n;
		if (!Array.isArray(r)) return n;
		let a = t[i];
		return a == null ? n : Object.freeze({
			methodName: i,
			params: ct({
				commitmentPropertyName: i === "sendTransaction" ? "preflightCommitment" : "commitment",
				optionsObjectPositionInParams: a,
				overrideCommitment: e,
				params: r
			})
		});
	};
}
function ut(e) {
	return (t, { keyPath: n }) => (typeof t == "bigint" && e && (t > 2 ** 53 - 1 || t < -(2 ** 53 - 1)) && e(n, t), t);
}
var O = {};
function dt(e) {
	return function t(n, r) {
		if (Array.isArray(n)) return n.map((e, n) => t(e, {
			...r,
			keyPath: [...r.keyPath, n]
		}));
		if (typeof n == "object" && n) {
			let e = {};
			for (let i in n) {
				if (!Object.prototype.hasOwnProperty.call(n, i)) continue;
				let a = {
					...r,
					keyPath: [...r.keyPath, i]
				};
				e[i] = t(n[i], a);
			}
			return e;
		}
		return e.reduce((e, t) => t(e, r), n);
	};
}
function ft(e, t) {
	return (n) => {
		let r = dt(e);
		return Object.freeze({
			...n,
			params: r(n.params, t)
		});
	};
}
function pt(e, t) {
	return (n) => dt(e)(n, t);
}
function mt(e) {
	return (t) => ft([ut((...n) => e(t, ...n))], { keyPath: [] })(t);
}
var ht = {
	accountNotifications: 1,
	blockNotifications: 1,
	getAccountInfo: 1,
	getBalance: 1,
	getBlock: 1,
	getBlockHeight: 0,
	getBlockProduction: 0,
	getBlocks: 2,
	getBlocksWithLimit: 2,
	getEpochInfo: 0,
	getFeeForMessage: 1,
	getInflationGovernor: 0,
	getInflationReward: 1,
	getLargestAccounts: 0,
	getLatestBlockhash: 0,
	getLeaderSchedule: 1,
	getMinimumBalanceForRentExemption: 1,
	getMultipleAccounts: 1,
	getProgramAccounts: 1,
	getSignaturesForAddress: 1,
	getSlot: 0,
	getSlotLeader: 0,
	getStakeMinimumDelegation: 0,
	getSupply: 0,
	getTokenAccountBalance: 1,
	getTokenAccountsByDelegate: 2,
	getTokenAccountsByOwner: 2,
	getTokenLargestAccounts: 1,
	getTokenSupply: 1,
	getTransaction: 1,
	getTransactionCount: 0,
	getVoteAccounts: 0,
	isBlockhashValid: 1,
	logsNotifications: 1,
	programNotifications: 1,
	requestAirdrop: 2,
	sendTransaction: 1,
	signatureNotifications: 1,
	simulateTransaction: 1
};
function gt(e) {
	let t = e?.onIntegerOverflow;
	return (n) => ue(n, t ? mt(t) : (e) => e, lt({
		defaultCommitment: e?.defaultCommitment,
		optionsObjectPositionByMethod: ht
	}));
}
function _t(e) {
	return function(t, { keyPath: n }) {
		return typeof t == "number" && Number.isInteger(t) || typeof t == "bigint" ? vt(n, e) ? Number(t) : BigInt(t) : t;
	};
}
function vt(e, t) {
	return t.some((t) => {
		if (t.length !== e.length) return !1;
		for (let n = e.length - 1; n >= 0; n--) {
			let r = e[n], i = t[n];
			if (i !== r && (i !== O || typeof r != "number")) return !1;
		}
		return !0;
	});
}
function yt(e) {
	return pt([_t(e)], { keyPath: [] });
}
function bt() {
	return (e) => e.result;
}
var xt = [
	[
		"data",
		"parsed",
		"info",
		"tokenAmount",
		"decimals"
	],
	[
		"data",
		"parsed",
		"info",
		"tokenAmount",
		"uiAmount"
	],
	[
		"data",
		"parsed",
		"info",
		"rentExemptReserve",
		"decimals"
	],
	[
		"data",
		"parsed",
		"info",
		"rentExemptReserve",
		"uiAmount"
	],
	[
		"data",
		"parsed",
		"info",
		"delegatedAmount",
		"decimals"
	],
	[
		"data",
		"parsed",
		"info",
		"delegatedAmount",
		"uiAmount"
	],
	[
		"data",
		"parsed",
		"info",
		"extensions",
		O,
		"state",
		"olderTransferFee",
		"transferFeeBasisPoints"
	],
	[
		"data",
		"parsed",
		"info",
		"extensions",
		O,
		"state",
		"newerTransferFee",
		"transferFeeBasisPoints"
	],
	[
		"data",
		"parsed",
		"info",
		"extensions",
		O,
		"state",
		"preUpdateAverageRate"
	],
	[
		"data",
		"parsed",
		"info",
		"extensions",
		O,
		"state",
		"currentRate"
	]
], St = [
	...xt,
	[
		"data",
		"parsed",
		"info",
		"lastExtendedSlotStartIndex"
	],
	[
		"data",
		"parsed",
		"info",
		"slashPenalty"
	],
	[
		"data",
		"parsed",
		"info",
		"warmupCooldownRate"
	],
	[
		"data",
		"parsed",
		"info",
		"decimals"
	],
	[
		"data",
		"parsed",
		"info",
		"numRequiredSigners"
	],
	[
		"data",
		"parsed",
		"info",
		"numValidSigners"
	],
	[
		"data",
		"parsed",
		"info",
		"stake",
		"delegation",
		"warmupCooldownRate"
	],
	[
		"data",
		"parsed",
		"info",
		"exemptionThreshold"
	],
	[
		"data",
		"parsed",
		"info",
		"burnPercent"
	],
	[
		"data",
		"parsed",
		"info",
		"blockRevenueCommissionBps"
	],
	[
		"data",
		"parsed",
		"info",
		"commission"
	],
	[
		"data",
		"parsed",
		"info",
		"inflationRewardsCommissionBps"
	],
	[
		"data",
		"parsed",
		"info",
		"votes",
		O,
		"confirmationCount"
	],
	[
		"data",
		"parsed",
		"info",
		"votes",
		O,
		"latency"
	]
], Ct = [
	["index"],
	[
		"instructions",
		O,
		"accounts",
		O
	],
	[
		"instructions",
		O,
		"programIdIndex"
	],
	[
		"instructions",
		O,
		"stackHeight"
	]
], wt = [
	["accountIndex"],
	["uiTokenAmount", "decimals"],
	["uiTokenAmount", "uiAmount"]
], Tt = [
	[
		"addressTableLookups",
		O,
		"writableIndexes",
		O
	],
	[
		"addressTableLookups",
		O,
		"readonlyIndexes",
		O
	],
	["header", "numReadonlySignedAccounts"],
	["header", "numReadonlyUnsignedAccounts"],
	["header", "numRequiredSignatures"],
	[
		"instructions",
		O,
		"accounts",
		O
	],
	[
		"instructions",
		O,
		"programIdIndex"
	],
	[
		"instructions",
		O,
		"stackHeight"
	],
	["transactionConfig", "computeUnitLimit"],
	["transactionConfig", "heapSize"],
	["transactionConfig", "loadedAccountsDataSizeLimit"]
];
function Et() {
	return [
		["loadedAccountsDataSize"],
		...St.map((e) => [
			"accounts",
			O,
			...e
		]),
		...Ct.map((e) => [
			"innerInstructions",
			O,
			...e
		])
	];
}
function Dt() {
	return (e, t) => {
		let n = e;
		if ("error" in n) {
			let { error: e } = n;
			if (e && typeof e == "object" && "code" in e && (e.code === -32002 || e.code === -32002n) && "data" in e && e.data) {
				let n = pt([_t(Et())], { keyPath: [] })(e.data, t), r = {
					...e,
					data: n
				};
				throw le(r);
			}
			throw le(n.error);
		}
		return n;
	};
}
function Ot(e) {
	return (t, n) => {
		let r = n.methodName, i = e?.allowedNumericKeyPaths && r ? e.allowedNumericKeyPaths[r] : void 0;
		return ue(t, (e) => Dt()(e, n), (e) => bt()(e, n), (e) => yt(i ?? [])(e, n));
	};
}
function kt(e) {
	return e.endsWith("Subscribe") ? `${e.slice(0, -9)}Notifications` : e.endsWith("Notification") && !e.endsWith("Notifications") ? `${e}s` : e;
}
function At(e) {
	return (t, n) => {
		let r = kt(n.methodName), i = e?.allowedNumericKeyPaths && r ? e.allowedNumericKeyPaths[r] : void 0;
		return ue(t, (e) => yt(i ?? [])(e, n));
	};
}
// node_modules/@solana/rpc-api/dist/index.browser.mjs
function jt(e) {
	return ot({
		requestTransformer: gt(e),
		responseTransformer: Ot({ allowedNumericKeyPaths: Nt() })
	});
}
var Mt;
function Nt() {
	return Mt ||= {
		getAccountInfo: St.map((e) => ["value", ...e]),
		getAgGenesisCert: [
			[
				"block",
				"blockId",
				O
			],
			[
				"signature",
				"bitmap",
				O
			],
			[
				"signature",
				"signature",
				O
			]
		],
		getBlock: [
			...wt.flatMap((e) => [[
				"transactions",
				O,
				"meta",
				"preTokenBalances",
				O,
				...e
			], [
				"transactions",
				O,
				"meta",
				"postTokenBalances",
				O,
				...e
			]]),
			[
				"transactions",
				O,
				"meta",
				"rewards",
				O,
				"commission"
			],
			...Ct.map((e) => [
				"transactions",
				O,
				"meta",
				"innerInstructions",
				O,
				...e
			]),
			...Tt.map((e) => [
				"transactions",
				O,
				"transaction",
				"message",
				...e
			]),
			[
				"transactions",
				O,
				"version"
			],
			[
				"rewards",
				O,
				"commission"
			]
		],
		getClusterNodes: [[O, "featureSet"], [O, "shredVersion"]],
		getInflationGovernor: [
			["initial"],
			["foundation"],
			["foundationTerm"],
			["taper"],
			["terminal"]
		],
		getInflationRate: [
			["foundation"],
			["total"],
			["validator"]
		],
		getInflationReward: [[O, "commission"]],
		getMultipleAccounts: St.map((e) => [
			"value",
			O,
			...e
		]),
		getProgramAccounts: St.flatMap((e) => [[
			"value",
			O,
			"account",
			...e
		], [
			O,
			"account",
			...e
		]]),
		getRecentPerformanceSamples: [[O, "samplePeriodSecs"]],
		getSignaturesForAddress: [[O, "transactionIndex"]],
		getTokenAccountBalance: [["value", "decimals"], ["value", "uiAmount"]],
		getTokenAccountsByDelegate: xt.map((e) => [
			"value",
			O,
			"account",
			...e
		]),
		getTokenAccountsByOwner: xt.map((e) => [
			"value",
			O,
			"account",
			...e
		]),
		getTokenLargestAccounts: [[
			"value",
			O,
			"decimals"
		], [
			"value",
			O,
			"uiAmount"
		]],
		getTokenSupply: [["value", "decimals"], ["value", "uiAmount"]],
		getTransaction: [
			...wt.flatMap((e) => [[
				"meta",
				"preTokenBalances",
				O,
				...e
			], [
				"meta",
				"postTokenBalances",
				O,
				...e
			]]),
			[
				"meta",
				"rewards",
				O,
				"commission"
			],
			...Ct.map((e) => [
				"meta",
				"innerInstructions",
				O,
				...e
			]),
			...Tt.map((e) => [
				"transaction",
				"message",
				...e
			]),
			["version"]
		],
		getTransactionsForAddress: [
			[
				"data",
				O,
				"transactionIndex"
			],
			...wt.flatMap((e) => [[
				"data",
				O,
				"meta",
				"preTokenBalances",
				O,
				...e
			], [
				"data",
				O,
				"meta",
				"postTokenBalances",
				O,
				...e
			]]),
			[
				"data",
				O,
				"meta",
				"rewards",
				O,
				"commission"
			],
			...Ct.map((e) => [
				"data",
				O,
				"meta",
				"innerInstructions",
				O,
				...e
			]),
			...Tt.map((e) => [
				"data",
				O,
				"transaction",
				"message",
				...e
			]),
			[
				"data",
				O,
				"version"
			]
		],
		getVersion: [["feature-set"]],
		getVoteAccounts: [
			[
				"current",
				O,
				"commission"
			],
			[
				"current",
				O,
				"inflationRewardsCommissionBps"
			],
			[
				"delinquent",
				O,
				"commission"
			],
			[
				"delinquent",
				O,
				"inflationRewardsCommissionBps"
			]
		],
		simulateTransaction: [
			["value", "loadedAccountsDataSize"],
			...St.map((e) => [
				"value",
				"accounts",
				O,
				...e
			]),
			...Ct.map((e) => [
				"value",
				"innerInstructions",
				O,
				...e
			]),
			...wt.flatMap((e) => [[
				"value",
				"preTokenBalances",
				O,
				...e
			], [
				"value",
				"postTokenBalances",
				O,
				...e
			]])
		]
	}, Mt;
}
// node_modules/@solana/rpc-transport-http/dist/index.browser.mjs
function Pt(e) {
	let t = {};
	for (let n in e) t[n.toLowerCase()] = e[n];
	return t;
}
function Ft(e) {
	let { fromJson: t, headers: n, toJson: r, url: i } = e, a = n && Pt(n);
	return async function({ payload: e, signal: n }) {
		let o = {
			body: r ? r(e) : JSON.stringify(e),
			headers: {
				...a,
				accept: "application/json",
				"content-type": "application/json; charset=utf-8"
			},
			method: "POST",
			signal: n
		}, s = await fetch(i, o);
		if (!s.ok) throw new C(S, {
			headers: s.headers,
			message: s.statusText,
			statusCode: s.status
		});
		return t ? t(await s.text(), e) : await s.json();
	};
}
var It = /* @__PURE__ */ "getAccountInfo.getAgGenesisCert.getBalance.getBlock.getBlockCommitment.getBlockHeight.getBlockProduction.getBlocks.getBlocksWithLimit.getBlockTime.getClusterNodes.getEpochInfo.getEpochSchedule.getFeeForMessage.getFirstAvailableBlock.getGenesisHash.getHealth.getHighestSnapshotSlot.getIdentity.getInflationGovernor.getInflationRate.getInflationReward.getLargestAccounts.getLatestBlockhash.getLeaderSchedule.getMaxRetransmitSlot.getMaxShredInsertSlot.getMinimumBalanceForRentExemption.getMultipleAccounts.getProgramAccounts.getRecentPerformanceSamples.getRecentPrioritizationFees.getSignaturesForAddress.getSignatureStatuses.getSlot.getSlotLeader.getSlotLeaders.getStakeMinimumDelegation.getSupply.getTokenAccountBalance.getTokenAccountsByDelegate.getTokenAccountsByOwner.getTokenLargestAccounts.getTokenSupply.getTransaction.getTransactionCount.getTransactionsForAddress.getVersion.getVoteAccounts.index.isBlockhashValid.minimumLedgerSlot.requestAirdrop.sendTransaction.simulateTransaction".split(".");
function Lt(e) {
	return st(e) && It.includes(e.method);
}
function Rt(e) {
	return Ft({
		...e,
		fromJson: (e, t) => Lt(t) ? Ne(e) : JSON.parse(e),
		toJson: (e) => Lt(e) ? He(e) : JSON.stringify(e)
	});
}
// node_modules/@solana/fast-stable-stringify/dist/index.browser.mjs
var zt = Object.prototype.toString, Bt = Object.keys || function(e) {
	let t = [];
	for (let n in e) t.push(n);
	return t;
};
function Vt(e, t) {
	let n, r, i, a, o, s, c;
	if (e === !0) return "true";
	if (e === !1) return "false";
	switch (typeof e) {
		case "object":
			if (e === null) return null;
			if ("toJSON" in e && typeof e.toJSON == "function") return Vt(e.toJSON(), t);
			if (c = zt.call(e), c === "[object Array]") {
				for (i = "[", r = e.length - 1, n = 0; n < r; n++) i += Vt(e[n], !0) + ",";
				return r > -1 && (i += Vt(e[n], !0)), i + "]";
			}
			if (c === "[object Object]") {
				for (a = Bt(e).sort(), r = a.length, i = "", n = 0; n < r;) o = a[n], s = Vt(e[o], !1), s !== void 0 && (i && (i += ","), i += JSON.stringify(o) + ":" + s), n++;
				return "{" + i + "}";
			}
			return JSON.stringify(e);
		case "function":
		case "undefined": return t ? null : void 0;
		case "bigint": return `${e.toString()}n`;
		case "string": return JSON.stringify(e);
		default: return isFinite(e) ? e : null;
	}
}
function Ht(e) {
	let t = Vt(e, !1);
	if (t !== void 0) return "" + t;
}
// node_modules/@solana/rpc/dist/index.browser.mjs
function Ut(e, t, n) {
	let r = "";
	if (typeof t[0] == "number") {
		let e = t[0] + 1, n = e % 10, i = e % 100;
		r = n == 1 && i != 11 ? e + "st" : n == 2 && i != 12 ? e + "nd" : n == 3 && i != 13 ? e + "rd" : e + "th";
	} else r = `\`${t[0].toString()}\``;
	let i = t.length > 1 ? t.slice(1).map((e) => typeof e == "number" ? `[${e}]` : e).join(".") : void 0, a = new C(te, {
		argumentLabel: r,
		keyPath: t,
		methodName: e,
		optionalPathLabel: i ? ` at path \`${i}\`` : "",
		value: n,
		...i === void 0 ? void 0 : { path: i }
	});
	return se(a, Ut), a;
}
var Wt = {
	defaultCommitment: "confirmed",
	onIntegerOverflow(e, t, n) {
		throw Ut(e.methodName, t, n);
	}
}, Gt = globalThis.AbortController, Kt;
function qt() {
	return {};
}
function k(e, t) {
	let n;
	return async function(r) {
		let { payload: i, signal: a } = r, o = t(i);
		if (o === void 0) return await e(r);
		if (n ||= (queueMicrotask(() => {
			n = void 0;
		}), {}), n[o] == null) {
			let t = new Gt(), i = (async () => {
				try {
					return await e({
						...r,
						signal: t.signal
					});
				} catch (e) {
					if (e === (Kt ||= qt())) return;
					throw e;
				}
			})();
			n[o] = {
				abortController: t,
				numConsumers: 0,
				responsePromise: i
			};
		}
		let s = n[o];
		if (s.numConsumers++, a) {
			let e = s.responsePromise;
			return await new Promise((t, n) => {
				let r = () => {
					a.removeEventListener("abort", r), --s.numConsumers, queueMicrotask(() => {
						s.numConsumers === 0 && s.abortController.abort(Kt ||= qt());
					}), n(a.reason);
				};
				a.addEventListener("abort", r), e.then(t).catch(n).finally(() => {
					a.removeEventListener("abort", r);
				});
			});
		}
		return await s.responsePromise;
	};
}
function Jt(e) {
	return st(e) ? Ht([e.method, e.params]) : void 0;
}
function Yt(e) {
	let t = {};
	for (let n in e) t[n.toLowerCase()] = e[n];
	return t;
}
function Xt(e) {
	return ue(Rt({
		...e,
		headers: {
			...e.headers ? Yt(e.headers) : void 0,
			"solana-client": "js/8.6.0"
		}
	}), (e) => k(e, Jt));
}
function Zt(e, t) {
	return Qt(Xt({
		url: e,
		...t
	}));
}
function Qt(e) {
	return rt({
		api: jt(Wt),
		transport: e
	});
}
// node_modules/@solana/rpc-subscriptions-spec/dist/index.browser.mjs
function $t(e) {
	return new Proxy(e.api, {
		defineProperty() {
			return !1;
		},
		deleteProperty() {
			return !1;
		},
		get(t, n, r) {
			return Me(n) ? je(n, r) : function(...i) {
				let a = n.toString(), o = Reflect.get(t, a, r);
				if (!o) throw new C(ce, { notificationName: a });
				let s = o(...i);
				return en(e.transport, s);
			};
		}
	});
}
function en(e, t) {
	return {
		reactiveStore() {
			return nt({
				createDataPublisher(n) {
					return e({
						signal: n,
						...t
					});
				},
				dataChannelName: "notification",
				errorChannelName: "error"
			});
		},
		async subscribe({ abortSignal: n }) {
			return Qe({
				abortSignal: n,
				dataChannelName: "notification",
				dataPublisher: await e({
					signal: n,
					...t
				}),
				errorChannelName: "error"
			});
		}
	};
}
function tn(e) {
	return new Proxy({}, {
		defineProperty() {
			return !1;
		},
		deleteProperty() {
			return !1;
		},
		get(...t) {
			let [n, r] = t;
			if (Me(r)) return je(r, t[2]);
			let i = r.toString();
			return function(...t) {
				let n = {
					methodName: i,
					params: t
				}, r = e.requestTransformer ? e.requestTransformer(n) : n;
				return {
					execute(t) {
						return e.planExecutor({
							...t,
							request: r
						});
					},
					request: r
				};
			};
		}
	});
}
function nn(e, t) {
	return Object.freeze({
		...e,
		on(n, r, i) {
			return n === "message" ? e.on("message", (e) => r(t(e)), i) : e.on(n, r, i);
		}
	});
}
function A(e, t) {
	return Object.freeze({
		...e,
		send: (n) => e.send(t(n))
	});
}
var rn = globalThis.AbortController;
function an(e) {
	return e.endsWith("Notification") && !e.endsWith("Notifications") ? `${e}s` : e;
}
var on = /* @__PURE__ */ new WeakMap();
function sn(e, t) {
	return un(-1, e, t);
}
function cn(e, t) {
	un(1, e, t);
}
function ln(e) {
	let t = on.get(e);
	return t || on.set(e, t = {}), t;
}
function un(e, t, n) {
	if (n === void 0) return;
	let r = ln(t);
	!r[n] && e > 0 && (r[n] = 0);
	let i = e + r[n];
	return i <= 0 ? delete r[n] : r[n] = i, i;
}
var dn = /* @__PURE__ */ new WeakMap();
function fn(e, t, n) {
	let r = dn.get(e);
	r || dn.set(e, r = /* @__PURE__ */ new WeakMap());
	let i = n ?? e, a = r.get(i);
	return a || r.set(i, a = et(e, "message", (e) => {
		let r = e;
		if (!("method" in r)) return;
		let i = n ? n(r.params.result, {
			methodName: an(r.method),
			params: t.params
		}) : r.params.result;
		return [`notification:${r.params.subscription}`, i];
	})), a;
}
async function pn({ channel: e, responseTransformer: t, signal: n, subscribeRequest: r, unsubscribeMethodName: i }) {
	let a;
	e.on("error", () => {
		a = void 0, on.delete(e);
	}, { signal: n });
	let o = new Promise((t, r) => {
		function o() {
			if (sn(e, a) === 0) {
				let t = Ve({
					methodName: i,
					params: [a]
				});
				a = void 0, e.send(t).catch(() => {});
			}
			r(this.reason);
		}
		n.aborted ? o.call(n) : n.addEventListener("abort", o);
	}), s = Ve(r);
	if (await e.send(s), a = await w([o, new Promise((t, r) => {
		let i = new rn();
		n.addEventListener("abort", i.abort.bind(i));
		let a = { signal: i.signal };
		e.on("error", (e) => {
			i.abort(), r(e);
		}, a), e.on("message", (e) => {
			e && typeof e == "object" && "id" in e && e.id === s.id && (i.abort(), "error" in e ? r(le(e.error)) : t(e.result));
		}, a);
	})]), a == null) throw new C(x);
	cn(e, a);
	let c = fn(e, r, t), l = `notification:${a}`;
	return { on(t, n, r) {
		switch (t) {
			case "notification": return c.on(l, n, r);
			case "error": return e.on("error", n, r);
			default: throw new C(b, {
				channelName: t,
				supportedChannelNames: ["notification", "error"]
			});
		}
	} };
}
// node_modules/@solana/rpc-subscriptions-api/dist/index.browser.mjs
function mn(e) {
	let t = gt(e), n = At({ allowedNumericKeyPaths: _n() });
	return tn({
		planExecutor({ request: e, ...t }) {
			return pn({
				...t,
				responseTransformer: n,
				subscribeRequest: {
					...e,
					methodName: e.methodName.replace(/Notifications$/, "Subscribe")
				},
				unsubscribeMethodName: e.methodName.replace(/Notifications$/, "Unsubscribe")
			});
		},
		requestTransformer: t
	});
}
function hn(e) {
	return mn(e);
}
var gn;
function _n() {
	return gn ||= {
		accountNotifications: St.map((e) => ["value", ...e]),
		blockNotifications: [
			...wt.flatMap((e) => [[
				"value",
				"block",
				"transactions",
				O,
				"meta",
				"preTokenBalances",
				O,
				...e
			], [
				"value",
				"block",
				"transactions",
				O,
				"meta",
				"postTokenBalances",
				O,
				...e
			]]),
			[
				"value",
				"block",
				"transactions",
				O,
				"meta",
				"rewards",
				O,
				"commission"
			],
			...Ct.map((e) => [
				"value",
				"block",
				"transactions",
				O,
				"meta",
				"innerInstructions",
				O,
				...e
			]),
			...Tt.map((e) => [
				"value",
				"block",
				"transactions",
				O,
				"transaction",
				"message",
				...e
			]),
			[
				"value",
				"block",
				"transactions",
				O,
				"version"
			],
			[
				"value",
				"block",
				"rewards",
				O,
				"commission"
			]
		],
		programNotifications: St.flatMap((e) => [[
			"value",
			O,
			"account",
			...e
		], [
			O,
			"account",
			...e
		]])
	}, gn;
}
// node_modules/@solana/rpc-subscriptions-channel-websocket/dist/index.browser.mjs
var vn = globalThis.EventTarget, yn = globalThis.WebSocket, bn = 1e3;
function xn({ sendBufferHighWatermark: e, signal: t, url: n }) {
	if (t.aborted) return Promise.reject(t.reason);
	let r, i = !1, a = /* @__PURE__ */ new Set();
	function o() {
		a.forEach((e) => {
			e();
		}), a.clear();
	}
	function s() {
		o(), i || h(t.reason), m.readyState !== yn.CLOSED && m.readyState !== yn.CLOSING && m.close(bn);
	}
	function c(e) {
		o(), r?.onCancel(), t.removeEventListener("abort", s), m.removeEventListener("close", c), m.removeEventListener("error", l), m.removeEventListener("message", u), m.removeEventListener("open", p), !t.aborted && !(e.wasClean && e.code === bn) && d.dispatchEvent(new CustomEvent("error", { detail: new C(re, { cause: e }) }));
	}
	function l(e) {
		if (!t.aborted && !i) {
			let t = new C(ae, { errorEvent: e });
			h(t), d.dispatchEvent(new CustomEvent("error", { detail: t }));
		}
	}
	function u(e) {
		t.aborted || d.dispatchEvent(new CustomEvent("message", { detail: e.data }));
	}
	let d = new vn(), f = $e(d);
	function p() {
		i = !0, g({
			...f,
			async send(t) {
				if (m.readyState !== yn.OPEN) throw new C(re);
				if (!r && m.bufferedAmount > e) {
					let t, n = new Promise((n, i) => {
						let a = setInterval(() => {
							m.readyState === yn.OPEN && m.bufferedAmount > e || (clearInterval(a), r = void 0, n());
						}, 16);
						t = () => {
							r = void 0, clearInterval(a), i(new C(ne));
						};
					});
					r = {
						onCancel: t,
						promise: n
					};
				}
				r && (ArrayBuffer.isView(t) && !(t instanceof DataView) && (t = new t.constructor(t)), await r.promise), m.send(t);
			}
		});
	}
	let m = new yn(n);
	t.addEventListener("abort", s), m.addEventListener("close", c), m.addEventListener("error", l), m.addEventListener("message", u), m.addEventListener("open", p);
	let h, g;
	return new Promise((e, t) => {
		h = t, g = e;
	});
}
// node_modules/@solana/rpc-subscriptions/dist/index.browser.mjs
function Sn(e, t, n) {
	let r = "";
	if (typeof t[0] == "number") {
		let e = t[0] + 1, n = e % 10, i = e % 100;
		r = n == 1 && i != 11 ? e + "st" : n == 2 && i != 12 ? e + "nd" : n == 3 && i != 13 ? e + "rd" : e + "th";
	} else r = `\`${t[0].toString()}\``;
	let i = t.length > 1 ? t.slice(1).map((e) => typeof e == "number" ? `[${e}]` : e).join(".") : void 0, a = new C(te, {
		argumentLabel: r,
		keyPath: t,
		methodName: e,
		optionalPathLabel: i ? ` at path \`${i}\`` : "",
		value: n,
		...i === void 0 ? void 0 : { path: i }
	});
	return se(a, Sn), a;
}
var Cn = {
	defaultCommitment: "confirmed",
	onIntegerOverflow(e, t, n) {
		throw Sn(e.methodName, t, n);
	}
}, wn = globalThis.AbortController, Tn = {
	jsonrpc: "2.0",
	method: "ping"
};
function En({ abortSignal: e, channel: t, intervalMs: n }) {
	let r;
	function i() {
		t.send(Tn).catch((e) => {
			oe(e, 8190003) && o.abort();
		});
	}
	function a() {
		clearInterval(r), r = setInterval(i, n);
	}
	let o = new wn();
	return o.signal.addEventListener("abort", () => {
		clearInterval(r);
	}), e.addEventListener("abort", () => {
		o.abort();
	}), t.on("error", () => {
		o.abort();
	}, { signal: o.signal }), t.on("message", a, { signal: o.signal }), globalThis.navigator.onLine && a(), globalThis.addEventListener("offline", function() {
		clearInterval(r);
	}, { signal: o.signal }), globalThis.addEventListener("online", function() {
		i(), a();
	}, { signal: o.signal }), {
		...t,
		send(...e) {
			return o.signal.aborted || a(), t.send(...e);
		}
	};
}
function Dn() {
	return {
		entries: [],
		freeChannelIndex: -1
	};
}
function On(e, { maxSubscriptionsPerChannel: t, minChannels: n }) {
	let r = Dn();
	function i() {
		if (r.entries.length < n) {
			r.freeChannelIndex = -1;
			return;
		}
		let e;
		for (let n = 0; n < r.entries.length; n++) {
			let i = (r.freeChannelIndex + n + 2) % r.entries.length, a = r.entries[i];
			a.subscriptionCount < t && (!e || e.subscriptionCount >= a.subscriptionCount) && (e = {
				poolIndex: i,
				subscriptionCount: a.subscriptionCount
			});
		}
		r.freeChannelIndex = e?.poolIndex ?? -1;
	}
	return function({ abortSignal: t }) {
		let n;
		function a() {
			let e = r.entries.findIndex((e) => e === n);
			e !== -1 && (r.entries.splice(e, 1), n.dispose(), i());
		}
		if (r.freeChannelIndex === -1) {
			let t = new wn(), i = e({ abortSignal: t.signal });
			i.then((e) => {
				e.on("error", a, { signal: t.signal });
			}).catch(a), n = {
				channel: i,
				dispose() {
					t.abort();
				},
				subscriptionCount: 0
			}, r.entries.push(n);
		} else n = r.entries[r.freeChannelIndex];
		return n.subscriptionCount++, t.addEventListener("abort", function() {
			n.subscriptionCount--, n.subscriptionCount === 0 ? a() : r.freeChannelIndex !== -1 && (r.freeChannelIndex--, i());
		}), i(), n.channel;
	};
}
function kn(e) {
	return ue(e, (e) => nn(e, Ne), (e) => A(e, He));
}
function An(e) {
	return jn({
		...e,
		jsonSerializer: kn
	});
}
function jn(e) {
	if (/^wss?:/i.test(e.url) === !1) {
		let t = e.url.match(/^([^:]+):/);
		throw new DOMException(t ? `Failed to construct 'WebSocket': The URL's scheme must be either 'ws' or 'wss'. '${t[1]}:' is not allowed.` : `Failed to construct 'WebSocket': The URL '${e.url}' is invalid.`);
	}
	let { intervalMs: t, ...n } = e;
	return On((({ abortSignal: r }) => xn({
		...n,
		sendBufferHighWatermark: e.sendBufferHighWatermark ?? 131072,
		signal: r
	}).then(e.jsonSerializer).then((e) => En({
		abortSignal: r,
		channel: e,
		intervalMs: t ?? 5e3
	}))), {
		maxSubscriptionsPerChannel: e.maxSubscriptionsPerChannel ?? 100,
		minChannels: e.minChannels ?? 1
	});
}
function Mn(e) {
	let t = /* @__PURE__ */ new Map();
	return function(n) {
		let { request: r, signal: i } = n, a = Ht([r.methodName, r.params]), o = t.get(a);
		if (!o) {
			let r = new wn(), i = e({
				...n,
				signal: r.signal
			});
			i.then((e) => {
				e.on("error", () => {
					t.delete(a), r.abort();
				}, { signal: r.signal });
			}).catch(() => {}), t.set(a, o = {
				abortController: r,
				dataPublisherPromise: i,
				numSubscribers: 0
			});
		}
		return o.numSubscribers++, i.addEventListener("abort", () => {
			o.numSubscribers--, o.numSubscribers === 0 && queueMicrotask(() => {
				o.numSubscribers === 0 && (t.delete(a), o.abortController.abort());
			});
		}, { signal: o.abortController.signal }), o.dataPublisherPromise;
	};
}
function Nn({ createChannel: e }) {
	return ue(Pn(e), (e) => Mn(e));
}
function Pn(e) {
	return (async ({ execute: t, signal: n }) => await t({
		channel: await e({ abortSignal: n }),
		signal: n
	}));
}
function Fn(e, t) {
	return Ln(Nn({ createChannel: An({
		...t,
		url: e
	}) }));
}
function In(e, t) {
	return Fn(e, t);
}
function Ln(e) {
	return $t({
		api: hn(Cn),
		transport: e
	});
}
// node_modules/@privy-io/react-auth/dist/esm/use-export-wallet-Co2yPTLH.mjs
var Rn = Te();
_();
var zn = /* @__PURE__ */ e(n(), 1);
function Bn(e) {
	ve("fundSolanaWallet", e);
	let t = he(), { openModal: n } = ge(), { setModalData: r } = me();
	return { fundWallet: async ({ address: e, options: i }) => {
		let a = i?.amount || t.fundingConfig?.defaultRecommendedAmount || "1", o = i?.asset || t.fundingConfig?.defaultRecommendedCurrency.asset || "native-currency", s = i?.chain || "solana:mainnet";
		r({
			funding: ye({
				address: e,
				appConfig: t,
				methodScreen: "FundingMethodSelectionScreen",
				fundWalletConfig: {
					...i,
					amount: a,
					asset: o,
					chain: s
				},
				externalSolanaFundingScreen: "FundSolWalletWithExternalSolanaWallet"
			}),
			solanaFundingData: {
				amount: a,
				asset: o === "native-currency" ? "SOL" : "USDC",
				chain: s,
				destinationAddress: e,
				sourceWalletData: void 0
			}
		}), n("FundingMethodSelectionScreen");
	} };
}
function Vn() {
	let { user: e, getAccessToken: t } = de(), { walletProxy: n, openModal: r, client: i } = ge(), { setModalData: a } = me(), o = he(), s = h();
	return (0, zn.useMemo)((() => ({ exportWallet: async (c) => {
		if (!e) throw new be("User must be authenticated before exporting their Privy wallet");
		let l = c?.address ? _e(e, c.address) : pe(e);
		if (!l) throw new be("User must have an embedded wallet.");
		if (!d(l)) throw Error(`Export is not supported for ${l.chainType} wallets`);
		let u = fe(l), { entropyId: f, entropyIdVerifier: p } = xe(e, l);
		if (!await t()) throw new be("Must have valid access token.");
		if (!n) throw new be("Wallet not ready for export");
		let m = await s();
		return new Promise(((e, t) => {
			a({
				connectWallet: {
					recoveryMethod: l.recoveryMethod,
					connectingWalletAddress: l.address,
					isUnifiedWallet: u,
					entropyId: f,
					entropyIdVerifier: p,
					onCompleteNavigateTo: "EmbeddedWalletKeyExportScreen",
					onFailure: t,
					shouldForceMFA: m
				},
				keyExport: {
					appId: o.id,
					appClientId: o.appClientId,
					origin: i.apiUrl,
					address: l.address,
					entropyId: f,
					entropyIdVerifier: p,
					hdWalletIndex: l.walletIndex,
					chainType: l.chainType,
					walletId: l.id,
					isUnifiedWallet: u,
					imported: l.imported,
					onSuccess: e,
					onFailure: t,
					showBackButton: c?.showBackButton
				}
			}), r("EmbeddedWalletConnectingScreen");
		}));
	} })), [
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		s
	]);
}
v();
function Hn() {
	let { create: e } = m();
	return { createWallet: async (t) => {
		t && "target" in t && t && (t = void 0);
		let { account: n } = await e({
			chainType: "solana",
			options: t
		});
		return { wallet: n };
	} };
}
function Un() {
	return { signMessage: async function(...e) {
		let t = [];
		for (let n of e) t.push(await n.wallet.signMessage({
			...n,
			options: n.options
		}));
		return e.length === 1 ? t[0] : [...t];
	} };
}
function Wn() {
	return { signTransaction: async function(...e) {
		let t = [];
		for (let n of e) t.push(await n.wallet.signTransaction({
			...n,
			chain: n.chain || "solana:mainnet"
		}));
		return e.length === 1 ? t[0] : [...t];
	} };
}
// src/index.jsx
var Gn = {
	devnet: {
		id: "solana:devnet",
		http: "https://api.devnet.solana.com",
		ws: "wss://api.devnet.solana.com"
	},
	testnet: {
		id: "solana:testnet",
		http: "https://api.testnet.solana.com",
		ws: "wss://api.testnet.solana.com"
	},
	"mainnet-beta": {
		id: "solana:mainnet",
		http: "https://api.mainnet-beta.solana.com",
		ws: "wss://api.mainnet-beta.solana.com"
	}
}, Kn = [
	"email",
	"google",
	"apple",
	"discord",
	"twitter"
], qn = [
	"privy_oauth_code",
	"privy_oauth_state",
	"privy_oauth_provider"
];
function Jn({ bridge: e }) {
	let t = f(), n = l(), r = u(), i = s(), a = o(), { logout: c } = g(), d = p(), { createWallet: m } = Hn(), { signTransaction: h } = Wn(), { signMessage: _ } = Un(), { exportWallet: v } = Vn(), { fundWallet: y } = Bn(), b = (0, zn.useRef)(e);
	return b.current.state = {
		ready: t.ready,
		authenticated: t.authenticated,
		user: t.user,
		walletsReady: d.ready,
		wallets: d.wallets,
		emailState: n.state,
		oauthState: r.state,
		passkeyLoginState: i.state,
		passkeyLinkState: a.state
	}, b.current.api = {
		sendCode: n.sendCode,
		loginWithCode: n.loginWithCode,
		initOAuth: r.initOAuth,
		loginWithPasskey: i.loginWithPasskey,
		linkWithPasskey: a.linkWithPasskey,
		createWallet: m,
		signTransaction: h,
		signMessage: _,
		exportWallet: v,
		fundWallet: y,
		logout: c
	}, (0, zn.useEffect)(() => {
		b.current.emit();
	}), null;
}
function Yn(e) {
	return {
		ready: !!e.ready,
		authenticated: !!e.authenticated,
		linked: (e.user?.linkedAccounts ?? []).map((e) => e.type + (e.chainType ? `:${e.chainType}` : "")),
		walletsReady: !!e.walletsReady,
		wallets: (e.wallets ?? []).length,
		email: e.emailState?.status,
		oauth: e.oauthState?.status,
		passkeyLogin: e.passkeyLoginState?.status,
		passkeyLink: e.passkeyLinkState?.status
	};
}
function Xn(e) {
	let t = Gn[e.cluster] || Gn.devnet, n = (Array.isArray(e.loginMethods) ? e.loginMethods : ["email"]).filter((e) => Kn.includes(e)), r = [...n.length ? n : ["email"], "passkey"], i = {
		state: {},
		api: {},
		listeners: /* @__PURE__ */ new Set(),
		emit() {
			for (let e of [...this.listeners]) e(this.state);
		}
	}, a = (e, t, n, r) => new Promise((a, o) => {
		let s = (t) => {
			if (e(t)) return { ok: t };
			let n = r && r(t);
			return n ? { err: n } : null;
		}, c = s(i.state);
		if (c) return c.ok ? a(c.ok) : o(c.err);
		let l = setTimeout(() => {
			i.listeners.delete(u);
			let e = Error(`${n}: timed out after ${Math.round(t / 1e3)} s`);
			e.name = "PrivyTimeout", e.state = Yn(i.state), o(e);
		}, t), u = (e) => {
			let t = s(e);
			t && (clearTimeout(l), i.listeners.delete(u), t.ok ? a(t.ok) : o(t.err));
		};
		i.listeners.add(u);
	}), o = (e, t) => {
		let n = t instanceof Error ? t : Error(String(t));
		return n.step ||= e, n.state ||= Yn(i.state), n;
	}, s = async (e, t) => {
		try {
			return await t();
		} catch (t) {
			throw o(e, t);
		}
	}, l = (e) => (e?.linkedAccounts ?? []).find((e) => e.type === "wallet" && e.chainType === "solana" && (e.walletClientType === "privy" || e.connectorType === "embedded")), u = (e) => (e?.linkedAccounts ?? []).filter((e) => e.type === "passkey"), d = (e) => {
		let t = e?.linkedAccounts ?? [], n = t.find((e) => e.type === "email");
		if (n) return n.address;
		let r = t.find((e) => /_oauth$/.test(e.type) && (e.email || e.username));
		return r ? r.email || r.username : e?.email?.address ?? "";
	}, f = (e) => {
		if (!e.authenticated) return null;
		let t = l(e.user);
		return {
			userId: e.user?.id,
			email: d(e.user),
			address: t?.address ?? null,
			passkeys: u(e.user).length
		};
	}, p = (e) => i.state.wallets?.find((t) => t.address === e) || null, m = async () => {
		let e = l(i.state.user)?.address;
		if (!e) throw o("sign", Error("No Solana account is signed in"));
		return p(e) || await a(() => !!p(e), 3e4, "Privy wallet connection").catch((e) => {
			throw o("sign", e);
		}), p(e);
	}, h = () => {
		try {
			let e = new URL(window.location.href);
			if (!qn.some((t) => e.searchParams.has(t))) return;
			qn.forEach((t) => e.searchParams.delete(t)), window.history.replaceState(window.history.state, "", e);
		} catch {}
	}, g = null;
	return {
		id: "privy",
		loginMethods: r.filter((e) => e !== "passkey"),
		init() {
			if (g) return g;
			let n = document.createElement("div");
			n.id = "privy-root", document.body.appendChild(n);
			let o = {
				loginMethods: r,
				appearance: {
					theme: "dark",
					accentColor: "#FFEE50",
					walletChainType: "solana-only",
					showWalletLoginFirst: !1
				},
				embeddedWallets: {
					ethereum: { createOnLogin: "off" },
					solana: { createOnLogin: "off" },
					showWalletUIs: !1
				},
				solana: { rpcs: { [t.id]: {
					rpc: Zt(t.http),
					rpcSubscriptions: In(t.ws)
				} } }
			}, s = {
				appId: e.appId,
				config: o
			};
			return e.clientId && (s.clientId = e.clientId), (0, Rn.createRoot)(n).render(zn.createElement(c, s, zn.createElement(Jn, { bridge: i }))), g = a((e) => e.ready, 45e3, "Privy SDK init").then(() => !0), g.catch(() => {
				g = null;
			}), g;
		},
		async restore() {
			let e = await a((e) => e.ready, 45e3, "Privy SDK init");
			return f(e);
		},
		async sendCode(e) {
			i.state.authenticated && (await s("email", () => i.api.logout()), await a((e) => !e.authenticated, 15e3, "Privy logout")), await s("email", () => i.api.sendCode({ email: e }));
		},
		async verifyCode(e) {
			return s("code", async () => {
				i.state.authenticated && (await i.api.logout(), await a((e) => !e.authenticated, 15e3, "Privy logout")), await i.api.loginWithCode({ code: e });
				let t = await a((e) => e.authenticated && !!e.user, 45e3, "Privy login");
				return f(t);
			});
		},
		async loginWithOAuth(e) {
			if (!n.includes(e) || e === "email") throw o("oauth", Error(`Login method ${e} is not enabled`));
			return await s("oauth", () => i.api.initOAuth({ provider: e })), null;
		},
		oauthPending() {
			try {
				let e = new URLSearchParams(window.location.search);
				return qn.every((t) => e.has(t));
			} catch {
				return !1;
			}
		},
		async completeOAuth() {
			return s("oauth", async () => {
				try {
					let e = await a((e) => e.authenticated && !!e.user, 6e4, "Privy OAuth login", (e) => e.oauthState?.status === "error" ? e.oauthState.error || Error("OAuth login failed") : null);
					return f(e);
				} finally {
					h();
				}
			});
		},
		async savePasskey() {
			return s("passkey", async () => {
				let e = u(i.state.user).length;
				return await i.api.linkWithPasskey(), await a((t) => u(t.user).length > e, 3e4, "Privy passkey link"), f(i.state);
			});
		},
		async signInWithPasskey() {
			return s("signin", async () => {
				await i.api.loginWithPasskey();
				let e = await a((e) => e.authenticated && !!e.user, 45e3, "Privy passkey login");
				return f(e);
			});
		},
		async ensureWallet() {
			return s("wallet", async () => {
				let e = l(i.state.user)?.address;
				if (!e) {
					try {
						e = (await i.api.createWallet())?.wallet?.address || null;
					} catch (e) {
						if (!/already has/i.test(String(e?.message))) throw e;
					}
					let t = await a((e) => !!l(e.user), 6e4, "Privy Solana wallet");
					e = l(t.user).address;
				}
				return p(e) || await a(() => !!p(e), 15e3, "Privy wallet connection").catch((e) => console.warn("[privy] wallet connection still pending", e.message)), e;
			});
		},
		session: () => f(i.state),
		async signTransaction(e) {
			let n = await m(), r = await s("sign", () => i.api.signTransaction({
				transaction: e,
				wallet: n,
				chain: t.id,
				options: { uiOptions: { showWalletUIs: !1 } }
			}));
			if (r.signedTransaction.length === 64) throw o("sign", Error("provider returned a bare signature instead of a signed transaction"));
			return r.signedTransaction;
		},
		async signMessage(e) {
			let t = await m();
			return (await s("sign", () => i.api.signMessage({
				message: e,
				wallet: t,
				options: { uiOptions: { showWalletUIs: !1 } }
			}))).signature;
		},
		async exportKey() {
			let e = l(i.state.user)?.address;
			return await s("export", () => i.api.exportWallet(e ? { address: e } : void 0)), { opened: !0 };
		},
		async fundWallet({ address: e, amount: n }) {
			return await s("fund", () => i.api.fundWallet({
				address: e,
				options: {
					chain: t.id,
					amount: String(n)
				}
			})), { opened: !0 };
		},
		async logout() {
			await i.api.logout();
		},
		debug: () => Yn(i.state)
	};
}
export { Xn as createPrivyProvider };
