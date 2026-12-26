import { o as e } from "./rolldown-runtime-Dio7Ijwn.js";
import { n as t, t as n } from "./jsx-runtime-DGf0nAQJ.js";
import { A as r, D as i, J as a, O as o, P as s, Z as c, b as l, h as u, k as d, p as f, v as p } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { C as m, _ as h, it as g, k as ee } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { t as _ } from "./circle-x-Il1h_Fh_.js";
import { t as v } from "./chevron-down-Gglq6u1n.js";
import { t as y } from "./circle-alert-DqwuGl1R.js";
import { t as b } from "./createLucideIcon-ywsPumye.js";
import { t as x } from "./check-BWuWohDq.js";
import { t as te } from "./file-check-CUNIvGE2.js";
import { t as ne } from "./mail-Bijuz8wl.js";
import { a as re, i as ie, n as ae, r as oe, t as se } from "./user-8XWXw3Cf.js";
import { t as ce } from "./wallet-X8ZsupGh.js";
import { c as le, s as S } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { t as ue } from "./LoadingSkeleton-BMsgO5PV-DKNg7-Nm.js";
import { a as de, c as fe, i as pe, l as me, o as he, r as ge, s as _e, t as ve, u as ye } from "./use-resolve-button-type-CmrHy17d.js";
import { A as be, C as xe, F as Se, G as C, M as w, T as Ce, b as we, f as Te, i as Ee, j as De, n as Oe, o as ke, r as Ae, t as je, w as Me } from "./keyboard-TolTWQEP.js";
import { g as Ne } from "./use-headless-crypto-deposit-uuX95P8P-BpGun96a.js";
import { C as T } from "./AbiItem-DqXzfrn1.js";
import { m as Pe } from "./internal-gBb-LG73.js";
import { t as Fe } from "./chevron-up-yM_QZv1J.js";
import { t as Ie } from "./index-CWARkn2w-nZT-QalK.js";
import { s as Le } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { i as E, n as Re, r as ze, t as Be } from "./Screen-BtnmuRv2-0ezmJTxB.js";
import { t as Ve } from "./PhoneCountryDropdown-ByTf_otu-323aMLpy.js";
import { t as He } from "./ErrorMessage-D8VaAP5m-H_S9qp2v.js";
import { t as Ue } from "./sanitize-amount-input-DE8xlD-I-BhvL7Lql.js";
// node_modules/@headlessui/react/dist/components/switch/switch.js
var D = /* @__PURE__ */ e(t(), 1), We = (0, D.createContext)(null);
We.displayName = "GroupContext";
var Ge = D.Fragment;
function Ke(e) {
	let [t, n] = (0, D.useState)(null), [r, i] = pe(), [a, o] = Oe(), s = (0, D.useMemo)(() => ({
		switch: t,
		setSwitch: n
	}), [t, n]), c = {}, l = e, u = xe();
	return D.createElement(o, {
		name: "Switch.Description",
		value: a
	}, D.createElement(i, {
		name: "Switch.Label",
		value: r,
		props: {
			htmlFor: s.switch?.id,
			onClick(e) {
				t && (Te(e.currentTarget) && e.preventDefault(), t.click(), t.focus({ preventScroll: !0 }));
			}
		}
	}, D.createElement(We.Provider, { value: s }, u({
		ourProps: c,
		theirProps: l,
		slot: {},
		defaultTag: Ge,
		name: "Switch.Group"
	}))));
}
var qe = "button";
function Je(e, t) {
	let n = (0, we.useId)(), r = _e(), i = be(), { id: a = r || `headlessui-switch-${n}`, disabled: o = i || !1, checked: s, defaultChecked: c, onChange: l, name: u, value: d, form: f, autoFocus: p = !1, ...m } = e, h = (0, D.useContext)(We), [g, ee] = (0, D.useState)(null), _ = (0, D.useRef)(null), v = ke(_, t, h === null ? null : h.setSwitch, ee), y = ie(c), [b, x] = re(s, l, y ?? !1), te = Se(), [ne, se] = (0, D.useState)(!1), ce = w(() => {
		se(!0), x?.(!b), te.nextFrame(() => {
			se(!1);
		});
	}), le = w((e) => {
		if (he(e.currentTarget)) return e.preventDefault();
		e.preventDefault(), ce();
	}), S = w((e) => {
		e.key === je.Space ? (e.preventDefault(), ce()) : e.key === je.Enter && oe(e.currentTarget);
	}), ue = w((e) => e.preventDefault()), de = ge(), pe = Ee(), { isFocusVisible: C, focusProps: Ce } = ye({ autoFocus: p }), { isHovered: Te, hoverProps: Oe } = me({ isDisabled: o }), { pressed: Ae, pressProps: Ne } = fe({ disabled: o }), T = De({
		checked: b,
		disabled: o,
		hover: Te,
		focus: C,
		active: Ae,
		autofocus: p,
		changing: ne
	}), Pe = Me({
		id: a,
		ref: v,
		role: "switch",
		type: ve(e, g),
		tabIndex: e.tabIndex === -1 ? 0 : e.tabIndex ?? 0,
		"aria-checked": b,
		"aria-labelledby": de,
		"aria-describedby": pe,
		disabled: o || void 0,
		autoFocus: p,
		onClick: le,
		onKeyUp: S,
		onKeyPress: ue
	}, Ce, Oe, Ne), Fe = (0, D.useCallback)(() => {
		if (y !== void 0) return x?.(y);
	}, [x, y]), Ie = xe();
	return D.createElement(D.Fragment, null, u != null && D.createElement(ae, {
		disabled: o,
		data: { [u]: d || "on" },
		overrides: {
			type: "checkbox",
			checked: b
		},
		form: f,
		onReset: Fe
	}), Ie({
		ourProps: Pe,
		theirProps: m,
		slot: T,
		defaultTag: qe,
		name: "Switch"
	}));
}
var Ye = Ce(Je), Xe = Object.assign(Ye, {
	Group: Ke,
	Label: de,
	Description: Ae
}), Ze = b("arrow-down", [["path", {
	d: "M12 5v14",
	key: "s699le"
}], ["path", {
	d: "m19 12-7 7-7-7",
	key: "1idqje"
}]]), Qe = b("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), $e = b("dollar-sign", [["line", {
	x1: "12",
	x2: "12",
	y1: "2",
	y2: "22",
	key: "7eqyqh"
}], ["path", {
	d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
	key: "1b0p4s"
}]]), et = b("files", [
	["path", {
		d: "M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8",
		key: "14sh0y"
	}],
	["path", {
		d: "M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z",
		key: "1970lx"
	}],
	["path", {
		d: "M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1",
		key: "l4dndm"
	}]
]), tt = b("house", [["path", {
	d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
	key: "5wwlr5"
}], ["path", {
	d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
	key: "r6nss1"
}]]), nt = b("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), rt = b("percent", [
	["line", {
		x1: "19",
		x2: "5",
		y1: "5",
		y2: "19",
		key: "1x9vlm"
	}],
	["circle", {
		cx: "6.5",
		cy: "6.5",
		r: "2.5",
		key: "4mh3h7"
	}],
	["circle", {
		cx: "17.5",
		cy: "17.5",
		r: "2.5",
		key: "1mdrzq"
	}]
]), it = b("square-user", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["circle", {
		cx: "12",
		cy: "10",
		r: "3",
		key: "ilqhr7"
	}],
	["path", {
		d: "M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2",
		key: "1m6ac2"
	}]
]), O = n(), at = S.div`
  animation: ${ue} 2s linear infinite;
  border-radius: var(--privy-border-radius-sm);
  color: transparent;
`, ot = ({ checked: e, ...t }) => /*#__PURE__*/ (0, O.jsx)(dt, {
	checked: e,
	$checked: e,
	...t,
	children: /*#__PURE__*/ (0, O.jsx)(ft, { $checked: e })
}), st = "2.75rem", ct = "1.125rem", lt = "0.1875rem", ut = `calc(${st} - ${ct} - (2 * ${lt}))`, dt = S(Xe)`
  appearance: none;
  flex-shrink: 0;
  box-sizing: border-box;
  position: relative;
  width: ${st};
  height: ${"1.5rem"};
  padding: 0;
  border: none;
  border-radius: var(--privy-border-radius-full);
  cursor: pointer;

  /* Doubled specificity to outrank cssNormalize's scoped button reset */
  && {
    background: ${({ $checked: e }) => e ? "var(--privy-color-accent)" : "var(--privy-color-icon-default-disabled)"};
  }
  transition: background 160ms ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 0.125rem solid var(--privy-color-accent);
    outline-offset: 0.125rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`, ft = S.span`
  position: absolute;
  top: ${lt};
  left: ${lt};
  width: ${ct};
  height: ${ct};
  border-radius: var(--privy-border-radius-full);
  /* stylelint-disable-next-line declaration-property-value-disallowed-list -- the knob is white in
     both color schemes so it reads against the accent track */
  background: #fff;
  transform: ${({ $checked: e }) => e ? `translateX(${ut})` : "translateX(0)"};
  transition: transform 160ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`, k = g((() => null)), A = (e, t) => {
	let n = k.getState();
	n === null || n.controller.signal.aborted || t != null && n.flowId !== t || k.setState(e);
}, j = () => {
	let e = k.getState();
	if (e === null) throw Error("No tMMF flow is open");
	return e;
}, pt = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric"
}), mt = (e) => pt.format(e), ht = new Intl.NumberFormat("en-US", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}), M = (e) => ht.format(Number(e)), N = (e) => {
	let t = Math.round(100 * Number(e));
	return `${t < 0 ? "-" : ""}${l(t)}`;
};
new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	notation: "compact",
	minimumFractionDigits: 0,
	maximumFractionDigits: 2
});
var gt = (e) => {
	let t = /^(.*?)([.,]\d{2}\D*)$/.exec(e);
	return t ? [t[1] ?? e, t[2] ?? ""] : [e, ""];
}, _t = new Intl.DateTimeFormat("en-US", {
	month: "2-digit",
	day: "2-digit",
	year: "numeric",
	timeZone: "UTC"
}), vt = (e) => {
	let t = xt(e);
	return t ? _t.format(t) : e;
}, yt = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	timeZone: "UTC"
}), bt = (e) => {
	let t = xt(e);
	return t ? yt.format(t) : e;
};
new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC"
});
var xt = (e) => {
	let t = /^(\d{4})-(\d{2})-(\d{2})(T.*)?$/.exec(e);
	if (!t) return null;
	let [, n, r, i] = t, a = new Date(Date.UTC(Number(n), Number(r) - 1, Number(i)));
	return a.getUTCDate() === Number(i) && a.getUTCMonth() === Number(r) - 1 ? a : null;
}, St = new Intl.NumberFormat("en-US", {
	style: "percent",
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}), Ct = (e) => {
	let t = Number(e);
	return e.trim() !== "" && Number.isFinite(t) ? St.format(t) : e;
}, wt = (e) => e ? Ct(e.value) : null, Tt = ({ side: e, fundDetails: t }) => {
	if (e === "sell") return null;
	let n = t?.minimum_order_usd;
	return n && P.test(n) ? n : null;
}, Et = ({ amount: e, available: t, asset: n, minimum: r }) => Rt(e) ? r !== null && F(e) < F(r) ? `The minimum is ${r} ${n}.` : t.status === "ready" && F(e) > F(t.value) ? `You only have ${Dt(t.value)} ${n} available.` : void 0 : void 0, Dt = (e) => M(T(F(e) / 10n ** BigInt(16), 2)), Ot = ({ amount: e, available: t, minimum: n }) => Rt(e) && (n === null || F(e) >= F(n)) && t.status === "ready" && F(e) <= F(t.value), kt = ({ side: e, orderType: t, amount: n, navUsd: r, terms: i }) => {
	if (!It(n)) return "0";
	let a = jt({
		orderType: t,
		navUsd: r,
		terms: i
	});
	if (a === null) return null;
	let o = F(n.replace(/\.$/, "")), s = 10n ** BigInt(18), c = i && P.test(i.fee_bps) ? F(i.fee_bps) : 0n, l = (e) => e - Mt(e, c);
	return e === "sell" ? T(l(o * a / s), 18) : a === 0n ? null : T(l(o) * s / a, 18);
}, At = ({ side: e, orderType: t, amount: n, navUsd: r, terms: i }) => {
	if (!It(n)) return "0";
	if (!i || !P.test(i.fee_bps)) return null;
	let a = F(i.fee_bps), o = F(n.replace(/\.$/, ""));
	if (e === "buy") return T(Mt(o, a), 18);
	let s = jt({
		orderType: t,
		navUsd: r,
		terms: i
	});
	return s === null ? null : T(Mt(o * s / 10n ** BigInt(18), a), 18);
}, jt = ({ orderType: e, navUsd: t, terms: n }) => {
	let r = n?.rate ?? null, i = e === "secondary" ? r ?? t : t ?? r;
	return i !== null && P.test(i) ? F(i) : null;
}, Mt = (e, t) => e * t / (Pt * 10n ** BigInt(18)), Nt = ({ tradeTerms: e, side: t, orderType: n }) => e?.[n][t === "buy" ? "deposit" : "withdraw"] ?? null, Pt = 10000n, Ft = ({ type: e, amount: t, navUsd: n, fee: r }) => {
	if (![
		t,
		n,
		r
	].every(((e) => P.test(e)))) return null;
	let i = F(n);
	if (i === 0n) return null;
	let a = 10n ** BigInt(18), o = e === "tmmf_deposit" ? (F(t) - F(r)) * a / i : F(t) * i / a - F(r);
	return T(o > 0n ? o : 0n, 18);
}, It = (e) => Rt(e.replace(/\.$/, "")), Lt = (e, t) => {
	let n = F(e) - F(t);
	return T(n > 0n ? n : 0n, 18);
}, P = /^\d+(\.\d+)?$/, Rt = (e) => /^\d+(\.\d+)?$/.test(e) && F(e) > 0n, F = (e) => Pe(e, 18), I = (e, { navUsd: t = null } = {}) => {
	let n = e.nav_usd ?? t, r = o(e);
	return {
		sent: e.steps?.find(((e) => e.type !== "wisdomtree_settlement"))?.status === "confirmed" || r?.status === "pending" || r?.status === "confirmed",
		settled: r?.status === "confirmed",
		delivered: e.status === "succeeded",
		received: e.received?.amount ?? null,
		expectedDelivery: n ? Ft({
			type: e.type,
			amount: e.requested.amount,
			navUsd: n,
			fee: e.fee?.amount ?? "0"
		}) : null
	};
}, zt = class extends Error {
	constructor(e) {
		super("TMMF_ORDER_FAILED"), this.name = "TmmfOrderFailedError", this.order = e;
	}
}, Bt = (e) => ({
	step: "trade-amount",
	side: e,
	orderType: "primary",
	amount: ""
}), L = (e) => {
	A({ state: Bt(e) }), Ht(e);
}, Vt = (e) => {
	let { state: t } = j();
	t.step === "trade-amount" && A({ state: {
		...t,
		orderType: e
	} });
}, Ht = async (e) => {
	let { api: t, controller: n, flowId: r } = j();
	A({ trade: { available: { status: "loading" } } }, r);
	let i = () => {
		let t = k.getState();
		return t?.flowId === r && Zt(t.state) && t.state.side === e;
	};
	try {
		let a = await t.getAvailable(e, n.signal);
		i() && A({ trade: { available: {
			status: "ready",
			value: a
		} } }, r);
	} catch (e) {
		i() && A({ trade: { available: {
			status: "error",
			error: R(e)
		} } }, r);
	}
}, Ut = () => {
	let { state: e } = j();
	e.step === "trade-amount" && Ht(e.side);
}, Wt = (e) => {
	let { state: t } = j();
	t.step === "trade-amount" && A({ state: {
		...t,
		amount: e
	} });
}, Gt = () => {
	let { state: e, trade: t, fundDetails: n } = j();
	if (e.step !== "trade-amount") return;
	let r = Tt({
		side: e.side,
		fundDetails: n
	});
	Ot({
		amount: e.amount,
		available: t.available,
		minimum: r
	}) && A({ state: {
		...e,
		step: "trade-confirm"
	} });
}, Kt = async () => {
	let e, { state: t, api: n, flowId: r } = j();
	if (t.step !== "trade-confirm") return;
	let i = {
		side: t.side,
		orderType: t.orderType,
		amount: t.amount
	};
	A({ state: {
		...i,
		step: "trade-submitting"
	} }, r);
	try {
		e = await n.placeOrder(i);
	} catch (e) {
		$t(r) && A({ state: {
			...i,
			step: "trade-error",
			error: R(e)
		} }, r);
		return;
	}
	$t(r) && (A({
		placedOrders: {
			...j().placedOrders,
			[i.side]: e
		},
		state: {
			...i,
			step: "trade-pending",
			order: e
		}
	}, r), await qt(e, i.orderType));
}, qt = async (e, t) => {
	let { api: n, controller: r, flowId: i } = j();
	await s({
		operation: () => n.getOrder(e.id, r.signal),
		until: (e) => (Qt(e, i), e.status !== "pending" || t === "primary" && I(e).sent),
		interval: 5e3,
		attempts: 720,
		signal: r.signal
	});
}, Jt = () => {
	let { state: e } = j();
	e.step === "trade-error" && (A({ state: {
		step: "trade-amount",
		side: e.side,
		orderType: e.orderType,
		amount: e.amount
	} }), Ht(e.side));
}, Yt = () => {
	let { state: e } = j();
	if (!Zt(e)) return;
	let t = Xt(e);
	t && A({ state: t });
}, Xt = (e) => e.step === "trade-confirm" ? {
	...e,
	step: "trade-amount"
} : null, Zt = (e) => e.step.startsWith("trade-"), Qt = (e, t) => {
	let n = k.getState();
	if (!n || n.flowId !== t) return;
	let r = en(e);
	n.placedOrders[r]?.id === e.id && A({ placedOrders: {
		...n.placedOrders,
		[r]: e
	} }, t);
	let { state: i } = n;
	if (i.step !== "trade-pending" || i.order.id !== e.id) return;
	let a = {
		side: i.side,
		orderType: i.orderType,
		amount: i.amount
	};
	switch (e.status) {
		case "pending":
			A({ state: {
				...a,
				step: "trade-pending",
				order: e
			} }, t);
			return;
		case "succeeded":
			A({ state: {
				...a,
				step: "trade-success",
				order: e
			} }, t);
			return;
		case "rejected":
		case "failed":
			A({ state: {
				...a,
				step: "trade-error",
				error: new zt(e)
			} }, t);
			return;
		default:
			e.status;
			return;
	}
}, $t = (e) => {
	let t = k.getState();
	return t?.flowId === e && !t.controller.signal.aborted && t.state.step === "trade-submitting";
}, en = (e) => e.type === "tmmf_deposit" ? "buy" : "sell", R = (e) => e instanceof Error ? e : Error("tMMF request failed"), tn = () => {
	A({ state: { step: "balance" } }), nn();
}, nn = async () => {
	let { api: e, controller: t, flowId: n } = j();
	A({ balance: { status: "loading" } }, n);
	try {
		A({ balance: {
			status: "ready",
			value: await e.getPosition(t.signal)
		} }, n);
	} catch (e) {
		A({ balance: {
			status: "error",
			error: R(e)
		} }, n);
	}
}, rn = () => {
	A({ state: { step: "balance-dividends" } });
}, an = () => {
	A({ state: { step: "balance" } });
}, on = async (e) => {
	A({ state: {
		step: "order-status",
		order: e
	} }, j().flowId), await sn(e);
}, sn = async (e, { fresh: t = !1 } = {}) => {
	let { api: n, controller: r, flowId: i } = j();
	await s({
		operation: () => n.getOrder(e.id, r.signal),
		until: (t) => {
			let n = k.getState();
			return n?.flowId !== i || n.state.step !== "order-status" || n.state.order.id !== e.id || (A({ state: {
				step: "order-status",
				order: t
			} }, i), t.status !== "pending");
		},
		delay: t ? 5e3 : void 0,
		interval: 5e3,
		attempts: 720,
		signal: r.signal
	});
}, cn = {
	"data.first_name": {
		label: "first name",
		field: "firstName"
	},
	"data.last_name": {
		label: "last name",
		field: "lastName"
	},
	"data.email": {
		label: "email",
		field: "email"
	},
	"data.phone": {
		label: "phone number",
		field: "phoneNumber"
	},
	"data.date_of_birth": {
		label: "date of birth",
		field: "dateOfBirth"
	},
	"data.identifying_information": {
		label: "SSN",
		field: "idNumber"
	},
	"data.residential_address.street_line_1": {
		label: "street address",
		field: "streetLine1"
	},
	"data.residential_address.street_line_2": {
		label: "street address line 2",
		field: "streetLine2"
	},
	"data.residential_address.city": {
		label: "city",
		field: "city"
	},
	"data.residential_address.subdivision": {
		label: "state",
		field: "subdivision"
	},
	"data.residential_address.postal_code": {
		label: "postal code",
		field: "postalCode"
	},
	"data.residential_address.country": {
		label: "country",
		field: null
	},
	"data.source_of_funds": {
		label: "source of funds",
		field: "sourceOfFunds"
	}
}, ln = (e) => {
	let t = pn(e);
	if (!t) return null;
	let n = t.map(((e) => cn[e]));
	return n.every(((e) => e !== void 0)) ? n : null;
}, un = (e) => ln(e)?.map((({ label: e }) => e)) ?? null, dn = (e) => {
	let t = e.length === 1 ? "it" : "them";
	return `WisdomTree could not verify your ${mn(e)}. Check ${t} and try again.`;
}, fn = ({ label: e }) => `WisdomTree could not verify your ${e}.`, pn = (e) => {
	let t = e.data, n = typeof t == "object" && t ? t.rejected_fields : void 0;
	return Array.isArray(n) && n.length > 0 && n.every(((e) => typeof e == "string")) ? n : null;
}, mn = (e) => e.length <= 2 ? e.join(" and ") : `${e.slice(0, -1).join(", ")}, and ${e.at(-1)}`, hn = [
	{
		value: "Savings",
		label: "Savings"
	},
	{
		value: "Employment or business income",
		label: "Employment or business income"
	},
	{
		value: "Inheritance",
		label: "Inheritance"
	},
	{
		value: "Investment",
		label: "Investment"
	}
], gn = ({ email: e, phone: t } = {}) => ({
	firstName: "",
	lastName: "",
	dateOfBirth: "",
	email: e ?? "",
	...t ? vn(t) : {
		phoneCountry: "US",
		phoneNumber: ""
	},
	streetLine1: "",
	streetLine2: "",
	city: "",
	subdivision: "",
	postalCode: "",
	idNumber: "",
	sourceOfFunds: null
}), z = (e) => {
	switch (e) {
		case "about-you": return [
			"firstName",
			"lastName",
			"dateOfBirth"
		];
		case "contact": return ["email", "phoneNumber"];
		case "address": return [
			"streetLine1",
			"streetLine2",
			"city",
			"subdivision",
			"postalCode"
		];
		case "identification": return ["idNumber"];
		default: return [];
	}
}, _n = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i, vn = (e) => {
	let { countryCode: t, phone: n } = i(e);
	return {
		phoneCountry: t,
		phoneNumber: r(t).input(n.replace(/\D/g, ""))
	};
}, yn = (e, t) => {
	let n = e.trim();
	return d(n.startsWith("+") ? n : f(n, t));
}, bn = (e) => {
	let t = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(e);
	if (!t) return null;
	let [n, r, i] = [
		Number(t[1]),
		Number(t[2]),
		Number(t[3])
	], a = new Date(i, n - 1, r);
	return a.getFullYear() === i && a.getMonth() === n - 1 && a.getDate() === r && i >= 1900 ? a : null;
}, xn = (e) => {
	let t = e.replace(/\D/g, "").slice(0, 8);
	return [
		t.slice(0, 2),
		t.slice(2, 4),
		t.slice(4, 8)
	].filter(Boolean).join("/");
}, Sn = (e, t, n) => new Date(e.getFullYear() + t, e.getMonth(), e.getDate()) <= n, Cn = (e) => [
	String(e.getFullYear()),
	String(e.getMonth() + 1).padStart(2, "0"),
	String(e.getDate()).padStart(2, "0")
].join("-"), B = [
	"about-you",
	"contact",
	"address",
	"identification"
], wn = () => {
	let { state: e } = j();
	e.step === "sign-up-intro" && On({ step: "sign-up-requirements" });
}, V = () => {
	let { state: e, kycDraft: t } = j();
	if (!Dn(e)) return;
	let n = En(Tn(e, t));
	n && On(n);
}, Tn = (e, t) => e.step !== "sign-up-form" || t ? e : { step: "sign-up-requirements" }, En = (e) => {
	switch (e.step) {
		case "sign-up-requirements": return { step: "sign-up-intro" };
		case "sign-up-form": {
			let t = B[B.indexOf(e.page) - 1];
			return t ? {
				...e,
				page: t,
				errors: {}
			} : { step: "sign-up-requirements" };
		}
		case "sign-up-source-of-funds": return {
			step: "sign-up-form",
			page: B[B.length - 1],
			errors: {}
		};
		default: return null;
	}
}, Dn = (e) => e.step.startsWith("sign-up-"), On = (e) => A({ state: e }), kn = (e = {}) => {
	let { state: t, kycDraft: n } = j();
	Dn(t) && Tn(t, n).step === "sign-up-requirements" && A({
		kycDraft: n ?? gn(e),
		state: {
			step: "sign-up-form",
			page: "about-you",
			errors: {}
		}
	});
}, An = (e) => {
	let { state: t, kycDraft: n } = j();
	if (!n) return;
	let r = t.step === "sign-up-form" ? Object.fromEntries(Object.entries(t.errors).filter((([t]) => !(t in e)))) : null;
	A({
		kycDraft: {
			...n,
			...e
		},
		...t.step === "sign-up-form" && r ? { state: {
			...t,
			errors: r
		} } : {}
	});
}, jn = (e = /* @__PURE__ */ new Date()) => {
	let { state: t, kycDraft: n } = j();
	if (t.step !== "sign-up-form" || !n) return;
	let r = (({ page: e, draft: t, now: n }) => {
		let r = {}, i = (e, n) => {
			String(t[e]).trim() === "" && (r[e] = n);
		};
		for (let o of z(e)) switch (o) {
			case "firstName":
				i(o, "Enter your first name.");
				break;
			case "lastName":
				i(o, "Enter your last name.");
				break;
			case "dateOfBirth": {
				let e = bn(t.dateOfBirth);
				e ? Sn(e, 18, n) || (r[o] = "You must be 18 or older.") : r[o] = "Enter your date of birth as MM/DD/YYYY.";
				break;
			}
			case "email":
				_n.test(t.email.trim()) || (r[o] = "Enter a valid email address.");
				break;
			case "phoneNumber":
				a(t.phoneNumber, t.phoneCountry) || (r[o] = "Enter a valid phone number.");
				break;
			case "streetLine1":
				t.streetLine1.trim().length < 4 && (r[o] = "Enter your street address.");
				break;
			case "city":
				i(o, "Enter your city.");
				break;
			case "subdivision":
				i(o, "Choose your state or territory.");
				break;
			case "postalCode":
				i(o, "Enter your postal code.");
				break;
			case "idNumber": t.idNumber.length !== 9 && (r[o] = "Enter all 9 digits.");
		}
		return r;
	})({
		page: t.page,
		draft: n,
		now: e
	});
	if (Object.keys(r).length > 0) return void A({ state: {
		...t,
		errors: r
	} });
	let i = B[B.indexOf(t.page) + 1];
	A({ state: i ? {
		...t,
		page: i,
		errors: {}
	} : {
		step: "sign-up-source-of-funds",
		error: null
	} });
}, Mn = (e) => {
	let { state: t } = j();
	t.step === "sign-up-source-of-funds" && (An({ sourceOfFunds: e }), A({ state: {
		...t,
		error: null
	} }));
}, Nn = () => {
	let { state: e, kycDraft: t } = j();
	return e.step === "sign-up-source-of-funds" && t ? t.sourceOfFunds ? ((e) => {
		let t = bn(e.dateOfBirth);
		if (!t || !e.sourceOfFunds) throw Error("The KYC draft is incomplete");
		let n = e.streetLine2.trim();
		return {
			first_name: e.firstName.trim(),
			last_name: e.lastName.trim(),
			email: e.email.trim(),
			phone: yn(e.phoneNumber, e.phoneCountry),
			date_of_birth: Cn(t),
			residential_address: {
				street_line_1: e.streetLine1.trim(),
				...n ? { street_line_2: n } : {},
				city: e.city.trim(),
				subdivision: e.subdivision,
				postal_code: e.postalCode.trim(),
				country: "USA"
			},
			identifying_information: [{
				type: "ssn",
				issuing_country: "USA",
				number: e.idNumber
			}],
			source_of_funds: e.sourceOfFunds
		};
	})(t) : (A({ state: {
		...e,
		error: "Choose where your money comes from."
	} }), null) : null;
}, Pn = async () => {
	let e, { kyc: t, flowId: n, target: r } = j();
	if (!t) return;
	A({ state: { step: "sign-up-loading" } }, n);
	try {
		e = Hn(await t.getStatus({ environment: Gn(r) }));
	} catch (e) {
		Kn(n, "sign-up-loading", H(e));
		return;
	}
	if (!U(n, "sign-up-loading")) return;
	let i = Un(e);
	A(i ? {
		state: i,
		signUpStatus: Wn(e)
	} : { state: H(Error(`Unknown KYC status: ${String(e.status)}`)) }, n);
}, Fn = (e = /* @__PURE__ */ new Date()) => {
	let t = Nn();
	t && zn(t, e);
}, In = () => {
	let { state: e } = j();
	e.step === "sign-up-error" && e.retry === "submit" && A({ state: Ln(e.error) });
}, Ln = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of ln(e) ?? []) n.field && t.set(n.field, fn(n));
	let n = B.find(((e) => z(e).some(((e) => t.has(e)))));
	if (n) {
		let e = z(n);
		return {
			step: "sign-up-form",
			page: n,
			errors: Object.fromEntries([...t].filter((([t]) => e.includes(t))))
		};
	}
	let r = t.get("sourceOfFunds");
	return r ? {
		step: "sign-up-source-of-funds",
		error: r
	} : {
		step: "sign-up-form",
		page: B[0],
		errors: {}
	};
}, Rn = () => {
	let { state: e } = j();
	if (e.step === "sign-up-error") {
		if (e.retry === "status") return void Pn();
		zn(e.data);
	}
}, zn = async (e, t = /* @__PURE__ */ new Date()) => {
	let n, r, { kyc: i, flowId: a, target: o, controller: s } = j();
	if (!i) return;
	A({ state: { step: "sign-up-submitting" } }, a);
	try {
		n = await Ne(i.submit({
			termsAcceptedAt: t,
			data: e,
			environment: Gn(o)
		}), 9e4, s.signal);
	} catch (t) {
		Kn(a, "sign-up-submitting", {
			step: "sign-up-error",
			error: R(t),
			retry: "submit",
			data: e
		});
		return;
	}
	if (!U(a, "sign-up-submitting")) return;
	let c = {
		...j().signUpProgress,
		documentsSubmittedAt: t
	};
	try {
		r = Hn(n);
	} catch (e) {
		A({
			signUpProgress: c,
			signUpStatus: "in_review",
			state: H(e)
		}, a);
		return;
	}
	let l = r.status === "not_started" ? {
		...r,
		status: "pending"
	} : r, u = Un(l);
	A({
		signUpProgress: c,
		signUpStatus: Wn(l) ?? "in_review",
		state: u ?? H(Error(`Unknown KYC status: ${String(l.status)}`))
	}, a);
}, Bn = async (e) => {
	let { kyc: t, flowId: n, target: r } = j();
	if (t) for (let i = 0; i < 180; i++) {
		let i;
		if (await qn(e), e.aborted || !U(n, "sign-up-in-review")) return;
		try {
			i = Hn(await t.getStatus({ environment: Gn(r) }));
		} catch (e) {
			console.error("[tMMF] Unable to read the KYC status", e);
			continue;
		}
		if (e.aborted || !U(n, "sign-up-in-review")) return;
		if (i.status === "pending" || i.status === "not_started") continue;
		let a = Un(i);
		if (a) return void A({
			state: a,
			signUpStatus: Wn(i)
		}, n);
	}
}, Vn = () => {
	let { onContactSupport: e, close: t } = j();
	e && (t(), e());
}, Hn = (e) => {
	if ("kyc_statuses" in e) {
		let t = e.kyc_statuses.find(((e) => e.provider === "wisdomtree"));
		if (!t) throw Error("The KYC status response lists no WisdomTree status");
		return t;
	}
	if (e.provider !== void 0 && e.provider !== "wisdomtree") throw Error(`The KYC status is ${e.provider}'s, not WisdomTree's`);
	return e;
}, Un = ({ status: e, kyc: t }) => {
	switch (e) {
		case "not_started": return { step: "sign-up-intro" };
		case "pending": return { step: "sign-up-in-review" };
		case "action_required": return { step: "sign-up-action-required" };
		case "approved": return { step: "sign-up-approved" };
		case "rejected":
		case "suspended": return {
			step: "sign-up-not-approved",
			reasons: t?.rejection_reasons ?? []
		};
		default: return null;
	}
}, Wn = ({ status: e }) => {
	switch (e) {
		case "not_started":
		default: return null;
		case "pending": return "in_review";
		case "action_required": return "action_required";
		case "approved": return "approved";
		case "rejected":
		case "suspended": return "rejected";
	}
}, Gn = ({ environment: e }) => e ?? "production", H = (e) => ({
	step: "sign-up-error",
	error: R(e),
	retry: "status"
}), U = (e, t) => {
	let n = k.getState();
	return n?.flowId === e && !n.controller.signal.aborted && n.state.step === t;
}, Kn = (e, t, n) => {
	U(e, t) && A({ state: n }, e);
}, qn = (e) => new Promise(((t) => {
	if (e.aborted) return t();
	let n = () => {
		clearTimeout(r), t();
	}, r = setTimeout((() => {
		e.removeEventListener("abort", n), t();
	}), 1e4);
	e.addEventListener("abort", n, { once: !0 });
})), Jn = "USDC", W = "3:30 p.m.", Yn = `${W} ET`, Xn = `Orders placed after ${W} ET fill the next business day.`, Zn = `Waiting for ${W} ET`, Qn = (e) => {
	if (e?.order_type === "secondary") {
		if (e.status === "pending") return "in about a minute";
		let t = tr(new Date(e.created_at));
		return t ? bt(t) : "—";
	}
	let t = e?.expected_settlement_date ?? (e?.status === "pending" && e.order_type === "primary" ? er(new Date(e.created_at)) : null);
	return t ? `${bt(t)} at ${W} ET` : "—";
}, $n = (e) => {
	if (!e) return null;
	let t = e.order_type === "secondary" ? tr(new Date(e.created_at)) : e.expected_settlement_date ?? (e.status === "pending" ? er(new Date(e.created_at)) : null);
	return t ? bt(t) : null;
}, er = (e) => {
	let t = nr(e);
	if (!t) return null;
	let n = Date.UTC(Number(t.year), Number(t.month) - 1, Number(t.day)), r = () => [0, 6].includes(new Date(n).getUTCDay()), i = 60 * Number(t.hour) + Number(t.minute);
	if (r() || i >= rr) do
		n += ir;
	while (r());
	return new Date(n).toISOString().slice(0, 10);
}, tr = (e) => {
	let t = nr(e);
	return t ? `${t.year}-${t.month}-${t.day}` : null;
}, nr = (e) => Number.isNaN(e.getTime()) ? null : Object.fromEntries(ar.formatToParts(e).map((({ type: e, value: t }) => [e, t]))), rr = 930, ir = 864e5, ar = new Intl.DateTimeFormat("en-US", {
	timeZone: "America/New_York",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	hourCycle: "h23"
}), or = 1e4, sr = (e) => {
	let t = (e) => e?.trim() && Number.isFinite(Number(e)) && Number(e) >= 0 ? Ct(e) : "—";
	return `${t(e?.gross_expense_ratio)} gross / ${t(e?.expense_ratio)} net`;
}, cr = {
	title: "7-day yield",
	body: "The current yield reflects the current earnings of the Fund, while the total return reflects a specific past holding period. The 7-Day Yield is the average income return over the previous seven days, assuming the rate stays the same for one year. It is the Fund’s total income net of expenses, divided by the total number of outstanding shares."
}, lr = (e, t) => ({
	title: "NAV per share",
	body: `${e} seeks to maintain a stable $1.00 net asset value per share, as of ${t ? vt(t) : "—"}. You could lose money by investing in the fund.`
}), ur = ({ side: e, orderType: t, fund: n, fundDetails: r = null, order: i = null }) => {
	let a = (({ fundDetails: e, side: t }) => {
		let n = e?.trade_terms?.secondary[t === "buy" ? "deposit" : "withdraw"], r = Number(n?.fee_bps);
		return n?.fee_bps.trim() && Number.isFinite(r) && r >= 0 ? {
			rate: Ct(String(r / or)),
			isFree: r === 0
		} : {
			rate: "—%",
			isFree: !1
		};
	})({
		fundDetails: r,
		side: e
	}), o = {
		fund: n,
		isPrimary: t === "primary",
		fillTime: Qn(i),
		fillDay: $n(i),
		expenseRatios: sr(r),
		feeRate: a.rate,
		isInstantFree: a.isFree
	};
	switch (e) {
		case "buy": return pr(o);
		case "sell": return br(o);
		default: throw Error(`Unknown tMMF trade side: ${String(e)}`);
	}
}, dr = (e) => e ? ` on ${e}` : "", fr = ({ feeRate: e, isInstantFree: t }) => t ? "No fee" : `${e} fee`, pr = (e) => ({
	icon: $e,
	sendAsset: Jn,
	receiveAsset: e.fund,
	collapsibleDisclosures: !1,
	paidTo: {
		label: "Paid to WisdomTree",
		info: {
			title: "Paid to WisdomTree",
			body: "WisdomTree, the issuer of the fund, receives the payment for your trade."
		}
	},
	fee: null,
	amount: mr(e),
	confirm: hr(e),
	submitting: {
		title: "Submitting your purchase",
		subtitle: "Approve the transaction in your wallet if asked. Keep this window open."
	},
	pending: gr(e),
	success: _r(e),
	error: {
		notPlaced: {
			title: "Your purchase did not go through",
			subtitle: "Your USDC is still in your wallet. Try again, or contact support if this keeps happening."
		},
		failed: {
			title: "Your purchase did not complete",
			subtitle: "WisdomTree could not complete it after your USDC left your wallet. Check your wallet balance, and contact support if the USDC does not come back."
		}
	},
	info: vr(e),
	status: yr(e)
}), mr = (e) => ({
	title: `Buy ${e.fund}`,
	subtitle: e.isPrimary ? `Pay with USDC from your wallet. Orders fill at ${W} ET each business day.` : "Pay with USDC from your wallet. Instant purchases arrive in about a minute.",
	cta: "Review purchase",
	instantLabel: "Buy instantly",
	instantDescription: `${fr(e)} · Arrives in about a minute`
}), hr = ({ isPrimary: e, feeRate: t, isInstantFree: n }) => ({
	title: "Confirm your purchase",
	subtitle: "Check the details before you buy.",
	sendLabel: "You pay",
	settles: e ? Yn : "In about 1 minute",
	disclosure: e ? Xn : n ? "Secondary market purchases have no fee." : `Secondary market purchases include a ${t} fee, taken from the amount you pay.`,
	cta: "Confirm purchase",
	showPaidTo: !e
}), gr = ({ fund: e, isPrimary: t, fillTime: n }) => ({
	title: t ? "Your purchase is scheduled" : "Your purchase is in progress",
	subtitle: t ? `${e} arrives ${n}. You can close this window.` : `${e} usually arrives in about a minute. You can close this window.`,
	sentTitle: "USDC sent",
	sentDescription: (e) => `${e} USDC left your wallet.`,
	settleTitle: t ? Zn : "Trade confirming",
	settleDescription: t ? `WisdomTree fills your order ${n}.` : `Buying ${e} on the secondary market.`,
	deliveredTitle: `${e} delivered`,
	deliveredDescription: (t) => `${t ?? "—"} ${e} to your wallet.`
}), _r = ({ fund: e, fillDay: t }) => ({
	title: "Purchase complete",
	subtitle: ({ received: n }) => `You bought ${n ?? "—"} ${e}${dr(t)}. It is now in your wallet.`,
	sentLabel: "You paid",
	receivedLabel: "You received",
	lastRow: "apy"
}), vr = ({ fund: e, isPrimary: t, expenseRatios: n, feeRate: r, isInstantFree: i }) => ({
	send: (e) => ({
		title: "What you pay",
		body: `You pay ${e} USDC. ${t ? "There is no transaction fee." : i ? "Instant purchases have no fee." : `Instant purchases include a ${r} fee.`} The expense ratio is ${n} and is charged inside the fund, not at purchase.`
	}),
	nav: (t) => lr(e, t),
	settles: t ? {
		title: "When your order settles",
		body: `Orders received by WisdomTree Securities, Inc. before ${W} ET fill and settle the same day. Later orders fill the next business day.`
	} : {
		title: "When your trade settles",
		body: "Instant purchases settle on the secondary market in about a minute."
	},
	receive: {
		title: "Estimated amount",
		body: t ? `This is an estimate. Your ${e} amount is set at ${W} ET, and delivered to your wallet when the order settles.` : "This is an estimate based on the current secondary market price. The final amount is confirmed when the trade settles, usually in about a minute."
	},
	apy: cr
}), yr = ({ fund: e, isPrimary: t, fillTime: n }) => ({
	title: t ? "Purchase scheduled" : "Purchase in progress",
	subtitle: (r) => t ? `You placed this order ${r}. ${e} arrives ${n}.` : `You placed this order ${r}. ${e} usually arrives in about a minute.`,
	banner: (r) => t ? `${r} ${e} arrives ${n}. Tap to check status.` : `${r} ${e} usually arrives in about a minute. Tap to check status.`
}), br = (e) => ({
	icon: Ze,
	sendAsset: e.fund,
	receiveAsset: Jn,
	collapsibleDisclosures: !0,
	paidTo: {
		label: "Paid by WisdomTree",
		info: {
			title: "Paid by WisdomTree",
			body: "WisdomTree, the issuer of the fund, buys back your shares and pays you for them."
		}
	},
	amount: xr(e),
	fee: Sr(e),
	confirm: Cr(e),
	submitting: {
		title: "Submitting your sale",
		subtitle: "Approve the transaction in your wallet if asked. Keep this window open."
	},
	pending: wr(e),
	success: Tr(e),
	error: Er(e),
	info: Dr(e),
	status: Or(e)
}), xr = (e) => ({
	title: `Sell ${e.fund}`,
	subtitle: e.isPrimary ? `Get USDC back in your wallet. WisdomTree redeems shares at ${W} ET each business day.` : "Get USDC back in your wallet. Instant sales arrive in about a minute.",
	cta: "Review sale",
	instantLabel: "Sell instantly",
	instantDescription: `${fr(e)} · Arrives in about a minute`
}), Sr = ({ isPrimary: e, expenseRatios: t, feeRate: n, isInstantFree: r }) => e ? {
	label: "Redemption fee",
	value: "No fee",
	positive: !0,
	info: {
		title: "Redemption fee",
		body: `There is no fee to sell. The expense ratio is ${t}.`
	}
} : r ? {
	label: "Sell fee",
	value: "No fee",
	positive: !0,
	info: {
		title: "Sell fee",
		body: "Instant sales have no fee."
	}
} : {
	label: `Sell fee (${n})`,
	value: null,
	positive: !1,
	info: {
		title: "Sell fee",
		body: `Instant sales include a ${n} fee.`
	}
}, Cr = ({ isPrimary: e, feeRate: t, isInstantFree: n }) => ({
	title: "Confirm your sale",
	subtitle: "Check the details before you sell.",
	sendLabel: "You sell",
	settles: e ? Yn : "In about 1 minute",
	disclosure: e ? Xn : n ? "Secondary market sales have no fee." : `Secondary market sales include a ${t} fee, taken from the USDC you receive.`,
	cta: "Confirm sale",
	showPaidTo: !e
}), wr = ({ fund: e, isPrimary: t, fillTime: n }) => ({
	title: t ? "Your sale is scheduled" : "Your sale is in progress",
	subtitle: t ? `USDC arrives ${n}. You can close this window.` : "USDC usually arrives in about a minute. You can close this window.",
	sentTitle: `${e} sent`,
	sentDescription: (t) => `${t} ${e} left your wallet.`,
	settleTitle: t ? Zn : "Trade confirming",
	settleDescription: t ? `WisdomTree redeems your ${e} ${n}.` : `Selling ${e} on the secondary market.`,
	deliveredTitle: "USDC delivered",
	deliveredDescription: (e) => `${e ?? "—"} USDC to your wallet.`
}), Tr = ({ fund: e, fillDay: t }) => ({
	title: "Sale complete",
	subtitle: ({ sent: n }) => `You sold ${n} ${e}${dr(t)}. Your USDC is now in your wallet.`,
	sentLabel: "You sold",
	receivedLabel: "You received",
	lastRow: "remaining-balance"
}), Er = ({ fund: e }) => ({
	notPlaced: {
		title: "Your sale did not go through",
		subtitle: `Your ${e} is still in your wallet. Try again, or contact support if this keeps happening.`
	},
	failed: {
		title: "Your sale did not complete",
		subtitle: `WisdomTree could not complete it after your ${e} left your wallet. Check your wallet balance, and contact support if the ${e} does not come back.`
	}
}), Dr = ({ fund: e, isPrimary: t }) => ({
	send: null,
	nav: (t) => lr(e, t),
	settles: t ? {
		title: "When your sale settles",
		body: `Sell orders received by WisdomTree Securities, Inc. before ${W} ET are redeemed and settle the same day. Later orders are redeemed the next business day.`
	} : {
		title: "When your trade settles",
		body: "Instant sales settle on the secondary market in about a minute."
	},
	receive: {
		title: "Estimated amount",
		body: t ? `This is an estimate. You receive USDC at ${W} ET. ${e} redemptions settle the same day.` : "This is an estimate based on the current secondary market price. Your USDC arrives when the trade settles, usually in about a minute."
	},
	apy: cr
}), Or = ({ isPrimary: e, fillTime: t }) => ({
	title: e ? "Sale scheduled" : "Sale in progress",
	subtitle: (n) => e ? `You placed this order ${n}. USDC arrives ${t}.` : `You placed this order ${n}. USDC usually arrives in about a minute.`,
	banner: (n) => e ? `${n} USDC arrives ${t}. Tap to check status.` : `${n} USDC usually arrives in about a minute. Tap to check status.`
}), kr = (e) => e ? vt(e) : "—", Ar = (e, t) => `${e ? N(e) : "—"} NAV per share as of ${kr(t)}`, jr = (e) => `${wt(e) ?? "—"} as of ${kr(e?.date ?? null)}`, Mr = (e, t) => ur({
	side: e.type === "tmmf_deposit" ? "buy" : "sell",
	orderType: e.order_type,
	fund: t,
	order: e
}), Nr = (e, t, n = null) => {
	let r = e.reduce(((e, t) => e && Date.parse(e.created_at) >= Date.parse(t.created_at) ? e : t), null);
	if (!r) return null;
	let i = Mr(r, t), { received: a, expectedDelivery: o } = I(r, { navUsd: n }), s = a ?? o;
	return {
		title: i.status.title,
		description: i.status.banner(s ? M(s) : "—"),
		order: r
	};
}, Pr = () => /*#__PURE__*/ (0, O.jsx)(Ie, { size: "9.75rem" }), Fr = ({ title: e, description: t, tone: n = "info", onClick: r }) => {
	let i = /*#__PURE__*/ (0, O.jsxs)(O.Fragment, { children: [/*#__PURE__*/ (0, O.jsx)(Rr, { children: e }), /*#__PURE__*/ (0, O.jsx)(zr, { children: t })] });
	/*#__PURE__*/ return (0, O.jsx)(Lr, r ? {
		as: "button",
		type: "button",
		$tone: n,
		onClick: r,
		children: i
	} : {
		$tone: n,
		children: i
	});
}, Ir = {
	info: {
		background: "--privy-color-info-bg",
		hover: "--privy-color-info-bg-hover",
		border: "--privy-color-border-focus"
	},
	success: {
		background: "--privy-color-success-bg",
		hover: "--privy-color-success-bg",
		border: "--privy-color-border-success"
	},
	warning: {
		background: "--privy-color-warn-bg",
		hover: "--privy-color-warn-bg",
		border: "--privy-color-border-warning"
	},
	error: {
		background: "--privy-color-error-bg",
		hover: "--privy-color-error-bg-hover",
		border: "--privy-color-border-error"
	}
}, Lr = S.div`
  && {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 1rem;
    border: 1px solid ${({ $tone: e }) => C(Ir[e].border)};
    border-radius: 0.25rem;
    background: ${({ $tone: e }) => C(Ir[e].background)};
    color: ${C("--privy-color-foreground")};
    font: inherit;
    text-align: left;
  }

  &&:is(button) {
    cursor: pointer;
  }

  &&:is(button):hover {
    background: ${({ $tone: e }) => C(Ir[e].hover)};
  }

  &&:is(button):focus-visible {
    box-shadow: ${C("--privy-shadow-focus-ring")};
  }
`, Rr = S.span`
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
`, zr = S.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
`, G = S.dl`
  && {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0;
    border: 1px solid ${C("--privy-color-border-default")};
    border-radius: ${C("--privy-border-radius-md")};
    background: ${C("--privy-color-background")};
    overflow: hidden;
  }
