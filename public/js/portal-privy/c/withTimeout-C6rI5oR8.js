import { $t as e, Cn as t, Tn as n, an as r, dn as i, gt as a, ht as o, in as s, jn as c, kn as l, nn as u, rn as d, un as f, vn as p, w as m, wn as h, xt as g, yn as _ } from "./call-CzYIhsR4.js";
// node_modules/viem/_esm/utils/abi/decodeFunctionData.js
function v(e) {
	let { abi: t, data: r } = e, a = i(r, 0, 4), o = t.find((e) => e.type === "function" && a === u(c(e)));
	if (!o) throw new n(a, { docsPath: "/docs/contract/decodeFunctionData" });
	return {
		functionName: o.name,
		args: "inputs" in o && o.inputs && o.inputs.length > 0 ? s(o.inputs, i(r, 4)) : void 0
	};
}
// node_modules/viem/_esm/utils/abi/encodeErrorResult.js
var y = "/docs/contract/encodeErrorResult";
function b(t) {
	let { abi: n, errorName: i, args: a } = t, o = n[0];
	if (i) {
		let t = e({
			abi: n,
			args: a,
			name: i
		});
		if (!t) throw new _(i, { docsPath: y });
		o = t;
	}
	if (o.type !== "error") throw new _(void 0, { docsPath: y });
	let s = c(o), l = u(s), d = "0x";
	if (a && a.length > 0) {
		if (!o.inputs) throw new p(o.name, { docsPath: y });
		d = r(o.inputs, a);
	}
	return f([l, d]);
}
// node_modules/viem/_esm/utils/abi/encodeFunctionResult.js
var x = "/docs/contract/encodeFunctionResult";
function S(n) {
	let { abi: i, functionName: a, result: o } = n, s = i[0];
	if (a) {
		let n = e({
			abi: i,
			name: a
		});
		if (!n) throw new t(a, { docsPath: x });
		s = n;
	}
	if (s.type !== "function") throw new t(void 0, { docsPath: x });
	if (!s.outputs) throw new h(s.name, { docsPath: x });
	let c = (() => {
		if (s.outputs.length === 0) return [];
		if (s.outputs.length === 1) return [o];
		if (Array.isArray(o)) return o;
		throw new l(o);
	})();
	return r(s.outputs, c);
}
// node_modules/viem/_esm/utils/ens/localBatchGatewayRequest.js
var C = "x-batch-gateway:true", w = {
	concurrency: 16,
	depth: 4,
	queries: 256
};
function T() {
	let e = 0, t = [];
	return {
		queries: w.queries,
		async run(n) {
			e >= w.concurrency ? await new Promise((e) => t.push(e)) : e++;
			try {
				return await n();
			} finally {
				let n = t.shift();
				n ? n() : e--;
			}
		}
	};
}
async function E(e) {
	let { data: t, ccipRequest: n, budget: r = T(), depth: i = 0 } = e, { args: [a] } = v({
		abi: m,
		data: t
	}), s = [], c = [];
	return await Promise.all(a.map(async (e, t) => {
		try {
			let a = e.urls.includes(C);
			if (a && i + 1 >= w.depth) throw new o({
				details: `CCIP Read exceeded the maximum batch depth (${w.depth}).`,
				url: C
			});
			if (a) c[t] = await E({
				data: e.data,
				ccipRequest: n,
				budget: r,
				depth: i + 1
			});
			else {
				if (r.queries <= 0) throw new o({
					details: `CCIP Read exceeded the maximum number of queries (${w.queries}).`,
					url: e.urls[0] ?? ""
				});
				let i = e.urls.slice(0, r.queries);
				r.queries -= Math.max(1, i.length), c[t] = await r.run(() => n({
					...e,
					urls: i
				}));
			}
			s[t] = !1;
		} catch (e) {
			s[t] = !0, c[t] = D(e);
		}
	})), S({
		abi: m,
		functionName: "query",
		result: [s, c]
	});
}
function D(e) {
	return e.name === "HttpRequestError" && e.status ? b({
		abi: m,
		errorName: "HttpError",
		args: [e.status, e.shortMessage]
	}) : b({
		abi: [d],
		errorName: "Error",
		args: ["shortMessage" in e ? e.shortMessage : e.message]
	});
}
// node_modules/viem/_esm/utils/internal/http.js
function O(e) {
	let t = e.filter((e) => !!e);
	if (t.length < 2) return {
		signal: t[0] ?? null,
		cleanup: () => {}
	};
	let n = new AbortController(), r = () => {
		i(), n.abort(t.find((e) => e.aborted)?.reason);
	}, i = () => {
		for (let e of t) e.removeEventListener("abort", r);
	};
	for (let e of t) {
		if (e.aborted) {
			i(), n.abort(e.reason);
			break;
		}
		e.addEventListener("abort", r);
	}
	return {
		signal: n.signal,
		cleanup: i
	};
}
async function k(e, { maxResponseBodySize: t }) {
	if (t === !1) return e.text();
	let n = e.headers.get("Content-Length");
	if (n) {
		let r = Number(n);
		if (r > t) throw await e.body?.cancel(), new a({
			maxSize: t,
			size: r
		});
	}
	if (!e.body) {
		let n = await e.text(), r = new TextEncoder().encode(n).length;
		if (r > t) throw new a({
			maxSize: t,
			size: r
		});
		return n;
	}
	let r = e.body.getReader(), i = new TextDecoder(), o = "", s = 0;
	try {
		for (;;) {
			let { done: e, value: n } = await r.read();
			if (e) break;
			if (s += n.byteLength, s > t) throw await r.cancel(), new a({
				maxSize: t,
				size: s
			});
			o += i.decode(n, { stream: !0 });
		}
		return o += i.decode(), o;
	} finally {
		r.releaseLock();
	}
}
// node_modules/viem/_esm/utils/promise/withTimeout.js
function A(e, { errorInstance: t = /* @__PURE__ */ Error("timed out"), timeout: n, signal: r }) {
	return new Promise((i, a) => {
		(async () => {
			let o, s = new AbortController();
			try {
				n > 0 && (o = setTimeout(() => {
					r ? s.abort() : a(t);
				}, n)), i(await e({ signal: s?.signal || null }));
			} catch (e) {
				if (s?.signal.aborted && g(e)) {
					a(t);
					return;
				}
				a(e);
			} finally {
				clearTimeout(o);
			}
		})();
	});
}
export { T as a, v as c, w as i, O as n, E as o, k as r, C as s, A as t };
