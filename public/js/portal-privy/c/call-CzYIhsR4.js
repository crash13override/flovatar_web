import { A as e, C as t, M as n, N as r, P as i, S as a, a as o, b as s, d as c, f as l, g as u, h as d, i as f, j as p, k as m, l as h, p as g, r as _, s as ee, t as v, u as te, v as ne, x as y } from "./getAddress-CHQ-dWP5.js";
import { d as b } from "./utils-DKnz_xJi.js";
// node_modules/viem/node_modules/abitype/dist/esm/version.js
var x = "1.2.3", S = class e extends Error {
	constructor(t, n = {}) {
		let r = n.cause instanceof e ? n.cause.details : n.cause?.message ? n.cause.message : n.details, i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = [
			t || "An error occurred.",
			"",
			...n.metaMessages ? [...n.metaMessages, ""] : [],
			...i ? [`Docs: https://abitype.dev${i}`] : [],
			...r ? [`Details: ${r}`] : [],
			`Version: abitype@${x}`
		].join("\n");
		super(a), Object.defineProperty(this, "details", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docsPath", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "metaMessages", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "shortMessage", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiTypeError"
		}), n.cause && (this.cause = n.cause), this.details = r, this.docsPath = i, this.metaMessages = n.metaMessages, this.shortMessage = t;
	}
};
// node_modules/viem/node_modules/abitype/dist/esm/regex.js
function C(e, t) {
	return e.exec(t)?.groups;
}
var re = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, ie = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/, w = /^\(.+?\).*?$/, ae = /^tuple(?<array>(\[(\d*)\])*)$/;
function T(e) {
	let t = e.type;
	if (ae.test(e.type) && "components" in e) {
		t = "(";
		let n = e.components.length;
		for (let r = 0; r < n; r++) {
			let i = e.components[r];
			t += T(i), r < n - 1 && (t += ", ");
		}
		let r = C(ae, e.type);
		return t += `)${r?.array || ""}`, T({
			...e,
			type: t
		});
	}
	return "indexed" in e && e.indexed && (t = `${t} indexed`), e.name ? `${t} ${e.name}` : t;
}
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/formatAbiParameters.js
function E(e) {
	let t = "", n = e.length;
	for (let r = 0; r < n; r++) {
		let i = e[r];
		t += T(i), r !== n - 1 && (t += ", ");
	}
	return t;
}
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/formatAbiItem.js
function oe(e) {
	return e.type === "function" ? `function ${e.name}(${E(e.inputs)})${e.stateMutability && e.stateMutability !== "nonpayable" ? ` ${e.stateMutability}` : ""}${e.outputs?.length ? ` returns (${E(e.outputs)})` : ""}` : e.type === "event" ? `event ${e.name}(${E(e.inputs)})` : e.type === "error" ? `error ${e.name}(${E(e.inputs)})` : e.type === "constructor" ? `constructor(${E(e.inputs)})${e.stateMutability === "payable" ? " payable" : ""}` : e.type === "fallback" ? `fallback() external${e.stateMutability === "payable" ? " payable" : ""}` : "receive() external payable";
}
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/runtime/signatures.js
var se = /^error (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;
function ce(e) {
	return se.test(e);
}
function le(e) {
	return C(se, e);
}
var ue = /^event (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;
function de(e) {
	return ue.test(e);
}
function fe(e) {
	return C(ue, e);
}
var pe = /^function (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)(?: (?<scope>external|public{1}))?(?: (?<stateMutability>pure|view|nonpayable|payable{1}))?(?: returns\s?\((?<returns>.*?)\))?$/;
function me(e) {
	return pe.test(e);
}
function he(e) {
	return C(pe, e);
}
var ge = /^struct (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*) \{(?<properties>.*?)\}$/;
function _e(e) {
	return ge.test(e);
}
function ve(e) {
	return C(ge, e);
}
var ye = /^constructor\((?<parameters>.*?)\)(?:\s(?<stateMutability>payable{1}))?$/;
function be(e) {
	return ye.test(e);
}
function xe(e) {
	return C(ye, e);
}
var Se = /^fallback\(\) external(?:\s(?<stateMutability>payable{1}))?$/;
function Ce(e) {
	return Se.test(e);
}
function we(e) {
	return C(Se, e);
}
var Te = /^receive\(\) external payable$/;
function Ee(e) {
	return Te.test(e);
}
var De = /* @__PURE__ */ new Set([
	"memory",
	"indexed",
	"storage",
	"calldata"
]), Oe = /* @__PURE__ */ new Set(["indexed"]), ke = /* @__PURE__ */ new Set([
	"calldata",
	"memory",
	"storage"
]), Ae = class extends S {
	constructor({ signature: e }) {
		super("Failed to parse ABI item.", {
			details: `parseAbiItem(${JSON.stringify(e, null, 2)})`,
			docsPath: "/api/human#parseabiitem-1"
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidAbiItemError"
		});
	}
}, je = class extends S {
	constructor({ type: e }) {
		super("Unknown type.", { metaMessages: [`Type "${e}" is not a valid ABI type. Perhaps you forgot to include a struct signature?`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "UnknownTypeError"
		});
	}
}, Me = class extends S {
	constructor({ type: e }) {
		super("Unknown type.", { metaMessages: [`Type "${e}" is not a valid ABI type.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "UnknownSolidityTypeError"
		});
	}
}, Ne = class extends S {
	constructor({ params: e }) {
		super("Failed to parse ABI parameters.", {
			details: `parseAbiParameters(${JSON.stringify(e, null, 2)})`,
			docsPath: "/api/human#parseabiparameters-1"
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidAbiParametersError"
		});
	}
}, Pe = class extends S {
	constructor({ param: e }) {
		super("Invalid ABI parameter.", { details: e }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidParameterError"
		});
	}
}, Fe = class extends S {
	constructor({ param: e, name: t }) {
		super("Invalid ABI parameter.", {
			details: e,
			metaMessages: [`"${t}" is a protected Solidity keyword. More info: https://docs.soliditylang.org/en/latest/cheatsheet.html`]
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SolidityProtectedKeywordError"
		});
	}
}, Ie = class extends S {
	constructor({ param: e, type: t, modifier: n }) {
		super("Invalid ABI parameter.", {
			details: e,
			metaMessages: [`Modifier "${n}" not allowed${t ? ` in "${t}" type` : ""}.`]
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidModifierError"
		});
	}
}, Le = class extends S {
	constructor({ param: e, type: t, modifier: n }) {
		super("Invalid ABI parameter.", {
			details: e,
			metaMessages: [`Modifier "${n}" not allowed${t ? ` in "${t}" type` : ""}.`, `Data location can only be specified for array, struct, or mapping types, but "${n}" was given.`]
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidFunctionModifierError"
		});
	}
}, Re = class extends S {
	constructor({ abiParameter: e }) {
		super("Invalid ABI parameter.", {
			details: JSON.stringify(e, null, 2),
			metaMessages: ["ABI parameter type is invalid."]
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidAbiTypeParameterError"
		});
	}
}, D = class extends S {
	constructor({ signature: e, type: t }) {
		super(`Invalid ${t} signature.`, { details: e }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidSignatureError"
		});
	}
}, ze = class extends S {
	constructor({ signature: e }) {
		super("Unknown signature.", { details: e }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "UnknownSignatureError"
		});
	}
}, Be = class extends S {
	constructor({ signature: e }) {
		super("Invalid struct signature.", {
			details: e,
			metaMessages: ["No properties exist."]
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidStructSignatureError"
		});
	}
}, Ve = class extends S {
	constructor({ type: e }) {
		super("Circular reference detected.", { metaMessages: [`Struct "${e}" is a circular reference.`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "CircularReferenceError"
		});
	}
}, He = class extends S {
	constructor({ current: e, depth: t }) {
		super("Unbalanced parentheses.", {
			metaMessages: [`"${e.trim()}" has too many ${t > 0 ? "opening" : "closing"} parentheses.`],
			details: `Depth "${t}"`
		}), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "InvalidParenthesisError"
		});
	}
};
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/runtime/cache.js
function Ue(e, t, n) {
	let r = "";
	if (n) for (let e of Object.entries(n)) {
		if (!e) continue;
		let t = "";
		for (let n of e[1]) t += `[${n.type}${n.name ? `:${n.name}` : ""}]`;
		r += `(${e[0]}{${t}})`;
	}
	return t ? `${t}:${e}${r}` : `${e}${r}`;
}
var We = /* @__PURE__ */ new Map([
	["address", { type: "address" }],
	["bool", { type: "bool" }],
	["bytes", { type: "bytes" }],
	["bytes32", { type: "bytes32" }],
	["int", { type: "int256" }],
	["int256", { type: "int256" }],
	["string", { type: "string" }],
	["uint", { type: "uint256" }],
	["uint8", { type: "uint8" }],
	["uint16", { type: "uint16" }],
	["uint24", { type: "uint24" }],
	["uint32", { type: "uint32" }],
	["uint64", { type: "uint64" }],
	["uint96", { type: "uint96" }],
	["uint112", { type: "uint112" }],
	["uint160", { type: "uint160" }],
	["uint192", { type: "uint192" }],
	["uint256", { type: "uint256" }],
	["address owner", {
		type: "address",
		name: "owner"
	}],
	["address to", {
		type: "address",
		name: "to"
	}],
	["bool approved", {
		type: "bool",
		name: "approved"
	}],
	["bytes _data", {
		type: "bytes",
		name: "_data"
	}],
	["bytes data", {
		type: "bytes",
		name: "data"
	}],
	["bytes signature", {
		type: "bytes",
		name: "signature"
	}],
	["bytes32 hash", {
		type: "bytes32",
		name: "hash"
	}],
	["bytes32 r", {
		type: "bytes32",
		name: "r"
	}],
	["bytes32 root", {
		type: "bytes32",
		name: "root"
	}],
	["bytes32 s", {
		type: "bytes32",
		name: "s"
	}],
	["string name", {
		type: "string",
		name: "name"
	}],
	["string symbol", {
		type: "string",
		name: "symbol"
	}],
	["string tokenURI", {
		type: "string",
		name: "tokenURI"
	}],
	["uint tokenId", {
		type: "uint256",
		name: "tokenId"
	}],
	["uint8 v", {
		type: "uint8",
		name: "v"
	}],
	["uint256 balance", {
		type: "uint256",
		name: "balance"
	}],
	["uint256 tokenId", {
		type: "uint256",
		name: "tokenId"
	}],
	["uint256 value", {
		type: "uint256",
		name: "value"
	}],
	["event:address indexed from", {
		type: "address",
		name: "from",
		indexed: !0
	}],
	["event:address indexed to", {
		type: "address",
		name: "to",
		indexed: !0
	}],
	["event:uint indexed tokenId", {
		type: "uint256",
		name: "tokenId",
		indexed: !0
	}],
	["event:uint256 indexed tokenId", {
		type: "uint256",
		name: "tokenId",
		indexed: !0
	}]
]);
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/runtime/utils.js
function Ge(e, t = {}) {
	if (me(e)) return Ke(e, t);
	if (de(e)) return qe(e, t);
	if (ce(e)) return Je(e, t);
	if (be(e)) return Ye(e, t);
	if (Ce(e)) return Xe(e);
	if (Ee(e)) return {
		type: "receive",
		stateMutability: "payable"
	};
	throw new ze({ signature: e });
}
function Ke(e, t = {}) {
	let n = he(e);
	if (!n) throw new D({
		signature: e,
		type: "function"
	});
	let r = k(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push(O(r[e], {
		modifiers: ke,
		structs: t,
		type: "function"
	}));
	let o = [];
	if (n.returns) {
		let e = k(n.returns), r = e.length;
		for (let n = 0; n < r; n++) o.push(O(e[n], {
			modifiers: ke,
			structs: t,
			type: "function"
		}));
	}
	return {
		name: n.name,
		type: "function",
		stateMutability: n.stateMutability ?? "nonpayable",
		inputs: i,
		outputs: o
	};
}
function qe(e, t = {}) {
	let n = fe(e);
	if (!n) throw new D({
		signature: e,
		type: "event"
	});
	let r = k(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push(O(r[e], {
		modifiers: Oe,
		structs: t,
		type: "event"
	}));
	return {
		name: n.name,
		type: "event",
		inputs: i
	};
}
function Je(e, t = {}) {
	let n = le(e);
	if (!n) throw new D({
		signature: e,
		type: "error"
	});
	let r = k(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push(O(r[e], {
		structs: t,
		type: "error"
	}));
	return {
		name: n.name,
		type: "error",
		inputs: i
	};
}
function Ye(e, t = {}) {
	let n = xe(e);
	if (!n) throw new D({
		signature: e,
		type: "constructor"
	});
	let r = k(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push(O(r[e], {
		structs: t,
		type: "constructor"
	}));
	return {
		type: "constructor",
		stateMutability: n.stateMutability ?? "nonpayable",
		inputs: i
	};
}
function Xe(e) {
	let t = we(e);
	if (!t) throw new D({
		signature: e,
		type: "fallback"
	});
	return {
		type: "fallback",
		stateMutability: t.stateMutability ?? "nonpayable"
	};
}
var Ze = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*(?:\spayable)?)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/, Qe = /^\((?<type>.+?)\)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/, $e = /^u?int$/;
function O(e, t) {
	let n = Ue(e, t?.type, t?.structs);
	if (We.has(n)) return We.get(n);
	let r = w.test(e), i = C(r ? Qe : Ze, e);
	if (!i) throw new Pe({ param: e });
	if (i.name && nt(i.name)) throw new Fe({
		param: e,
		name: i.name
	});
	let a = i.name ? { name: i.name } : {}, o = i.modifier === "indexed" ? { indexed: !0 } : {}, s = t?.structs ?? {}, c, l = {};
	if (r) {
		c = "tuple";
		let e = k(i.type), t = [], n = e.length;
		for (let r = 0; r < n; r++) t.push(O(e[r], { structs: s }));
		l = { components: t };
	} else if (i.type in s) c = "tuple", l = { components: s[i.type] };
	else if ($e.test(i.type)) c = `${i.type}256`;
	else if (i.type === "address payable") c = "address";
	else if (c = i.type, t?.type !== "struct" && !et(c)) throw new Me({ type: c });
	if (i.modifier) {
		if (!t?.modifiers?.has?.(i.modifier)) throw new Ie({
			param: e,
			type: t?.type,
			modifier: i.modifier
		});
		if (ke.has(i.modifier) && !rt(c, !!i.array)) throw new Le({
			param: e,
			type: t?.type,
			modifier: i.modifier
		});
	}
	let u = {
		type: `${c}${i.array ?? ""}`,
		...a,
		...o,
		...l
	};
	return We.set(n, u), u;
}
function k(e, t = [], n = "", r = 0) {
	let i = e.trim().length;
	for (let a = 0; a < i; a++) {
		let i = e[a], o = e.slice(a + 1);
		switch (i) {
			case ",": return r === 0 ? k(o, [...t, n.trim()]) : k(o, t, `${n}${i}`, r);
			case "(": return k(o, t, `${n}${i}`, r + 1);
			case ")": return k(o, t, `${n}${i}`, r - 1);
			default: return k(o, t, `${n}${i}`, r);
		}
	}
	if (n === "") return t;
	if (r !== 0) throw new He({
		current: n,
		depth: r
	});
	return t.push(n.trim()), t;
}
function et(e) {
	return e === "address" || e === "bool" || e === "function" || e === "string" || re.test(e) || ie.test(e);
}
var tt = /^(?:after|alias|anonymous|apply|auto|byte|calldata|case|catch|constant|copyof|default|defined|error|event|external|false|final|function|immutable|implements|in|indexed|inline|internal|let|mapping|match|memory|mutable|null|of|override|partial|private|promise|public|pure|reference|relocatable|return|returns|sizeof|static|storage|struct|super|supports|switch|this|true|try|typedef|typeof|var|view|virtual)$/;
function nt(e) {
	return e === "address" || e === "bool" || e === "function" || e === "string" || e === "tuple" || re.test(e) || ie.test(e) || tt.test(e);
}
function rt(e, t) {
	return t || e === "bytes" || e === "string" || e === "tuple";
}
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/runtime/structs.js
function it(e) {
	let t = {}, n = e.length;
	for (let r = 0; r < n; r++) {
		let n = e[r];
		if (!_e(n)) continue;
		let i = ve(n);
		if (!i) throw new D({
			signature: n,
			type: "struct"
		});
		let a = i.properties.split(";"), o = [], s = a.length;
		for (let e = 0; e < s; e++) {
			let t = a[e].trim();
			if (!t) continue;
			let n = O(t, { type: "struct" });
			o.push(n);
		}
		if (!o.length) throw new Be({ signature: n });
		t[i.name] = o;
	}
	let r = {}, i = Object.entries(t), a = i.length;
	for (let e = 0; e < a; e++) {
		let [n, a] = i[e];
		r[n] = ot(a, t);
	}
	return r;
}
var at = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?$/;
function ot(e = [], t = {}, n = /* @__PURE__ */ new Set()) {
	let r = [], i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		if (w.test(i.type)) r.push(i);
		else {
			let e = C(at, i.type);
			if (!e?.type) throw new Re({ abiParameter: i });
			let { array: a, type: o } = e;
			if (o in t) {
				if (n.has(o)) throw new Ve({ type: o });
				r.push({
					...i,
					type: `tuple${a ?? ""}`,
					components: ot(t[o], t, /* @__PURE__ */ new Set([...n, o]))
				});
			} else if (et(o)) r.push(i);
			else throw new je({ type: o });
		}
	}
	return r;
}
// node_modules/viem/node_modules/abitype/dist/esm/human-readable/parseAbi.js
function st(e) {
	let t = it(e), n = [], r = e.length;
	for (let i = 0; i < r; i++) {
		let r = e[i];
		_e(r) || n.push(Ge(r, t));
	}
	return n;
}
// node_modules/viem/_esm/accounts/utils/parseAccount.js
function ct(e) {
	return typeof e == "string" ? {
		address: e,
		type: "json-rpc"
	} : e;
}
// node_modules/viem/_esm/utils/abi/formatAbiItem.js
function A(e, { includeName: t = !1 } = {}) {
	if (e.type !== "function" && e.type !== "event" && e.type !== "error") throw new Nt(e.type);
	return `${e.name}(${lt(e.inputs, { includeName: t })})`;
}
function lt(e, { includeName: t = !1 } = {}) {
	return e ? e.map((e) => ut(e, { includeName: t })).join(t ? ", " : ",") : "";
}
function ut(e, { includeName: t }) {
	return e.type.startsWith("tuple") ? `(${lt(e.components, { includeName: t })})${e.type.slice(5)}` : e.type + (t && e.name ? ` ${e.name}` : "");
}
// node_modules/viem/_esm/errors/abi.js
var dt = class extends i {
	constructor({ docsPath: e }) {
		super("A constructor was not found on the ABI.\nMake sure you are using the correct ABI and that the constructor exists on it.", {
			docsPath: e,
			name: "AbiConstructorNotFoundError"
		});
	}
}, ft = class extends i {
	constructor({ docsPath: e }) {
		super("Constructor arguments were provided (`args`), but a constructor parameters (`inputs`) were not found on the ABI.\nMake sure you are using the correct ABI, and that the `inputs` attribute on the constructor exists.", {
			docsPath: e,
			name: "AbiConstructorParamsNotFoundError"
		});
	}
}, pt = class extends i {
	constructor({ data: e, params: t, size: n }) {
		super([`Data size of ${n} bytes is too small for given parameters.`].join("\n"), {
			metaMessages: [`Params: (${lt(t, { includeName: !0 })})`, `Data:   ${e} (${n} bytes)`],
			name: "AbiDecodingDataSizeTooSmallError"
		}), Object.defineProperty(this, "data", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "params", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "size", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.data = e, this.params = t, this.size = n;
	}
}, mt = class extends i {
	constructor({ cause: e } = {}) {
		super("Cannot decode zero data (\"0x\") with ABI parameters.", {
			name: "AbiDecodingZeroDataError",
			cause: e
		});
	}
}, ht = class extends i {
	constructor({ expectedLength: e, givenLength: t, type: n }) {
		super([
			`ABI encoding array length mismatch for type ${n}.`,
			`Expected length: ${e}`,
			`Given length: ${t}`
		].join("\n"), { name: "AbiEncodingArrayLengthMismatchError" });
	}
}, gt = class extends i {
	constructor({ expectedSize: e, value: t }) {
		super(`Size of bytes "${t}" (bytes${y(t)}) does not match expected size (bytes${e}).`, { name: "AbiEncodingBytesSizeMismatchError" });
	}
}, _t = class extends i {
	constructor({ expectedLength: e, givenLength: t }) {
		super([
			"ABI encoding params/values length mismatch.",
			`Expected length (params): ${e}`,
			`Given length (values): ${t}`
		].join("\n"), { name: "AbiEncodingLengthMismatchError" });
	}
}, vt = class extends i {
	constructor(e, { docsPath: t }) {
		super([
			`Arguments (\`args\`) were provided to "${e}", but "${e}" on the ABI does not contain any parameters (\`inputs\`).`,
			"Cannot encode error result without knowing what the parameter types are.",
			"Make sure you are using the correct ABI and that the inputs exist on it."
		].join("\n"), {
			docsPath: t,
			name: "AbiErrorInputsNotFoundError"
		});
	}
}, yt = class extends i {
	constructor(e, { docsPath: t } = {}) {
		super([`Error ${e ? `"${e}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the error exists on it."].join("\n"), {
			docsPath: t,
			name: "AbiErrorNotFoundError"
		});
	}
}, bt = class extends i {
	constructor(e, { docsPath: t, cause: n }) {
		super([
			`Encoded error signature "${e}" not found on ABI.`,
			"Make sure you are using the correct ABI and that the error exists on it.",
			`You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${e}.`
		].join("\n"), {
			docsPath: t,
			name: "AbiErrorSignatureNotFoundError",
			cause: n
		}), Object.defineProperty(this, "signature", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.signature = e;
	}
}, xt = class extends i {
	constructor({ docsPath: e }) {
		super("Cannot extract event signature from empty topics.", {
			docsPath: e,
			name: "AbiEventSignatureEmptyTopicsError"
		});
	}
}, St = class extends i {
	constructor(e, { docsPath: t }) {
		super([
			`Encoded event signature "${e}" not found on ABI.`,
			"Make sure you are using the correct ABI and that the event exists on it.",
			`You can look up the signature here: https://4byte.sourcify.dev/?q=${e}.`
		].join("\n"), {
			docsPath: t,
			name: "AbiEventSignatureNotFoundError"
		});
	}
}, Ct = class extends i {
	constructor(e, { docsPath: t } = {}) {
		super([`Event ${e ? `"${e}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the event exists on it."].join("\n"), {
			docsPath: t,
			name: "AbiEventNotFoundError"
		});
	}
}, j = class extends i {
	constructor(e, { docsPath: t } = {}) {
		super([`Function ${e ? `"${e}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the function exists on it."].join("\n"), {
			docsPath: t,
			name: "AbiFunctionNotFoundError"
		});
	}
}, wt = class extends i {
	constructor(e, { docsPath: t }) {
		super([
			`Function "${e}" does not contain any \`outputs\` on ABI.`,
			"Cannot decode function result without knowing what the parameter types are.",
			"Make sure you are using the correct ABI and that the function exists on it."
		].join("\n"), {
			docsPath: t,
			name: "AbiFunctionOutputsNotFoundError"
		});
	}
}, Tt = class extends i {
	constructor(e, { docsPath: t }) {
		super([
			`Encoded function signature "${e}" not found on ABI.`,
			"Make sure you are using the correct ABI and that the function exists on it.",
			`You can look up the signature here: https://4byte.sourcify.dev/?q=${e}.`
		].join("\n"), {
			docsPath: t,
			name: "AbiFunctionSignatureNotFoundError"
		});
	}
}, Et = class extends i {
	constructor(e, t) {
		super("Found ambiguous types in overloaded ABI items.", {
			metaMessages: [
				`\`${e.type}\` in \`${A(e.abiItem)}\`, and`,
				`\`${t.type}\` in \`${A(t.abiItem)}\``,
				"",
				"These types encode differently and cannot be distinguished at runtime.",
				"Remove one of the ambiguous items in the ABI."
			],
			name: "AbiItemAmbiguityError"
		});
	}
}, Dt = class extends i {
	constructor({ expectedSize: e, givenSize: t }) {
		super(`Expected bytes${e}, got bytes${t}.`, { name: "BytesSizeMismatchError" });
	}
}, Ot = class extends i {
	constructor({ abiItem: e, data: t, params: n, size: r }) {
		super([`Data size of ${r} bytes is too small for non-indexed event parameters.`].join("\n"), {
			metaMessages: [`Params: (${lt(n, { includeName: !0 })})`, `Data:   ${t} (${r} bytes)`],
			name: "DecodeLogDataMismatch"
		}), Object.defineProperty(this, "abiItem", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "data", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "params", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "size", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.abiItem = e, this.data = t, this.params = n, this.size = r;
	}
}, kt = class extends i {
	constructor({ abiItem: e, param: t }) {
		super([`Expected a topic for indexed event parameter${t.name ? ` "${t.name}"` : ""} on event "${A(e, { includeName: !0 })}".`].join("\n"), { name: "DecodeLogTopicsMismatch" }), Object.defineProperty(this, "abiItem", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.abiItem = e;
	}
}, At = class extends i {
	constructor(e, { docsPath: t }) {
		super([`Type "${e}" is not a valid encoding type.`, "Please provide a valid ABI type."].join("\n"), {
			docsPath: t,
			name: "InvalidAbiEncodingType"
		});
	}
}, jt = class extends i {
	constructor(e, { docsPath: t }) {
		super([`Type "${e}" is not a valid decoding type.`, "Please provide a valid ABI type."].join("\n"), {
			docsPath: t,
			name: "InvalidAbiDecodingType"
		});
	}
}, Mt = class extends i {
	constructor(e) {
		super([`Value "${e}" is not a valid array.`].join("\n"), { name: "InvalidArrayError" });
	}
}, Nt = class extends i {
	constructor(e) {
		super([`"${e}" is not a valid definition type.`, "Valid types: \"function\", \"event\", \"error\""].join("\n"), { name: "InvalidDefinitionTypeError" });
	}
}, Pt = class extends i {
	constructor(e) {
		super(`Type "${e}" is not supported for packed encoding.`, { name: "UnsupportedPackedAbiType" });
	}
}, Ft = class extends i {
	constructor({ offset: e }) {
		super(`Offset \`${e}\` cannot be negative.`, { name: "NegativeOffsetError" });
	}
}, It = class extends i {
	constructor({ length: e, position: t }) {
		super(`Position \`${t}\` is out of bounds (\`0 < position < ${e}\`).`, { name: "PositionOutOfBoundsError" });
	}
}, Lt = class extends i {
	constructor({ count: e, limit: t }) {
		super(`Recursive read limit of \`${t}\` exceeded (recursive read count: \`${e}\`).`, { name: "RecursiveReadLimitExceededError" });
	}
}, Rt = {
	bytes: /* @__PURE__ */ new Uint8Array(),
	dataView: /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(0)),
	position: 0,
	positionReadCount: /* @__PURE__ */ new Map(),
	recursiveReadCount: 0,
	recursiveReadLimit: 1e400,
	assertReadLimit() {
		if (this.recursiveReadCount >= this.recursiveReadLimit) throw new Lt({
			count: this.recursiveReadCount + 1,
			limit: this.recursiveReadLimit
		});
	},
	assertPosition(e) {
		if (e < 0 || e > this.bytes.length - 1) throw new It({
			length: this.bytes.length,
			position: e
		});
	},
	decrementPosition(e) {
		if (e < 0) throw new Ft({ offset: e });
		let t = this.position - e;
		this.assertPosition(t), this.position = t;
	},
	getReadCount(e) {
		return this.positionReadCount.get(e || this.position) || 0;
	},
	incrementPosition(e) {
		if (e < 0) throw new Ft({ offset: e });
		let t = this.position + e;
		this.assertPosition(t), this.position = t;
	},
	inspectByte(e) {
		let t = e ?? this.position;
		return this.assertPosition(t), this.bytes[t];
	},
	inspectBytes(e, t) {
		let n = t ?? this.position;
		return this.assertPosition(n + e - 1), this.bytes.subarray(n, n + e);
	},
	inspectUint8(e) {
		let t = e ?? this.position;
		return this.assertPosition(t), this.bytes[t];
	},
	inspectUint16(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 1), this.dataView.getUint16(t);
	},
	inspectUint24(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 2), (this.dataView.getUint16(t) << 8) + this.dataView.getUint8(t + 2);
	},
	inspectUint32(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 3), this.dataView.getUint32(t);
	},
	pushByte(e) {
		this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
	},
	pushBytes(e) {
		this.assertPosition(this.position + e.length - 1), this.bytes.set(e, this.position), this.position += e.length;
	},
	pushUint8(e) {
		this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
	},
	pushUint16(e) {
		this.assertPosition(this.position + 1), this.dataView.setUint16(this.position, e), this.position += 2;
	},
	pushUint24(e) {
		this.assertPosition(this.position + 2), this.dataView.setUint16(this.position, e >> 8), this.dataView.setUint8(this.position + 2, e & 255), this.position += 3;
	},
	pushUint32(e) {
		this.assertPosition(this.position + 3), this.dataView.setUint32(this.position, e), this.position += 4;
	},
	readByte() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectByte();
		return this.position++, e;
	},
	readBytes(e, t) {
		this.assertReadLimit(), this._touch();
		let n = this.inspectBytes(e);
		return this.position += t ?? e, n;
	},
	readUint8() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint8();
		return this.position += 1, e;
	},
	readUint16() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint16();
		return this.position += 2, e;
	},
	readUint24() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint24();
		return this.position += 3, e;
	},
	readUint32() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint32();
		return this.position += 4, e;
	},
	get remaining() {
		return this.bytes.length - this.position;
	},
	setPosition(e) {
		let t = this.position;
		return this.assertPosition(e), this.position = e, () => this.position = t;
	},
	_touch() {
		if (this.recursiveReadLimit === 1e400) return;
		let e = this.getReadCount();
		this.positionReadCount.set(this.position, e + 1), e > 0 && this.recursiveReadCount++;
	}
};
function zt(e, { recursiveReadLimit: t = 8192 } = {}) {
	let n = Object.create(Rt);
	return n.bytes = e, n.dataView = new DataView(e.buffer ?? e, e.byteOffset, e.byteLength), n.positionReadCount = /* @__PURE__ */ new Map(), n.recursiveReadLimit = t, n;
}
// node_modules/viem/_esm/utils/data/slice.js
function M(e, t, r, { strict: i } = {}) {
	return n(e, { strict: !1 }) ? Ut(e, t, r, { strict: i }) : Ht(e, t, r, { strict: i });
}
function Bt(e, t) {
	if (typeof t == "number" && t > 0 && t > y(e) - 1) throw new p({
		offset: t,
		position: "start",
		size: y(e)
	});
}
function Vt(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && y(e) !== n - t) throw new p({
		offset: n,
		position: "end",
		size: y(e)
	});
}
function Ht(e, t, n, { strict: r } = {}) {
	Bt(e, t);
	let i = e.slice(t, n);
	return r && Vt(i, t, n), i;
}
function Ut(e, t, n, { strict: r } = {}) {
	Bt(e, t);
	let i = `0x${e.replace("0x", "").slice((t ?? 0) * 2, (n ?? e.length) * 2)}`;
	return r && Vt(i, t, n), i;
}
// node_modules/viem/_esm/utils/encoding/fromBytes.js
function Wt(e, t = {}) {
	t.size !== void 0 && d(e, { size: t.size });
	let n = c(e);
	return u(n, t);
}
function Gt(e, n = {}) {
	let r = e;
	if (n.size !== void 0 && (d(r, { size: n.size }), r = s(r)), r.length > 1 || r[0] > 1) throw new t(r);
	return !!r[0];
}
function N(e, t = {}) {
	t.size !== void 0 && d(e, { size: t.size });
	let n = c(e);
	return ne(n, t);
}
function Kt(e, t = {}) {
	let n = e;
	return t.size !== void 0 && (d(n, { size: t.size }), n = s(n, { dir: "right" })), new TextDecoder().decode(n);
}
// node_modules/viem/_esm/utils/data/concat.js
function qt(e) {
	return typeof e[0] == "string" ? P(e) : Jt(e);
}
function Jt(e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function P(e) {
	return `0x${e.reduce((e, t) => e + t.replace("0x", ""), "")}`;
}
// node_modules/viem/_esm/utils/regex.js
var Yt = /^(.*)\[([0-9]*)\]$/, Xt = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, Zt = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
// node_modules/viem/_esm/utils/abi/encodeAbiParameters.js
function Qt(e, t) {
	if (e.length !== t.length) throw new _t({
		expectedLength: e.length,
		givenLength: t.length
	});
	return tn($t({
		params: e,
		values: t
	}));
}
function $t({ params: e, values: t }) {
	let n = [];
	for (let r = 0; r < e.length; r++) n.push(en({
		param: e[r],
		value: t[r]
	}));
	return n;
}
function en({ param: e, value: t }) {
	let n = F(e.type);
	if (n) {
		let [r, i] = n;
		return rn(t, {
			length: r,
			param: {
				...e,
				type: i
			}
		});
	}
	if (e.type === "tuple") return ln(t, { param: e });
	if (e.type === "address") return nn(t);
	if (e.type === "bool") return on(t);
	if (e.type.startsWith("uint") || e.type.startsWith("int")) {
		let n = e.type.startsWith("int"), [, , r = "256"] = Zt.exec(e.type) ?? [];
		return sn(t, {
			signed: n,
			size: Number(r)
		});
	}
	if (e.type.startsWith("bytes")) return an(t, { param: e });
	if (e.type === "string") return cn(t);
	throw new At(e.type, { docsPath: "/docs/contract/encodeAbiParameters" });
}
function tn(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let { dynamic: r, encoded: i } = e[n];
		t += r ? 32 : y(i);
	}
	let n = [], r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let { dynamic: o, encoded: s } = e[a];
		o ? (n.push(l(t + i, { size: 32 })), r.push(s), i += y(s)) : n.push(s);
	}
	return P([...n, ...r]);
}
function nn(e) {
	if (!_(e)) throw new r({ address: e });
	return {
		dynamic: !1,
		encoded: m(e.toLowerCase())
	};
}
function rn(e, { length: t, param: n }) {
	let r = t === null;
	if (!Array.isArray(e)) throw new Mt(e);
	if (!r && e.length !== t) throw new ht({
		expectedLength: t,
		givenLength: e.length,
		type: `${n.type}[${t}]`
	});
	let i = e.length === 0 && un(n), a = [];
	for (let t = 0; t < e.length; t++) {
		let r = en({
			param: n,
			value: e[t]
		});
		r.dynamic && (i = !0), a.push(r);
	}
	if (r || i) {
		let e = tn(a);
		if (r) return {
			dynamic: !0,
			encoded: P([l(a.length, { size: 32 }), e])
		};
		if (i) return {
			dynamic: !0,
			encoded: e
		};
	}
	return {
		dynamic: !1,
		encoded: P(a.map(({ encoded: e }) => e))
	};
}
function an(e, { param: t }) {
	let [, n] = t.type.split("bytes"), r = y(e);
	if (!n) {
		let t = e;
		return r % 32 != 0 && (t = m(t, {
			dir: "right",
			size: Math.ceil((e.length - 2) / 2 / 32) * 32
		})), {
			dynamic: !0,
			encoded: P([m(l(r, { size: 32 })), t])
		};
	}
	if (r !== Number.parseInt(n, 10)) throw new gt({
		expectedSize: Number.parseInt(n, 10),
		value: e
	});
	return {
		dynamic: !1,
		encoded: m(e, { dir: "right" })
	};
}
function on(e) {
	if (typeof e != "boolean") throw new i(`Invalid boolean value: "${e}" (type: ${typeof e}). Expected: \`true\` or \`false\`.`);
	return {
		dynamic: !1,
		encoded: m(te(e))
	};
}
function sn(e, { signed: t, size: n = 256 }) {
	if (typeof n == "number") {
		let r = 2n ** (BigInt(n) - (t ? 1n : 0n)) - 1n, i = t ? -r - 1n : 0n;
		if (e > r || e < i) throw new a({
			max: r.toString(),
			min: i.toString(),
			signed: t,
			size: n / 8,
			value: e.toString()
		});
	}
	return {
		dynamic: !1,
		encoded: l(e, {
			size: 32,
			signed: t
		})
	};
}
function cn(e) {
	let t = g(e), n = Math.ceil(y(t) / 32), r = [];
	for (let e = 0; e < n; e++) r.push(m(M(t, e * 32, (e + 1) * 32), { dir: "right" }));
	return {
		dynamic: !0,
		encoded: P([m(l(y(t), { size: 32 })), ...r])
	};
}
function ln(e, { param: t }) {
	let n = !1, r = [];
	for (let i = 0; i < t.components.length; i++) {
		let a = t.components[i], o = en({
			param: a,
			value: e[Array.isArray(e) ? i : a.name]
		});
		r.push(o), o.dynamic && (n = !0);
	}
	return {
		dynamic: n,
		encoded: n ? tn(r) : P(r.map(({ encoded: e }) => e))
	};
}
function F(e) {
	let t = e.match(/^(.*)\[(\d+)?\]$/);
	return t ? [t[2] ? Number(t[2]) : null, t[1]] : void 0;
}
function un(e) {
	let { type: t } = e;
	if (t === "string" || t === "bytes" || t.endsWith("[]")) return !0;
	if (t === "tuple") return e.components.some(un);
	let n = F(t);
	return n ? un({
		...e,
		type: n[1]
	}) : !1;
}
// node_modules/viem/_esm/utils/abi/decodeAbiParameters.js
function dn(e, t) {
	let n = typeof t == "string" ? ee(t) : t, r = zt(n);
	if (y(n) === 0 && e.length > 0) throw new mt();
	if (y(t) && y(t) < 32) throw new pt({
		data: typeof t == "string" ? t : c(t),
		params: e,
		size: y(t)
	});
	let i = 0, a = [];
	for (let t = 0; t < e.length; ++t) {
		let o = e[t];
		i < n.length && r.setPosition(i);
		let [s, c] = I(r, o, { staticPosition: 0 });
		i += c, a.push(s);
	}
	return a;
}
function I(e, t, { staticPosition: n }) {
	let r = F(t.type);
	if (r) {
		let [i, a] = r;
		return hn(e, {
			...t,
			type: a
		}, {
			length: i,
			staticPosition: n
		});
	}
	if (t.type === "tuple") return yn(e, t, { staticPosition: n });
	if (t.type === "address") return mn(e);
	if (t.type === "bool") return gn(e);
	if (t.type.startsWith("bytes")) return _n(e, t, { staticPosition: n });
	if (t.type.startsWith("uint") || t.type.startsWith("int")) return vn(e, t);
	if (t.type === "string") return bn(e, { staticPosition: n });
	throw new jt(t.type, { docsPath: "/docs/contract/decodeAbiParameters" });
}
var fn = 32, pn = 32;
function mn(e) {
	let t = e.readBytes(32);
	return [v(c(Ht(t, -20))), 32];
}
function hn(e, t, { length: n, staticPosition: r }) {
	if (n === null) {
		let n = r + N(e.readBytes(pn)), i = n + fn;
		e.setPosition(n);
		let a = N(e.readBytes(fn)), o = L(t), s = 0, c = [];
		for (let n = 0; n < a; ++n) {
			e.setPosition(i + (o ? n * 32 : s));
			let [r, a] = I(e, t, { staticPosition: i });
			s += a, c.push(r), a === 0 && (e.assertReadLimit(), e._touch());
		}
		return e.setPosition(r + 32), [c, 32];
	}
	if (L(t)) {
		let i = r + N(e.readBytes(pn)), a = [];
		for (let r = 0; r < n; ++r) {
			e.setPosition(i + r * 32);
			let [n] = I(e, t, { staticPosition: i });
			a.push(n);
		}
		return e.setPosition(r + 32), [a, 32];
	}
	let i = 0, a = [];
	for (let o = 0; o < n; ++o) {
		let [n, o] = I(e, t, { staticPosition: r + i });
		i += o, a.push(n), o === 0 && (e.assertReadLimit(), e._touch());
	}
	return [a, i];
}
function gn(e) {
	return [Gt(e.readBytes(32), { size: 32 }), 32];
}
function _n(e, t, { staticPosition: n }) {
	let [r, i] = t.type.split("bytes");
	if (!i) {
		let t = N(e.readBytes(32));
		e.setPosition(n + t);
		let r = N(e.readBytes(32));
		if (r === 0) return e.setPosition(n + 32), ["0x", 32];
		let i = e.readBytes(r);
		return e.setPosition(n + 32), [c(i), 32];
	}
	return [c(e.readBytes(Number.parseInt(i, 10), 32)), 32];
}
function vn(e, t) {
	let n = t.type.startsWith("int"), r = Number.parseInt(t.type.split("int")[1] || "256", 10), i = e.readBytes(32);
	return [r > 48 ? Wt(i, { signed: n }) : N(i, { signed: n }), 32];
}
function yn(e, t, { staticPosition: n }) {
	let r = t.components.length === 0 || t.components.some(({ name: e }) => !e), i = r ? [] : {}, a = 0;
	if (L(t)) {
		let o = n + N(e.readBytes(pn));
		for (let n = 0; n < t.components.length; ++n) {
			let s = t.components[n];
			e.setPosition(o + a);
			let [c, l] = I(e, s, { staticPosition: o });
			a += l, i[r ? n : s?.name] = c;
		}
		return e.setPosition(n + 32), [i, 32];
	}
	for (let o = 0; o < t.components.length; ++o) {
		let s = t.components[o], [c, l] = I(e, s, { staticPosition: n });
		i[r ? o : s?.name] = c, a += l;
	}
	return [i, a];
}
function bn(e, { staticPosition: t }) {
	let n = t + N(e.readBytes(32));
	e.setPosition(n);
	let r = N(e.readBytes(32));
	if (r === 0) return e.setPosition(t + 32), ["", 32];
	let i = Kt(e.readBytes(r, 32));
	return e.setPosition(t + 32), [i, 32];
}
function L(e) {
	let { type: t } = e;
	if (t === "string" || t === "bytes" || t.endsWith("[]")) return !0;
	if (t === "tuple") return e.components?.some(L);
	let n = F(e.type);
	return !!(n && L({
		...e,
		type: n[1]
	}));
}
// node_modules/viem/_esm/constants/solidity.js
var xn = {
	1: "An `assert` condition failed.",
	17: "Arithmetic operation resulted in underflow or overflow.",
	18: "Division or modulo by zero (e.g. `5 / 0` or `23 % 0`).",
	33: "Attempted to convert to an invalid type.",
	34: "Attempted to access a storage byte array that is incorrectly encoded.",
	49: "Performed `.pop()` on an empty array",
	50: "Array index is out of bounds.",
	65: "Allocated too much memory or created an array which is too large.",
	81: "Attempted to call a zero-initialized variable of internal function type."
}, Sn = {
	inputs: [{
		name: "message",
		type: "string"
	}],
	name: "Error",
	type: "error"
}, Cn = {
	inputs: [{
		name: "reason",
		type: "uint256"
	}],
	name: "Panic",
	type: "error"
}, wn = (e) => o(h(e));
function Tn(e) {
	return wn(e);
}
// node_modules/viem/_esm/utils/hash/normalizeSignature.js
function En(e) {
	let t = !0, n = "", r = 0, a = "", o = !1;
	for (let i = 0; i < e.length; i++) {
		let s = e[i];
		if ([
			"(",
			")",
			","
		].includes(s) && (t = !0), s === "(" && r++, s === ")" && r--, t) {
			if (r === 0) {
				if (s === " " && [
					"event",
					"function",
					"error",
					""
				].includes(a)) a = "";
				else if (a += s, s === ")") {
					o = !0;
					break;
				}
			} else s === " " ? !n.endsWith(",") && !n.endsWith("(") && (n = "", t = !1) : (a += s, n += s);
		}
	}
	if (!o) throw new i("Unable to normalize signature.");
	return a;
}
// node_modules/viem/_esm/utils/hash/toSignature.js
var Dn = (e) => En(typeof e == "string" ? e : oe(e)), On = /*#__PURE__*/ new f(8192);
function kn(e) {
	let t = typeof e == "string" ? e : oe(e), n = On.get(t);
	if (n) return n;
	let r = Tn(Dn(t));
	return On.set(t, r), r;
}
// node_modules/viem/_esm/utils/hash/toFunctionSelector.js
var An = (e) => M(kn(e), 0, 4);
// node_modules/viem/_esm/utils/abi/decodeErrorResult.js
function jn(e) {
	let { abi: t, data: n, cause: r } = e, i = M(n, 0, 4);
	if (i === "0x") throw new mt({ cause: r });
	let a = [
		...t || [],
		Sn,
		Cn
	].find((e) => e.type === "error" && i === An(A(e)));
	if (!a) throw new bt(i, {
		docsPath: "/docs/contract/decodeErrorResult",
		cause: r
	});
	return {
		abiItem: a,
		args: "inputs" in a && a.inputs && a.inputs.length > 0 ? dn(a.inputs, M(n, 4)) : void 0,
		errorName: a.name
	};
}
// node_modules/viem/_esm/utils/hash/toEventSelector.js
var Mn = kn;
// node_modules/viem/_esm/utils/abi/getAbiItem.js
function Nn(e) {
	let { abi: t, args: r = [], name: i } = e, a = n(i, { strict: !1 }), o = t.filter((e) => a ? e.type === "function" ? An(e) === i : e.type === "event" && Mn(e) === i : "name" in e && e.name === i);
	if (o.length === 0) return;
	if (o.length === 1) return o[0];
	let s;
	for (let e of o) if ("inputs" in e) {
		if (!r || r.length === 0) {
			if (!e.inputs || e.inputs.length === 0) return e;
		} else if (e.inputs && e.inputs.length !== 0 && e.inputs.length === r.length && r.every((t, n) => {
			let r = "inputs" in e && e.inputs[n];
			return r ? Pn(t, r) : !1;
		})) {
			if (s && "inputs" in s && s.inputs) {
				let t = Fn(e.inputs, s.inputs, r);
				if (t) throw new Et({
					abiItem: e,
					type: t[0]
				}, {
					abiItem: s,
					type: t[1]
				});
			}
			s = e;
		}
	}
	return s || o[0];
}
function Pn(e, t) {
	let r = typeof e, i = t.type;
	switch (i) {
		case "address": return _(e, { strict: !1 });
		case "bool": return r === "boolean";
		case "function":
		case "string": return r === "string";
		default: {
			if (i === "tuple" && "components" in t) return Object.values(t.components).every((t, n) => r === "object" && Pn(In(e, t, n), t));
			if (/^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/.test(i)) {
				if (typeof e != "bigint" && typeof e != "number" || typeof e == "number" && !Number.isInteger(e)) return !1;
				let t = i.startsWith("int"), n = Number.parseInt(i.replace(/^u?int/, "") || "256", 10), r = 2n ** (BigInt(n) - (t ? 1n : 0n)) - 1n;
				return e >= (t ? -r - 1n : 0n) && e <= r;
			}
			if (/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/.test(i)) {
				if (typeof e != "string" && !(e instanceof Uint8Array)) return !1;
				let t = i.slice(5);
				return t ? typeof e == "string" && !n(e) ? !1 : y(e) === Number.parseInt(t, 10) : e instanceof Uint8Array || n(e);
			}
			let a = F(i);
			if (a) {
				let [n, r] = a;
				return Array.isArray(e) && (n === null || e.length === n) && e.every((e) => Pn(e, {
					...t,
					type: r
				}));
			}
			return !1;
		}
	}
}
function Fn(e, t, n) {
	for (let r in e) {
		let i = e[r], a = t[r];
		if (!a) continue;
		if (i.type === "tuple" && a.type === "tuple" && "components" in i && "components" in a) {
			let e = n[r], t = Fn(i.components, a.components, i.components.map((t, n) => In(e, t, n)));
			if (t) return t;
			continue;
		}
		let o = F(i.type), s = F(a.type);
		if (o && s) {
			let e = Fn([{
				...i,
				type: o[1]
			}], [{
				...a,
				type: s[1]
			}], [n[r]?.[0]]);
			if (e) return e;
			if (o[1] === s[1] && i.type !== a.type) return [i.type, a.type];
			continue;
		}
		let c = [i.type, a.type], l = n[r];
		if (c.includes("address") && (c.includes("string") || c.includes("bytes")) ? l === void 0 || _(l, { strict: !1 }) : i.type !== a.type) return c;
	}
}
function In(e, t, n) {
	return Array.isArray(e) ? e[n] : e?.[t.name];
}
// node_modules/viem/_esm/utils/abi/decodeFunctionResult.js
var Ln = "/docs/contract/decodeFunctionResult";
function Rn(e) {
	let { abi: t, args: n, functionName: r, data: i } = e, a = t[0];
	if (r) {
		let e = Nn({
			abi: t,
			args: n,
			name: r
		});
		if (!e) throw new j(r, { docsPath: Ln });
		a = e;
	}
	if (a.type !== "function") throw new j(void 0, { docsPath: Ln });
	if (!a.outputs) throw new wt(a.name, { docsPath: Ln });
	let o = dn(a.outputs, i);
	if (o && o.length > 1) return o;
	if (o && o.length === 1) return o[0];
}
// node_modules/viem/_esm/utils/abi/encodeDeployData.js
var zn = "/docs/contract/encodeDeployData";
function Bn(e) {
	let { abi: t, args: n, bytecode: r } = e;
	if (!n || n.length === 0) return r;
	let i = t.find((e) => "type" in e && e.type === "constructor");
	if (!i) throw new dt({ docsPath: zn });
	if (!("inputs" in i) || !i.inputs || i.inputs.length === 0) throw new ft({ docsPath: zn });
	return P([r, Qt(i.inputs, n)]);
}
// node_modules/viem/_esm/utils/abi/prepareEncodeFunctionData.js
var Vn = "/docs/contract/encodeFunctionData";
function Hn(e) {
	let { abi: t, args: n, functionName: r } = e, i = t[0];
	if (r) {
		let e = Nn({
			abi: t,
			args: n,
			name: r
		});
		if (!e) throw new j(r, { docsPath: Vn });
		i = e;
	}
	if (i.type !== "function") throw new j(void 0, { docsPath: Vn });
	return {
		abi: [i],
		functionName: An(A(i))
	};
}
// node_modules/viem/_esm/utils/abi/encodeFunctionData.js
function Un(e) {
	let { args: t } = e, { abi: n, functionName: r } = e.abi.length === 1 && e.functionName?.startsWith("0x") ? e : Hn(e), i = n[0];
	return P([r, ("inputs" in i && i.inputs ? Qt(i.inputs, t ?? []) : void 0) ?? "0x"]);
}
// node_modules/viem/_esm/utils/stringify.js
var R = (e, t, n) => JSON.stringify(e, (e, n) => {
	let r = typeof n == "bigint" ? n.toString() : n;
	return typeof t == "function" ? t(e, r) : r;
}, n);
// node_modules/viem/_esm/utils/abi/formatAbiItemWithArgs.js
function Wn({ abiItem: e, args: t, includeFunctionName: n = !0, includeName: r = !1 }) {
	if ("name" in e && "inputs" in e && e.inputs) return `${n ? e.name : ""}(${e.inputs.map((e, n) => `${r && e.name ? `${e.name}: ` : ""}${typeof t[n] == "object" ? R(t[n]) : t[n]}`).join(", ")})`;
}
// node_modules/viem/_esm/utils/address/isAddressEqual.js
function Gn(e, t) {
	if (!_(e, { strict: !1 })) throw new r({ address: e });
	if (!_(t, { strict: !1 })) throw new r({ address: t });
	return e.toLowerCase() === t.toLowerCase();
}
// node_modules/viem/_esm/utils/unit/Value.js
var z = {
	wei: 0,
	gwei: 9,
	szabo: 12,
	finney: 15,
	ether: 18
};
function Kn(e, t = 0) {
	if (!Number.isInteger(t) || t < 0) throw new $n({ decimals: t });
	let n = e.toString(), r = n.startsWith("-");
	r && (n = n.slice(1)), n = n.padStart(t, "0");
	let [i, a] = [n.slice(0, n.length - t), n.slice(n.length - t)];
	return a = a.replace(/(0+)$/, ""), `${r ? "-" : ""}${i || "0"}${a ? `.${a}` : ""}`;
}
function qn(e, t = "wei") {
	return Kn(e, z.ether - z[t]);
}
function Jn(e, t = "wei") {
	return Kn(e, z.gwei - z[t]);
}
function Yn(e, t = 0) {
	if (!Number.isInteger(t) || t < 0) throw new $n({ decimals: t });
	if (!/^-?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(e)) throw new Qn({ value: e });
	let [n = "", r = "0"] = e.split("."), i = n.startsWith("-");
	if (i && (n = n.slice(1)), n === "" && (n = "0"), r = r.replace(/(0+)$/, ""), t === 0) r.length > 0 && Number.parseInt(r[0], 10) >= 5 && (n = `${BigInt(n) + 1n}`), r = "";
	else if (r.length > t) {
		let e = r.slice(0, t);
		if (Number.parseInt(r.slice(t, t + 1), 10) >= 5) {
			let i = Xn(e);
			i.length > t ? (r = i.slice(1), n = `${BigInt(n) + 1n}`) : r = i;
		} else r = e;
	} else r = r.padEnd(t, "0");
	return BigInt(`${i ? "-" : ""}${n}${r}`);
}
function Xn(e) {
	let t = e.split(""), n = t.length - 1;
	for (; n >= 0;) {
		let e = Number.parseInt(t[n], 10) + 1;
		if (e < 10) return t[n] = String(e), t.join("");
		t[n] = "0", n--;
	}
	return `1${t.join("")}`;
}
function Zn(e, t = "wei") {
	return Yn(e, z.ether - z[t]);
}
var Qn = class extends Error {
	constructor({ value: e }) {
		super(`Value \`${e}\` is not a valid decimal number.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Value.InvalidDecimalNumberError"
		});
	}
}, $n = class extends Error {
	constructor({ decimals: e }) {
		super(`\`decimals\` must be a non-negative integer. Got \`${e}\`.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Value.InvalidDecimalsError"
		});
	}
};
// node_modules/viem/_esm/utils/unit/formatEther.js
function er(e, t = "wei") {
	return qn(e, t);
}
// node_modules/viem/_esm/utils/unit/formatGwei.js
function B(e, t = "wei") {
	return Jn(e, t);
}
// node_modules/viem/_esm/errors/transaction.js
function V(e) {
	let t = Object.entries(e).map(([e, t]) => t === void 0 || t === !1 ? null : [e, t]).filter(Boolean), n = t.reduce((e, [t]) => Math.max(e, t.length), 0);
	return t.map(([e, t]) => `  ${`${e}:`.padEnd(n + 1)}  ${t}`).join("\n");
}
var tr = class extends i {
	constructor({ filledNonce: e, requestedNonce: t }) {
		super("The filled transaction nonce does not match the requested nonce.", {
			metaMessages: [`Requested Nonce: ${t}`, `Filled Nonce: ${e}`],
			name: "FeePayerNonceMismatchError"
		});
	}
}, nr = class extends i {
	constructor({ v: e }) {
		super(`Invalid \`v\` value "${e}". Expected 27 or 28.`, { name: "InvalidLegacyVError" });
	}
}, rr = class extends i {
	constructor({ yParity: e }) {
		super(`Invalid \`yParity\` value "${e}". Expected 0 or 1.`, { name: "InvalidYParityError" });
	}
}, ir = class extends i {
	constructor({ transaction: e }) {
		super("Cannot infer a transaction type from provided transaction.", {
			metaMessages: [
				"Provided Transaction:",
				"{",
				V(e),
				"}",
				"",
				"To infer the type, either provide:",
				"- a `type` to the Transaction, or",
				"- an EIP-1559 Transaction with `maxFeePerGas`, or",
				"- an EIP-2930 Transaction with `gasPrice` & `accessList`, or",
				"- an EIP-4844 Transaction with `blobs`, `blobVersionedHashes`, `sidecars`, or",
				"- an EIP-7702 Transaction with `authorizationList`, or",
				"- a Legacy Transaction with `gasPrice`"
			],
			name: "InvalidSerializableTransactionError"
		});
	}
}, ar = class extends i {
	constructor({ serializedType: e }) {
		super(`Serialized transaction type "${e}" is invalid.`, { name: "InvalidSerializedTransactionType" }), Object.defineProperty(this, "serializedType", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.serializedType = e;
	}
}, or = class extends i {
	constructor({ attributes: e, serializedTransaction: t, type: n }) {
		let r = Object.entries(e).map(([e, t]) => t === void 0 ? e : void 0).filter(Boolean);
		super(`Invalid serialized transaction of type "${n}" was provided.`, {
			metaMessages: [`Serialized Transaction: "${t}"`, r.length > 0 ? `Missing Attributes: ${r.join(", ")}` : ""].filter(Boolean),
			name: "InvalidSerializedTransactionError"
		}), Object.defineProperty(this, "serializedTransaction", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "type", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.serializedTransaction = t, this.type = n;
	}
}, sr = class extends i {
	constructor({ storageKey: e }) {
		super(`Size for storage key "${e}" is invalid. Expected 32 bytes. Got ${Math.floor((e.length - 2) / 2)} bytes.`, { name: "InvalidStorageKeySizeError" });
	}
}, cr = class extends i {
	constructor(e, { account: t, docsPath: n, chain: r, data: i, gas: a, gasPrice: o, maxFeePerGas: s, maxPriorityFeePerGas: c, nonce: l, to: u, value: d }) {
		let f = V({
			chain: r && `${r?.name} (id: ${r?.id})`,
			from: t?.address,
			to: u,
			value: d !== void 0 && `${er(d)} ${r?.nativeCurrency?.symbol || "ETH"}`,
			data: i,
			gas: a,
			gasPrice: o !== void 0 && `${B(o)} gwei`,
			maxFeePerGas: s !== void 0 && `${B(s)} gwei`,
			maxPriorityFeePerGas: c !== void 0 && `${B(c)} gwei`,
			nonce: l
		});
		super(e.shortMessage, {
			cause: e,
			docsPath: n,
			metaMessages: [
				...e.metaMessages ? [...e.metaMessages, " "] : [],
				"Request Arguments:",
				f
			].filter(Boolean),
			name: "TransactionExecutionError"
		}), Object.defineProperty(this, "cause", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.cause = e;
	}
}, lr = class extends i {
	constructor({ blockHash: e, blockNumber: t, blockTag: n, hash: r, index: i }) {
		let a = "Transaction";
		n && i !== void 0 && (a = `Transaction at block time "${n}" at index "${i}"`), e && i !== void 0 && (a = `Transaction at block hash "${e}" at index "${i}"`), t && i !== void 0 && (a = `Transaction at block number "${t}" at index "${i}"`), r && (a = `Transaction with hash "${r}"`), super(`${a} could not be found.`, { name: "TransactionNotFoundError" });
	}
}, ur = class extends i {
	constructor({ hash: e }) {
		super(`Transaction receipt with hash "${e}" could not be found. The Transaction may not be processed on a block yet.`, { name: "TransactionReceiptNotFoundError" });
	}
}, dr = class extends i {
	constructor({ receipt: e }) {
		super(`Transaction with hash "${e.transactionHash}" reverted.`, {
			metaMessages: [
				"The receipt marked the transaction as \"reverted\". This could mean that the function on the contract you are trying to call threw an error.",
				" ",
				"You can attempt to extract the revert reason by:",
				"- calling the `simulateContract` or `simulateCalls` Action with the `abi` and `functionName` of the contract",
				"- using the `call` Action with raw `data`"
			],
			name: "TransactionReceiptRevertedError"
		}), Object.defineProperty(this, "receipt", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.receipt = e;
	}
}, fr = class extends i {
	constructor({ hash: e }) {
		super(`Timed out while waiting for transaction with hash "${e}" to be confirmed.`, { name: "WaitForTransactionReceiptTimeoutError" });
	}
};
2n ** (8n - 1n) - 1n, 2n ** (16n - 1n) - 1n, 2n ** (24n - 1n) - 1n, 2n ** (32n - 1n) - 1n, 2n ** (40n - 1n) - 1n, 2n ** (48n - 1n) - 1n, 2n ** (56n - 1n) - 1n, 2n ** (64n - 1n) - 1n, 2n ** (72n - 1n) - 1n, 2n ** (80n - 1n) - 1n, 2n ** (88n - 1n) - 1n, 2n ** (96n - 1n) - 1n, 2n ** (104n - 1n) - 1n, 2n ** (112n - 1n) - 1n, 2n ** (120n - 1n) - 1n, 2n ** (128n - 1n) - 1n, 2n ** (136n - 1n) - 1n, 2n ** (144n - 1n) - 1n, 2n ** (152n - 1n) - 1n, 2n ** (160n - 1n) - 1n, 2n ** (168n - 1n) - 1n, 2n ** (176n - 1n) - 1n, 2n ** (184n - 1n) - 1n, 2n ** (192n - 1n) - 1n, 2n ** (200n - 1n) - 1n, 2n ** (208n - 1n) - 1n, 2n ** (216n - 1n) - 1n, 2n ** (224n - 1n) - 1n, 2n ** (232n - 1n) - 1n, 2n ** (240n - 1n) - 1n, 2n ** (248n - 1n) - 1n, 2n ** (256n - 1n) - 1n, -(2n ** (8n - 1n)), -(2n ** (16n - 1n)), -(2n ** (24n - 1n)), -(2n ** (32n - 1n)), -(2n ** (40n - 1n)), -(2n ** (48n - 1n)), -(2n ** (56n - 1n)), -(2n ** (64n - 1n)), -(2n ** (72n - 1n)), -(2n ** (80n - 1n)), -(2n ** (88n - 1n)), -(2n ** (96n - 1n)), -(2n ** (104n - 1n)), -(2n ** (112n - 1n)), -(2n ** (120n - 1n)), -(2n ** (128n - 1n)), -(2n ** (136n - 1n)), -(2n ** (144n - 1n)), -(2n ** (152n - 1n)), -(2n ** (160n - 1n)), -(2n ** (168n - 1n)), -(2n ** (176n - 1n)), -(2n ** (184n - 1n)), -(2n ** (192n - 1n)), -(2n ** (200n - 1n)), -(2n ** (208n - 1n)), -(2n ** (216n - 1n)), -(2n ** (224n - 1n)), -(2n ** (232n - 1n)), -(2n ** (240n - 1n)), -(2n ** (248n - 1n)), -(2n ** (256n - 1n));
var pr = 2n ** 256n - 1n, mr = class extends i {
	constructor({ blockNumber: e, chain: t, contract: n }) {
		super(`Chain "${t.name}" does not support contract "${n.name}".`, {
			metaMessages: ["This could be due to any of the following:", ...e && n.blockCreated && n.blockCreated > e ? [`- The contract "${n.name}" was not deployed until block ${n.blockCreated} (current block ${e}).`] : [`- The chain does not have the contract "${n.name}" configured.`]],
			name: "ChainDoesNotSupportContract"
		});
	}
}, hr = class extends i {
	constructor({ chain: e, currentChainId: t }) {
		super(`The current chain of the wallet (id: ${t}) does not match the target chain for the transaction (id: ${e.id} – ${e.name}).`, {
			metaMessages: [`Current Chain ID:  ${t}`, `Expected Chain ID: ${e.id} – ${e.name}`],
			name: "ChainMismatchError"
		});
	}
}, gr = class extends i {
	constructor() {
		super("No chain was provided to the request.\nPlease provide a chain with the `chain` argument on the Action, or by supplying a `chain` to WalletClient.", { name: "ChainNotFoundError" });
	}
}, _r = class extends i {
	constructor() {
		super("No chain was provided to the Client.", { name: "ClientChainNotConfiguredError" });
	}
}, vr = class extends i {
	constructor({ chainId: e }) {
		super(typeof e == "number" ? `Chain ID "${e}" is invalid.` : "Chain ID is invalid.", { name: "InvalidChainIdError" });
	}
}, H = class extends i {
	constructor({ cause: e, message: t } = {}) {
		let n = t?.replace("execution reverted: ", "")?.replace("execution reverted", "");
		super(`Execution reverted ${n ? `with reason: ${n}` : "for an unknown reason"}.`, {
			cause: e,
			name: "ExecutionRevertedError"
		});
	}
};
Object.defineProperty(H, "code", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: 3
}), Object.defineProperty(H, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /execution reverted|gas required exceeds allowance/
});
var U = class extends i {
	constructor({ cause: e, maxFeePerGas: t } = {}) {
		super(`The fee cap (\`maxFeePerGas\`${typeof t == "bigint" ? ` = ${B(t)} gwei` : ""}) cannot be higher than the maximum allowed value (2^256-1).`, {
			cause: e,
			name: "FeeCapTooHighError"
		});
	}
};
Object.defineProperty(U, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/
});
var yr = class extends i {
	constructor({ cause: e, maxFeePerGas: t } = {}) {
		super(`The fee cap (\`maxFeePerGas\`${typeof t == "bigint" ? ` = ${B(t)} gwei` : ""}) cannot be lower than the block base fee.`, {
			cause: e,
			name: "FeeCapTooLowError"
		});
	}
};
Object.defineProperty(yr, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /max fee per gas less than block base fee|fee cap less than block base fee|transaction is outdated/
});
var br = class extends i {
	constructor({ cause: e, nonce: t } = {}) {
		super(`Nonce provided for the transaction ${t ? `(${t}) ` : ""}is higher than the next one expected.`, {
			cause: e,
			name: "NonceTooHighError"
		});
	}
};
Object.defineProperty(br, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /nonce too high/
});
var xr = class extends i {
	constructor({ cause: e, nonce: t } = {}) {
		super([`Nonce provided for the transaction ${t ? `(${t}) ` : ""}is lower than the current nonce of the account.`, "Try increasing the nonce or find the latest nonce with `getTransactionCount`."].join("\n"), {
			cause: e,
			name: "NonceTooLowError"
		});
	}
};
Object.defineProperty(xr, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /nonce too low|transaction already imported|already known/
});
var Sr = class extends i {
	constructor({ cause: e, nonce: t } = {}) {
		super(`Nonce provided for the transaction ${t ? `(${t}) ` : ""}exceeds the maximum allowed nonce.`, {
			cause: e,
			name: "NonceMaxValueError"
		});
	}
};
Object.defineProperty(Sr, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /nonce has max value/
});
var Cr = class extends i {
	constructor({ cause: e } = {}) {
		super("The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account.", {
			cause: e,
			metaMessages: [
				"This error could arise when the account does not have enough funds to:",
				" - pay for the total gas fee,",
				" - pay for the value to send.",
				" ",
				"The cost of the transaction is calculated as `gas * gas fee + value`, where:",
				" - `gas` is the amount of gas needed for transaction to execute,",
				" - `gas fee` is the gas fee,",
				" - `value` is the amount of ether to send to the recipient."
			],
			name: "InsufficientFundsError"
		});
	}
};
Object.defineProperty(Cr, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /insufficient funds|exceeds transaction sender account balance|outoffunds/
});
var wr = class extends i {
	constructor({ cause: e, gas: t } = {}) {
		super(`The amount of gas ${t ? `(${t}) ` : ""}provided for the transaction exceeds the limit allowed for the block.`, {
			cause: e,
			name: "IntrinsicGasTooHighError"
		});
	}
};
Object.defineProperty(wr, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /intrinsic gas too high|gas limit reached/
});
var Tr = class extends i {
	constructor({ cause: e, gas: t } = {}) {
		super(`The amount of gas ${t ? `(${t}) ` : ""}provided for the transaction is too low.`, {
			cause: e,
			name: "IntrinsicGasTooLowError"
		});
	}
};
Object.defineProperty(Tr, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /intrinsic gas too low/
});
var Er = class extends i {
	constructor({ cause: e }) {
		super("The transaction type is not supported for this chain.", {
			cause: e,
			name: "TransactionTypeNotSupportedError"
		});
	}
};
Object.defineProperty(Er, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /transaction type not valid/
});
var W = class extends i {
	constructor({ cause: e, maxPriorityFeePerGas: t, maxFeePerGas: n } = {}) {
		super([`The provided tip (\`maxPriorityFeePerGas\`${typeof t == "bigint" ? ` = ${B(t)} gwei` : ""}) cannot be higher than the fee cap (\`maxFeePerGas\`${typeof n == "bigint" ? ` = ${B(n)} gwei` : ""}).`].join("\n"), {
			cause: e,
			name: "TipAboveFeeCapError"
		});
	}
};
Object.defineProperty(W, "nodeMessage", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: /max priority fee per gas higher than max fee per gas|tip higher than fee cap/
});
var Dr = class extends i {
	constructor({ cause: e }) {
		super(`An error occurred while executing: ${e?.shortMessage}`, {
			cause: e,
			name: "UnknownNodeError"
		});
	}
}, Or = (e) => e;
function kr(e) {
	if (e?.reason) return e.reason;
	if (typeof DOMException == "function") return new DOMException("This operation was aborted", "AbortError");
	let t = /* @__PURE__ */ Error("This operation was aborted");
	return t.name = "AbortError", t;
}
function Ar(e) {
	return typeof e == "object" && !!e && "name" in e && e.name === "AbortError";
}
var jr = (e) => {
	try {
		let t = new URL(e);
		return !t.username && !t.password ? e : (t.username = "", t.password = "", t.toString());
	} catch {
		return e;
	}
}, Mr = class extends i {
	constructor({ body: e, cause: t, details: n, headers: r, status: i, url: a }) {
		super("HTTP request failed.", {
			cause: t,
			details: n,
			metaMessages: [
				i && `Status: ${i}`,
				`URL: ${jr(a)}`,
				e && `Request body: ${R(e)}`
			].filter(Boolean),
			name: "HttpRequestError"
		}), Object.defineProperty(this, "body", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "headers", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "status", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "url", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.body = e, this.headers = r, this.status = i, this.url = a;
	}
}, Nr = class extends i {
	constructor({ maxSize: e, size: t }) {
		super("HTTP response body exceeded the size limit.", {
			metaMessages: [`Max: ${e} bytes`, `Received: ${t} bytes`],
			name: "ResponseBodyTooLargeError"
		}), Object.defineProperty(this, "maxSize", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "size", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.maxSize = e, this.size = t;
	}
}, Pr = class extends i {
	constructor({ body: e, error: t, headers: n, status: r, url: i }) {
		super("RPC Request failed.", {
			cause: t,
			details: t.message,
			metaMessages: [
				r && `Status: ${r}`,
				`URL: ${jr(i)}`,
				`Request body: ${R(e)}`
			].filter(Boolean),
			name: "RpcRequestError"
		}), Object.defineProperty(this, "code", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "data", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "headers", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "status", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "url", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.code = t.code, this.data = t.data, this.headers = n, this.status = r, this.url = i;
	}
}, Fr = class extends i {
	constructor({ body: e, url: t }) {
		super("The request took too long to respond.", {
			details: "The request timed out.",
			metaMessages: [`URL: ${jr(t)}`, `Request body: ${R(e)}`],
			name: "TimeoutError"
		}), Object.defineProperty(this, "url", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.url = t;
	}
}, Ir = "0.1.1";
// node_modules/viem/node_modules/ox/_esm/core/internal/errors.js
function Lr() {
	return Ir;
}
function Rr(e) {
	if (!e) return "";
	let t = Object.entries(e).map(([e, t]) => t === void 0 || t === !1 ? null : [e, t]).filter(Boolean), n = t.reduce((e, [t]) => Math.max(e, t.length), 0);
	return t.map(([e, t]) => `  ${`${e}:`.padEnd(n + 1)}  ${t}`).join("\n");
}
// node_modules/viem/node_modules/ox/_esm/core/Errors.js
var G = class e extends Error {
	static setStaticOptions(t) {
		e.prototype.docsOrigin = t.docsOrigin, e.prototype.showVersion = t.showVersion, e.prototype.version = t.version;
	}
	constructor(t, n = {}) {
		let r = (() => {
			if (n.cause instanceof e) {
				if (n.cause.details) return n.cause.details;
				if (n.cause.shortMessage) return n.cause.shortMessage;
			}
			return n.cause && "details" in n.cause && typeof n.cause.details == "string" ? n.cause.details : n.cause?.message ? n.cause.message : n.details;
		})(), i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = n.docsOrigin ?? e.prototype.docsOrigin, o = `${a}${i ?? ""}`, s = !!(n.version ?? e.prototype.showVersion), c = n.version ?? e.prototype.version, l = [
			t || "An error occurred.",
			...n.metaMessages ? ["", ...n.metaMessages] : [],
			...r || i || s ? [
				"",
				r ? `Details: ${r}` : void 0,
				i ? `See: ${o}` : void 0,
				s ? `Version: ${c}` : void 0
			] : []
		].filter((e) => typeof e == "string").join("\n");
		super(l, n.cause ? { cause: n.cause } : void 0), Object.defineProperty(this, "details", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docs", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "docsOrigin", {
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
		}), Object.defineProperty(this, "showVersion", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "version", {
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
		}), this.cause = n.cause, this.details = r, this.docs = o, this.docsOrigin = a, this.docsPath = i, this.shortMessage = t, this.showVersion = s, this.version = c;
	}
	walk(e) {
		return zr(this, e);
	}
};
Object.defineProperty(G, "defaultStaticOptions", {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: {
		docsOrigin: "https://oxlib.sh",
		showVersion: !1,
		version: `ox@${Lr()}`
	}
}), G.setStaticOptions(G.defaultStaticOptions);
function zr(e, t) {
	return t?.(e) ? e : e && typeof e == "object" && "cause" in e && e.cause ? zr(e.cause, t) : t ? null : e;
}
// node_modules/viem/node_modules/ox/_esm/core/internal/bytes.js
function K(e, t) {
	if (X(e) > t) throw new _i({
		givenSize: X(e),
		maxSize: t
	});
}
function Br(e, t) {
	if (typeof t == "number" && t > 0 && t > X(e) - 1) throw new vi({
		offset: t,
		position: "start",
		size: X(e)
	});
}
function Vr(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && X(e) !== n - t) throw new vi({
		offset: n,
		position: "end",
		size: X(e)
	});
}
var q = {
	zero: 48,
	nine: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function Hr(e) {
	if (e >= q.zero && e <= q.nine) return e - q.zero;
	if (e >= q.A && e <= q.F) return e - (q.A - 10);
	if (e >= q.a && e <= q.f) return e - (q.a - 10);
}
function Ur(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	if (e.length > r) throw new yi({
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
function Wr(e, t = {}) {
	let { dir: n = "left" } = t, r = e, i = 0;
	for (let e = 0; e < r.length - 1 && r[n === "left" ? e : r.length - e - 1].toString() === "0"; e++) i++;
	return r = n === "left" ? r.slice(i) : r.slice(0, r.length - i), r;
}
// node_modules/viem/node_modules/ox/_esm/core/internal/hex.js
function J(e, t) {
	if ($(e) > t) throw new Hi({
		givenSize: $(e),
		maxSize: t
	});
}
function Gr(e, t) {
	if (typeof t == "number" && t > 0 && t > $(e) - 1) throw new Ui({
		offset: t,
		position: "start",
		size: $(e)
	});
}
function Kr(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && $(e) !== n - t) throw new Ui({
		offset: n,
		position: "end",
		size: $(e)
	});
}
function qr(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	let i = e.replace("0x", "");
	if (i.length > r * 2) throw new Wi({
		size: Math.ceil(i.length / 2),
		targetSize: r,
		type: "Hex"
	});
	return `0x${i[n === "right" ? "padEnd" : "padStart"](r * 2, "0")}`;
}
function Jr(e, t = {}) {
	let { dir: n = "left" } = t, r = e.replace("0x", ""), i = 0;
	for (let e = 0; e < r.length - 1 && r[n === "left" ? e : r.length - e - 1].toString() === "0"; e++) i++;
	return r = n === "left" ? r.slice(i) : r.slice(0, r.length - i), r === "0" ? "0x" : n === "right" && r.length % 2 == 1 ? `0x${r}0` : `0x${r}`;
}
// node_modules/viem/node_modules/ox/_esm/core/Json.js
var Yr = "#__bigint";
function Xr(e, t, n) {
	return JSON.stringify(e, (e, n) => typeof t == "function" ? t(e, n) : typeof n == "bigint" ? n.toString() + Yr : n, n);
}
// node_modules/viem/node_modules/ox/_esm/core/Bytes.js
var Zr = /*#__PURE__*/ new TextDecoder(), Qr = /*#__PURE__*/ new TextEncoder();
function $r(e) {
	if (!(e instanceof Uint8Array) && (!e || typeof e != "object" || !("BYTES_PER_ELEMENT" in e) || e.BYTES_PER_ELEMENT !== 1 || e.constructor.name !== "Uint8Array")) throw new gi(e);
}
function ei(...e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function ti(e) {
	return e instanceof Uint8Array ? e : typeof e == "string" ? Y(e) : ni(e);
}
function ni(e) {
	return e instanceof Uint8Array ? e : new Uint8Array(e);
}
function Y(e, t = {}) {
	let { size: n } = t, r = e;
	n && (J(e, n), r = Ai(e, n));
	let i = r.slice(2);
	i.length % 2 && (i = `0${i}`);
	let a = i.length / 2, o = new Uint8Array(a);
	for (let e = 0, t = 0; e < a; e++) {
		let n = Hr(i.charCodeAt(t++)), r = Hr(i.charCodeAt(t++));
		if (n === void 0 || r === void 0) throw new G(`Invalid byte sequence ("${i[t - 2]}${i[t - 1]}" in "${i}").`);
		o[e] = n << 4 | r;
	}
	return o;
}
function ri(e, t = {}) {
	let { size: n } = t, r = Qr.encode(e);
	return typeof n == "number" ? (K(r, n), ai(r, n)) : r;
}
function ii(e, t) {
	return b(e, t);
}
function ai(e, t) {
	return Ur(e, {
		dir: "right",
		size: t
	});
}
function oi(e) {
	return crypto.getRandomValues(new Uint8Array(e));
}
function X(e) {
	return e.length;
}
function si(e, t, n, r = {}) {
	let { strict: i } = r;
	Br(e, t);
	let a = e.slice(t, n);
	return i && Vr(a, t, n), a;
}
function ci(e, t = {}) {
	let { size: n } = t;
	return n !== void 0 && K(e, n), Pi(Z(e, t), t);
}
function li(e, t = {}) {
	let { size: n } = t, r = e;
	if (n !== void 0 && (K(r, n), r = fi(r)), r.length > 1 || r[0] > 1) throw new hi(r);
	return !!r[0];
}
function ui(e, t = {}) {
	let { size: n } = t;
	return n !== void 0 && K(e, n), Fi(Z(e, t), t);
}
function di(e, t = {}) {
	let { size: n } = t, r = e;
	return n !== void 0 && (K(r, n), r = pi(r)), Zr.decode(r);
}
function fi(e) {
	return Wr(e, { dir: "left" });
}
function pi(e) {
	return Wr(e, { dir: "right" });
}
function mi(e) {
	try {
		return $r(e), !0;
	} catch {
		return !1;
	}
}
var hi = class extends G {
	constructor(e) {
		super(`Bytes value \`${e}\` is not a valid boolean.`, { metaMessages: ["The bytes array must contain a single byte of either a `0` or `1` value."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.InvalidBytesBooleanError"
		});
	}
}, gi = class extends G {
	constructor(e) {
		super(`Value \`${typeof e == "object" ? Xr(e) : e}\` of type \`${typeof e}\` is an invalid Bytes value.`, { metaMessages: ["Bytes values must be of type `Bytes`."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.InvalidBytesTypeError"
		});
	}
}, _i = class extends G {
	constructor({ givenSize: e, maxSize: t }) {
		super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.SizeOverflowError"
		});
	}
}, vi = class extends G {
	constructor({ offset: e, position: t, size: n }) {
		super(`Slice ${t === "start" ? "starting" : "ending"} at offset \`${e}\` is out-of-bounds (size: \`${n}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.SliceOffsetOutOfBoundsError"
		});
	}
}, yi = class extends G {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Bytes.SizeExceedsPaddingSizeError"
		});
	}
}, bi = /*#__PURE__*/ new TextEncoder(), xi = /*#__PURE__*/ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")), Si = /^0x[0-9a-fA-F]*$/;
function Ci(e, t = {}) {
	let { even: n = !1, strict: r = !1 } = t;
	if (!e || typeof e != "string") throw new zi(e);
	if (r && !Si.test(e) || !e.startsWith("0x")) throw new Bi(e);
	if (n && e.length % 2 != 0) throw new Vi(e);
}
function wi(...e) {
	return `0x${e.reduce((e, t) => e + t.replace("0x", ""), "")}`;
}
function Ti(e) {
	return e instanceof Uint8Array ? Z(e) : Array.isArray(e) ? Z(new Uint8Array(e)) : e;
}
function Ei(e, t = {}) {
	let n = `0x${Number(e)}`;
	return typeof t.size == "number" ? (J(n, t.size), ki(n, t.size)) : n;
}
function Z(e, t = {}) {
	let n = "";
	for (let t = 0; t < e.length; t++) n += xi[e[t]];
	let r = `0x${n}`;
	return typeof t.size == "number" ? (J(r, t.size), Ai(r, t.size)) : r;
}
function Q(e, t = {}) {
	let { signed: n, size: r } = t, i = BigInt(e), a;
	r ? a = n ? (1n << BigInt(r) * 8n - 1n) - 1n : 2n ** (BigInt(r) * 8n) - 1n : typeof e == "number" && (a = BigInt(2 ** 53 - 1));
	let o = typeof a == "bigint" && n ? -a - 1n : 0;
	if (a && i > a || i < o) {
		let t = typeof e == "bigint" ? "n" : "";
		throw new Ri({
			max: a ? `${a}${t}` : void 0,
			min: `${o}${t}`,
			signed: n,
			size: r,
			value: `${e}${t}`
		});
	}
	let s = `0x${(n && i < 0 ? BigInt.asUintN(r * 8, BigInt(i)) : i).toString(16)}`;
	return r ? ki(s, r) : s;
}
function Di(e, t = {}) {
	return Z(bi.encode(e), t);
}
function Oi(e, t) {
	return b(Y(e), Y(t));
}
function ki(e, t) {
	return qr(e, {
		dir: "left",
		size: t
	});
}
function Ai(e, t) {
	return qr(e, {
		dir: "right",
		size: t
	});
}
function ji(e) {
	return Z(oi(e));
}
function Mi(e, t, n, r = {}) {
	let { strict: i } = r;
	Gr(e, t);
	let a = `0x${e.replace("0x", "").slice((t ?? 0) * 2, (n ?? e.length) * 2)}`;
	return i && Kr(a, t, n), a;
}
function $(e) {
	return Math.ceil((e.length - 2) / 2);
}
function Ni(e) {
	return Jr(e, { dir: "left" });
}
function Pi(e, t = {}) {
	let { signed: n } = t;
	t.size && J(e, t.size);
	let r = BigInt(e);
	if (!n) return r;
	let i = (e.length - 2) / 2, a = (1n << BigInt(i) * 8n) - 1n;
	return r <= a >> 1n ? r : r - a - 1n;
}
function Fi(e, t = {}) {
	let { signed: n, size: r } = t;
	return Number(!n && !r ? e : Pi(e, t));
}
function Ii(e, t = {}) {
	let { size: n } = t, r = Y(e);
	return n && (K(r, n), r = pi(r)), new TextDecoder().decode(r);
}
function Li(e, t = {}) {
	let { even: n = !1, strict: r = !1 } = t;
	try {
		return Ci(e, {
			even: n,
			strict: r
		}), !0;
	} catch {
		return !1;
	}
}
var Ri = class extends G {
	constructor({ max: e, min: t, signed: n, size: r, value: i }) {
		super(`Number \`${i}\` is not in safe${r ? ` ${r * 8}-bit` : ""}${n ? " signed" : " unsigned"} integer range ${e ? `(\`${t}\` to \`${e}\`)` : `(above \`${t}\`)`}`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.IntegerOutOfRangeError"
		});
	}
}, zi = class extends G {
	constructor(e) {
		super(`Value \`${typeof e == "object" ? Xr(e) : e}\` of type \`${typeof e}\` is an invalid hex type.`, { metaMessages: ["Hex types must be represented as `\"0x${string}\"`."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.InvalidHexTypeError"
		});
	}
}, Bi = class extends G {
	constructor(e) {
		super(`Value \`${e}\` is an invalid hex value.`, { metaMessages: ["Hex values must start with `\"0x\"` and contain only hexadecimal characters (0-9, a-f, A-F)."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.InvalidHexValueError"
		});
	}
}, Vi = class extends G {
	constructor(e) {
		super(`Hex value \`"${e}"\` is an odd length (${e.length - 2} nibbles).`, { metaMessages: ["It must be an even length."] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.InvalidLengthError"
		});
	}
}, Hi = class extends G {
	constructor({ givenSize: e, maxSize: t }) {
		super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SizeOverflowError"
		});
	}
}, Ui = class extends G {
	constructor({ offset: e, position: t, size: n }) {
		super(`Slice ${t === "start" ? "starting" : "ending"} at offset \`${e}\` is out-of-bounds (size: \`${n}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SliceOffsetOutOfBoundsError"
		});
	}
}, Wi = class extends G {
	constructor({ size: e, targetSize: t, type: n }) {
		super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Hex.SizeExceedsPaddingSizeError"
		});
	}
};
// node_modules/viem/node_modules/ox/_esm/core/Withdrawal.js
function Gi(e) {
	return {
		address: e.address,
		amount: Q(e.amount),
		index: Q(e.index),
		validatorIndex: Q(e.validatorIndex)
	};
}
// node_modules/viem/node_modules/ox/_esm/core/BlockOverrides.js
function Ki(e) {
	return {
		...typeof e.baseFeePerGas == "bigint" && { baseFeePerGas: Q(e.baseFeePerGas) },
		...typeof e.blobBaseFee == "bigint" && { blobBaseFee: Q(e.blobBaseFee) },
		...typeof e.feeRecipient == "string" && { feeRecipient: e.feeRecipient },
		...typeof e.gasLimit == "bigint" && { gasLimit: Q(e.gasLimit) },
		...typeof e.number == "bigint" && { number: Q(e.number) },
		...typeof e.prevRandao == "bigint" && { prevRandao: Q(e.prevRandao) },
		...typeof e.time == "bigint" && { time: Q(e.time) },
		...e.withdrawals && { withdrawals: e.withdrawals.map(Gi) }
	};
}
// node_modules/viem/_esm/constants/abis.js
var qi = [
	{
		inputs: [{
			components: [
				{
					name: "target",
					type: "address"
				},
				{
					name: "allowFailure",
					type: "bool"
				},
				{
					name: "callData",
					type: "bytes"
				}
			],
			name: "calls",
			type: "tuple[]"
		}],
		name: "aggregate3",
		outputs: [{
			components: [{
				name: "success",
				type: "bool"
			}, {
				name: "returnData",
				type: "bytes"
			}],
			name: "returnData",
			type: "tuple[]"
		}],
		stateMutability: "view",
		type: "function"
	},
	{
		inputs: [{
			name: "addr",
			type: "address"
		}],
		name: "getEthBalance",
		outputs: [{
			name: "balance",
			type: "uint256"
		}],
		stateMutability: "view",
		type: "function"
	},
	{
		inputs: [],
		name: "getCurrentBlockTimestamp",
		outputs: [{
			internalType: "uint256",
			name: "timestamp",
			type: "uint256"
		}],
		stateMutability: "view",
		type: "function"
	}
], Ji = [{
	name: "query",
	type: "function",
	stateMutability: "view",
	inputs: [{
		type: "tuple[]",
		name: "queries",
		components: [
			{
				type: "address",
				name: "sender"
			},
			{
				type: "string[]",
				name: "urls"
			},
			{
				type: "bytes",
				name: "data"
			}
		]
	}],
	outputs: [{
		type: "bool[]",
		name: "failures"
	}, {
		type: "bytes[]",
		name: "responses"
	}]
}, {
	name: "HttpError",
	type: "error",
	inputs: [{
		type: "uint16",
		name: "status"
	}, {
		type: "string",
		name: "message"
	}]
}], Yi = [
	{
		inputs: [{
			name: "dns",
			type: "bytes"
		}],
		name: "DNSDecodingFailed",
		type: "error"
	},
	{
		inputs: [{
			name: "ens",
			type: "string"
		}],
		name: "DNSEncodingFailed",
		type: "error"
	},
	{
		inputs: [],
		name: "EmptyAddress",
		type: "error"
	},
	{
		inputs: [{
			name: "status",
			type: "uint16"
		}, {
			name: "message",
			type: "string"
		}],
		name: "HttpError",
		type: "error"
	},
	{
		inputs: [],
		name: "InvalidBatchGatewayResponse",
		type: "error"
	},
	{
		inputs: [{
			name: "errorData",
			type: "bytes"
		}],
		name: "ResolverError",
		type: "error"
	},
	{
		inputs: [{
			name: "name",
			type: "bytes"
		}, {
			name: "resolver",
			type: "address"
		}],
		name: "ResolverNotContract",
		type: "error"
	},
	{
		inputs: [{
			name: "name",
			type: "bytes"
		}],
		name: "ResolverNotFound",
		type: "error"
	},
	{
		inputs: [{
			name: "primary",
			type: "string"
		}, {
			name: "primaryAddress",
			type: "bytes"
		}],
		name: "ReverseAddressMismatch",
		type: "error"
	},
	{
		inputs: [{
			internalType: "bytes4",
			name: "selector",
			type: "bytes4"
		}],
		name: "UnsupportedResolverProfile",
		type: "error"
	}
], Xi = [...Yi, {
	name: "resolveWithGateways",
	type: "function",
	stateMutability: "view",
	inputs: [
		{
			name: "name",
			type: "bytes"
		},
		{
			name: "data",
			type: "bytes"
		},
		{
			name: "gateways",
			type: "string[]"
		}
	],
	outputs: [{
		name: "",
		type: "bytes"
	}, {
		name: "address",
		type: "address"
	}]
}], Zi = [...Yi, {
	name: "reverseWithGateways",
	type: "function",
	stateMutability: "view",
	inputs: [
		{
			type: "bytes",
			name: "reverseName"
		},
		{
			type: "uint256",
			name: "coinType"
		},
		{
			type: "string[]",
			name: "gateways"
		}
	],
	outputs: [
		{
			type: "string",
			name: "resolvedName"
		},
		{
			type: "address",
			name: "resolver"
		},
		{
			type: "address",
			name: "reverseResolver"
		}
	]
}], Qi = [{
	name: "text",
	type: "function",
	stateMutability: "view",
	inputs: [{
		name: "name",
		type: "bytes32"
	}, {
		name: "key",
		type: "string"
	}],
	outputs: [{
		name: "",
		type: "string"
	}]
}], $i = [{
	name: "addr",
	type: "function",
	stateMutability: "view",
	inputs: [{
		name: "name",
		type: "bytes32"
	}],
	outputs: [{
		name: "",
		type: "address"
	}]
}, {
	name: "addr",
	type: "function",
	stateMutability: "view",
	inputs: [{
		name: "name",
		type: "bytes32"
	}, {
		name: "coinType",
		type: "uint256"
	}],
	outputs: [{
		name: "",
		type: "bytes"
	}]
}], ea = [{
	name: "isValidSignature",
	type: "function",
	stateMutability: "view",
	inputs: [{
		name: "hash",
		type: "bytes32"
	}, {
		name: "signature",
		type: "bytes"
	}],
	outputs: [{
		name: "",
		type: "bytes4"
	}]
}], ta = [{
	inputs: [
		{
			name: "_signer",
			type: "address"
		},
		{
			name: "_hash",
			type: "bytes32"
		},
		{
			name: "_signature",
			type: "bytes"
		}
	],
	stateMutability: "nonpayable",
	type: "constructor"
}, {
	inputs: [
		{
			name: "_signer",
			type: "address"
		},
		{
			name: "_hash",
			type: "bytes32"
		},
		{
			name: "_signature",
			type: "bytes"
		}
	],
	outputs: [{ type: "bool" }],
	stateMutability: "nonpayable",
	type: "function",
	name: "isValidSig"
}], na = [
	{
		type: "event",
		name: "Approval",
		inputs: [
			{
				indexed: !0,
				name: "owner",
				type: "address"
			},
			{
				indexed: !0,
				name: "spender",
				type: "address"
			},
			{
				indexed: !1,
				name: "value",
				type: "uint256"
			}
		]
	},
	{
		type: "event",
		name: "Transfer",
		inputs: [
			{
				indexed: !0,
				name: "from",
				type: "address"
			},
			{
				indexed: !0,
				name: "to",
				type: "address"
			},
			{
				indexed: !1,
				name: "value",
				type: "uint256"
			}
		]
	},
	{
		type: "function",
		name: "allowance",
		stateMutability: "view",
		inputs: [{
			name: "owner",
			type: "address"
		}, {
			name: "spender",
			type: "address"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		type: "function",
		name: "approve",
		stateMutability: "nonpayable",
		inputs: [{
			name: "spender",
			type: "address"
		}, {
			name: "amount",
			type: "uint256"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		type: "function",
		name: "balanceOf",
		stateMutability: "view",
		inputs: [{
			name: "account",
			type: "address"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		type: "function",
		name: "decimals",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint8" }]
	},
	{
		type: "function",
		name: "name",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		type: "function",
		name: "symbol",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		type: "function",
		name: "totalSupply",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		type: "function",
		name: "transfer",
		stateMutability: "nonpayable",
		inputs: [{
			name: "recipient",
			type: "address"
		}, {
			name: "amount",
			type: "uint256"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		type: "function",
		name: "transferFrom",
		stateMutability: "nonpayable",
		inputs: [
			{
				name: "sender",
				type: "address"
			},
			{
				name: "recipient",
				type: "address"
			},
			{
				name: "amount",
				type: "uint256"
			}
		],
		outputs: [{ type: "bool" }]
	}
], ra = "0x608060405234801561001057600080fd5b5060405161018e38038061018e83398101604081905261002f91610124565b6000808351602085016000f59050803b61004857600080fd5b6000808351602085016000855af16040513d6000823e81610067573d81fd5b3d81f35b634e487b7160e01b600052604160045260246000fd5b600082601f83011261009257600080fd5b81516001600160401b038111156100ab576100ab61006b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156100d9576100d961006b565b6040528181528382016020018510156100f157600080fd5b60005b82811015610110576020818601810151838301820152016100f4565b506000918101602001919091529392505050565b6000806040838503121561013757600080fd5b82516001600160401b0381111561014d57600080fd5b61015985828601610081565b602085015190935090506001600160401b0381111561017757600080fd5b61018385828601610081565b915050925092905056fe", ia = "0x608060405234801561001057600080fd5b506040516102c03803806102c083398101604081905261002f916101e6565b836001600160a01b03163b6000036100e457600080836001600160a01b03168360405161005c9190610270565b6000604051808303816000865af19150503d8060008114610099576040519150601f19603f3d011682016040523d82523d6000602084013e61009e565b606091505b50915091508115806100b857506001600160a01b0386163b155b156100e1578060405163101bb98d60e01b81526004016100d8919061028c565b60405180910390fd5b50505b6000808451602086016000885af16040513d6000823e81610103573d81fd5b3d81f35b80516001600160a01b038116811461011e57600080fd5b919050565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561015457818101518382015260200161013c565b50506000910152565b600082601f83011261016e57600080fd5b81516001600160401b0381111561018757610187610123565b604051601f8201601f19908116603f011681016001600160401b03811182821017156101b5576101b5610123565b6040528181528382016020018510156101cd57600080fd5b6101de826020830160208701610139565b949350505050565b600080600080608085870312156101fc57600080fd5b61020585610107565b60208601519094506001600160401b0381111561022157600080fd5b61022d8782880161015d565b93505061023c60408601610107565b60608601519092506001600160401b0381111561025857600080fd5b6102648782880161015d565b91505092959194509250565b60008251610282818460208701610139565b9190910192915050565b60208152600082518060208401526102ab816040850160208701610139565b601f01601f1916919091016040019291505056fe", aa = "0x608060405234801561001057600080fd5b5060405161069438038061069483398101604081905261002f9161051e565b600061003c848484610048565b9050806000526001601ff35b60007f64926492649264926492649264926492649264926492649264926492649264926100748361040c565b036101e7576000606080848060200190518101906100929190610577565b60405192955090935091506000906001600160a01b038516906100b69085906105dd565b6000604051808303816000865af19150503d80600081146100f3576040519150601f19603f3d011682016040523d82523d6000602084013e6100f8565b606091505b50509050876001600160a01b03163b60000361016057806101605760405162461bcd60e51b815260206004820152601e60248201527f5369676e617475726556616c696461746f723a206465706c6f796d656e74000060448201526064015b60405180910390fd5b604051630b135d3f60e11b808252906001600160a01b038a1690631626ba7e90610190908b9087906004016105f9565b602060405180830381865afa1580156101ad573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906101d19190610633565b6001600160e01b03191614945050505050610405565b6001600160a01b0384163b1561027a57604051630b135d3f60e11b808252906001600160a01b03861690631626ba7e9061022790879087906004016105f9565b602060405180830381865afa158015610244573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906102689190610633565b6001600160e01b031916149050610405565b81516041146102df5760405162461bcd60e51b815260206004820152603a602482015260008051602061067483398151915260448201527f3a20696e76616c6964207369676e6174757265206c656e6774680000000000006064820152608401610157565b6102e7610425565b5060208201516040808401518451859392600091859190811061030c5761030c61065d565b016020015160f81c9050601b811480159061032b57508060ff16601c14155b1561038c5760405162461bcd60e51b815260206004820152603b602482015260008051602061067483398151915260448201527f3a20696e76616c6964207369676e617475726520762076616c756500000000006064820152608401610157565b60408051600081526020810180835289905260ff83169181019190915260608101849052608081018390526001600160a01b0389169060019060a0016020604051602081039080840390855afa1580156103ea573d6000803e3d6000fd5b505050602060405103516001600160a01b0316149450505050505b9392505050565b600060208251101561041d57600080fd5b508051015190565b60405180606001604052806003906020820280368337509192915050565b6001600160a01b038116811461045857600080fd5b50565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561048c578181015183820152602001610474565b50506000910152565b600082601f8301126104a657600080fd5b81516001600160401b038111156104bf576104bf61045b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156104ed576104ed61045b565b60405281815283820160200185101561050557600080fd5b610516826020830160208701610471565b949350505050565b60008060006060848603121561053357600080fd5b835161053e81610443565b6020850151604086015191945092506001600160401b0381111561056157600080fd5b61056d86828701610495565b9150509250925092565b60008060006060848603121561058c57600080fd5b835161059781610443565b60208501519093506001600160401b038111156105b357600080fd5b6105bf86828701610495565b604086015190935090506001600160401b0381111561056157600080fd5b600082516105ef818460208701610471565b9190910192915050565b828152604060208201526000825180604084015261061e816060850160208701610471565b601f01601f1916919091016060019392505050565b60006020828403121561064557600080fd5b81516001600160e01b03198116811461040557600080fd5b634e487b7160e01b600052603260045260246000fdfe5369676e617475726556616c696461746f72237265636f7665725369676e6572", oa = "0x608060405234801561001057600080fd5b506115b9806100206000396000f3fe6080604052600436106100f35760003560e01c80634d2301cc1161008a578063a8b0574e11610059578063a8b0574e14610325578063bce38bd714610350578063c3077fa914610380578063ee82ac5e146103b2576100f3565b80634d2301cc1461026257806372425d9d1461029f57806382ad56cb146102ca57806386d516e8146102fa576100f3565b80633408e470116100c65780633408e470146101af578063399542e9146101da5780633e64a6961461020c57806342cbb15c14610237576100f3565b80630f28c97d146100f8578063174dea7114610123578063252dba421461015357806327e86d6e14610184575b600080fd5b34801561010457600080fd5b5061010d6103ef565b60405161011a9190610c0a565b60405180910390f35b61013d60048036038101906101389190610c94565b6103f7565b60405161014a9190610e94565b60405180910390f35b61016d60048036038101906101689190610f0c565b610615565b60405161017b92919061101b565b60405180910390f35b34801561019057600080fd5b506101996107ab565b6040516101a69190611064565b60405180910390f35b3480156101bb57600080fd5b506101c46107b7565b6040516101d19190610c0a565b60405180910390f35b6101f460048036038101906101ef91906110ab565b6107bf565b6040516102039392919061110b565b60405180910390f35b34801561021857600080fd5b506102216107e1565b60405161022e9190610c0a565b60405180910390f35b34801561024357600080fd5b5061024c6107e9565b6040516102599190610c0a565b60405180910390f35b34801561026e57600080fd5b50610289600480360381019061028491906111a7565b6107f1565b6040516102969190610c0a565b60405180910390f35b3480156102ab57600080fd5b506102b4610812565b6040516102c19190610c0a565b60405180910390f35b6102e460048036038101906102df919061122a565b61081a565b6040516102f19190610e94565b60405180910390f35b34801561030657600080fd5b5061030f6109e4565b60405161031c9190610c0a565b60405180910390f35b34801561033157600080fd5b5061033a6109ec565b6040516103479190611286565b60405180910390f35b61036a600480360381019061036591906110ab565b6109f4565b6040516103779190610e94565b60405180910390f35b61039a60048036038101906103959190610f0c565b610ba6565b6040516103a99392919061110b565b60405180910390f35b3480156103be57600080fd5b506103d960048036038101906103d491906112cd565b610bca565b6040516103e69190611064565b60405180910390f35b600042905090565b60606000808484905090508067ffffffffffffffff81111561041c5761041b6112fa565b5b60405190808252806020026020018201604052801561045557816020015b610442610bd5565b81526020019060019003908161043a5790505b5092503660005b828110156105c957600085828151811061047957610478611329565b5b6020026020010151905087878381811061049657610495611329565b5b90506020028101906104a89190611367565b925060008360400135905080860195508360000160208101906104cb91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16818580606001906104f2919061138f565b604051610500929190611431565b60006040518083038185875af1925050503d806000811461053d576040519150601f19603f3d011682016040523d82523d6000602084013e610542565b606091505b5083600001846020018290528215151515815250505081516020850135176105bc577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260846000fd5b826001019250505061045c565b5082341461060c576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610603906114a7565b60405180910390fd5b50505092915050565b6000606043915060008484905090508067ffffffffffffffff81111561063e5761063d6112fa565b5b60405190808252806020026020018201604052801561067157816020015b606081526020019060019003908161065c5790505b5091503660005b828110156107a157600087878381811061069557610694611329565b5b90506020028101906106a791906114c7565b92508260000160208101906106bc91906111a7565b73ffffffffffffffffffffffffffffffffffffffff168380602001906106e2919061138f565b6040516106f0929190611431565b6000604051808303816000865af19150503d806000811461072d576040519150601f19603f3d011682016040523d82523d6000602084013e610732565b606091505b5086848151811061074657610745611329565b5b60200260200101819052819250505080610795576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161078c9061153b565b60405180910390fd5b81600101915050610678565b5050509250929050565b60006001430340905090565b600046905090565b6000806060439250434091506107d68686866109f4565b905093509350939050565b600048905090565b600043905090565b60008173ffffffffffffffffffffffffffffffffffffffff16319050919050565b600044905090565b606060008383905090508067ffffffffffffffff81111561083e5761083d6112fa565b5b60405190808252806020026020018201604052801561087757816020015b610864610bd5565b81526020019060019003908161085c5790505b5091503660005b828110156109db57600084828151811061089b5761089a611329565b5b602002602001015190508686838181106108b8576108b7611329565b5b90506020028101906108ca919061155b565b92508260000160208101906108df91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060400190610905919061138f565b604051610913929190611431565b6000604051808303816000865af19150503d8060008114610950576040519150601f19603f3d011682016040523d82523d6000602084013e610955565b606091505b5082600001836020018290528215151515815250505080516020840135176109cf577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260646000fd5b8160010191505061087e565b50505092915050565b600045905090565b600041905090565b606060008383905090508067ffffffffffffffff811115610a1857610a176112fa565b5b604051908082528060200260200182016040528015610a5157816020015b610a3e610bd5565b815260200190600190039081610a365790505b5091503660005b82811015610b9c576000848281518110610a7557610a74611329565b5b60200260200101519050868683818110610a9257610a91611329565b5b9050602002810190610aa491906114c7565b9250826000016020810190610ab991906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060200190610adf919061138f565b604051610aed929190611431565b6000604051808303816000865af19150503d8060008114610b2a576040519150601f19603f3d011682016040523d82523d6000602084013e610b2f565b606091505b508260000183602001829052821515151581525050508715610b90578060000151610b8f576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610b869061153b565b60405180910390fd5b5b81600101915050610a58565b5050509392505050565b6000806060610bb7600186866107bf565b8093508194508295505050509250925092565b600081409050919050565b6040518060400160405280600015158152602001606081525090565b6000819050919050565b610c0481610bf1565b82525050565b6000602082019050610c1f6000830184610bfb565b92915050565b600080fd5b600080fd5b600080fd5b600080fd5b600080fd5b60008083601f840112610c5457610c53610c2f565b5b8235905067ffffffffffffffff811115610c7157610c70610c34565b5b602083019150836020820283011115610c8d57610c8c610c39565b5b9250929050565b60008060208385031215610cab57610caa610c25565b5b600083013567ffffffffffffffff811115610cc957610cc8610c2a565b5b610cd585828601610c3e565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b60008115159050919050565b610d2281610d0d565b82525050565b600081519050919050565b600082825260208201905092915050565b60005b83811015610d62578082015181840152602081019050610d47565b83811115610d71576000848401525b50505050565b6000601f19601f8301169050919050565b6000610d9382610d28565b610d9d8185610d33565b9350610dad818560208601610d44565b610db681610d77565b840191505092915050565b6000604083016000830151610dd96000860182610d19565b5060208301518482036020860152610df18282610d88565b9150508091505092915050565b6000610e0a8383610dc1565b905092915050565b6000602082019050919050565b6000610e2a82610ce1565b610e348185610cec565b935083602082028501610e4685610cfd565b8060005b85811015610e825784840389528151610e638582610dfe565b9450610e6e83610e12565b925060208a01995050600181019050610e4a565b50829750879550505050505092915050565b60006020820190508181036000830152610eae8184610e1f565b905092915050565b60008083601f840112610ecc57610ecb610c2f565b5b8235905067ffffffffffffffff811115610ee957610ee8610c34565b5b602083019150836020820283011115610f0557610f04610c39565b5b9250929050565b60008060208385031215610f2357610f22610c25565b5b600083013567ffffffffffffffff811115610f4157610f40610c2a565b5b610f4d85828601610eb6565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b6000610f918383610d88565b905092915050565b6000602082019050919050565b6000610fb182610f59565b610fbb8185610f64565b935083602082028501610fcd85610f75565b8060005b858110156110095784840389528151610fea8582610f85565b9450610ff583610f99565b925060208a01995050600181019050610fd1565b50829750879550505050505092915050565b60006040820190506110306000830185610bfb565b81810360208301526110428184610fa6565b90509392505050565b6000819050919050565b61105e8161104b565b82525050565b60006020820190506110796000830184611055565b92915050565b61108881610d0d565b811461109357600080fd5b50565b6000813590506110a58161107f565b92915050565b6000806000604084860312156110c4576110c3610c25565b5b60006110d286828701611096565b935050602084013567ffffffffffffffff8111156110f3576110f2610c2a565b5b6110ff86828701610eb6565b92509250509250925092565b60006060820190506111206000830186610bfb565b61112d6020830185611055565b818103604083015261113f8184610e1f565b9050949350505050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b600061117482611149565b9050919050565b61118481611169565b811461118f57600080fd5b50565b6000813590506111a18161117b565b92915050565b6000602082840312156111bd576111bc610c25565b5b60006111cb84828501611192565b91505092915050565b60008083601f8401126111ea576111e9610c2f565b5b8235905067ffffffffffffffff81111561120757611206610c34565b5b60208301915083602082028301111561122357611222610c39565b5b9250929050565b6000806020838503121561124157611240610c25565b5b600083013567ffffffffffffffff81111561125f5761125e610c2a565b5b61126b858286016111d4565b92509250509250929050565b61128081611169565b82525050565b600060208201905061129b6000830184611277565b92915050565b6112aa81610bf1565b81146112b557600080fd5b50565b6000813590506112c7816112a1565b92915050565b6000602082840312156112e3576112e2610c25565b5b60006112f1848285016112b8565b91505092915050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052603260045260246000fd5b600080fd5b600080fd5b600080fd5b60008235600160800383360303811261138357611382611358565b5b80830191505092915050565b600080833560016020038436030381126113ac576113ab611358565b5b80840192508235915067ffffffffffffffff8211156113ce576113cd61135d565b5b6020830192506001820236038313156113ea576113e9611362565b5b509250929050565b600081905092915050565b82818337600083830152505050565b600061141883856113f2565b93506114258385846113fd565b82840190509392505050565b600061143e82848661140c565b91508190509392505050565b600082825260208201905092915050565b7f4d756c746963616c6c333a2076616c7565206d69736d61746368000000000000600082015250565b6000611491601a8361144a565b915061149c8261145b565b602082019050919050565b600060208201905081810360008301526114c081611484565b9050919050565b6000823560016040038336030381126114e3576114e2611358565b5b80830191505092915050565b7f4d756c746963616c6c333a2063616c6c206661696c6564000000000000000000600082015250565b600061152560178361144a565b9150611530826114ef565b602082019050919050565b6000602082019050818103600083015261155481611518565b9050919050565b60008235600160600383360303811261157757611576611358565b5b8083019150509291505056fea264697066735822122020c1bc9aacf8e4a6507193432a895a8e77094f45a1395583f07b24e860ef06cd64736f6c634300080c0033", sa = class extends i {
	constructor({ address: e }) {
		super(`State for account "${e}" is set multiple times.`, { name: "AccountStateConflictError" });
	}
}, ca = class extends i {
	constructor() {
		super("state and stateDiff are set on the same account.", { name: "StateAssignmentConflictError" });
	}
};
function la(e) {
	return e.reduce((e, { slot: t, value: n }) => `${e}        ${t}: ${n}\n`, "");
}
function ua(e) {
	return e.reduce((e, { address: t, ...n }) => {
		let r = `${e}    ${t}:\n`;
		return n.nonce && (r += `      nonce: ${n.nonce}\n`), n.balance && (r += `      balance: ${n.balance}\n`), n.code && (r += `      code: ${n.code}\n`), n.state && (r += "      state:\n", r += la(n.state)), n.stateDiff && (r += "      stateDiff:\n", r += la(n.stateDiff)), r;
	}, "  State Override:\n").slice(0, -1);
}
// node_modules/viem/_esm/errors/contract.js
var da = class extends i {
	constructor(e, { account: t, docsPath: n, chain: r, data: i, gas: a, gasPrice: o, maxFeePerGas: s, maxPriorityFeePerGas: c, nonce: l, to: u, value: d, stateOverride: f }) {
		let p = V({
			from: (t ? ct(t) : void 0)?.address,
			to: u,
			value: d !== void 0 && `${er(d)} ${r?.nativeCurrency?.symbol || "ETH"}`,
			data: i,
			gas: a,
			gasPrice: o !== void 0 && `${B(o)} gwei`,
			maxFeePerGas: s !== void 0 && `${B(s)} gwei`,
			maxPriorityFeePerGas: c !== void 0 && `${B(c)} gwei`,
			nonce: l
		});
		f && (p += `\n${ua(f)}`), super(e.shortMessage, {
			cause: e,
			docsPath: n,
			metaMessages: [
				...e.metaMessages ? [...e.metaMessages, " "] : [],
				"Raw Call Arguments:",
				p
			].filter(Boolean),
			name: "CallExecutionError"
		}), Object.defineProperty(this, "cause", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.cause = e;
	}
}, fa = class extends i {
	constructor(e, { abi: t, args: n, contractAddress: r, docsPath: i, functionName: a, sender: o }) {
		let s = Nn({
			abi: t,
			args: n,
			name: a
		}), c = s ? Wn({
			abiItem: s,
			args: n,
			includeFunctionName: !1,
			includeName: !1
		}) : void 0, l = s ? A(s, { includeName: !0 }) : void 0, u = V({
			address: r && Or(r),
			function: l,
			args: c && c !== "()" && `${[...Array(a?.length ?? 0).keys()].map(() => " ").join("")}${c}`,
			sender: o
		});
		super(e.shortMessage || `An unknown error occurred while executing the contract function "${a}".`, {
			cause: e,
			docsPath: i,
			metaMessages: [
				...e.metaMessages ? [...e.metaMessages, " "] : [],
				u && "Contract Call:",
				u
			].filter(Boolean),
			name: "ContractFunctionExecutionError"
		}), Object.defineProperty(this, "abi", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "args", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "cause", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "contractAddress", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "formattedArgs", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "functionName", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "sender", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.abi = t, this.args = n, this.cause = e, this.contractAddress = r, this.functionName = a, this.sender = o;
	}
}, pa = class extends i {
	constructor({ abi: e, data: t, functionName: n, message: r, cause: i }) {
		let a, o, s, c;
		if (t && t !== "0x") try {
			o = jn({
				abi: e,
				data: t,
				cause: i
			});
			let { abiItem: n, errorName: r, args: a } = o;
			if (r === "Error") c = a[0];
			else if (r === "Panic") {
				let [e] = a;
				c = xn[e];
			} else {
				let e = n ? A(n, { includeName: !0 }) : void 0, t = n && a ? Wn({
					abiItem: n,
					args: a,
					includeFunctionName: !1,
					includeName: !1
				}) : void 0;
				s = [e ? `Error: ${e}` : "", t && t !== "()" ? `       ${[...Array(r?.length ?? 0).keys()].map(() => " ").join("")}${t}` : ""];
			}
		} catch (e) {
			a = e;
		}
		else r && (c = r);
		let l;
		a instanceof bt && (l = a.signature, s = [
			`Unable to decode signature "${l}" as it was not found on the provided ABI.`,
			"Make sure you are using the correct ABI and that the error exists on it.",
			`You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${l}.`
		]), super(c && c !== "execution reverted" || l ? [`The contract function "${n}" reverted with the following ${l ? "signature" : "reason"}:`, c || l].join("\n") : `The contract function "${n}" reverted.`, {
			cause: a ?? i,
			metaMessages: s,
			name: "ContractFunctionRevertedError"
		}), Object.defineProperty(this, "data", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "raw", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "reason", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "signature", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.data = o, this.raw = t, this.reason = c, this.signature = l;
	}
}, ma = class extends i {
	constructor({ functionName: e, cause: t }) {
		super(`The contract function "${e}" returned no data ("0x").`, {
			metaMessages: [
				"This could be due to any of the following:",
				`  - The contract does not have the function "${e}",`,
				"  - The parameters passed to the contract function may be invalid, or",
				"  - The address is not a contract."
			],
			name: "ContractFunctionZeroDataError",
			cause: t
		});
	}
}, ha = class extends i {
	constructor({ factory: e }) {
		super(`Deployment for counterfactual contract call failed${e ? ` for factory "${e}".` : ""}`, {
			metaMessages: [
				"Please ensure:",
				"- The `factory` is a valid contract deployment factory (ie. Create2 Factory, ERC-4337 Factory, etc).",
				"- The `factoryData` is a valid encoded function call for contract deployment function on the factory."
			],
			name: "CounterfactualDeploymentFailedError"
		});
	}
}, ga = class extends i {
	constructor({ data: e, message: t }) {
		super(t || "", { name: "RawContractError" }), Object.defineProperty(this, "code", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: 3
		}), Object.defineProperty(this, "data", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.data = e;
	}
};
// node_modules/viem/_esm/utils/block/formatBlockParameter.js
function _a(e) {
	let { blockHash: t, blockNumber: n, blockTag: r, requireCanonical: a } = e;
	if (a !== void 0 && !t) throw new i("`requireCanonical` can only be provided when `blockHash` is set.");
	return t ? a ? {
		blockHash: t,
		requireCanonical: a
	} : { blockHash: t } : typeof n == "bigint" ? l(n) : r ?? "latest";
}
// node_modules/viem/_esm/utils/chain/getChainContractAddress.js
function va({ blockNumber: e, chain: t, contract: n }) {
	let r = t?.contracts?.[n];
	if (!r) throw new mr({
		chain: t,
		contract: { name: n }
	});
	if (e && r.blockCreated && r.blockCreated > e) throw new mr({
		blockNumber: e,
		chain: t,
		contract: {
			name: n,
			blockCreated: r.blockCreated
		}
	});
	return r.address;
}
// node_modules/viem/_esm/utils/errors/getNodeError.js
function ya(e, t) {
	let n = (e.details || "").toLowerCase(), r = e instanceof i ? e.walk((e) => e?.code === H.code) : e;
	return r instanceof i ? new H({
		cause: e,
		message: r.details
	}) : H.nodeMessage.test(n) ? new H({
		cause: e,
		message: e.details
	}) : U.nodeMessage.test(n) ? new U({
		cause: e,
		maxFeePerGas: t?.maxFeePerGas
	}) : yr.nodeMessage.test(n) ? new yr({
		cause: e,
		maxFeePerGas: t?.maxFeePerGas
	}) : br.nodeMessage.test(n) ? new br({
		cause: e,
		nonce: t?.nonce
	}) : xr.nodeMessage.test(n) ? new xr({
		cause: e,
		nonce: t?.nonce
	}) : Sr.nodeMessage.test(n) ? new Sr({
		cause: e,
		nonce: t?.nonce
	}) : Cr.nodeMessage.test(n) ? new Cr({ cause: e }) : wr.nodeMessage.test(n) ? new wr({
		cause: e,
		gas: t?.gas
	}) : Tr.nodeMessage.test(n) ? new Tr({
		cause: e,
		gas: t?.gas
	}) : Er.nodeMessage.test(n) ? new Er({ cause: e }) : W.nodeMessage.test(n) ? new W({
		cause: e,
		maxFeePerGas: t?.maxFeePerGas,
		maxPriorityFeePerGas: t?.maxPriorityFeePerGas
	}) : new Dr({ cause: e });
}
// node_modules/viem/_esm/utils/errors/getCallError.js
function ba(e, { docsPath: t, ...n }) {
	return new da((() => {
		let t = ya(e, n);
		return t instanceof Dr ? e : t;
	})(), {
		docsPath: t,
		...n
	});
}
// node_modules/viem/_esm/utils/formatters/extract.js
function xa(e, { format: t }) {
	if (!t) return {};
	let n = {};
	function r(t) {
		let i = Object.keys(t);
		for (let a of i) a in e && (n[a] = e[a]), t[a] && typeof t[a] == "object" && !Array.isArray(t[a]) && r(t[a]);
	}
	return r(t(e || {})), n;
}
// node_modules/viem/_esm/utils/formatters/formatter.js
function Sa(e, t) {
	return ({ exclude: n, format: r }) => ({
		exclude: n,
		format: (e, i) => {
			let a = t(e, i);
			if (n) for (let e of n) delete a[e];
			return {
				...a,
				...r(e, i)
			};
		},
		type: e
	});
}
// node_modules/viem/_esm/utils/formatters/transactionRequest.js
var Ca = {
	legacy: "0x0",
	eip2930: "0x1",
	eip1559: "0x2",
	eip4844: "0x3",
	eip7702: "0x4"
};
function wa(e, t) {
	let n = {};
	return e.authorizationList !== void 0 && (n.authorizationList = Ea(e.authorizationList)), e.accessList !== void 0 && (n.accessList = e.accessList), e.blobVersionedHashes !== void 0 && (n.blobVersionedHashes = e.blobVersionedHashes), e.blobs !== void 0 && (n.blobs = typeof e.blobs[0] == "string" ? e.blobs : e.blobs.map((e) => c(e))), e.data !== void 0 && (n.data = e.data), e.account && (n.from = e.account.address), e.from !== void 0 && (n.from = e.from), e.gas !== void 0 && (n.gas = l(e.gas)), e.gasPrice !== void 0 && (n.gasPrice = l(e.gasPrice)), e.maxFeePerBlobGas !== void 0 && (n.maxFeePerBlobGas = l(e.maxFeePerBlobGas)), e.maxFeePerGas !== void 0 && (n.maxFeePerGas = l(e.maxFeePerGas)), e.maxPriorityFeePerGas !== void 0 && (n.maxPriorityFeePerGas = l(e.maxPriorityFeePerGas)), e.nonce !== void 0 && (n.nonce = l(e.nonce)), e.to !== void 0 && (n.to = e.to), e.type !== void 0 && (n.type = Ca[e.type]), e.value !== void 0 && (n.value = l(e.value)), n;
}
var Ta = /*#__PURE__*/ Sa("transactionRequest", wa);
function Ea(e) {
	return e.map((e) => ({
		address: e.address,
		r: e.r ? l(BigInt(e.r)) : e.r,
		s: e.s ? l(BigInt(e.s)) : e.s,
		chainId: l(e.chainId),
		nonce: l(e.nonce),
		...e.yParity === void 0 ? {} : { yParity: l(e.yParity) },
		...e.v !== void 0 && e.yParity === void 0 ? { v: l(e.v) } : {}
	}));
}
// node_modules/viem/_esm/utils/promise/withResolvers.js
function Da() {
	let e = () => void 0, t = () => void 0;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
// node_modules/viem/_esm/utils/promise/createBatchScheduler.js
var Oa = /*#__PURE__*/ new Map();
function ka({ fn: e, id: t, shouldSplitBatch: n, wait: r = 0, sort: i }) {
	let a = async () => {
		let t = c();
		o();
		let n = t.map(({ args: e }) => e);
		n.length !== 0 && e(n).then((e) => {
			i && Array.isArray(e) && e.sort(i);
			for (let n = 0; n < t.length; n++) {
				let { resolve: r } = t[n];
				r?.([e[n], e]);
			}
		}).catch((e) => {
			for (let n = 0; n < t.length; n++) {
				let { reject: r } = t[n];
				r?.(e);
			}
		});
	}, o = () => Oa.delete(t), s = () => c().map(({ args: e }) => e), c = () => Oa.get(t) || [], l = (e) => Oa.set(t, [...c(), e]);
	return {
		flush: o,
		async schedule(e) {
			let { promise: t, resolve: i, reject: o } = Da();
			return n?.([...s(), e]) && a(), c().length > 0 ? (l({
				args: e,
				resolve: i,
				reject: o
			}), t) : (l({
				args: e,
				resolve: i,
				reject: o
			}), setTimeout(a, r), t);
		}
	};
}
// node_modules/viem/_esm/utils/stateOverride.js
function Aa(t) {
	if (t && t.length !== 0) return t.reduce((t, { slot: n, value: r }) => {
		if (n.length !== 66) throw new e({
			size: n.length,
			targetSize: 66,
			type: "hex"
		});
		if (r.length !== 66) throw new e({
			size: r.length,
			targetSize: 66,
			type: "hex"
		});
		return t[n] = r, t;
	}, {});
}
function ja(e) {
	let { balance: t, nonce: n, state: r, stateDiff: i, code: a } = e, o = {};
	if (a !== void 0 && (o.code = a), t !== void 0 && (o.balance = l(t)), n !== void 0 && (o.nonce = l(n)), r !== void 0 && (o.state = Aa(r)), i !== void 0) {
		if (o.state) throw new ca();
		o.stateDiff = Aa(i);
	}
	return o;
}
function Ma(e) {
	if (!e) return;
	let t = {};
	for (let { address: n, ...i } of e) {
		if (!_(n, { strict: !1 })) throw new r({ address: n });
		if (t[n]) throw new sa({ address: n });
		t[n] = ja(i);
	}
	return t;
}
// node_modules/viem/_esm/utils/transaction/assertRequest.js
function Na(e) {
	let { account: t, maxFeePerGas: n, maxPriorityFeePerGas: i, to: a } = e, o = t ? ct(t) : void 0;
	if (o && !_(o.address)) throw new r({ address: o.address });
	if (a && !_(a)) throw new r({ address: a });
	if (n && n > pr) throw new U({ maxFeePerGas: n });
	if (typeof i == "bigint" && typeof n == "bigint" && i > n) throw new W({
		maxFeePerGas: n,
		maxPriorityFeePerGas: i
	});
}
// node_modules/viem/_esm/actions/public/call.js
async function Pa(e, t) {
	let { account: n = e.account, authorizationList: r, batch: a = !!e.batch?.multicall, blockHash: o, blockNumber: s, blockTag: c = e.experimental_blockTag ?? "latest", requireCanonical: l, accessList: u, blobs: d, blockOverrides: f, code: p, data: m, factory: h, factoryData: g, gas: _, gasPrice: ee, maxFeePerBlobGas: v, maxFeePerGas: te, maxPriorityFeePerGas: ne, nonce: y, requestOptions: b, to: x, value: S, stateOverride: C, ...re } = t, ie = n ? ct(n) : void 0;
	if (p && (h || g)) throw new i("Cannot provide both `code` & `factory`/`factoryData` as parameters.");
	if (p && x) throw new i("Cannot provide both `code` & `to` as parameters.");
	let w = p && m, ae = h && g && x && m, T = w || ae, E = w ? Ha({
		code: p,
		data: m
	}) : ae ? Ua({
		data: m,
		factory: h,
		factoryData: g,
		to: x
	}) : m;
	try {
		Na(t);
		let n = _a({
			blockHash: o,
			blockNumber: s,
			blockTag: c,
			requireCanonical: l
		}), i = f ? Ki(f) : void 0, p = Ma(C), m = e.chain?.formatters?.transactionRequest?.format, h = (m || wa)({
			...xa(re, { format: m }),
			accessList: u,
			account: ie,
			authorizationList: r,
			blobs: d,
			data: E,
			gas: _,
			gasPrice: ee,
			maxFeePerBlobGas: v,
			maxFeePerGas: te,
			maxPriorityFeePerGas: ne,
			nonce: y,
			to: T ? void 0 : x,
			value: S
		}, "call");
		if (a && Fa({ request: h }) && !i && o === void 0) try {
			let { deployless: t = !1 } = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, n = Ba(e, {
				blockNumber: s,
				deployless: t
			});
			if (!n || !Va(p, n)) return await za(e, {
				...h,
				blockHash: o,
				blockNumber: s,
				blockTag: c,
				multicallAddress: n,
				requestOptions: b,
				requireCanonical: l,
				rpcStateOverride: p
			});
		} catch (e) {
			if (!(e instanceof _r) && !(e instanceof mr)) throw e;
		}
		let g = (() => {
			let e = [h, n];
			return p && i ? [
				...e,
				p,
				i
			] : p ? [...e, p] : i ? [
				...e,
				{},
				i
			] : e;
		})(), w = await e.request({
			method: "eth_call",
			params: g
		}, b);
		return w === "0x" ? { data: void 0 } : { data: w };
	} catch (n) {
		if (b?.signal?.aborted) throw kr(b.signal);
		if (Ar(n)) throw n;
		let r = Wa(n), { offchainLookup: i, offchainLookupSignature: a } = await import("./ccip-D5Fe1YZw.js");
		if (e.ccipRead !== !1 && r?.slice(0, 10) === a && x) return { data: await i(e, {
			data: r,
			requestOptions: b,
			to: x
		}) };
		throw T && r?.slice(0, 10) === "0x101bb98d" ? new ha({ factory: h }) : ba(n, {
			...t,
			account: ie,
			chain: e.chain
		});
	}
}
function Fa({ request: e }) {
	let { data: t, to: n, ...r } = e;
	return !(!t || t.startsWith("0x82ad56cb") || !n || Object.values(r).filter((e) => e !== void 0).length > 0);
}
var Ia = 0, La = /* @__PURE__ */ new WeakMap();
function Ra(e) {
	if (!e) return "default";
	let t = La.get(e);
	if (t !== void 0) return t;
	let n = Ia++;
	return La.set(e, n), n;
}
async function za(e, t) {
	let { batchSize: n = 1024, deployless: r = !1, wait: i = 0 } = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, { blockHash: a, blockNumber: o, blockTag: s = e.experimental_blockTag ?? "latest", requireCanonical: c, data: l, multicallAddress: u, requestOptions: d, rpcStateOverride: f, to: p } = t, m = u === void 0 ? Ba(e, {
		blockNumber: o,
		deployless: r
	}) : u, h = _a({
		blockHash: a,
		blockNumber: o,
		blockTag: s,
		requireCanonical: c
	}), g = typeof h == "string" ? h : JSON.stringify(h), _ = f ? `.${JSON.stringify(f)}` : "", { schedule: ee } = ka({
		id: `${e.uid}.${g}.${Ra(d)}${_}`,
		wait: i,
		shouldSplitBatch(e) {
			return e.reduce((e, { data: t }) => e + (t.length - 2), 0) > n * 2;
		},
		fn: async (t) => {
			let n = t.map((e) => ({
				allowFailure: !0,
				callData: e.data,
				target: e.to
			})), r = Un({
				abi: qi,
				args: [n],
				functionName: "aggregate3"
			}), i = { ...m === null ? { data: Ha({
				code: oa,
				data: r
			}) } : {
				to: m,
				data: r
			} }, a = await e.request({
				method: "eth_call",
				params: f ? [
					i,
					h,
					f
				] : [i, h]
			}, d);
			return Rn({
				abi: qi,
				args: [n],
				functionName: "aggregate3",
				data: a || "0x"
			});
		}
	}), [{ returnData: v, success: te }] = await ee({
		data: l,
		to: p
	});
	if (!te) throw new ga({ data: v });
	return v === "0x" ? { data: void 0 } : { data: v };
}
function Ba(e, t) {
	let { blockNumber: n, deployless: r } = t;
	if (r) return null;
	if (e.chain) return va({
		blockNumber: n,
		chain: e.chain,
		contract: "multicall3"
	});
	throw new _r();
}
function Va(e, t) {
	return e ? Object.keys(e).some((e) => Gn(e, t)) : !1;
}
function Ha(e) {
	let { code: t, data: n } = e;
	return Bn({
		abi: st(["constructor(bytes, bytes)"]),
		bytecode: ra,
		args: [t, n]
	});
}
function Ua(e) {
	let { data: t, factory: n, factoryData: r, to: i } = e;
	return Bn({
		abi: st(["constructor(address, bytes, address, bytes)"]),
		bytecode: ia,
		args: [
			i,
			t,
			n,
			r
		]
	});
}
function Wa(e) {
	if (!(e instanceof i)) return;
	let t = e.walk();
	return typeof t?.data == "object" ? t.data?.data : t.data;
}
export { ei as $, Nn as $t, Xi as A, Pt as An, tr as At, Q as B, _e as Bn, dr as Bt, $i as C, j as Cn, U as Ct, ta as D, Ot as Dn, gr as Dt, na as E, Dt as En, hr as Et, Ci as F, O as Fn, sr as Ft, ji as G, Kn as Gt, Oi as H, oe as Hn, V as Ht, wi as I, Ge as In, rr as It, Pi as J, Gn as Jt, $ as K, Yn as Kt, Ti as L, k as Ln, cr as Lt, Ki as M, ct as Mn, ir as Mt, Ri as N, st as Nn, or as Nt, qi as O, kt as On, vr as Ot, Vi as P, it as Pn, ar as Pt, Li as Q, Rn as Qt, Ei as R, Ne as Rn, lr as Rt, oa as S, St as Sn, H as St, ea as T, Tt as Tn, Dr as Tt, ki as U, E as Un, B as Ut, Di as V, De as Vn, fr as Vt, Ai as W, er as Wt, Ii as X, Un as Xt, Fi as Y, R as Yt, Ni as Z, Bn as Zt, pa as _, _t as _n, Pr as _t, ka as a, Qt as an, si as at, ra as b, Ct as bn, jr as bt, wa as c, Zt as cn, ui as ct, ba as d, M as dn, mi as dt, Mn as en, ti as et, ya as f, Ut as fn, Xr as ft, fa as g, mt as gn, Nr as gt, da as h, pt as hn, Mr as ht, Ma as i, dn as in, X as it, Zi as j, A as jn, nr as jt, Qi as k, Mt as kn, pr as kt, Sa as l, qt as ln, di as lt, _a as m, It as mn, Rr as mt, Wa as n, An as nn, ri as nt, Da as o, Yt as on, ci as ot, va as p, zt as pn, G as pt, Mi as q, Zn as qt, Na as r, Sn as rn, ii as rt, Ta as s, Xt as sn, li as st, Pa as t, jn as tn, Y as tt, xa as u, P as un, fi as ut, ma as v, vt as vn, Fr as vt, Ji as w, wt as wn, W as wt, aa as x, xt as xn, Ar as xt, ga as y, yt as yn, kr as yt, Z as z, Ae as zn, ur as zt };