`, K = ({ label: e, value: t, tone: n = "default", onInfo: r, infoLabel: i }) => /*#__PURE__*/ (0, O.jsxs)(Br, { children: [/*#__PURE__*/ (0, O.jsxs)(Vr, { children: [e, r ? /*#__PURE__*/ (0, O.jsx)(Ur, {
	type: "button",
	"aria-label": i ?? (typeof e == "string" ? `About ${e}` : "More information"),
	onClick: r,
	children: /*#__PURE__*/ (0, O.jsx)(y, {
		size: 16,
		strokeWidth: 1.5,
		absoluteStrokeWidth: !0,
		"aria-hidden": "true"
	})
}) : null] }), /*#__PURE__*/ (0, O.jsx)(Hr, {
	$tone: n,
	children: t
})] }), Br = S.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 3.5rem;
  padding: 0 1rem;

  /* The divider is inset by the row padding, so it is drawn instead of using a border. */
  &::after {
    content: '';
    position: absolute;
    right: 1rem;
    bottom: 0;
    left: 1rem;
    border-bottom: 1px solid ${C("--privy-color-border-default")};
  }

  &:last-child::after {
    display: none;
  }
`, Vr = S.dt`
  && {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${C("--privy-color-foreground-2")};
    text-align: left;
  }
`, Hr = S.dd`
  && {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.375rem;
    color: ${({ $tone: e }) => C(e === "positive" ? "--privy-color-icon-success" : "--privy-color-foreground")};
    text-align: right;
  }
`, Ur = S.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${C("--privy-border-radius-full")};
    background: none;
    color: ${C("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${C("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${C("--privy-shadow-focus-ring")};
  }
`, Wr = "https://www.wisdomtreeconnect.com/digital-funds/money-market/wtgxx", Gr = {
	prospectus: {
		label: "Prospectus (WTGXX)",
		url: "https://www.wisdomtreeconnect.com/prospectus-regulatory-reports"
	},
	fundDetails: {
		label: "Fund details and performance (WTGXX)",
		url: Wr
	},
	definitions: {
		label: "Definitions",
		url: Wr
	},
	riskInformation: {
		label: "Risk information",
		url: Wr
	},
	brokerCheck: {
		label: "BrokerCheck: WisdomTree Securities, Inc.",
		url: "https://brokercheck.finra.org/firm/summary/317624"
	},
	generalDisclosures: {
		label: "WisdomTree general disclosures",
		url: null
	}
}, Kr = "Yield, NAV and price information is provided by our integration partners, and may be lower or higher than quoted and may also be out of date.", qr = "Performance data shown represents past performance and is no guarantee of future results. Please see the individual performance disclaimers for each product.", Jr = "You could lose money by investing in WTGXX, including possible loss of principal. A money market fund seeks to preserve the value of your investment at $1.00 per share but cannot guarantee it will do so; other funds have a net asset value (NAV) that floats and will rise and fall with market conditions. An investment in a Fund is not a bank account and is not insured or guaranteed by the Federal Deposit Insurance Corporation or any other government agency. A Fund’s adviser is not required to reimburse the Fund for losses, and you should not expect that the adviser will provide financial support to a Fund at any time, including during periods of market stress.", Yr = "WisdomTree Digital Funds are distributed by WisdomTree Securities, Inc., Member FINRA. WisdomTree is not affiliated with any other named entities.", Xr = [
	"fundDetails",
	"definitions",
	"riskInformation",
	"brokerCheck"
], Zr = ({ confirmButtonLabel: e, collapsible: t = !1 }) => /*#__PURE__*/ (0, O.jsxs)(ti, { children: [
	/*#__PURE__*/ (0, O.jsx)($r, {
		title: "Important information",
		collapsible: t,
		preview: Kr,
		footer: /*#__PURE__*/ (0, O.jsx)(ei, {
			link: Gr.prospectus,
			$size: "md"
		}),
		children: /*#__PURE__*/ (0, O.jsxs)(oi, { children: [
			/*#__PURE__*/ (0, O.jsx)(q, { children: Kr }),
			/*#__PURE__*/ (0, O.jsx)(q, { children: qr }),
			/*#__PURE__*/ (0, O.jsx)(q, {
				$weight: 600,
				children: "WisdomTree"
			}),
			/*#__PURE__*/ (0, O.jsx)(q, { children: Jr }),
			/*#__PURE__*/ (0, O.jsx)(q, { children: Yr })
		] })
	}),
	/*#__PURE__*/ (0, O.jsx)($r, {
		title: "Additional disclosures",
		collapsible: t,
		children: /*#__PURE__*/ (0, O.jsx)(ui, { children: Xr.map(((e) => /*#__PURE__*/ (0, O.jsx)("li", { children: /*#__PURE__*/ (0, O.jsx)(ei, {
			link: Gr[e],
			$size: "sm"
		}) }, e))) })
	}),
	/*#__PURE__*/ (0, O.jsx)(q, {
		$weight: 600,
		$tone: "default",
		children: "NOT FDIC INSURED | NO BANK GUARANTEE | MAY LOSE VALUE"
	}),
	e ? /*#__PURE__*/ (0, O.jsxs)(q, { children: [
		"By tapping the “",
		e,
		"” button below, I acknowledge that I have carefully reviewed the terms and agree to each of the agreements listed above in connection with my Fund transactions."
	] }) : null
] }), Qr = ({ variant: e = "card" }) => /*#__PURE__*/ (0, O.jsxs)(fi, {
	$variant: e,
	children: [
		/*#__PURE__*/ (0, O.jsx)(q, { children: Kr }),
		/*#__PURE__*/ (0, O.jsx)(q, { children: qr }),
		/*#__PURE__*/ (0, O.jsx)(pi, {
			$size: "md",
			children: "Important information"
		}),
		/*#__PURE__*/ (0, O.jsx)(pi, {
			$size: "sm",
			children: "WisdomTree"
		}),
		/*#__PURE__*/ (0, O.jsx)(q, { children: Jr }),
		/*#__PURE__*/ (0, O.jsx)(q, { children: Yr }),
		/*#__PURE__*/ (0, O.jsx)(ei, {
			link: Gr.generalDisclosures,
			$size: "md"
		})
	]
}), $r = ({ title: e, collapsible: t, preview: n, footer: r, children: i }) => {
	let [a, o] = (0, D.useState)(!0), s = (0, D.useId)(), c = !t || a, l = () => o(((e) => !e));
	/*#__PURE__*/ return (0, O.jsxs)(ni, { children: [
		t ? /*#__PURE__*/ (0, O.jsxs)(ai, {
			type: "button",
			"aria-expanded": a,
			"aria-controls": s,
			onClick: l,
			children: [/*#__PURE__*/ (0, O.jsx)(ii, { children: e }), /*#__PURE__*/ (0, O.jsx)(a ? Fe : v, {
				size: 16,
				strokeWidth: 2,
				absoluteStrokeWidth: !0,
				"aria-hidden": "true"
			})]
		}) : /*#__PURE__*/ (0, O.jsx)(ii, { children: e }),
		/*#__PURE__*/ (0, O.jsx)(ri, {
			id: s,
			children: c ? i : n ? /*#__PURE__*/ (0, O.jsxs)(si, { children: [/*#__PURE__*/ (0, O.jsx)(ci, { children: n }), /*#__PURE__*/ (0, O.jsx)(li, {
				type: "button",
				tabIndex: -1,
				"aria-hidden": "true",
				onClick: l,
				children: "read more"
			})] }) : null
		}),
		r
	] });
}, ei = ({ link: e, $size: t }) => e.url ? /*#__PURE__*/ (0, O.jsx)(di, {
	$size: t,
	href: e.url,
	target: "_blank",
	rel: "noopener noreferrer",
	children: e.label
}) : /*#__PURE__*/ (0, O.jsx)(di, {
	as: "span",
	$size: t,
	children: e.label
}), ti = S.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  text-align: left;
`, ni = S.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  width: 100%;
`, ri = S.div`
  width: 100%;
  min-width: 0;
`, ii = S.span`
  flex: 1;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
  color: ${C("--privy-color-foreground")};
  text-align: left;
`, ai = S.button`
  && {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${C("--privy-border-radius-xs")};
    background: none;
    color: ${C("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:focus-visible {
    box-shadow: ${C("--privy-shadow-focus-ring")};
  }
`, oi = S.div`
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
`, q = S.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: ${({ $weight: e = 400 }) => e};
    line-height: 1.125rem;
    color: ${({ $tone: e = "muted" }) => C(e === "default" ? "--privy-color-foreground" : "--privy-color-foreground-2")};
    text-align: left;
  }
`, si = S.div`
  display: flex;
  align-items: center;
  gap: 0.125rem;
  width: 100%;
`, ci = S.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: ${C("--privy-color-foreground-2")};
  white-space: nowrap;
  text-overflow: ellipsis;
`, li = S.button`
  && {
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.125rem;
    color: ${C("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`, ui = S.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`, di = S.a`
  && {
    font-size: ${({ $size: e }) => e === "md" ? "0.875rem" : "0.75rem"};
    font-weight: ${({ $size: e }) => e === "md" ? 500 : 400};
    line-height: ${({ $size: e }) => e === "md" ? "1.375rem" : "1.125rem"};
    color: ${C("--privy-color-foreground-interactive")};
    text-align: left;
    text-decoration: none;
  }

  &&[href]:hover {
    text-decoration: underline;
  }
`, fi = S.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  box-sizing: border-box;
  width: 100%;
  padding: ${({ $variant: e }) => e === "card" ? "1rem" : "0"};
  border-radius: ${C("--privy-border-radius-md")};
  background: ${({ $variant: e }) => e === "card" ? C("--privy-color-background-hover") : "none"};
  text-align: left;
`, pi = S.p`
  && {
    margin: 0;
    font-size: ${({ $size: e }) => e === "md" ? "0.8125rem" : "0.75rem"};
    font-weight: 600;
    line-height: 1.25rem;
    color: ${C("--privy-color-foreground")};
  }
`, J = ({ id: e, className: t, children: n, title: r, subtitle: i, icon: a, iconVariant: o, primaryCta: s, secondaryCta: c, ...l }) => {
	let u = !(!s && !c);
	/*#__PURE__*/ return (0, O.jsx)(hi, { children: /*#__PURE__*/ (0, O.jsxs)(gi, {
		id: e,
		className: t,
		$hasActions: u,
		children: [
			/*#__PURE__*/ (0, O.jsx)(_i, { children: /*#__PURE__*/ (0, O.jsx)(E.Header, { ...l }) }),
			/*#__PURE__*/ (0, O.jsx)(E.Title, {
				title: r,
				subtitle: i,
				icon: a,
				iconVariant: o
			}),
			n ? /*#__PURE__*/ (0, O.jsx)(E.Body, { children: n }) : null,
			u ? /*#__PURE__*/ (0, O.jsx)(vi, { children: /*#__PURE__*/ (0, O.jsxs)(E.Actions, { children: [s ? /*#__PURE__*/ (0, O.jsx)(mi, {
				cta: s,
				variant: "primary"
			}) : null, c ? /*#__PURE__*/ (0, O.jsx)(mi, {
				cta: c,
				variant: "secondary"
			}) : null] }) }) : null
		]
	}) });
}, mi = ({ cta: { label: e, ...t }, variant: n }) => /*#__PURE__*/ (0, O.jsx)(Le, {
	...t,
	variant: t.variant ?? n,
	style: {
		width: "100%",
		...t.style
	},
	children: e
}), hi = S(Be)`
  overflow: clip;
`, gi = S(Re)`
  padding-bottom: ${({ $hasActions: e }) => e ? "0" : "var(--screen-space)"};

  > ${ze} {
    gap: 1.5rem;
    /* The title sits right under the chrome, as in the shared header. */
    margin-top: calc(-1 * var(--screen-space-lg));
  }
`, _i = S.div`
  position: sticky;
  top: 0;
  z-index: 1;
  background: ${C("--privy-color-background")};
`, vi = S(E.Footer)`
  && {
    position: sticky;
    bottom: 0;
    z-index: 1;
    margin-top: 0;
    padding: 0.5rem 0 var(--screen-space);
    background: ${C("--privy-color-background")};
  }
`, Y = S.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.125rem;
    color: ${C("--privy-color-foreground-2")};
    text-align: ${({ $align: e = "left" }) => e};
  }
`, X = S.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`, yi = N("0"), bi = ({ balance: e, fund: t, sevenDayYield: n, onBuy: r, onSell: i, onShowDividends: a, onCheckStatus: o, onRetry: s, onClose: c }) => {
	let l = {
		primaryCta: {
			label: "Buy",
			onClick: r
		},
		secondaryCta: {
			label: "Sell",
			onClick: i
		}
	};
	switch (e.status) {
		case "loading": /*#__PURE__*/ return (0, O.jsx)(J, {
			showClose: !0,
			onClose: c,
			...l,
			children: /*#__PURE__*/ (0, O.jsxs)(X, {
				"aria-busy": "true",
				"aria-label": "Loading your balance",
				children: [
					/*#__PURE__*/ (0, O.jsxs)(ki, { children: [
						/*#__PURE__*/ (0, O.jsx)(Z, { style: {
							width: "6rem",
							height: "1rem",
							borderRadius: Ti
						} }),
						/*#__PURE__*/ (0, O.jsx)(Z, { style: {
							width: "11.5rem",
							height: "2.5rem",
							borderRadius: Ei
						} }),
						/*#__PURE__*/ (0, O.jsx)(Z, { style: {
							width: "9.5rem",
							height: "1rem",
							borderRadius: Ti
						} }),
						/*#__PURE__*/ (0, O.jsx)(Ai, { children: /*#__PURE__*/ (0, O.jsx)(Z, { style: {
							width: "5.5rem",
							height: "1.5rem",
							borderRadius: Oi
						} }) })
					] }),
					/*#__PURE__*/ (0, O.jsx)(Z, { style: {
						width: "100%",
						height: "10.5rem",
						borderRadius: Di
					} }),
					/*#__PURE__*/ (0, O.jsx)(Z, { style: {
						width: "8.75rem",
						height: "1rem",
						borderRadius: Ti,
						alignSelf: "center"
					} })
				]
			})
		});
		case "error": /*#__PURE__*/ return (0, O.jsx)(J, {
			showClose: !0,
			onClose: c,
			icon: _,
			iconVariant: "error",
			title: "Your balance did not load",
			subtitle: "Check your connection and try again. Your funds are safe in your wallet.",
			primaryCta: {
				label: "Try again",
				onClick: s
			}
		});
		case "ready": {
			let i = e.value, s = i ? Nr(i.pending_orders, t, i.nav_usd) : null;
			if (!i || Number(i.shares) === 0) {
				let e = i ? "—" : yi;
				/*#__PURE__*/ return (0, O.jsx)(J, {
					showClose: !0,
					onClose: c,
					primaryCta: {
						label: `Buy ${t}`,
						onClick: r
					},
					children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [
						/*#__PURE__*/ (0, O.jsx)(xi, {
							fund: t,
							valueUsd: "0",
							subline: `${M("0")} ${t}`
						}),
						s ? /*#__PURE__*/ (0, O.jsx)(wi, {
							status: s,
							onCheckStatus: o
						}) : null,
						/*#__PURE__*/ (0, O.jsx)(Ci, {
							paidToDate: e,
							toBePaid: i ? Si(i) : yi,
							sevenDayYield: jr(n)
						}),
						/*#__PURE__*/ (0, O.jsx)(Qr, {}),
						s ? null : /*#__PURE__*/ (0, O.jsxs)(Y, {
							$align: "center",
							children: [
								"Buy ",
								t,
								" with USDC to start earning dividends."
							]
						})
					] })
				});
			}
			/*#__PURE__*/ return (0, O.jsx)(J, {
				showClose: !0,
				onClose: c,
				...l,
				children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [
					/*#__PURE__*/ (0, O.jsx)(xi, {
						fund: t,
						valueUsd: i.share_value_usd,
						subline: `${M(i.shares)} ${t} at ${Ar(i.nav_usd, i.nav_date)}`
					}),
					s ? /*#__PURE__*/ (0, O.jsx)(wi, {
						status: s,
						onCheckStatus: o
					}) : null,
					/*#__PURE__*/ (0, O.jsx)(Ci, {
						paidToDate: "—",
						toBePaid: Si(i),
						sevenDayYield: jr(n)
					}),
					/*#__PURE__*/ (0, O.jsx)(Qr, {}),
					s ? null : /*#__PURE__*/ (0, O.jsx)(Fi, {
						type: "button",
						onClick: a,
						children: "View dividend history"
					})
				] })
			});
		}
		default: return null;
	}
}, xi = ({ fund: e, valueUsd: t, subline: n }) => {
	let [r, i] = gt(t ? N(t) : "—");
	/*#__PURE__*/ return (0, O.jsxs)(ji, { children: [
		/*#__PURE__*/ (0, O.jsxs)(Mi, { children: [e, " balance"] }),
		/*#__PURE__*/ (0, O.jsxs)(Ni, { children: [r, i ? /*#__PURE__*/ (0, O.jsx)(Pi, { children: i }) : null] }),
		/*#__PURE__*/ (0, O.jsx)(Mi, { children: n })
	] });
}, Si = (e) => e.pending_dividends_usd ? N(e.pending_dividends_usd) : "—", Ci = ({ paidToDate: e, toBePaid: t, sevenDayYield: n }) => /*#__PURE__*/ (0, O.jsxs)(G, { children: [
	/*#__PURE__*/ (0, O.jsx)(K, {
		label: "Dividends paid to date",
		value: e
	}),
	/*#__PURE__*/ (0, O.jsx)(K, {
		label: "Dividends to be paid",
		value: t
	}),
	/*#__PURE__*/ (0, O.jsx)(K, {
		label: "Next payout date",
		value: "—"
	}),
	/*#__PURE__*/ (0, O.jsx)(K, {
		label: "7-Day Yield",
		value: n,
		tone: "positive"
	})
] }), wi = ({ status: e, onCheckStatus: t }) => {
	let { order: n } = e;
	/*#__PURE__*/ return (0, O.jsx)(Fr, {
		title: e.title,
		description: e.description,
		onClick: () => t(n)
	});
}, Ti = C("--privy-border-radius-xs"), Ei = C("--privy-border-radius-sm"), Di = C("--privy-border-radius-mdlg"), Oi = C("--privy-border-radius-full"), Z = S(at)`
  flex-shrink: 0;
`, ki = S.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
`, Ai = S.div`
  display: flex;
  padding-top: 0.5rem;
`, ji = S.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding-top: 0.5rem;
`, Mi = S.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${C("--privy-color-foreground-2")};
`, Ni = S.span`
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 3rem;
  color: ${C("--privy-color-foreground")};
`, Pi = S.span`
  color: ${C("--privy-color-foreground-2")};
`, Fi = S.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${C("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`, Ii = ({ position: e, fund: t, sevenDayYield: n, payouts: r, onDone: i, onBack: a, onClose: o }) => {
	let s = e?.nav_date ?? null, c = jr(n);
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showBack: !0,
		onBack: a,
		showClose: !0,
		onClose: o,
		title: "Dividends",
		subtitle: `${t} pays dividends monthly. Amounts are in USD at ${Ar(e?.nav_usd ?? null, s)}.`,
		primaryCta: {
			label: "Done",
			onClick: i
		},
		children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [
			/*#__PURE__*/ (0, O.jsx)(Li, { payouts: r }),
			/*#__PURE__*/ (0, O.jsxs)(G, { children: [
				/*#__PURE__*/ (0, O.jsx)(K, {
					label: "Dividends to be paid",
					value: e?.pending_dividends_usd ? N(e.pending_dividends_usd) : "—"
				}),
				/*#__PURE__*/ (0, O.jsx)(K, {
					label: "Next payout date",
					value: "—"
				}),
				/*#__PURE__*/ (0, O.jsx)(K, {
					label: "7-Day Yield",
					value: c,
					tone: "positive"
				})
			] }),
			/*#__PURE__*/ (0, O.jsxs)(Y, {
				$align: "center",
				children: [
					"Past performance is no guarantee of future results. 7-Day Yield ",
					c,
					"."
				]
			}),
			/*#__PURE__*/ (0, O.jsx)(Qr, {})
		] })
	});
}, Li = ({ payouts: e }) => {
	let [t, n] = (0, D.useState)(!0), r = (0, D.useId)();
	if (e.length === 0) /*#__PURE__*/ return (0, O.jsx)(Ri, { children: /*#__PURE__*/ (0, O.jsxs)(zi, {
		as: "div",
		children: [/*#__PURE__*/ (0, O.jsx)(Bi, { children: "Paid to date" }), /*#__PURE__*/ (0, O.jsxs)(Vi, { children: ["—", /*#__PURE__*/ (0, O.jsx)(Hi, { children: /*#__PURE__*/ (0, O.jsx)(v, {
			size: 24,
			strokeWidth: 2,
			absoluteStrokeWidth: !0,
			"aria-hidden": "true"
		}) })] })]
	}) });
	let i = e.reduce(((e, t) => e + Number(t.amountUsd)), 0);
	/*#__PURE__*/ return (0, O.jsxs)(Ri, { children: [/*#__PURE__*/ (0, O.jsxs)(zi, {
		type: "button",
		"aria-expanded": t,
		"aria-controls": r,
		onClick: () => n(((e) => !e)),
		children: [/*#__PURE__*/ (0, O.jsx)(Bi, { children: "Paid to date" }), /*#__PURE__*/ (0, O.jsxs)(Vi, { children: [N(String(i)), /*#__PURE__*/ (0, O.jsx)(Hi, { children: /*#__PURE__*/ (0, O.jsx)(v, {
			size: 24,
			strokeWidth: 2,
			absoluteStrokeWidth: !0,
			"aria-hidden": "true"
		}) })] })]
	}), t ? /*#__PURE__*/ (0, O.jsx)(Ui, {
		id: r,
		children: e.map(((e) => /*#__PURE__*/ (0, O.jsxs)(Wi, { children: [/*#__PURE__*/ (0, O.jsx)("dt", { children: mt(e.paidOn) }), /*#__PURE__*/ (0, O.jsx)("dd", { children: N(e.amountUsd) })] }, e.paidOn.toISOString())))
	}) : null] });
}, Ri = S.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  border-bottom: 1px solid ${C("--privy-color-border-default")};
`, zi = S.button`
  && {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    box-sizing: border-box;
    width: 100%;
    height: 3rem;
    margin: 0;
    padding: 0.9688rem 0 0;
    border: none;
    border-radius: 0;
    background: none;
    font: inherit;
    text-align: left;
  }

  &&:is(button) {
    cursor: pointer;
  }

  &&:is(button):focus-visible {
    box-shadow: ${C("--privy-shadow-focus-ring")};
  }
