import { Jt as e, Yt as t, an as n, bt as r, gt as i, ht as a, ln as o, n as s, t as c, tn as l, vt as u, xt as d, yt as f } from "./call-CzYIhsR4.js";
import { M as p, P as m } from "./getAddress-CHQ-dWP5.js";
import { a as h, i as g, n as _, o as v, r as y, t as b } from "./withTimeout-C6rI5oR8.js";
// node_modules/viem/_esm/errors/ccip.js
var x = class extends m {
	constructor({ callbackSelector: e, cause: t, data: n, extraData: i, sender: a, urls: o }) {
		super(t.shortMessage || "An error occurred while fetching for an offchain result.", {
			cause: t,
			metaMessages: [
				...t.metaMessages || [],
				t.metaMessages?.length ? "" : [],
				"Offchain Gateway Call:",
				o && ["  Gateway URL(s):", ...o.map((e) => `    ${r(e)}`)],
				`  Sender: ${a}`,
				`  Data: ${n}`,
				`  Callback selector: ${e}`,
				`  Extra data: ${i}`
			].flat(),
			name: "OffchainLookupError"
		});
	}
}, S = class extends m {
	constructor({ result: e, url: n }) {
		super("Offchain gateway response is malformed. Response data must be a hex value.", {
			metaMessages: [`Gateway URL: ${r(n)}`, `Response: ${t(e)}`],
			name: "OffchainLookupResponseMalformedError"
		});
	}
}, C = class extends m {
	constructor({ sender: e, to: t }) {
		super("Reverted sender address does not match target contract address (`to`).", {
			metaMessages: [`Contract address: ${t}`, `OffchainLookup sender address: ${e}`],
			name: "OffchainLookupSenderMismatchError"
		});
	}
}, w = 1e4, T = 0xa00000, E = "0x556f1830", D = {
	name: "OffchainLookup",
	type: "error",
	inputs: [
		{
			name: "sender",
			type: "address"
		},
		{
			name: "urls",
			type: "string[]"
		},
		{
			name: "callData",
			type: "bytes"
		},
		{
			name: "callbackFunction",
			type: "bytes4"
		},
		{
			name: "extraData",
			type: "bytes"
		}
	]
};
async function O(t, { blockNumber: r, blockTag: i, budget: u = h(), data: p, depth: m = 0, requestOptions: _, to: y }) {
	let { args: b } = l({
		data: p,
		abi: [D]
	}), [S, w, T, E, A] = b, { ccipRead: M } = t, N = M && typeof M?.request == "function" ? M.request : k, P = j(t.transport);
	try {
		if (m >= g.depth) throw new a({
			details: `CCIP Read exceeded the maximum callback depth (${g.depth}).`,
			url: w[0] ?? ""
		});
		if (!e(y, S)) throw new C({
			sender: S,
			to: y
		});
		let l = await (async () => {
			if (w.includes("x-batch-gateway:true")) return v({
				budget: u,
				ccipRequest: (e) => N({
					...e,
					requestOptions: _,
					timeout: e.timeout ?? P
				}),
				data: T
			});
			if (u.queries <= 0) throw new a({
				details: `CCIP Read exceeded the maximum number of queries (${g.queries}).`,
				url: w[0] ?? ""
			});
			let e = w.slice(0, u.queries);
			return u.queries -= Math.max(1, e.length), u.run(() => N({
				data: T,
				requestOptions: _,
				sender: S,
				timeout: P,
				urls: e
			}));
		})(), d = o([E, n([{ type: "bytes" }, { type: "bytes" }], [l, A])]);
		try {
			let { data: e } = await c({
				...t,
				ccipRead: !1
			}, {
				blockNumber: r,
				blockTag: i,
				data: d,
				requestOptions: _,
				to: y
			});
			return e;
		} catch (e) {
			let n = s(e);
			if (n?.slice(0, 10) !== "0x556f1830") throw e;
			return await O(t, {
				blockNumber: r,
				blockTag: i,
				budget: u,
				data: n,
				depth: m + 1,
				requestOptions: _,
				to: y
			});
		}
	} catch (e) {
		throw _?.signal?.aborted ? f(_.signal) : d(e) ? e : new x({
			callbackSelector: E,
			cause: e,
			data: p,
			extraData: A,
			sender: S,
			urls: w
		});
	}
}
async function k({ data: e, requestOptions: n, sender: r, timeout: o = w, urls: s }) {
	let c = /* @__PURE__ */ Error("An unknown error occurred.");
	for (let l of s) {
		if (n?.signal?.aborted) throw f(n.signal);
		let s = l.replace("{sender}", r.toLowerCase()).replace("{data}", e), m = l.includes("{data}") ? "GET" : "POST", h = m === "POST" ? {
			data: e,
			sender: r
		} : void 0, g = m === "POST" ? { "Content-Type": "application/json" } : {};
		try {
			A(s);
			let { response: i, responseBody: d } = await b(async ({ signal: e }) => {
				let { signal: t, cleanup: r } = _([n?.signal, o > 0 ? e : null]);
				try {
					let e = await fetch(s, {
						body: JSON.stringify(h),
						headers: g,
						method: m,
						...t ? { signal: t } : {}
					});
					return {
						response: e,
						responseBody: await y(e, { maxResponseBodySize: T })
					};
				} finally {
					r();
				}
			}, {
				errorInstance: new u({
					body: h ?? {
						data: e,
						sender: r
					},
					url: l
				}),
				signal: !0,
				timeout: o
			}), f;
			if (f = i.headers.get("Content-Type")?.startsWith("application/json") ? JSON.parse(d).data : d, !i.ok) {
				c = new a({
					body: h,
					details: f?.error ? t(f.error) : i.statusText,
					headers: i.headers,
					status: i.status,
					url: l
				});
				continue;
			}
			if (!p(f)) {
				c = new S({
					result: f,
					url: l
				});
				continue;
			}
			return f;
		} catch (e) {
			if (n?.signal?.aborted) throw f(n.signal);
			if (d(e)) throw e;
			if (e instanceof a || e instanceof u || e instanceof i) {
				c = e;
				continue;
			}
			c = new a({
				body: h,
				cause: e,
				url: l
			});
		}
	}
	throw c;
}
function A(e) {
	let t = (() => {
		try {
			return new URL(e);
		} catch {
			throw new a({
				details: "CCIP Read URL is invalid.",
				url: e
			});
		}
	})();
	if (t.protocol !== "http:" && t.protocol !== "https:") throw new a({
		details: `CCIP Read URL scheme "${t.protocol.slice(0, -1)}" is not allowed.`,
		url: e
	});
}
function j(e) {
	let t = e.timeout ?? e.config?.timeout;
	if (t !== void 0) return t;
	let n = (e.transports ?? e.value?.transports ?? []).map(j).filter((e) => e !== void 0);
	return n.length ? Math.max(...n) : void 0;
}
export { O as offchainLookup, E as offchainLookupSignature };
