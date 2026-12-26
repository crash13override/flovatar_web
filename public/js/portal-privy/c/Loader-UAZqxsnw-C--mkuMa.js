import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./dist-Bt2QReYG.js";
import { n as r, t as i } from "./jsx-runtime-DGf0nAQJ.js";
// node_modules/styled-components/node_modules/stylis/src/Enum.js
var a = "-ms-", o = "-moz-", s = "-webkit-", c = "comm", l = "rule", u = "decl", d = "@import", f = "@namespace", p = "@keyframes", m = "@layer", ee = Math.abs, h = String.fromCharCode, g = Object.assign;
function _(e, t) {
	return S(e, 0) ^ 45 ? (((t << 2 ^ S(e, 0)) << 2 ^ S(e, 1)) << 2 ^ S(e, 2)) << 2 ^ S(e, 3) : 0;
}
function v(e) {
	return e.trim();
}
function y(e, t) {
	return (e = t.exec(e)) ? e[0] : e;
}
function b(e, t, n) {
	return e.replace(t, n);
}
function x(e, t, n) {
	return e.indexOf(t, n);
}
function S(e, t) {
	return e.charCodeAt(t) | 0;
}
function C(e, t, n) {
	return e.slice(t, n);
}
function w(e) {
	return e.length;
}
function T(e) {
	return e.length;
}
function E(e, t) {
	return t.push(e), e;
}
function D(e, t) {
	return e.map(t).join("");
}
function O(e, t) {
	return e.filter(function(e) {
		return !y(e, t);
	});
}
// node_modules/styled-components/node_modules/stylis/src/Tokenizer.js
var k = 1, A = 1, te = 0, j = 0, M = 0, N = "";
function ne(e, t, n, r, i, a, o, s) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: k,
		column: A,
		length: o,
		return: "",
		siblings: s
	};
}
function P(e, t) {
	return g(ne("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function F(e) {
	for (; e.root;) e = P(e.root, { children: [e] });
	E(e, e.siblings);
}
function re() {
	return M;
}
function ie() {
	return M = j > 0 ? S(N, --j) : 0, A--, M === 10 && (A = 1, k--), M;
}
function I() {
	return M = j < te ? S(N, j++) : 0, A++, M === 10 && (A = 1, k++), M;
}
function L() {
	return S(N, j);
}
function ae() {
	return j;
}
function oe(e, t) {
	return C(N, e, t);
}
function R(e) {
	switch (e) {
		case 0:
		case 9:
		case 10:
		case 13:
		case 32: return 5;
		case 33:
		case 43:
		case 44:
		case 47:
		case 62:
		case 64:
		case 126:
		case 59:
		case 123:
		case 125: return 4;
		case 58: return 3;
		case 34:
		case 39:
		case 40:
		case 91: return 2;
		case 41:
		case 93: return 1;
	}
	return 0;
}
function se(e) {
	return k = A = 1, te = w(N = e), j = 0, [];
}
function ce(e) {
	return N = "", e;
}
function le(e) {
	return v(oe(j - 1, fe(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function ue(e) {
	for (; (M = L()) && M < 33;) I();
	return R(e) > 2 || R(M) > 3 ? "" : " ";
}
function de(e, t) {
	for (; --t && I() && !(M < 48 || M > 102 || M > 57 && M < 65 || M > 70 && M < 97););
	return oe(e, ae() + (t < 6 && L() == 32 && I() == 32));
}
function fe(e) {
	for (; I();) switch (M) {
		case e: return j;
		case 34:
		case 39:
			e !== 34 && e !== 39 && fe(M);
			break;
		case 40:
			e === 41 && fe(e);
			break;
		case 92: I();
	}
	return j;
}
function pe(e, t) {
	for (; I() && e + M !== 57 && (e + M !== 84 || L() !== 47););
	return "/*" + oe(t, j - 1) + "*" + h(e === 47 ? e : I());
}
function me(e) {
	for (; !R(L());) I();
	return oe(e, j);
}
// node_modules/styled-components/node_modules/stylis/src/Parser.js
function he(e) {
	return ce(ge("", null, null, null, [""], e = se(e), 0, [0], e));
}
function ge(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, g = 1, _ = 1, v = 1, y = 0, T = "", D = i, O = a, k = r, A = T; _;) switch (m = y, y = I()) {
		case 40: if (m != 108 && S(A, d - 1) == 58) {
			x(A += b(le(y), "&", "&\f"), "&\f", ee(l ? s[l - 1] : 0)) != -1 && (v = -1);
			break;
		}
		case 34:
		case 39:
		case 91:
			A += le(y);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			A += ue(m);
			break;
		case 92:
			A += de(ae() - 1, 7);
			continue;
		case 47:
			switch (L()) {
				case 42:
				case 47:
					E(ve(pe(I(), ae()), t, n, c), c), (R(m || 1) == 5 || R(L() || 1) == 5) && w(A) && C(A, -1, void 0) !== " " && (A += " ");
					break;
				default: A += "/";
			}
			break;
		case 123 * g: s[l++] = w(A) * v;
		case 125 * g:
		case 59:
		case 0:
			switch (y) {
				case 0:
				case 125: _ = 0;
				case 59 + u:
					v == -1 && (A = b(A, /\f/g, "")), p > 0 && (w(A) - d || g === 0 && m === 47) && E(p > 32 ? ye(A + ";", r, n, d - 1, c) : ye(b(A, " ", "") + ";", r, n, d - 2, c), c);
					break;
				case 59: A += ";";
				default: if (E(k = _e(A, t, n, l, u, i, s, T, D = [], O = [], d, a), a), y === 123) {
					if (u === 0) ge(A, t, k, k, D, a, d, s, O);
					else {
						switch (f) {
							case 99: if (S(A, 3) === 110) break;
							case 108: if (S(A, 2) === 97) break;
							default: u = 0;
							case 100:
							case 109:
							case 115:
						}
						u ? ge(e, k, k, r && E(_e(e, k, k, 0, 0, i, s, T, i, D = [], d, O), O), i, O, d, s, r ? D : O) : ge(A, k, k, k, [""], O, 0, s, O);
					}
				}
			}
			l = u = p = 0, g = v = 1, T = A = "", d = o;
			break;
		case 58: d = 1 + w(A), p = m;
		default:
			if (g < 1) {
				if (y == 123) --g;
				else if (y == 125 && g++ == 0 && ie() == 125) continue;
			}
			switch (A += h(y), y * g) {
				case 38:
					v = u > 0 ? 1 : (A += "\f", -1);
					break;
				case 44:
					s[l++] = (w(A) - 1) * v, v = 1;
					break;
				case 64:
					L() === 45 && (A += le(I())), f = L(), u = d = w(T = A += me(ae())), y++;
					break;
				case 45: m === 45 && w(A) == 2 && (g = 0);
			}
	}
	return a;
}
function _e(e, t, n, r, i, a, o, s, c, u, d, f) {
	for (var p = i - 1, m = i === 0 ? a : [""], h = T(m), g = 0, _ = 0, y = 0; g < r; ++g) for (var x = 0, S = C(e, p + 1, p = ee(_ = o[g])), w = e; x < h; ++x) (w = v(_ > 0 ? m[x] + " " + S : b(S, /&\f/g, m[x]))) && (c[y++] = w);
	return ne(e, t, n, i === 0 ? l : s, c, u, d, f);
}
function ve(e, t, n, r) {
	return ne(e, t, n, c, h(re()), C(e, 2, -2), 0, r);
}
function ye(e, t, n, r, i) {
	return ne(e, t, n, u, C(e, 0, r), C(e, r + 1, -1), r, i);
}
// node_modules/styled-components/node_modules/stylis/src/Prefixer.js
function be(e, t, n) {
	switch (_(e, t)) {
		case 5103: return s + "print-" + e + e;
		case 5737:
		case 4201:
		case 3177:
		case 3433:
		case 1641:
		case 4457:
		case 2921:
		case 5572:
		case 6356:
		case 5844:
		case 3191:
		case 6645:
		case 3005:
		case 4215:
		case 6389:
		case 5109:
		case 5365:
		case 5621:
		case 3829:
		case 6391:
		case 5879:
		case 5623:
		case 6135:
		case 4599: return s + e + e;
		case 4855: return s + e.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + e;
		case 4789: return o + e + e;
		case 5349:
		case 4246:
		case 4810:
		case 6968:
		case 2756: return s + e + o + e + a + e + e;
		case 5936: switch (S(e, t + 11)) {
			case 114: return s + e + a + b(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
			case 108: return s + e + a + b(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
			case 45: return s + e + a + b(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
		}
		case 6828:
		case 4268:
		case 2903: return s + e + a + e + e;
		case 6165: return s + e + a + "flex-" + e + e;
		case 5187: return s + e + b(e, /(\w+).+(:[^]+)/, s + "box-$1$2" + a + "flex-$1$2") + e;
		case 5443: return s + e + a + "flex-item-" + b(e, /flex-|-self/g, "") + (y(e, /flex-|baseline/) ? "" : a + "grid-row-" + b(e, /flex-|-self/g, "")) + e;
		case 4675: return s + e + a + "flex-line-pack" + b(e, /align-content|flex-|-self/g, "") + e;
		case 5548: return s + e + a + b(e, "shrink", "negative") + e;
		case 5292: return s + e + a + b(e, "basis", "preferred-size") + e;
		case 6060: return s + "box-" + b(e, "-grow", "") + s + e + a + b(e, "grow", "positive") + e;
		case 4554: return s + b(e, /([^-])(transform)/g, "$1" + s + "$2") + e;
		case 6187: return b(b(b(e, /(zoom-|grab)/, s + "$1"), /(image-set)/, s + "$1"), e, "") + e;
		case 5495:
		case 3959: return b(e, /(image-set\([^]*)/, s + "$1$`$1");
		case 4968: return b(b(e, /(.+:)(flex-)?(.*)/, s + "box-pack:$3" + a + "flex-pack:$3"), /space-between/, "justify") + s + e + e;
		case 4200:
			if (!y(e, /flex-|baseline/)) return a + "grid-column-align" + C(e, t) + e;
			break;
		case 2592:
		case 3360: return a + b(e, "template-", "") + e;
		case 4384:
		case 3616: return n && n.some(function(e, n) {
			return t = n, y(e.props, /grid-\w+-end/);
		}) ? ~x(e + (n = n[t].value), "span", 0) ? e : a + b(e, "-start", "") + e + a + "grid-row-span:" + (~x(n, "span", 0) ? y(n, /\d+/) : +y(n, /\d+/) - y(e, /\d+/)) + ";" : a + b(e, "-start", "") + e;
		case 4896:
		case 4128: return n && n.some(function(e) {
			return y(e.props, /grid-\w+-start/);
		}) ? e : a + b(b(e, "-end", "-span"), "span ", "") + e;
		case 4095:
		case 3583:
		case 4068:
		case 2532: return b(e, /(.+)-inline(.+)/, s + "$1$2") + e;
		case 8116:
		case 7059:
		case 5753:
		case 5535:
		case 5445:
		case 5701:
		case 4933:
		case 4677:
		case 5533:
		case 5789:
		case 5021:
		case 4765:
			if (w(e) - 1 - t > 6) switch (S(e, t + 1)) {
				case 109: if (S(e, t + 4) !== 45) break;
				case 102: return b(e, /(.+:)(.+)-([^]+)/, "$1" + s + "$2-$3$1" + o + (S(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
				case 115: return ~x(e, "stretch", 0) ? be(b(e, "stretch", "fill-available"), t, n) + e : e;
			}
			break;
		case 5152:
		case 5920: return b(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(t, n, r, i, o, s, c) {
			return a + n + ":" + r + c + (i ? a + n + "-span:" + (o ? s : +s - r) + c : "") + e;
		});
		case 4949:
			if (S(e, t + 6) === 121) return b(e, ":", ":" + s) + e;
			break;
		case 6444:
			switch (S(e, S(e, 14) === 45 ? 18 : 11)) {
				case 120: return b(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + s + (S(e, 14) === 45 ? "inline-" : "") + "box$3$1" + s + "$2$3$1" + a + "$2box$3") + e;
				case 100: return b(e, ":", ":" + a) + e;
			}
			break;
		case 5719:
		case 2647:
		case 2135:
		case 3927:
		case 2391: return b(e, "scroll-", "scroll-snap-") + e;
	}
	return e;
}
// node_modules/styled-components/node_modules/stylis/src/Serializer.js
function xe(e, t) {
	for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
	return n;
}
function Se(e, t, n, r) {
	switch (e.type) {
		case m: if (e.children.length) break;
		case d:
		case f:
		case u: return e.return = e.return || e.value;
		case c: return "";
		case p: return e.return = e.value + "{" + xe(e.children, r) + "}";
		case l: if (!w(e.value = e.props.join(","))) return "";
	}
	return w(n = xe(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
// node_modules/styled-components/node_modules/stylis/src/Middleware.js
function Ce(e) {
	var t = T(e);
	return function(n, r, i, a) {
		for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
		return o;
	};
}
function we(e) {
	return function(t) {
		t.root || (t = t.return) && e(t);
	};
}
function Te(e, t, n, r) {
	if (e.length > -1 && !e.return) switch (e.type) {
		case u:
			e.return = be(e.value, e.length, n);
			return;
		case p: return xe([P(e, { value: b(e.value, "@", "@" + s) })], r);
		case l: if (e.length) return D(n = e.props, function(t) {
			switch (y(t, r = /(::plac\w+|:read-\w+)/)) {
				case ":read-only":
				case ":read-write":
					F(P(e, { props: [b(t, /:(read-\w+)/, ":" + o + "$1")] })), F(P(e, { props: [t] })), g(e, { props: O(n, r) });
					break;
				case "::placeholder": F(P(e, { props: [b(t, /:(plac\w+)/, ":" + s + "input-$1")] })), F(P(e, { props: [b(t, /:(plac\w+)/, ":" + o + "$1")] })), F(P(e, { props: [b(t, /:(plac\w+)/, a + "input-$1")] })), F(P(e, { props: [t] })), g(e, { props: O(n, r) });
			}
			return "";
		});
	}
}
// node_modules/styled-components/dist/styled-components.browser.esm.js
var z = i();
n();
var B = /* @__PURE__ */ e(r());
function V(e, ...t) {
	return /* @__PURE__ */ Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length > 0 ? ` Args: ${t.join(", ")}` : ""}`);
}
var H = t !== void 0 && t.env !== void 0 && (t.env.REACT_APP_SC_ATTR || t.env.SC_ATTR) || "data-styled", Ee = "active", De = "data-styled-version", Oe = "6.7.0", ke = "/*!sc*/\n", U = typeof window < "u" && typeof document < "u";
if (!B.createContext) throw V(19);
function Ae(e) {
	if (t !== void 0 && t.env !== void 0) {
		let n = t.env[e];
		if (n !== void 0 && n !== "") return n !== "false";
	}
}
var je = !!(typeof SC_DISABLE_SPEEDY == "boolean" ? SC_DISABLE_SPEEDY : Ae("REACT_APP_SC_DISABLE_SPEEDY") ?? Ae("SC_DISABLE_SPEEDY") ?? (t !== void 0 && t.env !== void 0 && !1)), Me = "sc-keyframes-", Ne = {}, Pe = /* @__PURE__ */ new Map(), Fe = /* @__PURE__ */ new Map(), Ie = 1, W = (e) => {
	if (Pe.has(e)) return Pe.get(e);
	for (; Fe.has(Ie);) Ie++;
	let t = Ie++;
	return Pe.set(e, t), Fe.set(t, e), t;
}, Le = (e) => Fe.get(e), Re = (e, t) => {
	Ie = t + 1, Pe.set(e, t), Fe.set(t, e);
}, ze = Object.freeze([]), G = Object.freeze({});
function Be(e, t, n = G) {
	return e.theme !== n.theme && e.theme || t || n.theme;
}
var Ve = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g, He = /(^-|-$)/g;
function Ue(e) {
	return e.replace(Ve, "-").replace(He, "");
}
var We = /(a)(d)/gi, Ge = (e) => String.fromCharCode(e + (e > 25 ? 39 : 97));
function Ke(e) {
	let t, n = "";
	for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = Ge(t % 52) + n;
	return (Ge(t % 52) + n).replace(We, "$1-$2");
}
var qe = 5381, K = (e, t) => {
	let n = t.length;
	for (; n;) e = 33 * e ^ t.charCodeAt(--n);
	return e;
}, Je = (e) => K(qe, e);
function Ye(e) {
	return Ke(Je(e) >>> 0);
}
function Xe(e) {
	return e.displayName || e.name || "Component";
}
function Ze(e) {
	return typeof e == "string" && !0;
}
function Qe(e) {
	return Ze(e) ? `styled.${e}` : `Styled(${Xe(e)})`;
}
var $e = Symbol.for("react.memo"), et = Symbol.for("react.forward_ref"), tt = {
	contextType: !0,
	defaultProps: !0,
	displayName: !0,
	getDerivedStateFromError: !0,
	getDerivedStateFromProps: !0,
	propTypes: !0,
	type: !0
}, nt = {
	name: !0,
	length: !0,
	prototype: !0,
	caller: !0,
	callee: !0,
	arguments: !0,
	arity: !0
}, rt = {
	$$typeof: !0,
	compare: !0,
	defaultProps: !0,
	displayName: !0,
	propTypes: !0,
	type: !0
}, it = {
	[et]: {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0
	},
	[$e]: rt
};
function at(e) {
	return ("type" in (t = e) && t.type.$$typeof) === $e ? rt : "$$typeof" in e ? it[e.$$typeof] : tt;
	var t;
}
var ot = Object.defineProperty, st = Object.getOwnPropertyNames, ct = Object.getOwnPropertySymbols, lt = Object.getOwnPropertyDescriptor, ut = Object.getPrototypeOf, dt = Object.prototype;
function ft(e, t, n) {
	if (typeof t != "string") {
		let r = ut(t);
		r && r !== dt && ft(e, r, n);
		let i = st(t).concat(ct(t)), a = at(e), o = at(t);
		for (let r = 0; r < i.length; ++r) {
			let s = i[r];
			if (!(s in nt || n && n[s] || o && s in o || a && s in a)) {
				let n = lt(t, s);
				try {
					ot(e, s, n);
				} catch {}
			}
		}
	}
	return e;
}
function q(e) {
	return typeof e == "function";
}
var pt = Symbol.for("react.forward_ref");
function mt(e) {
	return e != null && (typeof e == "object" || typeof e == "function") && e.$$typeof === pt && (ht(e) || !0 === e.styledComponentId);
}
function ht(e) {
	let t = e.styledComponentId;
	return typeof t == "string" && t.length > 0;
}
function J(e, t) {
	return e && t ? e + " " + t : e || t || "";
}
function gt(e, t) {
	return e.join(t || "");
}
function Y(e) {
	return typeof e == "object" && !!e && e.constructor.name === Object.name && !("props" in e && e.$$typeof);
}
function _t(e, t, n = !1) {
	if (!n && !Y(e) && !Array.isArray(e)) return t;
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) e[n] = _t(e[n], t[n]);
	else if (Y(t)) for (let n in t) e[n] = _t(e[n], t[n]);
	return e;
}
function vt(e, t) {
	Object.defineProperty(e, "toString", { value: t });
}
var yt = class {
	constructor(e) {
		this.groupSizes = /* @__PURE__ */ new Uint32Array(512), this.length = 512, this.tag = e, this._cGroup = 0, this._cIndex = 0;
	}
	indexOfGroup(e) {
		if (e === this._cGroup) return this._cIndex;
		let t = this._cIndex;
		if (e > this._cGroup) for (let n = this._cGroup; n < e; n++) t += this.groupSizes[n];
		else for (let n = this._cGroup - 1; n >= e; n--) t -= this.groupSizes[n];
		return this._cGroup = e, this._cIndex = t, t;
	}
	insertRules(e, t) {
		if (e >= this.groupSizes.length) {
			let t = this.groupSizes, n = t.length, r = n;
			for (; e >= r;) if (r <<= 1, r < 0) throw V(16, `${e}`);
			this.groupSizes = new Uint32Array(r), this.groupSizes.set(t), this.length = r;
			for (let e = n; e < r; e++) this.groupSizes[e] = 0;
		}
		let n = this.indexOfGroup(e + 1), r = 0;
		for (let i = 0, a = t.length; i < a; i++) this.tag.insertRule(n, t[i]) && (this.groupSizes[e]++, n++, r++);
		r > 0 && this._cGroup > e && (this._cIndex += r);
	}
	clearGroup(e) {
		if (e < this.length) {
			let t = this.groupSizes[e], n = this.indexOfGroup(e), r = n + t;
			this.groupSizes[e] = 0;
			for (let e = n; e < r; e++) this.tag.deleteRule(n);
			t > 0 && this._cGroup > e && (this._cIndex -= t);
		}
	}
	getGroup(e) {
		let t = "";
		if (e >= this.length || this.groupSizes[e] === 0) return t;
		let n = this.groupSizes[e], r = this.indexOfGroup(e), i = r + n;
		for (let e = r; e < i; e++) t += this.tag.getRule(e) + ke;
		return t;
	}
}, bt = `style[${H}][${De}="${Oe}"]`, xt = RegExp(`^${H}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`), St = (e) => typeof ShadowRoot < "u" && e instanceof ShadowRoot || "host" in e && e.nodeType === 11, Ct = (e) => {
	if (!e) return document;
	if (St(e)) return e;
	if ("getRootNode" in e) {
		let t = e.getRootNode();
		if (St(t)) return t;
	}
	return document;
}, wt = (e, t, n) => {
	let r = n.split(","), i;
	for (let n = 0, a = r.length; n < a; n++) (i = r[n]) && e.registerName(t, i);
}, Tt = (e, t) => {
	let n = (t.textContent ?? "").split(ke), r = [];
	for (let t = 0, i = n.length; t < i; t++) {
		let i = n[t].trim();
		if (!i) continue;
		let a = i.match(xt);
		if (a) {
			let t = 0 | parseInt(a[1], 10), n = a[2];
			t !== 0 && (Re(n, t), wt(e, n, a[3]), e.getTag().insertRules(t, r)), r.length = 0;
		} else r.push(i);
	}
}, Et = (e) => {
	let t = Ct(e.options.target).querySelectorAll(bt);
	for (let n = 0, r = t.length; n < r; n++) {
		let r = t[n];
		r && r.getAttribute(H) !== Ee && (Tt(e, r), r.parentNode && r.parentNode.removeChild(r));
	}
}, X = !1;
function Dt() {
	if (!1 !== X) return X;
	if (typeof document < "u") {
		let e = document.head.querySelector("meta[property=\"csp-nonce\"]");
		if (e) return X = e.nonce || e.getAttribute("content") || void 0;
		let t = document.head.querySelector("meta[name=\"sc-nonce\"]");
		if (t) return X = t.getAttribute("content") || void 0;
	}
	return X = typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
var Ot = (e, t) => {
	if (typeof document > "u") throw V(20);
	let n = document.head, r = e || n, i = document.createElement("style"), a = ((e) => {
		let t = Array.from(e.querySelectorAll(`style[${H}]`));
		return t[t.length - 1];
	})(r), o = a === void 0 ? null : a.nextSibling;
	i.setAttribute(H, Ee), i.setAttribute(De, Oe);
	let s = t || Dt();
	return s && i.setAttribute("nonce", s), r.insertBefore(i, o), i;
}, kt = class {
	constructor(e, t) {
		this.element = Ot(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = ((e) => {
			if (e.sheet) return e.sheet;
			let t = e.getRootNode().styleSheets ?? document.styleSheets;
			for (let n = 0, r = t.length; n < r; n++) {
				let r = t[n];
				if (r.ownerNode === e) return r;
			}
			throw V(17);
		})(this.element), this.length = 0;
	}
	insertRule(e, t) {
		try {
			return this.sheet.insertRule(t, e), this.length++, !0;
		} catch {
			return !1;
		}
	}
	deleteRule(e) {
		this.sheet.deleteRule(e), this.length--;
	}
	getRule(e) {
		let t = this.sheet.cssRules[e];
		return t && t.cssText ? t.cssText : "";
	}
}, At = class {
	constructor(e, t) {
		this.element = Ot(e, t), this.nodes = this.element.childNodes, this.length = 0;
	}
	insertRule(e, t) {
		if (e <= this.length && e >= 0) {
			let n = document.createTextNode(t);
			return this.element.insertBefore(n, this.nodes[e] || null), this.length++, !0;
		}
		return !1;
	}
	deleteRule(e) {
		this.element.removeChild(this.nodes[e]), this.length--;
	}
	getRule(e) {
		return e < this.length ? this.nodes[e].textContent : "";
	}
}, jt = U, Mt = {
	isServer: !U,
	useCSSOMInjection: !je
}, Nt = class e {
	static registerId(e) {
		return W(e);
	}
	constructor(e = G, t = {}, n) {
		this.options = Object.assign(Object.assign({}, Mt), e), this.gs = t, this.keyframeIds = /* @__PURE__ */ new Set(), this.names = new Map(n), this.server = !!e.isServer, !this.server && U && jt && (jt = !1, Et(this)), vt(this, () => ((e) => {
			let t = e.getTag(), { length: n } = t, r = "";
			for (let i = 0; i < n; i++) {
				let n = Le(i);
				if (n === void 0) continue;
				let a = e.names.get(n);
				if (a === void 0 || !a.size) continue;
				let o = t.getGroup(i);
				if (o.length === 0) continue;
				let s = H + ".g" + i + "[id=\"" + n + "\"]", c = "";
				for (let e of a) e.length > 0 && (c += e + ",");
				r += o + s + "{content:\"" + c + "\"}/*!sc*/\n";
			}
			return r;
		})(this));
	}
	rehydrate() {
		!this.server && U && Et(this);
	}
	reconstructWithOptions(t, n = !0) {
		let r = new e(Object.assign(Object.assign({}, this.options), t), this.gs, n && this.names || void 0);
		return r.keyframeIds = new Set(this.keyframeIds), !this.server && U && t.target !== this.options.target && Ct(this.options.target) !== Ct(t.target) && Et(r), r;
	}
	allocateGSInstance(e) {
		return this.gs[e] = (this.gs[e] || 0) + 1;
	}
	getTag() {
		return this.tag ||= (e = (({ useCSSOMInjection: e, target: t, nonce: n }) => e ? new kt(t, n) : new At(t, n))(this.options), new yt(e));
		var e;
	}
	hasNameForId(e, t) {
		var n;
		return (n = this.names.get(e)?.has(t)) != null && n;
	}
	registerName(e, t) {
		W(e), e.startsWith(Me) && this.keyframeIds.add(e);
		let n = this.names.get(e);
		n ? n.add(t) : this.names.set(e, /* @__PURE__ */ new Set([t]));
	}
	insertRules(e, t, n) {
		this.registerName(e, t), this.getTag().insertRules(W(e), n);
	}
	clearNames(e) {
		this.names.has(e) && this.names.get(e).clear();
	}
	clearRules(e) {
		this.getTag().clearGroup(W(e)), this.clearNames(e);
	}
	clearTag() {
		this.tag = void 0;
	}
}, Pt = /* @__PURE__ */ new WeakSet(), Ft = new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));
function It(e, t) {
	return t == null || typeof t == "boolean" || t === "" ? "" : typeof t != "number" || t === 0 || Ft.has(e) || e.startsWith("--") ? String(t).trim() : t + "px";
}
var Z = 47;
function Lt(e) {
	if (e.charCodeAt(0) === 45 && e.charCodeAt(1) === 45) return e;
	let t = "";
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		t += r >= 65 && r <= 90 ? "-" + String.fromCharCode(r + 32) : e[n];
	}
	return t.startsWith("ms-") ? "-" + t : t;
}
var Rt = Symbol.for("sc-keyframes");
function zt(e) {
	return typeof e == "object" && !!e && Rt in e;
}
function Bt(e) {
	return q(e) && !(e.prototype && e.prototype.isReactComponent);
}
var Vt = (e) => e == null || !1 === e || e === "", Ht = Symbol.for("react.client.reference");
function Ut(e) {
	return e.$$typeof === Ht;
}
function Wt(e, t) {
	for (let n in e) {
		let r = e[n];
		e.hasOwnProperty(n) && !Vt(r) && (Array.isArray(r) && Pt.has(r) || q(r) ? t.push(Lt(n) + ":", r, ";") : Y(r) ? (t.push(n + " {"), Wt(r, t), t.push("}")) : t.push(Lt(n) + ": " + It(n, r) + ";"));
	}
}
function Q(e, t, n, r, i = []) {
	if (Vt(e)) return i;
	if (typeof e == "string") return i.push(e), i;
	if (typeof e == "function") return Ut(e) ? i : ht(e) ? (i.push(`.${e.styledComponentId}`), i) : Bt(e) && t ? Q(e(t), t, n, r, i) : (i.push(e), i);
	if (Array.isArray(e)) {
		for (let a = 0; a < e.length; a++) Q(e[a], t, n, r, i);
		return i;
	}
	if (typeof e == "object") {
		if (Ut(e)) return i;
		if (ht(e)) return i.push(`.${e.styledComponentId}`), i;
		if (zt(e)) return n ? (e.inject(n, r), i.push(e.getName(r))) : i.push(e), i;
		if (Y(e)) return e.toString === Object.prototype.toString ? (Wt(e, i), i) : (i.push(e.toString()), i);
	}
	return i.push(e.toString()), i;
}
var Gt = Je(Oe), Kt = class {
	constructor(e, t, n) {
		this.rules = e, this.componentId = t, this.baseHash = K(Gt, t), this.baseStyle = n, Nt.registerId(t);
	}
	generateAndInjectStyles(e, t, n) {
		let r = this.baseStyle ? this.baseStyle.generateAndInjectStyles(e, t, n) : "";
		{
			let i = "";
			for (let r = 0; r < this.rules.length; r++) {
				let a = this.rules[r];
				if (typeof a == "string") i += a;
				else if (a) {
					if (Bt(a)) {
						let r = a(e);
						typeof r == "string" ? i += r : r != null && !1 !== r && (i += gt(Q(r, e, t, n)));
					} else i += gt(Q(a, e, t, n));
				}
			}
			if (i) {
				this.dynamicNameCache ||= /* @__PURE__ */ new Map();
				let e = n.hash ? n.hash + i : i, a = this.dynamicNameCache.get(e);
				if (!a) {
					if (a = Ke(K(K(this.baseHash, n.hash), i) >>> 0), this.dynamicNameCache.size >= 200) {
						let e = this.dynamicNameCache.keys().next().value;
						e !== void 0 && this.dynamicNameCache.delete(e);
					}
					this.dynamicNameCache.set(e, a);
				}
				if (!t.hasNameForId(this.componentId, a)) {
					let e = n(i, "." + a, void 0, this.componentId);
					t.insertRules(this.componentId, a, e);
				}
				r = J(r, a);
			}
		}
		return r;
	}
}, qt = /&/g;
function Jt(e, t) {
	let n = 0;
	for (; --t >= 0 && e.charCodeAt(t) === 92;) n++;
	return !(1 & ~n);
}
function Yt(e) {
	let t = e.length, n = "", r = 0, i = 0, a = 0, o = !1, s = !1;
	for (let c = 0; c < t; c++) {
		let l = e.charCodeAt(c);
		if (a !== 0 || o || l !== Z || e.charCodeAt(c + 1) !== 42) {
			if (o) l === 42 && e.charCodeAt(c + 1) === Z && (o = !1, c++);
			else if (l !== 34 && l !== 39 || Jt(e, c)) {
				if (a === 0) {
					if (l === 123) i++;
					else if (l === 125) {
						if (i--, i < 0) {
							s = !0;
							let n = c + 1;
							for (; n < t;) {
								let t = e.charCodeAt(n);
								if (t === 59 || t === 10) break;
								n++;
							}
							n < t && e.charCodeAt(n) === 59 && n++, i = 0, c = n - 1, r = n;
							continue;
						}
						i === 0 && (n += e.substring(r, c + 1), r = c + 1);
					} else l === 59 && i === 0 && (n += e.substring(r, c + 1), r = c + 1);
				}
			} else a === 0 ? a = l : a === l && (a = 0);
		} else o = !0, c++;
	}
	return s || i !== 0 || a !== 0 ? (r < t && i === 0 && a === 0 && (n += e.substring(r)), n) : e;
}
function Xt(e, t) {
	let n = t + " ", r = "," + n;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a.type === "rule") {
			a.value = (n + a.value).replaceAll(",", r);
			let e = a.props, t = [];
			for (let r = 0; r < e.length; r++) t[r] = n + e[r];
			a.props = t;
		}
		Array.isArray(a.children) && a.type !== "@keyframes" && Xt(a.children, t);
	}
	return e;
}
function Zt({ options: e = G, plugins: t = ze } = G) {
	let n, r, i, a = (e, t, i) => i.startsWith(r) && i.endsWith(r) && i.replaceAll(r, "").length > 0 ? `.${n}` : e, o = t.slice();
	o.push((e) => {
		e.type === "rule" && e.value.includes("&") && (i ||= RegExp(`\\${r}\\b`, "g"), e.props[0] = e.props[0].replace(qt, r).replace(i, a));
	}), e.prefix && o.push(Te), o.push(Se);
	let s = [], c = Ce(o.concat(we((e) => s.push(e)))), l = (t, a = "", o = "", l = "&") => {
		n = l, r = a, i = void 0;
		let u = function(e) {
			let t = e.indexOf("//") !== -1, n = e.indexOf("}") !== -1;
			if (!t && !n) return e;
			if (!t) return Yt(e);
			let r = e.length, i = "", a = 0, o = 0, s = 0, c = 0, l = 0, u = !1;
			for (; o < r;) {
				let t = e.charCodeAt(o);
				if (t !== 34 && t !== 39 || Jt(e, o)) {
					if (s === 0) {
						if (t === Z && o + 1 < r && e.charCodeAt(o + 1) === 42) {
							for (o += 2; o + 1 < r && (e.charCodeAt(o) !== 42 || e.charCodeAt(o + 1) !== Z);) o++;
							o += 2;
						} else if (t !== 40) {
							if (t !== 41) {
								if (c > 0) o++;
								else if (t === 42 && o + 1 < r && e.charCodeAt(o + 1) === Z) i += e.substring(a, o), o += 2, a = o, u = !0;
								else if (t === Z && o + 1 < r && e.charCodeAt(o + 1) === Z) {
									for (i += e.substring(a, o); o < r && e.charCodeAt(o) !== 10;) o++;
									a = o, u = !0;
								} else t === 123 ? l++ : t === 125 && l--, o++;
							} else c > 0 && c--, o++;
						} else c++, o++;
					} else o++;
				} else s === 0 ? s = t : s === t && (s = 0), o++;
			}
			return u ? (a < r && (i += e.substring(a)), l === 0 ? i : Yt(i)) : l === 0 ? e : Yt(e);
		}(t), d = he(o || a ? o + " " + a + " { " + u + " }" : u);
		return e.namespace && (d = Xt(d, e.namespace)), s = [], xe(d, c), s;
	}, u = e, d = qe;
	for (let e = 0; e < t.length; e++) {
		if (!t[e].name) throw V(15);
		d = K(d, t[e].name);
	}
	return u != null && u.namespace && (d = K(d, u.namespace)), u != null && u.prefix && (d = K(d, "p")), l.hash = d === qe ? "" : d.toString(), l;
}
var Qt = new Nt(), $t = Zt(), en = B.createContext({
	shouldForwardProp: void 0,
	styleSheet: Qt,
	stylis: $t,
	stylisPlugins: void 0
});
en.Consumer;
function tn() {
	return B.useContext(en);
}
var nn = B.createContext(void 0);
nn.Consumer;
var rn = {};
function an(e, t) {
	let n = typeof e == "string" ? Ue(e) : "sc";
	rn[n] = (rn[n] || 0) + 1;
	let r = n + "-" + Ye(Oe + n + rn[n]);
	return t ? t + "-" + r : r;
}
function on(e, t, n) {
	let r = mt(e), i = e, a = !Ze(e), { attrs: o = ze, componentId: s = an(t.displayName, t.parentComponentId), displayName: c = Qe(e) } = t, l = t.displayName && t.componentId ? Ue(t.displayName) + "-" + t.componentId : t.componentId || s, u = r && i.attrs ? i.attrs.concat(o).filter(Boolean) : o, { shouldForwardProp: d } = t;
	if (r && i.shouldForwardProp) {
		let e = i.shouldForwardProp;
		if (t.shouldForwardProp) {
			let n = t.shouldForwardProp;
			d = (t, r) => e(t, r) && n(t, r);
		} else d = e;
	}
	let f = new Kt(n, l, r ? i.componentStyle : void 0);
	function p(e, t) {
		return function(e, t, n) {
			let { attrs: r, componentStyle: i, defaultProps: a, foldedComponentIds: o, styledComponentId: s, target: c } = e, l = B.useContext(nn), u = tn(), d = e.shouldForwardProp || u.shouldForwardProp, f = Be(t, l, a) || G, [p, m] = function(e, t, n) {
				let r = Object.assign(Object.assign({}, t), {
					className: void 0,
					theme: n
				}), i = null, a = e.length > 1;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], o = q(n) ? n(a ? Object.assign({}, r) : r) : n;
					for (let e in o) e === "className" ? r.className = J(r.className, o[e]) : e === "style" ? r.style = Object.assign(Object.assign({}, r.style), o[e]) : o[e] === void 0 ? e in r && (r[e] !== void 0 && (i ||= []).push(e), r[e] = void 0) : r[e] = o[e];
				}
				return "className" in t && typeof t.className == "string" && (r.className = J(r.className, t.className)), [r, i];
			}(r, t, f), ee = i.generateAndInjectStyles(p, u.styleSheet, u.stylis), h = p.as || c, g = Ze(h), _ = function(e, t, n, r, i, a) {
				let o = {};
				for (let s in e) s[0] === "$" || s === "as" || s === "theme" && e.theme === n || (s === "forwardedAs" ? e.forwardedAs !== void 0 && (o.as = e.forwardedAs) : e[s] === void 0 ? s === "className" || i || a !== null && a.indexOf(s) !== -1 || r && !r(s, t) || (o[s] = void 0) : r && !r(s, t) || (o[s] = e[s]));
				return o;
			}(p, h, f, d, g, m), v = J(o, s);
			return ee && (v += " " + ee), p.className && (v += " " + p.className), _[g && h.includes("-") ? "class" : "className"] = v, n && (_.ref = n), (0, B.createElement)(h, _);
		}(m, e, t);
	}
	p.displayName = c;
	let m = B.forwardRef(p);
	return m.attrs = u, m.componentStyle = f, m.displayName = c, m.shouldForwardProp = d, m.foldedComponentIds = r ? J(i.foldedComponentIds, i.styledComponentId) : "", m.styledComponentId = l, m.target = r ? i.target : e, Object.defineProperty(m, "defaultProps", {
		get() {
			return this._foldedDefaultProps;
		},
		set(e) {
			this._foldedDefaultProps = r ? function(e, ...t) {
				for (let n of t) _t(e, n, !0);
				return e;
			}({}, i.defaultProps, e) : e;
		}
	}), vt(m, () => `.${m.styledComponentId}`), a && ft(m, e, {
		attrs: !0,
		componentStyle: !0,
		displayName: !0,
		foldedComponentIds: !0,
		shouldForwardProp: !0,
		styledComponentId: !0,
		target: !0
	}), m;
}
var sn = /* @__PURE__ */ new Set(/* @__PURE__ */ "a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use".split("."));
function cn(e, t) {
	let n = [e[0]];
	for (let r = 0, i = t.length; r < i; r += 1) n.push(t[r], e[r + 1]);
	return n;
}
var ln = (e) => (Pt.add(e), e);
function un(e, ...t) {
	if (q(e) || Y(e)) return ln(Q(cn(ze, [e, ...t])));
	let n = e;
	return t.length === 0 && n.length === 1 && typeof n[0] == "string" ? Q(n) : ln(Q(cn(n, t)));
}
function dn(e, t, n = G) {
	if (!t) throw V(1, t);
	let r = (r, ...i) => e(t, n, un(r, ...i));
	return r.attrs = (r) => dn(e, t, Object.assign(Object.assign({}, n), { attrs: Array.prototype.concat(n.attrs, r).filter(Boolean) })), r.withConfig = (r) => dn(e, t, Object.assign(Object.assign({}, n), r)), r;
}
var fn = (e) => dn(on, e), $ = fn;
sn.forEach((e) => {
	$[e] = fn(e);
});
var pn = /* @__PURE__ */ new WeakMap(), mn = class {
	constructor(e, t) {
		this.rules = e, this.componentId = t, this.isStatic = function(e) {
			for (let t = 0; t < e.length; t += 1) if (q(e[t])) return !1;
			return !0;
		}(e), Nt.registerId(this.componentId);
	}
	removeStyles(e, t) {
		(function(e, t, n) {
			let r = pn.get(e), i = r?.get(t);
			r !== void 0 && i !== void 0 && (i.delete(n), i.size === 0 && r.delete(t));
		})(t, this.componentId, e), this.rebuildGroup(t, pn.get(t)?.get(this.componentId));
	}
	renderStyles(e, t, n, r) {
		let i = this.componentId;
		if (this.isStatic) {
			if (n.hasNameForId(i, i + e)) (function(e, t, n) {
				return (pn.get(e)?.get(t))?.get(n);
			})(n, i, e) === void 0 && this.computeRules(e, t, n, r);
			else {
				let a = this.computeRules(e, t, n, r);
				n.insertRules(i, a.name, a.rules);
			}
			return;
		}
		let a = this.buildEntry(e, t, n, r), o = this.entriesFor(n), s = o.get(e);
		if (o.set(e, a), n.server && !s) n.insertRules(i, a.name, a.rules);
		else {
			if (!n.server && s) {
				let e = s.rules, t = a.rules;
				if (e.length === t.length) {
					let n = !0;
					for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) {
						n = !1;
						break;
					}
					if (n) return;
				}
			}
			this.rebuildGroup(n, o);
		}
	}
	buildEntry(e, t, n, r) {
		let i = gt(Q(this.rules, t, n, r));
		return {
			name: this.componentId + e,
			rules: r(i, "")
		};
	}
	computeRules(e, t, n, r) {
		let i = this.buildEntry(e, t, n, r);
		return this.entriesFor(n).set(e, i), i;
	}
	entriesFor(e) {
		let t = pn.get(e);
		t === void 0 && (t = /* @__PURE__ */ new Map(), pn.set(e, t));
		let n = t.get(this.componentId);
		return n === void 0 && (n = /* @__PURE__ */ new Map(), t.set(this.componentId, n)), n;
	}
	rebuildGroup(e, t) {
		if (e.clearRules(this.componentId), t !== void 0) for (let n of t.values()) e.insertRules(this.componentId, n.name, n.rules);
	}
};
function hn(e, ...t) {
	let n = un(e, ...t), r = `sc-global-${Ye(JSON.stringify(n))}`, i = new mn(n, r), a = (e) => {
		let t = tn(), n = B.useContext(nn), a;
		{
			let e = B.useRef(null);
			e.current !== null && e.current.sheet === t.styleSheet || (e.current = {
				instance: t.styleSheet.allocateGSInstance(r),
				sheet: t.styleSheet
			}), a = e.current.instance;
		}
		return t.styleSheet.server && o(a, e, t.styleSheet, n, t.stylis), B.useLayoutEffect(() => {
			t.styleSheet.server || o(a, e, t.styleSheet, n, t.stylis);
		}, i.isStatic ? [
			a,
			t.styleSheet,
			i
		] : [
			a,
			e,
			t.styleSheet,
			n,
			t.stylis,
			i
		]), B.useLayoutEffect(() => () => {
			t.styleSheet.server || i.removeStyles(a, t.styleSheet);
		}, [
			a,
			t.styleSheet,
			i
		]), null;
	};
	function o(e, t, n, r, o) {
		if (i.isStatic) i.renderStyles(e, Ne, n, o);
		else {
			let s = Object.assign(Object.assign({}, t), { theme: Be(t, r, a.defaultProps) });
			i.renderStyles(e, s, n, o);
		}
	}
	return B.memo(a);
}
var gn, _n = class {
	constructor(e, t) {
		this[gn] = !0, this.inject = (e, t = $t) => {
			let n = this.getName(t);
			if (!e.hasNameForId(this.id, n)) {
				let r = t(this.rules, n, "@keyframes");
				e.insertRules(this.id, n, r);
			}
		}, this.name = e, this.id = Me + e, this.rules = t, W(this.id), vt(this, () => {
			throw V(12, String(this.name));
		});
	}
	getName(e = $t) {
		return e.hash ? this.name + Ke(e.hash >>> 0) : this.name;
	}
};
function vn(e, ...t) {
	let n = gt(un(e, ...t));
	return new _n(Ye(n), n);
}
gn = Rt, `${H}`, `${H}`, `${H}`;
// node_modules/@privy-io/react-auth/dist/esm/Loader-UAZqxsnw.mjs
var yn = ({ success: e, fail: t }) => /*#__PURE__*/ (0, z.jsxs)(xn, { children: [/*#__PURE__*/ (0, z.jsx)(bn, { children: /*#__PURE__*/ (0, z.jsx)(Cn, { className: e ? "success" : t ? "fail" : "" }) }), /*#__PURE__*/ (0, z.jsx)(bn, { children: /*#__PURE__*/ (0, z.jsx)(Sn, { className: e ? "success" : t ? "fail" : "" }) })] }), bn = $.span`
  && {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
  }
`, xn = $.span`
  position: relative;
  width: 82px;
  height: 82px;
  display: inline-block;
`, Sn = $.span`
  && {
    width: 82px;
    height: 82px;
    border-width: 4px;
    border-style: solid;
    border-color: ${(e) => e.color ?? "var(--privy-color-icon-subtle)"};
    border-bottom-color: transparent;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    animation: rotation 1.2s linear infinite;
    transition: border-color 800ms;
  }

  @keyframes rotation {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  &&&.success {
    border-color: var(--privy-color-icon-success);
  }

  &&&.fail {
    border-color: var(--privy-color-icon-error);
  }
`, Cn = $(Sn)`
  && {
    border-color: ${(e) => e.color ?? "var(--privy-color-border-default)"};
    animation: none;
    opacity: 0.5;
  }
`, wn = (e) => /*#__PURE__*/ (0, z.jsx)(Tn, { color: e.color || "var(--privy-color-foreground-3)" }), Tn = $(Sn)`
  && {
    height: 1rem;
    width: 1rem;
    margin: 2px 0;
    border-width: 1.5px;

    /* Override default Loader to match button transitions */
    transition: border-color 200ms ease;
  }
`;
export { hn as a, un as c, Cn as i, yn as n, vn as o, wn as r, $ as s, Sn as t };