`, Bi = S.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${C("--privy-color-foreground-2")};
`, Vi = S.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
  color: ${C("--privy-color-foreground")};
`, Hi = S.span`
  position: relative;
  flex-shrink: 0;
  width: 1rem;
  height: 1.5rem;
  color: ${C("--privy-color-icon-default")};

  > svg {
    position: absolute;
    top: -1px;
    left: -0.25rem;
  }
`, Ui = S.dl`
  && {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0 0 0.5rem;
  }
`, Wi = S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0;
  font-size: 0.75rem;
  line-height: 1.125rem;

  > dt,
  > dd {
    margin: 0;
    color: ${C("--privy-color-foreground-2")};
  }

  > dt {
    font-weight: 400;
  }

  > dd {
    font-weight: 600;
  }
`, Gi = ({ title: e, body: t, onClose: n }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !0,
	onClose: n,
	title: e,
	subtitle: t,
	primaryCta: {
		label: "Close",
		onClick: n
	}
}), Ki = /*#__PURE__*/ (0, D.createContext)(null), qi = () => {
	let [e, t] = (0, D.useState)(null), n = (0, D.useCallback)(((e) => t(e)), []), r = (0, D.useContext)(Ki), i = e !== null;
	return (0, D.useEffect)((() => {
		if (r && i) return r((() => t(null))), () => r(null);
	}), [r, i]), {
		infoSheet: e ? /*#__PURE__*/ (0, O.jsx)(Gi, {
			title: e.title,
			body: e.body,
			onClose: () => t(null)
		}) : null,
		showInfo: n
	};
}, Ji = ({ onClose: e }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !0,
	onClose: e,
	icon: /*#__PURE__*/ (0, O.jsx)(Yi, { children: /*#__PURE__*/ (0, O.jsx)(Pr, {}) }),
	iconVariant: "logo"
}), Yi = S.div`
  padding-bottom: 3.5rem;
`, Xi = ({ onContactSupport: e, onClose: t }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !0,
	onClose: t,
	icon: y,
	iconVariant: "warning",
	title: "WisdomTree needs more information",
	subtitle: e ? "Contact support to finish your review. Your other details are saved." : "You cannot add this information here. Your other details are saved.",
	primaryCta: e ? {
		label: "Contact support",
		onClick: e
	} : {
		label: "Close",
		onClick: t
	},
	secondaryCta: e ? {
		label: "Close",
		onClick: t
	} : void 0
}), Zi = ({ apy: e, onBuy: t, onClose: n }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !0,
	onClose: n,
	icon: Qe,
	iconVariant: "success",
	title: "You are approved",
	subtitle: "Your WisdomTree account is ready. You can now buy WTGXX with USDC.",
	primaryCta: t ? {
		label: "Buy WTGXX",
		onClick: t
	} : {
		label: "Done",
		onClick: n
	},
	secondaryCta: t ? {
		label: "Not now",
		onClick: n
	} : void 0,
	children: /*#__PURE__*/ (0, O.jsxs)(G, { children: [/*#__PURE__*/ (0, O.jsx)(K, {
		label: "Fund",
		value: "WTGXX"
	}), /*#__PURE__*/ (0, O.jsx)(K, {
		label: "Current APY",
		value: e ?? "—",
		tone: "positive"
	})] })
}), Qi = ({ failed: e, error: t, onRetry: n, onEditDetails: r, onContactSupport: i, onClose: a }) => {
	let o = e === "submit" ? un(t) : null, s = !!i, c = {
		label: "Try again",
		onClick: n
	}, l = r ? {
		label: "Edit details",
		onClick: r
	} : null;
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showClose: !0,
		onClose: a,
		icon: _,
		iconVariant: "error",
		title: e === "submit" ? "We could not submit your details" : "We could not reach WisdomTree",
		subtitle: o ? $i(dn(o), s) : ea(e, s),
		primaryCta: o && l ? l : c,
		secondaryCta: o && l ? c : l ?? {
			label: "Close",
			onClick: a
		},
		children: i ? /*#__PURE__*/ (0, O.jsx)(X, { children: /*#__PURE__*/ (0, O.jsx)(ta, {
			type: "button",
			onClick: i,
			children: "Contact support"
		}) }) : null
	});
}, $i = (e, t) => t ? `${e} Contact support if this keeps happening.` : e, ea = (e, t) => {
	switch (e) {
		case "submit": return $i("Check your details and try again.", t);
		case "status": return t ? "Try again, or contact support if this keeps happening." : "Try again in a few minutes.";
		default: return "";
	}
}, ta = S.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${C("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`, na = ({ items: e }) => /*#__PURE__*/ (0, O.jsx)(ra, { children: e.map(((e) => /*#__PURE__*/ (0, O.jsxs)(ia, {
	"data-status": e.status,
	"aria-current": e.status === "in-progress" ? "step" : void 0,
	children: [/*#__PURE__*/ (0, O.jsx)(aa, {
		"aria-hidden": "true",
		children: /*#__PURE__*/ (0, O.jsx)(oa, {
			$status: e.status,
			children: e.status === "in-progress" ? /*#__PURE__*/ (0, O.jsx)(sa, {
				size: 12,
				strokeWidth: 3
			}) : /*#__PURE__*/ (0, O.jsx)(x, {
				size: 12,
				strokeWidth: 3
			})
		})
	}), /*#__PURE__*/ (0, O.jsxs)(ca, { children: [/*#__PURE__*/ (0, O.jsx)(la, { children: e.title }), e.description ? /*#__PURE__*/ (0, O.jsx)(ua, { children: e.description }) : null] })]
}, e.title))) }), ra = S.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    margin: 0;
    padding: 0.25rem 0 0.5rem;
    list-style: none;
    text-align: left;
  }
