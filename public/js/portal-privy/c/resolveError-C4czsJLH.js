import { Bt as e, G as t, I as n, Jt as r, Mn as i, U as a, V as o, Xt as s, jn as c, nn as l, t as u, tn as d } from "./call-CzYIhsR4.js";
import { c as f, d as p, f as m, p as h, s as g, u as ee } from "./internal-gBb-LG73.js";
import { P as te } from "./getAddress-CHQ-dWP5.js";
import { A as _, B as ne, C as v, F as y, I as b, J as re, L as ie, M as ae, P as x, R as S, S as oe, V as C, Y as w, _ as se, a as T, b as E, c as D, d as O, f as ce, g as k, i as A, j, k as M, l as N, m as P, o as F, p as I, s as L, t as le, u as R, v as ue, x as de, z } from "./accessKey-DSfvu_f4.js";
import { V as B, X as V, Xt as H, f as U, u as fe } from "./AbiItem-DqXzfrn1.js";
import { t as W } from "./writeContract-uLeQtx-j.js";
import { t as G } from "./sendTransaction-DjCSBzw3.js";
// node_modules/viem/node_modules/ox/_esm/tempo/PoolId.js
function pe(e) {
	return V(n(a(w(e.userToken), 32), a(w(e.validatorToken), 32)));
}
// node_modules/viem/node_modules/ox/_esm/tempo/TokenRole.js
var me = {
	defaultAdmin: "DEFAULT_ADMIN_ROLE",
	pause: "PAUSE_ROLE",
	unpause: "UNPAUSE_ROLE",
	issuer: "ISSUER_ROLE",
	burnBlocked: "BURN_BLOCKED_ROLE",
	burnAt: "BURN_AT_ROLE"
};
function K(e) {
	return e === "defaultAdmin" ? "0x0000000000000000000000000000000000000000000000000000000000000000" : V(o(me[e] ?? e));
}
// node_modules/viem/_esm/tempo/actions/amm.js
async function he(e, t) {
	let { userToken: n, validatorToken: r, ...i } = t, [a, o] = await p(e, {
		...i,
		contracts: he.calls({
			userToken: n,
			validatorToken: r
		}),
		allowFailure: !1,
		deployless: !0
	});
	return {
		reserveUserToken: a.reserveUserToken,
		reserveValidatorToken: a.reserveValidatorToken,
		totalSupply: o
	};
}
(function(e) {
	e.calls = function(e) {
		let { userToken: t, validatorToken: n } = e;
		return [A({
			address: k,
			abi: _,
			args: [w(t), w(n)],
			functionName: "getPool"
		}), A({
			address: k,
			abi: _,
			args: [pe({
				userToken: t,
				validatorToken: n
			})],
			functionName: "totalSupply"
		})];
	};
})(he ||= {});
async function ge(e, t) {
	let { address: n, poolId: r, userToken: i, validatorToken: a, ...o } = t;
	return I(U)(e, {
		...o,
		...ge.call({
			address: n,
			poolId: r,
			userToken: i,
			validatorToken: a
		})
	});
}
(function(e) {
	function t(e) {
		let { address: t } = e, n = (() => {
			if ("poolId" in e && e.poolId) return e.poolId;
			if ("userToken" in e && "validatorToken" in e) return pe({
				userToken: e.userToken,
				validatorToken: e.validatorToken
			});
			throw Error("`poolId`, or `userToken` and `validatorToken` must be provided.");
		})();
		return A({
			address: k,
			abi: _,
			args: [n, t],
			functionName: "liquidityBalances"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(ge ||= {});
async function _e(e, t) {
	return _e.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { userToken: i, validatorToken: a, amountOut: o, to: s, ...c } = r, l = e.call({
			userToken: i,
			validatorToken: a,
			amountOut: o,
			to: s
		});
		return await I(t)(n, {
			...c,
			...l
		});
	};
	function t(e) {
		let { userToken: t, validatorToken: n, amountOut: r, to: i } = e;
		return A({
			address: k,
			abi: _,
			functionName: "rebalanceSwap",
			args: [
				w(t),
				w(n),
				r,
				i
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: _,
			logs: e,
			eventName: "RebalanceSwap",
			strict: !0
		});
		if (!t) throw Error("`RebalanceSwap` event not found.");
		return t;
	};
})(_e ||= {});
async function ve(e, t) {
	return ve.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { to: i, userTokenAddress: a, validatorTokenAddress: o, validatorTokenAmount: s, ...c } = r, l = e.call({
			to: i,
			userTokenAddress: a,
			validatorTokenAddress: o,
			validatorTokenAmount: s
		});
		return await I(t)(n, {
			...c,
			...l
		});
	};
	function t(e) {
		let { to: t, userTokenAddress: n, validatorTokenAddress: r, validatorTokenAmount: i } = e;
		return A({
			address: k,
			abi: _,
			functionName: "mint",
			args: [
				w(n),
				w(r),
				i,
				t
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: _,
			logs: e,
			eventName: "Mint",
			strict: !0
		});
		if (!t) throw Error("`Mint` event not found.");
		return t;
	};
})(ve ||= {});
async function ye(e, t) {
	return ye.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { liquidity: i, to: a, userToken: o, validatorToken: s, ...c } = r, l = e.call({
			liquidity: i,
			to: a,
			userToken: o,
			validatorToken: s
		});
		return await I(t)(n, {
			...c,
			...l
		});
	};
	function t(e) {
		let { liquidity: t, to: n, userToken: r, validatorToken: i } = e;
		return A({
			address: k,
			abi: _,
			functionName: "burn",
			args: [
				w(r),
				w(i),
				t,
				n
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: _,
			logs: e,
			eventName: "Burn",
			strict: !0
		});
		if (!t) throw Error("`Burn` event not found.");
		return t;
	};
})(ye ||= {});
var be = class extends P {
	constructor(e) {
		let { amount: t, reserveUserToken: n, reserveValidatorToken: r, userToken: i, validatorToken: a } = e;
		super(e, {
			details: {
				"user token": i,
				"validator token": a,
				amount: t,
				"user token reserve": n,
				"validator token reserve": r
			},
			name: "AmmInsufficientLiquidityError"
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "reserveUserToken", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "reserveValidatorToken", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "userToken", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "validatorToken", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amount = t, this.reserveUserToken = n, this.reserveValidatorToken = r, this.userToken = i, this.validatorToken = a;
	}
};
async function xe(e) {
	let { call: t } = e;
	if (!t || !r(t.address, "0xfeec000000000000000000000000000000000000")) return;
	let n = t.arg("userToken"), i = t.arg("validatorToken");
	if (!n || !i) return;
	let [a] = await e.read([{
		address: k,
		abi: _,
		functionName: "getPool",
		args: [n, i]
	}]);
	return new be({
		...e.base,
		amount: t.arg("amountOut") ?? t.arg("amountValidatorToken") ?? t.arg("liquidity"),
		reserveUserToken: a?.result?.reserveUserToken,
		reserveValidatorToken: a?.result?.reserveValidatorToken,
		userToken: n,
		validatorToken: i
	});
}
var Se = {
	"InsufficientLiquidity()": xe,
	"InsufficientReserves()": xe
};
// node_modules/viem/_esm/tempo/actions/channel.js
async function Ce(e, t) {
	return Ce.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { captureAmount: i, cumulativeAmount: a, channel: o, signature: s, ...c } = r;
		return await I(t)(n, {
			...c,
			...e.call({
				captureAmount: i,
				cumulativeAmount: a,
				channel: o,
				signature: s
			})
		});
	};
	function t(e) {
		let { captureAmount: t, cumulativeAmount: n, channel: r, signature: i } = e;
		return A({
			address: z,
			abi: b,
			functionName: "close",
			args: [
				C(r),
				n,
				t,
				i
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: b,
			logs: e,
			eventName: "ChannelClosed",
			strict: !0
		});
		if (!t) throw Error("`ChannelClosed` event not found.");
		return t;
	};
})(Ce ||= {});
async function we(e, t) {
	let n = e.chain?.id, { channel: r, ...i } = t;
	return I(U)(e, {
		...i,
		...we.call({
			channel: r,
			chainId: n
		})
	});
}
(function(e) {
	function t(e) {
		let { channel: t, chainId: n } = e;
		if (Array.isArray(t)) {
			let e = t.map((e) => {
				if (typeof e == "string") return e;
				if (n === void 0) throw Error("`chainId` is required for channel inputs.");
				return ne(e, { chainId: n });
			});
			return A({
				address: z,
				abi: b,
				args: [e],
				functionName: "getChannelStatesBatch"
			});
		}
		let r = t;
		if (typeof r == "string") return A({
			address: z,
			abi: b,
			args: [r],
			functionName: "getChannelState"
		});
		if (n === void 0) throw Error("`chainId` is required for channel inputs.");
		return A({
			address: z,
			abi: b,
			args: [ne(r, { chainId: n })],
			functionName: "getChannelState"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(we ||= {});
async function Te(e, t) {
	return Te.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { authorizedSigner: i, deposit: a, operator: o, payee: s, salt: c, token: l, ...u } = r;
		return await I(t)(n, {
			...u,
			...e.call({
				authorizedSigner: i,
				deposit: a,
				operator: o,
				payee: s,
				salt: c,
				token: l
			})
		});
	};
	function n(e) {
		let { authorizedSigner: n = ee, deposit: r, operator: i = ee, payee: a, salt: o = t(32), token: s } = e;
		return A({
			address: z,
			abi: b,
			functionName: "open",
			args: [
				B(a),
				B(i),
				w(s),
				r,
				o,
				B(n)
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: b,
			logs: e,
			eventName: "ChannelOpened",
			strict: !0
		});
		if (!t) throw Error("`ChannelOpened` event not found.");
		return t;
	};
})(Te ||= {});
async function Ee(e, t) {
	return Ee.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { channel: i, ...a } = r;
		return await I(t)(n, {
			...a,
			...e.call({ channel: i })
		});
	};
	function t(e) {
		let { channel: t } = e;
		return A({
			address: z,
			abi: b,
			functionName: "requestClose",
			args: [C(t)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: b,
			logs: e,
			eventName: "CloseRequested",
			strict: !0
		});
		if (!t) throw Error("`CloseRequested` event not found.");
		return t;
	};
})(Ee ||= {});
async function De(e, t) {
	return De.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { cumulativeAmount: i, channel: a, signature: o, ...s } = r;
		return await I(t)(n, {
			...s,
			...e.call({
				cumulativeAmount: i,
				channel: a,
				signature: o
			})
		});
	};
	function t(e) {
		let { cumulativeAmount: t, channel: n, signature: r } = e;
		return A({
			address: z,
			abi: b,
			functionName: "settle",
			args: [
				C(n),
				t,
				r
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: b,
			logs: e,
			eventName: "Settled",
			strict: !0
		});
		if (!t) throw Error("`Settled` event not found.");
		return t;
	};
})(De ||= {});
async function Oe(e, t) {
	return Oe.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { additionalDeposit: i, channel: a, ...o } = r;
		return await I(t)(n, {
			...o,
			...e.call({
				additionalDeposit: i,
				channel: a
			})
		});
	};
	function t(e) {
		let { additionalDeposit: t, channel: n } = e;
		return A({
			address: z,
			abi: b,
			functionName: "topUp",
			args: [C(n), t]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: b,
			logs: e,
			eventName: "TopUp",
			strict: !0
		});
		if (!t) throw Error("`TopUp` event not found.");
		return t;
	};
})(Oe ||= {});
async function ke(e, t) {
	return ke.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { channel: i, ...a } = r;
		return await I(t)(n, {
			...a,
			...e.call({ channel: i })
		});
	};
	function t(e) {
		let { channel: t } = e;
		return A({
			address: z,
			abi: b,
			functionName: "withdraw",
			args: [C(t)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: b,
			logs: e,
			eventName: "ChannelClosed",
			strict: !0
		});
		if (!t) throw Error("`ChannelClosed` event not found.");
		return t;
	};
})(ke ||= {});
var Ae = class extends P {
	constructor(e) {
		let { descriptor: t } = e;
		super(e, {
			details: {
				payer: t?.payer,
				payee: t?.payee,
				token: t?.token
			},
			name: "ChannelNotFoundError"
		}), Object.defineProperty(this, "descriptor", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.descriptor = t;
	}
}, je = class extends P {
	constructor(e) {
		let { closeRequestedAt: t, readyAt: n } = e;
		super(e, {
			details: {
				"close requested at": O(t),
				"ready at": O(n)
			},
			name: "ChannelCloseNotReadyError",
			shortMessage: t === 0 ? "Channel close has not been requested." : n ? `Channel is not ready to close until ${O(n)}.` : void 0
		}), Object.defineProperty(this, "closeRequestedAt", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "readyAt", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.closeRequestedAt = t, this.readyAt = n;
	}
}, Me = class extends P {
	constructor(e) {
		let { amount: t, deposit: n } = e;
		super(e, {
			details: {
				amount: t,
				deposit: n
			},
			name: "ChannelAmountExceedsDepositError"
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "deposit", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amount = t, this.deposit = n;
	}
}, Ne = class extends P {
	constructor(e) {
		let { amount: t, settled: n } = e;
		super(e, {
			details: {
				amount: t,
				settled: n
			},
			name: "ChannelAmountNotIncreasingError"
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "settled", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amount = t, this.settled = n;
	}
}, Pe = {
	address: de,
	abi: b
};
async function q(e) {
	let { call: t } = e;
	if (!t || !r(t.address, "0x4d50500000000000000000000000000000000000")) return;
	let n = t.arg("descriptor");
	if (!n) return {
		call: t,
		descriptor: n
	};
	let [i, a] = await e.read([{
		...Pe,
		functionName: "getChannel",
		args: [n]
	}, {
		...Pe,
		functionName: "CLOSE_GRACE_PERIOD"
	}]);
	return {
		call: t,
		descriptor: n,
		gracePeriod: a?.result,
		state: i?.result?.state
	};
}
var Fe = {
	"AmountExceedsDeposit()": async (e) => {
		let t = await q(e);
		if (t) return new Me({
			...e.base,
			amount: t.call.arg("cumulativeAmount"),
			deposit: t.state?.deposit
		});
	},
	"AmountNotIncreasing()": async (e) => {
		let t = await q(e);
		if (t) return new Ne({
			...e.base,
			amount: t.call.arg("cumulativeAmount"),
			settled: t.state?.settled
		});
	},
	"ChannelNotFound()": (e) => {
		let { call: t } = e;
		if (t && r(t.address, "0x4d50500000000000000000000000000000000000")) return new Ae({
			...e.base,
			descriptor: t.arg("descriptor")
		});
	},
	"CloseNotReady()": async (e) => {
		let t = await q(e);
		if (!t) return;
		let n = t.state?.closeRequestedAt;
		return new je({
			...e.base,
			closeRequestedAt: n,
			readyAt: n && t.gracePeriod !== void 0 ? BigInt(n) + t.gracePeriod : void 0
		});
	}
};
// node_modules/viem/_esm/tempo/actions/dex.js
async function Ie(e, t) {
	return Ie.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { tokenIn: i, tokenOut: a, amountOut: o, maxAmountIn: s, ...c } = r, l = e.call({
			tokenIn: i,
			tokenOut: a,
			amountOut: o,
			maxAmountIn: s
		});
		return await I(t)(n, {
			...c,
			...l
		});
	};
	function t(e) {
		let { tokenIn: t, tokenOut: n, amountOut: r, maxAmountIn: i } = e;
		return A({
			address: E,
			abi: x,
			functionName: "swapExactAmountOut",
			args: [
				t,
				n,
				r,
				i
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Ie ||= {});
async function Le(e, t) {
	return Le.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { orderId: i, ...a } = r, o = e.call({ orderId: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(e) {
		let { orderId: t } = e;
		return A({
			address: E,
			abi: x,
			functionName: "cancel",
			args: [t]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: x,
			logs: e,
			eventName: "OrderCancelled",
			strict: !0
		});
		if (!t) throw Error("`OrderCancelled` event not found.");
		return t;
	};
})(Le ||= {});
async function Re(e, t) {
	return Re.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { orderId: i, ...a } = r, o = e.call({ orderId: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(e) {
		let { orderId: t } = e;
		return A({
			address: E,
			abi: x,
			functionName: "cancelStaleOrder",
			args: [t]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: x,
			logs: e,
			eventName: "OrderCancelled",
			strict: !0
		});
		if (!t) throw Error("`OrderCancelled` event not found.");
		return t;
	};
})(Re ||= {});
async function ze(e, t) {
	return ze.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { base: i, ...a } = r, o = e.call({ base: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(e) {
		let { base: t } = e;
		return A({
			address: E,
			abi: x,
			functionName: "createPair",
			args: [t]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: x,
			logs: e,
			eventName: "PairCreated",
			strict: !0
		});
		if (!t) throw Error("`PairCreated` event not found.");
		return t;
	};
})(ze ||= {});
async function Be(e, t) {
	let { account: n = e.account, token: r, ...a } = t, o = n ? i(n).address : void 0;
	if (!o) throw Error("account is required.");
	return I(U)(e, {
		...a,
		...Be.call({
			account: o,
			token: r
		})
	});
}
(function(e) {
	function t(e) {
		let { account: t, token: n } = e;
		return A({
			address: E,
			abi: x,
			args: [t, n],
			functionName: "balanceOf"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Be ||= {});
async function Ve(e, t) {
	let { tokenIn: n, tokenOut: r, amountOut: i, ...a } = t;
	return I(U)(e, {
		...a,
		...Ve.call({
			tokenIn: n,
			tokenOut: r,
			amountOut: i
		})
	});
}
(function(e) {
	function t(e) {
		let { tokenIn: t, tokenOut: n, amountOut: r } = e;
		return A({
			address: E,
			abi: x,
			args: [
				t,
				n,
				r
			],
			functionName: "quoteSwapExactAmountOut"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Ve ||= {});
async function He(e, t) {
	let { orderId: n, ...r } = t;
	return I(U)(e, {
		...r,
		...He.call({ orderId: n })
	});
}
(function(e) {
	function t(e) {
		let { orderId: t } = e;
		return A({
			address: E,
			abi: x,
			args: [t],
			functionName: "getOrder"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(He ||= {});
async function Ue(e, t) {
	let { base: n, quote: r, ...i } = t;
	return I(U)(e, {
		...i,
		...Ue.call({
			base: n,
			quote: r
		})
	});
}
(function(e) {
	function t(e) {
		let { base: t, quote: n } = e, r = Xe(t, n);
		return A({
			address: E,
			abi: x,
			args: [r],
			functionName: "books"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Ue ||= {});
async function We(e, t) {
	let { base: n, tick: r, isBid: i, ...a } = t, [o, s, c] = await I(U)(e, {
		...a,
		...We.call({
			base: n,
			tick: r,
			isBid: i
		})
	});
	return {
		head: o,
		tail: s,
		totalLiquidity: c
	};
}
(function(e) {
	function t(e) {
		let { base: t, tick: n, isBid: r } = e;
		return A({
			address: E,
			abi: x,
			args: [
				t,
				n,
				r
			],
			functionName: "getTickLevel"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(We ||= {});
async function Ge(e, t) {
	let { tokenIn: n, tokenOut: r, amountIn: i, ...a } = t;
	return I(U)(e, {
		...a,
		...Ge.call({
			tokenIn: n,
			tokenOut: r,
			amountIn: i
		})
	});
}
(function(e) {
	function t(e) {
		let { tokenIn: t, tokenOut: n, amountIn: r } = e;
		return A({
			address: E,
			abi: x,
			args: [
				t,
				n,
				r
			],
			functionName: "quoteSwapExactAmountIn"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Ge ||= {});
async function Ke(e, t) {
	return Ke.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { amount: i, token: a, type: o, tick: s, ...c } = r, l = e.call({
			amount: i,
			token: a,
			type: o,
			tick: s
		});
		return await I(t)(n, {
			...c,
			...l
		});
	};
	function t(e) {
		let { token: t, amount: n, type: r, tick: i } = e;
		return A({
			address: E,
			abi: x,
			functionName: "place",
			args: [
				t,
				n,
				r === "buy",
				i
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: x,
			logs: e,
			eventName: "OrderPlaced",
			strict: !0
		});
		if (!t) throw Error("`OrderPlaced` event not found.");
		return t;
	};
})(Ke ||= {});
async function qe(e, t) {
	return qe.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { amount: i, flipTick: a, tick: o, token: s, type: c, ...l } = r, u = e.call({
			amount: i,
			flipTick: a,
			tick: o,
			token: s,
			type: c
		});
		return await I(t)(n, {
			...l,
			...u
		});
	};
	function t(e) {
		let { token: t, amount: n, type: r, tick: i, flipTick: a } = e;
		return A({
			address: E,
			abi: x,
			functionName: "placeFlip",
			args: [
				t,
				n,
				r === "buy",
				i,
				a
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let t = H({
			abi: x,
			logs: e,
			eventName: "OrderPlaced",
			strict: !0
		}).find((e) => e.args.isFlipOrder);
		if (!t) throw Error("`OrderPlaced` event (flip order) not found.");
		return t;
	};
})(qe ||= {});
async function Je(e, t) {
	return Je.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { tokenIn: i, tokenOut: a, amountIn: o, minAmountOut: s, ...c } = r, l = e.call({
			tokenIn: i,
			tokenOut: a,
			amountIn: o,
			minAmountOut: s
		});
		return await I(t)(n, {
			...c,
			...l
		});
	};
	function t(e) {
		let { tokenIn: t, tokenOut: n, amountIn: r, minAmountOut: i } = e;
		return A({
			address: E,
			abi: x,
			functionName: "swapExactAmountIn",
			args: [
				t,
				n,
				r,
				i
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Je ||= {});
async function Ye(e, t) {
	return Ye.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { token: i, amount: a, ...o } = r, s = e.call({
			token: i,
			amount: a
		});
		return await I(t)(n, {
			...o,
			...s
		});
	};
	function t(e) {
		let { token: t, amount: n } = e;
		return A({
			address: E,
			abi: x,
			functionName: "withdraw",
			args: [t, n]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Ye ||= {});
function Xe(e, t) {
	return V(n(e, t));
}
var Ze = class extends P {
	constructor(e) {
		let { amountIn: t, minAmountOut: n, quote: r, tokenIn: i, tokenOut: a } = e;
		super(e, {
			details: {
				"token in": i,
				"token out": a,
				"amount in": t,
				"min amount out": n,
				quote: r
			},
			name: "DexInsufficientOutputError"
		}), Object.defineProperty(this, "amountIn", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "minAmountOut", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "quote", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tokenIn", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tokenOut", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amountIn = t, this.minAmountOut = n, this.quote = r, this.tokenIn = i, this.tokenOut = a;
	}
}, Qe = class extends P {
	constructor(e) {
		let { amountOut: t, maxAmountIn: n, quote: r, tokenIn: i, tokenOut: a } = e;
		super(e, {
			details: {
				"token in": i,
				"token out": a,
				"amount out": t,
				"max amount in": n,
				quote: r
			},
			name: "DexMaxInputExceededError"
		}), Object.defineProperty(this, "amountOut", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "maxAmountIn", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "quote", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tokenIn", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tokenOut", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amountOut = t, this.maxAmountIn = n, this.quote = r, this.tokenIn = i, this.tokenOut = a;
	}
}, $e = class extends P {
	constructor(e) {
		let { amountIn: t, amountOut: n, tokenIn: r, tokenOut: i } = e;
		super(e, {
			details: {
				"token in": r,
				"token out": i,
				"amount in": t,
				"amount out": n
			},
			name: "DexInsufficientLiquidityError"
		}), Object.defineProperty(this, "amountIn", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "amountOut", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tokenIn", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tokenOut", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amountIn = t, this.amountOut = n, this.tokenIn = r, this.tokenOut = i;
	}
}, et = class extends P {
	constructor(e) {
		let [t] = e.error.args, { minimum: n } = e;
		super(e, {
			details: {
				amount: t,
				minimum: n
			},
			name: "DexBelowMinimumOrderSizeError",
			shortMessage: `Order amount ${t} is below the minimum${n === void 0 ? "" : ` of ${n}`}.`
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "minimum", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amount = t, this.minimum = n;
	}
}, tt = class extends P {
	constructor(e) {
		let [t] = e.error.args, { maxTick: n, minTick: r } = e;
		super(e, {
			details: {
				tick: t,
				range: r === void 0 || n === void 0 ? void 0 : `${r} to ${n}`
			},
			name: "DexTickOutOfBoundsError"
		}), Object.defineProperty(this, "maxTick", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "minTick", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tick", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.maxTick = n, this.minTick = r, this.tick = t;
	}
}, nt = class extends P {
	constructor(e) {
		let { flipTick: t, side: n, tick: r, tickSpacing: i } = e;
		super(e, {
			details: {
				side: n,
				tick: r,
				"flip tick": t,
				"tick spacing": i
			},
			name: "DexInvalidFlipTickError",
			shortMessage: n === "buy" ? "The flip tick of a buy order must be at or above its tick, and a multiple of the tick spacing." : n === "sell" ? "The flip tick of a sell order must be at or below its tick, and a multiple of the tick spacing." : void 0
		}), Object.defineProperty(this, "flipTick", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "side", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tick", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "tickSpacing", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.flipTick = t, this.side = n, this.tick = r, this.tickSpacing = i;
	}
}, rt = class extends P {
	constructor(e) {
		super(e, {
			details: { order: e.orderId },
			name: "DexOrderNotFoundError",
			shortMessage: `Order ${e.orderId} does not exist or is already filled.`
		}), Object.defineProperty(this, "orderId", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.orderId = e.orderId;
	}
}, it = class extends P {
	constructor(e) {
		super(e, {
			details: { order: e.orderId },
			name: "DexOrderNotStaleError",
			shortMessage: `Order ${e.orderId} is not stale: its maker is still authorized.`
		}), Object.defineProperty(this, "orderId", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.orderId = e.orderId;
	}
}, at = class extends P {
	constructor(e) {
		super(e, {
			details: { tokens: e.tokens.join(", ") || void 0 },
			name: "DexPairNotFoundError"
		}), Object.defineProperty(this, "tokens", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.tokens = e.tokens;
	}
}, ot = class extends P {
	constructor(e) {
		let { amount: t, balance: n, token: r } = e;
		super(e, {
			details: {
				token: r,
				amount: t,
				balance: n
			},
			name: "DexInsufficientBalanceError",
			shortMessage: `Insufficient exchange balance of token "${r}".`
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "balance", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amount = t, this.balance = n, this.token = r;
	}
}, J = {
	address: E,
	abi: x
};
function Y(e) {
	let { call: t } = e;
	return t && r(t.address, "0xdec0000000000000000000000000000000000000") ? t : void 0;
}
var st = {
	"BelowMinimumOrderSize(uint128)": async (e) => {
		if (!Y(e) || !e.base.error.args) return;
		let [t] = await e.read([{
			...J,
			functionName: "MIN_ORDER_AMOUNT"
		}]);
		return new et({
			...e.base,
			minimum: t?.result
		});
	},
	"InsufficientBalance()": async (e) => {
		let t = Y(e), n = t?.arg("token");
		if (t?.functionName !== "withdraw" || !n || !e.signer) return;
		let [r] = await e.read([{
			...J,
			functionName: "balanceOf",
			args: [e.signer.address, n]
		}]);
		return new ot({
			...e.base,
			amount: t.arg("amount"),
			balance: r?.result,
			token: n
		});
	},
	"InsufficientLiquidity()": (e) => {
		let t = Y(e);
		if (t) return new $e({
			...e.base,
			amountIn: t.arg("amountIn"),
			amountOut: t.arg("amountOut"),
			tokenIn: t.arg("tokenIn"),
			tokenOut: t.arg("tokenOut")
		});
	},
	"InsufficientOutput()": async (e) => {
		let t = Y(e);
		if (!t) return;
		let n = t.arg("tokenIn"), r = t.arg("tokenOut"), i = t.arg("amountIn"), [a] = await e.read([{
			...J,
			functionName: "quoteSwapExactAmountIn",
			args: [
				n,
				r,
				i
			]
		}]);
		return new Ze({
			...e.base,
			amountIn: i,
			minAmountOut: t.arg("minAmountOut"),
			quote: a?.result,
			tokenIn: n,
			tokenOut: r
		});
	},
	"InvalidFlipTick()": async (e) => {
		let t = Y(e);
		if (!t) return;
		let [n] = await e.read([{
			...J,
			functionName: "TICK_SPACING"
		}]), r = t.arg("isBid");
		return new nt({
			...e.base,
			flipTick: t.arg("flipTick"),
			side: r === void 0 ? void 0 : r ? "buy" : "sell",
			tick: t.arg("tick"),
			tickSpacing: n?.result
		});
	},
	"MaxInputExceeded()": async (e) => {
		let t = Y(e);
		if (!t) return;
		let n = t.arg("tokenIn"), r = t.arg("tokenOut"), i = t.arg("amountOut"), [a] = await e.read([{
			...J,
			functionName: "quoteSwapExactAmountOut",
			args: [
				n,
				r,
				i
			]
		}]);
		return new Qe({
			...e.base,
			amountOut: i,
			maxAmountIn: t.arg("maxAmountIn"),
			quote: a?.result,
			tokenIn: n,
			tokenOut: r
		});
	},
	"OrderDoesNotExist()": (e) => {
		let t = Y(e)?.arg("orderId");
		if (t !== void 0) return new rt({
			...e.base,
			orderId: t
		});
	},
	"OrderNotStale()": (e) => {
		let t = Y(e)?.arg("orderId");
		if (t !== void 0) return new it({
			...e.base,
			orderId: t
		});
	},
	"PairDoesNotExist()": (e) => {
		let t = Y(e);
		if (!t) return;
		let n = [
			"token",
			"tokenIn",
			"tokenOut",
			"base"
		].flatMap((e) => {
			let n = t.arg(e);
			return n ? [n] : [];
		});
		return new at({
			...e.base,
			tokens: n
		});
	},
	"TickOutOfBounds(int16)": async (e) => {
		if (!Y(e) || !e.base.error.args) return;
		let [t, n] = await e.read([{
			...J,
			functionName: "MIN_TICK"
		}, {
			...J,
			functionName: "MAX_TICK"
		}]);
		return new tt({
			...e.base,
			maxTick: n?.result,
			minTick: t?.result
		});
	}
};
// node_modules/viem/_esm/tempo/actions/token.js
async function ct(e, t) {
	return ct.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		return await I(t)(n, {
			...r,
			...e.call(n, r)
		});
	};
	function t(...e) {
		let [t, n] = L(e), { amount: r, spender: i, token: a } = n, { address: o, decimals: s } = D(t, { token: a });
		return A({
			address: o,
			abi: y,
			functionName: "approve",
			args: [i, f(r, s)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.estimateGas = async function(t, n) {
		return h(t, {
			...F(n),
			...e.call(t, n)
		});
	}, e.simulate = async function(t, n) {
		return m(t, {
			...F(n),
			...e.call(t, n)
		});
	}, e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "Approval"
		});
		if (!t) throw Error("`Approval` event not found.");
		return t;
	};
})(ct ||= {});
async function lt(e, t) {
	return lt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { amount: i, from: a, token: o, ...s } = r, c = e.call(n, {
			amount: i,
			from: a,
			token: o
		});
		return await I(t)(n, {
			...s,
			...c
		});
	};
	function t(...e) {
		let [t, n] = L(e), { from: r, amount: i, token: a } = n, { address: o, decimals: s } = D(t, { token: a });
		return A({
			address: o,
			abi: y,
			functionName: "burnBlocked",
			args: [r, f(i, s)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "BurnBlocked"
		});
		if (!t) throw Error("`BurnBlocked` event not found.");
		return t;
	};
})(lt ||= {});
async function ut(e, t) {
	return ut.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { amount: i, from: a, memo: o, token: s, ...c } = r, l = e.call(n, {
			amount: i,
			from: a,
			memo: o,
			token: s
		});
		return await I(t)(n, {
			...c,
			...l
		});
	};
	function t(...e) {
		let [t, n] = L(e), { amount: r, from: i, memo: o, token: s } = n, { address: c, decimals: l } = D(t, { token: s }), u = f(r, l);
		if (i) return A({
			address: c,
			abi: y,
			functionName: "burnAt",
			args: [i, u]
		});
		let d = o ? {
			functionName: "burnWithMemo",
			args: [u, a(o, 32)]
		} : {
			functionName: "burn",
			args: [u]
		};
		return A({
			address: c,
			abi: y,
			...d
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: ["Burn", "BurnAt"]
		});
		if (!t) throw Error("`Burn` or `BurnAt` event not found.");
		return t;
	};
})(ut ||= {});
async function dt(e, t) {
	return dt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { policyId: i, token: a, ...o } = r, s = e.call(n, {
			policyId: i,
			token: a
		});
		return await I(t)(n, {
			...o,
			...s
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r, policyId: i } = n;
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "changeTransferPolicyId",
			args: [i]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "TransferPolicyUpdate"
		});
		if (!t) throw Error("`TransferPolicyUpdate` event not found.");
		return t;
	};
})(dt ||= {});
async function ft(e, t) {
	return ft.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { account: a = n.account, admin: o = n.account, chain: s = n.chain, ...c } = r, l = o ? i(o) : void 0;
		if (!l) throw Error("admin is required.");
		let u = e.call(n, {
			...c,
			admin: l.address
		});
		return await I(t)(n, {
			...r,
			account: a,
			chain: s,
			...u
		});
	};
	function n(...e) {
		let [n, r] = L(e), { name: i, symbol: a, currency: o, logoURI: s, quoteToken: c = ue, admin: l, salt: u = t(32) } = r;
		return A({
			address: oe,
			abi: ie,
			args: typeof s == "string" ? [
				i,
				a,
				o,
				D(n, { token: c }).address,
				l,
				u,
				s
			] : [
				i,
				a,
				o,
				D(n, { token: c }).address,
				l,
				u
			],
			functionName: "createToken"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: ie,
			logs: e,
			eventName: "TokenCreated",
			strict: !0
		});
		if (!t) throw Error("`TokenCreated` event not found.");
		return t;
	};
})(ft ||= {});
async function pt(e, t) {
	let { account: n, decimals: r, spender: i, token: a, ...o } = t, [s, { decimals: c }] = await Promise.all([I(U)(e, {
		...o,
		...pt.call(e, {
			account: n,
			spender: i,
			token: a
		})
	}), N(e, {
		decimals: r,
		token: a
	})]);
	return g(s, c);
}
(function(e) {
	function t(...e) {
		let [t, n] = L(e);
		return A({
			address: D(t, n).address,
			abi: y,
			functionName: "allowance",
			args: [n.account, n.spender]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(pt ||= {});
async function mt(e, t) {
	let { account: n = e.account, decimals: r, token: a, ...o } = t;
	if (!n) throw new fe();
	let s = i(n).address, [c, { decimals: l }] = await Promise.all([I(U)(e, {
		...o,
		...mt.call(e, {
			account: s,
			token: a
		})
	}), N(e, {
		decimals: r,
		token: a
	})]);
	return g(c, l);
}
(function(e) {
	function t(...e) {
		let [t, n] = L(e), r = n.account ?? t?.account;
		if (!r) throw new fe();
		let a = i(r).address;
		return A({
			address: D(t, n).address,
			abi: y,
			functionName: "balanceOf",
			args: [a]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(mt ||= {});
async function ht(e, t) {
	let { decimals: n, token: r, ...i } = t, [a, { decimals: o }] = await Promise.all([I(U)(e, {
		...i,
		...ht.call(e, { token: r })
	}), N(e, {
		decimals: n,
		token: r
	})]);
	return g(a, o);
}
(function(e) {
	function t(...e) {
		let [t, n] = L(e);
		return A({
			address: D(t, n).address,
			abi: y,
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
})(ht ||= {});
async function gt(e, t) {
	return I(U)(e, {
		...t,
		...gt.call(e, t)
	});
}
(function(e) {
	function t(...e) {
		let [t, n] = L(e), { role: r, token: i } = n;
		return A({
			address: D(t, { token: i }).address,
			abi: y,
			functionName: "getRoleAdmin",
			args: [K(r)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(gt ||= {});
async function _t(e, t) {
	let { account: n = e.account } = t, r = n ? i(n).address : void 0;
	if (!r) throw Error("account is required.");
	return I(U)(e, {
		...t,
		..._t.call(e, {
			...t,
			account: r
		})
	});
}
(function(e) {
	function t(...e) {
		let [t, n] = L(e), { account: r, role: i, token: a } = n;
		return A({
			address: D(t, { token: a }).address,
			abi: y,
			functionName: "hasRole",
			args: [r, K(i)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(_t ||= {});
async function vt(e, t) {
	return vt.inner(G, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		return await I(t)(n, {
			...r,
			calls: r.roles.map((t) => {
				let i = e.call(n, {
					...r,
					role: t
				});
				return {
					...i,
					data: s(i)
				};
			})
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r, to: i, role: a } = n, o = K(a);
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "grantRole",
			args: [o, i]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvents = function(e) {
		let t = H({
			abi: y,
			logs: e,
			eventName: "RoleMembershipUpdated"
		});
		if (t.length === 0) throw Error("`RoleMembershipUpdated` events not found.");
		return t;
	};
})(vt ||= {});
async function yt(e, t) {
	return yt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { amount: i, memo: a, to: o, token: s, ...c } = r, l = e.call(n, {
			amount: i,
			memo: a,
			to: o,
			token: s
		});
		return await I(t, { hints: { Unauthorized: ["Minting requires the issuer role. Grant it to this account first."] } })(n, {
			...c,
			...l
		});
	};
	function t(...e) {
		let [t, n] = L(e), { to: r, amount: i, memo: o, token: s } = n, { address: c, decimals: l } = D(t, { token: s }), u = f(i, l), d = o ? {
			functionName: "mintWithMemo",
			args: [
				r,
				u,
				a(o, 32)
			]
		} : {
			functionName: "mint",
			args: [r, u]
		};
		return A({
			address: c,
			abi: y,
			...d
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "Mint"
		});
		if (!t) throw Error("`Mint` event not found.");
		return t;
	};
})(yt ||= {});
async function bt(e, t) {
	return bt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { token: i, ...a } = r, o = e.call(n, { token: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r } = n;
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "pause",
			args: []
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "PauseStateUpdate"
		});
		if (!t) throw Error("`PauseStateUpdate` event not found.");
		return t;
	};
})(bt ||= {});
async function xt(e, t) {
	return xt.inner(G, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		return await I(t)(n, {
			...r,
			calls: r.roles.map((t) => {
				let i = e.call(n, {
					...r,
					role: t
				});
				return {
					...i,
					data: s(i)
				};
			})
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r, role: i } = n, a = K(i);
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "renounceRole",
			args: [a]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvents = function(e) {
		let t = H({
			abi: y,
			logs: e,
			eventName: "RoleMembershipUpdated"
		});
		if (t.length === 0) throw Error("`RoleMembershipUpdated` events not found.");
		return t;
	};
})(xt ||= {});
async function St(e, t) {
	return St.inner(G, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { from: i, ...a } = r;
		return await I(t)(n, {
			...a,
			calls: r.roles.map((t) => {
				let i = e.call(n, {
					...r,
					role: t
				});
				return {
					...i,
					data: s(i)
				};
			})
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r, from: i, role: a } = n, o = K(a);
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "revokeRole",
			args: [o, i]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvents = function(e) {
		let t = H({
			abi: y,
			logs: e,
			eventName: "RoleMembershipUpdated"
		});
		if (t.length === 0) throw Error("`RoleMembershipUpdated` events not found.");
		return t;
	};
})(St ||= {});
async function Ct(e, t) {
	return Ct.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { supplyCap: i, token: a, ...o } = r, s = e.call(n, {
			supplyCap: i,
			token: a
		});
		return await I(t)(n, {
			...o,
			...s
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r, supplyCap: i } = n;
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "setSupplyCap",
			args: [i]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "SupplyCapUpdate"
		});
		if (!t) throw Error("`SupplyCapUpdate` event not found.");
		return t;
	};
})(Ct ||= {});
async function wt(e, t) {
	return wt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { adminRole: i, role: a, token: o, ...s } = r, c = e.call(n, {
			adminRole: i,
			role: a,
			token: o
		});
		return await I(t)(n, {
			...s,
			...c
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r, role: i, adminRole: a } = n, o = K(i), s = K(a);
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "setRoleAdmin",
			args: [o, s]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "RoleAdminUpdated"
		});
		if (!t) throw Error("`RoleAdminUpdated` event not found.");
		return t;
	};
})(wt ||= {});
async function Tt(e, t) {
	return Tt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		return await I(t)(n, {
			...r,
			...e.call(n, r)
		});
	};
	function t(...e) {
		let [t, n] = L(e), { from: r, memo: i, to: o, token: s } = n, { address: c, decimals: l } = D(t, { token: s }), u = f(n.amount, l), d = i && r ? {
			functionName: "transferFromWithMemo",
			args: [
				r,
				o,
				u,
				a(i, 32)
			]
		} : i ? {
			functionName: "transferWithMemo",
			args: [
				o,
				u,
				a(i, 32)
			]
		} : r ? {
			functionName: "transferFrom",
			args: [
				r,
				o,
				u
			]
		} : {
			functionName: "transfer",
			args: [o, u]
		};
		return A({
			address: c,
			abi: y,
			...d
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.estimateGas = async function(t, n) {
		return h(t, {
			...F(n),
			...e.call(t, n)
		});
	}, e.simulate = async function(t, n) {
		return m(t, {
			...F(n),
			...e.call(t, n)
		});
	}, e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "Transfer"
		});
		if (!t) throw Error("`Transfer` event not found.");
		return t;
	};
})(Tt ||= {});
async function Et(e, t) {
	return Et.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { token: i, ...a } = r, o = e.call(n, { token: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r } = n;
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "unpause",
			args: []
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "PauseStateUpdate"
		});
		if (!t) throw Error("`PauseStateUpdate` event not found.");
		return t;
	};
})(Et ||= {});
async function Dt(e, t) {
	return Dt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { quoteToken: i, token: a, ...o } = r, s = e.call(n, {
			quoteToken: i,
			token: a
		});
		return await I(t)(n, {
			...o,
			...s
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r, quoteToken: i } = n;
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "setNextQuoteToken",
			args: [D(t, { token: i }).address]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "NextQuoteTokenSet"
		});
		if (!t) throw Error("`NextQuoteTokenSet` event not found.");
		return t;
	};
})(Dt ||= {});
async function Ot(e, t) {
	return Ot.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { token: i, ...a } = r, o = e.call(n, { token: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(...e) {
		let [t, n] = L(e), { token: r } = n;
		return A({
			address: D(t, { token: r }).address,
			abi: y,
			functionName: "completeQuoteTokenUpdate",
			args: []
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: y,
			logs: e,
			eventName: "QuoteTokenUpdate"
		});
		if (!t) throw Error("`QuoteTokenUpdateCompleted` event not found.");
		return t;
	};
})(Ot ||= {});
var kt = class extends P {
	constructor(e) {
		let { decimals: t } = e, [n, r, i] = e.error.args;
		super(e, {
			details: {
				token: i,
				available: R(n, t),
				required: R(r, t),
				shortfall: R(r - n, t)
			},
			name: "TokenInsufficientBalanceError",
			shortMessage: `Insufficient balance of token "${i}".`
		}), Object.defineProperty(this, "available", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "decimals", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "required", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.available = n, this.decimals = t, this.required = r, this.token = i;
	}
}, At = class extends P {
	constructor(e) {
		let { allowance: t, amount: n, decimals: r, owner: i, spender: a, token: o } = e;
		super(e, {
			details: {
				token: o,
				owner: i,
				spender: a,
				allowance: R(t, r),
				amount: R(n, r)
			},
			name: "TokenInsufficientAllowanceError",
			shortMessage: `Spender "${a}" has an insufficient allowance from "${i}" for token "${o}".`
		}), Object.defineProperty(this, "allowance", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "decimals", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "owner", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "spender", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.allowance = t, this.amount = n, this.decimals = r, this.owner = i, this.spender = a, this.token = o;
	}
}, jt = class extends P {
	constructor(e) {
		let { amount: t, decimals: n, supplyCap: r, token: i, totalSupply: a } = e;
		super(e, {
			details: {
				token: i,
				amount: R(t, n),
				"total supply": R(a, n),
				"supply cap": R(r, n),
				"mintable amount": r !== void 0 && a !== void 0 ? R(r - a, n) : void 0
			},
			name: "TokenSupplyCapExceededError",
			shortMessage: `Minting exceeds the supply cap of token "${i}".`
		}), Object.defineProperty(this, "amount", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "decimals", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "supplyCap", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "totalSupply", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.amount = t, this.decimals = n, this.supplyCap = r, this.token = i, this.totalSupply = a;
	}
}, Mt = class extends P {
	constructor(e) {
		let { from: t, policyId: n, recipientAuthorized: r, senderAuthorized: i, to: a, token: o } = e, s = i === !1 ? `sender "${t}"` : r === !1 ? `recipient "${a}"` : "this transfer";
		super(e, {
			details: {
				token: o,
				policy: n,
				from: t,
				to: a,
				"sender authorized": i?.toString(),
				"recipient authorized": r?.toString()
			},
			name: "TokenPolicyForbidsError",
			shortMessage: `The transfer policy of token "${o}" forbids ${s}.`
		}), Object.defineProperty(this, "from", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "policyId", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "recipientAuthorized", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "senderAuthorized", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "to", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.from = t, this.policyId = n, this.recipientAuthorized = r, this.senderAuthorized = i, this.to = a, this.token = o;
	}
}, Nt = class extends P {
	constructor(e) {
		super(e, {
			name: "TokenPausedError",
			shortMessage: `Token "${e.token}" is paused.`
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.token = e.token;
	}
}, Pt = class extends P {
	constructor(e) {
		let { account: t, role: n, token: r } = e;
		super(e, {
			details: {
				token: r,
				account: t,
				role: n
			},
			name: "TokenUnauthorizedError",
			shortMessage: `Account "${t}" does not have the "${n}" role on token "${r}".`
		}), Object.defineProperty(this, "account", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "role", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "token", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.account = t, this.role = n, this.token = r;
	}
}, Ft = {
	burn: "issuer",
	burnAt: "burnAt",
	burnBlocked: "burnBlocked",
	burnWithMemo: "issuer",
	changeTransferPolicyId: "defaultAdmin",
	completeQuoteTokenUpdate: "defaultAdmin",
	mint: "issuer",
	mintWithMemo: "issuer",
	pause: "pause",
	setLogoURI: "defaultAdmin",
	setNextQuoteToken: "defaultAdmin",
	setSupplyCap: "defaultAdmin",
	unpause: "unpause"
}, It = {
	"ContractPaused()": ({ base: e, call: t }) => T(t?.address) ? new Nt({
		...e,
		token: t.address
	}) : void 0,
	"InsufficientAllowance()": async (e) => {
		let { base: t, call: n, signer: r } = e, i = n?.arg("from");
		if (!T(n?.address) || !i || !r) return;
		let a = n.address, [o, s] = await e.read([{
			address: a,
			abi: y,
			functionName: "allowance",
			args: [i, r.address]
		}, {
			address: a,
			abi: y,
			functionName: "decimals"
		}]);
		return new At({
			...t,
			allowance: o?.result,
			amount: n.arg("amount"),
			decimals: s?.result,
			owner: i,
			spender: r.address,
			token: a
		});
	},
	"InsufficientBalance(uint256,uint256,address)": async (e) => {
		let t = e.base.error.args?.[2];
		if (!t) return;
		let n = T(t) ? 6 : (await e.read([{
			address: t,
			abi: y,
			functionName: "decimals"
		}]))[0]?.result;
		return new kt({
			...e.base,
			decimals: n
		});
	},
	"PolicyForbids()": async (e) => {
		let { base: t, call: n, signer: r } = e;
		if (!T(n?.address)) return;
		let i = n.address, a = n.functionName.startsWith("mint"), o = a ? void 0 : n.arg("from") ?? r?.address, s = n.arg("to"), [c] = await e.read([{
			address: i,
			abi: y,
			functionName: "transferPolicyId"
		}]), l = {
			address: v,
			abi: S
		}, [u, d] = c?.result === void 0 ? [] : await e.read([{
			...l,
			functionName: "isAuthorizedSender",
			args: [c.result, o ?? "0x0000000000000000000000000000000000000000"]
		}, {
			...l,
			functionName: a ? "isAuthorizedMintRecipient" : "isAuthorizedRecipient",
			args: [c.result, s ?? "0x0000000000000000000000000000000000000000"]
		}]);
		return new Mt({
			...t,
			from: o,
			policyId: c?.result,
			recipientAuthorized: s ? d?.result : void 0,
			senderAuthorized: o ? u?.result : void 0,
			to: s,
			token: i
		});
	},
	"SupplyCapExceeded()": async (e) => {
		let { base: t, call: n } = e;
		if (!T(n?.address)) return;
		let r = n.address, [i, a, o] = await e.read([
			{
				address: r,
				abi: y,
				functionName: "supplyCap"
			},
			{
				address: r,
				abi: y,
				functionName: "totalSupply"
			},
			{
				address: r,
				abi: y,
				functionName: "decimals"
			}
		]);
		return new jt({
			...t,
			amount: n.arg("amount"),
			decimals: o?.result,
			supplyCap: i?.result,
			token: r,
			totalSupply: a?.result
		});
	},
	"Unauthorized()": ({ base: e, call: t, signer: n }) => {
		let r = t && Ft[t.functionName];
		if (T(t?.address) && r && n) return new Pt({
			...e,
			account: n.address,
			role: r,
			token: t.address
		});
	}
};
// node_modules/viem/_esm/tempo/actions/fee.js
async function Lt(e, ...t) {
	let { account: n = e.account, ...r } = t[0] ?? {};
	if (!n) throw Error("account is required.");
	let a = i(n), o = await I(U)(e, {
		...r,
		...Lt.call({ account: a.address })
	});
	return o === "0x0000000000000000000000000000000000000000" ? null : {
		address: o,
		id: re(o)
	};
}
(function(e) {
	function t(e) {
		let { account: t } = e;
		return A({
			address: k,
			abi: j,
			args: [t],
			functionName: "userTokens"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Lt ||= {});
async function Rt(e, t) {
	return Rt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { token: i, ...a } = r, o = e.call({ token: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(e) {
		let { token: t } = e;
		return A({
			address: k,
			abi: j,
			functionName: "setUserToken",
			args: [w(t)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: j,
			logs: e,
			eventName: "UserTokenSet",
			strict: !0
		});
		if (!t) throw Error("`UserTokenSet` event not found.");
		return t;
	};
})(Rt ||= {});
async function zt(e, t) {
	let { validator: n, ...r } = t, i = await I(U)(e, {
		...r,
		...zt.call({ validator: n })
	});
	return i === "0x0000000000000000000000000000000000000000" ? null : {
		address: i,
		id: re(i)
	};
}
(function(e) {
	function t(e) {
		let { validator: t } = e;
		return A({
			address: k,
			abi: j,
			args: [t],
			functionName: "validatorTokens"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(zt ||= {});
async function Bt(e, t) {
	return Bt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { token: i, ...a } = r, o = e.call({ token: i });
		return await I(t)(n, {
			...a,
			...o
		});
	};
	function t(e) {
		let { token: t } = e;
		return A({
			address: k,
			abi: j,
			functionName: "setValidatorToken",
			args: [w(t)]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: j,
			logs: e,
			eventName: "ValidatorTokenSet",
			strict: !0
		});
		if (!t) throw Error("`ValidatorTokenSet` event not found.");
		return t;
	};
})(Bt ||= {});
var X = class extends P {
	constructor(e) {
		let { balance: t, decimals: n, feeToken: r } = e;
		super(e, {
			details: {
				"fee token": r,
				balance: R(t, n)
			},
			name: "FeeInsufficientBalanceError",
			shortMessage: `Insufficient balance to pay fees${r ? ` in token "${r}"` : ""}.`
		}), Object.defineProperty(this, "balance", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "decimals", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "feeToken", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.balance = t, this.decimals = n, this.feeToken = r;
	}
}, Vt = { "InsufficientFeeTokenBalance()": async (e) => {
	let { feePayer: t } = e.parameters, n = typeof t == "object" ? i(t).address : t ? void 0 : e.signer?.address;
	if (!n) return new X(e.base);
	let [r] = ce(e) ? [] : await e.read([{
		address: k,
		abi: j,
		functionName: "userTokens",
		args: [n]
	}]), a = ce(e) ?? (r?.result && r.result !== "0x0000000000000000000000000000000000000000" ? r.result : void 0);
	if (!a) return new X(e.base);
	let [o, s] = await e.read([{
		address: a,
		abi: y,
		functionName: "balanceOf",
		args: [n]
	}, {
		address: a,
		abi: y,
		functionName: "decimals"
	}]);
	return new X({
		...e.base,
		balance: o?.result,
		decimals: s?.result,
		feeToken: a
	});
} };
// node_modules/viem/_esm/tempo/actions/nonce.js
async function Z(e, t) {
	let { account: n, nonceKey: r, ...i } = t;
	return I(U)(e, {
		...i,
		...Z.call({
			account: n,
			nonceKey: r
		})
	});
}
(function(e) {
	function t(e) {
		let { account: t, nonceKey: n } = e;
		return A({
			address: se,
			abi: ae,
			args: [t, n],
			functionName: "getNonce"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Z ||= {});
var Ht = class extends P {
	constructor(e) {
		super(e, {
			details: { "valid before": O(e.validBefore) },
			name: "NonceReplayError"
		}), Object.defineProperty(this, "validBefore", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.validBefore = e.validBefore;
	}
}, Ut = class extends P {
	constructor(e) {
		let t = Math.floor(Date.now() / 1e3);
		super(e, {
			details: {
				"valid before": O(e.validBefore),
				now: O(t)
			},
			name: "NonceInvalidExpiryError"
		}), Object.defineProperty(this, "now", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), Object.defineProperty(this, "validBefore", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.now = t, this.validBefore = e.validBefore;
	}
}, Wt = {
	"ExpiringNonceReplay()": ({ base: e, parameters: t }) => new Ht({
		...e,
		validBefore: t.validBefore
	}),
	"InvalidExpiringNonceExpiry()": ({ base: e, parameters: t }) => new Ut({
		...e,
		validBefore: t.validBefore
	})
}, Gt = {
	whitelist: 0,
	blacklist: 1
};
async function Kt(e, t) {
	return Kt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { account: a = n.account, addresses: o, chain: s = n.chain, type: c, ...l } = r;
		if (!a) throw Error("`account` is required");
		let u = i(a).address, d = e.call({
			admin: u,
			type: c,
			addresses: o
		});
		return I(t)(n, {
			...l,
			account: a,
			chain: s,
			...d
		});
	};
	function t(e) {
		let { admin: t, type: n, addresses: r } = e, i = r ? {
			functionName: "createPolicyWithAccounts",
			args: [
				t,
				Gt[n],
				r
			]
		} : {
			functionName: "createPolicy",
			args: [t, Gt[n]]
		};
		return A({
			address: v,
			abi: S,
			...i
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: S,
			logs: e,
			eventName: "PolicyCreated",
			strict: !0
		});
		if (!t) throw Error("`PolicyCreated` event not found.");
		return t;
	};
})(Kt ||= {});
async function qt(e, t) {
	return qt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { policyId: i, admin: a, ...o } = r, s = e.call({
			policyId: i,
			admin: a
		});
		return await I(t)(n, {
			...o,
			...s
		});
	};
	function t(e) {
		let { policyId: t, admin: n } = e;
		return A({
			address: v,
			abi: S,
			functionName: "setPolicyAdmin",
			args: [t, n]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: S,
			logs: e,
			eventName: "PolicyAdminUpdated",
			strict: !0
		});
		if (!t) throw Error("`PolicyAdminUpdated` event not found.");
		return t;
	};
})(qt ||= {});
async function Jt(e, t) {
	return Jt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { address: i, allowed: a, policyId: o, ...s } = r, c = e.call({
			address: i,
			allowed: a,
			policyId: o
		});
		return await I(t)(n, {
			...s,
			...c
		});
	};
	function t(e) {
		let { policyId: t, address: n, allowed: r } = e;
		return A({
			address: v,
			abi: S,
			functionName: "modifyPolicyWhitelist",
			args: [
				t,
				n,
				r
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: S,
			logs: e,
			eventName: "WhitelistUpdated",
			strict: !0
		});
		if (!t) throw Error("`WhitelistUpdated` event not found.");
		return t;
	};
})(Jt ||= {});
async function Yt(e, t) {
	return Yt.inner(W, e, t);
}
(function(e) {
	e.inner = async function(t, n, r) {
		let { address: i, policyId: a, restricted: o, ...s } = r, c = e.call({
			address: i,
			policyId: a,
			restricted: o
		});
		return await I(t)(n, {
			...s,
			...c
		});
	};
	function t(e) {
		let { policyId: t, address: n, restricted: r } = e;
		return A({
			address: v,
			abi: S,
			functionName: "modifyPolicyBlacklist",
			args: [
				t,
				n,
				r
			]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	}), e.extractEvent = function(e) {
		let [t] = H({
			abi: S,
			logs: e,
			eventName: "BlacklistUpdated",
			strict: !0
		});
		if (!t) throw Error("`BlacklistUpdated` event not found.");
		return t;
	};
})(Yt ||= {});
async function Xt(e, t) {
	let { policyId: n, ...r } = t, i = await I(U)(e, {
		...r,
		...Xt.call({ policyId: n })
	});
	return {
		admin: i[1],
		type: i[0] === 0 ? "whitelist" : "blacklist"
	};
}
(function(e) {
	function t(e) {
		let { policyId: t } = e;
		return A({
			address: v,
			abi: S,
			args: [t],
			functionName: "policyData"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Xt ||= {});
async function Zt(e, t) {
	let { policyId: n, user: r, ...i } = t;
	return I(U)(e, {
		...i,
		...Zt.call({
			policyId: n,
			user: r
		})
	});
}
(function(e) {
	function t(e) {
		let { policyId: t, user: n } = e;
		return A({
			address: v,
			abi: S,
			args: [t, n],
			functionName: "isAuthorized"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(Zt ||= {});
var Qt = class extends P {
	constructor(e) {
		let { policyId: t } = e;
		super(e, {
			details: { policy: t },
			name: "PolicyNotFoundError",
			shortMessage: t === void 0 ? void 0 : `Transfer policy ${t} does not exist.`
		}), Object.defineProperty(this, "policyId", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.policyId = t;
	}
}, $t = { "PolicyNotFound()": ({ base: e, call: t }) => new Qt({
	...e,
	policyId: t?.arg("policyId") ?? t?.arg("newPolicyId")
}) }, Q = {
	"AbdicationAlreadyScheduled(uint8)": "Abdication is already scheduled for capability {0}.",
	"AccountAlreadyConfigurable()": "The account is already a configurable account.",
	"AccountHasCode()": "Accounts with code cannot be upgraded.",
	"AccountNotAllowed(address)": "Account {0} is not allowed.",
	"ActiveLeaderRemoved()": "The active leader cannot be removed.",
	"AddressAlreadyHasValidator()": "This address already has a validator.",
	"AddressNotReserved()": "Address is not reserved.",
	"AddressReserved()": "Address is reserved.",
	"AlreadyInitialized()": "Already initialized.",
	"AmountExceedsDeposit()": "Amount exceeds deposit.",
	"AmountNotIncreasing()": "Amount is not increasing.",
	"BelowMinimumOrderSize(uint128)": "Order size is below the minimum allowed ({0}).",
	"CallNotAllowed()": "This call is not allowed.",
	"CallbackDidNotReturnToZone()": "The callback did not return to the zone.",
	"CallbackRejected()": "The callback was rejected.",
	"CannotChangeWithinBlock()": "Cannot change within the same block.",
	"CapabilityAbdicated(uint8)": "Capability {0} has been abdicated.",
	"CaptureAmountInvalid()": "Capture amount is invalid.",
	"ChannelAlreadyExists()": "Channel already exists.",
	"ChannelNotFound()": "Channel not found.",
	"CloseNotReady()": "Channel is not ready to close.",
	"ContractPaused()": "Contract is paused.",
	"DepositBlockCapacityExceeded(uint64)": "The deposit capacity per block exceeds the maximum ({0}).",
	"DepositOverflow()": "Deposit overflow.",
	"DepositTooSmall()": "The deposit is too small.",
	"DepositsNotActive()": "Deposits are not active.",
	"DivisionByZero()": "Division by zero.",
	"DuplicateAllowedAccount()": "The allowed account is duplicated.",
	"DuplicateOwner()": "The owner is duplicated.",
	"DuplicateZoneGateway()": "The zone gateway is duplicated.",
	"EmptyV1ValidatorSet()": "Validator set is empty.",
	"EncryptionKeyExpired(uint256,uint64,uint64)": "Encryption key {0} has expired.",
	"ExpiringNonceHashNotSet()": "Expiring nonce hash is not set.",
	"ExpiringNonceReplay()": "Expiring nonce has already been used.",
	"ExpiringNonceSetFull()": "Expiring nonce set is full.",
	"ExpiryInPast()": "Expiry is in the past.",
	"GasFeeRateTooHigh()": "The gas fee rate is too high.",
	"IdenticalAddresses()": "Addresses must be different.",
	"IdenticalTokens()": "Cannot swap a token for itself — input and output tokens must be different.",
	"IncompatiblePolicyType()": "Incompatible policy type.",
	"IndexAlreadySet()": "The index is already set.",
	"IngressAlreadyExists(string)": "Ingress \"{0}\" already exists.",
	"InsufficientAllowance()": "Insufficient allowance.",
	"InsufficientBalance()": "Insufficient balance.",
	"InsufficientBalance(uint256,uint256,address)": "Insufficient balance. Required: {1}, available: {0}.",
	"InsufficientFeeTokenBalance()": "Insufficient fee token balance.",
	"InsufficientLiquidity()": "Not enough liquidity in the order book to fill this trade.",
	"InsufficientOutput()": "The output amount is below the slippage minimum — try increasing slippage tolerance.",
	"InsufficientReserves()": "Insufficient reserves.",
	"InvalidAccount()": "Invalid account.",
	"InvalidAdmin()": "Invalid administrator.",
	"InvalidAmount()": "Invalid amount.",
	"InvalidBaseToken()": "This token is not a valid base token for the requested pair.",
	"InvalidBouncebackRecipient()": "Invalid bounceback recipient.",
	"InvalidCallScope()": "Invalid call scope.",
	"InvalidCallbackTarget()": "Invalid callback target.",
	"InvalidCiphertextLength(uint256,uint256)": "Invalid ciphertext length. Expected {1}, got {0}.",
	"InvalidClaimAddress()": "Invalid claim address.",
	"InvalidClosedLoopConfig()": "Invalid closed-loop configuration.",
	"InvalidConfig()": "Invalid configuration.",
	"InvalidConfigurableAccountOwner()": "Invalid owner.",
	"InvalidCurrency()": "Invalid currency.",
	"InvalidDepositTransition()": "Invalid deposit transition.",
	"InvalidEncryptionKeyIndex(uint256)": "Invalid encryption key index ({0}).",
	"InvalidEphemeralPubkey()": "Invalid ephemeral public key.",
	"InvalidExpiringNonceExpiry()": "Invalid expiring nonce expiry.",
	"InvalidFlipTick()": "The flip-order price tick is invalid.",
	"InvalidFormat()": "Invalid format.",
	"InvalidKeyAuthorizationWitness()": "Invalid key authorization witness.",
	"InvalidKeyId()": "Invalid key ID.",
	"InvalidLeader()": "Invalid leader.",
	"InvalidLogoURI()": "Invalid logo URI.",
	"InvalidMasterAddress()": "Invalid master address.",
	"InvalidMigrationIndex()": "Invalid migration index.",
	"InvalidMode()": "Invalid mode.",
	"InvalidNonceKey()": "Invalid nonce key.",
	"InvalidOwner()": "Invalid owner.",
	"InvalidOwnerOrder()": "Invalid owner order.",
	"InvalidPayee()": "Invalid payee.",
	"InvalidPayload()": "Invalid payload.",
	"InvalidPolicyType()": "Invalid policy type.",
	"InvalidProof()": "Invalid proof.",
	"InvalidProofOfPossession()": "Invalid proof of possession.",
	"InvalidPublicKey()": "Invalid public key.",
	"InvalidQuorumCertificate()": "Invalid quorum certificate.",
	"InvalidQuoteToken()": "Invalid quote token.",
	"InvalidReceipt()": "Invalid receipt.",
	"InvalidReceivePolicyType()": "Invalid receive policy type.",
	"InvalidRecipient()": "Invalid recipient.",
	"InvalidRecoveryAuthority()": "Invalid recovery authority.",
	"InvalidSequencerSet()": "Invalid sequencer set.",
	"InvalidSignature()": "Invalid signature.",
	"InvalidSignatureFormat()": "Invalid signature format.",
	"InvalidSignatureType()": "Invalid signature type.",
	"InvalidSpendingLimit()": "Invalid spending limit.",
	"InvalidSupplyCap()": "Invalid supply cap.",
	"InvalidSwapCalculation()": "Invalid swap calculation.",
	"InvalidTempoBlockNumber()": "Invalid Tempo block number.",
	"InvalidThreshold()": "Invalid threshold.",
	"InvalidTick()": "The price tick is invalid.",
	"InvalidToken()": "This token is not supported on the exchange.",
	"InvalidTokenEnablementTransition()": "Invalid token enablement transition.",
	"InvalidTransferPolicyId()": "Invalid transfer policy.",
	"InvalidValidatorAddress()": "Invalid validator address.",
	"InvalidWeight()": "Invalid weight.",
	"KeyAlreadyExists()": "Key already exists.",
	"KeyAlreadyRevoked()": "Key has already been revoked.",
	"KeyAuthorizationWitnessAlreadyBurned()": "Key authorization witness has already been burned.",
	"KeyExpired()": "Key has expired.",
	"KeyNotFound()": "Key not found.",
	"LeaderAlreadyUpdatedThisBlock()": "The leader has already been updated in this block.",
	"LegacyAuthorizeKeySelectorChanged(bytes4)": "Legacy authorize key selector changed to {0}.",
	"LogoURITooLong()": "Logo URI is too long.",
	"MasterIdCollision(address)": "Master ID collision with {0}.",
	"MaxInputExceeded()": "The required input exceeds the slippage maximum — try increasing slippage tolerance.",
	"MigrationNotComplete()": "Migration is not complete.",
	"MustDelegateCall()": "A delegate call is required.",
	"NoEncryptionKeyAtBlock(uint64)": "No encryption key exists at block {0}.",
	"NoEncryptionKeySet()": "No encryption key is set.",
	"NoOptedInSupply()": "No opted-in supply.",
	"NonceOverflow()": "Nonce overflow.",
	"NotAdmin()": "The caller is not the administrator.",
	"NotFactory()": "The caller is not the factory.",
	"NotHostPort(string,string,string)": "\"{1}\" is not a valid host:port for {0}.",
	"NotInitialized()": "Not initialized.",
	"NotIp(string,string)": "\"{0}\" is not a valid IP address.",
	"NotIpPort(string,string)": "\"{0}\" is not a valid IP:port.",
	"NotIpPort(string,string,string)": "\"{1}\" is not a valid IP:port for {0}.",
	"NotOwner()": "The caller is not an owner.",
	"NotPauseAuthority()": "The caller is not the pause authority.",
	"NotPayeeOrOperator()": "Not payee or operator.",
	"NotPayer()": "Not payer.",
	"NotPendingAdmin()": "The caller is not the pending administrator.",
	"NotSelf()": "The caller must be the contract itself.",
	"NotSequencer()": "The caller is not a sequencer.",
	"OnlyDirectCall()": "A direct call is required.",
	"OrderDoesNotExist()": "No order exists with the given ID.",
	"OrderNotStale()": "This order is not yet eligible for stale-cleanup.",
	"PairAlreadyExists()": "A trading pair for these tokens has already been created.",
	"PairDoesNotExist()": "No trading pair exists for these tokens.",
	"PermitExpired()": "Permit has expired.",
	"PolicyForbids()": "Forbidden by policy.",
	"PolicyNotFound()": "Policy not found.",
	"PolicyNotSimple()": "Policy is not a simple policy.",
	"PortalIsPaused()": "The portal is paused.",
	"PrimitiveRootRequired()": "The root key must sign the upgrade transaction.",
	"ProofOfWorkFailed()": "Proof of work failed.",
	"ProtectedAddress()": "Address is protected.",
	"ProtocolNonceNotSupported()": "Protocol nonce is not supported.",
	"PublicKeyAlreadyExists()": "Public key already exists.",
	"ReentrantWithdrawal()": "Reentrant withdrawals are not allowed.",
	"RootKeyRetired(address)": "The root key of {0} is retired.",
	"SequencerConfigurationUnchanged()": "The sequencer configuration is unchanged.",
	"SignatureTypeMismatch(uint8,uint8)": "Signature type mismatch. Expected {0}, got {1}.",
	"SpendingLimitExceeded()": "Spending limit exceeded.",
	"StaleLeadershipEpoch(uint64,uint64)": "Stale leadership epoch. Expected {0}, got {1}.",
	"SupplyCapExceeded()": "Supply cap exceeded.",
	"TickOutOfBounds(int16)": "Price tick {0} is outside the allowed range.",
	"TokenAlreadyEnabled()": "The token is already enabled.",
	"TokenAlreadyExists(address)": "Token {0} already exists.",
	"TokenEnablementBlockCapacityExceeded(uint64)": "The token enablement capacity per block exceeds the maximum ({0}).",
	"TokenEnablementCursorNotInitialized()": "The token enablement cursor is not initialized.",
	"TokenMetadataTooLong()": "Token metadata is too long.",
	"TokenNotEnabled()": "The token is not enabled.",
	"TokenTransferPolicyNotSet()": "The token transfer policy is not set.",
	"TooManyOwners()": "There are too many owners.",
	"TransferFailed()": "The transfer failed.",
	"Unauthorized()": "Unauthorized.",
	"UnauthorizedCaller()": "Unauthorized caller.",
	"UnauthorizedClaimer()": "Unauthorized claimer.",
	"UnauthorizedConfigurableAccountCaller()": "Unauthorized configurable account caller.",
	"Uninitialized()": "Uninitialized.",
	"UpgradeMustBeDirectCall()": "The upgrade must be a top-level call from the account, in a transaction without an authorization list.",
	"ValidatorAlreadyDeactivated()": "Validator is already deactivated.",
	"ValidatorAlreadyExists()": "Validator already exists.",
	"ValidatorNotFound()": "Validator not found.",
	"VirtualAddressNotAllowed()": "Virtual address is not allowed.",
	"VirtualAddressUnregistered()": "Virtual address is not registered.",
	"ZeroDeposit()": "Deposit cannot be zero.",
	"ZeroPublicKey()": "Public key cannot be zero."
}, en = {
	"CallNotAllowed()": ["The access key's scopes do not allow this target, selector, or recipient.", "Authorize an access key whose scopes include this call."],
	"ContractPaused()": ["The token is paused. An account with the unpause role can unpause it."],
	"ExpiringNonceReplay()": ["Resend the transaction with a new nonce."],
	"ExpiryInPast()": ["Set the expiry to a future time."],
	"InsufficientAllowance()": ["Approve the spender for at least this amount."],
	"InsufficientBalance(uint256,uint256,address)": ["Fund the account or lower the amount."],
	"InsufficientFeeTokenBalance()": ["Fund the account with the fee token, or pay fees with another token."],
	"KeyAlreadyExists()": ["Use a new access key, or revoke the existing one."],
	"KeyAlreadyRevoked()": ["Revoked access keys cannot be used or re-authorized. Authorize a new access key."],
	"KeyExpired()": ["Authorize a new access key."],
	"KeyNotFound()": ["Authorize the access key first, or authorize it in the same transaction with a key authorization."],
	"PolicyForbids()": ["The token transfer policy forbids this sender or recipient."],
	"SpendingLimitExceeded()": ["Raise the spending limit, or wait for a periodic limit to reset."],
	"UnauthorizedCaller()": ["Sign with the root key."],
	"AmountExceedsDeposit()": ["Top up the channel, or use a voucher for a smaller amount."],
	"AmountNotIncreasing()": ["Use a voucher with a higher cumulative amount than the amount already settled."],
	"BelowMinimumOrderSize(uint128)": ["Place a larger order."],
	"ChannelNotFound()": ["Check the channel details, or open the channel first."],
	"CloseNotReady()": ["Request a close, then wait for the grace period to end before withdrawing."],
	"InsufficientBalance()": ["Deposit more of the token, or lower the amount."],
	"InsufficientLiquidity()": ["Use a smaller amount."],
	"InsufficientOutput()": ["Lower the minimum output amount, or sell a smaller amount."],
	"InsufficientReserves()": ["Use a smaller amount."],
	"InvalidExpiringNonceExpiry()": ["Set the transaction expiry to a time in the near future."],
	"InvalidFlipTick()": ["Choose a flip tick on the correct side of the order tick."],
	"MaxInputExceeded()": ["Raise the maximum input amount, or buy a smaller amount."],
	"OrderDoesNotExist()": ["Check the order ID. Filled and cancelled orders no longer exist."],
	"OrderNotStale()": ["Only orders whose maker lost authorization can be cancelled as stale."],
	"PairDoesNotExist()": ["Create the trading pair first."],
	"PolicyNotFound()": ["Check the policy ID, or create the policy first."],
	"SignatureTypeMismatch(uint8,uint8)": ["Sign with the same key type the access key was authorized with."],
	"SupplyCapExceeded()": ["Mint a smaller amount, or raise the supply cap."],
	"TickOutOfBounds(int16)": ["Use a tick within the allowed range."],
	"Unauthorized()": ["The account lacks the permission this call requires."],
	"AccountAlreadyConfigurable()": ["The account is already configurable. Rotate its owners with `updateConfig` instead."],
	"AccountHasCode()": ["Only accounts without code or delegation can be upgraded in place."],
	"PrimitiveRootRequired()": ["Send the upgrade from the account's root key, not an access key or another account."],
	"RootKeyRetired(address)": ["The account was upgraded to a configurable account. Sign with its owners instead of the retired root key."],
	"UnauthorizedConfigurableAccountCaller()": ["Only the configurable account can update its own configuration."],
	"UpgradeMustBeDirectCall()": ["Call `upgradeAccount` directly from the account, signed by its root key, in a transaction without an authorization list."]
};
function tn(e, t) {
	return t ? e.replace(/\{(\d+)\}/g, (e, n) => {
		let r = t[Number(n)];
		return r === void 0 ? `{${n}}` : String(r);
	}) : e;
}
function nn(e) {
	let t = typeof e == "string" ? {
		data: e,
		message: "Unknown execution error."
	} : e, n = rn(t), r = Object.getOwnPropertyDescriptors(t);
	"stack" in t && (r.stack = {
		configurable: r.stack?.configurable ?? !0,
		enumerable: r.stack?.enumerable ?? !1,
		value: t.stack,
		writable: r.stack?.writable ?? !0
	});
	for (let [e, t] of Object.entries(Object.getOwnPropertyDescriptors(n))) r[e] = {
		...t,
		enumerable: r[e]?.enumerable ?? !0
	};
	return Object.create(Object.getPrototypeOf(t), r);
}
function $(e, t = /* @__PURE__ */ new Set()) {
	if (!e || typeof e != "object" || t.has(e)) return null;
	t.add(e);
	let n = e;
	if (typeof n.data == "string" && /^0x(?:[\da-f]{2})*$/i.test(n.data)) return n.data;
	for (let e of [
		n.data,
		n.cause,
		n.error
	]) {
		let n = $(e, t);
		if (n) return n;
	}
	if (typeof n.walk == "function") {
		let e = n.walk((e) => typeof e.data == "string");
		if (e) return $(e, t);
	}
	return null;
}
function rn(e) {
	let t = e.details ?? e.shortMessage ?? e.message, n = $(e);
	if (n) try {
		let e = d({
			abi: M,
			data: n
		}), r = Q[c(e.abiItem)];
		return {
			...e,
			data: n,
			message: r ? tn(r, e.args) : t.replace(/^execution reverted:\s*/i, "")
		};
	} catch {
		if (n.length === 10) {
			let e = M.find((e) => e.type === "error" && l(c(e)) === n.toLowerCase());
			if (e?.type === "error") return {
				abiItem: e,
				args: void 0,
				data: n,
				errorName: e.name,
				message: Q[c(e)]
			};
		}
	}
	let r = /\b(\w+)\(\1\)/.exec(t), i = r ? M.find((e) => e.name === r[1] && e.inputs.length === 0) : void 0;
	if (i) return {
		abiItem: i,
		args: void 0,
		data: l(c(i)),
		errorName: i.name,
		message: Q[c(i)]
	};
	let a = /:\s*(\w+)\(([^)]*)\)/.exec(t);
	if (a) {
		let e = Object.entries(Q).filter(([e]) => e.startsWith(`${a[1]}(`)), t = a[2] === "" ? Q[`${a[1]}()`] : e.length === 1 ? e[0]?.[1] : void 0;
		if (t) return {
			errorName: "unknown",
			message: t
		};
	}
	return {
		errorName: "unknown",
		message: t.replace(/^execution reverted:\s*/i, "")
	};
}
// node_modules/viem/_esm/tempo/internal/resolveError.js
var an = [[/Access key expired: expiry \d+ <= min allowed \d+/, "ExpiryInPast()"]];
async function on(e, t) {
	if (!(e instanceof te)) return e;
	let { client: n, parameters: r } = t, a = await sn(e, n, r) ?? e, o = a.details ?? "", s = nn(a);
	if (s.errorName === "unknown") {
		let t = an.find(([e]) => e.test(o))?.[1];
		if (!t) return e;
		s = nn(l(t));
	}
	if (s.errorName === "unknown") return e;
	let u = c(s.abiItem);
	if (!(u in Q)) return e;
	let d = [...t.hints?.[s.errorName] ?? [], ...en[u] ?? []], f = {
		cause: e,
		error: s,
		hints: d
	}, m = r.account ?? n.account, h = m ? i(m) : void 0, g = {
		base: f,
		call: ln(r),
		client: n,
		details: o,
		parameters: r,
		read: (e) => p(n, {
			allowFailure: !0,
			contracts: e,
			deployless: !0
		}).catch(() => []),
		signer: h && {
			address: h.address,
			accessKey: h.source === "accessKey" && "accessKeyAddress" in h ? h.accessKeyAddress : void 0
		},
		validation: !cn(a)
	};
	for (let e of [
		le,
		Se,
		Fe,
		st,
		Vt,
		Wt,
		$t,
		It
	]) {
		let t = await e[u]?.(g);
		if (t) return t;
	}
	return new P(f);
}
async function sn(t, n, r) {
	let i = t.walk((t) => t instanceof e), a = r.to ?? r.address, o = r.data ?? (r.abi && r.functionName ? s({
		abi: r.abi,
		args: r.args,
		functionName: r.functionName
	}) : void 0);
	if (i && a && o) return u(n, {
		account: r.account ?? n.account,
		blockNumber: i.receipt.blockNumber - 1n,
		data: o,
		to: a,
		value: r.value
	}).then(() => void 0, (e) => e instanceof te ? e : void 0);
}
function cn(e) {
	return !!e.walk((e) => {
		let { data: t, raw: n } = e, r = typeof t == "object" && t ? t.data : t ?? n;
		return typeof r == "string" && r.length >= 10;
	});
}
function ln(e) {
	let { abi: t, address: n, args: r = [], functionName: i } = e;
	if (!n || !i) return;
	let a = t?.find((e) => e.type === "function" && e.name === i), o = a?.type === "function" ? a.inputs : [];
	return {
		address: n,
		args: r,
		functionName: i,
		arg: (e) => r[o.findIndex((t) => t.name === e)]
	};
}
export { on as toExecutionError };
