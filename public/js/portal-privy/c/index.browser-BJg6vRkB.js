import { r as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { lt as t, n, t as r } from "./index.browser-CiSQ0byf.js";
import { i, n as a } from "./index.browser-zXkCj9Pk.js";
import { h as o, n as s, r as c } from "./index.browser-CFBh9ZRR.js";
// node_modules/@solana/accounts/dist/index.browser.mjs
function l(e) {
	return !("exists" in e) || "exists" in e && e.exists;
}
function u(e) {
	let n = e.filter((e) => l(e) && e.data instanceof Uint8Array);
	if (n.length > 0) {
		let e = n.map((e) => e.address);
		throw new t(r, { addresses: e });
	}
}
function d(e, t) {
	if (!t) return Object.freeze({
		address: e,
		exists: !1
	});
	let n = i().encode(t.data[0]);
	return Object.freeze({
		...p(t),
		address: e,
		data: n,
		exists: !0
	});
}
function f(e, t) {
	if (!t) return Object.freeze({
		address: e,
		exists: !1
	});
	let n = t.data.parsed.info || {};
	return (t.data.program || t.data.parsed.type) && (n.parsedAccountMeta = {
		program: t.data.program,
		type: t.data.parsed.type
	}), Object.freeze({
		...p(t),
		address: e,
		data: n,
		exists: !0
	});
}
function p(e) {
	return Object.freeze({
		executable: e.executable,
		lamports: e.lamports,
		programAddress: e.owner,
		space: e.space
	});
}
async function m(e, t, n = {}) {
	let { abortSignal: r, ...i } = n;
	return (await e.getMultipleAccounts(t, {
		...i,
		encoding: "jsonParsed"
	}).send({ abortSignal: r })).value.map((e, n) => e && typeof e == "object" && "parsed" in e.data ? f(t[n], e) : d(t[n], e));
}
function h(e) {
	let r = e.filter((e) => !e.exists);
	if (r.length > 0) {
		let e = r.map((e) => e.address);
		throw new t(n, { addresses: e });
	}
}
// node_modules/@solana/kit/dist/index.browser.mjs
var g = /* @__PURE__ */ e({
	address: () => o,
	getBase58Encoder: () => a,
	getTransactionDecoder: () => s,
	getTransactionEncoder: () => c
});
Object.freeze({
	data: void 0,
	error: void 0,
	status: "idle"
});
async function _(e, t, n) {
	if (e.length === 0) return {};
	let r = await m(t, e, n);
	return u(r), h(r), r.reduce((e, t) => ({
		...e,
		[t.address]: t.data.addresses
	}), {});
}
export { g as n, _ as t };