`, ia = S.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`, aa = S.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
`, oa = S.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: ${C("--privy-border-radius-full")};
  background: ${({ $status: e }) => C(e === "complete" ? "--privy-color-success-bg" : "--privy-color-background-2")};
  color: ${({ $status: e }) => C(e === "complete" ? "--privy-color-icon-success" : "--privy-color-icon-muted")};
`, sa = S(nt)`
  animation: tmmf-step-spin 1s linear infinite;

  @keyframes tmmf-step-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`, ca = S.span`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`, la = S.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${C("--privy-color-foreground")};
`, ua = S.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${C("--privy-color-foreground-2")};
`, da = ({ appName: e, progress: t, onDone: n }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !0,
	onClose: n,
	icon: te,
	title: "WisdomTree is reviewing your details",
	subtitle: `Most reviews finish within 1 business day. ${e} will notify you when it is done.`,
	secondaryCta: {
		label: "Close",
		onClick: n
	},
	children: /*#__PURE__*/ (0, O.jsx)(na, { items: [
		{
			title: "Details submitted",
			description: t.documentsSubmittedAt ? mt(t.documentsSubmittedAt) : "—",
			status: "complete"
		},
		{
			title: "WisdomTree review",
			description: "Usually within 1 business day.",
			status: "in-progress"
		},
		{
			title: "Account ready",
			description: "Buy WTGXX once you are approved.",
			status: "incomplete"
		}
	] })
}), fa = ({ apy: e, sevenDayApy: t, onContinue: n, onClose: r }) => {
	let i = e ?? "—";
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showClose: !0,
		onClose: r,
		icon: rt,
		title: "Earn on your available cash",
		subtitle: /*#__PURE__*/ (0, O.jsxs)(O.Fragment, { children: [`Put your USDC in WTGXX, a WisdomTree fund that holds US government securities to earn ${i} APY.`, (0, O.jsxs)(pa, {
			as: "span",
			$align: "center",
			children: [
				"Fund shares are not bank deposits, are not FDIC insured, and can lose value.",
				" ",
				i,
				" current APY | ",
				t ?? "—",
				" prior 7-day APY."
			]
		})] }),
		primaryCta: {
			label: "Get started",
			onClick: n
		}
	});
}, pa = S(Y)`
  && {
    display: block;
    margin-top: 0.75rem;
  }
`, ma = ({ reasons: e = [], onContactSupport: t, onClose: n }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !0,
	onClose: n,
	icon: _,
	iconVariant: "error",
	title: "WisdomTree could not approve your account",
	subtitle: t ? "This can happen when your details do not match your documents. Contact support to learn more or ask for another review." : "This can happen when your details do not match your documents.",
	primaryCta: t ? {
		label: "Contact support",
		onClick: t
	} : {
		label: "Close",
		onClick: n
	},
	secondaryCta: t ? {
		label: "Close",
		onClick: n
	} : void 0,
	children: e.length > 0 ? /*#__PURE__*/ (0, O.jsx)(ha, {
		"aria-label": "Reasons",
		children: e.map(((e) => /*#__PURE__*/ (0, O.jsx)("li", { children: e }, e)))
	}) : null
}), ha = S.ul`
  margin: 0;
  padding-left: 1.25rem;
  color: ${C("--privy-color-foreground-2")};
  font-size: 0.875rem;
  line-height: 1.375rem;
  text-align: left;
`, ga = [
	"requirements",
	"about-you",
	"contact",
	"address",
	"identification",
	"sourceOfFunds"
], _a = (e) => ({
	current: ga.indexOf(e) + 1,
	total: ga.length + 1
}), va = [
	{
		title: "Name, birth date, and contact details",
		description: "Your legal name as it appears on your ID, plus your email and phone."
	},
	{
		title: "US residential address",
		description: "PO boxes are not accepted."
	},
	{
		title: "Social Security number",
		description: "Used for tax reporting on your dividends."
	}
], ya = ({ onContinue: e, onBack: t, onClose: n }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showBack: !0,
	onBack: t,
	showClose: !0,
	onClose: n,
	step: _a("requirements"),
	icon: et,
	title: "What you will need",
	subtitle: "As a US resident, have these ready. You will enter them in the next few steps.",
	primaryCta: {
		label: "Continue",
		onClick: e
	},
	children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [/*#__PURE__*/ (0, O.jsx)(na, { items: va.map(((e) => ({
		...e,
		status: "incomplete"
	}))) }), /*#__PURE__*/ (0, O.jsx)(Y, {
		$align: "center",
		children: "Your details are encrypted and shared only with WisdomTree and Stripe."
	})] })
}), ba = ({ reason: e, onClose: t }) => e === "loading" ? /*#__PURE__*/ (0, O.jsx)(Ji, { onClose: t }) : /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !1,
	icon: /*#__PURE__*/ (0, O.jsx)(Pr, {}),
	iconVariant: "logo",
	title: "Submitting your details",
	subtitle: "WisdomTree reviews them next. Keep this window open."
}), Q = ({ id: e, label: t, optional: n, hint: r, error: i, children: a }) => {
	let o = `${e}-hint`, s = `${e}-error`, c = [r ? o : null, i ? s : null].filter(Boolean).join(" ");
	/*#__PURE__*/ return (0, O.jsxs)(Sa, { children: [
		/*#__PURE__*/ (0, O.jsxs)(Ca, {
			htmlFor: e,
			children: [t, n ? /*#__PURE__*/ (0, O.jsx)(wa, { children: "(optional)" }) : null]
		}),
		r ? /*#__PURE__*/ (0, O.jsx)(Ta, {
			id: o,
			children: r
		}) : null,
		a(c || void 0),
		i ? /*#__PURE__*/ (0, O.jsx)(Aa, {
			id: s,
			role: "alert",
			children: i
		}) : null
	] });
}, xa = ({ id: e, value: t, options: n, onChange: r, placeholder: i, hasError: a, describedBy: o }) => /*#__PURE__*/ (0, O.jsxs)(Da, {
	$hasError: a,
	children: [/*#__PURE__*/ (0, O.jsxs)(ka, {
		id: e,
		value: t,
		onChange: (e) => r(e.target.value),
		"aria-invalid": a,
		"aria-describedby": o,
		children: [i ? /*#__PURE__*/ (0, O.jsx)("option", {
			value: "",
			disabled: !0,
			children: i
		}) : null, n.map(((e) => /*#__PURE__*/ (0, O.jsx)("option", {
			value: e.value,
			children: e.label
		}, e.value)))]
	}), /*#__PURE__*/ (0, O.jsx)(v, {
		size: 20,
		strokeWidth: 2,
		"aria-hidden": "true"
	})]
}), Sa = S.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  text-align: left;
`, Ca = S.label`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${C("--privy-color-foreground")};
  }
