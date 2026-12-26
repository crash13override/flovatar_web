import { r as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { $t as t, A as n, Bt as r, C as i, Dn as a, E as o, I as s, Jt as c, M as l, Mn as u, O as d, On as f, Qt as p, Rt as m, Sn as h, St as g, Tt as _, Vt as v, Xt as y, Yt as b, _ as x, _t as S, a as C, an as w, b as ee, bn as T, c as E, d as te, dn as ne, en as re, f as ie, gn as ae, gt as oe, h as se, ht as D, i as ce, j as le, jn as ue, k as de, ln as fe, m as pe, o as me, p as he, r as ge, t as _e, u as ve, vt as ye, xn as be, xt as O, y as xe, yt as k, zt as Se } from "./call-CzYIhsR4.js";
import { M as Ce, O as we, P as A, a as j, b as Te, c as M, d as Ee, f as N, g as De, i as Oe, l as ke, m as Ae, n as je, r as Me, v as Ne, x as Pe } from "./getAddress-CHQ-dWP5.js";
import { n as Fe, r as Ie, t as Le } from "./withTimeout-C6rI5oR8.js";
import { $ as Re, $t as ze, At as Be, Ct as P, Dt as Ve, Et as He, F as Ue, Ft as We, It as Ge, Lt as Ke, Mt as qe, Nt as Je, Ot as Ye, P as Xe, Pt as Ze, Qt as Qe, Rt as $e, S as et, St as tt, Tt as nt, Xt as rt, Zt as F, _ as it, _t as at, a as ot, at as I, b as st, bt as ct, c as lt, dt as ut, f as L, ft as dt, g as ft, gt as pt, h as mt, ht, i as gt, it as _t, jt as vt, kt as yt, l as bt, mt as xt, n as St, o as Ct, ot as wt, p as Tt, pt as Et, r as Dt, rt as Ot, t as kt, u as At, v as jt, vt as R, wt as z, x as B, xt as Mt, y as Nt, yt as Pt } from "./AbiItem-DqXzfrn1.js";
import { a as Ft, d as It, f as Lt, l as Rt, n as zt, o as Bt, p as Vt, s as Ht, t as Ut, u as Wt } from "./internal-gBb-LG73.js";
import { l as Gt, n as V, r as Kt, s as qt, t as Jt } from "./verifyHash-C8vbNM8h.js";
// node_modules/viem/_esm/errors/log.js
var Yt = class extends A {
	constructor(e) {
		super(`Filter type "${e}" is not supported.`, { name: "FilterTypeNotSupportedError" });
	}
}, Xt = "/docs/contract/encodeEventTopics";
function H(e) {
	let { abi: n, eventName: r, args: i } = e, a = n[0];
	if (r) {
		let e = t({
			abi: n,
			name: r
		});
		if (!e) throw new T(r, { docsPath: Xt });
		a = e;
	}
	if (a.type !== "event") throw new T(void 0, { docsPath: Xt });
	let o = [];
	if (i && "inputs" in a) {
		let e = a.inputs?.filter((e) => "indexed" in e && e.indexed), t = Array.isArray(i) ? i : Object.values(i).length > 0 ? e?.map((e) => i[e.name]) ?? [] : [];
		t.length > 0 && (o = e?.map((e, n) => Array.isArray(t[n]) ? t[n].map((r, i) => Zt({
			param: e,
			value: t[n][i]
		})) : t[n] !== void 0 && t[n] !== null ? Zt({
			param: e,
			value: t[n]
		}) : null) ?? []);
	}
	if (a.anonymous) return o;
	let s = ue(a);
	return [re(s), ...o];
}
function Zt({ param: e, value: t }) {
	if (e.type === "string") return j(M(t));
	if (e.type === "bytes") return j(ke(t));
	if (e.type === "tuple" || e.type.match(/^(.*)\[(\d+)?\]$/)) throw new Yt(e.type);
	return w([e], [t]);
}
// node_modules/viem/_esm/utils/promise/withDedupe.js
var Qt = /*#__PURE__*/ new Oe(8192);
function $t(e, { enabled: t = !0, id: n }) {
	if (!t || !n) return e();
	if (Qt.get(n)) return Qt.get(n);
	let r = e().finally(() => Qt.delete(n));
	return Qt.set(n, r), r;
}
// node_modules/viem/_esm/utils/wait.js
async function en(e, { signal: t } = {}) {
	return new Promise((n, r) => {
		if (t?.aborted) {
			r(k(t));
			return;
		}
		let i = () => t?.removeEventListener("abort", o), a = setTimeout(() => {
			i(), n();
		}, Math.min(e, 2 ** 31 - 1)), o = () => {
			clearTimeout(a), i(), r(k(t));
		};
		t?.addEventListener("abort", o, { once: !0 });
	});
}
// node_modules/viem/_esm/utils/promise/withRetry.js
function tn(e, { delay: t = 100, retryCount: n = 2, shouldRetry: r = () => !0, signal: i } = {}) {
	return new Promise((a, o) => {
		let s = () => o(k(i));
		i?.addEventListener("abort", s, { once: !0 });
		let c = async ({ count: s = 0 } = {}) => {
			if (i?.aborted) {
				o(k(i));
				return;
			}
			let l = async ({ error: e }) => {
				let n = typeof t == "function" ? t({
					count: s,
					error: e
				}) : t;
				if (n) try {
					await en(n, { signal: i });
				} catch (e) {
					o(e);
					return;
				}
				return c({ count: s + 1 });
			};
			try {
				a(await e());
			} catch (e) {
				if (i?.aborted) {
					o(k(i));
					return;
				}
				if (O(e)) {
					o(e);
					return;
				}
				if (s < n && await r({
					count: s,
					error: e
				})) return l({ error: e });
				o(e);
			}
		};
		c().catch(o).finally(() => i?.removeEventListener("abort", s));
	});
}
// node_modules/viem/_esm/utils/buildRequest.js
function nn(e, t = {}) {
	return async (n, r = {}) => {
		let { dedupe: i = !1, methods: a, retryDelay: o = 150, retryCount: s = 3, signal: c, uid: l } = {
			...t,
			...r
		}, { method: u } = n;
		if (a?.exclude?.includes(u) || a?.include && !a.include.includes(u)) throw new z(/* @__PURE__ */ Error("method not supported"), { method: u });
		if (c?.aborted) throw k(c);
		return $t(() => tn(async () => {
			try {
				return await e(n, c ? { signal: c } : void 0);
			} catch (e) {
				if (c?.aborted) throw k(c);
				if (O(e)) throw e;
				let t = e;
				switch (t.code) {
					case nt.code: throw new nt(t);
					case ct.code: throw new ct(t);
					case P.code: throw new P(t, { method: n.method });
					case Pt.code: throw new Pt(t);
					case at.code: throw new at(t);
					case R.code: throw new R(t);
					case Ve.code: throw new Ve(t);
					case Ye.code: throw new Ye(t);
					case Be.code: throw new Be(t);
					case z.code: throw new z(t, { method: n.method });
					case tt.code: throw new tt(t);
					case Mt.code: throw new Mt(t);
					case Ke.code: throw new Ke(t);
					case vt.code: throw new vt(t);
					case Ge.code: throw new Ge(t);
					case He.code: throw new He(t);
					case ht.code: throw new ht(t);
					case yt.code: throw new yt(t);
					case We.code: throw new We(t);
					case Ze.code: throw new Ze(t);
					case pt.code: throw new pt(t);
					case qe.code: throw new qe(t);
					case xt.code: throw new xt(t);
					case dt.code: throw new dt(t);
					case Et.code: throw new Et(t);
					case 5e3: throw new Ke(t);
					case $e.code: throw new $e(t);
					default: throw e instanceof A ? e : new Je(t);
				}
			}
		}, {
			delay: ({ count: e, error: t }) => {
				let n = an(t)?.headers?.get("Retry-After");
				if (n) {
					let e = Number.parseInt(n, 10);
					if (!Number.isNaN(e)) return e * 1e3;
					let t = Date.parse(n) - Date.now();
					if (t > 0) return t;
				}
				return ~~(1 << e) * o;
			},
			retryCount: s,
			signal: c,
			shouldRetry: ({ error: e }) => rn(e)
		}), {
			enabled: i,
			id: i ? on(`${l}.${b(n)}`) : void 0
		});
	};
}
function rn(e) {
	if (O(e)) return !1;
	let t = an(e)?.status;
	if ("code" in e && typeof e.code == "number") {
		if (e.code === -1 || e.code === tt.code || e.code === at.code || e.code === 429 || e.code === -32007) return !0;
		if (e.code === P.code || e.code === z.code || !t) return !1;
	}
	return !t || t === 403 || t === 408 || t === 413 || t === 429 || t === 500 || t === 502 || t === 503 || t === 504;
}
function an(e) {
	if (e instanceof A) return e.walk((e) => e instanceof D || e instanceof S);
}
function on(e, t = 0) {
	let n = 0xdeadbeef ^ t, r = 0x41c6ce57 ^ t;
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		n = Math.imul(n ^ i, 0x9e3779b1), r = Math.imul(r ^ i, 0x5f356495);
	}
	return n = Math.imul(n ^ n >>> 16, 0x85ebca6b), n ^= Math.imul(r ^ r >>> 16, 0xc2b2ae35), r = Math.imul(r ^ r >>> 16, 0x85ebca6b), r ^= Math.imul(n ^ n >>> 16, 0xc2b2ae35), (4294967296 * (2097151 & r) + (n >>> 0)).toString(36);
}
// node_modules/viem/_esm/utils/rpc/id.js
function sn() {
	return {
		current: 0,
		take() {
			return this.current++;
		},
		reset() {
			this.current = 0;
		}
	};
}
var cn = /*#__PURE__*/ sn(), ln = 0xa00000, un = /*#__PURE__*/ Error("timed out");
function dn(e, t = {}) {
	let { url: n, headers: r } = pn(e);
	return { async request(e) {
		let { body: i, fetchFn: a = t.fetchFn ?? fetch, maxResponseBodySize: o = t.maxResponseBodySize ?? ln, onRequest: s = t.onRequest, onResponse: c = t.onResponse, timeout: l = t.timeout ?? 1e4 } = e, u = {
			...t.fetchOptions ?? {},
			...e.fetchOptions ?? {}
		}, { headers: d, method: f, signal: p } = u;
		try {
			let { response: e, responseBody: t } = await Le(async ({ signal: e }) => {
				let { signal: t, cleanup: m } = Fe([p, l > 0 ? e : null]);
				try {
					let e = {};
					for (let t of [
						r,
						{ "Content-Type": "application/json" },
						d
					]) new Headers(t).forEach((t, n) => {
						e[n] = t;
					});
					let l = {
						...u,
						body: b(Array.isArray(i) ? i.map((e) => ({
							jsonrpc: "2.0",
							id: e.id ?? cn.take(),
							...e
						})) : {
							jsonrpc: "2.0",
							id: i.id ?? cn.take(),
							...i
						}),
						headers: e,
						method: f || "POST",
						signal: t
					}, p = (s && await s(new Request(n, l), l)) ?? {
						...l,
						url: n
					}, m = await a(p.url ?? n, p);
					return c && await c(m), {
						response: m,
						responseBody: await Ie(m, { maxResponseBodySize: o })
					};
				} finally {
					m();
				}
			}, {
				errorInstance: un,
				timeout: l,
				signal: !0
			}), m;
			if (e.headers.get("Content-Type")?.startsWith("application/json")) m = JSON.parse(t);
			else {
				m = t;
				try {
					m = JSON.parse(m || "{}");
				} catch (t) {
					if (e.ok) throw t;
					m = { error: m };
				}
			}
			let h = Array.isArray(i) && Array.isArray(m) && m.length === 1 ? m[0] : m;
			if (!e.ok) throw fn(h) ? new S({
				body: i,
				error: h.error,
				headers: e.headers,
				status: e.status,
				url: n
			}) : new D({
				body: i,
				details: b(m.error) || e.statusText,
				headers: e.headers,
				status: e.status,
				url: n
			});
			if (!Array.isArray(i) || !i.length || Array.isArray(m) && m.length >= i.length) return m;
			if (!fn(h)) throw Error(`Expected ${i.length} responses to batch request.`);
			return i.map(() => h);
		} catch (e) {
			throw p?.aborted ? k(p) : e === un ? new ye({
				body: i,
				url: n
			}) : O(e) || e instanceof D || e instanceof oe || e instanceof S || e instanceof ye ? e : new D({
				body: i,
				cause: e,
				url: n
			});
		}
	} };
}
function fn(e) {
	return typeof e?.error?.code == "number" && typeof e?.error?.message == "string";
}
function pn(e) {
	try {
		let t = new URL(e), n = (() => {
			if (t.username) {
				let e = `${decodeURIComponent(t.username)}:${decodeURIComponent(t.password)}`;
				return t.username = "", t.password = "", {
					url: t.toString(),
					headers: { Authorization: `Basic ${btoa(e)}` }
				};
			}
		})();
		return {
			url: t.toString(),
			...n
		};
	} catch {
		return { url: e };
	}
}
// node_modules/viem/_esm/utils/filters/createFilterRequestScope.js
function mn(e, { method: t }) {
	let n = {};
	return e.transport.type === "fallback" && e.transport.onResponse?.(({ method: e, response: r, status: i, transport: a }) => {
		i === "success" && t === e && (n[r] = a.request);
	}), ((t) => n[t] || e.request);
}
// node_modules/viem/_esm/actions/public/createContractEventFilter.js
async function hn(e, t) {
	let { address: n, abi: r, args: i, eventName: a, fromBlock: o, strict: s, toBlock: c } = t, l = mn(e, { method: "eth_newFilter" }), u = a ? H({
		abi: r,
		args: i,
		eventName: a
	}) : void 0, d = await e.request({
		method: "eth_newFilter",
		params: [{
			address: n,
			fromBlock: typeof o == "bigint" ? N(o) : o,
			toBlock: typeof c == "bigint" ? N(c) : c,
			topics: u
		}]
	});
	return {
		abi: r,
		args: i,
		eventName: a,
		id: d,
		request: l(d),
		strict: !!s,
		type: "event"
	};
}
// node_modules/viem/_esm/actions/public/getLogs.js
async function gn(e, { address: t, blockHash: n, fromBlock: r, toBlock: i, event: a, events: o, args: s, strict: c } = {}) {
	let l = c ?? !1, u = o ?? (a ? [a] : void 0), d = [];
	u && (d = [u.flatMap((e) => H({
		abi: [e],
		eventName: e.name,
		args: o ? void 0 : s
	}))], a && (d = d[0]));
	let f;
	f = n ? await e.request({
		method: "eth_getLogs",
		params: [{
			address: t,
			topics: d,
			blockHash: n
		}]
	}) : await e.request({
		method: "eth_getLogs",
		params: [{
			address: t,
			topics: d,
			fromBlock: typeof r == "bigint" ? N(r) : r,
			toBlock: typeof i == "bigint" ? N(i) : i
		}]
	});
	let p = f.map((e) => F(e));
	return u ? rt({
		abi: u,
		args: s,
		logs: p,
		strict: l
	}) : p;
}
// node_modules/viem/_esm/actions/public/getContractEvents.js
async function _n(e, n) {
	let { abi: r, address: i, args: a, blockHash: o, eventName: s, fromBlock: c, toBlock: l, strict: u } = n, d = s ? t({
		abi: r,
		name: s
	}) : void 0, f = d ? void 0 : r.filter((e) => e.type === "event");
	return I(e, gn, "getLogs")({
		address: i,
		args: a,
		blockHash: o,
		event: d,
		events: f,
		fromBlock: c,
		toBlock: l,
		strict: u
	});
}
// node_modules/viem/_esm/utils/observe.js
var U = /*#__PURE__*/ new Map(), vn = /*#__PURE__*/ new Map(), yn = 0;
function W(e, t, n) {
	let r = ++yn, i = () => U.get(e) || [], a = () => {
		let t = i().filter((e) => e.id !== r);
		t.length === 0 ? (U.delete(e), vn.delete(e)) : U.set(e, t);
	}, o = () => {
		let t = i();
		if (!t.some((e) => e.id === r)) return;
		let n = vn.get(e);
		if (t.length === 1 && n) {
			let e = n();
			e instanceof Promise && e.catch(() => {});
		}
		a();
	}, s = i();
	if (U.set(e, [...s, {
		id: r,
		fns: t
	}]), s && s.length > 0) return o;
	let c = {};
	for (let e in t) c[e] = ((...t) => {
		let n = i();
		if (n.length !== 0) for (let r of n) r.fns[e]?.(...t);
	});
	let l = n(c);
	return typeof l == "function" && vn.set(e, l), o;
}
// node_modules/viem/_esm/utils/poll.js
function G(e, { emitOnBegin: t, initialWaitTime: n, interval: r }) {
	let i = !0, a = () => i = !1;
	return (async () => {
		let o;
		t && (o = await e({ unpoll: a })), await en(await n?.(o) ?? r);
		let s = async () => {
			i && (await e({ unpoll: a }), await en(r), s());
		};
		s();
	})(), a;
}
// node_modules/viem/_esm/utils/promise/withCache.js
var bn = /*#__PURE__*/ new Map(), xn = /*#__PURE__*/ new Map();
function Sn(e) {
	let t = (e, t) => ({
		clear: () => t.delete(e),
		get: () => t.get(e),
		set: (n) => t.set(e, n)
	}), n = t(e, bn), r = t(e, xn);
	return {
		clear: () => {
			n.clear(), r.clear();
		},
		promise: n,
		response: r
	};
}
async function Cn(e, { cacheKey: t, cacheTime: n = 1e400 }) {
	let r = Sn(t), i = r.response.get();
	if (i && n > 0 && Date.now() - i.created.getTime() < n) return i.data;
	let a = r.promise.get();
	a || (a = e(), r.promise.set(a));
	try {
		let e = await a;
		return r.response.set({
			created: /* @__PURE__ */ new Date(),
			data: e
		}), e;
	} finally {
		r.promise.clear();
	}
}
// node_modules/viem/_esm/actions/public/getBlockNumber.js
var wn = (e) => `blockNumber.${e}`;
async function K(e, { cacheTime: t = e.cacheTime } = {}) {
	let n = await Cn(() => e.request({ method: "eth_blockNumber" }), {
		cacheKey: wn(e.uid),
		cacheTime: t
	});
	return BigInt(n);
}
// node_modules/viem/_esm/actions/public/getFilterChanges.js
async function Tn(e, { filter: t }) {
	let n = "strict" in t && t.strict, r = await t.request({
		method: "eth_getFilterChanges",
		params: [t.id]
	});
	if (typeof r[0] == "string") return r;
	let i = r.map((e) => F(e));
	return !("abi" in t) || !t.abi ? i : rt({
		abi: t.abi,
		eventName: t.eventName,
		logs: i,
		strict: n
	});
}
// node_modules/viem/_esm/actions/public/uninstallFilter.js
async function En(e, { filter: t }) {
	return t.request({
		method: "eth_uninstallFilter",
		params: [t.id]
	});
}
// node_modules/viem/_esm/actions/public/watchContractEvent.js
function Dn(e, t) {
	let { abi: n, address: r, args: i, batch: o = !0, eventName: s, fromBlock: c, onError: l, onLogs: u, poll: d, pollingInterval: p = e.pollingInterval, strict: m } = t;
	return (d === void 0 ? typeof c == "bigint" || e.transport.type !== "webSocket" && e.transport.type !== "ipc" && (e.transport.type !== "fallback" || e.transport.transports[0].config.type !== "webSocket" && e.transport.transports[0].config.type !== "ipc") : d) ? (() => {
		let t = m ?? !1;
		return W(b([
			"watchContractEvent",
			r,
			i,
			o,
			e.uid,
			s,
			p,
			t,
			c
		]), {
			onLogs: u,
			onError: l
		}, (a) => {
			let l = !0, u = c === void 0 ? void 0 : c - 1n, d, f = !1, m = (e) => {
				if (e.length !== 0) {
					if (o) a.onLogs(e);
					else for (let t of e) a.onLogs([t]);
				}
			}, h = (a, o) => I(e, _n, "getContractEvents")({
				abi: n,
				address: r,
				args: i,
				eventName: s,
				fromBlock: a,
				toBlock: o,
				strict: t
			}), g = G(async () => {
				if (!f) {
					try {
						d = await I(e, hn, "createContractEventFilter")({
							abi: n,
							address: r,
							args: i,
							eventName: s,
							strict: t,
							fromBlock: c
						});
					} catch {}
					if (f = !0, d) return;
				}
				try {
					if (d) {
						let t = await I(e, Tn, "getFilterChanges")({ filter: d });
						m(t);
						return;
					}
					let t = await I(e, K, "getBlockNumber")({});
					u ??= t;
					let n = t - u;
					for (; u < t;) {
						let e = u + 1n, r = u + n, i = r < t ? r : t, a = await h(e, i).catch((t) => {
							if (e === i || !On(t)) throw t;
						});
						if (!l) return;
						a ? (u = i, m(a)) : n = (i - e + 1n) / 2n;
					}
				} catch (e) {
					d && e instanceof R && (f = !1), a.onError?.(e);
				}
			}, {
				emitOnBegin: !0,
				interval: p
			});
			return async () => {
				l = !1, d && await I(e, En, "uninstallFilter")({ filter: d }), g();
			};
		});
	})() : (() => {
		let t = m ?? !1, c = b([
			"watchContractEvent",
			r,
			i,
			o,
			e.uid,
			s,
			p,
			t
		]), d = !0, g = () => d = !1;
		return W(c, {
			onLogs: u,
			onError: l
		}, (t) => ((async () => {
			try {
				let o = (() => {
					if (e.transport.type === "fallback") {
						let t = e.transport.transports.find((e) => e.config.type === "webSocket" || e.config.type === "ipc");
						return t ? t.value : e.transport;
					}
					return e.transport;
				})(), c = !!(s || m), l = s ? H({
					abi: n,
					eventName: s,
					args: i
				}) : [], { unsubscribe: u } = await o.subscribe({
					params: ["logs", {
						address: r,
						topics: l
					}],
					onData(e) {
						if (!d) return;
						let r = e.result;
						try {
							let e = ze({
								abi: n,
								data: r.data,
								eventName: s,
								topics: r.topics,
								strict: m
							}), i = F(r, {
								args: e.args,
								eventName: e.eventName
							});
							t.onLogs([i]);
						} catch (e) {
							if (c && (e instanceof Qe || e instanceof be || e instanceof h)) return;
							let n, i;
							if (e instanceof a || e instanceof f) {
								if (m) return;
								n = e.abiItem.name, i = e.abiItem.inputs?.some((e) => !("name" in e && e.name));
							}
							let o = F(r, {
								args: i ? [] : {},
								eventName: n
							});
							t.onLogs([o]);
						}
					},
					onError(e) {
						t.onError?.(e);
					}
				});
				g = u, d || g();
			} catch (e) {
				l?.(e);
			}
		})(), () => g()));
	})();
}
function On(e) {
	if (!(e instanceof A)) return !0;
	let t = e.walk((e) => e instanceof D || e instanceof S);
	return t ? t instanceof S && t.code === 429 || t instanceof D && t.status === void 0 ? !1 : t.status !== 401 && t.status !== 403 && t.status !== 429 : !0;
}
// node_modules/viem/_esm/utils/uid.js
var kn = 256, An = kn, jn;
function Mn(e = 11) {
	if (!jn || An + e > kn * 2) {
		jn = "", An = 0;
		for (let e = 0; e < kn; e++) jn += (256 + Math.random() * 256 | 0).toString(16).substring(1);
	}
	return jn.substring(An, An++ + e);
}
// node_modules/viem/_esm/clients/createClient.js
function Nn(e) {
	let { batch: t, chain: n, ccipRead: r, dataSuffix: i, key: a = "base", name: o = "Base Client", tokens: s, type: c = "base" } = e, l = e.experimental_blockTag ?? (typeof n?.experimental_preconfirmationTime == "number" ? "pending" : void 0), d = n?.blockTime ?? 12e3, f = Math.min(Math.max(Math.floor(d / 2), 500), 4e3), p = e.pollingInterval ?? f, m = e.cacheTime ?? Math.min(p, Math.floor(d / 2)), h = e.account ? u(e.account) : void 0, { config: g, request: _, value: v } = e.transport({
		account: h,
		chain: n,
		pollingInterval: p
	});
	return In({
		account: h,
		batch: t,
		cacheTime: m,
		ccipRead: r,
		chain: n,
		dataSuffix: i,
		key: a,
		name: o,
		pollingInterval: p,
		request: _,
		tokens: s,
		transport: {
			...g,
			...v
		},
		type: c,
		uid: Mn(),
		...l ? { experimental_blockTag: l } : {}
	});
}
var Pn = /* @__PURE__ */ new WeakSet(), Fn = 0;
function In(e) {
	function t(r, i) {
		return (a) => {
			let o = a(r);
			for (let t in e) t !== "scope" && delete o[t];
			let s = {
				...r,
				...o
			};
			for (let e in o) {
				let t = r[e], n = o[e];
				Ln(t) && Ln(n) && (s[e] = {
					...t,
					...n
				});
			}
			let c = [...i, a], { scope: l } = s;
			return Object.assign(s, {
				extend: t(s, c),
				scope: typeof l == "function" && Pn.has(l) ? n(c) : l
			});
		};
	}
	function n(t) {
		let n = /* @__PURE__ */ new WeakMap(), r = (r = {}) => {
			let i = r.signal && n.get(r.signal);
			if (i) return i;
			let a = `scope.${Fn++}`, o = new AbortController(), { signal: s } = r;
			s?.aborted ? o.abort(s.reason) : s?.addEventListener("abort", () => o.abort(s.reason), { once: !0 });
			let c = (t, n) => e.request(t, {
				...n,
				signal: n?.signal ?? o.signal,
				uid: n?.uid ?? a
			}), l = t.reduce((e, t) => e.extend(t), In({
				...e,
				request: c,
				uid: a
			}));
			return s && n.set(s, l), l;
		};
		return Pn.add(r), r;
	}
	return Object.assign(e, {
		extend: t(e, []),
		scope: n([])
	});
}
function Ln(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function q(e, t) {
	let n = (n = {}) => t(e, n);
	for (let r of [
		"call",
		"calls",
		"callWithPeriod",
		"estimateGas",
		"prepare",
		"prepareRecipient",
		"predict",
		"simulate"
	]) if (Object.hasOwn(t, r)) {
		let i = t[r];
		n[r] = (t = {}) => i.length === 1 ? i(t) : i(e, t);
	}
	for (let e of ["extractEvent", "extractEvents"]) Object.hasOwn(t, e) && (n[e] = t[e]);
	return n;
}
// node_modules/viem/_esm/utils/ens/errors.js
function Rn(e) {
	if (!(e instanceof A)) return !1;
	let t = e.walk((e) => e instanceof x);
	return t instanceof x ? t.data?.errorName === "HttpError" || t.data?.errorName === "ResolverError" || t.data?.errorName === "ResolverNotContract" || t.data?.errorName === "ResolverNotFound" || t.data?.errorName === "ReverseAddressMismatch" || t.data?.errorName === "UnsupportedResolverProfile" : !1;
}
// node_modules/viem/_esm/utils/ens/encodedLabelToLabelhash.js
function zn(e) {
	if (e.length !== 66 || e.indexOf("[") !== 0 || e.indexOf("]") !== 65) return null;
	let t = `0x${e.slice(1, 65)}`;
	return Ce(t) ? t : null;
}
// node_modules/viem/_esm/utils/ens/namehash.js
function Bn(e) {
	let t = (/* @__PURE__ */ new Uint8Array(32)).fill(0);
	if (!e) return Ee(t);
	let n = e.split(".");
	for (let e = n.length - 1; e >= 0; --e) {
		let r = zn(n[e]), i = r ? ke(r) : j(M(n[e]), "bytes");
		t = j(fe([t, i]), "bytes");
	}
	return Ee(t);
}
// node_modules/viem/_esm/utils/ens/encodeLabelhash.js
function Vn(e) {
	return `[${e.slice(2)}]`;
}
// node_modules/viem/_esm/utils/ens/labelhash.js
function Hn(e) {
	let t = (/* @__PURE__ */ new Uint8Array(32)).fill(0);
	return e ? zn(e) || j(M(e)) : Ee(t);
}
// node_modules/viem/_esm/utils/ens/packetToBytes.js
function Un(e) {
	let t = e.replace(/^\.|\.$/gm, "");
	if (t.length === 0) return /* @__PURE__ */ new Uint8Array(1);
	let n = new Uint8Array(M(t).byteLength + 2), r = 0, i = t.split(".");
	for (let e = 0; e < i.length; e++) {
		let t = M(i[e]);
		t.byteLength > 255 && (t = M(Vn(Hn(i[e])))), n[r] = t.length, n.set(t, r + 1), r += t.length + 1;
	}
	return n.byteLength === r + 1 ? n : n.slice(0, r + 1);
}
// node_modules/viem/_esm/actions/ens/getEnsAddress.js
async function Wn(e, t) {
	let { blockNumber: r, blockTag: a, coinType: o, name: s, gatewayUrls: c, strict: l } = t, { chain: u } = e, d = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!u) throw Error("client chain not configured. universalResolverAddress is required.");
		return he({
			blockNumber: r,
			chain: u,
			contract: "ensUniversalResolver"
		});
	})(), f = u?.ensTlds;
	if (f && !f.some((e) => s.endsWith(e))) return null;
	let p = o == null ? [Bn(s)] : [Bn(s), BigInt(o)];
	try {
		let t = y({
			abi: i,
			functionName: "addr",
			args: p
		}), l = {
			address: d,
			abi: n,
			functionName: "resolveWithGateways",
			args: [
				Ae(Un(s)),
				t,
				c ?? ["x-batch-gateway:true"]
			],
			blockNumber: r,
			blockTag: a
		}, u = await I(e, L, "readContract")(l);
		if (u[0] === "0x") return null;
		let f = Gn({
			coinType: o,
			data: u[0],
			args: p
		});
		return f === "0x" || Te(f) === "0x00" ? null : f;
	} catch (e) {
		if (l) throw e;
		if (Rn(e)) return null;
		throw e;
	}
}
function Gn({ coinType: e, data: t, args: n }) {
	try {
		return p({
			abi: i,
			args: n,
			functionName: "addr",
			data: t
		});
	} catch (n) {
		if (e == null) throw n;
		let r = Te(t);
		if (Pe(r) === 20) return je(r);
		throw n;
	}
}
// node_modules/viem/_esm/errors/ens.js
var Kn = class extends A {
	constructor({ data: e }) {
		super("Unable to extract image from metadata. The metadata may be malformed or invalid.", {
			metaMessages: [
				"- Metadata must be a JSON object with at least an `image`, `image_url` or `image_data` property.",
				"",
				`Provided data: ${JSON.stringify(e)}`
			],
			name: "EnsAvatarInvalidMetadataError"
		});
	}
}, J = class extends A {
	constructor({ reason: e }) {
		super(`ENS NFT avatar URI is invalid. ${e}`, { name: "EnsAvatarInvalidNftUriError" });
	}
}, qn = class extends A {
	constructor({ uri: e }) {
		super(`Unable to resolve ENS avatar URI "${e}". The URI may be malformed, invalid, or does not respond with a valid image.`, { name: "EnsAvatarUriResolutionError" });
	}
}, Jn = class extends A {
	constructor({ namespace: e }) {
		super(`ENS NFT avatar namespace "${e}" is not supported. Must be "erc721" or "erc1155".`, { name: "EnsAvatarUnsupportedNamespaceError" });
	}
}, Yn = /(?<protocol>https?:\/\/[^/]*|ipfs:\/|ipns:\/|ar:\/)?(?<root>\/)?(?<subpath>ipfs\/|ipns\/)?(?<target>[\w\-.]+)(?<subtarget>\/.*)?/, Xn = /^(Qm[1-9A-HJ-NP-Za-km-z]{44,}|b[A-Za-z2-7]{58,}|B[A-Z2-7]{58,}|z[1-9A-HJ-NP-Za-km-z]{48,}|F[0-9A-F]{50,})(\/(?<target>[\w\-.]+))?(?<subtarget>\/.*)?$/, Zn = /^data:([a-zA-Z\-/+]*);base64,([^"].*)/, Qn = /^data:([a-zA-Z\-/+]*)?(;[a-zA-Z0-9].*?)?(,)/;
async function $n(e) {
	try {
		let t = await fetch(e, { method: "HEAD" });
		return t.status === 200 && t.headers.get("content-type")?.startsWith("image/");
	} catch (t) {
		return typeof t == "object" && t.response !== void 0 || !Object.hasOwn(globalThis, "Image") ? !1 : new Promise((t) => {
			let n = new Image();
			n.onload = () => {
				t(!0);
			}, n.onerror = () => {
				t(!1);
			}, n.src = e;
		});
	}
}
function er(e, t) {
	return e ? e.endsWith("/") ? e.slice(0, -1) : e : t;
}
function tr({ uri: e, gatewayUrls: t }) {
	let n = Zn.test(e);
	if (n) return {
		uri: e,
		isOnChain: !0,
		isEncoded: n
	};
	let r = er(t?.ipfs, "https://ipfs.io"), i = er(t?.arweave, "https://arweave.net"), { protocol: a, subpath: o, target: s, subtarget: c = "" } = e.match(Yn)?.groups || {}, l = a === "ipns:/" || o === "ipns/", u = a === "ipfs:/" || o === "ipfs/" || Xn.test(e);
	if (e.startsWith("http") && !l && !u) {
		let n = e;
		return t?.arweave && (n = e.replace(/https:\/\/arweave.net/g, t?.arweave)), {
			uri: n,
			isOnChain: !1,
			isEncoded: !1
		};
	}
	if ((l || u) && s) return {
		uri: `${r}/${l ? "ipns" : "ipfs"}/${s}${c}`,
		isOnChain: !1,
		isEncoded: !1
	};
	if (a === "ar:/" && s) return {
		uri: `${i}/${s}${c || ""}`,
		isOnChain: !1,
		isEncoded: !1
	};
	let d = e.replace(Qn, "");
	if (d.startsWith("<svg") && (d = `data:image/svg+xml;base64,${Ct(d)}`), d.startsWith("data:") || d.startsWith("{")) return {
		uri: d,
		isOnChain: !0,
		isEncoded: !1
	};
	throw new qn({ uri: e });
}
function nr(e) {
	if (typeof e != "object" || !("image" in e) && !("image_url" in e) && !("image_data" in e)) throw new Kn({ data: e });
	return e.image || e.image_url || e.image_data;
}
async function rr({ gatewayUrls: e, uri: t }) {
	try {
		return await ir({
			gatewayUrls: e,
			uri: nr(await fetch(t).then((e) => e.json()))
		});
	} catch {
		throw new qn({ uri: t });
	}
}
async function ir({ gatewayUrls: e, uri: t }) {
	let { uri: n, isOnChain: r } = tr({
		uri: t,
		gatewayUrls: e
	});
	if (r || await $n(n)) return n;
	throw new qn({ uri: t });
}
function ar(e) {
	let t = e;
	t.startsWith("did:nft:") && (t = t.replace("did:nft:", "").replace(/_/g, "/"));
	let [n, r, i] = t.split("/"), [a, o] = n.split(":"), [s, c] = r.split(":");
	if (!a || a.toLowerCase() !== "eip155") throw new J({ reason: "Only EIP-155 supported" });
	if (!o) throw new J({ reason: "Chain ID not found" });
	if (!c) throw new J({ reason: "Contract address not found" });
	if (!i) throw new J({ reason: "Token ID not found" });
	if (!s) throw new J({ reason: "ERC namespace not found" });
	return {
		chainID: Number.parseInt(o, 10),
		namespace: s.toLowerCase(),
		contractAddress: c,
		tokenID: i
	};
}
async function or(e, { nft: t }) {
	if (t.namespace === "erc721") return L(e, {
		address: t.contractAddress,
		abi: [{
			name: "tokenURI",
			type: "function",
			stateMutability: "view",
			inputs: [{
				name: "tokenId",
				type: "uint256"
			}],
			outputs: [{
				name: "",
				type: "string"
			}]
		}],
		functionName: "tokenURI",
		args: [BigInt(t.tokenID)]
	});
	if (t.namespace === "erc1155") return L(e, {
		address: t.contractAddress,
		abi: [{
			name: "uri",
			type: "function",
			stateMutability: "view",
			inputs: [{
				name: "_id",
				type: "uint256"
			}],
			outputs: [{
				name: "",
				type: "string"
			}]
		}],
		functionName: "uri",
		args: [BigInt(t.tokenID)]
	});
	throw new Jn({ namespace: t.namespace });
}
function sr({ nft: e, uri: t }) {
	let n = e.namespace === "erc1155" ? N(BigInt(e.tokenID), { size: 32 }).slice(2) : e.tokenID;
	return t.replace(/(?:0x)?{id}/, n);
}
// node_modules/viem/_esm/utils/ens/avatar/parseAvatarRecord.js
async function cr(e, { gatewayUrls: t, record: n }) {
	return /eip155:/i.test(n) ? lr(e, {
		gatewayUrls: t,
		record: n
	}) : ir({
		uri: n,
		gatewayUrls: t
	});
}
async function lr(e, { gatewayUrls: t, record: n }) {
	let r = ar(n), { uri: i, isOnChain: a, isEncoded: o } = tr({
		uri: await or(e, { nft: r }),
		gatewayUrls: t
	});
	if (a && (i.includes("data:application/json;base64,") || i.startsWith("{"))) {
		let e = o ? lt(i.replace("data:application/json;base64,", "").replace(/\s/g, "")) : i;
		return ir({
			uri: nr(JSON.parse(e)),
			gatewayUrls: t
		});
	}
	return rr({
		gatewayUrls: t,
		uri: sr({
			nft: r,
			uri: i
		})
	});
}
// node_modules/viem/_esm/actions/ens/getEnsText.js
async function ur(e, t) {
	let { blockNumber: r, blockTag: i, key: a, name: o, gatewayUrls: s, strict: c } = t, { chain: l } = e, u = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!l) throw Error("client chain not configured. universalResolverAddress is required.");
		return he({
			blockNumber: r,
			chain: l,
			contract: "ensUniversalResolver"
		});
	})(), d = l?.ensTlds;
	if (d && !d.some((e) => o.endsWith(e))) return null;
	try {
		let t = {
			address: u,
			abi: n,
			args: [
				Ae(Un(o)),
				y({
					abi: de,
					functionName: "text",
					args: [Bn(o), a]
				}),
				s ?? ["x-batch-gateway:true"]
			],
			functionName: "resolveWithGateways",
			blockNumber: r,
			blockTag: i
		}, c = await I(e, L, "readContract")(t);
		if (c[0] === "0x") return null;
		let l = p({
			abi: de,
			functionName: "text",
			data: c[0]
		});
		return l === "" ? null : l;
	} catch (e) {
		if (c) throw e;
		if (Rn(e)) return null;
		throw e;
	}
}
// node_modules/viem/_esm/actions/ens/getEnsAvatar.js
async function dr(e, { blockNumber: t, blockTag: n, assetGatewayUrls: r, name: i, gatewayUrls: a, strict: o, universalResolverAddress: s }) {
	let c = await I(e, ur, "getEnsText")({
		blockNumber: t,
		blockTag: n,
		key: "avatar",
		name: i,
		universalResolverAddress: s,
		gatewayUrls: a,
		strict: o
	});
	if (!c) return null;
	try {
		return await cr(e, {
			record: c,
			gatewayUrls: r
		});
	} catch {
		return null;
	}
}
// node_modules/viem/_esm/actions/ens/getEnsName.js
async function fr(e, t) {
	let { address: n, blockNumber: r, blockTag: i, coinType: a = 60n, gatewayUrls: o, strict: s } = t, { chain: c } = e, l = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!c) throw Error("client chain not configured. universalResolverAddress is required.");
		return he({
			blockNumber: r,
			chain: c,
			contract: "ensUniversalResolver"
		});
	})();
	try {
		let t = {
			address: l,
			abi: le,
			args: [
				n,
				a,
				o ?? ["x-batch-gateway:true"]
			],
			functionName: "reverseWithGateways",
			blockNumber: r,
			blockTag: i
		}, [s] = await I(e, L, "readContract")(t);
		return s || null;
	} catch (e) {
		if (s) throw e;
		if (Rn(e)) return null;
		throw e;
	}
}
// node_modules/viem/_esm/actions/ens/getEnsResolver.js
async function pr(e, t) {
	let { blockNumber: n, blockTag: r, name: i } = t, { chain: a } = e, o = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!a) throw Error("client chain not configured. universalResolverAddress is required.");
		return he({
			blockNumber: n,
			chain: a,
			contract: "ensUniversalResolver"
		});
	})(), s = a?.ensTlds;
	if (s && !s.some((e) => i.endsWith(e))) throw Error(`${i} is not a valid ENS TLD (${s?.join(", ")}) for chain "${a.name}" (id: ${a.id}).`);
	let [c] = await I(e, L, "readContract")({
		address: o,
		abi: [{
			inputs: [{ type: "bytes" }],
			name: "findResolver",
			outputs: [
				{ type: "address" },
				{ type: "bytes32" },
				{ type: "uint256" }
			],
			stateMutability: "view",
			type: "function"
		}],
		functionName: "findResolver",
		args: [Ae(Un(i))],
		blockNumber: n,
		blockTag: r
	});
	return c;
}
// node_modules/viem/_esm/actions/public/createAccessList.js
async function mr(e, t) {
	let { account: n = e.account, blockNumber: r, blockTag: i = "latest", blobs: a, data: o, gas: s, gasPrice: c, maxFeePerBlobGas: l, maxFeePerGas: d, maxPriorityFeePerGas: f, to: p, value: m, ...h } = t, g = n ? u(n) : void 0;
	try {
		ge(t);
		let n = (typeof r == "bigint" ? N(r) : void 0) || i, u = e.chain?.formatters?.transactionRequest?.format, _ = (u || E)({
			...ve(h, { format: u }),
			account: g,
			blobs: a,
			data: o,
			gas: s,
			gasPrice: c,
			maxFeePerBlobGas: l,
			maxFeePerGas: d,
			maxPriorityFeePerGas: f,
			to: p,
			value: m
		}, "createAccessList"), v = await e.request({
			method: "eth_createAccessList",
			params: [_, n]
		});
		if (v.error) throw new A(v.error, { details: v.error });
		return {
			accessList: v.accessList,
			gasUsed: BigInt(v.gasUsed)
		};
	} catch (n) {
		throw te(n, {
			...t,
			account: g,
			chain: e.chain
		});
	}
}
// node_modules/viem/_esm/actions/public/createBlockFilter.js
async function hr(e) {
	let t = mn(e, { method: "eth_newBlockFilter" }), n = await e.request({ method: "eth_newBlockFilter" });
	return {
		id: n,
		request: t(n),
		type: "block"
	};
}
// node_modules/viem/_esm/actions/public/createEventFilter.js
async function gr(e, { address: t, args: n, event: r, events: i, fromBlock: a, strict: o, toBlock: s } = {}) {
	let c = i ?? (r ? [r] : void 0), l = mn(e, { method: "eth_newFilter" }), u = [];
	c && (u = [c.flatMap((e) => H({
		abi: [e],
		eventName: e.name,
		args: n
	}))], r && (u = u[0]));
	let d = await e.request({
		method: "eth_newFilter",
		params: [{
			address: t,
			fromBlock: typeof a == "bigint" ? N(a) : a,
			toBlock: typeof s == "bigint" ? N(s) : s,
			...u.length ? { topics: u } : {}
		}]
	});
	return {
		abi: c,
		args: n,
		eventName: r ? r.name : void 0,
		fromBlock: a,
		id: d,
		request: l(d),
		strict: !!o,
		toBlock: s,
		type: "event"
	};
}
// node_modules/viem/_esm/actions/public/createPendingTransactionFilter.js
async function _r(e) {
	let t = mn(e, { method: "eth_newPendingTransactionFilter" }), n = await e.request({ method: "eth_newPendingTransactionFilter" });
	return {
		id: n,
		request: t(n),
		type: "transaction"
	};
}
// node_modules/viem/_esm/actions/public/getBalance.js
async function vr(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = e.experimental_blockTag ?? "latest", requireCanonical: a }) {
	let o = pe({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	});
	if (e.batch?.multicall && e.chain?.contracts?.multicall3) {
		let o = e.chain.contracts.multicall3.address, s = y({
			abi: d,
			functionName: "getEthBalance",
			args: [t]
		}), { data: c } = await I(e, _e, "call")({
			to: o,
			data: s,
			blockHash: n,
			blockNumber: r,
			blockTag: i,
			requireCanonical: a
		});
		return p({
			abi: d,
			functionName: "getEthBalance",
			args: [t],
			data: c || "0x"
		});
	}
	let s = await e.request({
		method: "eth_getBalance",
		params: [t, o]
	});
	return BigInt(s);
}
// node_modules/viem/_esm/actions/public/getBlobBaseFee.js
async function yr(e) {
	let t = await e.request({ method: "eth_blobBaseFee" });
	return BigInt(t);
}
// node_modules/viem/_esm/actions/public/getBlockReceipts.js
async function br(e, { blockHash: t, blockNumber: n, blockTag: r = e.experimental_blockTag ?? "latest" } = {}) {
	let i = n === void 0 ? void 0 : N(n), a = await e.request({
		method: "eth_getBlockReceipts",
		params: [t || i || r]
	}, { dedupe: !!(t || i) });
	if (!a) throw new et({
		blockHash: t,
		blockNumber: n
	});
	let o = e.chain?.formatters?.transactionReceipt?.format || qt;
	return a.map((e) => o(e, "getBlockReceipts"));
}
// node_modules/viem/_esm/actions/public/getBlockTransactionCount.js
async function xr(e, { blockHash: t, blockNumber: n, blockTag: r = "latest" } = {}) {
	let i = n === void 0 ? void 0 : N(n), a;
	return a = t ? await e.request({
		method: "eth_getBlockTransactionCountByHash",
		params: [t]
	}, { dedupe: !0 }) : await e.request({
		method: "eth_getBlockTransactionCountByNumber",
		params: [i || r]
	}, { dedupe: !!i }), Ne(a);
}
// node_modules/viem/_esm/actions/public/getDelegation.js
async function Sr(e, { address: t, blockNumber: n, blockTag: r = "latest" }) {
	let i = await Kt(e, {
		address: t,
		...n === void 0 ? { blockTag: r } : { blockNumber: n }
	});
	if (i && Pe(i) === 23 && i.startsWith("0xef0100")) return je(ne(i, 3, 23));
}
// node_modules/viem/_esm/errors/eip712.js
var Cr = class extends A {
	constructor({ address: e }) {
		super(`No EIP-712 domain found on contract "${e}".`, {
			metaMessages: [
				"Ensure that:",
				`- The contract is deployed at the address "${e}".`,
				"- `eip712Domain()` function exists on the contract.",
				"- `eip712Domain()` function matches signature to ERC-5267 specification."
			],
			name: "Eip712DomainNotFoundError"
		});
	}
};
// node_modules/viem/_esm/actions/public/getEip712Domain.js
async function wr(e, t) {
	let { address: n, factory: r, factoryData: i } = t;
	try {
		let [t, a, o, s, c, l, u] = await I(e, L, "readContract")({
			abi: Tr,
			address: n,
			functionName: "eip712Domain",
			factory: r,
			factoryData: i
		});
		return {
			domain: {
				name: a,
				version: o,
				chainId: Number(s),
				verifyingContract: c,
				salt: l
			},
			extensions: u,
			fields: t
		};
	} catch (e) {
		let t = e;
		throw t.name === "ContractFunctionExecutionError" && t.cause.name === "ContractFunctionZeroDataError" ? new Cr({ address: n }) : t;
	}
}
var Tr = [{
	inputs: [],
	name: "eip712Domain",
	outputs: [
		{
			name: "fields",
			type: "bytes1"
		},
		{
			name: "name",
			type: "string"
		},
		{
			name: "version",
			type: "string"
		},
		{
			name: "chainId",
			type: "uint256"
		},
		{
			name: "verifyingContract",
			type: "address"
		},
		{
			name: "salt",
			type: "bytes32"
		},
		{
			name: "extensions",
			type: "uint256[]"
		}
	],
	stateMutability: "view",
	type: "function"
}];
// node_modules/viem/_esm/utils/formatters/feeHistory.js
function Er(e) {
	return {
		baseFeePerGas: e.baseFeePerGas.map((e) => BigInt(e)),
		gasUsedRatio: e.gasUsedRatio,
		oldestBlock: BigInt(e.oldestBlock),
		reward: e.reward?.map((e) => e.map((e) => BigInt(e)))
	};
}
// node_modules/viem/_esm/actions/public/getFeeHistory.js
async function Dr(e, { blockCount: t, blockNumber: n, blockTag: r = "latest", rewardPercentiles: i }) {
	let a = typeof n == "bigint" ? N(n) : void 0;
	return Er(await e.request({
		method: "eth_feeHistory",
		params: [
			N(t),
			a || r,
			i
		]
	}, { dedupe: !!a }));
}
// node_modules/viem/_esm/actions/public/getFilterLogs.js
async function Or(e, { filter: t }) {
	let n = t.strict ?? !1, r = (await t.request({
		method: "eth_getFilterLogs",
		params: [t.id]
	})).map((e) => F(e));
	return t.abi ? rt({
		abi: t.abi,
		eventName: t.eventName,
		logs: r,
		strict: n
	}) : r;
}
// node_modules/viem/_esm/utils/formatters/proof.js
function kr(e) {
	return e.map((e) => ({
		...e,
		value: BigInt(e.value)
	}));
}
function Ar(e) {
	return {
		...e,
		balance: e.balance ? BigInt(e.balance) : void 0,
		nonce: e.nonce ? Ne(e.nonce) : void 0,
		storageProof: e.storageProof ? kr(e.storageProof) : void 0
	};
}
// node_modules/viem/_esm/actions/public/getProof.js
async function jr(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a, storageKeys: o }) {
	let s = pe({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	});
	return Ar(await e.request({
		method: "eth_getProof",
		params: [
			t,
			o,
			s
		]
	}));
}
// node_modules/viem/_esm/actions/public/getRawTransaction.js
async function Mr(e, { hash: t }) {
	let n = await e.request({
		method: "eth_getRawTransactionByHash",
		params: [t]
	}, { dedupe: !0 });
	if (!n) throw new m({ hash: t });
	return n;
}
// node_modules/viem/_esm/actions/public/getStorageAt.js
async function Nr(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a, slot: o }) {
	let s = pe({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	});
	return await e.request({
		method: "eth_getStorageAt",
		params: [
			t,
			o,
			s
		]
	});
}
// node_modules/viem/_esm/actions/public/getStorageValues.js
async function Pr(e, { blockHash: t, blockNumber: n, blockTag: r = "latest", requireCanonical: i, requests: a }) {
	let o = pe({
		blockHash: t,
		blockNumber: n,
		blockTag: r,
		requireCanonical: i
	});
	return e.request({
		method: "eth_getStorageValues",
		params: [a, o]
	});
}
// node_modules/viem/_esm/actions/public/getTransactionConfirmations.js
async function Fr(e, { hash: t, transactionReceipt: n }) {
	let [r, i] = await Promise.all([I(e, K, "getBlockNumber")({}), t ? I(e, V, "getTransaction")({ hash: t }) : void 0]), a = n?.blockNumber || i?.blockNumber;
	if (!a) return 0n;
	let o = r < a ? await I(e, K, "getBlockNumber")({ cacheTime: 0 }) : r;
	return o < a ? 1n : o - a + 1n;
}
// node_modules/viem/_esm/actions/public/getTransactionReceipt.js
async function Y(e, { hash: t }) {
	let n = await e.request({
		method: "eth_getTransactionReceipt",
		params: [t]
	}, { dedupe: !0 });
	if (!n) throw new Se({ hash: t });
	return (e.chain?.formatters?.transactionReceipt?.format || qt)(n, "getTransactionReceipt");
}
// node_modules/viem/_esm/actions/public/simulateBlocks.js
async function Ir(e, t) {
	let { blockNumber: n, blockTag: r = e.experimental_blockTag ?? "latest", blocks: i, returnFullTransactions: a, traceTransfers: o, validation: s } = t;
	try {
		let t = [];
		for (let e of i) {
			let n = e.blockOverrides ? l(e.blockOverrides) : void 0, r = e.calls.map((e) => {
				let t = e, n = t.account ? u(t.account) : void 0, r = t.abi ? y(t) : t.data, i = {
					...t,
					account: n,
					data: t.dataSuffix ? fe([r || "0x", t.dataSuffix]) : r,
					from: t.from ?? n?.address
				};
				return ge(i), E(i);
			}), i = e.stateOverrides ? ce(e.stateOverrides) : void 0;
			t.push({
				blockOverrides: n,
				calls: r,
				stateOverrides: i
			});
		}
		let c = (typeof n == "bigint" ? N(n) : void 0) || r;
		return (await e.request({
			method: "eth_simulateV1",
			params: [{
				blockStateCalls: t,
				returnFullTransactions: a,
				traceTransfers: o,
				validation: s
			}, c]
		})).map((e, t) => ({
			...wt(e),
			calls: e.calls.map((e, n) => {
				let { abi: r, args: a, functionName: o, to: s } = i[t].calls[n], c = e.error?.data ?? e.returnData, l = BigInt(e.gasUsed), u = e.maxUsedGas === void 0 ? void 0 : BigInt(e.maxUsedGas), d = e.logs?.map((e) => F(e)), f = e.status === "0x1" ? "success" : "failure", m = r && f === "success" && c !== "0x" ? p({
					abi: r,
					data: c,
					functionName: o
				}) : null, h = (() => {
					if (f === "success") return;
					let e;
					if (c === "0x" ? e = new ae() : c && (e = new xe({ data: c })), e) return ut(e, {
						abi: r ?? [],
						address: s ?? "0x",
						args: a,
						functionName: o ?? "<unknown>"
					});
				})();
				return {
					data: c,
					gasUsed: l,
					logs: d,
					...u === void 0 ? {} : { maxUsedGas: u },
					status: f,
					...f === "success" ? { result: m } : { error: h }
				};
			})
		}));
	} catch (e) {
		let t = e, n = ie(t, {});
		throw n instanceof _ ? t : n;
	}
}
// node_modules/viem/node_modules/ox/_esm/core/AbiConstructor.js
function Lr(...e) {
	let [t, n] = (() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return [zr(t), n];
		}
		return e;
	})(), { bytecode: r, args: i } = n;
	return s(r, t.inputs?.length && i?.length ? Ue(t.inputs, i) : "0x");
}
function Rr(e) {
	return St(e);
}
function zr(e) {
	let t = e.find((e) => e.type === "constructor");
	if (!t) throw new kt({ name: "constructor" });
	return t;
}
function Br(e, t = {}) {
	return St(e, t);
}
function Vr(e) {
	return ot(e);
}
// node_modules/viem/node_modules/ox/_esm/core/AbiFunction.js
function Hr(...e) {
	let [t, n, r = {}] = (() => {
		if (Array.isArray(e[0])) {
			let [t, n, r, i] = e;
			return [
				Ur(t, n),
				r,
				i
			];
		}
		return e;
	})(), i = Xe(t.outputs, n, r);
	if (!(i && Object.keys(i).length === 0)) return i && Object.keys(i).length === 1 ? Array.isArray(i) ? i[0] : Object.values(i)[0] : i;
}
function X(...e) {
	let [t, n = []] = (() => {
		if (Array.isArray(e[0])) {
			let [t, n, r] = e;
			return [Ur(t, n, { args: r }), r];
		}
		let [t, n] = e;
		return [t, n];
	})(), { overloads: r } = t, i = r ? Ur([t, ...r], t.name, { args: n }) : t, a = Wr(i), o = n.length > 0 ? Ue(i.inputs, n) : void 0;
	return o ? s(a, o) : a;
}
function Z(e, t = {}) {
	return St(e, t);
}
function Ur(e, t, n) {
	let r = Dt(e, t, n);
	if (r.type !== "function") throw new kt({
		name: t,
		type: "function"
	});
	return r;
}
function Wr(e) {
	return gt(e);
}
// node_modules/viem/_esm/actions/public/simulateCalls.js
var Gr = "0x6080604052348015600e575f80fd5b5061016d8061001c5f395ff3fe608060405234801561000f575f80fd5b5060043610610029575f3560e01c8063f8b2cb4f1461002d575b5f80fd5b610047600480360381019061004291906100db565b61005d565b604051610054919061011e565b60405180910390f35b5f8173ffffffffffffffffffffffffffffffffffffffff16319050919050565b5f80fd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6100aa82610081565b9050919050565b6100ba816100a0565b81146100c4575f80fd5b50565b5f813590506100d5816100b1565b92915050565b5f602082840312156100f0576100ef61007d565b5b5f6100fd848285016100c7565b91505092915050565b5f819050919050565b61011881610106565b82525050565b5f6020820190506101315f83018461010f565b9291505056fea26469706673582212203b9fe929fe995c7cf9887f0bdba8a36dd78e8b73f149b17d2d9ad7cd09d2dc6264736f6c634300081a0033", Kr = "0x608060405234801561000f575f5ffd5b5060043610610029575f3560e01c8063fd00430c1461002d575b5f5ffd5b6100476004803603810190610042919061012b565b610049565b005b80825f375f5f825f865afa610060573d5f5f3e3d5ffd5b3d5f5f3e3d5ff35b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61009982610070565b9050919050565b6100a98161008f565b81146100b3575f5ffd5b50565b5f813590506100c4816100a0565b92915050565b5f5ffd5b5f5ffd5b5f5ffd5b5f5f83601f8401126100eb576100ea6100ca565b5b8235905067ffffffffffffffff811115610108576101076100ce565b5b602083019150836001820283011115610124576101236100d2565b5b9250929050565b5f5f5f6040848603121561014257610141610068565b5b5f61014f868287016100b6565b935050602084013567ffffffffffffffff8111156101705761016f61006c565b5b61017c868287016100d6565b9250925050925092509256fea2646970667358221220635ed99185cacf3f2acba6921f23687c969cec2bbaf5f9ad599f507e6e105e6964736f6c63430008230033", Q = 1000000n, qr = 3735928559n, Jr = Vr(Br("event Transfer(address indexed from, address indexed to, uint256 value)")), Yr = Z("function balanceOf(address) returns (uint256)"), Xr = Z("function decimals() returns (uint256)"), Zr = Z("function tokenURI(uint256) returns (string)"), Qr = Z("function symbol() returns (string)"), $r = Z("function query(address target, bytes data)");
async function ei(e, t) {
	let { blockNumber: n, blockTag: r, calls: i, stateOverrides: a, traceAssetChanges: o, traceTransfers: s, validation: c } = t, l = t.account ? u(t.account) : void 0;
	if (o && !l) throw new A("`account` is required when `traceAssetChanges` is true");
	let d = l ? Lr(Rr("constructor(bytes, bytes)"), {
		bytecode: ee,
		args: [Gr, X(Z("function getBalance(address)"), [l.address])]
	}) : void 0, f = r ?? e.experimental_blockTag ?? "latest", p = n;
	if (o && typeof p != "bigint" && f !== "earliest" && f !== "pending") {
		if (f === "latest") p = await K(e, { cacheTime: 0 });
		else {
			let t = await B(e, { blockTag: f });
			if (typeof t.number != "bigint") throw new A(`Block tag \`${f}\` did not resolve to a number.`);
			p = t.number;
		}
	}
	let m = typeof p == "bigint" ? { blockNumber: p } : { blockTag: f }, h = o ? await Ir(e, {
		...m,
		blocks: [{
			calls: i.map((e) => ({
				...e,
				from: l.address
			})),
			stateOverrides: a
		}],
		traceTransfers: s,
		validation: c
	}) : void 0, g = h ? [.../* @__PURE__ */ new Set([...ti(h[0].calls.flatMap((e) => e.logs ?? []), l.address), ...t.calls.map((e) => e.to?.toLowerCase())])].filter((e) => !!e && e !== "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee" && e !== "0x0000000000000000000000000000000000000000") : [], _ = ai([
		...l ? [l.address] : [],
		...g,
		...a?.map(({ address: e }) => e) ?? []
	]), v = [{
		address: _,
		code: Kr
	}], [y, b] = await Promise.all([o ? Promise.all([ii(e, {
		account: l.address,
		...m,
		data: d,
		stateOverride: a
	}), ...g.map((t) => ii(e, {
		account: l.address,
		address: t,
		...m,
		data: X(Yr, [l.address]),
		staticCallAddress: _,
		stateOverride: a
	}))]) : [], Ir(e, {
		...m,
		blocks: [{
			calls: [...i, { to: Wt }].map((e) => ({
				...e,
				from: l?.address
			})),
			stateOverrides: a
		}, ...o ? [
			{ calls: [{ data: d }] },
			{
				calls: g.map((e) => ({
					to: _,
					gas: Q,
					data: $(e, X(Yr, [l.address]))
				})),
				stateOverrides: v
			},
			{
				calls: g.map((e) => ({
					to: _,
					gas: Q,
					data: $(e, X(Xr))
				})),
				stateOverrides: v
			},
			{
				calls: g.map((e) => ({
					to: _,
					gas: Q,
					data: $(e, X(Zr, [0n]))
				})),
				stateOverrides: v
			},
			{
				calls: g.map((e) => ({
					to: _,
					gas: Q,
					data: $(e, X(Qr))
				})),
				stateOverrides: v
			}
		] : []],
		traceTransfers: s,
		validation: c
	})]), x = b[0], [S, C, w, T, E] = o ? b.slice(1) : [], { calls: te, ...ne } = x, re = te.slice(0, -1), ie = y.map((e) => ni(e) ? De(e.data) : null), ae = S?.calls ?? [], oe = C?.calls ?? [], se = [...ae, ...oe].map((e) => ni(e) ? De(e.data) : null), D = (w?.calls ?? []).map((e) => ri(e, Xr)), ce = (E?.calls ?? []).map((e) => ri(e, Qr)), le = (T?.calls ?? []).map((e) => ri(e, Zr)), ue = [];
	for (let [e, t] of se.entries()) {
		let n = ie[e], r = y[e], i = typeof n == "bigint" ? n : e > 0 && r?.status === "success" && r.data === "0x" ? 0n : null;
		if (typeof t != "bigint" || typeof i != "bigint") continue;
		let a = D[e - 1], o = ce[e - 1], s = le[e - 1], c = e === 0 ? {
			address: Rt,
			decimals: 18,
			symbol: "ETH"
		} : {
			address: g[e - 1],
			decimals: s || a ? Number(a ?? 1) : void 0,
			symbol: o ?? void 0
		};
		ue.push({
			token: c,
			value: {
				pre: i,
				post: t,
				diff: t - i
			}
		});
	}
	return {
		assetChanges: ue,
		block: ne,
		results: re
	};
}
function $(e, t) {
	return X($r, [e, t]);
}
function ti(e, t) {
	let n = we(t.toLowerCase(), { size: 32 });
	return e.filter((e) => e.topics[0]?.toLowerCase() !== Jr || e.address.toLowerCase() === "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee" ? !1 : e.topics[1]?.toLowerCase() === n || e.topics[2]?.toLowerCase() === n).map((e) => e.address.toLowerCase());
}
function ni(e) {
	return e.status === "success" && /^0x[\da-f]{64}$/i.test(e.data);
}
function ri(e, t) {
	if (e.status === "failure" || e.data === "0x") return null;
	try {
		return Hr(t, e.data);
	} catch {
		return null;
	}
}
async function ii(e, t) {
	let { account: n, address: r, blockNumber: i, blockTag: a, data: o, staticCallAddress: s, stateOverride: c } = t;
	try {
		return {
			data: (await _e({
				...e,
				ccipRead: !1
			}, {
				account: r ? "0x0000000000000000000000000000000000000000" : n,
				data: r ? $(r, o) : o,
				stateOverride: r && s ? [...c ?? [], {
					address: s,
					code: Kr
				}] : c,
				...r ? {
					gas: Q,
					to: s
				} : {},
				...typeof i == "bigint" ? { blockNumber: i } : { blockTag: a }
			})).data ?? "0x",
			status: "success"
		};
	} catch (e) {
		if (!(e instanceof se) || !(e.cause instanceof g)) throw e;
		return {
			data: "0x",
			status: "failure"
		};
	}
}
function ai(e) {
	let t = new Set(e.map((e) => e.toLowerCase())), n = qr;
	for (; t.has(`0x${n.toString(16).padStart(40, "0")}`);) n++;
	return `0x${n.toString(16).padStart(40, "0")}`;
}
// node_modules/viem/_esm/actions/public/verifyMessage.js
async function oi(e, { address: t, message: n, factory: r, factoryData: i, signature: a, ...o }) {
	let s = Ot(n);
	return I(e, Jt, "verifyHash")({
		address: t,
		factory: r,
		factoryData: i,
		hash: s,
		signature: a,
		...o
	});
}
// node_modules/viem/_esm/actions/public/verifyTypedData.js
async function si(e, t) {
	let { address: n, factory: r, factoryData: i, signature: a, message: o, primaryType: s, types: c, domain: l, ...u } = t, d = Re({
		message: o,
		primaryType: s,
		types: c,
		domain: l
	});
	return I(e, Jt, "verifyHash")({
		address: n,
		factory: r,
		factoryData: i,
		hash: d,
		signature: a,
		...u
	});
}
// node_modules/viem/_esm/actions/public/watchBlockNumber.js
function ci(e, { emitOnBegin: t = !1, emitMissed: n, onBlockNumber: r, onError: i, poll: a, pollingInterval: o = e.pollingInterval }) {
	let s = a === void 0 ? e.transport.type !== "webSocket" && e.transport.type !== "ipc" && (e.transport.type !== "fallback" || e.transport.transports[0].config.type !== "webSocket" && e.transport.transports[0].config.type !== "ipc") : a, c = e.chain?.blockTime, l = n ?? (c !== void 0 && o > c / 2), u;
	return s ? W(b([
		"watchBlockNumber",
		e.uid,
		t,
		l,
		o
	]), {
		onBlockNumber: r,
		onError: i
	}, (n) => G(async () => {
		try {
			let t = await I(e, K, "getBlockNumber")({ cacheTime: 0 });
			if (u !== void 0) {
				if (t === u) return;
				if (t - u > 1 && l) for (let e = u + 1n; e < t; e++) n.onBlockNumber(e, u), u = e;
			}
			(u === void 0 || t > u) && (n.onBlockNumber(t, u), u = t);
		} catch (e) {
			n.onError?.(e);
		}
	}, {
		emitOnBegin: t,
		interval: o
	})) : W(b([
		"watchBlockNumber",
		e.uid,
		t,
		l
	]), {
		onBlockNumber: r,
		onError: i
	}, (t) => {
		let n = !0, r = () => n = !1;
		return (async () => {
			try {
				let { unsubscribe: i } = await (() => {
					if (e.transport.type === "fallback") {
						let t = e.transport.transports.find((e) => e.config.type === "webSocket" || e.config.type === "ipc");
						return t ? t.value : e.transport;
					}
					return e.transport;
				})().subscribe({
					params: ["newHeads"],
					onData(e) {
						if (!n) return;
						let r = De(e.result?.number);
						t.onBlockNumber(r, u), u = r;
					},
					onError(e) {
						t.onError?.(e);
					}
				});
				r = i, n || r();
			} catch (e) {
				i?.(e);
			}
		})(), () => r();
	});
}
// node_modules/viem/_esm/actions/public/waitForTransactionReceipt.js
async function li(e, t) {
	let { checkReplacement: n = e.chain?.supportsTransactionReplacementDetection ?? !0, confirmations: r = 1, hash: i, onReplaced: a, retryCount: o = 6, retryDelay: s = ({ count: e }) => ~~(1 << e) * 200, timeout: l = 18e4 } = t, u = e.chain?.transactionReplacement?.getKey ? void 0 : t.replacement, d = (t) => e.chain?.transactionReplacement?.getKey?.(t) ?? String(t.nonce), f = t.pollingInterval ? t.pollingInterval : e.chain?.experimental_preconfirmationTime ? e.chain.experimental_preconfirmationTime : e.pollingInterval, p = b([
		"waitForTransactionReceipt",
		e.uid,
		i,
		{
			checkReplacement: n,
			confirmations: r,
			pollingInterval: f,
			replacement: u,
			retryCount: o,
			timeout: l
		}
	]), h, g, _, y = !1, x, S, C, { promise: w, resolve: ee, reject: T } = me(), E = l ? setTimeout(() => {
		C?.(), S?.(), x = void 0, T(new v({ hash: i }));
	}, l) : void 0;
	return S = W(p, {
		onReplaced: a,
		resolve: ee,
		reject: T
	}, async (t) => {
		if (g = await I(e, Y, "getTransactionReceipt")({ hash: i }).catch(() => void 0), g && r <= 1) {
			clearTimeout(E), t.resolve(g), S?.();
			return;
		}
		let a = async (a) => {
			let l = (e) => {
				x = void 0, clearTimeout(E), C?.(), e(), S?.();
			}, f = a;
			try {
				if (g) {
					if (r > 1 && (!g.blockNumber || f - g.blockNumber + 1n < r)) return;
					let n = await I(e, Y, "getTransactionReceipt")({ hash: g.transactionHash }).catch((e) => e instanceof Se ? null : void 0);
					if (n === void 0) return;
					if (!n) {
						g = void 0, _ || (h = void 0), _ = void 0;
						return;
					}
					if (g = n, r > 1 && (!n.blockNumber || f - n.blockNumber + 1n < r)) return;
					let i = _;
					i && (i.transaction.blockHash !== n.blockHash && (i.transaction = await I(e, V, "getTransaction")({ hash: n.transactionHash })), i.transactionReceipt = n), l(() => {
						i && t.onReplaced?.(i), t.resolve(n);
					});
					return;
				}
				if (n && !h && (y = !0, await tn(async () => {
					h = await I(e, V, "getTransaction")({ hash: i }), h.blockNumber && (f = h.blockNumber);
				}, {
					delay: s,
					retryCount: o,
					shouldRetry: ({ error: e }) => !(u && e instanceof m)
				}), y = !1), g = await I(e, Y, "getTransactionReceipt")({ hash: i }), r > 1 && (!g.blockNumber || f - g.blockNumber + 1n < r)) return;
				l(() => t.resolve(g));
			} catch (a) {
				if (a instanceof m || a instanceof Se) {
					y = !1;
					let a = h ?? (n && u ? {
						...u,
						hash: i.toLowerCase()
					} : void 0);
					if (!a || a.blockNumber) return;
					try {
						if (!h) {
							y = !0;
							let n = await I(e, V, "getTransaction")({
								nonce: a.nonce,
								sender: a.from
							}).catch((e) => {
								(e instanceof P || e instanceof z) && (h = a);
							});
							if (y = !1, n?.hash.toLowerCase() === a.hash) {
								h = n;
								return;
							}
							if (n) {
								let i = await I(e, Y, "getTransactionReceipt")({ hash: n.hash }).catch((e) => {
									if (!(e instanceof Se)) throw e;
								});
								if (!i || (g = i, _ = {
									reason: e.chain?.transactionReplacement?.getReason?.({
										replaced: a,
										replacement: n
									}) ?? ui(a, n),
									replacedTransaction: a,
									transaction: n,
									transactionReceipt: g
								}, r > 1 && (!g.blockNumber || f - g.blockNumber + 1n < r))) return;
								l(() => {
									t.onReplaced?.(_), t.resolve(g);
								});
								return;
							}
						}
						y = !0;
						let n = await tn(() => I(e, B, "getBlock")({
							blockNumber: f,
							includeTransactions: !0
						}), {
							delay: s,
							retryCount: o,
							shouldRetry: ({ error: e }) => e instanceof et
						});
						y = !1;
						let i = d(a), u = n.transactions.find((e) => c(e.from, a.from) && e.hash !== a.hash && d(e) === i);
						if (!u || (g = await I(e, Y, "getTransactionReceipt")({ hash: u.hash }), _ = {
							reason: e.chain?.transactionReplacement?.getReason?.({
								replaced: a,
								replacement: u
							}) ?? ui(a, u),
							replacedTransaction: a,
							transaction: u,
							transactionReceipt: g
						}, r > 1 && (!g.blockNumber || f - g.blockNumber + 1n < r))) return;
						l(() => {
							t.onReplaced?.(_), t.resolve(g);
						});
					} catch (e) {
						l(() => t.reject(e));
					}
				} else l(() => t.reject(a));
			}
		};
		C = I(e, ci, "watchBlockNumber")({
			emitMissed: !0,
			emitOnBegin: !0,
			poll: !0,
			pollingInterval: f,
			async onBlockNumber(e) {
				for (x = e; x !== void 0 && !y;) {
					let e = x;
					x = void 0, await a(e);
				}
			}
		});
	}), w.finally(() => {
		clearTimeout(E), S?.();
	});
}
function ui(e, t) {
	return (t.to && e.to ? c(t.to, e.to) : t.to === e.to) && t.value === e.value && t.input === e.input ? "repriced" : t.from === t.to && t.value === 0n ? "cancelled" : "replaced";
}
// node_modules/viem/_esm/actions/public/watchBlockHeaders.js
var di = [
	"size",
	"totalDifficulty",
	"transactions",
	"uncles",
	"withdrawals"
];
function fi(e, { onBlockHeader: t, onError: n }) {
	let r;
	return W(b(["watchBlockHeaders", e.uid]), {
		onBlockHeader: t,
		onError: n
	}, (t) => {
		let n = !0, i = !1, a = () => n = !1;
		return (async () => {
			try {
				let { unsubscribe: o } = await (() => {
					if (e.transport.type === "fallback") {
						let t = e.transport.transports.find((e) => e.config.type === "webSocket" || e.config.type === "ipc");
						return t ? t.value : e.transport;
					}
					return e.transport;
				})().subscribe({
					params: ["newHeads"],
					onData(i) {
						if (!n) return;
						let a = (e.chain?.formatters?.block?.format || wt)(i.result, "watchBlockHeaders");
						for (let e of di) delete a[e];
						t.onBlockHeader(a, r), r = a;
					},
					onError(e) {
						i && t.onError?.(e);
					}
				});
				i = !0, a = o, n || a();
			} catch (e) {
				t.onError?.(e);
			}
		})(), () => a();
	});
}
// node_modules/viem/_esm/actions/public/watchBlocks.js
function pi(e, { blockTag: t = e.experimental_blockTag ?? "latest", emitMissed: n, emitOnBegin: r = !1, onBlock: i, onError: a, includeTransactions: o, poll: s, pollingInterval: c = e.pollingInterval }) {
	let l = s === void 0 ? e.transport.type !== "webSocket" && e.transport.type !== "ipc" && (e.transport.type !== "fallback" || e.transport.transports[0].config.type !== "webSocket" && e.transport.transports[0].config.type !== "ipc") : s, u = o ?? !1, d = e.chain?.blockTime, f = n ?? ((t === "latest" || t === "pending") && d !== void 0 && c > d / 2), p = n === void 0 ? 100 : 1e400, m;
	return l ? W(b([
		"watchBlocks",
		e.uid,
		t,
		f,
		r,
		u,
		p,
		c
	]), {
		onBlock: i,
		onError: a
	}, (n) => G(async () => {
		try {
			let r = await I(e, B, "getBlock")({
				blockTag: t,
				includeTransactions: u
			});
			if (r.number !== null && m?.number != null) {
				if (r.number === m.number) return;
				let t = Number(r.number - m.number) - 1;
				if (t > 0 && t <= p && f) {
					let r = m.number + 1n;
					for (let i = 0; i < t; i += 10) {
						let a = await Promise.all(Array.from({ length: Math.min(10, t - i) }, (t, n) => I(e, B, "getBlock")({
							blockNumber: r + BigInt(i + n),
							includeTransactions: u
						})));
						for (let e of a) n.onBlock(e, m), m = e;
					}
				}
			}
			(m?.number == null || t === "pending" && r?.number == null || r.number !== null && r.number > m.number) && (n.onBlock(r, m), m = r);
		} catch (e) {
			n.onError?.(e);
		}
	}, {
		emitOnBegin: r,
		interval: c
	})) : (() => {
		let n = !0, o = !0, s = () => n = !1;
		return (async () => {
			try {
				r && I(e, B, "getBlock")({
					blockTag: t,
					includeTransactions: u
				}).then((e) => {
					n && (o &&= (i(e, void 0), !1));
				}).catch(a);
				let { unsubscribe: c } = await (() => {
					if (e.transport.type === "fallback") {
						let t = e.transport.transports.find((e) => e.config.type === "webSocket" || e.config.type === "ipc");
						return t ? t.value : e.transport;
					}
					return e.transport;
				})().subscribe({
					params: ["newHeads"],
					async onData(t) {
						if (!n) return;
						let r = await I(e, B, "getBlock")({
							blockNumber: t.result?.number,
							includeTransactions: u
						}).catch(() => {});
						n && (i(r, m), o = !1, m = r);
					},
					onError(e) {
						a?.(e);
					}
				});
				s = c, n || s();
			} catch (e) {
				a?.(e);
			}
		})(), () => s();
	})();
}
// node_modules/viem/_esm/actions/public/watchEvent.js
function mi(e, { address: t, args: n, batch: r = !0, event: i, events: o, fromBlock: s, onError: c, onLogs: l, poll: u, pollingInterval: d = e.pollingInterval, strict: p }) {
	let m = u === void 0 ? typeof s == "bigint" || e.transport.type !== "webSocket" && e.transport.type !== "ipc" && (e.transport.type !== "fallback" || e.transport.transports[0].config.type !== "webSocket" && e.transport.transports[0].config.type !== "ipc") : u, g = p ?? !1;
	return m ? W(b([
		"watchEvent",
		t,
		n,
		r,
		e.uid,
		i,
		o,
		d,
		g,
		s
	]), {
		onLogs: l,
		onError: c
	}, (a) => {
		let c = !0, l = s === void 0 ? void 0 : s - 1n, u, f = !1, p = (e) => {
			if (e.length !== 0) {
				if (r) a.onLogs(e);
				else for (let t of e) a.onLogs([t]);
			}
		}, m = (r, a) => I(e, gn, "getLogs")({
			address: t,
			args: n,
			event: i,
			events: o,
			fromBlock: r,
			strict: g,
			toBlock: a
		}), h = G(async () => {
			if (!f) {
				try {
					u = await I(e, gr, "createEventFilter")({
						address: t,
						args: n,
						event: i,
						events: o,
						strict: g,
						fromBlock: s
					});
				} catch {}
				if (f = !0, u) return;
			}
			try {
				if (u) {
					let t = await I(e, Tn, "getFilterChanges")({ filter: u });
					p(t);
					return;
				}
				let t = await I(e, K, "getBlockNumber")({});
				l ??= t;
				let n = t - l;
				for (; l < t;) {
					let e = l + 1n, r = l + n, i = r < t ? r : t, a = await m(e, i).catch((t) => {
						if (e === i || !hi(t)) throw t;
					});
					if (!c) return;
					a ? (l = i, p(a)) : n = (i - e + 1n) / 2n;
				}
			} catch (e) {
				u && e instanceof R && (f = !1), a.onError?.(e);
			}
		}, {
			emitOnBegin: !0,
			interval: d
		});
		return async () => {
			c = !1, u && await I(e, En, "uninstallFilter")({ filter: u }), h();
		};
	}) : (() => {
		let r = !0, s = () => r = !1;
		return (async () => {
			try {
				let u = (() => {
					if (e.transport.type === "fallback") {
						let t = e.transport.transports.find((e) => e.config.type === "webSocket" || e.config.type === "ipc");
						return t ? t.value : e.transport;
					}
					return e.transport;
				})(), d = o ?? (i ? [i] : void 0), m = [];
				d && (m = [d.flatMap((e) => H({
					abi: [e],
					eventName: e.name,
					args: n
				}))], i && (m = m[0]));
				let { unsubscribe: _ } = await u.subscribe({
					params: ["logs", {
						address: t,
						topics: m
					}],
					onData(e) {
						if (!r) return;
						let t = e.result;
						try {
							let { eventName: e, args: n } = ze({
								abi: d ?? [],
								data: t.data,
								topics: t.topics,
								strict: g
							});
							l([F(t, {
								args: n,
								eventName: e
							})]);
						} catch (e) {
							if ((d || p) && (e instanceof Qe || e instanceof be || e instanceof h)) return;
							let n, r;
							if (e instanceof a || e instanceof f) {
								if (p) return;
								n = e.abiItem.name, r = e.abiItem.inputs?.some((e) => !("name" in e && e.name));
							}
							l([F(t, {
								args: r ? [] : {},
								eventName: n
							})]);
						}
					},
					onError(e) {
						c?.(e);
					}
				});
				s = _, r || s();
			} catch (e) {
				c?.(e);
			}
		})(), () => s();
	})();
}
function hi(e) {
	if (!(e instanceof A)) return !0;
	let t = e.walk((e) => e instanceof D || e instanceof S);
	return t ? t instanceof S && t.code === 429 || t instanceof D && t.status === void 0 ? !1 : t.status !== 401 && t.status !== 403 && t.status !== 429 : !0;
}
// node_modules/viem/_esm/actions/public/watchPendingTransactions.js
function gi(e, { batch: t = !0, onError: n, onTransactions: r, poll: i, pollingInterval: a = e.pollingInterval }) {
	return (i === void 0 ? e.transport.type !== "webSocket" && e.transport.type !== "ipc" : i) ? W(b([
		"watchPendingTransactions",
		e.uid,
		t,
		a
	]), {
		onTransactions: r,
		onError: n
	}, (n) => {
		let r, i = G(async () => {
			try {
				if (!r) try {
					r = await I(e, _r, "createPendingTransactionFilter")({});
					return;
				} catch (e) {
					throw i(), e;
				}
				let a = await I(e, Tn, "getFilterChanges")({ filter: r });
				if (a.length === 0) return;
				if (t) n.onTransactions(a);
				else for (let e of a) n.onTransactions([e]);
			} catch (e) {
				n.onError?.(e);
			}
		}, {
			emitOnBegin: !0,
			interval: a
		});
		return async () => {
			r && await I(e, En, "uninstallFilter")({ filter: r }), i();
		};
	}) : (() => {
		let t = !0, i = () => t = !1;
		return (async () => {
			try {
				let { unsubscribe: a } = await e.transport.subscribe({
					params: ["newPendingTransactions"],
					onData(e) {
						t && r([e.result]);
					},
					onError(e) {
						n?.(e);
					}
				});
				i = a, t || i();
			} catch (e) {
				n?.(e);
			}
		})(), () => i();
	})();
}
// node_modules/viem/_esm/utils/siwe/parseSiweMessage.js
var _i = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
function vi(e) {
	return _i.test(e) ? !Number.isNaN(new Date(e).getTime()) : !1;
}
function yi(e) {
	return vi(e) ? new Date(e) : /* @__PURE__ */ new Date(NaN);
}
function bi(e) {
	let { scheme: t, statement: n, ...r } = e.match(xi)?.groups ?? {}, { chainId: i, expirationTime: a, issuedAt: o, notBefore: s, requestId: c, resources: l, ...u } = e.match(Si)?.groups ?? {}, d = l?.split("\n- ").slice(1);
	return {
		...r,
		...u,
		...i ? { chainId: Number(i) } : {},
		...a ? { expirationTime: yi(a) } : {},
		...o ? { issuedAt: yi(o) } : {},
		...s ? { notBefore: yi(s) } : {},
		...c ? { requestId: c } : {},
		...d ? { resources: d } : {},
		...t ? { scheme: t } : {},
		...n ? { statement: n } : {}
	};
}
var xi = /^(?:(?<scheme>[a-zA-Z][a-zA-Z0-9+\-.]*):\/\/)?(?<domain>[a-zA-Z0-9+-.]*(?::[0-9]{1,5})?) (?:wants you to sign in with your Ethereum account:\n)(?<address>0x[a-fA-F0-9]{40})\n\n(?:(?<statement>.*)\n\n)?/, Si = /(?:URI: (?<uri>.+))\n(?:Version: (?<version>.+))\n(?:Chain ID: (?<chainId>\d+))\n(?:Nonce: (?<nonce>[a-zA-Z0-9]+))\n(?:Issued At: (?<issuedAt>.+))(?:\nExpiration Time: (?<expirationTime>.+))?(?:\nNot Before: (?<notBefore>.+))?(?:\nRequest ID: (?<requestId>.*))?(?:\nResources:(?<resources>(?:\n- .+)*))?/;
// node_modules/viem/_esm/utils/siwe/validateSiweMessage.js
function Ci(e) {
	let { address: t, domain: n, message: r, nonce: i, scheme: a, time: o = /* @__PURE__ */ new Date() } = e;
	if (n && r.domain !== n || i && r.nonce !== i || a && r.scheme !== a || Number.isNaN(o.getTime()) || r.expirationTime && (Number.isNaN(r.expirationTime.getTime()) || o >= r.expirationTime) || r.notBefore && (Number.isNaN(r.notBefore.getTime()) || o < r.notBefore)) return !1;
	try {
		if (!r.address || !Me(r.address, { strict: !1 }) || t && !c(r.address, t)) return !1;
	} catch {
		return !1;
	}
	return !0;
}
// node_modules/viem/_esm/actions/siwe/verifySiweMessage.js
async function wi(e, t) {
	let { address: n, domain: r, message: i, nonce: a, scheme: o, signature: s, time: c = /* @__PURE__ */ new Date(), ...l } = t, u = bi(i);
	if (!u.address || !Ci({
		address: n,
		domain: r,
		message: u,
		nonce: a,
		scheme: o,
		time: c
	})) return !1;
	let d = Ot(i);
	return Jt(e, {
		address: u.address,
		hash: d,
		signature: s,
		...l
	});
}
// node_modules/viem/_esm/actions/wallet/sendRawTransactionSync.js
async function Ti(e, { serializedTransaction: t, throwOnReceiptRevert: n, timeout: i }) {
	let a = await e.request({
		method: "eth_sendRawTransactionSync",
		params: i ? [t, i] : [t]
	}, { retryCount: 0 }), o = (e.chain?.formatters?.transactionReceipt?.format || qt)(a);
	if (o.status === "reverted" && n) throw new r({ receipt: o });
	return o;
}
// node_modules/viem/_esm/actions/token/getAllowance.js
async function Ei(e, t) {
	let { account: n, decimals: r, spender: i, token: a, ...o } = t, [s, { decimals: c }] = await Promise.all([L(e, {
		...o,
		...Ei.call(e, {
			account: n,
			spender: i,
			token: a
		})
	}), Bt(e, {
		decimals: r,
		token: a
	})]);
	return Ht(s, c);
}
(function(e) {
	function t(e, t) {
		return Ut({
			address: Ft(e, t).address,
			abi: o,
			functionName: "allowance",
			args: [t.account, t.spender]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Ei ||= {});
// node_modules/viem/_esm/actions/token/getBalance.js
async function Di(e, t) {
	let { account: n = e.account, decimals: r, token: i, ...a } = t;
	if (!n) throw new At();
	let o = u(n).address, [s, { decimals: c }] = await Promise.all([L(e, {
		...a,
		...Di.call(e, {
			account: o,
			token: i
		})
	}), Bt(e, {
		decimals: r,
		token: i
	})]);
	return Ht(s, c);
}
(function(e) {
	function t(e, t) {
		let n = t.account ?? e.account;
		if (!n) throw new At();
		let r = u(n).address;
		return Ut({
			address: Ft(e, t).address,
			abi: o,
			functionName: "balanceOf",
			args: [r]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Di ||= {});
// node_modules/viem/_esm/actions/token/getMetadata.js
async function Oi(e, t) {
	let { token: n, ...r } = t, { address: i } = Ft(e, { token: n }), a = zt(e, n), [s, c, l] = await Promise.all([
		a?.decimals ?? L(e, {
			...r,
			abi: o,
			address: i,
			functionName: "decimals"
		}),
		a?.name ?? L(e, {
			...r,
			abi: o,
			address: i,
			functionName: "name"
		}),
		a?.symbol ?? L(e, {
			...r,
			abi: o,
			address: i,
			functionName: "symbol"
		})
	]);
	return {
		decimals: s,
		name: c,
		symbol: l
	};
}
// node_modules/viem/_esm/actions/token/getTotalSupply.js
async function ki(e, t) {
	let { decimals: n, token: r, ...i } = t, [a, { decimals: o }] = await Promise.all([L(e, {
		...i,
		...ki.call(e, { token: r })
	}), Bt(e, {
		decimals: n,
		token: r
	})]);
	return Ht(a, o);
}
(function(e) {
	function t(e, t) {
		return Ut({
			address: Ft(e, t).address,
			abi: o,
			args: [],
			functionName: "totalSupply"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(ki ||= {});
// node_modules/viem/_esm/clients/decorators/public.js
function Ai(e) {
	return {
		call: (t) => _e(e, t),
		createAccessList: (t) => mr(e, t),
		createBlockFilter: () => hr(e),
		createContractEventFilter: (t) => hn(e, t),
		createEventFilter: (t) => gr(e, t),
		createPendingTransactionFilter: () => _r(e),
		estimateContractGas: (t) => Vt(e, t),
		estimateGas: (t) => Tt(e, t),
		getBalance: (t) => vr(e, t),
		getBlobBaseFee: () => yr(e),
		getBlock: (t) => B(e, t),
		getBlockNumber: (t) => K(e, t),
		getBlockReceipts: (t) => br(e, t),
		getBlockTransactionCount: (t) => xr(e, t),
		getBytecode: (t) => Kt(e, t),
		getChainId: () => it(e),
		getCode: (t) => Kt(e, t),
		getContractEvents: (t) => _n(e, t),
		getDelegation: (t) => Sr(e, t),
		getEip712Domain: (t) => wr(e, t),
		getEnsAddress: (t) => Wn(e, t),
		getEnsAvatar: (t) => dr(e, t),
		getEnsName: (t) => fr(e, t),
		getEnsResolver: (t) => pr(e, t),
		getEnsText: (t) => ur(e, t),
		getFeeHistory: (t) => Dr(e, t),
		estimateFeesPerGas: (t) => jt(e, t),
		getFilterChanges: (t) => Tn(e, t),
		getFilterLogs: (t) => Or(e, t),
		getGasPrice: () => st(e),
		getLogs: (t) => gn(e, t),
		getProof: (t) => jr(e, t),
		estimateMaxPriorityFeePerGas: (t) => Nt(e, t),
		fillTransaction: (t) => ft(e, t),
		getRawTransaction: (t) => Mr(e, t),
		getStorageAt: (t) => Nr(e, t),
		getStorageValues: (t) => Pr(e, t),
		getTransaction: (t) => V(e, t),
		getTransactionConfirmations: (t) => Fr(e, t),
		getTransactionCount: (t) => _t(e, t),
		getTransactionReceipt: (t) => Y(e, t),
		multicall: (t) => It(e, t),
		prepareTransactionRequest: (t) => mt(e, t),
		readContract: (t) => L(e, t),
		sendRawTransaction: (t) => bt(e, t),
		sendRawTransactionSync: (t) => Ti(e, t),
		simulate: (t) => Ir(e, t),
		simulateBlocks: (t) => Ir(e, t),
		simulateCalls: (t) => ei(e, t),
		simulateContract: (t) => Lt(e, t),
		verifyHash: (t) => Jt(e, t),
		verifyMessage: (t) => oi(e, t),
		verifySiweMessage: (t) => wi(e, t),
		verifyTypedData: (t) => si(e, t),
		uninstallFilter: (t) => En(e, t),
		waitForTransactionReceipt: (t) => li(e, t),
		watchBlockHeaders: (t) => fi(e, t),
		watchBlocks: (t) => pi(e, t),
		watchBlockNumber: (t) => ci(e, t),
		watchContractEvent: (t) => Dn(e, t),
		watchEvent: (t) => mi(e, t),
		watchPendingTransactions: (t) => gi(e, t),
		token: ji(e)
	};
}
function ji(e) {
	return {
		getAllowance: q(e, Ei),
		getBalance: q(e, Di),
		getMetadata: q(e, Oi),
		getTotalSupply: q(e, ki)
	};
}
// node_modules/viem/_esm/clients/createPublicClient.js
function Mi(e) {
	let { key: t = "public", name: n = "Public Client" } = e;
	return Nn({
		...e,
		key: t,
		name: n,
		type: "publicClient"
	}).extend(Ai);
}
// node_modules/viem/_esm/clients/transports/createTransport.js
function Ni({ key: e, methods: t, name: n, request: r, retryCount: i = 3, retryDelay: a = 150, timeout: o, type: s }, c) {
	let l = Mn();
	return {
		config: {
			key: e,
			methods: t,
			name: n,
			request: r,
			retryCount: i,
			retryDelay: a,
			timeout: o,
			type: s
		},
		request: nn(r, {
			methods: t,
			retryCount: i,
			retryDelay: a,
			uid: l
		}),
		value: c
	};
}
// node_modules/viem/_esm/errors/transport.js
var Pi = class extends A {
	constructor() {
		super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.", {
			docsPath: "/docs/clients/intro",
			name: "UrlRequiredError"
		});
	}
}, Fi = 0, Ii = /* @__PURE__ */ new WeakMap();
function Li(e) {
	if (!e) return "default";
	let t = Ii.get(e);
	if (t !== void 0) return t;
	let n = Fi++;
	return Ii.set(e, n), n;
}
function Ri(e, t = {}) {
	let { batch: n, fetchFn: r, fetchOptions: i, key: a = "http", maxResponseBodySize: o, methods: s, name: c = "HTTP JSON-RPC", onFetchRequest: l, onFetchResponse: u, retryDelay: d, raw: f } = t, p = Mn();
	return ({ chain: m, retryCount: h, timeout: g }) => {
		let { batchSize: _ = 1e3, wait: v = 0 } = typeof n == "object" ? n : {}, y = t.retryCount ?? h, b = g ?? t.timeout ?? 1e4, x = e || m?.rpcUrls.default.http[0];
		if (!x) throw new Pi();
		let w = dn(x, {
			fetchFn: r,
			fetchOptions: i,
			maxResponseBodySize: o,
			onRequest: l,
			onResponse: u,
			timeout: b
		});
		return Ni({
			key: a,
			methods: s,
			name: c,
			async request({ method: e, params: t }, r) {
				let i = {
					method: e,
					params: t
				}, a = r?.signal ? { signal: r.signal } : void 0, { schedule: o } = C({
					id: `${p}.${x}.${Li(r?.signal)}`,
					wait: v,
					shouldSplitBatch(e) {
						return e.length > _;
					},
					fn: (e) => w.request({
						body: e,
						fetchOptions: a
					}),
					sort: (e, t) => e.id - t.id
				}), [{ error: s, result: c }] = await (async (e) => n ? o(e) : [await w.request({
					body: e,
					fetchOptions: a
				})])(i).catch((e) => {
					if (f && e instanceof S) return [{
						error: e.cause,
						result: void 0
					}];
					throw e;
				});
				if (f) return {
					error: s,
					result: c
				};
				if (s) throw new S({
					body: i,
					error: s,
					url: x
				});
				return c;
			},
			retryCount: y,
			retryDelay: d,
			timeout: b,
			type: "http"
		}, {
			fetchOptions: i,
			url: x
		});
	};
}
// node_modules/viem/_esm/index.js
var zi = /* @__PURE__ */ e({
	createPublicClient: () => Mi,
	defineChain: () => Gt,
	http: () => Ri
});
export { Ai as a, q as c, W as d, tn as f, Mi as i, Nn as l, Ri as n, Ti as o, en as p, Ni as r, li as s, zi as t, G as u };
