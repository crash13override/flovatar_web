import { Mn as e, Xt as t, pn as n } from "./call-CzYIhsR4.js";
import { at as r, dt as i, u as a } from "./AbiItem-DqXzfrn1.js";
import { D as o, E as s, M as c, P as l, T as u, d, s as f, w as p } from "./getAddress-CHQ-dWP5.js";
import { t as m } from "./sendTransaction-DjCSBzw3.js";
// node_modules/viem/_esm/utils/encoding/fromRlp.js
var h = 1024;
function g(e, t = "hex") {
	let r = (() => {
		if (typeof e == "string") {
			if (e.length > 3 && e.length % 2 != 0) throw new p(e);
			return f(e);
		}
		return e;
	})(), i = n(r, { recursiveReadLimit: 1e400 }), a = _(i, t);
	if (i.position < i.bytes.length) throw new o({ count: i.bytes.length - i.position });
	return a;
}
function _(e, t = "hex", n = 0) {
	if (n >= h) throw new u({ limit: h });
	if (e.bytes.length === 0) return t === "hex" ? d(e.bytes) : e.bytes;
	let r = e.readByte();
	if (r < 128 && e.decrementPosition(1), r < 192) {
		let n = v(e, r, 128), i = e.readBytes(n);
		return t === "hex" ? d(i) : i;
	}
	return y(e, v(e, r, 192), t, n + 1);
}
function v(e, t, n) {
	if (n === 128 && t < 128) return 1;
	if (t <= n + 55) return t - n;
	if (t === n + 55 + 1) return e.readUint8();
	if (t === n + 55 + 2) return e.readUint16();
	if (t === n + 55 + 3) return e.readUint24();
	if (t === n + 55 + 4) return e.readUint32();
	throw new l("Invalid RLP prefix");
}
function y(e, t, n, r) {
	let i = e.position, a = [];
	for (; e.position - i < t;) a.push(_(e, n, r));
	if (e.position - i !== t) throw new s({
		consumed: e.position - i,
		declared: t
	});
	return a;
}
// node_modules/viem/_esm/utils/hash/isHash.js
function b(e) {
	return c(e) && e.length === 66;
}
// node_modules/viem/_esm/actions/wallet/writeContract.js
async function x(e, t) {
	return x.internal(e, m, "sendTransaction", t);
}
(function(n) {
	n.internal = async function(n, o, s, c) {
		let { abi: l, account: u = n.account, address: d, args: f, functionName: p, ...m } = c;
		if (u === void 0) throw new a({ docsPath: "/docs/contract/writeContract" });
		let h = u ? e(u) : null, g = t({
			abi: l,
			args: f,
			functionName: p
		});
		try {
			return await r(n, o, s)({
				data: g,
				to: d,
				account: h,
				...m
			});
		} catch (e) {
			throw i(e, {
				abi: l,
				address: d,
				args: f,
				docsPath: "/docs/contract/writeContract",
				functionName: p,
				sender: h?.address
			});
		}
	};
})(x ||= {});
export { b as n, g as r, x as t };