`, wa = S.span`
  margin-left: 0.125rem;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${C("--privy-color-foreground-2")};
`, Ta = S.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${C("--privy-color-foreground-2")};
`, Ea = S.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-sizing: border-box;
  height: 2.5rem;
  /* The Figma label block has 2px of bottom padding on top of the 4px field gap. */
  margin-top: 0.125rem;
  padding: 0 0.75rem;
  border: 1px solid
    ${({ $hasError: e }) => C(e ? "--privy-color-border-error" : "--privy-color-border-default")};
  /* Figma draws tMMF inputs with a 4px radius. No theme token has this value. */
  border-radius: 4px;
  background: ${C("--privy-color-background")};

  &:focus-within {
    border-color: ${({ $hasError: e }) => C(e ? "--privy-color-border-error" : "--privy-color-border-focus")};
  }

  > svg {
    flex-shrink: 0;
    color: ${C("--privy-color-icon-muted")};
    pointer-events: none;
  }
`, Da = S(Ea)`
  border-radius: ${C("--privy-border-radius-sm")};
  box-shadow: 0 1px 3px ${C("--privy-color-shadow-elevation")};
`, Oa = S.input`
  && {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
    color: ${C("--privy-color-foreground")};
  }

  &&::placeholder {
    color: ${C("--privy-color-foreground-3")};
  }

  /* The box shows focus with its border, so the input drops the global focus ring. */
  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`, ka = S.select`
  && {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: ${C("--privy-color-foreground")};
    appearance: none;
    cursor: pointer;
  }

  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`, Aa = S.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${C("--privy-color-error")};
`, ja = [
	{
		code: "AL",
		name: "Alabama"
	},
	{
		code: "AK",
		name: "Alaska"
	},
	{
		code: "AS",
		name: "American Samoa"
	},
	{
		code: "AZ",
		name: "Arizona"
	},
	{
		code: "AR",
		name: "Arkansas"
	},
	{
		code: "CA",
		name: "California"
	},
	{
		code: "CO",
		name: "Colorado"
	},
	{
		code: "CT",
		name: "Connecticut"
	},
	{
		code: "DE",
		name: "Delaware"
	},
	{
		code: "DC",
		name: "District of Columbia"
	},
	{
		code: "FL",
		name: "Florida"
	},
	{
		code: "GA",
		name: "Georgia"
	},
	{
		code: "GU",
		name: "Guam"
	},
	{
		code: "HI",
		name: "Hawaii"
	},
	{
		code: "ID",
		name: "Idaho"
	},
	{
		code: "IL",
		name: "Illinois"
	},
	{
		code: "IN",
		name: "Indiana"
	},
	{
		code: "IA",
		name: "Iowa"
	},
	{
		code: "KS",
		name: "Kansas"
	},
	{
		code: "KY",
		name: "Kentucky"
	},
	{
		code: "LA",
		name: "Louisiana"
	},
	{
		code: "ME",
		name: "Maine"
	},
	{
		code: "MD",
		name: "Maryland"
	},
	{
		code: "MA",
		name: "Massachusetts"
	},
	{
		code: "MI",
		name: "Michigan"
	},
	{
		code: "MN",
		name: "Minnesota"
	},
	{
		code: "MS",
		name: "Mississippi"
	},
	{
		code: "MO",
		name: "Missouri"
	},
	{
		code: "MT",
		name: "Montana"
	},
	{
		code: "NE",
		name: "Nebraska"
	},
	{
		code: "NV",
		name: "Nevada"
	},
	{
		code: "NH",
		name: "New Hampshire"
	},
	{
		code: "NJ",
		name: "New Jersey"
	},
	{
		code: "NM",
		name: "New Mexico"
	},
	{
		code: "NY",
		name: "New York"
	},
	{
		code: "NC",
		name: "North Carolina"
	},
	{
		code: "ND",
		name: "North Dakota"
	},
	{
		code: "MP",
		name: "Northern Mariana Islands"
	},
	{
		code: "OH",
		name: "Ohio"
	},
	{
		code: "OK",
		name: "Oklahoma"
	},
	{
		code: "OR",
		name: "Oregon"
	},
	{
		code: "PA",
		name: "Pennsylvania"
	},
	{
		code: "PR",
		name: "Puerto Rico"
	},
	{
		code: "RI",
		name: "Rhode Island"
	},
	{
		code: "SC",
		name: "South Carolina"
	},
	{
		code: "SD",
		name: "South Dakota"
	},
	{
		code: "TN",
		name: "Tennessee"
	},
	{
		code: "TX",
		name: "Texas"
	},
	{
		code: "UM",
		name: "United States Minor Outlying Islands"
	},
	{
		code: "UT",
		name: "Utah"
	},
	{
		code: "VT",
		name: "Vermont"
	},
	{
		code: "VI",
		name: "Virgin Islands, U.S."
	},
	{
		code: "VA",
		name: "Virginia"
	},
	{
		code: "WA",
		name: "Washington"
	},
	{
		code: "WV",
		name: "West Virginia"
	},
	{
		code: "WI",
		name: "Wisconsin"
	},
	{
		code: "WY",
		name: "Wyoming"
	}
], Ma = ({ page: e, draft: t, errors: n, onChange: r, onContinue: i, onBack: a, onClose: o }) => {
	let s = Ia[e], c = (e) => n[e], l = (0, D.useRef)(!1);
	(0, D.useEffect)((() => {
		if (!l.current) return;
		l.current = !1;
		let t = z(e).find(((e) => n[e]));
		t && document.getElementById($(t))?.focus();
	}), [n, e]);
	let u = () => {
		l.current = !0, i();
	}, d = (e, n, i = {}) => /*#__PURE__*/ (0, O.jsx)(Na, {
		field: e,
		label: n,
		value: String(t[e]),
		error: c(e),
		onChange: (t) => r({ [e]: t }),
		...i
	}, e), f = (e, n, i) => /*#__PURE__*/ (0, O.jsx)(Q, {
		id: $(e),
		label: n,
		hint: i.hint,
		error: c(e),
		children: (n) => /*#__PURE__*/ (0, O.jsx)(xa, {
			id: $(e),
			value: String(t[e]),
			options: i.options,
			onChange: (t) => r({ [e]: t }),
			placeholder: i.placeholder ?? "Select",
			hasError: !!c(e),
			describedBy: n
		})
	}, e), p = (() => {
		switch (e) {
			case "about-you": return [
				d("firstName", "First name", { autoComplete: "given-name" }),
				d("lastName", "Last name", { autoComplete: "family-name" }),
				d("dateOfBirth", "Date of birth", {
					hint: "MM/DD/YYYY. You must be 18 or older.",
					placeholder: "MM/DD/YYYY",
					inputMode: "numeric",
					format: xn
				})
			];
			case "contact": return [d("email", "Email", {
				type: "email",
				autoComplete: "email",
				inputMode: "email"
			}), /*#__PURE__*/ (0, O.jsx)(Pa, {
				country: t.phoneCountry,
				number: t.phoneNumber,
				error: c("phoneNumber"),
				onChange: r
			}, "phoneNumber")];
			case "address": return [
				/*#__PURE__*/ (0, O.jsx)(Q, {
					id: $("country"),
					label: "Country",
					children: () => /*#__PURE__*/ (0, O.jsx)(xa, {
						id: $("country"),
						value: "US",
						options: [{
							value: "US",
							label: "United States"
						}],
						onChange: () => {},
						hasError: !1
					})
				}, "country"),
				d("streetLine1", "Street address", { autoComplete: "address-line1" }),
				d("streetLine2", "Street address line 2", {
					optional: !0,
					autoComplete: "address-line2"
				}),
				d("city", "City", { autoComplete: "address-level2" }),
				f("subdivision", "State or territory", { options: ja.map(((e) => ({
					value: e.code,
					label: e.name
				}))) }),
				d("postalCode", "Postal code", { autoComplete: "postal-code" })
			];
			case "identification": return [d("idNumber", "Social Security number", {
				hint: "Encrypted and shared only with WisdomTree.",
				inputMode: "numeric",
				secret: !0,
				format: (e) => e.replace(/\D/g, "").slice(0, 9),
				display: Ra
			})];
			default: return [];
		}
	})();
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showBack: !0,
		onBack: a,
		showClose: !0,
		onClose: o,
		step: _a(e),
		icon: s.icon,
		title: s.title,
		subtitle: s.subtitle,
		primaryCta: {
			label: "Continue",
			onClick: u
		},
		children: /*#__PURE__*/ (0, O.jsxs)(za, {
			noValidate: !0,
			onSubmit: (e) => {
				e.preventDefault(), u();
			},
			children: [p, /*#__PURE__*/ (0, O.jsx)(Ba, {
				type: "submit",
				tabIndex: -1,
				"aria-hidden": "true"
			})]
		})
	});
}, Na = ({ field: e, label: t, value: n, error: r, onChange: i, hint: a, optional: o, placeholder: s, type: c = "text", inputMode: l = "text", autoComplete: u = "off", secret: d, format: f, display: p }) => {
	let [m, h] = (0, D.useState)(!1), g = p ? p(n) : n;
	/*#__PURE__*/ return (0, O.jsx)(Q, {
		id: $(e),
		label: t,
		optional: o,
		hint: a,
		error: r,
		children: (t) => /*#__PURE__*/ (0, O.jsx)(Ea, {
			$hasError: !!r,
			children: /*#__PURE__*/ (0, O.jsx)(Oa, {
				id: $(e),
				type: c,
				inputMode: l,
				autoComplete: d ? "off" : u,
				placeholder: s,
				value: d && !m ? La(g) : g,
				onChange: (e) => i(f ? f(e.target.value) : e.target.value),
				onFocus: () => h(!0),
				onBlur: () => h(!1),
				"aria-invalid": !!r,
				"aria-describedby": t
			})
		})
	});
}, Pa = ({ country: e, number: t, error: n, onChange: r }) => /*#__PURE__*/ (0, O.jsx)(Q, {
	id: $("phoneNumber"),
	label: "Phone number",
	error: n,
	children: (i) => /*#__PURE__*/ (0, O.jsxs)(Ea, {
		$hasError: !!n,
		children: [/*#__PURE__*/ (0, O.jsxs)(Va, { children: [
			/*#__PURE__*/ (0, O.jsx)(Ha, {
				"aria-hidden": "true",
				children: e
			}),
			/*#__PURE__*/ (0, O.jsx)(v, {
				size: 20,
				strokeWidth: 2,
				"aria-hidden": "true"
			}),
			/*#__PURE__*/ (0, O.jsx)(Ve, {
				"aria-label": "Phone country code",
				value: e,
				onChange: (e) => {
					let t = u.find((({ code: t }) => t === e.target.value));
					t && r({ phoneCountry: t.code });
				}
			})
		] }), /*#__PURE__*/ (0, O.jsxs)(Ua, { children: [/*#__PURE__*/ (0, O.jsx)(Wa, {
			"aria-hidden": "true",
			children: `+${c(e)} `
		}), /*#__PURE__*/ (0, O.jsx)(Oa, {
			id: $("phoneNumber"),
			type: "tel",
			inputMode: "tel",
			autoComplete: "tel-national",
			value: t,
			onChange: (n) => r({ phoneNumber: Fa({
				value: n.target.value,
				number: t,
				country: e
			}) }),
			"aria-invalid": !!n,
			"aria-describedby": i
		})] })]
	})
}), Fa = ({ value: e, number: t, country: n }) => e.replace(/\D/g, "") === t.replace(/\D/g, "") ? e : r(n).input(e), Ia = {
	"about-you": {
		icon: se,
		title: "Tell us about yourself",
		subtitle: "Enter your name exactly as it appears on your government ID."
	},
	contact: {
		icon: ne,
		title: "How can WisdomTree reach you?",
		subtitle: "WisdomTree requires these to open your account and may use them to contact you about it."
	},
	address: {
		icon: tt,
		title: "What is your home address?",
		subtitle: "Use the address where you live. PO boxes are not accepted."
	},
	identification: {
		icon: it,
		title: "What is your Social Security number?",
		subtitle: "WisdomTree uses this to verify your identity and report your dividends to the IRS."
	}
}, $ = (e) => `tmmf-kyc-${e}`, La = (e) => e.replace(/\w(?=(?:\W*\w){4})/g, "•"), Ra = (e) => [
	e.slice(0, 3),
	e.slice(3, 5),
	e.slice(5, 9)
].filter(Boolean).join("-"), za = S.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`, Ba = S.button`
  display: none;
`, Va = S.div`
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.25rem;

  > svg {
    flex-shrink: 0;
    color: ${C("--privy-color-icon-muted")};
    pointer-events: none;
  }

  && > select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    appearance: none;
    cursor: pointer;
  }
`, Ha = S.span`
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${C("--privy-color-foreground")};
`, Ua = S.div`
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
`, Wa = S.span`
  flex-shrink: 0;
  /* Keeps the trailing space, which separates the calling code from the number. */
  white-space: pre;
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${C("--privy-color-foreground")};
`, Ga = ({ name: e, value: t, checked: n, onSelect: r, title: i }) => /*#__PURE__*/ (0, O.jsxs)(Ya, {
	$state: n ? "checked" : "unchecked",
	children: [/*#__PURE__*/ (0, O.jsx)(Xa, {
		type: "radio",
		name: e,
		value: t,
		checked: n,
		onChange: r
	}), /*#__PURE__*/ (0, O.jsx)(Za, { children: i })]
}), Ka = S.div.attrs({ role: "radiogroup" })`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`, qa = {
	checked: le`
    border-color: ${C("--privy-color-border-interactive")};
    background-color: ${C("--privy-color-info-bg")};
    color: ${C("--privy-color-foreground-interactive")};
  `,
	unchecked: le`
    border-color: ${C("--privy-color-border-default")};
    background-color: ${C("--privy-color-background")};
    color: ${C("--privy-color-foreground")};
  `
}, Ja = {
	checked: C("--privy-color-info-bg-hover"),
	unchecked: C("--privy-color-background-hover")
}, Ya = S.label`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    min-height: 3.5rem;
    padding: 0 1rem;
    border: 1px solid;
    border-radius: ${C("--privy-border-radius-xs")};
    cursor: pointer;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;
    ${({ $state: e }) => qa[e]}
  }

  &:hover {
    background-color: ${({ $state: e }) => Ja[e]};
  }

  &:has(input:focus-visible) {
    box-shadow: ${C("--privy-shadow-focus-ring")};
  }
`, Xa = S.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`, Za = S.span`
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-align: center;
`, Qa = "Where does your money come from?", $a = ({ sourceOfFunds: e, error: t, onSelect: n, onContinue: r, onBack: i, onClose: a }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showBack: !0,
	onBack: i,
	showClose: !0,
	onClose: a,
	step: _a("sourceOfFunds"),
	icon: ce,
	title: Qa,
	subtitle: "Choose the main source. WisdomTree uses this to meet anti-money laundering rules.",
	primaryCta: {
		label: "Continue",
		onClick: r
	},
	children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [/*#__PURE__*/ (0, O.jsx)(Ka, {
		"aria-label": Qa,
		children: hn.map(((t) => /*#__PURE__*/ (0, O.jsx)(Ga, {
			name: "tmmf-source-of-funds",
			value: t.value,
			checked: e === t.value,
			onSelect: () => n(t.value),
			title: t.label
		}, t.value)))
	}), t ? /*#__PURE__*/ (0, O.jsx)(Aa, {
		role: "alert",
		children: t
	}) : null] })
}), eo = ({ id: e, label: t, hint: n, value: r, onChange: i, suffix: a, decimals: o, error: s, autoFocus: c }) => {
	let { inputRef: l, displayValue: u, handleChange: d } = to({
		value: r,
		onChange: i,
		decimals: o
	});
	/*#__PURE__*/ return (0, O.jsx)(Q, {
		id: e,
		label: t,
		hint: n,
		error: s,
		children: (t) => /*#__PURE__*/ (0, O.jsxs)(ao, {
			$hasError: !!s,
			children: [/*#__PURE__*/ (0, O.jsx)(Oa, {
				ref: l,
				id: e,
				type: "text",
				inputMode: "decimal",
				autoComplete: "off",
				placeholder: "0.00",
				value: u,
				onChange: d,
				autoFocus: c,
				"aria-invalid": !!s,
				"aria-describedby": t
			}), /*#__PURE__*/ (0, O.jsx)(oo, {
				"aria-hidden": "true",
				children: a
			})]
		})
	});
}, to = ({ value: e, onChange: t, decimals: n }) => {
	let r = (0, D.useRef)(null), i = (0, D.useRef)(null), a = no(e);
	return (0, D.useLayoutEffect)((() => {
		let e = r.current, t = i.current;
		if (i.current = null, !e || t === null || e.ownerDocument.activeElement !== e) return;
		let n = io(a, t);
		e.setSelectionRange(n, n);
	})), {
		inputRef: r,
		displayValue: a,
		handleChange: (e) => {
			let { value: r, selectionStart: a } = e.target;
			i.current = ro(r.slice(0, a ?? r.length)), t(Ue(r, n));
		}
	};
}, no = (e) => {
	let [t = "", ...n] = e.split("."), r = t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	return n.length > 0 ? `${r}.${n.join("")}` : r;
}, ro = (e) => e.replace(/[^\d.]/g, "").length, io = (e, t) => {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		if (n === t) return r;
		/[\d.]/.test(e.charAt(r)) && n++;
	}
	return e.length;
}, ao = S(Ea)`
  gap: 1.5rem;
  padding-right: 0.5rem;
`, oo = S.span`
  flex-shrink: 0;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  color: ${C("--privy-color-foreground")};
`, so = ({ fee: e, asset: t, estimate: n, onInfo: r }) => {
	let i = e.value ?? (n === null ? "—" : `${M(n)} ${t}`);
	/*#__PURE__*/ return (0, O.jsx)(K, {
		label: e.label,
		value: e.positive ? /*#__PURE__*/ (0, O.jsx)(co, { children: i }) : i,
		onInfo: r,
		infoLabel: `About ${e.info.title}`
	});
}, co = S.span`
  color: ${C("--privy-color-success-dark")};
`, lo = ({ paidTo: e, onInfo: t }) => /*#__PURE__*/ (0, O.jsxs)(uo, { children: [/*#__PURE__*/ (0, O.jsx)(fo, { children: e.label }), /*#__PURE__*/ (0, O.jsx)(po, {
	type: "button",
	"aria-label": `About ${e.label}`,
	onClick: () => t(e.info),
	children: /*#__PURE__*/ (0, O.jsx)(y, {
		size: 16,
		strokeWidth: 1.5,
		absoluteStrokeWidth: !0,
		"aria-hidden": "true"
	})
})] }), uo = S.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
`, fo = S.span`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${C("--privy-color-foreground-2")};
    text-align: left;
  }
`, po = S.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${C("--privy-border-radius-full")};
    background: none;
    color: ${C("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${C("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${C("--privy-shadow-focus-ring")};
  }
`, mo = ({ copy: e, side: t, orderType: n, amount: r, available: i, navUsd: a, tradeTerms: o, minimumAmount: s, onAmountChange: c, onOrderTypeChange: l, onReview: u, onRetryBalance: d, onBack: f, onClose: p }) => {
	let { infoSheet: m, showInfo: h } = qi();
	if (m) return m;
	let { fee: g } = e, ee = Et({
		amount: r,
		available: i,
		asset: e.sendAsset,
		minimum: s
	}), _ = i.status === "ready" ? Dt(i.value) : "—", v = i.status === "error", y = Nt({
		tradeTerms: o,
		side: t,
		orderType: n
	}), b = kt({
		side: t,
		orderType: n,
		amount: r,
		navUsd: a,
		terms: y
	});
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showBack: !0,
		onBack: f,
		showClose: !0,
		onClose: p,
		icon: e.icon,
		title: e.amount.title,
		subtitle: e.amount.subtitle,
		primaryCta: v ? {
			label: "Try again",
			onClick: d
		} : {
			label: e.amount.cta,
			onClick: u,
			disabled: !Ot({
				amount: r,
				available: i,
				minimum: s
			})
		},
		children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [
			/*#__PURE__*/ (0, O.jsx)(eo, {
				id: "tmmf-trade-amount",
				label: "Amount",
				hint: `Balance: ${_} ${e.sendAsset}`,
				value: r,
				onChange: c,
				suffix: e.sendAsset,
				decimals: 6,
				error: ee,
				autoFocus: !0
			}),
			v ? /*#__PURE__*/ (0, O.jsx)(He, {
				role: "alert",
				children: "We could not read your balance. Try again."
			}) : null,
			/*#__PURE__*/ (0, O.jsxs)(G, { children: [g ? /*#__PURE__*/ (0, O.jsx)(so, {
				fee: g,
				asset: e.receiveAsset,
				estimate: At({
					side: t,
					orderType: n,
					amount: r,
					navUsd: a,
					terms: y
				}),
				onInfo: () => h(g.info)
			}) : null, /*#__PURE__*/ (0, O.jsx)(K, {
				label: "You receive",
				value: b === null ? "—" : `${M(b)} ${e.receiveAsset}`,
				onInfo: () => h(e.info.receive)
			})] }),
			/*#__PURE__*/ (0, O.jsxs)(ho, { children: [/*#__PURE__*/ (0, O.jsxs)(go, { children: [/*#__PURE__*/ (0, O.jsx)(_o, { children: e.amount.instantLabel }), /*#__PURE__*/ (0, O.jsx)(vo, { children: e.amount.instantDescription })] }), /*#__PURE__*/ (0, O.jsx)(ot, {
				checked: n === "secondary",
				onChange: (e) => l(e ? "secondary" : "primary"),
				"aria-label": e.amount.instantLabel
			})] }),
			/*#__PURE__*/ (0, O.jsx)(lo, {
				paidTo: e.paidTo,
				onInfo: h
			}),
			/*#__PURE__*/ (0, O.jsx)(Zr, { collapsible: e.collapsibleDisclosures })
		] })
	});
}, ho = S.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.25rem 0;
  text-align: left;
`, go = S.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`, _o = S.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${C("--privy-color-foreground")};
`, vo = S.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${C("--privy-color-foreground-2")};
`, yo = ({ copy: e, side: t, orderType: n, amount: r, navUsd: i, tradeTerms: a, navDate: o, onConfirm: s, onBack: c, onClose: l }) => {
	let { infoSheet: u, showInfo: d } = qi();
	if (u) return u;
	let { fee: f } = e, p = M(r), m = e.info.send, h = Nt({
		tradeTerms: a,
		side: t,
		orderType: n
	}), g = kt({
		side: t,
		orderType: n,
		amount: r,
		navUsd: i,
		terms: h
	});
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showBack: !0,
		onBack: c,
		showClose: !0,
		onClose: l,
		icon: x,
		title: e.confirm.title,
		subtitle: e.confirm.subtitle,
		primaryCta: {
			label: e.confirm.cta,
			onClick: s
		},
		children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [
			/*#__PURE__*/ (0, O.jsxs)(G, { children: [
				/*#__PURE__*/ (0, O.jsx)(K, {
					label: e.confirm.sendLabel,
					value: `${p} ${e.sendAsset}`,
					onInfo: m ? () => d(m(p)) : void 0
				}),
				/*#__PURE__*/ (0, O.jsx)(K, {
					label: "NAV per share",
					value: i ? N(i) : "—",
					onInfo: () => d(e.info.nav(o))
				}),
				f ? /*#__PURE__*/ (0, O.jsx)(so, {
					fee: f,
					asset: e.receiveAsset,
					estimate: At({
						side: t,
						orderType: n,
						amount: r,
						navUsd: i,
						terms: h
					}),
					onInfo: () => d(f.info)
				}) : null,
				/*#__PURE__*/ (0, O.jsx)(K, {
					label: "Settles",
					value: e.confirm.settles,
					onInfo: () => d(e.info.settles)
				}),
				/*#__PURE__*/ (0, O.jsx)(K, {
					label: "You receive",
					value: g === null ? "—" : `${M(g)} ${e.receiveAsset}`,
					onInfo: () => d(e.info.receive)
				})
			] }),
			/*#__PURE__*/ (0, O.jsx)(Y, {
				$align: t === "buy" && n === "primary" ? "center" : "left",
				children: e.confirm.disclosure
			}),
			e.confirm.showPaidTo ? /*#__PURE__*/ (0, O.jsx)(lo, {
				paidTo: e.paidTo,
				onInfo: d
			}) : null,
			/*#__PURE__*/ (0, O.jsx)(Zr, {
				confirmButtonLabel: e.confirm.cta,
				collapsible: e.collapsibleDisclosures
			})
		] })
	});
}, bo = ({ copy: e, orderFailed: t, onRetry: n, onClose: r }) => {
	let i = t ? e.error.failed : e.error.notPlaced;
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showClose: !0,
		onClose: r,
		icon: _,
		iconVariant: "error",
		title: i.title,
		subtitle: i.subtitle,
		primaryCta: {
			label: "Try again",
			onClick: n
		},
		secondaryCta: {
			label: "Close",
			onClick: r
		}
	});
}, xo = ({ copy: e, navUsd: t, amount: n, order: r, heading: i, onBack: a, onDone: o, onClose: s }) => {
	let c = I(r, { navUsd: t }), l = c.received ?? c.expectedDelivery, u = l ? M(l) : null;
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showBack: !!a,
		onBack: a,
		showClose: !0,
		onClose: s,
		icon: e.icon,
		title: i?.title ?? e.pending.title,
		subtitle: i?.subtitle ?? e.pending.subtitle,
		primaryCta: {
			label: "Done",
			onClick: o
		},
		children: /*#__PURE__*/ (0, O.jsx)(na, { items: [
			{
				title: e.pending.sentTitle,
				description: e.pending.sentDescription(n ? M(n) : "—"),
				status: c.sent ? "complete" : "incomplete"
			},
			{
				title: e.pending.settleTitle,
				description: e.pending.settleDescription,
				status: c.settled ? "complete" : "incomplete"
			},
			{
				title: e.pending.deliveredTitle,
				description: e.pending.deliveredDescription(u),
				status: c.delivered ? "complete" : "incomplete"
			}
		] })
	});
}, So = ({ copy: e }) => /*#__PURE__*/ (0, O.jsx)(J, {
	showClose: !1,
	icon: /*#__PURE__*/ (0, O.jsx)(Pr, {}),
	iconVariant: "logo",
	title: e.submitting.title,
	subtitle: e.submitting.subtitle
}), Co = ({ copy: e, amount: t, order: n, apy: r, available: i, onViewBalance: a, onDone: o }) => {
	let { infoSheet: s, showInfo: c } = qi();
	if (s) return s;
	let { received: l } = I(n), u = l ? M(l) : null;
	/*#__PURE__*/ return (0, O.jsx)(J, {
		showClose: !0,
		onClose: o,
		icon: Qe,
		iconVariant: "success",
		title: e.success.title,
		subtitle: e.success.subtitle({
			sent: M(t),
			received: u
		}),
		primaryCta: a ? {
			label: "View balance",
			onClick: a
		} : {
			label: "Done",
			onClick: o
		},
		secondaryCta: a ? {
			label: "Done",
			onClick: o
		} : void 0,
		children: /*#__PURE__*/ (0, O.jsxs)(X, { children: [/*#__PURE__*/ (0, O.jsxs)(G, { children: [
			/*#__PURE__*/ (0, O.jsx)(K, {
				label: e.success.sentLabel,
				value: `${M(t)} ${e.sendAsset}`
			}),
			/*#__PURE__*/ (0, O.jsx)(K, {
				label: e.success.receivedLabel,
				value: u ? `${u} ${e.receiveAsset}` : "—"
			}),
			e.success.lastRow === "apy" ? /*#__PURE__*/ (0, O.jsx)(K, {
				label: "Current APY",
				value: r ?? "—",
				onInfo: () => c(e.info.apy)
			}) : /*#__PURE__*/ (0, O.jsx)(K, {
				label: "Remaining balance",
				value: i.status === "ready" ? `${M(Lt(i.value, t))} ${e.sendAsset}` : "—"
			})
		] }), /*#__PURE__*/ (0, O.jsx)(Zr, { collapsible: e.collapsibleDisclosures })] })
	});
}, wo = () => {}, To = 0, Eo = (e) => ({
	email: e?.email?.address ?? e?.google?.email ?? e?.apple?.email,
	phone: e?.phone?.number
}), Do = (e) => wt(e?.seven_day_effective_yield), Oo = ({ state: e, target: t, signUpProgress: n, trade: r, balance: i, fundDetails: a, kycDraft: o, kycContact: s, canContactSupport: c, appName: l, onClose: u }) => Zt(e) ? /*#__PURE__*/ (0, O.jsx)(Ao, {
	state: e,
	fund: t.fund,
	trade: r,
	fundDetails: a,
	onBackToBalance: i ? an : void 0,
	onClose: u
}) : Mo(e) ? /*#__PURE__*/ (0, O.jsx)(jo, {
	state: e,
	fund: t.fund,
	balance: i ?? { status: "loading" },
	fundDetails: a,
	onBackToBalance: i ? an : void 0,
	onClose: u
}) : /*#__PURE__*/ (0, O.jsx)(ko, {
	state: e,
	signUpProgress: n,
	fundDetails: a,
	kycDraft: o,
	kycContact: s,
	canContactSupport: c,
	appName: l,
	onClose: u
}), ko = ({ state: e, signUpProgress: t, fundDetails: n, kycDraft: r, kycContact: i, canContactSupport: a, appName: o, onClose: s }) => {
	switch (e.step) {
		case "sign-up-intro": /*#__PURE__*/ return (0, O.jsx)(fa, {
			apy: Do(n),
			sevenDayApy: wt(n?.seven_day_yield),
			onContinue: wn,
			onClose: s
		});
		case "sign-up-requirements": /*#__PURE__*/ return (0, O.jsx)(ya, {
			onContinue: () => kn(i),
			onBack: V,
			onClose: s
		});
		case "sign-up-form": return r ? /*#__PURE__*/ (0, O.jsx)(Ma, {
			page: e.page,
			draft: r,
			errors: e.errors,
			onChange: An,
			onContinue: () => jn(),
			onBack: V,
			onClose: s
		}) : /*#__PURE__*/ (0, O.jsx)(ya, {
			onContinue: () => kn(i),
			onBack: V,
			onClose: s
		});
		case "sign-up-source-of-funds": /*#__PURE__*/ return (0, O.jsx)($a, {
			sourceOfFunds: r?.sourceOfFunds ?? null,
			error: e.error,
			onSelect: Mn,
			onContinue: () => Fn(),
			onBack: V,
			onClose: s
		});
		case "sign-up-in-review": /*#__PURE__*/ return (0, O.jsx)(da, {
			appName: o,
			progress: t,
			onDone: s
		});
		case "sign-up-approved": /*#__PURE__*/ return (0, O.jsx)(Zi, {
			apy: Do(n),
			onBuy: () => L("buy"),
			onClose: s
		});
		case "sign-up-not-approved": /*#__PURE__*/ return (0, O.jsx)(ma, {
			reasons: e.reasons,
			onContactSupport: a ? Vn : void 0,
			onClose: s
		});
		case "sign-up-action-required": /*#__PURE__*/ return (0, O.jsx)(Xi, {
			onContactSupport: a ? Vn : void 0,
			onClose: s
		});
		case "sign-up-loading": /*#__PURE__*/ return (0, O.jsx)(ba, {
			reason: "loading",
			onClose: s
		});
		case "sign-up-submitting": /*#__PURE__*/ return (0, O.jsx)(ba, {
			reason: "submitting",
			onClose: s
		});
		case "sign-up-error": /*#__PURE__*/ return (0, O.jsx)(Qi, {
			failed: e.retry,
			error: e.error,
			onRetry: Rn,
			onEditDetails: e.retry === "submit" ? In : void 0,
			onContactSupport: a ? Vn : void 0,
			onClose: s
		});
		default: return null;
	}
}, Ao = ({ state: e, fund: t, trade: n, fundDetails: r, onBackToBalance: i, onClose: a }) => {
	let o = ur({
		side: e.side,
		orderType: e.orderType,
		fund: t,
		fundDetails: r,
		order: "order" in e ? e.order : null
	});
	switch (e.step) {
		case "trade-amount": /*#__PURE__*/ return (0, O.jsx)(mo, {
			copy: o,
			side: e.side,
			orderType: e.orderType,
			amount: e.amount,
			available: n.available,
			navUsd: r?.nav_usd ?? null,
			tradeTerms: r?.trade_terms ?? null,
			minimumAmount: Tt({
				side: e.side,
				fundDetails: r
			}),
			onAmountChange: Wt,
			onOrderTypeChange: Vt,
			onReview: Gt,
			onRetryBalance: Ut,
			onBack: i ?? a,
			onClose: a
		});
		case "trade-confirm": /*#__PURE__*/ return (0, O.jsx)(yo, {
			copy: o,
			side: e.side,
			orderType: e.orderType,
			amount: e.amount,
			navUsd: r?.nav_usd ?? null,
			tradeTerms: r?.trade_terms ?? null,
			navDate: r?.nav_date ?? null,
			onConfirm: () => {
				Kt();
			},
			onBack: Yt,
			onClose: a
		});
		case "trade-submitting": /*#__PURE__*/ return (0, O.jsx)(So, { copy: o });
		case "trade-pending": /*#__PURE__*/ return (0, O.jsx)(xo, {
			copy: o,
			navUsd: r?.nav_usd ?? null,
			amount: e.amount,
			order: e.order,
			onDone: a,
			onClose: a
		});
		case "trade-success": /*#__PURE__*/ return (0, O.jsx)(Co, {
			copy: o,
			amount: e.amount,
			order: e.order,
			apy: Do(r),
			available: n.available,
			onViewBalance: tn,
			onDone: a
		});
		case "trade-error": /*#__PURE__*/ return (0, O.jsx)(bo, {
			copy: o,
			orderFailed: e.error instanceof zt && e.error.order.status === "failed",
			onRetry: Jt,
			onClose: a
		});
		default: return null;
	}
}, jo = ({ state: e, fund: t, balance: n, fundDetails: r, onBackToBalance: i, onClose: a }) => {
	switch (e.step) {
		case "balance": /*#__PURE__*/ return (0, O.jsx)(bi, {
			balance: n,
			fund: t,
			sevenDayYield: r?.seven_day_yield ?? null,
			onBuy: () => L("buy"),
			onSell: () => L("sell"),
			onShowDividends: rn,
			onCheckStatus: (e) => {
				on(e);
			},
			onRetry: () => {
				nn();
			},
			onClose: a
		});
		case "balance-dividends": /*#__PURE__*/ return (0, O.jsx)(Ii, {
			position: n.status === "ready" ? n.value : null,
			fund: t,
			sevenDayYield: r?.seven_day_yield ?? null,
			payouts: [],
			onDone: an,
			onBack: an,
			onClose: a
		});
		case "order-status": {
			let { order: n } = e, o = Mr(n, t), s = n.requested.amount;
			return n.status === "succeeded" ? /*#__PURE__*/ (0, O.jsx)(Co, {
				copy: o,
				amount: s,
				order: n,
				apy: Do(r),
				available: { status: "loading" },
				onViewBalance: i,
				onDone: i ?? a
			}) : n.status === "rejected" || n.status === "failed" ? /*#__PURE__*/ (0, O.jsx)(bo, {
				copy: o,
				orderFailed: n.status === "failed",
				onRetry: () => L(n.type === "tmmf_deposit" ? "buy" : "sell"),
				onClose: a
			}) : /*#__PURE__*/ (0, O.jsx)(xo, {
				copy: o,
				navUsd: r?.nav_usd ?? null,
				amount: s,
				order: n,
				heading: {
					title: o.status.title,
					subtitle: o.status.subtitle(p({ unixSeconds: Date.parse(n.created_at) / 1e3 }))
				},
				onBack: i,
				onDone: i ?? a,
				onClose: a
			});
		}
		default: return null;
	}
}, Mo = (e) => e.step === "balance" || e.step === "balance-dividends" || e.step === "order-status", No = { component: () => {
	let { onUserCloseViaDialogOrKeybindRef: e } = h(), t = k(), n = ee(), { user: r } = m(), i = t?.close, a = (0, D.useRef)(t?.flowId);
	a.current = t?.flowId;
	let o = !(t && (l = t.state, l.step === "trade-submitting" || l.step === "sign-up-submitting")), s = (0, D.useRef)(null), c = (0, D.useCallback)(((e) => {
		s.current = e;
	}), []);
	var l;
	(0, D.useEffect)((() => {
		e.current = i ? o ? () => s.current ? s.current() : i?.() : wo : null;
	}), [
		e,
		i,
		o
	]), (0, D.useEffect)((() => (To += 1, () => {
		--To;
		let e = a.current;
		setTimeout((() => {
			let t = k.getState();
			To === 0 && t && t.flowId === e && t.close();
		}), 0);
	})), []);
	let u = t?.state.step, d = t?.state.step === "sign-up-form" ? t.state.page : null;
	(0, D.useEffect)((() => {
		let e = document.getElementById("privy-modal-content");
		e && (e.scrollTop = 0);
	}), [
		t?.flowId,
		u,
		d
	]);
	let f = t?.flowId, p = t?.state.step === "sign-up-in-review";
	return (0, D.useEffect)((() => {
		if (!p) return;
		let e = new AbortController();
		return Bn(e.signal), () => e.abort();
	}), [f, p]), t ? t.fundLoading || t.state.step === "trade-amount" && t.trade.available.status === "loading" ? /*#__PURE__*/ (0, O.jsx)(Ji, { onClose: t.close }) : /*#__PURE__*/ (0, O.jsx)(Ki.Provider, {
		value: c,
		children: /*#__PURE__*/ (0, O.jsx)(Oo, {
			state: t.state,
			target: t.target,
			signUpProgress: t.signUpProgress,
			trade: t.trade,
			balance: t.balance,
			fundDetails: t.fundDetails,
			kycDraft: t.kycDraft,
			kycContact: Eo(r),
			canContactSupport: t.onContactSupport !== null,
			appName: n.name,
			onClose: t.close
		})
	}) : null;
} };
export { No as default };
