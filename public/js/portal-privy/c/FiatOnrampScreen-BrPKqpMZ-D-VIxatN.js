import { o as e, t } from "./rolldown-runtime-Dio7Ijwn.js";
import { n, t as r } from "./jsx-runtime-DGf0nAQJ.js";
import { _ as i, k as a } from "./user-BZiv2Qhr-HPXqvCkM.js";
import { D as o, T as s, _ as c, d as l, g as u, i as d, k as f, l as p, m, s as h, t as g, x as _, y as v } from "./use-headless-crypto-deposit-uuX95P8P-BpGun96a.js";
import { P as y, S as b, _t as x, ct as S, dt as C, ft as w, gt as T, ht as E, k as D, lt as O, mt as k, ut as A } from "./start-mfa-enrollment-DVLkqFkK-x4z7VQbO.js";
import { t as j } from "./esm-CAs-TvtG.js";
import { i as M, s as N } from "./errors-DfUuyeiY-gq4Sb4MC.js";
import { n as P, r as F, t as I } from "./SelectSourceAsset-Eni6XVru-COutcHG1.js";
import { t as ee } from "./index-CWARkn2w-nZT-QalK.js";
import { c as L, d as te, i as ne, o as re, r as R, u as ie } from "./styles-JTXu7A1M-iB-koIw3.js";
import { s as z } from "./Loader-UAZqxsnw-C--mkuMa.js";
import { t as B } from "./WarningBanner-ZZqCEtZK-CCAG8cM0.js";
import { u as ae } from "./ModalHeader-B2GufAOu-B2-nL8hN.js";
import { t as oe } from "./createLucideIcon-ywsPumye.js";
import { a as se, i as ce, n as le, r as ue, t as de } from "./user-8XWXw3Cf.js";
import { t as fe } from "./check-BWuWohDq.js";
import { t as pe } from "./x-6l1NPk2Z.js";
import { t as me } from "./lock-Dj3kek_5.js";
import { n as he, t as ge } from "./landmark-B5Gxw__E.js";
import { t as _e } from "./circle-x-Il1h_Fh_.js";
import { t as ve } from "./wallet-X8ZsupGh.js";
import { t as ye } from "./smartphone-Byi5pzc_.js";
import { t as be } from "./chevron-down-Gglq6u1n.js";
import { t as xe } from "./ConnectPhoneForm-DNo3THGd-DBvErygm.js";
import { n as Se } from "./CopyableText-CQapvaMr-D1taQMxE.js";
import { d as Ce } from "./prepareFundingModalData-Bg75AnzY-Dl0E4NPO.js";
import { t as we } from "./InfoBanner-Cb3p1z12-Cs5irCaA.js";
import { n as Te, t as Ee } from "./GooglePay-B53WnudL-C6XEnQ5r.js";
import { a as De, c as Oe, i as ke, l as Ae, r as je, s as Me, t as Ne, u as Pe } from "./use-resolve-button-type-CmrHy17d.js";
import { t as Fe } from "./react-dom-AYXXukc-.js";
import { A as Ie, C as Le, F as Re, I as ze, M as Be, N as Ve, O as He, P as Ue, R as We, T as Ge, U as Ke, b as qe, i as V, j as Je, o as Ye, p as Xe, t as H, w as Ze, x as Qe } from "./keyboard-TolTWQEP.js";
import { _ as $e, a as et, c as tt, d as nt, f as rt, g as it, h as at, i as ot, l as st, m as ct, n as U, o as lt, p as ut, r as dt, s as ft, t as pt, u as mt } from "./use-text-value-DqOxU0I0.js";
import { F as ht, M as gt, N as _t, O as vt, P as yt, S as bt, T as xt, b as St, c as Ct, d as wt, f as Tt, h as Et, j as Dt, k as Ot, m as kt, n as At, o as jt, p as Mt, s as Nt, u as Pt, w as Ft, x as It } from "./portal-YJTa2IEt.js";
import { t as Lt } from "./ScreenLayout-BQM5J6cb-BjV5lok7.js";
import { A as Rt, C as zt, D as Bt, E as Vt, F as Ht, I as Ut, L as Wt, M as Gt, N as Kt, O as qt, P as Jt, R as Yt, S as Xt, T as Zt, _ as Qt, b as $t, g as en, h as tn, j as nn, k as rn, m as an, p as on, v as sn, w as cn, x as ln, y as un, z as dn } from "./floating-ui.react-B88Lo8zn.js";
// node_modules/@headlessui/react/dist/hooks/use-by-comparator.js
var W = /* @__PURE__ */ e(n(), 1);
function fn(e, t) {
	return e !== null && t !== null && typeof e == "object" && typeof t == "object" && "id" in e && "id" in t ? e.id === t.id : e === t;
}
function pn(e = fn) {
	return (0, W.useCallback)((t, n) => {
		if (typeof e == "string") {
			let r = e;
			return t?.[r] === n?.[r];
		}
		return e(t, n);
	}, [e]);
}
// node_modules/@headlessui/react/dist/internal/frozen.js
function mn({ children: e, freeze: t }, n) {
	let r = hn(t, e);
	return (0, W.isValidElement)(r) ? (0, W.cloneElement)(r, { ref: n }) : W.createElement(W.Fragment, null, r);
}
W.forwardRef(mn);
function hn(e, t) {
	let [n, r] = (0, W.useState)(t);
	return !e && n !== t && r(t), e ? n : t;
}
// node_modules/@headlessui/react/dist/components/listbox/listbox-machine.js
var gn = Object.defineProperty, _n = (e, t, n) => t in e ? gn(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, vn = (e, t, n) => (_n(e, typeof t == "symbol" ? t : t + "", n), n), yn = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(yn || {}), bn = ((e) => (e[e.Single = 0] = "Single", e[e.Multi = 1] = "Multi", e))(bn || {}), xn = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Other = 1] = "Other", e))(xn || {}), Sn = ((e) => (e[e.OpenListbox = 0] = "OpenListbox", e[e.CloseListbox = 1] = "CloseListbox", e[e.GoToOption = 2] = "GoToOption", e[e.Search = 3] = "Search", e[e.ClearSearch = 4] = "ClearSearch", e[e.SelectOption = 5] = "SelectOption", e[e.RegisterOptions = 6] = "RegisterOptions", e[e.UnregisterOptions = 7] = "UnregisterOptions", e[e.SetButtonElement = 8] = "SetButtonElement", e[e.SetOptionsElement = 9] = "SetOptionsElement", e[e.SortOptions = 10] = "SortOptions", e[e.MarkButtonAsMoved = 11] = "MarkButtonAsMoved", e))(Sn || {});
function Cn(e, t = (e) => e) {
	let n = e.activeOptionIndex === null ? null : e.options[e.activeOptionIndex], r = St(t(e.options.slice()), (e) => e.dataRef.current.domRef.current), i = n ? r.indexOf(n) : null;
	return i === -1 && (i = null), {
		options: r,
		activeOptionIndex: i
	};
}
var wn = {
	1(e) {
		if (e.dataRef.current.disabled || e.listboxState === 1) return e;
		let t = e.buttonElement ? dt.Tracked(U(e.buttonElement)) : e.buttonPositionState;
		return {
			...e,
			activeOptionIndex: null,
			pendingFocus: { focus: et.Nothing },
			listboxState: 1,
			__demoMode: !1,
			buttonPositionState: t
		};
	},
	0(e, t) {
		if (e.dataRef.current.disabled || e.listboxState === 0) return e;
		let n = e.activeOptionIndex, { isSelected: r } = e.dataRef.current, i = e.options.findIndex((e) => r(e.dataRef.current.value));
		return i !== -1 && (n = i), {
			...e,
			frozenValue: !1,
			pendingFocus: t.focus,
			listboxState: 0,
			activeOptionIndex: n,
			__demoMode: !1,
			buttonPositionState: dt.Idle
		};
	},
	2(e, t) {
		if (e.dataRef.current.disabled || e.listboxState === 1) return e;
		let n = {
			...e,
			searchQuery: "",
			activationTrigger: t.trigger ?? 1,
			__demoMode: !1
		};
		if (t.focus === et.Nothing) return {
			...n,
			activeOptionIndex: null
		};
		if (t.focus === et.Specific) return {
			...n,
			activeOptionIndex: e.options.findIndex((e) => e.id === t.id)
		};
		if (t.focus === et.Previous) {
			let r = e.activeOptionIndex;
			if (r !== null) {
				let i = e.options[r].dataRef.current.domRef, a = lt(t, {
					resolveItems: () => e.options,
					resolveActiveIndex: () => e.activeOptionIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.options[a].dataRef.current.domRef;
					if (i.current?.previousElementSibling === t.current || t.current?.previousElementSibling === null) return {
						...n,
						activeOptionIndex: a
					};
				}
			}
		} else if (t.focus === et.Next) {
			let r = e.activeOptionIndex;
			if (r !== null) {
				let i = e.options[r].dataRef.current.domRef, a = lt(t, {
					resolveItems: () => e.options,
					resolveActiveIndex: () => e.activeOptionIndex,
					resolveId: (e) => e.id,
					resolveDisabled: (e) => e.dataRef.current.disabled
				});
				if (a !== null) {
					let t = e.options[a].dataRef.current.domRef;
					if (i.current?.nextElementSibling === t.current || t.current?.nextElementSibling === null) return {
						...n,
						activeOptionIndex: a
					};
				}
			}
		}
		let r = Cn(e), i = lt(t, {
			resolveItems: () => r.options,
			resolveActiveIndex: () => r.activeOptionIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		});
		return {
			...n,
			...r,
			activeOptionIndex: i
		};
	},
	3: (e, t) => {
		if (e.dataRef.current.disabled || e.listboxState === 1) return e;
		let n = +(e.searchQuery === ""), r = e.searchQuery + t.value.toLowerCase(), i = (e.activeOptionIndex === null ? e.options : e.options.slice(e.activeOptionIndex + n).concat(e.options.slice(0, e.activeOptionIndex + n))).find((e) => !e.dataRef.current.disabled && e.dataRef.current.textValue?.startsWith(r)), a = i ? e.options.indexOf(i) : -1;
		return a === -1 || a === e.activeOptionIndex ? {
			...e,
			searchQuery: r
		} : {
			...e,
			searchQuery: r,
			activeOptionIndex: a,
			activationTrigger: 1
		};
	},
	4(e) {
		return e.dataRef.current.disabled || e.listboxState === 1 || e.searchQuery === "" ? e : {
			...e,
			searchQuery: ""
		};
	},
	5(e) {
		return e.dataRef.current.mode === 0 ? {
			...e,
			frozenValue: !0
		} : { ...e };
	},
	6: (e, t) => {
		let n = e.options.concat(t.options), r = e.activeOptionIndex;
		if (e.pendingFocus.focus !== et.Nothing && (r = lt(e.pendingFocus, {
			resolveItems: () => n,
			resolveActiveIndex: () => e.activeOptionIndex,
			resolveId: (e) => e.id,
			resolveDisabled: (e) => e.dataRef.current.disabled
		})), e.activeOptionIndex === null) {
			let { isSelected: t } = e.dataRef.current;
			if (t) {
				let e = n.findIndex((e) => t?.(e.dataRef.current.value));
				e !== -1 && (r = e);
			}
		}
		return {
			...e,
			options: n,
			activeOptionIndex: r,
			pendingFocus: { focus: et.Nothing },
			pendingShouldSort: !0
		};
	},
	7: (e, t) => {
		let n = e.options, r = [], i = new Set(t.options);
		for (let [e, t] of n.entries()) if (i.has(t.id) && (r.push(e), i.delete(t.id), i.size === 0)) break;
		if (r.length > 0) {
			n = n.slice();
			for (let e of r.reverse()) n.splice(e, 1);
		}
		return {
			...e,
			options: n,
			activationTrigger: 1
		};
	},
	8: (e, t) => e.buttonElement === t.element ? e : {
		...e,
		buttonElement: t.element
	},
	9: (e, t) => e.optionsElement === t.element ? e : {
		...e,
		optionsElement: t.element
	},
	10: (e) => e.pendingShouldSort ? {
		...e,
		...Cn(e),
		pendingShouldSort: !1
	} : e,
	11(e) {
		return e.buttonPositionState.kind === "Tracked" ? {
			...e,
			buttonPositionState: dt.Moved
		} : e;
	}
}, Tn = class e extends yt {
	constructor(e) {
		super(e), vn(this, "actions", {
			onChange: (e) => {
				let { onChange: t, compare: n, mode: r, value: i } = this.state.dataRef.current;
				return He(r, {
					0: () => t?.(e),
					1: () => {
						let r = i.slice(), a = r.findIndex((t) => n(t, e));
						return a === -1 ? r.push(e) : r.splice(a, 1), t?.(r);
					}
				});
			},
			registerOption: ht(() => {
				let e = [], t = /* @__PURE__ */ new Set();
				return [(n, r) => {
					t.has(r) || (t.add(r), e.push({
						id: n,
						dataRef: r
					}));
				}, () => (t.clear(), this.send({
					type: 6,
					options: e.splice(0)
				}))];
			}),
			unregisterOption: ht(() => {
				let e = [];
				return [(t) => e.push(t), () => {
					this.send({
						type: 7,
						options: e.splice(0)
					});
				}];
			}),
			goToOption: ht(() => {
				let e = null;
				return [(t, n) => {
					e = {
						type: 2,
						...t,
						trigger: n
					};
				}, () => e && this.send(e)];
			}),
			closeListbox: () => {
				this.send({ type: 1 });
			},
			openListbox: (e) => {
				this.send({
					type: 0,
					focus: e
				});
			},
			selectActiveOption: () => {
				var e;
				if (this.state.activeOptionIndex !== null) {
					let { dataRef: e } = this.state.options[this.state.activeOptionIndex];
					this.actions.selectOption(e.current.value);
				} else this.state.dataRef.current.mode === 0 && (this.actions.closeListbox(), (e = this.state.buttonElement) == null || e.focus({ preventScroll: !0 }));
			},
			selectOption: (e) => {
				this.send({
					type: 5,
					value: e
				});
			},
			search: (e) => {
				this.send({
					type: 3,
					value: e
				});
			},
			clearSearch: () => {
				this.send({ type: 4 });
			},
			setButtonElement: (e) => {
				this.send({
					type: 8,
					element: e
				});
			},
			setOptionsElement: (e) => {
				this.send({
					type: 9,
					element: e
				});
			}
		}), vn(this, "selectors", {
			activeDescendantId(e) {
				var t;
				let n = e.activeOptionIndex, r = e.options;
				return n === null || (t = r[n]) == null ? void 0 : t.id;
			},
			isActive(e, t) {
				let n = e.activeOptionIndex, r = e.options;
				return n !== null && r[n]?.id === t;
			},
			hasFrozenValue(e) {
				return e.frozenValue;
			},
			shouldScrollIntoView(e, t) {
				return e.__demoMode || e.listboxState !== 0 || e.activationTrigger === 0 ? !1 : this.isActive(e, t);
			},
			didButtonMove(e) {
				return e.buttonPositionState.kind === "Moved";
			}
		}), this.on(6, () => {
			requestAnimationFrame(() => {
				this.send({ type: 10 });
			});
		});
		{
			let e = this.state.id, t = _t.get(null);
			this.disposables.add(t.on(gt.Push, (n) => {
				!t.selectors.isTop(n, e) && this.state.listboxState === 0 && this.actions.closeListbox();
			})), this.on(0, () => t.actions.push(e)), this.on(1, () => t.actions.pop(e));
		}
		this.disposables.group((e) => {
			this.on(1, (t) => {
				t.buttonElement && (e.dispose(), e.add(ot(t.buttonElement, t.buttonPositionState, () => {
					this.send({ type: 11 });
				})));
			});
		}), this.on(5, (e, t) => {
			var n;
			this.actions.onChange(t.value), this.state.dataRef.current.mode === 0 && (this.actions.closeListbox(), (n = this.state.buttonElement) == null || n.focus({ preventScroll: !0 }));
		});
	}
	static new({ id: t, __demoMode: n = !1 }) {
		return new e({
			id: t,
			dataRef: { current: {} },
			listboxState: +!n,
			options: [],
			searchQuery: "",
			activeOptionIndex: null,
			activationTrigger: 1,
			buttonElement: null,
			optionsElement: null,
			pendingShouldSort: !1,
			pendingFocus: { focus: et.Nothing },
			frozenValue: !1,
			__demoMode: n,
			buttonPositionState: dt.Idle
		});
	}
	reduce(e, t) {
		return He(t.type, wn, e, t);
	}
}, En = (0, W.createContext)(null);
function Dn(e) {
	let t = (0, W.useContext)(En);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Listbox /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, On), t;
	}
	return t;
}
function On({ id: e, __demoMode: t = !1 }) {
	let n = (0, W.useMemo)(() => Tn.new({
		id: e,
		__demoMode: t
	}), []);
	return jt(() => n.dispose()), n;
}
// node_modules/@headlessui/react/dist/components/listbox/listbox.js
var kn = /* @__PURE__ */ e(Fe(), 1), An = (0, W.createContext)(null);
An.displayName = "ListboxDataContext";
function jn(e) {
	let t = (0, W.useContext)(An);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Listbox /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, jn), t;
	}
	return t;
}
var Mn = W.Fragment;
function Nn(e, t) {
	let n = (0, qe.useId)(), r = Ie(), { value: i, defaultValue: a, form: o, name: s, onChange: c, by: l, invalid: u = !1, disabled: d = r || !1, horizontal: f = !1, multiple: p = !1, __demoMode: m = !1, ...h } = e, g = f ? "horizontal" : "vertical", _ = Ye(t), v = ce(a), [y = p ? [] : void 0, b] = se(i, c, v), x = On({
		id: n,
		__demoMode: m
	}), S = (0, W.useRef)({
		static: !1,
		hold: !1
	}), C = (0, W.useRef)(/* @__PURE__ */ new Map()), w = pn(l), T = (0, W.useCallback)((e) => He(E.mode, {
		[bn.Multi]: () => y.some((t) => w(t, e)),
		[bn.Single]: () => w(y, e)
	}), [y]), E = Je({
		value: y,
		disabled: d,
		invalid: u,
		mode: p ? bn.Multi : bn.Single,
		orientation: g,
		onChange: b,
		compare: w,
		isSelected: T,
		optionsPropsRef: S,
		listRef: C
	});
	Ue(() => {
		x.state.dataRef.current = E;
	}, [E]);
	let D = Dt(x, (e) => e.listboxState), O = _t.get(null), k = Dt(O, (0, W.useCallback)((e) => O.selectors.isTop(e, n), [O, n])), [A, j] = Dt(x, (e) => [e.buttonElement, e.optionsElement]);
	Et(k, [A, j], (e, t) => {
		x.send({ type: Sn.CloseListbox }), It(t, bt.Loose) || (e.preventDefault(), A?.focus());
	});
	let M = Je({
		open: D === yn.Open,
		disabled: d,
		invalid: u,
		value: y
	}), [N, P] = ke({ inherit: !0 }), F = { ref: _ }, I = (0, W.useCallback)(() => {
		if (v !== void 0) return b?.(v);
	}, [b, v]), ee = Le();
	return W.createElement(P, {
		value: N,
		props: { htmlFor: A?.id },
		slot: {
			open: D === yn.Open,
			disabled: d
		}
	}, W.createElement(ft, null, W.createElement(En.Provider, { value: x }, W.createElement(An.Provider, { value: E }, W.createElement(Nt, { value: He(D, {
		[yn.Open]: Ct.Open,
		[yn.Closed]: Ct.Closed
	}) }, s != null && y != null && W.createElement(le, {
		disabled: d,
		data: { [s]: y },
		form: o,
		onReset: I
	}), ee({
		ourProps: F,
		theirProps: h,
		slot: M,
		defaultTag: Mn,
		name: "Listbox"
	}))))));
}
var Pn = "button";
function Fn(e, t) {
	let n = (0, qe.useId)(), r = Me(), i = jn("Listbox.Button"), a = Dn("Listbox.Button"), { id: o = r || `headlessui-listbox-button-${n}`, disabled: s = i.disabled || !1, autoFocus: c = !1, ...l } = e, u = Ye(t, tt(), a.actions.setButtonElement), d = nt(), [f, p, m] = Dt(a, (e) => [
		e.listboxState,
		e.buttonElement,
		e.optionsElement
	]), h = f === yn.Open;
	ct(h, {
		trigger: p,
		action: (0, W.useCallback)((e) => {
			if (p != null && p.contains(e.target)) return at.Ignore;
			let t = e.target.closest("[role=\"option\"]:not([data-disabled])");
			return Xe(t) ? at.Select(t) : m != null && m.contains(e.target) ? at.Ignore : at.Close;
		}, [p, m]),
		close: a.actions.closeListbox,
		select: a.actions.selectActiveOption
	});
	let g = Be((e) => {
		switch (e.key) {
			case H.Enter:
				ue(e.currentTarget);
				break;
			case H.Space:
			case H.ArrowDown:
				e.preventDefault(), a.actions.openListbox({ focus: i.value ? et.Nothing : et.First });
				break;
			case H.ArrowUp: e.preventDefault(), a.actions.openListbox({ focus: i.value ? et.Nothing : et.Last });
		}
	}), _ = Be((e) => {
		switch (e.key) {
			case H.Space: e.preventDefault();
		}
	}), v = it((e) => {
		var t;
		a.state.listboxState === yn.Open ? ((0, kn.flushSync)(() => a.actions.closeListbox()), (t = a.state.buttonElement) == null || t.focus({ preventScroll: !0 })) : (e.preventDefault(), a.actions.openListbox({ focus: et.Nothing }));
	}), y = Be((e) => e.preventDefault()), b = je([o]), x = V(), { isFocusVisible: S, focusProps: C } = Pe({ autoFocus: c }), { isHovered: w, hoverProps: T } = Ae({ isDisabled: s }), { pressed: E, pressProps: D } = Oe({ disabled: s }), O = Je({
		open: f === yn.Open,
		active: E || f === yn.Open,
		disabled: s,
		invalid: i.invalid,
		value: i.value,
		hover: w,
		focus: S,
		autofocus: c
	}), k = Dt(a, (e) => e.listboxState === yn.Open), A = Ze(d(), {
		ref: u,
		id: o,
		type: Ne(e, p),
		"aria-haspopup": "listbox",
		"aria-controls": m?.id,
		"aria-expanded": k,
		"aria-labelledby": b,
		"aria-describedby": x,
		disabled: s || void 0,
		autoFocus: c,
		onKeyDown: g,
		onKeyUp: _,
		onKeyPress: y
	}, v, C, T, D);
	return Le()({
		ourProps: A,
		theirProps: l,
		slot: O,
		defaultTag: Pn,
		name: "Listbox.Button"
	});
}
var In = (0, W.createContext)(!1), Ln = "div", Rn = Qe.RenderStrategy | Qe.Static;
function zn(e, t) {
	let n = (0, qe.useId)(), { id: r = `headlessui-listbox-options-${n}`, anchor: i, portal: a = !1, modal: o = !0, transition: s = !1, ...c } = e, l = rt(i), [u, d] = (0, W.useState)(null);
	l && (a = !0);
	let f = jn("Listbox.Options"), p = Dn("Listbox.Options"), [m, h, g, _] = Dt(p, (e) => [
		e.listboxState,
		e.buttonElement,
		e.optionsElement,
		e.__demoMode
	]), v = kt(h), y = kt(g), b = Pt(), [x, S] = wt(s, u, b === null ? m === yn.Open : (b & Ct.Open) === Ct.Open);
	vt(x, h, p.actions.closeListbox);
	let C = !_ && o && m === yn.Open;
	Mt(C, y);
	let w = !_ && o && m === yn.Open;
	Ot(w, { allowed: (0, W.useCallback)(() => [h, g], [h, g]) });
	let T = !Dt(p, p.selectors.didButtonMove) && x, E = hn(Dt(p, p.selectors.hasFrozenValue) && !e.static, f.value), D = (0, W.useCallback)((e) => f.compare(E, e), [f.compare, E]), O = Dt(p, (e) => {
		var t;
		if (l == null || !((t = l?.to) != null && t.includes("selection"))) return null;
		let n = e.options.findIndex((e) => D(e.dataRef.current.value));
		return n === -1 && (n = 0), n;
	}), k = (() => {
		if (l == null) return;
		if (O === null) return {
			...l,
			inner: void 0
		};
		let e = Array.from(f.listRef.current.values());
		return {
			...l,
			inner: {
				listRef: { current: e },
				index: O
			}
		};
	})(), [A, j] = st(k), M = mt(), N = Ye(t, l ? A : null, p.actions.setOptionsElement, d), P = Re();
	(0, W.useEffect)(() => {
		let e = g;
		e && m === yn.Open && (We(e) || e == null || e.focus({ preventScroll: !0 }));
	}, [m, g]);
	let F = Be((e) => {
		var t;
		switch (P.dispose(), e.key) {
			case H.Space: if (p.state.searchQuery !== "") return e.preventDefault(), e.stopPropagation(), p.actions.search(e.key);
			case H.Enter:
				e.preventDefault(), e.stopPropagation(), p.actions.selectActiveOption();
				break;
			case He(f.orientation, {
				vertical: H.ArrowDown,
				horizontal: H.ArrowRight
			}): return e.preventDefault(), e.stopPropagation(), p.actions.goToOption({ focus: et.Next });
			case He(f.orientation, {
				vertical: H.ArrowUp,
				horizontal: H.ArrowLeft
			}): return e.preventDefault(), e.stopPropagation(), p.actions.goToOption({ focus: et.Previous });
			case H.Home:
			case H.PageUp: return e.preventDefault(), e.stopPropagation(), p.actions.goToOption({ focus: et.First });
			case H.End:
			case H.PageDown: return e.preventDefault(), e.stopPropagation(), p.actions.goToOption({ focus: et.Last });
			case H.Escape:
				e.preventDefault(), e.stopPropagation(), (0, kn.flushSync)(() => p.actions.closeListbox()), (t = p.state.buttonElement) == null || t.focus({ preventScroll: !0 });
				return;
			case H.Tab:
				e.preventDefault(), e.stopPropagation(), (0, kn.flushSync)(() => p.actions.closeListbox()), Ft(p.state.buttonElement, e.shiftKey ? xt.Previous : xt.Next);
				break;
			default: e.key.length === 1 && (p.actions.search(e.key), P.setTimeout(() => p.actions.clearSearch(), 350));
		}
	}), I = Dt(p, (e) => e.buttonElement?.id), ee = Je({ open: m === yn.Open }), L = Ze(l ? M() : {}, {
		id: r,
		ref: N,
		"aria-activedescendant": Dt(p, p.selectors.activeDescendantId),
		"aria-multiselectable": f.mode === bn.Multi || void 0,
		"aria-labelledby": I,
		"aria-orientation": f.orientation,
		onKeyDown: F,
		role: "listbox",
		tabIndex: m === yn.Open ? 0 : void 0,
		style: {
			...c.style,
			...j,
			"--button-width": $e(x, h, !0).width
		},
		...Tt(S)
	}), te = Le(), ne = (0, W.useMemo)(() => f.mode === bn.Multi ? f : {
		...f,
		isSelected: D
	}, [f, D]);
	return W.createElement(At, {
		enabled: a ? e.static || x : !1,
		ownerDocument: v
	}, W.createElement(An.Provider, { value: ne }, te({
		ourProps: L,
		theirProps: c,
		slot: ee,
		defaultTag: Ln,
		features: Rn,
		visible: T,
		name: "Listbox.Options"
	})));
}
var Bn = "div";
function Vn(e, t) {
	let n = (0, qe.useId)(), { id: r = `headlessui-listbox-option-${n}`, disabled: i = !1, value: a, ...o } = e, s = (0, W.useContext)(In) === !0, c = jn("Listbox.Option"), l = Dn("Listbox.Option"), u = Dt(l, (e) => l.selectors.isActive(e, r)), d = c.isSelected(a), f = (0, W.useRef)(null), p = pt(f), m = Ve({
		disabled: i,
		value: a,
		domRef: f,
		get textValue() {
			return p();
		}
	}), h = Ye(t, f, (e) => {
		e ? c.listRef.current.set(r, e) : c.listRef.current.delete(r);
	}), g = Dt(l, (e) => l.selectors.shouldScrollIntoView(e, r));
	Ue(() => {
		if (g) return ze().requestAnimationFrame(() => {
			var e, t;
			(t = (e = f.current)?.scrollIntoView) == null || t.call(e, { block: "nearest" });
		});
	}, [g, f]), Ue(() => {
		if (!s) return l.actions.registerOption(r, m), () => l.actions.unregisterOption(r);
	}, [
		m,
		r,
		s
	]);
	let _ = Be((e) => {
		if (i) return e.preventDefault();
		l.actions.selectOption(a);
	}), v = Be(() => {
		if (i) return l.actions.goToOption({ focus: et.Nothing });
		l.actions.goToOption({
			focus: et.Specific,
			id: r
		});
	}), y = ut(), b = Be((e) => y.update(e)), x = Be((e) => {
		y.wasMoved(e) && (i || u && l.state.activationTrigger === xn.Pointer || l.actions.goToOption({
			focus: et.Specific,
			id: r
		}, xn.Pointer));
	}), S = Be((e) => {
		y.wasMoved(e) && (i || u && l.state.activationTrigger === xn.Pointer && l.actions.goToOption({ focus: et.Nothing }));
	}), C = Je({
		active: u,
		focus: u,
		selected: d,
		disabled: i,
		selectedOption: d && s
	}), w = s ? {} : {
		id: r,
		ref: h,
		role: "option",
		tabIndex: i === !0 ? void 0 : -1,
		"aria-disabled": i === !0 || void 0,
		"aria-selected": d,
		disabled: void 0,
		onClick: _,
		onFocus: v,
		onPointerEnter: b,
		onMouseEnter: b,
		onPointerMove: x,
		onMouseMove: x,
		onPointerLeave: S,
		onMouseLeave: S
	}, T = Le();
	return !d && s ? null : T({
		ourProps: w,
		theirProps: o,
		slot: C,
		defaultTag: Bn,
		name: "Listbox.Option"
	});
}
var Hn = W.Fragment;
function Un(e, t) {
	let { options: n, placeholder: r, ...i } = e, a = { ref: Ye(t) }, o = jn("ListboxSelectedOption"), s = Je({}), c = o.value === void 0 || o.value === null || o.mode === bn.Multi && Array.isArray(o.value) && o.value.length === 0, l = Le();
	return W.createElement(In.Provider, { value: !0 }, l({
		ourProps: a,
		theirProps: {
			...i,
			children: W.createElement(W.Fragment, null, r && c ? r : n)
		},
		slot: s,
		defaultTag: Hn,
		name: "ListboxSelectedOption"
	}));
}
var Wn = Ge(Nn), Gn = Ge(Fn), Kn = De, qn = Ge(zn), Jn = Ge(Vn), Yn = Ge(Un), Xn = Object.assign(Wn, {
	Button: Gn,
	Label: Kn,
	Options: qn,
	Option: Jn,
	SelectedOption: Yn
}), Zn = oe("building", [
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M12 6h.01",
		key: "1vi96p"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M16 6h.01",
		key: "1x0f13"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M8 6h.01",
		key: "1dz90k"
	}],
	["path", {
		d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",
		key: "cabbwy"
	}],
	["rect", {
		x: "4",
		y: "2",
		width: "16",
		height: "20",
		rx: "2",
		key: "1uxh74"
	}]
]), Qn = oe("calendar", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}]
]), $n = oe("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), er = oe("file-text", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]), tr = oe("globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		key: "13o1zl"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}]
]), nr = oe("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]), rr = oe("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), ir = oe("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
// node_modules/@base-ui/utils/formatErrorMessage.mjs
function ar(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var or = ar("https://base-ui.com/production-error", "Base UI");
// node_modules/@base-ui/utils/useControlled.mjs
function sr({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = W.useRef(e !== void 0), [a, o] = W.useState(() => t);
	return [i && e !== void 0 ? e : a, W.useCallback((e) => {
		i || o(e);
	}, [])];
}
var G = typeof document < "u" ? W.useLayoutEffect : () => {};
// node_modules/@base-ui/utils/useOnFirstRender.mjs
function cr(e) {
	let t = W.useRef(!0);
	t.current && (t.current = !1, e());
}
// node_modules/@base-ui/utils/safeReact.mjs
var lr = { ...W }, ur = {};
function dr(e, t) {
	let n = W.useRef(ur);
	return n.current === ur && (n.current = e(t)), n;
}
// node_modules/@base-ui/utils/useStableCallback.mjs
var fr = lr.useInsertionEffect, pr = fr && fr !== lr.useLayoutEffect ? fr : (e) => e();
function K(e) {
	let t = dr(mr).current;
	return t.next = e, pr(t.effect), t.trampoline;
}
function mr() {
	let e = {
		next: void 0,
		callback: hr,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function hr() {}
// node_modules/@base-ui/utils/useMergedRefs.mjs
function gr(e, t, n, r) {
	let i = dr(vr).current;
	return yr(i, e, t, n, r) && xr(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function _r(e) {
	let t = dr(vr).current;
	return br(t, e) && xr(t, e), t.callback;
}
function vr() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function yr(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function br(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function xr(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (i != null) switch (typeof i) {
					case "function": {
						let t = i(n);
						typeof t == "function" && (r[e] = t);
						break;
					}
					case "object": i.current = n;
				}
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (n != null) switch (typeof n) {
						case "function": {
							let t = r[e];
							typeof t == "function" ? t() : n(null);
							break;
						}
						case "object": n.current = null;
					}
				}
			};
		}
	};
}
// node_modules/@base-ui/utils/useValueAsRef.mjs
function Sr(e) {
	let t = dr(Cr, e).current;
	return t.next = e, G(t.effect), t;
}
function Cr(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// node_modules/@base-ui/utils/visuallyHidden.mjs
var wr = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, Tr = {
	...wr,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
}, Er = {
	...wr,
	position: "absolute"
}, Dr = /* @__PURE__ */ t(((e) => {
	var t = n();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = t.useState, o = t.useEffect, s = t.useLayoutEffect, c = t.useDebugValue;
	function l(e, t) {
		var n = t(), r = a({ inst: {
			value: n,
			getSnapshot: t
		} }), i = r[0].inst, l = r[1];
		return s(function() {
			i.value = n, i.getSnapshot = t, u(i) && l({ inst: i });
		}, [
			e,
			n,
			t
		]), o(function() {
			return u(i) && l({ inst: i }), e(function() {
				u(i) && l({ inst: i });
			});
		}, [e]), c(n), n;
	}
	function u(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !i(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : l;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), Or = /* @__PURE__ */ t(((e, t) => {
	t.exports = Dr();
})), kr = /* @__PURE__ */ t(((e) => {
	var t = n(), r = Or();
	function i(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var a = typeof Object.is == "function" ? Object.is : i, o = r.useSyncExternalStore, s = t.useRef, c = t.useEffect, l = t.useMemo, u = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, i) {
		var d = s(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = l(function() {
			function e(e) {
				if (!o) {
					if (o = !0, s = e, e = r(e), i !== void 0 && f.hasValue) {
						var t = f.value;
						if (i(t, e)) return c = t;
					}
					return c = e;
				}
				if (t = c, a(s, e)) return t;
				var n = r(e);
				return i !== void 0 && i(t, n) ? (s = e, t) : (s = e, c = n);
			}
			var o = !1, s, c, l = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, l === null ? void 0 : function() {
				return e(l());
			}];
		}, [
			t,
			n,
			r,
			i
		]);
		var p = o(e, d[0], d[1]);
		return c(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), u(p), p;
	};
})), Ar = /* @__PURE__ */ t(((e, t) => {
	t.exports = kr();
})), jr = 19;
function Mr(e) {
	return jr >= e;
}
// node_modules/@base-ui/utils/fastHooks.mjs
var Nr = [], Pr = void 0;
function Fr() {
	return Pr;
}
function Ir(e) {
	Nr.push(e);
}
// node_modules/@base-ui/utils/store/useStore.mjs
var Lr = Or(), Rr = Ar(), zr = Mr(19) ? Hr : Ur;
function Br(e, t, n, r, i) {
	return zr(e, t, n, r, i);
}
function Vr(e, t, n, r, i) {
	let a = W.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, Lr.useSyncExternalStore)(e.subscribe, a, a);
}
Ir({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, Lr.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function Hr(e, t, n, r, i) {
	let a = Fr();
	if (!a) return Vr(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], s.store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i))) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
}
function Ur(e, t, n, r, i) {
	return (0, Rr.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/@base-ui/utils/store/Store.mjs
var Wr = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return Br(this, e, t, n, r);
	}
};
// node_modules/@base-ui/utils/empty.mjs
function Gr() {}
var Kr = Object.freeze([]), qr = Object.freeze({}), Jr = class extends Wr {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		W.useDebugValue(e);
		let n = this;
		G(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		G(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		G(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		W.useDebugValue(e);
		let n = this, r = t !== void 0;
		G(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		return (0, this.selectors[e])(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return W.useDebugValue(e), Br(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		W.useDebugValue(e);
		let n = K(t ?? Gr);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = W.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
};
// node_modules/@base-ui/utils/mergeCleanups.mjs
function Yr(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/@base-ui/utils/owner.mjs
function Xr(e) {
	return e?.ownerDocument || document;
}
// node_modules/@base-ui/utils/addEventListener.mjs
function Zr(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/@base-ui/utils/useForcedRerendering.mjs
function Qr() {
	let [, e] = W.useState({});
	return W.useCallback(() => {
		e({});
	}, []);
}
// node_modules/@base-ui/utils/useOnMount.mjs
function $r(e) {
	W.useEffect(e, Kr);
}
// node_modules/@base-ui/utils/useAnimationFrame.mjs
var ei = null;
globalThis.requestAnimationFrame;
var ti = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), ni = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return ti.request(e);
	}
	static cancel(e) {
		return ti.cancel(e);
	}
	currentId = ei;
	request(e) {
		this.cancel(), this.currentId = ti.request(() => {
			this.currentId = ei, e();
		});
	}
	cancel = () => {
		this.currentId !== ei && (ti.cancel(this.currentId), this.currentId = ei);
	};
	disposeEffect = () => this.cancel;
};
function ri() {
	let e = dr(ni.create).current;
	return $r(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/useTimeout.mjs
var ii = 0, ai = class e {
	static create() {
		return new e();
	}
	currentId = ii;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = ii, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== ii;
	}
	clear = () => {
		this.currentId !== ii && (clearTimeout(this.currentId), this.currentId = ii);
	};
	disposeEffect = () => this.clear;
};
function oi() {
	let e = dr(ai.create).current;
	return $r(e.disposeEffect), e;
}
// node_modules/@base-ui/utils/platform/shared.mjs
function si() {
	return typeof navigator > "u" ? {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	} : {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}
var { userAgent: ci, platform: li, maxTouchPoints: ui } = si(), di = ci.toLowerCase(), fi = li.toLowerCase(), pi = /^i(os$|p)/.test(fi) || fi === "macintel" && ui > 1, mi = "android", hi = fi === mi || di.includes(mi), gi = !pi && fi.startsWith("mac");
fi.startsWith("win"), !hi && /^(linux|chrome os)/.test(fi);
var _i = gi || pi, vi = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), yi = !vi && di.includes("firefox");
!vi && di.includes("chrom");
// node_modules/@base-ui/utils/platform/screen-reader.mjs
var bi = _i, xi = /jsdom|happydom/.test(di);
// node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function Si(e) {
	e.preventDefault(), e.stopPropagation();
}
function Ci(e) {
	return "nativeEvent" in e;
}
function wi(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : hi && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Ti(e) {
	return xi ? !1 : !hi && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (hi || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function Ei(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function Di(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/@base-ui/utils/shadowDom.mjs
function Oi(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function q(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && dn(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function ki(e, t) {
	let n = e;
	for (; n;) {
		if (Jt(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (dn(n) ? n.host : null);
	}
	return null;
}
function Ai(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var ji = "data-base-ui-focusable", Mi = "ArrowLeft", Ni = "ArrowRight", Pi = "ArrowUp", Fi = "ArrowDown", Ii = "data-starting-style", Li = "data-ending-style", Ri = { [Ii]: "" }, zi = { [Li]: "" }, Bi = { transitionStatus(e) {
	return e === "starting" ? Ri : e === "ending" ? zi : null;
} }, Vi = "data-open", Hi = "data-closed", Ui = "data-anchor-hidden", Wi = "data-popup-open", Gi = "data-pressed", Ki = {
	[Wi]: "",
	[Gi]: ""
}, qi = { [Vi]: "" }, Ji = { [Hi]: "" }, Yi = { [Ui]: "" }, Xi = { open(e) {
	return e ? Ki : null;
} }, Zi = {
	open(e) {
		return e ? qi : Ji;
	},
	anchorHidden(e) {
		return e ? Yi : null;
	}
};
({
	...Zi,
	...Bi
});
// node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Qi(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function $i(e) {
	return e.matches("html,body");
}
function ea(e) {
	return Ht(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function ta(e) {
	return e ? e.getAttribute("role") === "combobox" && ea(e) : !1;
}
function na(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function J(e, t, n, r) {
	let i = !1, a = !1, o = r ?? qr;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
function ra(e, t, n) {
	let r = n ?? qr;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
// node_modules/@base-ui/react/internals/reason-parts.mjs
var ia = "none", aa = "trigger-press", oa = "outside-press", sa = "item-press", ca = "close-press", la = "input-change", ua = "input-clear", da = "input-press", fa = "focus-out", pa = "escape-key", ma = "list-navigation", ha = "keyboard", ga = "pointer", _a = "imperative-action", Y = r(), va = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let [n, r] = W.useState();
	G(() => {
		bi && vi && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ (0, Y.jsx)("span", {
		...e,
		ref: t,
		style: Tr,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
});
// node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
function ya(e, t, n) {
	return Math.floor(e / t) !== n;
}
function ba(e, t) {
	return t < 0 || t >= e.length;
}
function xa(e, t) {
	return wa(e.current, { disabledIndices: t });
}
function Sa(e, t) {
	return wa(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function Ca(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => wa(e, {
		startingIndex: t,
		decrement: r,
		disabledIndices: o
	}), u, d = !1;
	if (!i) u = r ? Math.max(s, l()) : Math.min(c, l());
	else if (r ? t <= s : t >= c) {
		let n = r ? -1 : e.length;
		a && t !== n ? u = -1 : (u = r ? c : s, d = !0);
	} else u = l();
	return {
		index: ba(e, u) ? -1 : u,
		wrapped: d
	};
}
function wa(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && Ea(e, a, r));
	return a;
}
function Ta(e, { event: t, orientation: n, loopFocus: r, onLoop: i, rtl: a, cols: o, disabledIndices: s, minIndex: c, maxIndex: l, prevIndex: u, stopEvent: d = !1 }) {
	let f = u, p;
	if (t.key === "ArrowUp" ? p = "up" : t.key === "ArrowDown" && (p = "down"), p) {
		let n = [], a = [], m = !1, h = 0;
		{
			let t = null, r = -1;
			e.forEach((e, i) => {
				if (e == null) return;
				h += 1;
				let o = ki(e, "[role=\"row\"]");
				o && (m = !0), (o !== t || r === -1) && (t = o, r += 1, n[r] = []), n[r].push(i), a[i] = r;
			});
		}
		let g = !1, _ = 0;
		if (m) for (let e of n) {
			let t = e.length;
			t > _ && (_ = t), t !== o && (g = !0);
		}
		let v = g && h < e.length, y = _ || o, b = (o) => {
			if (!g || u === -1) return;
			let c = a[u];
			if (c == null) return;
			let l = n[c].indexOf(u), d = o === "up" ? -1 : 1;
			for (let o = c + d, f = 0; f < n.length; f += 1, o += d) {
				if (o < 0 || o >= n.length) {
					if (!r || v) return;
					if (o = o < 0 ? n.length - 1 : 0, i) {
						let e = Math.min(l, n[o].length - 1), r = i(t, u, n[o][e] ?? n[o][0]);
						o = a[r] ?? o;
					}
				}
				let c = n[o];
				for (let t = Math.min(l, c.length - 1); t >= 0; --t) {
					let n = c[t];
					if (!Ea(e, n, s)) return n;
				}
			}
		}, x = (t) => {
			if (!v || u === -1) return;
			let n = u % y, i = t === "up" ? -y : y, a = l - l % y, o = Xt(l / y) + 1;
			for (let t = u - n + i, c = 0; c < o; c += 1, t += i) {
				if (t < 0 || t > l) {
					if (!r) return;
					t = t < 0 ? a : 0;
				}
				let i = Math.min(t + y - 1, l);
				for (let r = Math.min(t + n, i); r >= t; --r) if (!Ea(e, r, s)) return r;
			}
		};
		d && Si(t);
		let S = b(p) ?? x(p);
		if (S !== void 0) f = S;
		else if (u === -1) f = p === "up" ? l : c;
		else if (f = wa(e, {
			startingIndex: u,
			amount: y,
			decrement: p === "up",
			disabledIndices: s
		}), r) {
			if (p === "up" && (u - y < c || f < 0)) {
				let e = u % y, n = l % y, r = l - (n - e);
				f = n === e ? l : n > e ? r : r - y, i && (f = i(t, u, f));
			}
			p === "down" && u + y > l && (f = wa(e, {
				startingIndex: u % y - y,
				amount: y,
				disabledIndices: s
			}), i && (f = i(t, u, f)));
		}
		ba(e, f) && (f = u);
	}
	if (n === "both") {
		let n = Xt(u / o);
		t.key === (a ? "ArrowLeft" : "ArrowRight") && (d && Si(t), u % o === o - 1 ? r && (f = wa(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = wa(e, {
			startingIndex: u,
			disabledIndices: s
		}), r && ya(f, o, n) && (f = wa(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), ya(f, o, n) && (f = u)), t.key === (a ? "ArrowRight" : "ArrowLeft") && (d && Si(t), u % o === 0 ? r && (f = wa(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = wa(e, {
			startingIndex: u,
			decrement: !0,
			disabledIndices: s
		}), r && ya(f, o, n) && (f = wa(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), ya(f, o, n) && (f = u));
		let c = Xt(l / o) === n;
		ba(e, f) && (r && c ? (f = t.key === (a ? "ArrowRight" : "ArrowLeft") ? l : wa(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : f = u);
	}
	return f;
}
function Ea(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !Oa(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function Da(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Oa(e, t = e ? rn(e) : null) {
	return !e || !e.isConnected || !t || Da(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var ka = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Aa(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return dn(n) ? n.host : null;
}
function ja(e) {
	for (let t of Array.from(e.children)) if (Rt(t) === "summary") return t;
	return null;
}
function Ma(e, t) {
	let n = ja(t);
	return !!n && (e === n || q(n, e));
}
function Na(e) {
	let t = e ? Rt(e) : "";
	return e != null && e.matches(ka) && (t !== "summary" || e.parentElement != null && Rt(e.parentElement) === "details" && ja(e.parentElement) === e) && (t !== "details" || ja(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Pa(e) {
	if (!Na(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Aa(t)) {
		let n = t !== e, r = Rt(t) === "slot";
		if (t.hasAttribute("inert") || n && Rt(t) === "details" && !t.open && !Ma(e, t) || t.hasAttribute("hidden") || !r && !Fa(t, n)) return !1;
	}
	return !0;
}
function Fa(e, t) {
	let n = rn(e);
	return t ? n.display !== "none" : Oa(e, n);
}
function Ia(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = Rt(e);
		if (t === "details" || t === "audio" || t === "video" || Ht(e) && e.isContentEditable) return 0;
	}
	return t;
}
function La(e) {
	if (Rt(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Ra(e, t) {
	let n = La(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = La(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = La(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function za(e) {
	if (Ht(e) && Rt(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return Ht(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Ba(e, t) {
	za(e).forEach((e) => {
		Na(e) && t.push(e), Ba(e, t);
	});
}
function Va(e, t, n) {
	za(e).forEach((e) => {
		Ht(e) && e.matches(t) && n.push(e), Va(e, t, n);
	});
}
function Ha(e) {
	return Pa(e) && Ia(e) >= 0;
}
function Ua(e) {
	let t = [];
	return Ba(e, t), t.filter(Pa);
}
function Wa(e) {
	let t = Ua(e);
	return t.filter((e) => Ia(e) >= 0 && Ra(e, t));
}
function Ga(e, t) {
	let n = Wa(e), r = n.length;
	if (r === 0) return;
	let i = Oi(Xr(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function Ka(e) {
	return Ga(Xr(e).body, 1) || e;
}
function qa(e) {
	return Ga(Xr(e).body, -1) || e;
}
function Ja(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !q(n, r);
}
function Ya(e) {
	Wa(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function Xa(e) {
	let t = [];
	Va(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function Za(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...Za(e, t.id, n)]);
}
function Qa(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function $a(e) {
	return `data-base-ui-${e}`;
}
// node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var eo = 0;
function to(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(eo);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), Gr;
	let o = requestAnimationFrame(a);
	return eo = o, () => {
		eo === o && (cancelAnimationFrame(o), eo = 0);
	};
}
// node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var no = "data-base-ui-inert", ro = /* @__PURE__ */ new WeakMap(), io = /* @__PURE__ */ new WeakSet(), ao = /* @__PURE__ */ new WeakMap(), oo = 0;
function so(e) {
	return e ? dn(e) ? e.host : so(e.parentNode) : null;
}
var co = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = so(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), lo = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, uo = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			Rt(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function fo(e, t, n, { mark: r = !0 }) {
	let i = co(t, e), a = r ? uo(t, lo(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = co(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		uo(t, lo(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (ro.get(e) || 0) + 1;
			ro.set(e, r), o.push(e), r === 1 && n && io.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = (ao.get(e) || 0) + 1;
		ao.set(e, t), s.push(e), t === 1 && e.setAttribute(no, "");
	}), oo += 1, () => {
		o.forEach((e) => {
			let t = (ro.get(e) || 0) - 1;
			ro.set(e, t), t || (io.has(e) || e.removeAttribute("aria-hidden"), io.delete(e));
		}), r && s.forEach((e) => {
			let t = (ao.get(e) || 0) - 1;
			ao.set(e, t), t || e.removeAttribute(no);
		}), --oo, oo || (ro = /* @__PURE__ */ new WeakMap(), io = /* @__PURE__ */ new WeakSet(), ao = /* @__PURE__ */ new WeakMap());
	};
}
function po(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t;
	return fo(e, Xr(e[0]).body, n, { mark: r });
}
// node_modules/@base-ui/utils/useId.mjs
var mo = 0;
function ho(e, t = "mui") {
	let n = W.useRef(void 0), r = Qr(), i = e ?? n.current;
	return W.useEffect(() => {
		n.current ?? (mo += 1, n.current = `${t}-${mo}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var go = lr.useId;
function _o(e, t) {
	if (go !== void 0) {
		let n = go();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return ho(e, t);
}
// node_modules/@base-ui/utils/getReactElementRef.mjs
function vo(e) {
	if (!/*#__PURE__*/ W.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (Mr(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/@base-ui/utils/mergeObjects.mjs
function yo(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function bo(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
		} else i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
// node_modules/@base-ui/react/utils/resolveClassName.mjs
function xo(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/utils/resolveStyle.mjs
function So(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/@base-ui/react/merge-props/mergeProps.mjs
var Co = {};
function wo(e, t, n, r, i) {
	if (!n && !r && !i && !e) return Eo(t);
	let a = Eo(e);
	return t && (a = Do(a, t)), n && (a = Do(a, n)), r && (a = Do(a, r)), i && (a = Do(a, i)), a;
}
function To(e) {
	if (e.length === 0) return Co;
	if (e.length === 1) return Eo(e[0]);
	let t = Eo(e[0]);
	for (let n = 1; n < e.length; n += 1) t = Do(t, e[n]);
	return t;
}
function Eo(e) {
	return jo(e) ? { ...e(Co) } : Oo(e);
}
function Do(e, t) {
	return jo(t) ? t(e) : ko(e, t);
}
function Oo(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Ao(e, n) && (t[e] = No(n));
	}
	return t;
}
function ko(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = yo(e.style, r);
				break;
			case "className":
				e[n] = Fo(e.className, r);
				break;
			default: e[n] = Ao(n, r) ? Mo(e[n], r) : r;
		}
	}
	return e;
}
function Ao(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function jo(e) {
	return typeof e == "function";
}
function Mo(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (Io(r)) {
			let i = r;
			Po(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : No(t) : e;
}
function No(e) {
	return e && ((...t) => {
		let n = t[0];
		return Io(n) && Po(n), e(...t);
	});
}
function Po(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function Fo(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function Io(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/@base-ui/react/internals/useRenderElement.mjs
function Lo(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = Vo(r));
	let i = Ro(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? qr;
	return Ho(e, r, i, a);
}
function Ro(e, t, n) {
	let { className: r, style: i } = e, { state: a = qr, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? xo(r, a) : void 0, d = l ? So(i, a) : void 0, f = l ? bo(a, c) : qr, p = l && s ? zo(s) : void 0, m = l ? yo(f, p) ?? {} : qr;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? _r([
		m.ref,
		vo(n),
		...o
	]) : gr(m.ref, vo(n), o) : gr(null, null)), l ? (u !== void 0 && (m.className = Fo(m.className, u)), d !== void 0 && (m.style = yo(m.style, d)), m) : qr;
}
function zo(e) {
	return Array.isArray(e) ? To(e) : wo(void 0, e);
}
var Bo = Symbol.for("react.lazy");
function Vo(e) {
	if (e?.$$typeof !== Bo) return e;
	let t = W.Children.toArray(e)[0];
	return /*#__PURE__*/ W.isValidElement(t) ? t : e;
}
function Ho(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = wo(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ W.cloneElement(t, e);
	}
	return Uo(e, n);
}
function Uo(e, t) {
	return e === "button" ? /*#__PURE__*/ (0, W.createElement)("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ (0, W.createElement)("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ W.createElement(e, t);
}
// node_modules/@base-ui/react/internals/constants.mjs
var Wo = { style: { transition: "none" } }, Go = { fallbackAxisSide: "none" }, Ko = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, qo = /*#__PURE__*/ W.createContext(null), Jo = () => W.useContext(qo), Yo = $a("portal");
function Xo(e = {}) {
	let { ref: t, container: n, componentProps: r = qr, elementProps: i } = e, a = _o(), o = Jo()?.portalNode, [s, c] = W.useState(null), [l, u] = W.useState(null), d = K((e) => {
		e !== null && u(e);
	}), f = W.useRef(null);
	G(() => {
		if (n === null) {
			f.current && (f.current = null, u(null), c(null));
			return;
		}
		let e = (n && (Wt(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? f.current && (f.current = null, u(null), c(null)) : f.current !== e && (f.current = e, u(null), c(e));
	}, [n, o]);
	let p = Lo("div", r, {
		ref: [t, d],
		props: [{
			id: a,
			[Yo]: ""
		}, i]
	}), m = s && p ? /*#__PURE__*/ kn.createPortal(p, s) : null;
	return {
		node: l,
		nodeId: /*#__PURE__*/ W.isValidElement(p) ? p.props.id : void 0,
		subtree: m
	};
}
var Zo = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = Xo({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), f = W.useRef(null), p = W.useRef(null), m = W.useRef(null), h = W.useRef(null), [g, _] = W.useState(null), v = W.useRef(!1), y = g?.modal, b = g?.open, x = !!g && !g.modal && g.open && !!l;
	W.useEffect(() => {
		if (!l || y) return;
		function e(e) {
			l && e.relatedTarget && Ja(e) && (e.type === "focusin" ? v.current &&= (Xa(l), !1) : (Ya(l), v.current = !0));
		}
		return Yr(Zr(l, "focusin", e, !0), Zr(l, "focusout", e, !0));
	}, [l, y]), G(() => {
		l && b === !0 && v.current && (Xa(l), v.current = !1);
	}, [b, l]);
	let S = W.useMemo(() => ({
		beforeOutsideRef: f,
		afterOutsideRef: p,
		beforeInsideRef: m,
		afterInsideRef: h,
		portalNode: l,
		setFocusManagerState: _
	}), [l]);
	return /*#__PURE__*/ (0, Y.jsxs)(W.Fragment, { children: [d, /*#__PURE__*/ (0, Y.jsxs)(qo.Provider, {
		value: S,
		children: [
			x && l && /*#__PURE__*/ (0, Y.jsx)(va, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					Ja(e, l) ? m.current?.focus() : qa(g ? g.domReference : null)?.focus();
				}
			}),
			x && l && /*#__PURE__*/ (0, Y.jsx)("span", {
				role: s,
				"aria-owns": u,
				style: Ko
			}),
			l && /*#__PURE__*/ kn.createPortal(a, l),
			x && l && /*#__PURE__*/ (0, Y.jsx)(va, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					Ja(e, l) ? h.current?.focus() : (Ka(g ? g.domReference : null)?.focus(), g?.closeOnFocusOut && g?.onOpenChange(!1, J("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function Qo() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingTree.mjs
var $o = /*#__PURE__*/ W.createContext(null), es = /*#__PURE__*/ W.createContext(null), ts = () => W.useContext($o)?.id || null, ns = (e) => {
	let t = W.useContext(es);
	return e ?? t;
};
// node_modules/@base-ui/react/utils/resolveRef.mjs
function rs(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function is(e, t) {
	let n = Kt(Ai(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (wi(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var as = 20, os = [];
function ss() {
	os = os.filter((e) => e.deref()?.isConnected);
}
function cs(e) {
	ss(), e && Rt(e) !== "body" && (os.push(new WeakRef(e)), os.length > as && (os = os.slice(-20)));
}
function ls() {
	return ss(), os[os.length - 1]?.deref();
}
function us(e) {
	return e ? Ha(e) ? e : Wa(e)[0] || e : null;
}
function ds(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = Ua(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return Ha(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function fs(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, externalTree: m, getInsideElements: h } = e, g = t.useState("open"), _ = t.useState("domReferenceElement"), v = t.useState("floatingElement"), { events: y, dataRef: b } = t.context, x = K(() => b.current.floatingContext?.nodeId), S = i === !1, C = ta(_) && S, w = Sr(i), T = Sr(a), E = Sr(o), D = Sr(u), O = Sr(g), k = ns(m), A = Jo(), j = W.useRef(!1), M = W.useRef(!1), N = W.useRef(!1), P = W.useRef(null), F = W.useRef(""), I = W.useRef(""), ee = W.useRef(null), L = W.useRef(null), te = gr(ee, p, A?.beforeInsideRef), ne = gr(L, A?.afterInsideRef), re = oi(), R = oi(), ie = ri(), z = A != null, B = na(v), ae = K((e = B) => e ? Wa(e) : []), oe = K(() => h?.().filter((e) => e != null) ?? []);
	W.useEffect(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && q(B, Oi(Xr(B))) && ae().length === 0 && !C && Si(e);
		}
		return Zr(Xr(B), "keydown", e);
	}, [
		r,
		B,
		c,
		C,
		ae
	]), W.useEffect(() => {
		if (r || !g) return;
		let e = Xr(B);
		function t() {
			N.current = !1;
		}
		function n(e) {
			let t = Ai(e), n = oe(), r = q(v, t) || q(_, t) || q(A?.portalNode, t) || n.some((e) => e === t || q(e, t));
			N.current = !r, I.current = e.pointerType || "keyboard", ki(t, "[data-base-ui-click-trigger]") && (M.current = !0, R.start(0, () => {
				M.current = !1;
			}));
		}
		function i() {
			I.current = "keyboard";
		}
		return Yr(Zr(e, "pointerdown", n, !0), Zr(e, "pointerup", t, !0), Zr(e, "pointercancel", t, !0), Zr(e, "keydown", i, !0), t);
	}, [
		r,
		v,
		_,
		B,
		g,
		A,
		R,
		oe
	]), W.useEffect(() => {
		if (r || !l) return;
		let e = Xr(B);
		function n() {
			M.current = !0, R.start(0, () => {
				M.current = !1;
			});
		}
		function i(e) {
			let t = Ai(e);
			Ha(t) && (P.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = Ai(n);
			c && r == null && a != null && q(v, a) && cs(a), queueMicrotask(() => {
				let o = x(), l = t.context.triggerElements, u = oe(), p = r?.hasAttribute($a("focus-guard")) && [
					ee.current,
					L.current,
					A?.beforeInsideRef.current,
					A?.afterInsideRef.current,
					A?.beforeOutsideRef.current,
					A?.afterOutsideRef.current,
					rs(f),
					rs(d)
				].includes(r), m = !(q(_, r) || q(v, r) || q(r, v) || q(A?.portalNode, r) || u.some((e) => e === r || q(e, r)) || l.hasMatchingElement((e) => q(e, r)) || p || k && (Za(k.nodesRef.current, o).find((e) => q(e.context?.elements.floating, r) || q(e.context?.elements.domReference, r)) || Qa(k.nodesRef.current, o).find((e) => [e.context?.elements.floating, na(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === _ && B && ds(B), s && i !== _ && !Oa(a) && Oi(e) === e.body) {
					if (Ht(B) && (B.focus(), s === "popup")) {
						ie.request(() => {
							B.focus();
						});
						return;
					}
					let e = ae(), t = P.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || B;
					Ht(n) && n.focus();
				}
				b.current.insideReactTree ? b.current.insideReactTree = !1 : (C || !c) && r && m && !M.current && (C || r !== ls()) && (j.current = !0, t.setOpen(!1, J(fa, n)));
			});
		}
		function o() {
			N.current || (b.current.insideReactTree = !0, re.start(0, () => {
				b.current.insideReactTree = !1;
			}));
		}
		let u = Ht(_) ? _ : null;
		if (v || u) return Yr(u && Zr(u, "focusout", a), u && Zr(u, "pointerdown", n), v && Zr(v, "focusin", i), v && Zr(v, "focusout", a), v && A && Zr(v, "focusout", o, !0));
	}, [
		r,
		_,
		v,
		B,
		c,
		k,
		A,
		t,
		l,
		s,
		ae,
		C,
		x,
		b,
		re,
		R,
		ie,
		d,
		f,
		oe
	]), W.useEffect(() => {
		if (r || !v || !g) return;
		let e = Array.from(A?.portalNode?.querySelectorAll(`[${$a("portal")}]`) || []), t = (k ? Qa(k.nodesRef.current, x()) : []).find((e) => ta(e.context?.elements.domReference || null))?.context?.elements.domReference, n = po([
			v,
			...e,
			ee.current,
			L.current,
			A?.beforeOutsideRef.current,
			A?.afterOutsideRef.current,
			...oe(),
			t,
			rs(f),
			rs(d),
			C ? _ : null
		].filter((e) => e != null), {
			ariaHidden: c || C,
			mark: !1
		}), i = po([v, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		g,
		r,
		_,
		v,
		c,
		A,
		C,
		k,
		x,
		d,
		f,
		oe
	]), G(() => {
		if (!g || r || !Ht(B)) return;
		F.current = "", I.current = "";
		let e = Xr(B), t = Oi(e);
		queueMicrotask(() => {
			let n = w.current, r = typeof n == "function" ? n(D.current || "") : n;
			if (r === void 0 || r === !1 || q(B, t)) return;
			let i = null, a = () => (i ??= ae(B), i[0] || B), o;
			o = r === !0 || r === null ? a() : rs(r), o ||= a();
			let s = q(B, Oi(e)), c = b.current.openEvent, l = c?.type === "mousedown" && wi(c);
			to(o, {
				sync: l,
				preventScroll: o === B,
				shouldFocus() {
					if (!O.current) return !1;
					if (s) return !0;
					let t = Oi(e);
					return !(t !== o && q(B, t));
				}
			});
		});
	}, [
		r,
		g,
		B,
		ae,
		w,
		D,
		O,
		b
	]);
	let se = W.useRef(null);
	G(() => {
		if (r || !B) {
			se.current = null;
			return;
		}
		se.current &&= (se.current.cancelled = !0, null);
		let e = Xr(B), t = Oi(e), n = D.current == null;
		cs(t);
		function i(e) {
			if (e.open || (F.current = is(e.nativeEvent, I.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute($a("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (j.current = !0), e.reason === "outside-press") {
				if (e.nested) j.current = !1;
				else if (wi(e.nativeEvent) || Ti(e.nativeEvent)) j.current = !1;
				else {
					let e = !1;
					Xr(B).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? j.current = !1 : j.current = !0;
				}
			}
		}
		y.on("openchange", i);
		function a(e) {
			let r = T.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = _?.isConnected ? _ : null, o = t?.isConnected && Rt(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= ls() || null, typeof i == "boolean" ? s : rs(i) || s || null;
		}
		return () => {
			y.off("openchange", i);
			let t = Oi(e), n = oe(), r = q(v, t) || n.some((e) => e === t || q(e, t)) || k && Za(k.nodesRef.current, x(), !1).some((e) => q(e.context?.elements.floating, t)), o = T.current, s = F.current, c = a(s), l = { cancelled: !1 };
			se.current = l, queueMicrotask(() => {
				se.current === l && (se.current = null);
				let n = us(c), i = E.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !j.current && Ht(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				j.current = !1;
			});
		};
	}, [
		r,
		v,
		B,
		T,
		E,
		D,
		y,
		k,
		_,
		x,
		oe
	]), G(() => {
		if (!vi || g || !v) return;
		let e = Oi(Xr(v));
		Ht(e) && ea(e) && q(v, e) && e.blur();
	}, [g, v]), G(() => {
		if (!r && A) return A.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: g,
			onOpenChange: t.setOpen,
			domReference: _
		}), () => {
			A.setFocusManagerState(null);
		};
	}, [
		r,
		A,
		c,
		g,
		t,
		l,
		_
	]), G(() => {
		if (!r && B) return ds(B), () => {
			queueMicrotask(ss);
		};
	}, [r, B]);
	let ce = !r && (!c || !C) && (z || c);
	return /*#__PURE__*/ (0, Y.jsxs)(W.Fragment, { children: [
		ce && /*#__PURE__*/ (0, Y.jsx)(va, {
			"data-type": "inside",
			ref: te,
			onFocus: (e) => {
				if (c) {
					let e = ae();
					to(e[e.length - 1]);
				} else A?.portalNode && (j.current = !1, Ja(e, A.portalNode) ? Ka(_)?.focus() : rs(f ?? A.beforeOutsideRef)?.focus());
			}
		}),
		n,
		ce && /*#__PURE__*/ (0, Y.jsx)(va, {
			"data-type": "inside",
			ref: ne,
			onFocus: (e) => {
				c ? to(ae()[0]) : A?.portalNode && (l && (j.current = !0), Ja(e, A.portalNode) ? qa(_)?.focus() : rs(d ?? A.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function ps(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = aa } = t, l = e.context.dataRef, u = W.useRef(void 0), d = ri(), f = oi(), p = W.useMemo(() => {
		function t(t, n, r, i) {
			let a = J(c, n, r);
			t && i === "touch" && s > 0 ? f.start(s, () => {
				e.setOpen(!0, a);
			}) : e.setOpen(t, a);
		}
		function n(t, n, r) {
			let a = l.current.openEvent, s = e.select("domReferenceElement") !== n;
			return t && s || !t || !i ? !0 : a && (typeof o == "function" ? o() : o) ? !r(a.type) : !1;
		}
		return {
			onPointerDown(e) {
				u.current = Ei(e.pointerType, !0) && Ti(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || Ei(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), f = Ai(s), p = ea(f);
				if (p || o === "virtual") {
					t(l, s, p ? f : i.currentTarget, o);
					return;
				}
				let m = i.currentTarget;
				d.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = u.current;
				r === "mousedown" && o ? u.current = void 0 : Ei(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
			},
			onKeyDown() {
				u.current = void 0;
			}
		};
	}, [
		l,
		r,
		a,
		c,
		e,
		o,
		i,
		d,
		f,
		s
	]);
	return W.useMemo(() => n ? { reference: p } : qr, [n, p]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function ms() {
	return !1;
}
function hs(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function gs(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = ms, bubbles: s, externalTree: c } = t, l = e.useState("open"), u = e.useState("floatingElement"), { dataRef: d, events: f } = e.context, p = ns(c), m = K(typeof i == "function" ? i : () => !1), h = typeof i == "function" ? m : i, g = h !== !1, _ = K(() => a), { escapeKey: v, outsidePress: y } = hs(s), b = W.useRef(!1), x = W.useRef(!1), S = W.useRef(!1), C = W.useRef(!1), w = W.useRef(!1), T = W.useRef(""), E = W.useRef(null), D = oi(), O = oi(), k = oi(), A = K(() => {
		O.clear(), d.current.insideReactTree = !1;
	}), j = K((e) => {
		let t = d.current.floatingContext?.nodeId;
		return (p ? Za(p.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), M = K((t) => Qi(t, e.select("floatingElement")) || Qi(t, e.select("domReferenceElement"))), N = K((t) => {
		o() && e.setOpen(!1, J(aa, t.nativeEvent));
	}), P = K((t) => {
		if (!l || !n || !r || t.key !== "Escape") return;
		let i = Ci(t) ? t.nativeEvent : t;
		if (w.current || i.isComposing || !v && j("__escapeKeyBubbles")) return;
		let a = J(pa, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !v && !a.isPropagationAllowed && t.stopPropagation();
	}), F = K(() => {
		d.current.insideReactTree = !0, O.start(0, A);
	}), I = K((t) => {
		if (!l || !n || t.button !== 0) return;
		let r = Ai(t.nativeEvent);
		q(e.select("floatingElement"), r) && (b.current || (b.current = !0, x.current = !1));
	}), ee = K((e) => {
		l && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && b.current && (x.current = !0);
	});
	W.useEffect(() => {
		function e(e) {
			e.open || (C.current = !1);
		}
		return f.on("openchange", e), () => {
			f.off("openchange", e);
		};
	}, [f]), W.useEffect(() => A, [A]), W.useEffect(() => {
		if (!l || !n) return l || (C.current = !1, w.current = !1, T.current = "", E.current = null), A;
		d.current.__escapeKeyBubbles = v, d.current.__outsidePressBubbles = y;
		let t = new ai(), i = Xr(u);
		function a() {
			k.clear(), w.current = !0;
		}
		function o() {
			w.current = !0, k.start(vi ? 5 : 0, () => {
				w.current = !1;
			});
		}
		function s() {
			S.current = !0, t.start(0, () => {
				S.current = !1;
			});
		}
		function c() {
			b.current = !1, x.current = !1;
		}
		function f() {
			let e = T.current, t = e === "pen" || !e ? "mouse" : e, n = _(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function m(e) {
			let t = f();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function O(e) {
			let t = d.current.floatingContext?.nodeId, n = p && Za(p.nodesRef.current, t).some((t) => Qi(e, t.context?.elements.floating));
			return M(e) || n;
		}
		function N(n) {
			if (m(n)) {
				n.type !== "click" && !M(n) && (t.clear(), S.current = !1), A();
				return;
			}
			if (d.current.insideReactTree) {
				A();
				return;
			}
			let r = Ai(n), i = `[${$a("inert")}]`, a = Jt(r) ? r.getRootNode() : null, o = Array.from((dn(a) ? a : Xr(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => q(e, r)))) return;
			let c = Jt(r) ? r : null;
			for (; c && !Ut(c);) {
				let e = Gt(c);
				if (Ut(e) || !Jt(e)) break;
				c = e;
			}
			if (!(o.length && Jt(r) && !$i(r) && !q(r, e.select("floatingElement")) && o.every((e) => !q(c, e)))) {
				if (Ht(r) && !("touches" in n)) {
					let e = Ut(r), t = rn(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!O(n)) {
					if (f() === "intentional") {
						if (n.detail !== 0 && !wi(n) && !C.current) return;
						if (S.current) {
							t.clear(), S.current = !1;
							return;
						}
					}
					typeof h == "function" && !h(n) || j("__outsidePressBubbles") || (e.setOpen(!1, J(oa, n)), A());
				}
			}
		}
		function F(t) {
			f() === "sloppy" && t.pointerType !== "touch" && e.select("open") && n && !M(t) && N(t);
		}
		function I(t) {
			if (f() !== "sloppy" || !e.select("open") || !n || M(t)) return;
			let r = t.touches[0];
			r && (E.current = {
				startTime: Date.now(),
				startX: r.clientX,
				startY: r.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, D.start(1e3, () => {
				E.current && (E.current.dismissOnTouchEnd = !1, E.current.dismissOnMouseDown = !1);
			}));
		}
		function ee(e, t) {
			let n = Ai(e);
			if (!n) return;
			let r = Zr(n, e.type, () => {
				t(e), r();
			});
		}
		function L(e) {
			T.current = "touch", ee(e, I);
		}
		function te(e) {
			D.clear(), e.type === "pointerdown" && (e.button === 0 && (C.current = !0), T.current = e.pointerType), (e.type !== "mousedown" || !E.current || E.current.dismissOnMouseDown) && ee(e, (e) => {
				e.type === "pointerdown" ? F(e) : N(e);
			});
		}
		function ne(e) {
			if (e.type === "pointercancel" && (C.current = !1), !b.current) return;
			let n = x.current;
			c(), f() === "intentional" && (e.type === "pointercancel" ? n && s() : O(e) || (n ? s() : (typeof h != "function" || h(e)) && (t.clear(), S.current = !0, A())));
		}
		function re(e) {
			if (f() !== "sloppy" || !E.current || M(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - E.current.startX), r = Math.abs(t.clientY - E.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (E.current.dismissOnTouchEnd = !0), i > 10 && (N(e), D.clear(), E.current = null);
		}
		function R(e) {
			ee(e, re);
		}
		function ie(e) {
			f() === "sloppy" && E.current && !M(e) && (E.current.dismissOnTouchEnd && N(e), D.clear(), E.current = null);
		}
		function z(e) {
			ee(e, ie);
		}
		let B = Yr(r && Yr(Zr(i, "keydown", P), Zr(i, "compositionstart", a), Zr(i, "compositionend", o)), g && Yr(Zr(i, "click", te, !0), Zr(i, "pointerdown", te, !0), Zr(i, "pointerup", ne, !0), Zr(i, "pointercancel", ne, !0), Zr(i, "mousedown", te, !0), Zr(i, "mouseup", ne, !0), Zr(i, "touchstart", L, {
			capture: !0,
			passive: !0
		}), Zr(i, "touchmove", R, {
			capture: !0,
			passive: !0
		}), Zr(i, "touchend", z, {
			capture: !0,
			passive: !0
		})));
		return () => {
			B(), t.clear(), c(), S.current = !1;
		};
	}, [
		d,
		u,
		r,
		g,
		h,
		l,
		n,
		v,
		y,
		P,
		A,
		_,
		j,
		M,
		p,
		e,
		D,
		k
	]);
	let L = W.useMemo(() => ({
		onKeyDown: P,
		onPointerDown: N,
		onClick: N
	}), [P, N]), te = W.useMemo(() => ({
		onKeyDown: P,
		onPointerDown: ee,
		onMouseDown: ee,
		onClickCapture: F,
		onMouseDownCapture(e) {
			F(), I(e);
		},
		onPointerDownCapture(e) {
			F(), I(e);
		},
		onMouseUpCapture: F,
		onTouchEndCapture: F,
		onTouchMoveCapture: F
	}), [
		P,
		F,
		I,
		ee
	]);
	return W.useMemo(() => n ? {
		reference: L,
		floating: te,
		trigger: L
	} : {}, [
		n,
		L,
		te
	]);
}
// node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function _s(e, t = !1, n = !1, r = !1) {
	let [i, a] = W.useState(e && t ? "idle" : void 0), [o, s] = W.useState(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), G(() => {
		if (!e && o && i !== "ending" && n) {
			let e = ni.request(() => {
				a("ending");
			});
			return () => {
				ni.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), G(() => {
		if (!e || t || i === void 0) return;
		let n = ni.request(() => {
			a(void 0);
		});
		return () => {
			ni.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), G(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = ni.request(() => {
			a("idle");
		});
		return () => {
			ni.cancel(n);
		};
	}, [
		t,
		e,
		o,
		i
	]), {
		mounted: o,
		setMounted: s,
		transitionStatus: i
	};
}
// node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function vs(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== 1e400 && t?.iterations !== 1e400;
	});
}
// node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
var ys = null;
function bs(e) {
	if (!ys) {
		let e = [];
		ys = e, queueMicrotask(() => {
			ys = null, kn.flushSync(() => {
				for (let t of e) t();
			});
		});
	}
	ys.push(e);
}
function xs(e, t = !1, n = !1) {
	let r = ri();
	return K((i, a = null) => {
		r.cancel();
		let o = rs(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? bs(() => {
				a?.aborted || i();
			}) : kn.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(vs(s).map((e) => e.finished.then(Gr))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (vs(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = Ii;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
		} else r.request(l);
	});
}
// node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function Ss(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = K(a), s = xs(r, n, i);
	W.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return s(o, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		o,
		s
	]);
}
// node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
function Cs(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = K(i), { mounted: c, setMounted: l, transitionStatus: u } = _s(t, !1, !1, o), d = !t && r;
	G(() => {
		t && s(!1);
	}, [t, s]);
	let f = W.useRef(c), p = W.useRef(!1), m = Qr(), h = () => {
		f.current = !1, l(!1), a();
	};
	G(() => {
		f.current = c, p.current && (p.current = !1, !t && c && h());
	});
	let g = K(() => {
		f.current && (t ? (p.current = !0, m()) : h());
	});
	return Ss({
		enabled: c && !t && !d,
		open: t,
		ref: n,
		onComplete() {
			t || g();
		}
	}), {
		mounted: c,
		transitionStatus: u,
		preventUnmountingOnClose: d,
		forceUnmount: g
	};
}
// node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var ws = {
	tabIndex: -1,
	[ji]: ""
};
function Ts(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
// node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var Es = class {
	idMap = /* @__PURE__ */ new Map();
	add(e, t) {
		this.idMap.set(e, t);
	}
	delete(e) {
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
}, Ds = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Os = class extends Jr {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: Qo(),
			nested: n,
			triggerElements: i
		}, Ds), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && Di(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
	};
	dispatchOpenChange = (e, t) => {
		this.syncOpenEvent(e, t.event);
		let n = {
			open: e,
			reason: t.reason,
			nativeEvent: t.event,
			nested: this.context.nested,
			triggerElement: t.trigger
		};
		this.context.events.emit("openchange", n);
	};
	setOpen = (e, t) => {
		this.syncOnly || this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function ks(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = _o(), a = ts() != null, o = dr(() => new Os({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new Es(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return G(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = Jt(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
function As(e) {
	return vi && e.movementX === 0 && e.movementY === 0;
}
function js(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function Ms(e, t) {
	return js(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function Ns(e, t, n) {
	return js(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function Ps(e, t, n) {
	return js(t, n ? e === Mi : e === Ni, e === Fi);
}
function Fs(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === "Escape" : js(t, n ? e === Ni : e === Mi, e === Pi);
}
function Is(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: f = "auto", focusItemOnHover: p = !0, openOnArrowKeyDown: m = !0, disabledIndices: h = void 0, orientation: g = "vertical", triggerOrientation: _ = g, parentOrientation: v, id: y, resetOnPointerLeave: b = !0, externalTree: x, nestedReturnFocusRef: S, grid: C } = t, w = C != null, T = e.useState("open"), E = e.useState("floatingElement"), D = e.useState("domReferenceElement"), O = e.context.dataRef, k = na(E), A = ta(D), j = Sr(k), M = ts(), N = ns(x), P = W.useRef(f), F = W.useRef(o ?? -1), I = W.useRef(null), ee = W.useRef(!0), L = K((e) => {
		i(F.current === -1 ? null : F.current, e);
	}), te = W.useRef(!!E), ne = W.useRef(T), re = W.useRef(!1), R = W.useRef(!1), ie = W.useRef(null), z = Sr(h), B = Sr(T), ae = Sr(o), oe = Sr(b), se = ri(), ce = ri(), le = K(() => {
		se.cancel();
		function e(e) {
			d || (ie.current = to(e, {
				sync: re.current,
				preventScroll: !0
			}));
		}
		let t = n.current[F.current], r = R.current;
		t && e(t), (re.current ? (e) => e() : (e) => se.request(e))(() => {
			let i = n.current[F.current] || t;
			i && (t || e(i), he && (r || !ee.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	G(() => {
		O.current.orientation = g;
	}, [O, g]), G(() => {
		T || (I.current = null), T && f === "auto" || (P.current = f);
	}, [T, f]), G(() => {
		a && (T && E ? (F.current = o ?? -1, P.current && o != null && (R.current = !0, L())) : te.current && (F.current = -1, L()));
	}, [
		a,
		T,
		E,
		o,
		L
	]), G(() => {
		if (a) {
			if (!T) re.current = !1;
			else if (E) {
				if (r == null) {
					if (re.current = !1, ae.current != null) return;
					if (te.current && (F.current = -1, le()), (!ne.current || !te.current) && P.current && (I.current != null || P.current === !0 && I.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => ce.request(e) : queueMicrotask)(t), e += 1) : (F.current = I.current == null || Ns(I.current, _, u) || l ? xa(n) : Sa(n), I.current = null, L());
						};
						t();
					}
				} else ba(n.current, r) || (F.current = r, le(), R.current = !1);
			}
		}
	}, [
		a,
		T,
		E,
		r,
		ae,
		l,
		n,
		_,
		u,
		L,
		le,
		ce
	]), G(() => {
		if (!a || E || !N || d || !te.current) return;
		let e = N.nodesRef.current, t = e.find((e) => e.id === M)?.context?.elements.floating, n = Oi(Xr(D ?? t ?? null)), r = e.some((e) => e.context && q(e.context.elements.floating, n));
		t && !r && ee.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		E,
		D,
		N,
		M,
		d
	]), G(() => {
		ne.current = T, te.current = !!E;
	});
	let ue = r != null, de = K((e) => {
		if (!B.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (F.current !== t || r !== t) && (F.current = t, L(e));
	}), fe = K(() => v ?? N?.nodesRef.current.find((e) => e.id === M)?.context?.dataRef?.current.orientation), pe = K(() => xa(n, z.current)), me = K((t) => {
		if (ee.current = !1, re.current = !0, t.which === 229 || !B.current && t.currentTarget === j.current) return;
		if (l && Fs(t.key, g, u, w)) {
			Ms(t.key, fe()) || Si(t), e.setOpen(!1, J(ma, t.nativeEvent));
			let n = S?.current ?? D;
			Ht(n) && n.focus();
			return;
		}
		r != null && r !== F.current && !ba(n.current, r) && (F.current = r);
		let i = F.current, a = xa(n, h), o = Sa(n, h);
		if (A || (t.key === "Home" && (Si(t), F.current = a, L(t)), t.key === "End" && (Si(t), F.current = o, L(t))), C != null) {
			let e = C(t, F.current, n, g, c, u, h, a, o);
			if (e != null && e !== F.current && (F.current = e, L(t)), g === "both") return;
		}
		if (Ms(t.key, g)) {
			Si(t);
			let e = Oi(t.currentTarget.ownerDocument);
			if (T && !d && q(t.currentTarget, e) && !n.current.some((t) => t != null && q(t, e))) {
				F.current = Ns(t.key, g, u) ? a : o, L(t), r === F.current && le();
				return;
			}
			let { index: l, wrapped: f } = Ca(n.current, i, {
				decrement: !Ns(t.key, g, u),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: h,
				minIndex: a,
				maxIndex: o
			});
			f && (re.current = !1), F.current = l, L(t);
		}
	}), he = W.useMemo(() => ({
		onFocus(e) {
			re.current = !0, de(e);
		},
		onClick({ currentTarget: e }) {
			d || e.focus({ preventScroll: !0 });
		},
		onMouseMove(e) {
			As(e) || (re.current = !0, R.current = !1, p && de(e));
		},
		onPointerLeave(e) {
			if (!B.current || !ee.current || e.pointerType === "touch") return;
			re.current = !0;
			let t = e.relatedTarget;
			if (p && !n.current.includes(t) && oe.current && (ie.current?.(), ie.current = null, F.current = -1, L(e), !d)) {
				let e = j.current, t = Oi(Xr(e));
				e && q(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		de,
		B,
		j,
		p,
		n,
		L,
		oe,
		d
	]), ge = W.useMemo(() => d && T && ue && { "aria-activedescendant": `${y}-${r}` }, [
		d,
		T,
		ue,
		y,
		r
	]), _e = W.useMemo(() => ({
		...A ? {} : ge,
		onKeyDown(t) {
			if (t.key === "Tab" && t.shiftKey && T && !d) {
				let n = Ai(t.nativeEvent);
				if (n && !q(j.current, n)) return;
				Si(t);
				let r = J(fa, t.nativeEvent);
				e.setOpen(!1, r);
				let i = S?.current ?? D;
				!r.isCanceled && Ht(i) && i.focus();
			} else me(t);
		},
		onPointerMove(e) {
			As(e) || (ee.current = !0);
		}
	}), [
		ge,
		me,
		j,
		A,
		e,
		T,
		d,
		D,
		S
	]), ve = W.useMemo(() => {
		function t(t) {
			e.setOpen(!0, J(ma, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			f === "auto" && wi(e.nativeEvent) && (P.current = !d);
		}
		function r(e) {
			P.current = f, f === "auto" && Ti(e.nativeEvent) && (P.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				ee.current = !1;
				let i = n.key.startsWith("Arrow"), a = Ps(n.key, fe(), u), o = Ms(n.key, r ? g : _), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (d && r && (!l || ea(n.currentTarget))) return me(n);
				if (r || m || !i) {
					if (s) {
						let e = Ms(n.key, fe());
						I.current = l && e ? null : n.key;
					}
					l ? a && (Si(n), r ? (F.current = pe(), L(n), d && j.current?.focus()) : t(n)) : o && (ae.current != null && (F.current = ae.current), Si(n), !r && m ? t(n) : me(n), r && L(n));
				}
			},
			onFocus(t) {
				t.target === t.currentTarget && e.select("open") && !d && (F.current = -1, L(t));
			},
			onPointerDown: r,
			onPointerEnter: r,
			onMouseDown: n,
			onClick: n
		};
	}, [
		me,
		f,
		pe,
		l,
		L,
		e,
		m,
		g,
		_,
		fe,
		u,
		ae,
		d,
		j
	]), ye = W.useMemo(() => ({
		...ge,
		...ve
	}), [ge, ve]);
	return W.useMemo(() => a ? {
		reference: ye,
		floating: _e,
		item: he,
		trigger: ve
	} : {}, [
		a,
		ye,
		_e,
		ve,
		he
	]);
}
// node_modules/@base-ui/react/floating-ui-react/hooks/gridNavigation.mjs
function Ls(e, t, n, r, i, a, o, s, c, l = 2) {
	let u = Ta(n.current, {
		event: e,
		orientation: r,
		loopFocus: i,
		rtl: a,
		cols: l,
		disabledIndices: o,
		minIndex: s,
		maxIndex: c,
		prevIndex: t > c ? s : t,
		stopEvent: !0
	});
	return ba(n.current, u) ? void 0 : u;
}
// node_modules/@base-ui/react/utils/getHighlightReason.mjs
function Rs(e) {
	return e == null ? ia : e.type.startsWith("key") ? ha : e.type.startsWith("mouse") || e.type.startsWith("pointer") ? ga : ia;
}
// node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
var zs = /*#__PURE__*/ W.createContext(void 0), Bs = /*#__PURE__*/ W.createContext(void 0), Vs = /*#__PURE__*/ W.createContext(void 0), Hs = /*#__PURE__*/ W.createContext(!1), Us = /*#__PURE__*/ W.createContext("");
function Ws() {
	let e = W.useContext(zs);
	if (!e) throw Error(or(22));
	return e;
}
function Gs() {
	let e = W.useContext(Bs);
	if (!e) throw Error(or(23));
	return e;
}
function Ks() {
	let e = W.useContext(Vs);
	if (!e) throw Error(or(24));
	return e;
}
function qs() {
	return W.useContext(Us);
}
function Js() {
	return W.useContext(Hs);
}
// node_modules/@base-ui/utils/areArraysEqual.mjs
function Ys(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/@base-ui/react/internals/itemEquality.mjs
var Xs = (e, t) => Object.is(e, t);
function Zs(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function Qs(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !Ys(e, t, (e, t) => Zs(e, t, n)) : e !== t;
}
function $s(e, t, n) {
	return e ? e.some((e) => e !== void 0 && Zs(t, e, n)) : !1;
}
function ec(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && Zs(e, t, n)) : -1;
}
function tc(e, t) {
	if (t !== Xs) return (n) => $s(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function nc(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(tc(t, n)) : ec(e, t, n);
	return i === -1 ? null : i;
}
function rc(e, t, n, r, i, a) {
	return $s(r, t, i) ? a != null && e > a && $s(r, n[a], i) ? a : e : e === a ? nc(n, r, i, !0) : a;
}
function ic(e, t, n) {
	return e.filter((e) => !Zs(t, e, n));
}
// node_modules/@base-ui/react/internals/serializeValue.mjs
function ac(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function oc(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function sc(e) {
	return oc(e?.[0]);
}
function cc(e) {
	return sc(e) ? e.flatMap((e) => e.items) : e;
}
function lc(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (sc(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function uc(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return ac(e);
}
function dc(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? ac(e.value) : ac(e);
}
// node_modules/@base-ui/react/combobox/store.mjs
var fc = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	items: (e) => e.items,
	selectedValue: (e) => e.selectedValue,
	hasSelectionChips: (e) => {
		let t = e.selectedValue;
		return Array.isArray(t) && t.length > 0;
	},
	hasSelectedValue: (e) => {
		let { selectedValue: t, selectionMode: n } = e;
		return t == null ? !1 : n === "multiple" && Array.isArray(t) ? t.length > 0 : !0;
	},
	hasNullItemLabel: (e, t) => t ? lc(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMounted: (e) => e.forceMounted,
	inline: (e) => e.inline,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.selectedValue;
		return Array.isArray(r) ? r.some((e) => Zs(t, e, n)) : Zs(t, r, n);
	},
	transitionStatus: (e) => e.transitionStatus,
	popupProps: (e) => e.popupProps,
	listProps: (e) => e.listProps,
	inputProps: (e) => e.inputProps,
	triggerProps: (e) => e.triggerProps,
	itemRoot: (e) => e.itemRoot,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupId: (e) => e.popupId,
	triggerElement: (e) => e.triggerElement,
	inputElement: (e) => e.inputElement,
	inputGroupElement: (e) => e.inputGroupElement,
	popupSide: (e) => e.popupSide,
	openMethod: (e) => e.openMethod,
	inputInsidePopup: (e) => e.inputInsidePopup,
	inputOwnsFormValue: (e) => e.inputOwnsFormValue,
	selectionMode: (e) => e.selectionMode,
	name: (e) => e.name,
	form: (e) => e.form,
	disabled: (e) => e.disabled,
	readOnly: (e) => e.readOnly,
	required: (e) => e.required,
	grid: (e) => e.grid,
	virtualized: (e) => e.virtualized,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	modal: (e) => e.modal,
	autoHighlight: (e) => e.autoHighlight
}, pc = "data-valid", mc = "data-invalid", hc = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valid: null,
	valueMissing: !1
}, gc = {
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, _c = {
	disabled: !1,
	...gc
}, vc = { valid(e) {
	return e === null ? null : e ? { [pc]: "" } : { [mc]: "" };
} }, yc = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: hc,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: Gr,
	disabled: void 0,
	setTouched: Gr,
	setDirty: Gr,
	setFilled: Gr,
	setFocused: Gr,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: _c,
	registerFieldControl: Gr,
	validation: {
		getValidationProps: (e, t = qr) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: Gr,
		getInputControl: () => null,
		commit: async () => {},
		change: Gr
	}
}, bc = /*#__PURE__*/ W.createContext(yc);
function xc(e = !0) {
	let t = W.useContext(bc);
	if (t.setValidityData === Gr && !e) throw Error(or(28));
	return t;
}
// node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function Sc(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = xc(), s = dr(() => Symbol());
	G(() => {
		let c = s.current;
		i ? o(c, {
			controlRef: e,
			getValue: r,
			id: t,
			name: a,
			value: n
		}) : o(c, void 0);
	}, [
		e,
		i,
		r,
		t,
		a,
		o,
		s,
		n
	]), G(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// node_modules/@base-ui/react/internals/form-context/FormContext.mjs
var Cc = /*#__PURE__*/ W.createContext({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: Gr,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function wc() {
	return W.useContext(Cc);
}
// node_modules/@base-ui/react/internals/useBaseUiId.mjs
function Tc(e) {
	return _o(e, "base-ui");
}
// node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var Ec = /*#__PURE__*/ W.createContext({
	controlId: void 0,
	registerControlId: Gr,
	resetControlId: Gr,
	labelId: void 0,
	setLabelId: Gr,
	messageIds: [],
	setMessageIds: Gr,
	getDescriptionProps: (e) => e
});
function Dc() {
	return W.useContext(Ec);
}
// node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function Oc(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = Dc(), o = Tc(), s = dr(() => Symbol()), c = W.useRef(!1), l = W.useRef(!1), u = K(() => {
		c.current && i !== Gr && (c.current = !1, i(s.current, void 0));
	});
	return G(() => {
		if (!n || i === Gr) {
			u();
			return;
		}
		let e;
		if (t !== void 0) l.current = !0, e = t;
		else if (l.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? u() : (c.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		u
	]), G(() => u, [u]), (n ? r : void 0) ?? t ?? o;
}
// node_modules/@base-ui/react/combobox/root/utils/index.mjs
function kc(e) {
	return e == null ? void 0 : `${e}-popup`;
}
function Ac(e, t) {
	return (n, r) => n != null && e.contains(n, r, t);
}
// node_modules/@base-ui/utils/stringifyLocale.mjs
function jc(e) {
	return Array.isArray(e) ? e.map((e) => jc(e)).join(",") : e == null ? "" : String(e);
}
// node_modules/@base-ui/react/internals/filter.mjs
var Mc = /* @__PURE__ */ new Map();
function Nc(e = {}) {
	let { locale: t, ...n } = e, r = {
		usage: "search",
		sensitivity: "base",
		ignorePunctuation: !0,
		...n
	}, i = `${jc(t)}|${JSON.stringify(r)}`, a = Mc.get(i);
	if (a) return a;
	let o = new Intl.Collator(t, r), s = {
		contains(e, t, n) {
			if (!t) return !0;
			let r = uc(e, n);
			for (let e = 0; e <= r.length - t.length; e += 1) if (o.compare(r.slice(e, e + t.length), t) === 0) return !0;
			return !1;
		},
		startsWith(e, t, n) {
			if (!t) return !0;
			let r = uc(e, n);
			return o.compare(r.slice(0, t.length), t) === 0;
		},
		endsWith(e, t, n) {
			if (!t) return !0;
			let r = uc(e, n), i = t.length;
			return r.length >= i && o.compare(r.slice(r.length - i), t) === 0;
		}
	};
	return Mc.set(i, s), s;
}
// node_modules/@base-ui/react/combobox/root/utils/useFilter.mjs
var Pc = Nc;
// node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function Fc(e) {
	let t = W.useRef(""), n = W.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: W.useCallback((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/@base-ui/react/internals/useValueChanged.mjs
function Ic(e, t) {
	let n = W.useRef(e), r = K(t);
	G(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function Lc(e, t) {
	let { onClick: n, onPointerDown: r } = Fc(K((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (pi ? "touch" : ""));
	}));
	return W.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function Rc(e) {
	let [t, n] = W.useState(null), r = Lc(e, n);
	return Ic(e, (t) => {
		t && !e && n(null);
	}), W.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/@base-ui/react/utils/scrollable.mjs
function zc(e, t = !1) {
	let { overflowY: n } = rn(e);
	return n !== "auto" && n !== "scroll" ? !1 : t ? e.clientHeight > 0 : e.scrollHeight > e.clientHeight;
}
// node_modules/@base-ui/react/combobox/root/utils/constants.mjs
var Bc = Symbol("none"), Vc = {
	value: Bc,
	index: -1
}, Hc = /*#__PURE__*/ W.createContext(void 0);
function Uc() {
	return W.useContext(Hc)?.direction ?? "ltr";
}
// node_modules/@base-ui/react/combobox/items/itemCollection.mjs
function Wc(e, t, n) {
	let r = e.get(t);
	if (r !== void 0 || n === Xs) return r;
	for (let [r, i] of e) if (Zs(r, t, n)) return i;
}
// node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
function Gc(e) {
	let { id: t, onOpenChangeComplete: n, defaultSelectedValue: r = null, selectedValue: i, onSelectedValueChange: a, defaultInputValue: o, inputValue: s, open: c, defaultOpen: l = !1, selectionMode: u, onItemHighlighted: d, name: f, form: p, disabled: m = !1, readOnly: h = !1, required: g = !1, inputRef: _, grid: v = !1, items: y, filteredItems: b, filter: x, filterQuery: S, openOnInputClick: C = !0, autoHighlight: w = !1, keepHighlight: T = !1, highlightItemOnHover: E = !0, loopFocus: D = !0, itemToStringLabel: O, itemToStringValue: k, isItemEqualToValue: A = Xs, virtualized: j = !1, inline: M = !1, fillInputOnItemPress: N = !0, modal: P = !1, limit: F = -1, autoComplete: I = "list", formAutoComplete: ee, locale: L, submitOnItemClick: te = !1 } = e, { clearErrors: ne } = wc(), { setDirty: re, validityData: R, setFilled: ie, name: z, disabled: B, setTouched: ae, setFocused: oe, validationMode: se, validation: ce } = xc(), le = Uc(), ue = Oc({ id: t }), de = Pc({ locale: L }), fe = Array.isArray(y) ? null : y;
	if (fe && typeof fe.label != "function") throw Error(or(100));
	let pe = fe ? fe.data : y, me = fe?.value, he = me ? void 0 : pe, ge = W.useMemo(() => {
		if (!b || !me) return;
		let e = cc(b), t = e.map(me), n;
		return {
			values: t,
			findItem(r, i) {
				if (!n) {
					n = /* @__PURE__ */ new Map();
					for (let r = 0; r < t.length; r += 1) n.has(t[r]) || n.set(t[r], e[r]);
				}
				return Wc(n, r, i);
			}
		};
	}, [b, me]), _e = W.useMemo(() => fe ? (e) => fe.label(e, A, (e) => {
		let t = ge?.findItem(e, A);
		return t == null ? uc(e, O) : fe.itemLabel(t);
	}) : O, [
		fe,
		O,
		ge,
		A
	]), ve = W.useMemo(() => fe ? Object.assign((e) => fe.itemLabel(e), { selected: (e) => uc(e, _e) }) : O, [
		fe,
		_e,
		O
	]);
	function ye(e) {
		return uc(e, _e);
	}
	let [be, xe] = W.useState(!1), [Se, Ce] = W.useState(null), we = W.useRef(Se), Te = W.useRef([]), Ee = W.useRef([]), De = W.useRef(null), Oe = W.useRef(null), ke = W.useRef(null), Ae = W.useRef(null), je = W.useRef(null), Me = W.useRef(!1), Ne = W.useRef(null), Pe = W.useRef(null), Fe = W.useRef(null), Ie = W.useRef(Vc), Le = W.useRef(null), Re = W.useRef([]), ze = W.useRef(null), Be = B || m, Ve = z ?? f, He = u === "multiple", Ue = u === "single", We = s !== void 0 || o !== void 0, Ge = pe !== void 0, Ke = b !== void 0, qe;
	qe = w === "always" ? "always" : w ? "input-change" : !1;
	let [V, Je] = sr({
		controlled: i,
		default: He ? r ?? Kr : r,
		name: "Combobox",
		state: "selectedValue"
	}), Ye = W.useMemo(() => x === null ? () => !0 : x === void 0 ? Ac(de, ve) : x, [
		x,
		de,
		ve
	]), Xe = dr(() => We ? o ?? "" : Ue ? ye(V) : "").current, [H, Ze] = sr({
		controlled: s,
		default: Xe,
		name: "Combobox",
		state: "inputValue"
	}), [Qe, $e] = sr({
		controlled: c,
		default: l,
		name: "Combobox",
		state: "open"
	}), et = sc(pe), tt = !Qe && Se !== null ? Se : String(H).trim(), nt = Ue ? ye(V) : "", rt = Ue && !be && tt !== "" && nt.length === tt.length && de.contains(nt, tt), it = rt ? "" : S ?? tt, at = Ge && Ke && rt && (!fe || fe.hasValue(V, A)), ot = W.useMemo(() => pe ? cc(pe) : Kr, [pe]), st = W.useMemo(() => {
		if (b && !at) return b;
		if (!pe) return Kr;
		if (et) {
			let e = pe, t = [], n = 0;
			for (let r of e) {
				if (F > -1 && n >= F) break;
				let e = F > -1 ? F - n : 1e400, i = it === "" ? r.items.slice(0, e) : [];
				if (it !== "") for (let t of r.items) {
					if (i.length >= e) break;
					Ye(t, it, ve) && i.push(t);
				}
				if (i.length > 0) {
					let e = {
						...r,
						items: i
					};
					t.push(e), n += i.length;
				}
			}
			return t;
		}
		if (it === "") return F > -1 ? ot.slice(0, F) : ot;
		let e = [];
		for (let t of ot) {
			if (F > -1 && e.length >= F) break;
			Ye(t, it, ve) && e.push(t);
		}
		return e;
	}, [
		b,
		at,
		pe,
		et,
		it,
		F,
		Ye,
		ve,
		ot
	]), ct = W.useMemo(() => {
		if (ge && st === b) return ge.values;
		let e = cc(st);
		return me ? e.map((e) => me(e)) : e;
	}, [
		st,
		b,
		ge,
		me
	]), U = dr(() => {
		let e = null;
		return M && Qe && Ge && u !== "none" && (e = nc(ct, V, A, He)), new Jr({
			id: ue,
			labelId: void 0,
			selectedValue: V,
			open: Qe,
			items: he,
			selectionMode: u,
			name: Ve,
			form: p,
			disabled: Be,
			readOnly: h,
			required: g,
			grid: v,
			virtualized: j,
			openOnInputClick: C,
			itemToStringLabel: _e,
			isItemEqualToValue: A,
			modal: P,
			autoHighlight: qe,
			submitOnItemClick: te,
			hasInputValue: We,
			mounted: !1,
			forceMounted: !1,
			transitionStatus: "idle",
			inline: M,
			activeIndex: null,
			selectedIndex: e,
			popupProps: {},
			listProps: {},
			inputProps: {},
			triggerProps: {},
			itemRoot: {
				props: qr,
				id: ue,
				selectionMode: u,
				disabled: Be,
				readOnly: h,
				isItemEqualToValue: A
			},
			positionerElement: null,
			listElement: null,
			popupId: void 0,
			triggerElement: null,
			inputElement: null,
			inputGroupElement: null,
			popupSide: null,
			openMethod: null,
			inputInsidePopup: !0,
			inputOwnsFormValue: u === "none"
		}, {
			onOpenChangeComplete: Gr,
			setOpen: Gr,
			setInputValue: Gr,
			setSelectedValue: Gr,
			setIndices: Gr,
			handleSelection: Gr,
			forceMount: Gr,
			requestSubmit: Gr,
			listRef: Te,
			labelsRef: Ee,
			popupRef: De,
			emptyRef: je,
			inputRef: Oe,
			startDismissRef: ke,
			endDismissRef: Ae,
			chipsContainerRef: Ne,
			clearRef: Pe,
			valuesRef: Re,
			pointerDownItemRef: ze,
			selectionEventRef: Fe
		}, fc);
	}).current, lt = u === "none" ? H : V, ut = W.useMemo(() => u === "none" ? lt : Array.isArray(V) ? V.map((e) => dc(e, k)) : dc(V, k), [
		lt,
		k,
		u,
		V
	]), dt = K(d), ft = K(n), pt = U.useState("activeIndex"), mt = U.useState("selectedIndex"), ht = U.useState("positionerElement"), gt = U.useState("listElement"), _t = U.useState("triggerElement"), vt = U.useState("inputElement"), yt = U.useState("inputGroupElement"), bt = U.useState("inline"), xt = U.useState("inputInsidePopup"), St = U.useState("inputOwnsFormValue"), Ct = Ue && !xt && H === nt, wt = Sr(_t), { openMethod: Tt, triggerProps: Et } = Rc(Qe), Dt = K(() => ut);
	Sc(xt ? wt : Oe, ue, lt, Dt, !Be, f);
	let Ot = K(() => {
		pe ? Ee.current = ct.map(ye) : U.set("forceMounted", !0);
	}), kt = K((e, t, n, r) => {
		if (t === -1) {
			if (Ie.current === Vc) return;
			Ie.current = Vc;
		} else Ie.current = {
			value: e,
			index: t
		};
		dt(e, ra(n, r, { index: t }));
	}), At = K((e) => {
		let t = {};
		e.activeIndex !== void 0 && (t.activeIndex = e.activeIndex), e.selectedIndex !== void 0 && (t.selectedIndex = e.selectedIndex), U.update(t);
		let n = e.activeIndex;
		if (n === void 0) return;
		let r = e.type || "none";
		n === null ? kt(void 0, -1, r, e.event) : kt(Re.current[n], n, r, e.event);
	}), jt = K((t, n) => {
		if (e.onInputValueChange?.(t, n), !n.isCanceled) {
			if (Me.current = n.reason === ua, n.reason === "input-change") {
				Qe && Se !== null && Ce(null);
				let e = n.event, r = e.inputType;
				if (e.type === "compositionend" || r != null && r !== "" && r !== "insertReplacementText") {
					let e = t.trim() !== "";
					e && xe(!0), Le.current = { hasQuery: e };
					let n = U.state.listElement;
					if (!U.state.virtualized && n) {
						let e = De.current;
						for (let t of nn(n.firstElementChild ?? n)) {
							if (!Ht(t) || (e ? !q(e, t) : t.getAttribute("role") === "dialog")) break;
							if (zc(t)) {
								t.scrollTop = 0;
								break;
							}
						}
					}
					e && qe && U.state.activeIndex == null && (Qe || bt) && U.set("activeIndex", 0);
				}
			} else n.reason === "input-clear" && t === "" && U.state.inputInsidePopup && (Le.current = {
				hasQuery: !1,
				selection: !0
			});
			Ze(t);
		}
	}), Mt = K((e) => {
		let t = !e && xt && !bt && H !== "" && (String(H).trim() === Se || H === nt);
		!e && (t || H === "" || Ct) && xe(!1), Ce(null), t && jt("", J(ua));
	}), [Nt, Pt] = W.useState(!1), Ft = K((t, n) => {
		if (Qe === t) return;
		n.reason === "escape-key" && Ge && ct.length === 0 && !je.current && n.allowPropagation();
		let r = n, i = Ts(r);
		if (e.onOpenChange?.(t, r), Le.current?.hasQuery && n.reason === "input-change" === n.isCanceled && (Le.current = null), !n.isCanceled && (t && Se !== null && Mt(n.reason === la), !t && be && (Ue ? (bt || Ce(tt), tt === "" && xe(!1)) : He && (bt || Ce(tt), xt && At({ activeIndex: null }), (!xt || bt) && jt("", J(ua, n.event, void 0, { isItemPress: n.reason === sa })))), t || Pt(i()), $e(t), !t && xt && (n.reason === "focus-out" || n.reason === "outside-press") && (ae(!0), oe(!1), se === "onBlur"))) {
			let e = u === "none" ? H : V;
			ce.commit(e);
		}
	}), It = K((e, t) => {
		a?.(e, t), t.isCanceled || (Je(e), (u === "none" && De.current && N || Ue && !U.state.inputInsidePopup) && jt(ye(e), J(t.reason, t.event)));
	}), Lt = K((e, t) => {
		let n = Ai(e), r = Fe.current ?? e;
		Fe.current = null;
		let i = J(sa, r), a = ki(n, "a")?.getAttribute("href");
		if (a) a.startsWith("#") && Ft(!1, i);
		else if (He) {
			let e = Array.isArray(V) ? V : [], n = $s(e, t, A), r = n ? ic(e, t, A) : [...e, t];
			if (It(r, i), i.isCanceled || !(Oe.current && Oe.current.value.trim() !== "")) return;
			if (U.state.inputInsidePopup) {
				jt("", J(ua, i.event, void 0, { isItemPress: !0 }));
				let e = Le.current;
				e && !n && (e.toggledValue = t);
			} else Ft(!1, i);
		} else {
			if (It(t, i), i.isCanceled) return;
			Ft(!1, i);
		}
	}), Rt = K(() => {
		let e = ce.inputRef.current?.form ?? U.state.inputElement?.form;
		e && typeof e.requestSubmit == "function" && e.requestSubmit();
	}), zt = K(() => {
		if (ft?.(!1), xe(!1), Ce(null), At(u === "none" ? {
			activeIndex: null,
			selectedIndex: null
		} : { activeIndex: null }), He && Oe.current && Oe.current.value !== "" && !Me.current && jt("", J(ua)), Ue) {
			if (U.state.inputInsidePopup) Oe.current && Oe.current.value !== "" && jt("", J(ua));
			else {
				let e = ye(V);
				Oe.current && Oe.current.value !== e && jt(e, J(e === "" ? ua : ia));
			}
		}
	}), Bt = W.useMemo(() => bt && ht ? { current: ki(ht, "[role=\"dialog\"]") } : De, [bt, ht]), { mounted: Vt, transitionStatus: Ut, forceUnmount: Wt } = Cs({
		open: Qe,
		ref: Bt,
		preventUnmountOnClose: Nt,
		setPreventUnmountOnClose: Pt,
		onUnmount: zt
	});
	W.useImperativeHandle(e.actionsRef, () => ({
		unmount: Wt,
		close: () => Ft(!1, J(_a))
	}), [Wt, Ft]), G(function() {
		let e = we.current !== null && Se === null;
		if (we.current = Se, Qe && (!e || !Ge) || (Qe || (ze.current = null), u === "none")) return;
		let t = Ge ? ct : Re.current;
		At({ selectedIndex: nc(t, V, A, He) });
	}, [
		Qe,
		Se,
		V,
		u,
		He,
		Ge,
		ct,
		A,
		At
	]), G(() => {
		pe && (Re.current = ct, Te.current.length = ct.length);
	}, [pe, ct]), G(() => {
		!Qe && Le.current?.hasQuery && (Le.current = null);
	}, [Qe]), G(() => {
		if (!Qe && bt && Bt.current) {
			Le.current = null;
			return;
		}
		let e = Ge || Ke ? ct : Re.current, t = Le.current;
		if (t) {
			let n = Qe || bt || U.state.positionerElement?.hidden === !1;
			if (t.hasQuery) {
				let t = Oe.current;
				!qe || String(H).trim() === "" || bt && qe !== "always" && (!t || Oi(t.ownerDocument) !== t) ? Le.current = null : n && (e[0] !== void 0 || !Ge && !Ke) && (U.set("activeIndex", 0), Le.current = null);
			} else if (String(H).trim() === "" && (Le.current = null, n)) {
				let e = t.selection;
				qe === "always" && !e && U.state.selectionMode === "none" && U.set("activeIndex", 0), queueMicrotask(() => {
					if (!U.state.open && (!U.state.inline || Bt.current) || Oe.current && Oe.current.value.trim() !== "") return;
					let n = U.state.selectedValue, r = U.state.selectionMode === "multiple";
					if (r && Array.isArray(n) ? n.length > 0 : U.state.selectionMode !== "none" && n != null) {
						let e = Ge || Ke ? ct : Re.current, i = ec(e, t.toggledValue, U.state.isItemEqualToValue);
						U.set("activeIndex", i === -1 ? nc(e, n, U.state.isItemEqualToValue, r) : i);
					} else e ? U.set("activeIndex", null) : qe === "always" && U.set("activeIndex", 0);
				});
			}
		}
		if (!Qe && !bt) return;
		let n = U.state.activeIndex;
		if (n == null) {
			if (qe === "always" && e.length > 0) {
				U.set("activeIndex", 0);
				return;
			}
			kt(void 0, -1, ia);
			return;
		}
		if (n >= e.length) {
			kt(void 0, -1, ia), U.set("activeIndex", null);
			return;
		}
		let r = e[n], i = Ie.current.value, a = i !== Bc && Zs(r, i, U.state.isItemEqualToValue);
		Ie.current.index === n && a || kt(r, n, ia);
	}, [
		pt,
		qe,
		kt,
		Ke,
		Ge,
		ct,
		bt,
		Qe,
		Bt,
		U,
		H
	]), G(() => {
		ie(u === "none" ? String(H) !== "" : He ? Array.isArray(V) && V.length > 0 : V != null);
	}, [
		ie,
		u,
		H,
		V,
		He
	]), W.useEffect(() => {
		Ge && qe && ct.length === 0 && At({ activeIndex: null });
	}, [
		Ge,
		qe,
		ct.length,
		At
	]);
	function Gt() {
		Qe && tt !== "" && tt !== String(Xe) && !Ct && xe(!0);
	}
	function Kt() {
		Qe && Se !== null && Mt(!1);
	}
	let qt = !1;
	function Jt() {
		!qt && H !== nt && (qt = !0, jt(nt, J(ia)));
	}
	function Yt() {
		u !== "none" && (ne(Ve), re(Qs(V, R.initialValue, A)), ce.change(V), Ue && !We && !xt && Jt());
	}
	function Xt() {
		Ue && !We && !xt && !be && Jt();
	}
	function Zt() {
		u === "none" && (ne(Ve), re(H !== R.initialValue), ce.change(H));
	}
	Ic(tt, Gt), Ic(Qe, Kt), Ic(V, Yt), Ic(nt, Xt), Ic(pe, Xt), Ic(H, Zt);
	let Qt = ks({
		open: bt ? !0 : Qe,
		onOpenChange: Ft,
		elements: {
			reference: xt ? _t : vt,
			floating: ht
		}
	}), $t = v ? "grid" : "listbox", en = Qe || bt, tn = en ? "true" : "false", rn = W.useMemo(() => {
		let e = vt?.tagName === "INPUT", t = vt == null || e, n = t || en, r = t ? {
			autoComplete: "off",
			spellCheck: "false",
			autoCorrect: "off",
			autoCapitalize: "none"
		} : {};
		return n && (r.role = "combobox", r["aria-expanded"] = tn, r["aria-haspopup"] = $t, r["aria-controls"] = en ? gt?.id : void 0, r["aria-autocomplete"] = h ? "none" : I), {
			reference: r,
			floating: { role: "presentation" }
		};
	}, [
		vt,
		en,
		tn,
		$t,
		gt?.id,
		I,
		h
	]), an = ps(Qt, {
		enabled: !Be && C,
		event: "mousedown-only",
		toggle: !1,
		touchOpenDelay: xt ? 0 : 100,
		reason: da
	}), on = gs(Qt, {
		enabled: !Be && !bt,
		outsidePressEvent: {
			mouse: "sloppy",
			touch: "intentional"
		},
		bubbles: bt ? !0 : void 0,
		outsidePress(e) {
			let t = Ai(e);
			return !q(_t, t) && !q(Pe.current, t) && !q(Ne.current, t) && !q(yt, t);
		}
	}), sn = Is(Qt, {
		enabled: !Be,
		id: ue,
		listRef: Te,
		activeIndex: pt,
		selectedIndex: mt,
		virtual: !0,
		loopFocus: D,
		allowEscape: D && !qe,
		focusItemOnOpen: be || u === "none" && !qe ? !1 : "auto",
		focusItemOnHover: E,
		resetOnPointerLeave: !T,
		orientation: v ? "horizontal" : void 0,
		rtl: le === "rtl",
		disabledIndices: Kr,
		grid: v ? Ls : void 0,
		onNavigate(e, t) {
			(t || Qe || bt && e === null) && Ut !== "ending" && At({
				activeIndex: e,
				type: Rs(t),
				event: t?.nativeEvent
			});
		}
	}), cn = W.useMemo(() => wo(sn.reference, { onKeyDown(e) {
		v && U.state.activeIndex == null && (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.preventBaseUIHandler();
	} }, on.reference, an.reference, rn.reference), [
		sn.reference,
		on.reference,
		an.reference,
		rn.reference,
		v,
		U
	]), ln = W.useMemo(() => wo(ws, on.floating), [on.floating]), un = W.useMemo(() => wo(sn.floating, rn.floating), [sn.floating, rn.floating]), dn = W.useMemo(() => {
		let e = sn.item;
		return {
			props: e ? {
				...e,
				onFocus: void 0
			} : qr,
			id: ue,
			selectionMode: u,
			disabled: Be,
			readOnly: h,
			isItemEqualToValue: A
		};
	}, [
		sn.item,
		ue,
		u,
		Be,
		h,
		A
	]);
	U.useContextCallback("setOpen", Ft), U.useContextCallback("setInputValue", jt), U.useContextCallback("setSelectedValue", It), U.useContextCallback("setIndices", At), U.useContextCallback("handleSelection", Lt), U.useContextCallback("forceMount", Ot), U.useContextCallback("requestSubmit", Rt), U.useContextCallback("onOpenChangeComplete", n), cr(() => {
		U.update({
			inline: M,
			popupProps: ln,
			listProps: un,
			inputProps: cn,
			triggerProps: Et,
			itemRoot: dn
		});
	});
	let fn = {
		id: ue,
		selectedValue: V,
		open: Qe,
		mounted: Vt,
		transitionStatus: Ut,
		items: he,
		inline: M,
		popupProps: ln,
		listProps: un,
		inputProps: cn,
		triggerProps: Et,
		itemRoot: dn,
		openMethod: Tt,
		selectionMode: u,
		name: Ve,
		form: p,
		disabled: Be,
		readOnly: h,
		required: g,
		grid: v,
		virtualized: j,
		openOnInputClick: C,
		itemToStringLabel: _e,
		modal: P,
		autoHighlight: qe,
		isItemEqualToValue: A,
		submitOnItemClick: te,
		hasInputValue: We
	};
	G(() => {
		U.update({
			...fn,
			inputOwnsFormValue: u === "none" && (M || !U.state.inputInsidePopup)
		});
	}, [U, ...Object.values(fn)]);
	let pn = gr(_, ce.inputRef), mn = W.useMemo(() => ({
		query: tt,
		hasItems: Ge,
		filteredItems: st,
		flatFilteredValues: ct
	}), [
		tt,
		Ge,
		st,
		ct
	]), hn = W.useMemo(() => Array.isArray(lt) ? "" : dc(lt, k), [lt, k]), gn = He && Array.isArray(V) && V.length > 0, _n = He || u === "none" && St ? void 0 : Ve, vn = W.useMemo(() => !He || !Array.isArray(V) || !Ve ? null : V.map((e) => {
		let t = dc(e, k);
		return /*#__PURE__*/ (0, Y.jsx)("input", {
			type: "hidden",
			form: p,
			name: Ve,
			value: t,
			disabled: Be
		}, t);
	}), [
		He,
		V,
		p,
		Ve,
		k,
		Be
	]), yn = /*#__PURE__*/ (0, Y.jsxs)(W.Fragment, { children: [
		e.children,
		/*#__PURE__*/ (0, Y.jsx)("input", {
			...ce.getValidationProps(Be, {
				onFocus() {
					xt ? _t?.focus() : (Oe.current || _t)?.focus();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented || Be || h) return;
					let t = e.currentTarget.value, n = t.toLowerCase(), r = J(ia, e.nativeEvent), i = () => Re.current.findIndex((e) => dc(e, k).toLowerCase() === n || ye(e).toLowerCase() === n);
					function a() {
						if (He) return;
						if (u === "none") {
							jt(t, r);
							return;
						}
						let e = i();
						e === -1 && (e = Re.current.findIndex((e, t) => {
							let r = Ee.current[t];
							return r != null && r.toLowerCase() === n;
						}));
						let a = e === -1 ? void 0 : Re.current[e];
						a != null && It?.(a, r);
					}
					Ue && (Ot(), pe && i() === -1 && U.set("forceMounted", !0)), queueMicrotask(a);
				}
			}),
			id: ue && _n == null ? `${ue}-hidden-input` : void 0,
			form: p,
			name: _n,
			autoComplete: ee,
			disabled: Be,
			required: g && !gn,
			readOnly: h,
			value: hn,
			ref: pn,
			style: _n ? Er : Tr,
			tabIndex: -1,
			"aria-hidden": !0,
			suppressHydrationWarning: !0
		}),
		vn
	] });
	return /*#__PURE__*/ (0, Y.jsx)(zs.Provider, {
		value: U,
		children: /*#__PURE__*/ (0, Y.jsx)(Bs.Provider, {
			value: Qt,
			children: /*#__PURE__*/ (0, Y.jsx)(Hs.Provider, {
				value: Ge,
				children: /*#__PURE__*/ (0, Y.jsx)(Vs.Provider, {
					value: mn,
					children: /*#__PURE__*/ (0, Y.jsx)(Us.Provider, {
						value: H,
						children: yn
					})
				})
			})
		})
	});
}
// node_modules/@base-ui/react/combobox/root/ComboboxRoot.mjs
function Kc(e) {
	let { multiple: t = !1, defaultValue: n, value: r, onValueChange: i, autoComplete: a, ...o } = e;
	return /*#__PURE__*/ (0, Y.jsx)(Gc, {
		...o,
		selectionMode: t ? "multiple" : "single",
		selectedValue: r,
		defaultSelectedValue: n,
		onSelectedValueChange: i,
		formAutoComplete: a
	});
}
var qc = "data-popup-side", Jc = "data-list-empty", Yc = {
	...Xi,
	...vc,
	popupSide: (e) => e ? { [qc]: e } : null,
	listEmpty: (e) => e ? { [Jc]: "" } : null
};
// node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function Xc(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = xc(), a = K((t) => {
		(t ? !e : i.current === a) && (i.current = t && a, n?.(t), r(t));
	});
	return G(() => {
		let e = t.current;
		return e?.getRootNode()?.activeElement === e && a(!0), () => a(!1);
	}, [
		e,
		t,
		a
	]), a;
}
// node_modules/@base-ui/react/combobox/chips/ComboboxChipsContext.mjs
var Zc = /*#__PURE__*/ W.createContext(void 0);
function Qc() {
	return W.useContext(Zc);
}
// node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
var $c = /*#__PURE__*/ W.createContext(void 0);
function el(e) {
	let t = W.useContext($c);
	if (t === void 0 && !e) throw Error(or(21));
	return t;
}
// node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
var tl = /*#__PURE__*/ W.createContext(void 0);
function nl(e = !1) {
	let t = W.useContext(tl);
	if (t === void 0 && !e) throw Error(or(16));
	return t;
}
// node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function rl(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: W.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && e.preventDefault();
		} };
		return r || (e.tabIndex = i, !a && n && (e.tabIndex = t ? i : -1)), (a && (t || o) || !a && n) && (e["aria-disabled"] = n), a && (!t || s) && (e.disabled = n), e;
	}, [
		r,
		n,
		t,
		o,
		s,
		a,
		i
	]) };
}
// node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function il(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (Kt(e)).PointerEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		pointerType: r,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// node_modules/@base-ui/react/internals/use-button/useButton.mjs
function al(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = W.useRef(null), s = nl(!0), c = a ?? s !== void 0, { props: l } = rl({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = W.useCallback(() => {
		let e = o.current;
		ol(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return G(u, [u]), {
		getButtonProps: W.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return wo({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (Po(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = ol(r), s = !i && sl(r), l = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && c && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), il(r, e));
					} else !l || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), il(r, e)));
				},
				onKeyUp(e) {
					t || (Po(e), a?.(e), e.target === e.currentTarget && i && c && ol(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), il(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: K((e) => {
			o.current = e, u();
		})
	};
}
function ol(e) {
	return Ht(e) && e.tagName === "BUTTON";
}
function sl(e) {
	return Ht(e) && e.tagName === "A" && !!e.href;
}
// node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
var cl = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let n = Ws(), { buttonRef: r, getButtonProps: i } = al({ native: !1 }), a = gr(t, r);
	function o(e) {
		n.context.setOpen(!1, J(ca, e.nativeEvent, e.currentTarget));
	}
	let s = i({ onClick: o });
	return /*#__PURE__*/ (0, Y.jsx)("span", {
		ref: a,
		...s,
		"aria-label": "Dismiss",
		tabIndex: void 0,
		style: Er
	});
});
// node_modules/@base-ui/react/combobox/utils/parts.mjs
function ll(e) {
	let t = e.useState("mounted"), n = e.useState("popupSide"), r = e.useState("positionerElement");
	return t && r ? n : null;
}
function ul() {
	return Ks().filteredItems.length === 0;
}
function dl(e) {
	return e === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function fl(e, t, n) {
	let r = e.context.listRef.current[t];
	r && (e.context.selectionEventRef.current = n, r.click(), e.context.selectionEventRef.current = null);
}
// node_modules/@base-ui/react/combobox/input/ComboboxInput.mjs
var pl = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, id: a, style: o, ...s } = e, { state: c, disabled: l, setTouched: u, validationMode: d, validation: f } = xc(), { labelId: p } = Dc(), m = Qc(), h = !!el(!0), g = Ws(), _ = qs(), v = Uc(), y = g.useState("required"), b = g.useState("disabled"), x = g.useState("readOnly"), S = g.useState("name"), C = g.useState("form"), w = g.useState("selectionMode"), T = g.useState("autoHighlight"), E = g.useState("inputProps"), D = g.useState("triggerProps"), O = g.useState("open"), k = g.useState("mounted"), A = g.useState("selectedValue"), j = g.useState("id"), M = g.useState("inline"), N = g.useState("modal"), P = !!T, F = ll(g), I = l || b || i, ee = ul(), L = Xc(I, g.context.inputRef), te = h || M, ne = !te || N, re = Tc(a ?? (te ? void 0 : j)), R = h ? gc : c, [ie, z] = W.useState(null), B = W.useRef(!1), ae = W.useRef(null);
	G(() => {
		O || (ae.current = null);
	}, [O]);
	let oe = w === "none" && !h, se = K((e) => {
		let t = h || g.state.inline;
		t && !g.state.hasInputValue && g.context.setInputValue("", J(ia)), g.update({
			inputElement: e,
			inputInsidePopup: t,
			inputOwnsFormValue: oe
		});
	}), ce = h ? s : f.getValidationProps(I, s);
	function le(e) {
		g.context.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: Rs(e),
			event: e
		});
	}
	let ue = {
		...R,
		open: O,
		disabled: I,
		readOnly: x,
		popupSide: F,
		listEmpty: ee
	};
	function de(e) {
		if (!m) return;
		let t, n = m.chipsRef.current.length, [r] = dl(v);
		return e.key === r && (e.currentTarget.selectionStart ?? 0) === 0 && A.length > 0 && (e.preventDefault(), t = n > 0 ? n - 1 : void 0), t;
	}
	let fe = Lo("input", e, {
		state: ue,
		ref: [
			t,
			g.context.inputRef,
			se
		],
		props: [
			E,
			D,
			{
				value: ie ?? _,
				"aria-readonly": x || void 0,
				"aria-required": y || void 0,
				"aria-labelledby": p,
				disabled: I,
				readOnly: x,
				required: w === "none" ? y : void 0,
				form: C,
				...oe && S && { name: S },
				id: re,
				onFocus() {
					if (L(!0), !M) return;
					let e = ae.current;
					ae.current = null, e != null && Object.hasOwn(g.context.valuesRef.current, e) && g.context.setIndices({ activeIndex: e });
				},
				onBlur() {
					u(!0), L(!1);
					let e = g.state.activeIndex;
					if (M && e !== null && T !== "always" && (ae.current = e, g.context.setIndices({ activeIndex: null })), d === "onBlur") {
						let e = w === "none" ? _ : A;
						f.commit(e);
					}
				},
				onCompositionStart(e) {
					hi || (B.current = !0, z(e.currentTarget.value));
				},
				onCompositionEnd(e) {
					B.current = !1;
					let t = e.currentTarget.value;
					z(null), g.context.setInputValue(t, J(la, e.nativeEvent));
				},
				onChange(e) {
					let t = e.nativeEvent, n = t.inputType, r = !n || n === "insertReplacementText", i = B.current || !r;
					function a(e) {
						!x && !I && e && i && (g.context.setOpen(!0, J(la, t)), P || le(t));
					}
					if (B.current) {
						let n = e.currentTarget.value;
						z(n), n === "" && !g.state.openOnInputClick && !g.state.inputInsidePopup && g.context.setOpen(!1, J(ua, t));
						let r = n.trim(), i = P && r !== "";
						a(r), O && g.state.activeIndex !== null && !i && le(t);
						return;
					}
					let o = J(la, t);
					if (g.context.setInputValue(e.currentTarget.value, o), o.isCanceled) return;
					let s = e.currentTarget.value === "", c = J(ua, t);
					s && !g.state.inputInsidePopup && (w === "single" && g.context.setSelectedValue(null, c), g.state.openOnInputClick || g.context.setOpen(!1, c)), a(e.currentTarget.value.trim()), O && g.state.activeIndex !== null && !P && le(t);
				},
				onKeyDown(e) {
					if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
					if (I || x) {
						x && e.key === "Enter" && O && g.state.activeIndex !== null && Si(e);
						return;
					}
					let t = e.currentTarget, n = t.scrollWidth - t.clientWidth, r = v === "rtl";
					if (e.key === "Home") {
						Si(e);
						let n = yi && r ? t.value.length : 0;
						t.setSelectionRange(n, n), t.scrollLeft = 0;
						return;
					}
					if (e.key === "End") {
						Si(e);
						let i = yi && r ? 0 : t.value.length;
						t.setSelectionRange(i, i), t.scrollLeft = r ? -n : n;
						return;
					}
					if (!k && e.key === "Escape") {
						let t = w === "multiple" && Array.isArray(A) ? A.length === 0 : A === null, n = J(pa, e.nativeEvent), r = w === "multiple" ? [] : null;
						g.context.setInputValue("", n), g.context.setSelectedValue(r, n), t || g.state.inline || n.isPropagationAllowed || e.stopPropagation();
						return;
					}
					if (m && e.key === "Backspace" && t.value === "" && Array.isArray(A) && A.length > 0) {
						let t = m.chipsRef.current.length, n = t > 0 ? t - 1 : A.length - 1, r = A.filter((e, t) => t !== n);
						le(e.nativeEvent), g.context.setSelectedValue(r, J(ia, e.nativeEvent));
						return;
					}
					let i = de(e);
					if (i !== void 0 && m?.chipsRef.current[i]?.focus(), e.which !== 229 && e.key === "Enter" && O) {
						let t = g.state.activeIndex, n = e.nativeEvent;
						if (t === null) {
							if (M) return;
							g.context.setOpen(!1, J(ia, n));
							return;
						}
						Si(e), fl(g, t, n);
					}
				}
			},
			ce
		],
		stateAttributesMapping: Yc
	}), pe = h ? /*#__PURE__*/ (0, Y.jsx)(bc.Provider, {
		value: yc,
		children: fe
	}) : fe;
	return /*#__PURE__*/ (0, Y.jsxs)(W.Fragment, { children: [O && ne && /*#__PURE__*/ (0, Y.jsx)(cl, { ref: g.context.startDismissRef }), pe] });
}), ml = /*#__PURE__*/ W.createContext(null);
function hl() {
	return W.useContext(ml);
}
// node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
function gl(e) {
	let { children: t } = e, { filteredItems: n } = Ks(), r = hl(), i = r ? r.items : n;
	return /*#__PURE__*/ (0, Y.jsx)(W.Fragment, { children: i.map(t) });
}
// node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var _l = /*#__PURE__*/ W.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
function vl() {
	return W.useContext(_l);
}
// node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function yl(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = K(i), [, o] = W.useState(0), s = dr(xl).current, c = dr(bl).current, l = W.useRef(0), u = W.useRef(!0), d = W.useRef(null), f = W.useRef(null), p = K(() => {
		u.current || (u.current = !0, o((e) => e + 1));
	}), m = K((e, t) => {
		c.set(e, t), p();
	}), h = K((e) => {
		c.delete(e), p();
	}), g = K((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), l.current = n.current.length, t;
	});
	function _(e) {
		if (f.current?.disconnect(), f.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!wl(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && Tl(r, n) > 0) {
					t.disconnect(), p();
					return;
				}
				r = n;
			}
		});
		f.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = Cl(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let v = K(() => {
		let [e, t] = Sl(c), n = g(e), r = d.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		_(t), d.current = e, u.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	G(() => (!u.current && d.current && g(d.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		g
	]), G(() => {
		u.current && v();
	}), G(() => () => {
		f.current?.disconnect(), u.current = !0;
	}, []);
	let y = K((e) => (s.add(e), () => {
		s.delete(e);
	})), b = W.useMemo(() => ({
		register: m,
		unregister: h,
		subscribeMapChange: y,
		nextIndexRef: l
	}), [
		m,
		h,
		y,
		l
	]);
	return /*#__PURE__*/ (0, Y.jsx)(_l.Provider, {
		value: b,
		children: t
	});
}
function bl() {
	return /* @__PURE__ */ new Map();
}
function xl() {
	return /* @__PURE__ */ new Set();
}
function Sl(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r = [];
	e.forEach((e, i) => {
		if (!i.isConnected) return;
		let a = e.index, o = {
			index: a ?? -1,
			element: i,
			registration: e
		};
		a === null ? r.push(o) : a >= 0 && (t.add(a), n.push(o));
	});
	let i = 0;
	return r.sort((e, t) => Tl(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function Cl(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function wl(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function Tl(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
var El = /*#__PURE__*/ W.forwardRef(function(e, t) {
	var n;
	let { render: r, className: i, style: a, children: o, ...s } = e, c = Ws(), l = Gs(), u = !!el(!0), { filteredItems: d, hasItems: f } = Ks(), p = c.useState("selectionMode"), m = c.useState("grid"), h = c.useState("readOnly"), g = c.useState("listProps"), _ = c.useState("virtualized"), v = c.useState("forceMounted"), y = p === "multiple", b = d.length === 0, x = K((e) => {
		c.set("positionerElement", e);
	}), S = K((e) => {
		c.set("listElement", e);
	}), C = W.useMemo(() => typeof o == "function" ? n ||= /*#__PURE__*/ (0, Y.jsx)(gl, { children: o }) : o, [o]), w = { empty: b }, T = l.useState("floatingId"), E = Lo("div", e, {
		state: w,
		ref: [
			t,
			S,
			u ? null : x
		],
		props: [
			g,
			{
				children: C,
				tabIndex: -1,
				id: T,
				role: m ? "grid" : "listbox",
				"aria-multiselectable": y ? "true" : void 0,
				"aria-readonly": !m && h ? !0 : void 0,
				onKeyDown(e) {
					if (!(c.state.disabled || c.state.readOnly) && e.key === "Enter") {
						let t = c.state.activeIndex;
						if (t == null) return;
						Si(e), fl(c, t, e.nativeEvent);
					}
				}
			},
			s
		]
	});
	if (_) return E;
	let D = f && !v ? void 0 : c.context.labelsRef;
	return /*#__PURE__*/ (0, Y.jsx)(yl, {
		elementsRef: c.context.listRef,
		labelsRef: D,
		children: E
	});
}), Dl = /*#__PURE__*/ W.createContext(void 0);
function Ol() {
	let e = W.useContext(Dl);
	if (e === void 0) throw Error(or(20));
	return e;
}
// node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
var kl = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = Ws(), a = i.useState("mounted"), o = i.useState("forceMounted");
	return a || n || o ? /*#__PURE__*/ (0, Y.jsx)(Dl.Provider, {
		value: n,
		children: /*#__PURE__*/ (0, Y.jsx)(Zo, {
			ref: t,
			...r
		})
	}) : null;
});
// node_modules/@base-ui/utils/inertValue.mjs
function Al(e) {
	return Mr(19) ? e : e ? "true" : void 0;
}
// node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function jl(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), c = r.useState("floatingId"), [l, u] = W.useState(null), d = W.useRef(null), f = ns(n), p = W.useMemo(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), m = sn({
		...e,
		elements: {
			...p,
			...l && { reference: l }
		}
	}), h = W.useCallback((e) => {
		let t = Jt(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		u(t), m.refs.setReference(t);
	}, [m.refs]), g = W.useMemo(() => ({
		...m.refs,
		setPositionReference: h,
		domReference: d
	}), [m.refs, h]), _ = W.useMemo(() => ({
		...m.elements,
		domReference: o
	}), [m.elements, o]), v = W.useMemo(() => ({
		...m,
		dataRef: r.context.dataRef,
		open: s,
		onOpenChange: r.setOpen,
		events: r.context.events,
		floatingId: c,
		refs: g,
		elements: _,
		nodeId: t,
		rootStore: r
	}), [
		m,
		g,
		_,
		t,
		r,
		s,
		c
	]);
	return G(() => {
		o && (d.current = o);
	}, [o]), G(() => {
		r.context.dataRef.current.floatingContext = v;
		let e = f?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = v);
	}), W.useMemo(() => ({
		...m,
		context: v,
		refs: g,
		elements: _,
		rootStore: r
	}), [
		m,
		g,
		_,
		v,
		r
	]);
}
// node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var Ml = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = ln(e, t) || {};
		if (l == null) return {};
		let d = Vt(u), f = {
			x: n,
			y: r
		}, p = cn(i), m = Zt(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = $t(D, k, O), j = !c.arrow && zt(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Nl = (e, t) => {
	let { name: n, fn: r } = Ml(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, Pl = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, Fl = {
	sideX: "left",
	sideY: "top"
}, Il = "--available-width", Ll = "--available-height", Rl = "--anchor-width", zl = "--anchor-height", Bl = "--transform-origin", Vl = Il, Hl = Ll;
function Ul(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function Wl(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: Ul(t, Bt(i), n),
		align: zt(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function Gl(e) {
	return Kl(e, jl);
}
function Kl(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: c, collisionPadding: l = 5, sticky: u = !1, arrowPadding: d = 5, disableAnchorTracking: f = !1, inline: p, keepMounted: m = !1, floatingRootContext: h, mounted: g, collisionAvoidance: _, shift: v, nodeId: y, adaptiveOrigin: b, lazyFlip: x = !1, externalTree: S } = e, C = _.side || "flip", w = _.align || "flip", T = _.fallbackAxisSide || "end", E = v?.crossAxis ?? !1, D = v?.rootBoundary, O = typeof n == "function" ? n : void 0, k = K(O), A = O ? k : n, j = Sr(n), M = Sr(g), N = Uc() === "rtl", [P, F] = W.useState(null);
	!g && P !== null && F(null);
	let I = x === "placement", ee = P ? Bt(P) : null, L = P && I ? zt(P) || "center" : null, te = ee || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": N ? "left" : "right",
		"inline-start": N ? "right" : "left"
	}[i], ne = L || o, re = ne === "center" ? te : `${te}-${ne}`, R = l;
	typeof R == "number" ? R = {
		top: R,
		right: R,
		bottom: R,
		left: R
	} : R &&= {
		top: R.top || 0,
		right: R.right || 0,
		bottom: R.bottom || 0,
		left: R.left || 0
	};
	let ie = +(i === "bottom"), z = +(i === "top"), B = +(i === "right"), ae = +(i === "left"), oe = {
		boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
		padding: R
	}, se = W.useRef(null), ce = Sr(a), le = Sr(s), ue = typeof a == "function" ? 0 : a, de = typeof s == "function" ? 0 : s, fe = [];
	p && fe.push(p), fe.push(tn((e) => {
		let t = Wl(e, i, N), n = typeof ce.current == "function" ? ce.current(t) : ce.current, r = typeof le.current == "function" ? le.current(t) : le.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		ue,
		de,
		N,
		i
	]));
	let pe = w === "none" && C !== "shift", me = !pe && (u || E || C === "shift"), he = C === "none" ? null : on({
		...oe,
		padding: {
			top: R.top + 1 + ie,
			right: R.right + 1 + ae,
			bottom: R.bottom + 1 + z,
			left: R.left + 1 + B
		},
		mainAxis: !E && C === "flip",
		crossAxis: w === "flip" && "alignment",
		fallbackAxisSideDirection: T
	}), ge = pe ? null : en({
		...oe,
		rootBoundary: D,
		mainAxis: w !== "none",
		crossAxis: me,
		limiter: u || E ? void 0 : an((e) => {
			if (!se.current) return {};
			let { width: t, height: n } = se.current.getBoundingClientRect(), r = qt(Bt(e.placement)), i = r === "y" ? t : n, a = r === "y" ? R.left + R.right : R.top + R.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		oe,
		u,
		E,
		D,
		R,
		w
	]);
	C === "shift" || w === "shift" || ne === "center" ? fe.push(ge, he) : fe.push(he, ge), fe.push(Qt({
		...oe,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!M.current) return;
			let i = e.style;
			i.setProperty(Vl, `${t}px`), i.setProperty(Hl, `${n}px`);
			let a = Kt(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(Rl, `${u}px`), i.setProperty(zl, `${d}px`);
		}
	}), Nl((e) => ({
		element: se.current || Xr(e.elements.floating).createElement("div"),
		padding: se.current ? d : 0
	}), [d]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = Bt(r), u = zt(r), d = qt(l) === "y", f = se.current, p = typeof a == "function" ? a(Wl(e, i, N)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return me && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(Bl, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, Pl, b), G(() => {
		!g && h && h.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [g, h]);
	let _e = W.useMemo(() => ({
		ancestorScroll: !f,
		elementResize: !f && typeof ResizeObserver < "u",
		layoutShift: !f && typeof IntersectionObserver < "u"
	}), [f]), { refs: ve, elements: ye, x: be, y: xe, middlewareData: Se, update: Ce, placement: we, context: Te, isPositioned: Ee, floatingStyles: De } = t({
		rootContext: h,
		open: m ? g : void 0,
		placement: re,
		middleware: fe,
		strategy: r,
		whileElementsMounted: m ? void 0 : (...e) => un(...e, _e),
		nodeId: y,
		externalTree: S
	}), { sideX: Oe, sideY: ke } = Se.adaptiveOrigin || Fl, Ae = Ee ? r : "fixed", je = W.useMemo(() => {
		let e;
		return e = Ee ? b ? {
			position: Ae,
			[Oe]: be,
			[ke]: xe
		} : {
			...De,
			position: Ae
		} : {
			position: Ae,
			top: 0,
			left: 0
		}, e[Vl] = "100vw", e[Hl] = "100vh", Ee || (e.opacity = 0), e;
	}, [
		b,
		Ae,
		Oe,
		be,
		ke,
		xe,
		De,
		Ee
	]), Me = W.useRef(null);
	G(() => {
		if (!g) return;
		let e = j.current, t = typeof e == "function" ? e() : e, n = (ql(t) ? t.current : t) || null;
		n !== Me.current && (ve.setPositionReference(n), Me.current = n);
	}, [
		g,
		ve,
		A,
		j
	]), W.useEffect(() => {
		if (!g) return;
		let e = j.current;
		typeof e != "function" && ql(e) && e.current !== Me.current && (ve.setPositionReference(e.current), Me.current = e.current);
	}, [
		g,
		ve,
		A,
		j
	]), W.useEffect(() => {
		if (m && g && ye.reference && ye.floating) return un(ye.reference, ye.floating, Ce, _e);
	}, [
		m,
		g,
		ye,
		Ce,
		_e
	]);
	let Ne = Bt(we), Pe = Ul(i, Ne, N), Fe = zt(we) || "center", Ie = !!Se.hide?.referenceHidden;
	G(() => {
		x && g && Ee && (Ne !== te || I && Fe !== ne) && F(we);
	}, [
		x,
		I,
		g,
		Ee,
		we,
		Ne,
		Fe,
		te,
		ne
	]);
	let Le = W.useMemo(() => ({
		position: "absolute",
		top: Se.arrow?.y,
		left: Se.arrow?.x
	}), [Se.arrow]), Re = Se.arrow?.centerOffset !== 0;
	return W.useMemo(() => ({
		positionerStyles: je,
		arrowStyles: Le,
		arrowRef: se,
		arrowUncentered: Re,
		side: Pe,
		align: Fe,
		physicalSide: Ne,
		anchorHidden: Ie,
		refs: ve,
		context: Te,
		isPositioned: Ee,
		update: Ce
	}), [
		je,
		Le,
		se,
		Re,
		Pe,
		Fe,
		Ne,
		Ie,
		ve,
		Te,
		Ee,
		Ce
	]);
}
function ql(e) {
	return e != null && "current" in e;
}
// node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var Jl = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ (0, Y.jsx)("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
// node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function Yl(e) {
	return e === "starting" ? Wo : qr;
}
// node_modules/@base-ui/react/utils/usePositioner.mjs
function Xl(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Lo("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			Yl(r),
			i
		],
		stateAttributesMapping: Zi
	});
}
// node_modules/@base-ui/utils/useScrollLock.mjs
var Zl = {}, Ql = {}, $l = "";
function eu(e, t) {
	return Yt(e) ? e : t;
}
function tu(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(eu(t, n)).overflowY);
}
function nu(e) {
	if (typeof document > "u") return !1;
	let t = Xr(e);
	return Kt(t).innerWidth - t.documentElement.clientWidth > 0;
}
function ru(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = Xr(e), n = t.documentElement, r = eu(n, t.body), i = r.style.overflowY, a = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", r.style.overflowY = "scroll";
	let o = r.offsetWidth;
	r.style.overflowY = "hidden";
	let s = r.offsetWidth;
	return r.style.overflowY = i, n.style.scrollbarGutter = a, o === s;
}
function iu(e) {
	let t = Xr(e), n = eu(t.documentElement, t.body), r = {
		overflowY: n.style.overflowY,
		overflowX: n.style.overflowX
	};
	return Object.assign(n.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(n.style, r);
	};
}
function au(e) {
	let t = Xr(e), n = t.documentElement, r = t.body, i = Kt(n), a = 0, o = 0, s = !1, c = ni.create();
	if (vi && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, Zl = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, $l = n.style.scrollBehavior, Ql = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = eu(n, r);
		s = ru(e), s ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || p) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: g || h ? `calc(100dvh - ${g + h}px)` : "100dvh",
			width: _ || m ? `calc(100vw - ${_ + m}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset");
	}
	function u() {
		Object.assign(n.style, Zl), Object.assign(r.style, Ql), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = $l);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = Zr(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var ou = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = ai.create();
	timeoutUnlock = ai.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = Xr(e), n = t.documentElement, r = t.body, i = Kt(n);
		if (tu(i, n, r)) {
			let t = new i.MutationObserver(() => {
				tu(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = pi || !nu(e);
		this.restore = a ? iu(e) : au(e);
	}
}();
function su(e = !0, t = null) {
	G(() => {
		if (e) return ou.acquire(t);
	}, [e, t]);
}
// node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var cu = 20;
function lu(e, t, n, r) {
	let [i, a] = W.useState(!1);
	G(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = Xr(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - cu);
	}, [
		e,
		t,
		n
	]), su(e && (!t || i), r);
}
// node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
var uu = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f, sticky: p, disableAnchorTracking: m = !1, collisionAvoidance: h = Go, style: g, ..._ } = e, v = Ws(), y = Gs(), b = Ol(), x = v.useState("modal"), S = v.useState("open"), C = v.useState("mounted"), w = v.useState("openMethod"), T = v.useState("positionerElement"), E = v.useState("triggerElement"), D = v.useState("inputElement"), O = v.useState("inputGroupElement"), k = v.useState("inputInsidePopup"), A = v.useState("transitionStatus"), j = ul(), M = Gl({
		anchor: i ?? (k ? E : O ?? D),
		floatingRootContext: y,
		positionMethod: a,
		mounted: C,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m,
		keepMounted: b,
		collisionAvoidance: h,
		lazyFlip: !0
	});
	lu(S && x, w === "touch", T, E);
	let N = {
		open: S,
		side: M.side,
		align: M.align,
		anchorHidden: M.anchorHidden,
		empty: j
	};
	G(() => {
		v.set("popupSide", M.side);
	}, [v, M.side]);
	let P = K((e) => {
		v.set("positionerElement", e);
	}), F = Xl(e, N, {
		styles: M.positionerStyles,
		transitionStatus: A,
		props: _,
		refs: [t, P],
		hidden: !C,
		inert: !S
	});
	return /*#__PURE__*/ (0, Y.jsxs)($c.Provider, {
		value: M,
		children: [C && x && /*#__PURE__*/ (0, Y.jsx)(Jl, {
			inert: Al(!S),
			cutout: O ?? D ?? E
		}), F]
	});
}), du = {
	...Zi,
	...Bi
}, fu = /*#__PURE__*/ W.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...s } = e, c = Ws(), l = el(), u = Gs(), d = c.useState("mounted"), f = c.useState("open"), p = c.useState("openMethod"), m = c.useState("popupProps"), h = c.useState("transitionStatus"), g = c.useState("inputInsidePopup"), _ = c.useState("inputElement"), v = c.useState("modal"), y = c.useState("id"), b = ul(), x = s.id ?? (g ? kc(y) : void 0);
	G(() => (c.set("popupId", c.context.popupRef.current?.id || x), () => {
		c.set("popupId", void 0);
	}), [c, x]), Ss({
		open: f,
		ref: c.context.popupRef,
		onComplete() {
			f && c.context.onOpenChangeComplete(!0);
		}
	});
	let S = Lo("div", e, {
		state: {
			open: f,
			side: l.side,
			align: l.align,
			anchorHidden: l.anchorHidden,
			transitionStatus: h,
			empty: b
		},
		ref: [t, c.context.popupRef],
		props: [
			m,
			{
				id: x,
				role: g ? "dialog" : "presentation",
				onFocus(e) {
					let t = Ai(e.nativeEvent);
					p !== "touch" && (q(c.state.listElement, t) || t === e.currentTarget) && c.context.inputRef.current?.focus();
				}
			},
			Yl(h),
			s
		],
		stateAttributesMapping: du
	}), C = a === void 0 ? g ? (e) => e === "touch" ? c.context.popupRef.current : _ : !1 : a, w;
	w = o ?? (g ? void 0 : !1);
	let T = !g || v;
	return /*#__PURE__*/ (0, Y.jsx)(fs, {
		context: u,
		disabled: !d,
		modal: T,
		openInteractionType: p,
		initialFocus: C,
		returnFocus: w,
		getInsideElements: () => [c.context.startDismissRef.current, c.context.endDismissRef.current],
		children: /*#__PURE__*/ (0, Y.jsxs)(W.Fragment, { children: [S, T && /*#__PURE__*/ (0, Y.jsx)(cl, { ref: c.context.endDismissRef })] })
	});
});
// node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
function pu(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = vl(), u = W.useRef(-1), [d, f] = W.useState(a == null && t ? () => {
		if (u.current === -1) {
			let e = l.current;
			l.current += 1, u.current = e;
		}
		return u.current;
	} : -1), p = a ?? d, m = W.useRef(null), h = W.useCallback((e) => {
		let t = m.current;
		t && s(t), m.current = e, e && o(e, {
			metadata: r ?? null,
			index: a ?? null,
			label: n,
			textRef: i
		});
	}, [
		a,
		o,
		s,
		r,
		n,
		i
	]);
	return G(() => {
		if (a == null) return c((e) => {
			let t = m.current ? e.get(m.current)?.index : null;
			t != null && f(t);
		});
	}, [a, c]), {
		ref: h,
		index: p
	};
}
// node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
var mu = /*#__PURE__*/ W.createContext(void 0), hu = /*#__PURE__*/ W.createContext(!1);
function gu() {
	return W.useContext(hu);
}
// node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
function _u(e) {
	let { componentProps: t, forwardedRef: n, virtualized: r, indexFromFilter: i } = e, { render: a, className: o, style: s, value: c = null, index: l, disabled: u = !1, nativeButton: d = !1, ...f } = t, p = W.useRef(null), m = pu({
		guess: !0,
		index: l,
		textRef: p
	}), h = Ws(), g = gu(), _ = Js(), { props: v, id: y, selectionMode: b, disabled: x, readOnly: S, isItemEqualToValue: C } = h.useState("itemRoot"), w = x || u, T = b !== "none", E = l ?? i ?? m.index, D = E !== -1, O = h.useState("isActive", E), k = h.useState("isSelected", c), A = W.useRef(null), j = y != null && D ? `${y}-${E}` : void 0, M = k && T;
	G(() => {
		if (!D || !r && l == null) return;
		let e = h.context.listRef.current;
		return e[E] = A.current, () => {
			delete e[E];
		};
	}, [
		D,
		r,
		E,
		l,
		h
	]), G(() => {
		if (!D || _) return;
		let e = h.context.valuesRef.current;
		return e[E] = c, () => {
			delete e[E];
		};
	}, [
		D,
		_,
		E,
		c,
		h
	]), G(() => {
		if (!D || _) return;
		let e = h.state.selectedValue, t = h.state.selectedIndex;
		h.state.selectionMode === "multiple" && Array.isArray(e) ? t = rc(E, c, h.context.valuesRef.current, e, C, t) : Zs(c, e, C) && (t = E), h.set("selectedIndex", t);
	}, [
		D,
		_,
		h,
		E,
		c,
		C
	]);
	let { getButtonProps: N, buttonRef: P } = al({
		disabled: w,
		focusableWhenDisabled: !0,
		native: d,
		composite: !0
	}), F = {
		disabled: w,
		selected: M,
		highlighted: O
	};
	function I(e) {
		function t() {
			h.context.handleSelection(e, c);
		}
		h.state.submitOnItemClick ? (kn.flushSync(t), h.context.requestSubmit()) : t();
	}
	let ee = {
		id: j,
		role: g ? "gridcell" : "option",
		"aria-selected": T ? M : void 0,
		tabIndex: void 0,
		onPointerDownCapture(e) {
			e.isPrimary && (h.context.pointerDownItemRef.current = e.currentTarget), e.preventDefault();
		},
		onMouseDown(e) {
			e.preventDefault();
		},
		onClick(e) {
			w || S || I(e.nativeEvent);
		},
		onMouseUp(e) {
			let t = h.context.pointerDownItemRef.current === e.currentTarget;
			h.context.pointerDownItemRef.current = null, w || S || e.button !== 0 || t || !O || I(e.nativeEvent);
		}
	}, L = Lo("div", t, {
		ref: [
			P,
			n,
			m.ref,
			A
		],
		state: F,
		props: [
			v,
			ee,
			f,
			N
		]
	}), te = W.useMemo(() => ({
		selected: M,
		textRef: p
	}), [M, p]);
	return /*#__PURE__*/ (0, Y.jsx)(mu.Provider, {
		value: te,
		children: L
	});
}
function vu(e) {
	let { componentProps: t, forwardedRef: n } = e, r = Ws().useState("isItemEqualToValue"), { flatFilteredValues: i } = Ks(), a = ec(i, t.value ?? null, r);
	return /*#__PURE__*/ (0, Y.jsx)(_u, {
		componentProps: t,
		forwardedRef: n,
		virtualized: !0,
		indexFromFilter: a
	});
}
var yu = /*#__PURE__*/ W.memo(/*#__PURE__*/ W.forwardRef(function(e, t) {
	let n = Ws().useState("virtualized");
	return n && e.index == null ? /*#__PURE__*/ (0, Y.jsx)(vu, {
		componentProps: e,
		forwardedRef: t
	}) : /*#__PURE__*/ (0, Y.jsx)(_u, {
		componentProps: e,
		forwardedRef: t,
		virtualized: n,
		indexFromFilter: void 0
	});
})), bu = (e) => {
	let { opts: t, quotesRequest: n } = f();
	n?.abort(), l({
		amount: e,
		quotesRequest: null,
		localSelectedQuote: m(),
		localQuotes: [],
		quotesWarning: null,
		quotesErrors: null,
		isLoading: !0
	}), _(e, t);
}, xu = () => {
	let { isLoading: e, onBack: t, controller: n } = f(), r = d() ?? [];
	if (!e && r.length > 1) return n.current?.abort(), c(), void l({
		error: null,
		state: {
			status: "select-payment-method",
			quotes: r
		}
	});
	t?.();
}, Su = async () => {
	let { error: e, state: t, isLoading: n, onFailure: r, onSuccess: i } = f();
	o(), c();
	let a = (({ state: e, error: t, isLoading: n }) => t ? {
		type: "failure",
		error: t
	} : e.status === "provider-success" ? {
		type: "success",
		value: { status: "confirmed" }
	} : e.status === "provider-confirming" || ((e, t) => e.status === "stripe-flow" && e.step === "confirm-checkout" && t)(e, n) ? {
		type: "success",
		value: { status: "submitted" }
	} : {
		type: "failure",
		error: Error("User exited flow")
	})({
		state: t,
		error: e,
		isLoading: n
	});
	a.type === "success" ? await i(a.value) : r(a.error);
}, Cu = async (e, { environment: t }) => (await e.fetchPrivyRoute(k, { query: { environment: t } })).data, wu = (e, t, n = "us", r) => {
	if (n === "eu") return Tu(t, r);
	let i = (e) => t.includes(e), a = i("first_name") && i("last_name"), o = i("address_line_1") && i("address_city") && i("address_state") && i("address_postal_code"), s = i("dob"), c = i("id_number");
	return e === "l0" ? a ? o ? null : "collect-address" : "collect-name" : a ? s ? c ? o ? null : "collect-address" : "collect-ssn" : "collect-dob" : "collect-name";
}, Tu = (e, t) => {
	let n = (t) => e.includes(t);
	if (t !== "pending" && t !== "verified" && t !== "rejected") {
		if (!n("first_name") || !n("last_name")) return "collect-name";
		if (!n("dob")) return "collect-dob";
		if (!n("nationalities")) return "collect-nationality";
		if (!n("birth_city") || !n("birth_country")) return "collect-birth-location";
		if (!n("address_line_1")) return "collect-address";
	}
	return n("identifiers") ? n("attestation") ? t === "verified" ? null : "verify-documents" : "eu-attestation" : "collect-identifiers";
}, Eu = (e) => {
	let t = [
		"collect-name",
		"collect-dob",
		"collect-nationality",
		"collect-birth-location",
		"collect-address",
		"collect-identifiers",
		"eu-attestation",
		"verify-documents",
		"select-payment"
	], n = t.indexOf(e);
	return n === -1 ? "select-payment" : t[n + 1] ?? "select-payment";
}, Du = (e) => e?.find(((e) => e.tier === "l2"))?.verification_status, Ou = (e) => e?.find(((e) => e.tier === "l2" && e.verification_status === "rejected"))?.verification_errors?.includes("user_has_reached_max_verification_attempts") ?? !1, X = (e) => e.replace(/[\s/-]/g, "").toUpperCase(), ku = (e) => X(e).split("").map(Number), Z = (e, t, n) => Number(e.slice(t, n)), Au = (e, t, n) => e >= t && e <= n, ju = (e) => Au(e, 1, 12), Mu = (e) => Au(e, 1, 31), Nu = (e) => Math.floor(e / 10) + e % 10, Pu = (e, t, n) => {
	let r = ku(e);
	return n(t.reduce(((e, t, n) => e + r[n] * t), 0)) === r[t.length];
}, Fu = (e) => {
	let t = ku(e), n = [
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		1
	].reduce(((e, n, r) => e + t[r] * n), 0), r = n % 11;
	return r === 10 && (r = (n = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		1,
		2,
		3
	].reduce(((e, n, r) => e + t[r] * n), 0)) % 11) == 10 && (r = 0), r === t[10];
}, Iu = (e, t) => {
	let n = ku(e);
	return (10 - t.reduce(((e, t, r) => e + Nu(n[r] * t)), 0) % 10) % 10 === n[t.length];
}, Lu = {
	at_stn: (e) => {
		let t = X(e);
		return /^\d{9}$/.test(t) && Iu(t, [
			1,
			2,
			1,
			2,
			1,
			2,
			1,
			2
		]);
	},
	be_nrn: (e) => {
		let t = X(e);
		if (!/^\d{11}$/.test(t) || !ju(Z(t, 2, 4)) || !Mu(Z(t, 4, 6))) return !1;
		let n = Number(t.slice(0, 9)), r = Z(t, 9, 11);
		return 97 - n % 97 === r || 97 - Number(`2${t.slice(0, 9)}`) % 97 === r;
	},
	bg_ucn: (e) => {
		let t = X(e), n = Z(t, 2, 4);
		return /^\d{10}$/.test(t) && (Au(n, 1, 12) || Au(n, 21, 32) || Au(n, 41, 52)) && Mu(Z(t, 4, 6)) && Pu(t, [
			2,
			4,
			8,
			5,
			10,
			9,
			7,
			3,
			6
		], ((e) => e % 11 == 10 ? 0 : e % 11));
	},
	hr_oib: (e) => /^\d{11}$/.test(X(e)) && ((e) => {
		let t = ku(e), n = 10;
		for (let e = 0; e < 10; e++) {
			let r = (t[e] + n) % 10;
			r === 0 && (r = 10), n = 2 * r % 11;
		}
		let r = 11 - n;
		return r === 10 && (r = 0), r === t[10];
	})(X(e)),
	cy_tic: (e) => {
		let t = X(e);
		if (!/^[069]\d{7}[A-Z]$/.test(t)) return !1;
		let n = {
			0: 1,
			1: 0,
			2: 5,
			3: 7,
			4: 9,
			5: 13,
			6: 15,
			7: 17,
			8: 19,
			9: 21
		};
		return String.fromCharCode(65 + ([
			0,
			2,
			4,
			6
		].reduce(((e, r) => e + n[t[r]]), 0) + [
			1,
			3,
			5,
			7
		].reduce(((e, n) => e + Number(t[n])), 0)) % 26) === t[8];
	},
	cz_rc: (e) => {
		let t = X(e), n = Z(t, 2, 4);
		return /^\d{9,10}$/.test(t) && (Au(n, 1, 12) || Au(n, 51, 62) || t.length === 10 && (Au(n, 21, 32) || Au(n, 71, 82))) && Mu(Z(t, 4, 6));
	},
	dk_cpr: (e) => {
		let t = X(e);
		return /^\d{10}$/.test(t) && Mu(Z(t, 0, 2)) && ju(Z(t, 2, 4)) && Pu(t, [
			4,
			3,
			2,
			7,
			6,
			5,
			4,
			3,
			2
		], ((e) => {
			let t = e % 11;
			return t === 1 ? -1 : t === 0 ? 0 : 11 - t;
		}));
	},
	ee_ik: (e) => {
		let t = X(e);
		return /^\d{11}$/.test(t) && Au(Z(t, 0, 1), 1, 6) && ju(Z(t, 3, 5)) && Mu(Z(t, 5, 7)) && Au(Z(t, 7, 10), 1, 710) && Fu(t);
	},
	es_nif: (e) => {
		let t = X(e);
		return !!/^([KLMXYZ]?\d{7}[A-Z]|\d{8}[A-Z])$/.test(t) && "TRWAGMYFPDXBNJZSQVHLCKE"[Number(/^\d/.test(t) ? t.slice(0, 8) : `${{
			X: "0",
			Y: "1",
			Z: "2",
			K: "0",
			L: "0",
			M: "0"
		}[t[0]]}${t.slice(1, 8)}`) % 23] === t[8];
	},
	fi_hetu: (e) => {
		let t = e.replace(/\s/g, "").toUpperCase();
		return !!/^(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])\d{2}[+\-A-FU-Y]\d{3}[A-Z0-9]$/.test(t) && "0123456789ABCDEFHJKLMNPRSTUVWXY"[Number(`${t.slice(0, 6)}${t.slice(7, 10)}`) % 31] === t[10];
	},
	fr_nir: (e) => {
		let t = X(e);
		return /^[0-3]\d{12}$/.test(t) && String(Number(t.slice(0, 10)) % 511).padStart(3, "0") === t.slice(10);
	},
	fr_spi: (e) => {
		let t = X(e);
		return /^[0-3]\d{12}$/.test(t) && String(Number(t.slice(0, 10)) % 511).padStart(3, "0") === t.slice(10);
	},
	de_stn: (e) => {
		let t = X(e);
		if (/^\d{13}$/.test(t)) return t[4] === "0";
		if (!/^\d{11}$/.test(t) || t[0] === "0" || /(\d)\1\1/.test(t) || ![...new Set(t.slice(0, 10))].map(((e) => t.slice(0, 10).split(e).length - 1)).some(((e) => e === 2 || e === 3))) return !1;
		let n = ku(t), r = 10;
		for (let e = 0; e < 10; e++) {
			let t = (n[e] + r) % 10;
			t === 0 && (t = 10), r = 2 * t % 11;
		}
		return (11 - r == 10 ? 0 : 11 - r) === n[10];
	},
	gr_afm: (e) => /^\d{9}$/.test(X(e)),
	hu_ad: (e) => /^8\d{9}$/.test(X(e)) && Pu(X(e), [
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9
	], ((e) => e % 11)),
	ie_ppsn: (e) => {
		let t = X(e);
		if (!/^\d{7}[A-W][A-IW]?$/.test(t)) return !1;
		let n = (9 * (t.length === 9 ? t[8] === "W" ? 0 : t.charCodeAt(8) - 64 : 0) + [
			8,
			7,
			6,
			5,
			4,
			3,
			2
		].reduce(((e, n, r) => e + Number(t[r]) * n), 0)) % 23;
		return (n === 0 ? "W" : String.fromCharCode(64 + n)) === t[7];
	},
	is_kt: (e) => {
		let t = X(e);
		return /^\d{10}$/.test(t) && Mu(Z(t, 0, 2)) && ju(Z(t, 2, 4)) && (t[9] === "9" || t[9] === "0");
	},
	it_cf: (e) => {
		let t = X(e);
		if (!/^[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]$/.test(t) || !"ABCDEHLMPRST".includes(t[8]) || ![...Array(31).keys()].some(((e) => Z(t, 9, 11) === e + 1 || Z(t, 9, 11) === e + 41))) return !1;
		let n = {
			0: 1,
			1: 0,
			2: 5,
			3: 7,
			4: 9,
			5: 13,
			6: 15,
			7: 17,
			8: 19,
			9: 21,
			A: 1,
			B: 0,
			C: 5,
			D: 7,
			E: 9,
			F: 13,
			G: 15,
			H: 17,
			I: 19,
			J: 21,
			K: 2,
			L: 4,
			M: 18,
			N: 20,
			O: 11,
			P: 3,
			Q: 6,
			R: 8,
			S: 12,
			T: 14,
			U: 16,
			V: 10,
			W: 22,
			X: 25,
			Y: 24,
			Z: 23
		}, r = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").reduce(((e, t, n) => ({
			...e,
			[t]: n < 10 ? n : n - 10
		})), {});
		return String.fromCharCode(65 + t.slice(0, 15).split("").reduce(((e, t, i) => e + ((i + 1) % 2 ? n[t] : r[t])), 0) % 26) === t[15];
	},
	lv_pk: (e) => {
		let t = X(e);
		return /^(0[1-9]|[12]\d|3[01])(0[0-9]|1[0-2])\d{7}$|^32\d{9}$/.test(t) && (t.startsWith("32") || [
			"0",
			"1",
			"2"
		].includes(t[6]));
	},
	lt_ak: (e) => {
		let t = X(e);
		return /^\d{11}$/.test(t) && Au(Z(t, 0, 1), 1, 6) && ju(Z(t, 3, 5)) && Mu(Z(t, 5, 7)) && Fu(t);
	},
	lu_nif: (e) => {
		let t = X(e);
		return !!(/^\d{13}$/.test(t) && Au(Z(t, 0, 4), 1800, 2100) && ju(Z(t, 4, 6)) && Mu(Z(t, 6, 8))) && [
			2,
			1,
			2,
			1,
			2,
			1,
			2,
			1,
			2,
			1,
			2,
			1
		].reduce(((e, n, r) => e + Nu(Number(t[r]) * n)), 0) % 10 == 0 && ((e) => {
			let t = [
				[
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9
				],
				[
					1,
					2,
					3,
					4,
					0,
					6,
					7,
					8,
					9,
					5
				],
				[
					2,
					3,
					4,
					0,
					1,
					7,
					8,
					9,
					5,
					6
				],
				[
					3,
					4,
					0,
					1,
					2,
					8,
					9,
					5,
					6,
					7
				],
				[
					4,
					0,
					1,
					2,
					3,
					9,
					5,
					6,
					7,
					8
				],
				[
					5,
					9,
					8,
					7,
					6,
					0,
					4,
					3,
					2,
					1
				],
				[
					6,
					5,
					9,
					8,
					7,
					1,
					0,
					4,
					3,
					2
				],
				[
					7,
					6,
					5,
					9,
					8,
					2,
					1,
					0,
					4,
					3
				],
				[
					8,
					7,
					6,
					5,
					9,
					3,
					2,
					1,
					0,
					4
				],
				[
					9,
					8,
					7,
					6,
					5,
					4,
					3,
					2,
					1,
					0
				]
			], n = [
				[
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9
				],
				[
					1,
					5,
					7,
					6,
					2,
					8,
					3,
					0,
					9,
					4
				],
				[
					5,
					8,
					0,
					3,
					7,
					9,
					6,
					1,
					4,
					2
				],
				[
					8,
					9,
					1,
					6,
					0,
					4,
					3,
					5,
					2,
					7
				],
				[
					9,
					4,
					5,
					3,
					1,
					2,
					6,
					8,
					7,
					0
				],
				[
					4,
					2,
					8,
					6,
					5,
					7,
					3,
					9,
					0,
					1
				],
				[
					2,
					7,
					9,
					3,
					8,
					0,
					6,
					4,
					1,
					5
				],
				[
					7,
					0,
					4,
					6,
					9,
					1,
					3,
					2,
					5,
					8
				]
			], r = 0, i = ku(e).reverse();
			for (let e = 0; e < i.length; e++) r = t[r][n[e % 8][i[e]]];
			return r === 0;
		})(`${t.slice(0, 11)}${t[12]}`);
	},
	mt_nic: (e) => {
		let t = X(e);
		return /^\d{7}[MGAPLHBZ]$/.test(t) || /^\d{9}$/.test(t) && [
			"11",
			"22",
			"33",
			"44",
			"55",
			"66",
			"77",
			"88"
		].includes(t.slice(0, 2));
	},
	mt_pp: (e) => /^\d{7}$/.test(X(e)),
	nl_bsn: (e) => /^\d{9}$/.test(X(e)) && Pu(X(e), [
		9,
		8,
		7,
		6,
		5,
		4,
		3,
		2
	], ((e) => e % 11 == 10 ? -1 : e % 11)),
	pl_nip: (e) => /^\d{10}$/.test(X(e)) && Pu(X(e), [
		6,
		5,
		7,
		2,
		3,
		4,
		5,
		6,
		7
	], ((e) => e % 11 == 10 ? -1 : e % 11)),
	pl_pesel: (e) => {
		let t = X(e), n = Z(t, 2, 4);
		return /^\d{11}$/.test(t) && (ju(n) || Au(n, 21, 32) || Au(n, 41, 52) || Au(n, 61, 72) || Au(n, 81, 92)) && Mu(Z(t, 4, 6)) && Pu(t, [
			1,
			3,
			7,
			9,
			1,
			3,
			7,
			9,
			1,
			3
		], ((e) => (10 - e % 10) % 10));
	},
	pt_nif: (e) => /^\d{9}$/.test(X(e)) && Pu(X(e), [
		9,
		8,
		7,
		6,
		5,
		4,
		3,
		2
	], ((e) => {
		let t = 11 - e % 11;
		return t >= 10 ? 0 : t;
	})),
	ro_cnp: (e) => {
		let t = X(e), n = Z(t, 7, 9), r = t[0] === "9" && t.slice(1, 4) === "000";
		return /^\d{13}$/.test(t) && Au(Z(t, 0, 1), 1, 9) && (r || ju(Z(t, 3, 5)) && Mu(Z(t, 5, 7))) && (Au(n, 1, 47) || n === 51 || n === 52) && Pu(t, [
			2,
			7,
			9,
			1,
			4,
			6,
			3,
			5,
			8,
			2,
			7,
			9
		], ((e) => e % 11 == 10 ? 1 : e % 11));
	},
	sk_rc: (e) => {
		let t = X(e), n = Z(t, 2, 4);
		return /^\d{9,10}$/.test(t) && (ju(n) || Au(n, 51, 62)) && Mu(Z(t, 4, 6));
	},
	si_pin: (e) => {
		let t = X(e);
		return /^\d{8}$/.test(t) && Au(Z(t, 0, 7), 1e6, 9999999) && Pu(t, [
			8,
			7,
			6,
			5,
			4,
			3,
			2
		], ((e) => {
			let t = 11 - e % 11;
			return t === 10 ? 0 : t === 11 ? -1 : t;
		}));
	},
	se_pin: (e) => {
		let t = X(e);
		if (!/^\d{10}$|^\d{12}$/.test(t)) return !1;
		if (t.length === 12) {
			if (![
				"18",
				"19",
				"20"
			].includes(t.slice(0, 2))) return !1;
			t = t.slice(2);
		}
		let n = Z(t, 4, 6);
		return ju(Z(t, 2, 4)) && (Mu(n) || Au(n, 61, 91)) && Iu(t, [
			2,
			1,
			2,
			1,
			2,
			1,
			2,
			1,
			2
		]);
	}
}, Ru = {
	ee_ik: "39901011231",
	es_nif: "00000000T",
	is_kt: "0101000000",
	it_cf: "AAAAAA00A01A000H",
	mt_nic: "0000000M",
	mt_pp: "0000000",
	pl_pesel: "44051401458",
	pl_nip: "8567346215"
}, zu = {
	at_stn: "Steuernummer (Austria)",
	be_nrn: "National Registration Number (Belgium)",
	bg_ucn: "Unified Civil Number (Bulgaria)",
	hr_oib: "OIB (Croatia)",
	cy_tic: "Tax Identification Code (Cyprus)",
	cz_rc: "Rodné číslo (Czech Republic)",
	dk_cpr: "CPR (Denmark)",
	ee_ik: "Isikukood (Estonia)",
	es_nif: "NIF (Spain)",
	fi_hetu: "HETU (Finland)",
	fr_spi: "Numéro fiscal (France)",
	fr_nir: "NIR (France)",
	de_stn: "Steuer-ID (Germany)",
	gr_afm: "AFM (Greece)",
	hu_ad: "Adóazonosító (Hungary)",
	ie_ppsn: "PPSN (Ireland)",
	is_kt: "Kennitala (Iceland)",
	it_cf: "Codice fiscale (Italy)",
	lv_pk: "Personas kods (Latvia)",
	lt_ak: "Asmens kodas (Lithuania)",
	lu_nif: "NIF (Luxembourg)",
	mt_nic: "National Identity Card (Malta)",
	mt_pp: "Passport (Malta)",
	nl_bsn: "BSN (Netherlands)",
	pl_pesel: "PESEL (Poland)",
	pl_nip: "NIP (Poland)",
	pt_nif: "NIF (Portugal)",
	ro_cnp: "CNP (Romania)",
	sk_rc: "Rodné číslo (Slovakia)",
	si_pin: "EMŠO (Slovenia)",
	se_pin: "Personnummer (Sweden)"
}, Q = () => {
	let e = f().stripeSession;
	if (!e) throw Error("No active Stripe onramp session");
	return e;
}, $ = () => {
	let { stripeSession: e, controller: t } = f();
	return e !== null && !(t.current?.signal.aborted ?? 1);
}, Bu = () => {
	let { controller: e } = f();
	if (!e.current) throw Error("No active abort controller");
	return e.current.signal;
}, Vu = async () => {
	let e = Q().onramp;
	if (!e.getMissingIdentifiers) throw Error("Stripe onramp getMissingIdentifiers is unavailable");
	let t = await e.getMissingIdentifiers();
	if (!$()) return !1;
	let n = Q();
	return l({ stripeSession: {
		...n,
		context: {
			...n.context,
			kycMissingIdentifiers: t.identifiers,
			kycMissingAlternatives: t.alternatives
		}
	} }), (({ identifiers: e }) => e.length > 0)(t);
}, Hu = ({ stripeKycRegion: e, sourceCurrency: t }) => {
	if (e === "eu" || e === "us") return e;
	let n = t.toUpperCase();
	if (n === "EUR") return "eu";
	if (n === "USD") return "us";
	throw Error(`Unsupported source currency for Stripe onramp: ${n}`);
}, Uu = (e) => ({
	providedFields: e.status === "active" ? e.provided_fields : [],
	kycTiers: e.status === "active" ? e.kyc_tiers : void 0
}), Wu = ({ customer: e, region: t }) => e.status === "active" && (t === "eu" ? ((e, t) => t === "verified" && e.includes("identifiers") && e.includes("attestation"))(e.provided_fields, Du(e.kyc_tiers)) : e.verifications.some(((e) => e.status === "verified"))), Gu = ({ customer: e, region: t, tier: n }) => t !== "us" || n !== "l0" || e.status !== "active" ? n : e.kyc_tiers?.some(((e) => e.tier === "l0" && e.verification_status === "rejected")) ? "l1" : n, Ku = async ({ customer: e, region: t, tier: n = "l0" }) => {
	let r = Gu({
		customer: e,
		region: t,
		tier: n
	}), { providedFields: i, kycTiers: a } = Uu(e);
	if (t !== "eu") return wu(r, i, t);
	if (Ou(a)) throw Error("Document verification was rejected. Contact Stripe support for help.");
	let o = (({ kycTiers: e, providedFields: t }) => Tu(t, Du(e)))({
		kycTiers: a,
		providedFields: i
	});
	return o !== "collect-identifiers" || await Vu() || (o = Eu("collect-identifiers")), o;
}, qu = (e) => e ? "privyErrorCode" in e && typeof e.privyErrorCode == "string" ? e.privyErrorCode : "code" in e && typeof e.code == "string" ? e.code : null : null, Ju = ({ eventType: e, error: t, errorCode: n, attempt: r, context: i, stripeSessionId: a }) => {
	let o = h.getState();
	if (!o) return;
	let s = o.stripeSession, c = i ?? s?.context.config;
	c && o.privy.track({
		name: "stripe_onramp_client_operation",
		properties: {
			event_type: e,
			error_code: n ?? qu(t instanceof Error ? t : null),
			privy_session_id: c.sessionId,
			stripe_session_id: a ?? s?.context.stripeSessionId,
			source_currency: o.opts.source.selectedAsset.toLowerCase(),
			destination_currency: o.opts.destination.asset.toLowerCase(),
			destination_network: c.network,
			environment: c.environment,
			...r === void 0 ? {} : { attempt: r }
		}
	});
}, Yu = (e) => (e instanceof Error ? e.message : String(e)).toLowerCase().includes("user is not authenticated"), Xu = (e, t = "flow_failed") => {
	let n = e instanceof Error ? e : Error(String(e));
	if (console.error("[FiatOnramp:Stripe]", n), Yu(n)) return Ju({
		eventType: "link_auth_error",
		error: n
	}), void l({
		state: {
			status: "stripe-flow",
			step: "choose-email"
		},
		error: null,
		stripeElement: null,
		isLoading: !1
	});
	Ju({
		eventType: t,
		error: n
	}), l({
		state: { status: "provider-error" },
		error: n,
		isLoading: !1
	});
}, Zu = async () => {
	let e = Q(), { opts: t, amount: n } = f(), r = Qu(n);
	try {
		let n = $u({
			limits: await (async (e, t) => await e.fetchPrivyRoute(O, { query: {
				environment: t.environment,
				destination_chain: t.destinationChain,
				wallet_address: t.walletAddress
			} }))(e.privy, {
				environment: e.context.config.environment,
				destinationChain: t.destination.chain,
				walletAddress: t.destination.address
			}),
			sourceCurrency: t.source.selectedAsset
		});
		return n === null || r <= n;
	} catch {
		return !0;
	}
}, Qu = (e) => {
	let t = e.trim();
	if (!/^\d+(?:\.\d*)?$/.test(t)) throw Error("Enter a valid amount and try again.");
	let n = Number.parseFloat(t);
	if (!Number.isFinite(n)) throw Error("Enter a valid amount and try again.");
	return n;
}, $u = ({ limits: e, sourceCurrency: t }) => {
	let n = Object.values(e.limits[`${t.toLowerCase()}.fiat`] ?? {}).flat();
	return n.length ? Math.max(...n.map(((e) => e.limit))) : null;
}, ed = async ({ customer: e, loader: t, tier: n }) => {
	if (!$()) return;
	let { providedFields: r } = Uu(e), i = Q(), a = i.context.kycRegion ?? "us", o = n ?? (({ customer: e, region: t }) => {
		if (e.status !== "active") return null;
		if (t === "eu") return Wu({
			customer: e,
			region: t
		}) ? null : "l2";
		let n = (t) => e.kyc_tiers?.some(((e) => e.tier === t && e.verification_status === "verified"));
		return n("l2") ? null : n("l1") ? "l2" : n("l0") ? "l1" : Gu({
			customer: e,
			region: t,
			tier: "l0"
		});
	})({
		customer: e,
		region: a
	});
	if (!o) throw new M("Checkout failed: transaction_limit_reached", void 0, N.ONRAMP_TRANSACTION_LIMIT_REACHED);
	let s = Gu({
		customer: e,
		region: a,
		tier: o
	});
	if (a === "eu") {
		let n = await Ku({
			customer: e,
			region: a
		});
		if (!$()) return;
		if (!n) throw Error("Stripe could not continue identity verification. Try again.");
		l({
			stripeSession: {
				...i = Q(),
				context: {
					...i.context,
					...t ? { documentVerificationAction: {
						type: "retry-payment",
						loader: t
					} } : {},
					kycTier: s,
					kycProvidedFields: r
				}
			},
			state: {
				status: "stripe-flow",
				step: n
			},
			isLoading: !1
		});
		return;
	}
	let c = await Ku({
		customer: e,
		region: a,
		tier: s
	});
	if (!$()) return;
	let u = {
		...(i = Q()).context,
		...s === "l2" && t ? { documentVerificationAction: {
			type: "retry-payment",
			loader: t
		} } : {},
		kycTier: s,
		kycProvidedFields: r
	};
	if (c) l({
		stripeSession: {
			...i,
			context: u
		},
		state: {
			status: "stripe-flow",
			step: c
		},
		isLoading: !1
	});
	else {
		if (s !== "l2") throw Error("Stripe could not continue identity verification. Try again.");
		l({
			stripeSession: {
				...i,
				context: u
			},
			state: {
				status: "stripe-flow",
				step: "verify-documents"
			},
			isLoading: !1
		});
	}
}, td = async (e, { environment: t }) => (await e.fetchPrivyRoute(C, { query: { environment: t } })).data, nd = [
	"aptos",
	"avalanche",
	"arbitrum",
	"base",
	"bitcoin",
	"ethereum",
	"optimism",
	"polygon",
	"solana",
	"stellar",
	"sui",
	"tempo",
	"worldchain",
	"xrpl"
], rd = 2e3, id = (e) => {
	if (((e) => nd.some(((t) => t === e)))(e)) return e;
	throw Error(`Unsupported Stripe onramp network: ${e}`);
}, ad = async (e, t) => await e.fetchPrivyRoute(S, { body: {
	session_id: t.sessionId,
	environment: t.environment,
	session: t.session
} }), od = (e) => {
	let t = sd(e?.source_currency?.toLowerCase());
	return {
		currencySymbol: t,
		paymentMethodLabel: null,
		fee: e?.fee && t ? `${t}${e.fee}` : null,
		destinationAmount: cd(e?.destination_amount),
		destinationToken: e?.destination_currency?.toUpperCase() ?? null,
		destinationNetwork: ld(e?.destination_network),
		sourceAmount: e?.source_total_amount ?? null,
		quoteExpiresAt: e?.quote_expiration ?? null
	};
}, sd = (e) => e === "usd" ? "$" : e === "eur" ? "€" : e === "gbp" ? "£" : null, cd = (e) => e ? e.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1") : null, ld = (e) => e ? e.split(/[-_]/).map(((e) => `${e.slice(0, 1).toUpperCase()}${e.slice(1)}`)).join(" ") : null, ud = (e) => {
	let t = pd(e);
	if (t === N.ONRAMP_MINIMUM_IDENTITY_VERIFICATION_REQUIRED) return "l0";
	if (t === N.ONRAMP_IDENTITY_VERIFICATION_REQUIRED) return "l1";
	if (t === N.ONRAMP_DOCUMENT_VERIFICATION_REQUIRED) return "l2";
	if (t === "crypto_onramp_missing_minimum_identity_verification") return "l0";
	if (t === "crypto_onramp_missing_identity_verification") return "l1";
	if (t === "crypto_onramp_missing_document_verification") return "l2";
	let n = md(e);
	return n.includes("crypto_onramp_missing_minimum_identity_verification") ? "l0" : n.includes("crypto_onramp_missing_identity_verification") ? "l1" : n.includes("crypto_onramp_missing_document_verification") ? "l2" : n.toLowerCase().includes("minimum identity verification") ? "l0" : n.toLowerCase().includes("identity verification") ? "l1" : n.toLowerCase().includes("document verification") ? "l2" : null;
}, dd = (e) => {
	let t = pd(e);
	return t === N.ONRAMP_TRANSACTION_LIMIT_REACHED || t === "transaction_limit_reached" || t === "crypto_onramp_transaction_limit_reached";
}, fd = (e) => {
	let t = pd(e);
	return t === N.ONRAMP_WALLET_OWNERSHIP_REQUIRED || t === "crypto_onramp_wallet_ownership_verification_required" || t === "wallet_ownership_verification_required";
}, pd = (e) => {
	if (!e || typeof e != "object") return null;
	if ("code" in e && typeof e.code == "string") return e.code;
	if ("error" in e) {
		let t = e.error;
		if (t && typeof t == "object" && "code" in t && typeof t.code == "string") return t.code;
	}
	return null;
}, md = (e) => {
	if (!e) return "";
	let t = [];
	if (e instanceof Error ? t.push(e.name, e.message) : t.push(String(e)), typeof e == "object" && ("code" in e && t.push(String(e.code)), "type" in e && t.push(String(e.type)), "error" in e)) {
		let n = e.error;
		typeof n == "object" && n && "message" in n && t.push(String(n.message)), typeof n == "object" && n && "code" in n && t.push(String(n.code));
	}
	return t.join(" ");
}, hd = (e, t) => {
	let n = e.find(((e) => e.id === t));
	if (!n?.card) return null;
	let r = n.card.brand ? `${n.card.brand.charAt(0).toUpperCase()}${n.card.brand.slice(1)}` : "Card";
	return n.card.last4 ? `${r} •••• ${n.card.last4}` : r;
}, gd = async ({ paymentToken: e, loader: t }) => {
	let n = Q();
	try {
		let r, i, { opts: a, amount: o } = f(), { config: c, cryptoCustomerId: u } = n.context;
		if (!u) throw Error("Missing cryptoCustomerId");
		t === "inline" ? l({
			stripeSession: {
				...n,
				context: {
					...n.context,
					paymentToken: e
				}
			},
			isLoading: !0
		}) : t === "screen" && l({
			stripeSession: {
				...n,
				context: {
					...n.context,
					paymentToken: e
				}
			},
			state: {
				status: "stripe-flow",
				step: "checkout"
			},
			isLoading: !1
		});
		let d = {
			crypto_customer_id: u,
			payment_token: e,
			source_amount: o || "0",
			source_currency: a.source.selectedAsset.toUpperCase(),
			destination_currency: a.destination.asset,
			destination_network: c.network,
			wallet_address: a.destination.address
		}, p = async () => await ad(n.privy, {
			sessionId: c.sessionId,
			environment: c.environment,
			session: d
		});
		try {
			let e;
			try {
				e = await p();
			} catch (t) {
				if (!fd(t)) throw t;
				let { opts: r, signWalletOwnershipMessage: i } = f();
				if (await s({
					onramp: n.onramp,
					walletAddress: r.destination.address,
					network: id(c.network),
					signMessage: i
				}), !$()) return;
				e = await p();
			}
			r = e.id, i = e.transaction_details;
		} catch (e) {
			let r = ud(e);
			if (!r && !dd(e)) throw e;
			return $() ? await ed({
				customer: await Cu(n.privy, { environment: c.environment }),
				loader: t,
				tier: r
			}) : void 0;
		}
		if (!$()) return;
		let m = Q().context.paymentMethodLabel ?? null;
		if (!m) try {
			m = hd(await td(n.privy, { environment: c.environment }), e);
		} catch {}
		let h = {
			...od(i),
			paymentMethodLabel: m
		}, g = Q();
		l({
			stripeSession: {
				...g,
				context: {
					...g.context,
					stripeSessionId: r,
					checkoutDetails: h
				}
			},
			stripeConfirmCheckoutDetails: h,
			state: {
				status: "stripe-flow",
				step: "confirm-checkout"
			},
			isLoading: !1
		});
	} catch (e) {
		Xu(e);
	}
}, _d = async (e) => {
	let t = Q();
	try {
		let { opts: n } = f(), r = t.context.config.network, i = await (async (e, { environment: t }) => (await e.fetchPrivyRoute(w, { query: { environment: t } })).data)(t.privy, { environment: t.context.config.environment });
		if (!$()) return;
		if (!i.some(((e) => e.wallet_address === n.destination.address && e.network === r))) {
			try {
				await t.onramp.registerWalletAddress(n.destination.address, id(r));
			} catch (e) {
				if (console.warn("[FiatOnramp:Stripe] registerWalletAddress failed:", e), Yu(e)) return void Xu(e);
				Ju({
					eventType: "wallet_registration_error",
					error: e
				});
			}
			if (!$()) return;
		}
		if (!e?.skipTokenCheck) {
			let e = [];
			try {
				e = await td(t.privy, { environment: t.context.config.environment });
			} catch {}
			if (!$()) return;
			if (e.length > 0) {
				let t = /* @__PURE__ */ new Set(), n = e.filter(((e) => {
					let n = `${e.type}:${e.card?.brand ?? ""}:${e.card?.last4 ?? ""}`;
					return !t.has(n) && (t.add(n), !0);
				})), r = Q();
				l({
					stripeSession: {
						...r,
						context: {
							...r.context,
							savedPaymentTokens: n
						}
					},
					state: {
						status: "stripe-flow",
						step: "select-payment"
					},
					isLoading: !1
				});
				return;
			}
		}
		l({
			stripeElement: null,
			state: {
				status: "stripe-flow",
				step: "payment"
			},
			isLoading: !1
		});
		let a = t.context.kycRegion ?? "us", o = await u(t.onramp.collectPaymentMethod({
			payment_method_types: a === "eu" ? ["card"] : ["card", "us_bank_account"],
			wallets: {
				applePay: "auto",
				googlePay: "auto"
			}
		}, ((e) => {
			if ($()) {
				if (!e.cryptoPaymentToken) return void Xu(Error("Payment method selection was cancelled"), "flow_cancelled");
				gd({
					paymentToken: e.cryptoPaymentToken,
					loader: "screen"
				});
			}
		})).catch(((e) => (Xu(e), null))), 3e4, Bu());
		$() && o && l({ stripeElement: o });
	} catch (e) {
		Xu(e);
	}
}, vd = async () => {
	let e, t = m();
	if (!t) return;
	let n = f(), r = b(t), i = t.payment_method_category ?? t.payment_method, a = "default";
	n.pickedQuote && b(n.pickedQuote) === r && (n.pickedQuote.payment_method_category ?? n.pickedQuote.payment_method) === i ? a = "user" : n.opts.preferredProvider && p(t, n.opts.preferredProvider) && (a = "app");
	let o = {
		name: "sdk_fiat_on_ramp_checkout_started",
		properties: {
			provider: r,
			paymentMethod: i,
			selectedBy: a,
			preferredProvider: n.opts.preferredProvider ?? null,
			environment: n.opts.environment
		}
	}, { opts: s, amount: d, getProviderUrl: _, getStatus: v, controller: x } = n;
	x.current = new AbortController();
	let { signal: S } = x.current, C = s.source.selectedAsset, w = () => {
		if (S.aborted) return !0;
		let e = h.getState();
		if (!e) return !0;
		let n = g(e);
		return e.amount !== d || e.opts.source.selectedAsset !== C || !((e, t) => e?.provider === t.provider && e?.payment_method === t.payment_method && (e?.sub_provider ?? null) === (t.sub_provider ?? null))(n, t);
	}, T = t.provider;
	if (T === "stripe" || T === "stripe-sandbox") {
		l({ isLoading: !0 });
		let { email: e, phone: r, privy: i } = n;
		try {
			let a = await _({
				source: {
					asset: s.source.selectedAsset.toUpperCase(),
					amount: d || "0"
				},
				destination: {
					asset: s.destination.asset,
					chain: s.destination.chain,
					address: s.destination.address
				},
				provider: t.provider,
				sub_provider: t.sub_provider ?? void 0,
				payment_method: t.payment_method
			}, S);
			if (w()) return;
			let p = yd(a), m = T === "stripe" ? "production" : "sandbox", h = {
				publishableKey: p.publishable_key,
				network: p.network,
				sessionId: p.session_id,
				userEmail: e ?? "",
				userPhone: r,
				environment: m
			};
			try {
				await (async (e, t) => {
					let n;
					c();
					try {
						({loadCryptoOnrampAndInitialize: n} = await import("./stripe.esm-FE8fh0B0.js"));
					} catch {
						throw Error("@stripe/crypto is required for Stripe onramp but could not be loaded. Ensure the package is installed.");
					}
					let { controller: r } = f();
					r.current = new AbortController();
					let i = await u(Promise.resolve(n(t.publishableKey, { theme: "stripe" })), 15e3, r.current.signal);
					if (!i) throw Error("Stripe crypto SDK unavailable");
					let a = crypto.randomUUID();
					l({ stripeSession: {
						id: a,
						onramp: i,
						privy: e,
						context: {
							sessionId: a,
							config: t
						}
					} });
				})(i, h);
			} catch (e) {
				throw Ju({
					eventType: "sdk_init_error",
					error: e,
					context: h
				}), e;
			}
			n.privy.track(o);
			let g = Q();
			if (!g) return;
			let v = await Cu(g.privy, { environment: m });
			if (!$()) return;
			if (v.status === "active") {
				let e = Q(), t = Hu({
					stripeKycRegion: v.kyc_region,
					sourceCurrency: s.source.selectedAsset
				});
				l({
					stripeSession: {
						...e,
						context: {
							...e.context,
							cryptoCustomerId: v.crypto_customer_id,
							kycRegion: t,
							kycProvidedFields: v.provided_fields
						}
					},
					isLoading: !0
				}), await (async ({ authIntentId: e, onReady: t }) => {
					let n = Q(), r = !1, i = async () => {
						if (!r) {
							r = !0;
							try {
								await t();
							} catch (e) {
								if (!$()) return;
								Xu(e);
							}
						}
					};
					if (!e) return void await i();
					let a = null;
					try {
						a = await u(n.onramp.authenticate(e, ((e) => {
							$() && (e.result === "success" ? i() : Xu(Error(`Link authentication ${e.result}`)));
						})), 3e4, Bu());
					} catch (e) {
						if (!$()) return;
						Ju({
							eventType: "link_auth_error",
							error: e
						}), l({
							state: {
								status: "stripe-flow",
								step: "choose-email"
							},
							isLoading: !1
						});
						return;
					}
					$() && (a ? l({
						state: {
							status: "stripe-flow",
							step: "authenticating"
						},
						stripeElement: a,
						isLoading: !1
					}) : await i());
				})({
					authIntentId: v.link_auth_intent_id,
					onReady: async () => {
						if ($()) {
							if (t === "eu") {
								if (Wu({
									customer: v,
									region: t
								})) {
									let e = await Zu();
									if ($()) {
										if (!e) return await ed({ customer: v });
										await _d();
									}
								} else {
									let e = await Ku({
										customer: v,
										region: t
									}) ?? "collect-name";
									if (!$()) return;
									l({
										state: {
											status: "stripe-flow",
											step: e
										},
										isLoading: !1
									});
								}
							} else if (Wu({
								customer: v,
								region: t
							})) {
								let e = await Zu();
								if (!$()) return;
								if (!e) return await ed({ customer: v });
								await _d();
							} else l({
								state: {
									status: "stripe-flow",
									step: "collect-name"
								},
								isLoading: !1
							});
						}
					}
				});
			} else l({
				state: {
					status: "stripe-flow",
					step: "choose-email"
				},
				isLoading: !1
			});
		} catch (e) {
			if (console.error("[FiatOnramp:Stripe] Init failed:", e), w()) return;
			l({
				state: { status: "provider-error" },
				isLoading: !1,
				error: Error("Something went wrong setting up checkout. Please try again.")
			});
		}
		return;
	}
	let E = j();
	if (!E) return void l({
		state: { status: "provider-error" },
		error: Error("Unable to open payment window")
	});
	l({ isLoading: !0 });
	let D = () => {
		try {
			E.closed || E.close();
		} catch {}
	};
	try {
		let n = await _({
			source: {
				asset: s.source.selectedAsset.toUpperCase(),
				amount: d || "0"
			},
			destination: {
				asset: s.destination.asset,
				chain: s.destination.chain,
				address: s.destination.address
			},
			provider: t.provider,
			sub_provider: t.sub_provider ?? void 0,
			payment_method: t.payment_method,
			redirect_url: window.location.origin
		}, S);
		if (w()) return void D();
		if (n.type !== "url") throw Error("Expected URL response for popup-based provider");
		E.location.href = n.url, e = n.session_id;
	} catch (e) {
		if (console.error("[FiatOnramp] Unable to start payment session", e), D(), w()) return;
		l({
			state: { status: "provider-error" },
			isLoading: !1,
			error: Error("Unable to start payment session")
		});
		return;
	}
	n.privy.track(o), l({ isLoading: !1 }), l({ state: {
		status: "provider-confirming",
		checkoutClosed: !1
	} });
	let O = setInterval((() => {
		!S.aborted && E.closed && document.hasFocus() && (clearInterval(O), l({ state: {
			status: "provider-confirming",
			checkoutClosed: !0
		} }));
	}), 1e3), k = await y({
		operation: async () => {
			let n = await v({
				session_id: e,
				provider: t.provider
			});
			return n.status !== "processing" || S.aborted || (clearInterval(O), l({ state: {
				status: "provider-confirming",
				checkoutClosed: !1
			} })), n;
		},
		until: (e) => e.status === "completed" || e.status === "failed" || e.status === "cancelled",
		delay: 0,
		interval: 2e3,
		attempts: 300,
		signal: S
	}).finally((() => clearInterval(O)));
	if (!S.aborted && k.status !== "aborted") {
		if (k.status === "max_attempts") return D(), k.error ? (console.error(k.error), void l({
			state: { status: "select-amount" },
			isLoading: !1,
			error: Error("Unable to check payment status. Please try again.")
		})) : void l({
			state: { status: "provider-error" },
			error: Error("Could not confirm payment status yet.")
		});
		k.result?.status === "completed" ? (D(), l({ state: { status: "provider-success" } })) : (D(), l({
			state: { status: "provider-error" },
			error: Error(`Transaction ${k.result?.status ?? "failed"}`)
		}));
	}
}, yd = (e) => {
	if (e && typeof e == "object" && "publishable_key" in e && "network" in e && "session_id" in e) return e;
	throw Error("Unexpected response shape from provider_session_url for Stripe");
}, bd = () => {
	let e = d();
	e && e.length > 0 && l({ state: {
		status: "select-payment-method",
		quotes: e
	} });
}, xd = () => {
	o(), f().quotesRequest?.abort(), l({
		state: { status: "select-source-asset" },
		quotesRequest: null,
		isLoading: !1,
		localSelectedQuote: m(),
		localQuotes: [],
		quotesWarning: null,
		quotesErrors: null
	});
}, Sd = (e) => !e || typeof e != "object" ? null : e.transaction_details?.last_error ?? null, Cd = "The card was declined. Try another Visa or Mastercard.", wd = {
	card_declined: Cd,
	generic_card_decline: Cd,
	generic_decline: Cd,
	insufficient_funds: "The card has insufficient funds. Try another Visa or Mastercard.",
	card_does_not_support_crypto_purchase: "The card does not support crypto purchases. Try another Visa or Mastercard.",
	card_not_supported: "This card is not supported. Try a Visa or Mastercard.",
	card_velocity_exceeded: "The card issuer declined repeated attempts. Wait a few minutes before trying again, or use another card.",
	expired_card: "The card has expired. Try another Visa or Mastercard.",
	incorrect_cvc: "The security code is incorrect. Check the card details or try another card.",
	incorrect_number: "The card number is incorrect. Check the card details or try another card.",
	processing_error: "The payment could not be processed. Try again or use another card.",
	transaction_failed: "The payment failed. Try another Visa or Mastercard."
}, Td = class extends M {
	constructor(e) {
		super(wd[e] ?? Cd, void 0, N.ONRAMP_PAYMENT_METHOD_DECLINED), this.declineReason = e, this.name = "StripePaymentMethodError";
	}
}, Ed = /* @__PURE__ */ new Set([
	"card_declined",
	"generic_card_decline",
	"generic_decline",
	"insufficient_funds",
	"card_does_not_support_crypto_purchase",
	"card_not_supported",
	"transaction_failed"
]), Dd = /* @__PURE__ */ new Set([
	"decline",
	"declined",
	"insufficient"
]), Od = (e) => Ed.has(e) || e.toLowerCase().split("_").some(((e) => Dd.has(e))), kd = [
	{
		pattern: /insufficient funds/i,
		reason: "insufficient_funds"
	},
	{
		pattern: /repeated attempts too frequently|exceeding its amount limit/i,
		reason: "card_velocity_exceeded"
	},
	{
		pattern: /card was declined/i,
		reason: "card_declined"
	},
	{
		pattern: /does not support this type of purchase/i,
		reason: "card_does_not_support_crypto_purchase"
	},
	{
		pattern: /card has expired|expired card/i,
		reason: "expired_card"
	},
	{
		pattern: /security code is incorrect/i,
		reason: "incorrect_cvc"
	},
	{
		pattern: /card number is incorrect/i,
		reason: "incorrect_number"
	},
	{
		pattern: /error occurred while processing your card/i,
		reason: "processing_error"
	}
], Ad = (e) => {
	if (!(e instanceof Error && e.message)) return null;
	let t = kd.find((({ pattern: t }) => t.test(e.message)));
	return t ? new Td(t.reason) : null;
}, jd = (e) => e instanceof Error && /unable to secure your crypto/i.test(e.message) ? Error("We could not complete your purchase. Any charge will be refunded — contact support if it does not appear within a few days.") : null, Md = () => {
	if (h.getState()?.error instanceof Td) return l({
		error: null,
		stripeElement: null,
		state: {
			status: "stripe-flow",
			step: "payment"
		},
		isLoading: !0
	}), void _d();
	l({
		error: null,
		isLoading: !1,
		state: { status: "select-amount" }
	});
}, Nd = () => {
	let { error: e, isLoading: t } = h.getState() ?? {};
	e instanceof Td || !m() ? Md() : t || (l({ isLoading: !0 }), vd());
}, Pd = (e) => {
	l({
		localSelectedQuote: e,
		pickedQuote: e,
		state: { status: "select-amount" }
	});
}, Fd = (e) => {
	let { opts: t } = f(), n = v({
		quotes: d() ?? [],
		brand: e,
		current: m(),
		preferredPaymentMethod: t.preferredPaymentMethod
	});
	l({
		localSelectedQuote: n,
		...n ? { pickedQuote: n } : {}
	});
}, Id = (e) => {
	let { opts: t, amount: n, quotesRequest: r } = f();
	r?.abort();
	let i = {
		...t,
		source: {
			...t.source,
			selectedAsset: e
		}
	};
	l({
		opts: i,
		state: { status: "select-amount" },
		quotesRequest: null,
		localSelectedQuote: m(),
		localQuotes: [],
		quotesWarning: null,
		quotesErrors: null,
		isLoading: !0
	}), _(n, i);
}, Ld = ({ element: e, minHeight: t, bleed: n = !1 }) => {
	let r = (0, W.useRef)(null);
	return (0, W.useEffect)((() => (r.current && e && r.current.replaceChildren(e), () => {
		r.current && r.current.replaceChildren();
	})), [e]), /*#__PURE__*/ (0, Y.jsxs)("div", {
		style: {
			minHeight: t,
			margin: n ? "0 -1rem" : void 0
		},
		children: [e ? null : /*#__PURE__*/ (0, Y.jsx)("div", {
			style: {
				alignItems: "center",
				display: "flex",
				justifyContent: "center",
				minHeight: t
			},
			children: /*#__PURE__*/ (0, Y.jsx)(ee, { size: "32px" })
		}), /*#__PURE__*/ (0, Y.jsx)("div", { ref: r })]
	});
}, Rd = (e, t) => e !== "collect-address" || t.kycRegion !== "eu" || t.kycAddress?.country ? e : "collect-country", zd = (e) => {
	$() && l({ state: {
		status: "stripe-flow",
		step: Rd(e, Q().context)
	} });
}, Bd = ({ city: e, country: t }) => {
	let n = Q(), r = n.context, i = [
		...r.kycProvidedFields ?? [],
		"birth_city",
		"birth_country"
	];
	l({ stripeSession: {
		...n,
		context: {
			...r,
			kycBirthCity: e,
			kycBirthCountry: t,
			kycProvidedFields: i
		}
	} }), zd(Eu("collect-birth-location"));
}, Vd = async (e, t) => (await e.fetchPrivyRoute(x, { params: { session_id: t } })).client_secret, Hd = async (e, t) => {
	let n = await e.fetchPrivyRoute(T, { params: { session_id: t } });
	return {
		quoteExpiresAt: n.quote_expiration,
		sourceTotalAmount: n.source_total_amount,
		fee: n.fee,
		destinationAmount: n.destination_amount
	};
}, Ud = /* @__PURE__ */ new Set(["transaction_limit_reached", "location_not_supported"]), Wd = (e) => e === "transaction_limit_reached" ? new M("Checkout failed: transaction_limit_reached", void 0, N.ONRAMP_TRANSACTION_LIMIT_REACHED) : Error(`Checkout failed: ${e ?? "unknown error"}`), Gd = (e) => !!(e && typeof e == "object" && "message" in e && typeof e.message == "string" && e.message.toLowerCase().includes("quote expired")), Kd = async () => {
	let e = Q();
	try {
		let { stripeSessionId: t } = e.context;
		if (!t) throw Error("Missing stripeSessionId");
		l({ isLoading: !0 });
		for (let n = 0; n < 3; n++) {
			let r;
			if (!$()) return;
			try {
				r = await e.onramp.performCheckout(t, (async (t) => await Vd(e.privy, t)));
			} catch (r) {
				let i = Ad(r);
				if (i) throw Ju({
					eventType: "checkout_error",
					error: r,
					errorCode: i.declineReason,
					attempt: n + 1,
					stripeSessionId: t
				}), i;
				let a = jd(r);
				if (a) throw Ju({
					eventType: "checkout_error",
					error: r,
					errorCode: "crypto_delivery_failed",
					attempt: n + 1,
					stripeSessionId: t
				}), a;
				if (!Gd(r)) throw r;
				Ju({
					eventType: "checkout_error",
					error: r,
					errorCode: "quote_expired",
					attempt: n + 1,
					stripeSessionId: t
				}), await Hd(e.privy, t);
				continue;
			}
			if (r.successful) {
				if (!$()) return;
				l({
					state: { status: "provider-success" },
					isLoading: !1
				});
				return;
			}
			let i = Sd(r);
			if (Ju({
				eventType: "checkout_error",
				errorCode: i,
				attempt: n + 1,
				stripeSessionId: t
			}), !i || Ud.has(i)) throw Wd(i);
			if (Od(i)) throw new Td(i);
			if (!$()) return;
			if (i === "charged_with_expired_quote") await Hd(e.privy, t);
			else if (i === "quote_rate_drifted") {
				let { opts: n, amount: r } = f(), { config: i, cryptoCustomerId: a, paymentToken: o } = e.context;
				if (!a || !o) throw Error("Cannot recreate session: missing customer or payment token");
				t = (await ad(e.privy, {
					sessionId: i.sessionId,
					environment: i.environment,
					session: {
						crypto_customer_id: a,
						payment_token: o,
						source_amount: r || "0",
						source_currency: n.source.selectedAsset.toUpperCase(),
						destination_currency: n.destination.asset,
						destination_network: i.network,
						wallet_address: n.destination.address
					}
				})).id;
				let s = Q();
				l({ stripeSession: {
					...s,
					context: {
						...s.context,
						stripeSessionId: t
					}
				} });
			} else {
				if (i === "missing_kyc") {
					let t = await Cu(e.privy, { environment: e.context.config.environment });
					if (!$()) return;
					let { providedFields: n } = Uu(t), r = Q(), i = r.context.kycRegion ?? "us", a = Gu({
						customer: t,
						region: i,
						tier: "l0"
					}), o = await Ku({
						customer: t,
						region: i,
						tier: a
					});
					if (!$()) return;
					if (r = Q(), !o) throw Error("Checkout failed: missing_kyc but all fields already provided");
					l({
						stripeSession: {
							...r,
							context: {
								...r.context,
								documentVerificationAction: { type: "retry-checkout" },
								kycTier: a,
								kycProvidedFields: n
							}
						},
						state: {
							status: "stripe-flow",
							step: o
						}
					});
					return;
				}
				if (i === "missing_document_verification") {
					let t = await Cu(e.privy, { environment: e.context.config.environment });
					if (!$()) return;
					let { providedFields: n } = Uu(t), r = Q(), i = await Ku({
						customer: t,
						region: r.context.kycRegion ?? "us",
						tier: "l2"
					});
					if (!$()) return;
					let a = {
						...(r = Q()).context,
						documentVerificationAction: { type: "retry-checkout" },
						kycTier: "l2",
						kycProvidedFields: n
					};
					l(i ? {
						stripeSession: {
							...r,
							context: a
						},
						state: {
							status: "stripe-flow",
							step: i
						},
						isLoading: !1
					} : {
						stripeSession: {
							...r,
							context: a
						},
						state: {
							status: "stripe-flow",
							step: "verify-documents"
						},
						isLoading: !1
					});
					return;
				}
				if (i === "missing_consumer_wallet") {
					let { opts: t } = f();
					await e.onramp.registerWalletAddress(t.destination.address, id(e.context.config.network));
				} else {
					if (i !== "wallet_ownership_verification_required") throw Error(`Checkout failed: ${i}`);
					{
						let { opts: t, signWalletOwnershipMessage: n } = f();
						await s({
							onramp: e.onramp,
							walletAddress: t.destination.address,
							network: id(e.context.config.network),
							signMessage: n
						});
					}
				}
			}
		}
		throw Error("Checkout failed after maximum retry attempts");
	} catch (e) {
		Xu(e);
	}
}, qd = [
	{
		code: "AT",
		name: "Austria"
	},
	{
		code: "BE",
		name: "Belgium"
	},
	{
		code: "BG",
		name: "Bulgaria"
	},
	{
		code: "HR",
		name: "Croatia"
	},
	{
		code: "CY",
		name: "Cyprus"
	},
	{
		code: "CZ",
		name: "Czech Republic"
	},
	{
		code: "DK",
		name: "Denmark"
	},
	{
		code: "EE",
		name: "Estonia"
	},
	{
		code: "FI",
		name: "Finland"
	},
	{
		code: "FR",
		name: "France"
	},
	{
		code: "DE",
		name: "Germany"
	},
	{
		code: "GR",
		name: "Greece"
	},
	{
		code: "HU",
		name: "Hungary"
	},
	{
		code: "IE",
		name: "Ireland"
	},
	{
		code: "IT",
		name: "Italy"
	},
	{
		code: "LV",
		name: "Latvia"
	},
	{
		code: "LT",
		name: "Lithuania"
	},
	{
		code: "LU",
		name: "Luxembourg"
	},
	{
		code: "MT",
		name: "Malta"
	},
	{
		code: "NL",
		name: "Netherlands"
	},
	{
		code: "NO",
		name: "Norway"
	},
	{
		code: "PL",
		name: "Poland"
	},
	{
		code: "PT",
		name: "Portugal"
	},
	{
		code: "RO",
		name: "Romania"
	},
	{
		code: "SK",
		name: "Slovakia"
	},
	{
		code: "SI",
		name: "Slovenia"
	},
	{
		code: "ES",
		name: "Spain"
	},
	{
		code: "SE",
		name: "Sweden"
	}
], Jd = new Set(qd.map(((e) => e.code))), Yd = (e) => {
	if (!Jd.has(e)) return void Xu(Error("Stripe EU onramp is not available in this country"));
	let t = Q(), n = t.context, r = n.cryptoCustomerId ? "collect-address" : "create-link-account";
	l({
		stripeSession: {
			...t,
			context: {
				...n,
				kycRegion: "eu",
				kycAddress: {
					...n.kycAddress ?? {
						addressLine1: "",
						city: "",
						state: "",
						postalCode: ""
					},
					country: e
				}
			}
		},
		state: {
			status: "stripe-flow",
			step: r
		}
	});
}, Xd = async (e, { email: t, environment: n }) => (await e.fetchPrivyRoute(A, { body: {
	email: t,
	environment: n
} })).data, Zd = (e) => {
	let t = Q();
	l({ stripeSession: {
		...t,
		context: {
			...t.context,
			...e
		}
	} });
}, Qd = async (e, t) => {
	let n = Q();
	try {
		if (await (async (e, { authIntentId: t, cryptoCustomerId: n, environment: r }) => {
			await e.fetchPrivyRoute(E, { body: {
				auth_intent_id: t,
				crypto_customer_id: n,
				environment: r
			} });
		})(n.privy, {
			authIntentId: t,
			cryptoCustomerId: e,
			environment: n.context.config.environment
		}), !$()) return;
		Zd({ cryptoCustomerId: e });
		let r = await Cu(n.privy, { environment: n.context.config.environment });
		if (!$()) return;
		if (r.status !== "active") throw Error("Session unexpectedly inactive after authentication");
		let { opts: i } = f(), a = Hu({
			stripeKycRegion: r.kyc_region,
			sourceCurrency: i.source.selectedAsset
		});
		if (Zd({
			kycRegion: a,
			kycProvidedFields: r.provided_fields
		}), a === "eu") {
			if (Wu({
				customer: r,
				region: a
			})) {
				let e = await Zu();
				if (!$()) return;
				if (!e) return await ed({ customer: r });
				await _d();
			} else {
				let e = await Ku({
					customer: r,
					region: a
				}) ?? "collect-name";
				if (!$()) return;
				zd(e);
			}
		} else if (Wu({
			customer: r,
			region: a
		})) {
			let e = await Zu();
			if (!$()) return;
			if (!e) return await ed({ customer: r });
			await _d();
		} else zd("collect-name");
	} catch (e) {
		Xu(e);
	}
}, $d = async (e) => {
	let t = Q();
	try {
		l({ isLoading: !0 });
		let n = await Xd(t.privy, {
			email: e,
			environment: t.context.config.environment
		});
		if (!$()) return;
		if (l({ isLoading: !1 }), n.status === "no_account") {
			let { opts: n } = f(), r = n.source.selectedAsset.toUpperCase() === "EUR";
			l({
				stripeSession: {
					...t,
					context: {
						...t.context,
						pendingEmail: e
					}
				},
				state: {
					status: "stripe-flow",
					step: r ? "collect-country" : "create-link-account"
				},
				email: e
			});
		} else {
			l({
				stripeSession: {
					...t,
					context: {
						...t.context,
						authIntentId: n.id,
						pendingEmail: e
					}
				},
				state: {
					status: "stripe-flow",
					step: "authenticating"
				},
				email: e
			});
			let r = await u(t.onramp.authenticate(n.id, ((e) => {
				$() && (e.result === "success" && e.crypto_customer_id ? Qd(e.crypto_customer_id, n.id) : Xu(Error(`Link authentication ${e.result}`)));
			})), 3e4, Bu());
			$() && r && l({ stripeElement: r });
		}
	} catch (e) {
		Xu(e);
	}
}, ef = async (e) => {
	let t = Q(), n = t.context, r = await t.onramp.updateKycInfo(e).catch(((e) => (Xu(e), null)));
	if (!r) return;
	let i = [...n.kycProvidedFields ?? []];
	r.completed && i.push("identifiers"), l({ stripeSession: {
		...t,
		context: {
			...n,
			kycProvidedFields: i,
			kycMissingIdentifiers: r.identifiers ?? [],
			kycMissingAlternatives: r.alternatives ?? [],
			kycInvalidIdentifiers: r.invalid_identifiers ?? []
		}
	} }), r.completed && zd(Eu("collect-identifiers"));
}, tf = async () => {
	let e = Q();
	try {
		let { kycSsn: t, kycTier: n, kycRegion: r, config: i } = e.context, a = {
			...nf(e.context),
			...rf(e.context),
			...af(e.context),
			...of(e.context),
			...sf(e.context)
		};
		if (zd("kyc"), await e.onramp.submitKycInfo(a), t) {
			let e = Q();
			l({ stripeSession: {
				...e,
				context: {
					...e.context,
					kycSsn: void 0
				}
			} });
		}
		if (!$()) return;
		let o = r === "eu" ? "l2" : n === "l2" ? "l1" : n ?? "l0", s = await y({
			operation: () => Cu(e.privy, { environment: i.environment }),
			until: (e) => {
				if (e.status !== "active") return !1;
				if (r === "eu") {
					let t = e.kyc_tiers?.find(((e) => e.tier === "l2"));
					return t?.verification_status === "pending" || t?.verification_status === "verified";
				}
				if (e.kyc_tiers?.length) {
					let t = e.kyc_tiers.find(((e) => e.tier === o));
					if (t) return t.verification_status === "verified";
				}
				return e.verifications.some(((e) => e.status === "verified"));
			},
			delay: 0,
			interval: rd,
			attempts: 30,
			signal: Bu()
		});
		if (!$() || s.status === "aborted") return;
		if (s.status === "max_attempts") throw Error("KYC verification timed out");
		let c = await Zu();
		if (!$()) return;
		if (!c) return await ed({ customer: s.result });
		if (n === "l2") {
			let e = Q(), t = e.context.documentVerificationAction ?? {
				type: "retry-payment",
				loader: "screen"
			};
			l({
				stripeSession: {
					...e,
					context: {
						...e.context,
						documentVerificationAction: t
					}
				},
				state: {
					status: "stripe-flow",
					step: "verify-documents"
				},
				isLoading: !1
			});
			return;
		}
		await _d();
	} catch (e) {
		Xu(e);
	}
}, nf = ({ kycName: e }) => e ? {
	given_name: e.firstName,
	surname: e.lastName
} : {}, rf = ({ kycDob: e }) => e ? { date_of_birth: {
	day: e.day,
	month: e.month,
	year: e.year
} } : {}, af = ({ kycRegion: e, kycSsn: t }) => e !== "eu" && t ? { id_number: {
	type: "us_ssn",
	value: t
} } : {}, of = ({ kycAddress: e }) => e ? { address: {
	line1: e.addressLine1,
	city: e.city,
	...e.state ? { state: e.state } : {},
	postal_code: e.postalCode,
	country: e.country
} } : {}, sf = ({ kycRegion: e, kycNationalities: t, kycBirthCity: n, kycBirthCountry: r }) => e === "eu" ? {
	...t?.length ? { nationalities: t } : {},
	...n ? { birth_city: n } : {},
	...r ? { birth_country: r } : {}
} : {}, cf = async (e) => {
	let t = Q(), n = t.context, r = n.kycAddress?.country;
	if (!(n.kycRegion !== "eu" || r && Jd.has(r))) return void Xu(Error("Stripe EU onramp is not available in this country"));
	let i = n.kycRegion === "eu" && r ? {
		...e,
		country: r
	} : e;
	l({ stripeSession: {
		...t,
		context: {
			...n,
			kycAddress: i,
			kycProvidedFields: [
				...n.kycProvidedFields ?? [],
				"address_line_1",
				"address_city",
				...i.state ? ["address_state"] : [],
				"address_postal_code"
			]
		}
	} }), n.kycRegion === "eu" ? await (async () => {
		let e = Q();
		try {
			let { kycName: t, kycDob: n, kycAddress: r, kycNationalities: i, kycBirthCity: a, kycBirthCountry: o } = e.context, s = {
				...t ? {
					given_name: t.firstName,
					surname: t.lastName
				} : {},
				...n ? { date_of_birth: {
					day: n.day,
					month: n.month,
					year: n.year
				} } : {},
				...r ? { address: {
					line1: r.addressLine1,
					city: r.city,
					...r.state ? { state: r.state } : {},
					postal_code: r.postalCode,
					country: r.country
				} } : {},
				...i?.length ? { nationalities: i } : {},
				...a ? { birth_city: a } : {},
				...o ? { birth_country: o } : {}
			};
			if (zd("kyc"), await e.onramp.submitKycInfo(s), !$()) return;
			let c = await Vu();
			if (!$()) return;
			zd(c ? "collect-identifiers" : Eu("collect-identifiers"));
		} catch (e) {
			Xu(e);
		}
	})() : await tf();
}, lf = ({ day: e, month: t, year: n }) => {
	let r = Q(), i = r.context, a = i.kycTier ?? "l1", o = i.kycRegion ?? "us", s = [...i.kycProvidedFields ?? [], "dob"], c = wu(a, s, o), u = {
		...i,
		kycDob: {
			day: e,
			month: t,
			year: n
		},
		kycProvidedFields: s
	}, d = c ? {
		status: "stripe-flow",
		step: Rd(c, u)
	} : void 0;
	l({
		stripeSession: {
			...r,
			context: u
		},
		...d ? { state: d } : {}
	}), c || tf();
}, uf = ({ firstName: e, lastName: t }) => {
	let n = Q(), r = n.context, i = r.kycTier ?? "l0", a = r.kycRegion ?? "us", o = [
		...r.kycProvidedFields ?? [],
		"first_name",
		"last_name"
	], s = wu(i, o, a), c = {
		...r,
		kycName: {
			firstName: e,
			lastName: t
		},
		kycProvidedFields: o
	}, u = s ? {
		status: "stripe-flow",
		step: Rd(s, c)
	} : void 0;
	l({
		stripeSession: {
			...n,
			context: c
		},
		...u ? { state: u } : {}
	}), s || tf();
}, df = (e) => {
	let t = Q(), n = t.context, r = n.kycTier ?? "l1", i = [...n.kycProvidedFields ?? [], "id_number"], a = wu(r, i);
	l({
		stripeSession: {
			...t,
			context: {
				...n,
				kycSsn: e,
				kycProvidedFields: i
			}
		},
		...a ? { state: {
			status: "stripe-flow",
			step: a
		} } : {}
	}), a || tf();
}, ff = (e) => e.kycAddress?.country ? e.kycAddress.country : "US", pf = async (e) => {
	let t = Q();
	try {
		let n = t.context.pendingEmail;
		if (!n) throw Error("No email in session context");
		if (e === "create") {
			let e = t.context.config.userPhone;
			if (!e) return void zd("collect-contact");
			let r = ff(t.context), i = await t.onramp.registerLinkUser(n, e, r);
			if (!$()) return;
			if (!i.created) throw Error("Failed to register Stripe Link account");
		}
		let r = await Xd(t.privy, {
			email: n,
			environment: t.context.config.environment
		});
		if (!$()) return;
		if (r.status !== "created") throw Error("Failed to create Link auth intent after registration");
		l({
			stripeSession: {
				...t,
				context: {
					...t.context,
					authIntentId: r.id
				}
			},
			state: {
				status: "stripe-flow",
				step: "authenticating"
			}
		});
		let i = await u(t.onramp.authenticate(r.id, ((e) => {
			$() && (e.result === "success" && e.crypto_customer_id ? Qd(e.crypto_customer_id, r.id) : Xu(Error(`Link authentication ${e.result}`)));
		})), 3e4, Bu());
		$() && i && l({ stripeElement: i });
	} catch (e) {
		Xu(e);
	}
}, mf = (e) => {
	let t = Q(), n = t.context, r = [...n.kycProvidedFields ?? [], "nationalities"];
	l({ stripeSession: {
		...t,
		context: {
			...n,
			kycNationalities: e,
			kycProvidedFields: r
		}
	} }), zd(Eu("collect-nationality"));
}, hf = (e) => {
	let t = Q(), n = hd([e], e.id);
	l({ stripeSession: {
		...t,
		context: {
			...t.context,
			paymentToken: e.id,
			paymentMethodLabel: n
		}
	} }), gd({
		paymentToken: e.id,
		loader: "inline"
	});
}, gf = async (e) => {
	let t = Q();
	try {
		let n = t.context.pendingEmail;
		if (!n) throw Error("No email in session context");
		let r = ff(t.context), i = await t.onramp.registerLinkUser(n, e, r);
		if (!$()) return;
		if (!i.created) throw Error("Failed to register Stripe Link account");
		await pf("connect");
	} catch (e) {
		Xu(e);
	}
}, _f = async () => {
	try {
		if (!$()) return;
		let e = Q(), t = e.context.stripeSessionId;
		if (!t) return;
		let n = await Hd(e.privy, t);
		if (!$()) return;
		let r = e.context.checkoutDetails;
		if (r) {
			let e = r.currencySymbol, t = {
				...r,
				quoteExpiresAt: n.quoteExpiresAt,
				sourceAmount: n.sourceTotalAmount ?? r.sourceAmount,
				destinationAmount: n.destinationAmount ?? r.destinationAmount,
				fee: n.fee && e ? `${e}${n.fee}` : r.fee
			};
			l({ stripeConfirmCheckoutDetails: t });
		}
	} catch (e) {
		Xu(e);
	}
}, vf = ({ height: e = 24, ...t }) => /*#__PURE__*/ (0, Y.jsxs)("svg", {
	height: e,
	viewBox: "120 0 72 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...t,
	children: [
		/*#__PURE__*/ (0, Y.jsx)("path", {
			d: "M132.258 24C138.856 24 144.205 18.6274 144.205 12C144.205 5.37257 138.856 0 132.258 0C125.66 0 120.312 5.37257 120.312 12C120.312 18.6274 125.66 24 132.258 24Z",
			fill: "#00D66F"
		}),
		/*#__PURE__*/ (0, Y.jsx)("path", {
			d: "M156.317 3.81824C156.317 2.69024 157.263 1.77344 158.377 1.77344C159.49 1.77344 160.436 2.69504 160.436 3.81824C160.436 4.94144 159.524 5.88704 158.377 5.88704C157.23 5.88704 156.317 4.97024 156.317 3.81824Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, Y.jsx)("path", {
			d: "M150.205 2.06143H153.789V22.2214H150.205V2.06143Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, Y.jsx)("path", {
			d: "M160.188 7.82143H156.575V22.2214H160.188V7.82143Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, Y.jsx)("path", {
			d: "M186.16 14.5319C188.879 12.8519 190.728 10.3511 191.459 7.81665H187.847C186.905 10.2359 184.745 12.0551 182.37 12.8279V2.05665H178.758V22.2167H182.37V16.2214C185.128 16.9126 187.307 19.3079 188.052 22.2167H191.689C191.134 19.1639 189.056 16.3079 186.16 14.5319Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, Y.jsx)("path", {
			d: "M166.591 9.43425C167.537 8.17185 169.382 7.43744 170.878 7.43744C173.668 7.43744 175.976 9.48705 175.981 12.5831V22.2167H172.369V13.3846C172.369 12.1126 171.805 10.6438 169.974 10.6438C167.824 10.6438 166.586 12.5591 166.586 14.8007V22.2262H162.974V7.83104H166.591V9.43425Z",
			fill: "#011E0F"
		}),
		/*#__PURE__*/ (0, Y.jsx)("path", {
			d: "M131.61 4.7998H127.958C128.668 7.80941 130.743 10.3822 133.339 11.9998C130.738 13.6174 128.668 16.1902 127.958 19.1998H131.61C132.515 16.4158 135.021 13.9966 138.1 13.5022V10.4926C135.016 10.003 132.51 7.58381 131.61 4.7998Z",
			fill: "#011E0F"
		})
	]
});
function yf({ children: e }) {
	/*#__PURE__*/ return (0, Y.jsx)(bf, {
		theme: a()?.appearance.palette.colorScheme ?? "light",
		children: e ?? "You're in a sandbox environment"
	});
}
var bf = z(B)`
  margin: 1rem 0;
`, xf = ({ isSandbox: e, children: t, ...n }) => {
	let r = h(((e) => e?.opts?.environment === "sandbox"));
	return e ?? r ? /*#__PURE__*/ (0, Y.jsxs)(L, {
		...n,
		children: [/*#__PURE__*/ (0, Y.jsx)(yf, {}), t]
	}) : /*#__PURE__*/ (0, Y.jsx)(L, {
		...n,
		children: t
	});
}, Sf = z.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`, Cf = z.input`
  && {
    width: 100%;
    padding: 0.625rem 0.75rem;
    font-family: inherit;
    font-size: 1rem;
    line-height: 1.5rem;
    color: ${(e) => e.$hasError ? "var(--privy-color-error-dark)" : "var(--privy-color-foreground)"};
    background: var(--privy-color-background);
    border: 1px solid
      ${(e) => e.$hasError ? "var(--privy-color-border-error)" : "var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-sm, 0.5rem);
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.15s ease;

    &:focus {
      border-color: ${(e) => e.$hasError ? "var(--privy-color-border-error)" : "var(--privy-color-accent)"};
      box-shadow: ${(e) => e.$hasError ? "none" : "0 0 0 1px var(--privy-color-accent-light)"};
    }

    &::placeholder {
      color: ${(e) => e.$hasError ? "var(--privy-color-error-dark)" : "var(--privy-color-foreground-3)"};
    }

    @media (min-width: 441px) {
      font-size: 0.875rem;
    }
  }
`, wf = z.p`
  && {
    color: var(--privy-color-error-dark);
    font-size: 0.8125rem;
  }
`, Tf = z.select`
  && {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--privy-color-foreground);
    background: var(--privy-color-background);
    border: 1px solid
      ${(e) => e.$hasError ? "var(--privy-color-error)" : "var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md, 0.5rem);
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.15s ease;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 0.75rem center;
    padding-right: 2rem;

    &:focus {
      border-color: var(--privy-color-accent);
      box-shadow: 0 0 0 1px var(--privy-color-accent-light);
    }

    @media (min-width: 441px) {
      font-size: 0.875rem;
    }
  }
`, Ef = z.div`
  display: flex;
  gap: 0.5rem;
`, Df = z(Kc)`
  width: 100%;
`, Of = z.div`
  position: relative;
  width: 100%;
`, kf = z(pl)`
  && {
    width: 100%;
    padding: 0.75rem 2.5rem 0.75rem 1rem;
    font-family: inherit;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--privy-color-foreground);
    background: var(--privy-color-background);
    border: 1px solid
      ${(e) => e.$hasError ? "var(--privy-color-error)" : "var(--privy-color-foreground-4)"};
    border-radius: 0.5rem;
    outline: none;
    box-sizing: border-box;
    transition:
      border-color 0.15s ease,
      box-shadow 0.15s ease,
      background-color 0.15s ease;

    &:hover:not(:disabled) {
      border-color: var(--privy-color-foreground-3);
    }

    &:focus {
      border-color: var(--privy-color-accent);
      box-shadow: 0 0 0 2px var(--privy-color-accent-light);
    }

    &::placeholder {
      color: var(--privy-color-foreground-3);
    }

    &:disabled {
      color: var(--privy-color-foreground-3);
      background: var(--privy-color-background-2);
      cursor: not-allowed;
    }

    @media (min-width: 441px) {
      font-size: 0.875rem;
    }
  }
`, Af = z.span`
  position: absolute;
  top: 50%;
  right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  color: var(--privy-color-foreground-2);
  pointer-events: none;
  transform: translateY(-50%);

  ${kf}:focus + & {
    color: var(--privy-color-accent);
  }

  ${kf}:disabled + & {
    color: var(--privy-color-foreground-3);
  }
`, jf = kl, Mf = z(uu)`
  z-index: 2147483647;
`, Nf = z(fu)`
  width: var(--anchor-width);
  max-height: min(16rem, var(--available-height));
  overflow: auto;
  padding: 0.25rem 0;
  font-family: inherit;
  background: var(--privy-color-background);
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: 0.5rem;
  box-shadow: var(--privy-shadow-popover);
  box-sizing: border-box;
`, Pf = z(El)`
  display: flex;
  flex-direction: column;
  gap: 0;
`, Ff = z.span`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  line-height: 1rem;
`, If = z(yu)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.125rem;
  padding: 0 0.75rem;
  font-family: inherit;
  color: var(--privy-color-foreground);
  background: transparent;
  border: 0;
  border-radius: 0;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.25rem;
  text-align: left;
  cursor: pointer;
  outline: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  span {
    font-family: inherit;
  }

  &:hover,
  &[data-highlighted] {
    background: var(--privy-color-background-2);
  }

  &[data-focus-visible] {
    background: var(--privy-color-background-2);
    box-shadow: inset 0 0 0 1px var(--privy-color-accent-light);
  }

  &[data-selected] {
    background: transparent;
    color: var(--privy-color-foreground);
  }

  &[data-disabled] {
    color: var(--privy-color-foreground-3);
    cursor: not-allowed;
  }
`, Lf = z.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  padding: 0;
  margin: 0.25rem 0 0;
  list-style: none;
`, Rf = z.li`
  display: block;
`, zf = z(ae)`
  && {
    gap: 0.375rem;
    width: auto;
    height: 2rem;
    padding: 0 0.625rem;
    color: var(--privy-color-foreground);
    font-size: 0.75rem;
    line-height: 1rem;
  }
`;
z.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem;
  background: var(--privy-color-background-2);
  border-radius: var(--privy-border-radius-md, 0.5rem);
`, z.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`, z.span`
  font-size: 0.875rem;
  color: var(--privy-color-foreground-3);
`, z.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--privy-color-foreground);
`;
var Bf = z.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  padding: 1rem 1rem 0.75rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: 0.75rem;
`, Vf = z.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`, Hf = z.span`
  position: relative;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
`, Uf = z.img`
  width: 2rem;
  height: 2rem;
  border-radius: 100px;
`, Wf = z.img`
  position: absolute;
  top: -2px;
  right: -2px;
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 100px;
  border: 1.5px solid var(--privy-color-background);
  background-color: var(--privy-color-background);
`, Gf = z.div`
  display: flex;
  flex-direction: column;
  text-align: left;
`, Kf = z.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: var(--privy-color-foreground-3);
`, qf = z.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--privy-color-foreground);
`, Jf = z.div`
  display: flex;
  flex-direction: column;
`, Yf = z.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.625rem 0;
  border-bottom: 1px solid var(--privy-color-foreground-4);
  font-size: 0.75rem;
  line-height: 1.125rem;

  &:last-child {
    border-bottom: none;
  }
`, Xf = z.span`
  color: var(--privy-color-foreground);
  font-weight: 400;
`, Zf = z.span`
  color: var(--privy-color-foreground);
  font-weight: 500;
  text-align: right;
  white-space: nowrap;
`, Qf = z.div`
  display: inline-flex;
  align-items: center;
  align-self: center;
  padding: 0.75rem 1rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: 999px;
  color: var(--privy-color-foreground);
  background: var(--privy-color-background);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
`, $f = ({ onClose: e, onEmailChosen: t, onEmailBack: n, userEmail: r }) => {
	let [i, a] = (0, W.useState)(r ?? ""), [o, s] = (0, W.useState)(null), [c, l] = (0, W.useState)(!1), u = async () => {
		let e = i.trim();
		if (e) {
			if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
				l(!0);
				try {
					await t?.(e);
				} catch {
					l(!1);
				}
			} else s("Enter a valid email address");
		} else s("Email is required");
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		showBack: !!n,
		onBack: n ?? void 0,
		icon: /*#__PURE__*/ (0, Y.jsx)(vf, { height: 24 }),
		iconVariant: "logo",
		title: "Add email",
		subtitle: "Enter your email address to continue with\xA0Link.",
		primaryCta: {
			label: "Submit",
			onClick: u,
			loading: c
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [/*#__PURE__*/ (0, Y.jsx)(Cf, {
			type: "email",
			placeholder: "email@example.com",
			value: i,
			onChange: (e) => {
				a(e.target.value), s(null);
			},
			onKeyDown: (e) => e.key === "Enter" && u(),
			$hasError: !!o,
			autoFocus: !0
		}), o && /*#__PURE__*/ (0, Y.jsx)(wf, { children: o })] })
	});
}, ep = {
	addressPlaceholder: "Street and house number",
	addressAriaLabel: "Street and house number",
	cityPlaceholder: "City",
	cityAriaLabel: "City",
	postalPlaceholder: "Postal code",
	postalAriaLabel: "Postal code",
	postalInputMode: "text",
	postalMaxWidth: "7rem",
	postalFirst: !0,
	missingAddressError: "Street and house number, city, and postal code are required"
}, tp = {
	addressPlaceholder: "Street address",
	addressAriaLabel: "Street address",
	cityPlaceholder: "City",
	cityAriaLabel: "City",
	postalPlaceholder: "ZIP",
	postalAriaLabel: "ZIP code",
	postalInputMode: "numeric",
	postalMaxWidth: "6.25rem",
	postalFirst: !1,
	missingAddressError: "Street address, city, and ZIP are required",
	adminPlaceholder: "State",
	adminAriaLabel: "State",
	adminRequiredError: "State is required",
	adminMaxWidth: "5.5rem",
	adminOptions: /* @__PURE__ */ "AL.AK.AZ.AR.CA.CO.CT.DE.FL.GA.HI.ID.IL.IN.IA.KS.KY.LA.ME.MD.MA.MI.MN.MS.MO.MT.NE.NV.NH.NJ.NM.NY.NC.ND.OH.OK.OR.PA.RI.SC.SD.TN.TX.UT.VT.VA.WA.WV.WI.WY.DC".split(".")
}, np = {
	US: tp,
	IE: {
		...ep,
		addressPlaceholder: "Street address",
		addressAriaLabel: "Street address",
		cityPlaceholder: "Town or city",
		cityAriaLabel: "Town or city",
		postalPlaceholder: "Eircode",
		postalAriaLabel: "Eircode",
		missingAddressError: "Street address, town or city, and Eircode are required",
		adminPlaceholder: "County",
		adminAriaLabel: "County",
		adminRequiredError: "County is required"
	}
}, rp = (e) => e === "US" ? "United States" : qd.find(((t) => t.code === e))?.name ?? e, ip = ({ onClose: e, onAddressSubmitted: t, onBack: n }) => {
	let r = h(((e) => e?.stripeSession?.context.kycRegion ?? "us")), i = h(((e) => e?.stripeSession?.context.kycAddress?.country ?? ""));
	/*#__PURE__*/ return (0, Y.jsx)(ap, {
		onClose: e,
		onAddressSubmitted: t,
		onBack: n,
		region: r,
		country: r === "eu" ? i : "US"
	});
}, ap = ({ onClose: e, onAddressSubmitted: t, onBack: n, region: r, country: i }) => {
	let a = r === "eu", [o, s] = (0, W.useState)(""), [c, l] = (0, W.useState)(""), [u, d] = (0, W.useState)(""), [f, p] = (0, W.useState)(""), [m, h] = (0, W.useState)(null), [g, _] = (0, W.useState)(!1), v = ((e, t) => e === "eu" ? (t ? np[t] : null) ?? ep : tp)(r, i), y = !!v.adminPlaceholder, b = () => {
		o.trim() && c.trim() && f.trim() ? i ? !y || u.trim() ? (_(!0), t?.({
			addressLine1: o.trim(),
			city: c.trim(),
			state: u.trim(),
			postalCode: f.trim(),
			country: i
		})) : h(v.adminRequiredError ?? "State is required") : h("Country is required") : h(v.missingAddressError);
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		showBack: !!n,
		onBack: n ?? void 0,
		icon: nr,
		title: "Add address",
		subtitle: "Enter your residential address as it appears on your government-issued ID.",
		primaryCta: {
			label: "Continue",
			onClick: b,
			loading: g
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [
			/*#__PURE__*/ (0, Y.jsx)(Cf, {
				placeholder: v.addressPlaceholder,
				value: o,
				onChange: (e) => {
					s(e.target.value), h(null);
				},
				onKeyDown: (e) => e.key === "Enter" && b(),
				$hasError: !!m && !o.trim(),
				autoFocus: !0,
				"aria-label": v.addressAriaLabel,
				autoComplete: "address-line1"
			}),
			a ? /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [/*#__PURE__*/ (0, Y.jsxs)(Ef, { children: [
				v.postalFirst && /*#__PURE__*/ (0, Y.jsx)(Cf, {
					placeholder: v.postalPlaceholder,
					value: f,
					onChange: (e) => {
						p(e.target.value), h(null);
					},
					onKeyDown: (e) => e.key === "Enter" && b(),
					$hasError: !!m && !f.trim(),
					style: { maxWidth: v.postalMaxWidth },
					"aria-label": v.postalAriaLabel,
					autoComplete: "postal-code",
					inputMode: v.postalInputMode
				}),
				/*#__PURE__*/ (0, Y.jsx)(Cf, {
					placeholder: v.cityPlaceholder,
					value: c,
					onChange: (e) => {
						l(e.target.value), h(null);
					},
					$hasError: !!m && !c.trim(),
					"aria-label": v.cityAriaLabel,
					autoComplete: "address-level2"
				}),
				!v.postalFirst && /*#__PURE__*/ (0, Y.jsx)(Cf, {
					placeholder: v.postalPlaceholder,
					value: f,
					onChange: (e) => {
						p(e.target.value), h(null);
					},
					onKeyDown: (e) => e.key === "Enter" && b(),
					$hasError: !!m && !f.trim(),
					style: { maxWidth: v.postalMaxWidth },
					"aria-label": v.postalAriaLabel,
					autoComplete: "postal-code",
					inputMode: v.postalInputMode
				})
			] }), /*#__PURE__*/ (0, Y.jsxs)(Ef, { children: [v.adminPlaceholder && /*#__PURE__*/ (0, Y.jsx)(Cf, {
				placeholder: v.adminPlaceholder,
				value: u,
				onChange: (e) => {
					d(e.target.value), h(null);
				},
				$hasError: !!m && !u.trim(),
				"aria-label": v.adminAriaLabel ?? v.adminPlaceholder,
				autoComplete: "address-level1"
			}), /*#__PURE__*/ (0, Y.jsx)(Cf, {
				value: rp(i),
				readOnly: !0,
				$hasError: !1,
				style: { opacity: .7 },
				"aria-label": "Country",
				autoComplete: "country-name",
				tabIndex: -1
			})] })] }) : /*#__PURE__*/ (0, Y.jsxs)(Ef, { children: [
				/*#__PURE__*/ (0, Y.jsx)(Cf, {
					placeholder: v.cityPlaceholder,
					value: c,
					onChange: (e) => {
						l(e.target.value), h(null);
					},
					$hasError: !!m && !c.trim(),
					"aria-label": v.cityAriaLabel,
					autoComplete: "address-level2"
				}),
				/*#__PURE__*/ (0, Y.jsxs)(Tf, {
					value: u,
					onChange: (e) => {
						d(e.target.value), h(null);
					},
					$hasError: !!m && !u,
					style: { maxWidth: v.adminMaxWidth },
					"aria-label": v.adminAriaLabel,
					autoComplete: "address-level1",
					children: [/*#__PURE__*/ (0, Y.jsx)("option", {
						value: "",
						disabled: !0,
						children: v.adminPlaceholder
					}), v.adminOptions?.map(((e) => /*#__PURE__*/ (0, Y.jsx)("option", {
						value: e,
						children: e
					}, e)))]
				}),
				/*#__PURE__*/ (0, Y.jsx)(Cf, {
					placeholder: v.postalPlaceholder,
					value: f,
					onChange: (e) => {
						p(e.target.value), h(null);
					},
					onKeyDown: (e) => e.key === "Enter" && b(),
					$hasError: !!m && !f.trim(),
					style: { maxWidth: v.postalMaxWidth },
					"aria-label": v.postalAriaLabel,
					autoComplete: "postal-code",
					inputMode: v.postalInputMode
				})
			] }),
			m && /*#__PURE__*/ (0, Y.jsx)(wf, { children: m })
		] })
	});
}, op = ({ onClose: e, onSubmit: t }) => {
	let [n, r] = (0, W.useState)(""), [i, a] = (0, W.useState)(""), [o, s] = (0, W.useState)(null), c = () => {
		n.trim() ? i ? t({
			city: n.trim(),
			country: i
		}) : s("Birth country is required") : s("Birth city is required");
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: nr,
		title: "Place of birth",
		subtitle: "Enter your city and country of birth.",
		primaryCta: {
			label: "Continue",
			onClick: c
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [
			/*#__PURE__*/ (0, Y.jsx)(Cf, {
				placeholder: "City of birth",
				value: n,
				onChange: (e) => {
					r(e.target.value), s(null);
				},
				onKeyDown: (e) => e.key === "Enter" && c(),
				$hasError: !!o && !n.trim(),
				autoFocus: !0,
				"aria-label": "City of birth",
				autoComplete: "off"
			}),
			/*#__PURE__*/ (0, Y.jsxs)(Tf, {
				value: i,
				onChange: (e) => {
					a(e.target.value), s(null);
				},
				$hasError: !!o && !i,
				"aria-label": "Country of birth",
				autoComplete: "country",
				children: [/*#__PURE__*/ (0, Y.jsx)("option", {
					value: "",
					disabled: !0,
					children: "Select birth country"
				}), qd.map(((e) => /*#__PURE__*/ (0, Y.jsx)("option", {
					value: e.code,
					children: e.name
				}, e.code)))]
			}),
			o && /*#__PURE__*/ (0, Y.jsx)(wf, { children: o })
		] })
	});
}, sp = ({ onClose: e, onSubmit: t }) => {
	let [n, r] = (0, W.useState)(""), [i, a] = (0, W.useState)(null);
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: tr,
		title: "Country of residence",
		subtitle: "Select your country of residence. This determines your verification requirements.",
		primaryCta: {
			label: "Continue",
			onClick: () => {
				n ? t(n) : a("Please select your country of residence");
			}
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [/*#__PURE__*/ (0, Y.jsxs)(Tf, {
			value: n,
			onChange: (e) => {
				r(e.target.value), a(null);
			},
			$hasError: !!i,
			"aria-label": "Country of residence",
			autoComplete: "country",
			children: [/*#__PURE__*/ (0, Y.jsx)("option", {
				value: "",
				disabled: !0,
				children: "Select country"
			}), qd.map(((e) => /*#__PURE__*/ (0, Y.jsx)("option", {
				value: e.code,
				children: e.name
			}, e.code)))]
		}), i && /*#__PURE__*/ (0, Y.jsx)(wf, { children: i })] })
	});
}, cp = ({ onClose: e, onDobSubmitted: t, region: n = "us" }) => {
	let [r, i] = (0, W.useState)(""), [a, o] = (0, W.useState)(null), s = n === "eu", c = () => {
		let e = r.replace(/\D/g, ""), n = Number.parseInt(e.slice(0, 2), 10), i = Number.parseInt(e.slice(2, 4), 10), a = Number.parseInt(e.slice(4, 8), 10), c = s ? n : i, l = s ? i : n, u = new Date(a, l - 1, c), d = /* @__PURE__ */ new Date(), f = new Date(d.getFullYear() - 18, d.getMonth(), d.getDate());
		e.length !== 8 || u.getFullYear() !== a || u.getMonth() !== l - 1 || u.getDate() !== c || a < 1900 || u > f ? o("Enter a valid date of birth") : t?.({
			day: c,
			month: l,
			year: a
		});
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: Qn,
		title: "Add date of birth",
		subtitle: "You must be at least 18 years old.",
		primaryCta: {
			label: "Continue",
			onClick: c
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [/*#__PURE__*/ (0, Y.jsx)(Cf, {
			placeholder: s ? "DD/MM/YYYY" : "MM/DD/YYYY",
			value: r,
			onChange: (e) => {
				i(((e) => {
					let t = e.replace(/\D/g, "").slice(0, 8);
					return [
						t.slice(0, 2),
						t.slice(2, 4),
						t.slice(4, 8)
					].filter(Boolean).join("/");
				})(e.target.value)), o(null);
			},
			onKeyDown: (e) => e.key === "Enter" && c(),
			$hasError: !!a,
			inputMode: "numeric",
			maxLength: 10,
			autoFocus: !0
		}), a && /*#__PURE__*/ (0, Y.jsx)(wf, { children: a })] })
	});
}, lp = ({ onClose: e, onSubmit: t, isSandbox: n }) => {
	let r = h(((e) => e?.stripeSession?.context.kycMissingIdentifiers)), i = h(((e) => e?.stripeSession?.context.kycMissingAlternatives)), a = h(((e) => e?.stripeSession?.context.kycInvalidIdentifiers));
	/*#__PURE__*/ return (0, Y.jsx)(up, {
		onClose: e,
		onSubmit: t,
		isSandbox: n,
		missingMica: r,
		alternatives: i,
		invalidIdentifiers: a
	});
}, up = ({ onClose: e, onSubmit: t, isSandbox: n, missingMica: r, alternatives: i, invalidIdentifiers: a }) => {
	let [o, s] = (0, W.useState)({}), [c, l] = (0, W.useState)({}), [u, d] = (0, W.useState)(null), [f, p] = (0, W.useState)(null), [m, h] = (0, W.useState)(null), g = (e) => (n ? Ru[e] : void 0) ?? o[e] ?? "", _ = (e) => {
		let t = g(e);
		return n || m === e ? t : t.replace(/[^\s/-]/g, "•");
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: er,
		title: "Identity verification",
		subtitle: "Provide your national identity numbers.",
		primaryCta: {
			label: "Continue",
			onClick: () => {
				let e = [];
				for (let t of r ?? []) {
					let n = (i ?? []).find(((e) => e.original_missing_identifiers.includes(t.type))) && c[t.type] || t.type, r = g(n).trim();
					if (!r) return p(n), void d(`Please provide your ${zu[n] ?? n}`);
					e.push({
						type: n,
						value: r
					});
				}
				let n = e.find(((e) => !(({ type: e, value: t }) => {
					let n = Lu[e];
					return !n || n(t);
				})(e)));
				if (n) return p(n.type), void d(`Enter a valid ${zu[n.type] ?? n.type}`);
				t(e);
			}
		},
		watermark: !0,
		isSandbox: n,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [
			(r ?? []).map(((e) => {
				let t = (i ?? []).find(((t) => t.original_missing_identifiers.includes(e.type)));
				if (t) {
					let r = c[e.type] || e.type;
					/*#__PURE__*/ return (0, Y.jsxs)(Ef, { children: [/*#__PURE__*/ (0, Y.jsx)("select", {
						value: r,
						onChange: (t) => {
							l(((n) => ({
								...n,
								[e.type]: t.target.value
							}))), h(null), d(null), p(null);
						},
						style: {
							flex: "0 0 auto",
							padding: "6px"
						},
						children: [e.type, ...t.alternative_missing_identifiers].map(((e) => /*#__PURE__*/ (0, Y.jsx)("option", {
							value: e,
							children: zu[e] ?? e
						}, e)))
					}), /*#__PURE__*/ (0, Y.jsx)(Cf, {
						placeholder: zu[r] ?? r,
						value: _(r),
						onChange: (e) => {
							s(((t) => ({
								...t,
								[r]: e.target.value
							}))), d(null), p(null);
						},
						onFocus: () => h(r),
						onBlur: () => h(null),
						readOnly: n && !!Ru[r],
						$hasError: f === r || (a?.includes(r) ?? !1)
					})] }, e.type);
				}
				/*#__PURE__*/ return (0, Y.jsx)(Cf, {
					placeholder: zu[e.type] ?? e.type,
					value: _(e.type),
					onChange: (t) => {
						s(((n) => ({
							...n,
							[e.type]: t.target.value
						}))), d(null), p(null);
					},
					onFocus: () => h(e.type),
					onBlur: () => h(null),
					readOnly: n && !!Ru[e.type],
					$hasError: f === e.type || (a?.includes(e.type) ?? !1)
				}, e.type);
			})),
			u && /*#__PURE__*/ (0, Y.jsx)(wf, { children: u }),
			a && a.length > 0 && /*#__PURE__*/ (0, Y.jsxs)(wf, { children: [
				"Invalid format for:",
				" ",
				a.map(((e) => zu[e] ?? e)).join(", ")
			] })
		] })
	});
}, dp = ({ onClose: e, onNameSubmitted: t, isSandbox: n }) => {
	let [r, i] = (0, W.useState)(""), [a, o] = (0, W.useState)(n ? "Verified" : ""), [s, c] = (0, W.useState)(null), l = () => {
		r.trim() && a.trim() ? t?.({
			firstName: r.trim(),
			lastName: a.trim()
		}) : c("First and last name are required");
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: de,
		title: "Add name",
		subtitle: "Please enter your full legal name as it appears on your government-issued ID.",
		primaryCta: {
			label: "Continue",
			onClick: l
		},
		watermark: !0,
		isSandbox: n,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [
			/*#__PURE__*/ (0, Y.jsx)(Cf, {
				placeholder: "First name",
				value: r,
				onChange: (e) => {
					i(e.target.value), c(null);
				},
				onKeyDown: (e) => e.key === "Enter" && l(),
				$hasError: !!s && !r.trim(),
				autoFocus: !0
			}),
			/*#__PURE__*/ (0, Y.jsx)(Cf, {
				placeholder: "Last name",
				value: a,
				onChange: (e) => {
					o(e.target.value), c(null);
				},
				onKeyDown: (e) => e.key === "Enter" && l(),
				$hasError: !!s && !a.trim(),
				readOnly: n
			}),
			s && /*#__PURE__*/ (0, Y.jsx)(wf, { children: s })
		] })
	});
}, fp = ({ onClose: e, onSubmit: t }) => {
	let [n, r] = (0, W.useState)([]), [i, a] = (0, W.useState)(""), [o, s] = (0, W.useState)(null), c = (0, W.useRef)(!1), l = qd.filter(((e) => !n.includes(e.code))), u = n.map(((e) => qd.find(((t) => t.code === e)))).filter(((e) => !!e)), d = (e) => {
		let t = e.trim().toLowerCase();
		return qd.find(((e) => e.code.toLowerCase() === t || e.name.toLowerCase() === t));
	}, f = (e) => {
		let t = e.trim().toLowerCase();
		return t ? qd.filter(((e) => e.code.toLowerCase().includes(t) || e.name.toLowerCase().includes(t))) : qd;
	}, p = f(i), m = p.map(((e) => e.name)), h = (e) => {
		let t = f(e), n = d(e) ?? (t.length === 1 ? t[0] : void 0);
		n && (r(((e) => e.includes(n.code) ? e : [...e, n.code])), a(""), s(null));
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: tr,
		title: "Nationality",
		subtitle: "Select your nationality or nationalities.",
		primaryCta: {
			label: "Continue",
			onClick: () => {
				let e = d(i), r = e && !n.includes(e.code) ? [...n, e.code] : n;
				r.length ? t(r) : s("Please select at least one nationality");
			}
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [
			/*#__PURE__*/ (0, Y.jsxs)(Df, {
				items: m,
				value: null,
				inputValue: i,
				onInputValueChange: (e) => {
					c.current && (c.current = !1, d(e)) || a(e);
				},
				onValueChange: (e) => ((e) => {
					e && (c.current = !0, h(e));
				})(typeof e == "string" ? e : null),
				children: [/*#__PURE__*/ (0, Y.jsxs)(Of, { children: [/*#__PURE__*/ (0, Y.jsx)(kf, {
					$hasError: !!o,
					"aria-label": "Nationality",
					autoComplete: "country",
					disabled: !l.length,
					placeholder: n.length ? "Add another nationality" : "Search nationality",
					onKeyDown: (e) => {
						e.key === "Enter" && (e.preventDefault(), h(e.currentTarget.value));
					}
				}), /*#__PURE__*/ (0, Y.jsx)(Af, {
					"aria-hidden": "true",
					children: /*#__PURE__*/ (0, Y.jsx)(ir, { size: 18 })
				})] }), /*#__PURE__*/ (0, Y.jsx)(jf, { children: /*#__PURE__*/ (0, Y.jsx)(Mf, {
					side: "bottom",
					sideOffset: 4,
					collisionAvoidance: {
						side: "none",
						align: "shift",
						fallbackAxisSide: "none"
					},
					children: /*#__PURE__*/ (0, Y.jsx)(Nf, { children: /*#__PURE__*/ (0, Y.jsx)(Pf, { children: (e) => {
						let t = p.find(((t) => t.name === e));
						return t ? /*#__PURE__*/ (0, Y.jsxs)(If, {
							value: t.name,
							children: [/*#__PURE__*/ (0, Y.jsx)("span", { children: t.name }), /*#__PURE__*/ (0, Y.jsx)(Ff, { children: n.includes(t.code) ? /*#__PURE__*/ (0, Y.jsx)(fe, { size: 16 }) : t.code })]
						}, t.code) : null;
					} }) })
				}) })]
			}),
			!!u.length && /*#__PURE__*/ (0, Y.jsx)(Lf, {
				"aria-label": "Selected nationalities",
				children: u.map(((e) => /*#__PURE__*/ (0, Y.jsx)(Rf, { children: /*#__PURE__*/ (0, Y.jsxs)(zf, {
					type: "button",
					onClick: () => ((e) => {
						r(((t) => t.filter(((t) => t !== e)))), s(null);
					})(e.code),
					"aria-label": `Remove ${e.name}`,
					size: "sm",
					children: [/*#__PURE__*/ (0, Y.jsx)("span", { children: e.name }), /*#__PURE__*/ (0, Y.jsx)(pe, { size: 14 })]
				}) }, e.code)))
			}),
			o && /*#__PURE__*/ (0, Y.jsx)(wf, { children: o })
		] })
	});
}, pp = ({ onClose: e, onPhoneSubmitted: t, onPhoneBack: n, defaultCountry: r }) => {
	let i = (0, W.useRef)(null), [a, o] = (0, W.useState)(!1), [s, c] = (0, W.useState)(!1);
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		showBack: !!n,
		onBack: n ?? void 0,
		icon: /*#__PURE__*/ (0, Y.jsx)(vf, { height: 24 }),
		iconVariant: "logo",
		title: "Add phone number",
		subtitle: "Enter your phone number to continue with Link.",
		primaryCta: {
			label: "Submit",
			onClick: () => {
				i.current?.isValid && (c(!0), t?.(D(i.current.qualifiedPhoneNumber)));
			},
			disabled: !a,
			loading: s
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsx)(xe, {
			stacked: !0,
			noIncludeSubmitButton: !0,
			hideRecent: !0,
			defaultCountry: r,
			onChange: (e) => {
				i.current = e, o(e.isValid);
			},
			onSubmit: async (e) => {
				c(!0), t?.(D(e.qualifiedPhoneNumber));
			}
		})
	});
}, mp = ({ onClose: e, onSsnSubmitted: t, appName: n, isSandbox: r }) => {
	let [i, a] = (0, W.useState)(r ? "000-00-0000" : ""), [o, s] = (0, W.useState)(null), [c, l] = (0, W.useState)(!0), u = () => {
		let e = i.replace(/\D/g, "");
		e.length === 9 ? t?.(e) : s("Enter your full 9-digit SSN");
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: me,
		title: "Add social security number",
		subtitle: `Required to verify your identity. ${n} will not store your SSN.`,
		primaryCta: {
			label: "Continue",
			onClick: u
		},
		watermark: !0,
		isSandbox: r,
		children: /*#__PURE__*/ (0, Y.jsxs)(Sf, { children: [/*#__PURE__*/ (0, Y.jsx)(Cf, {
			placeholder: "XXX-XX-XXXX",
			value: r || c ? i : i.replace(/\d/g, "•"),
			onChange: (e) => {
				a(((e) => {
					let t = e.replace(/\D/g, "").slice(0, 9);
					return [
						t.slice(0, 3),
						t.slice(3, 5),
						t.slice(5, 9)
					].filter(Boolean).join("-");
				})(e.target.value)), s(null);
			},
			onFocus: () => l(!0),
			onBlur: () => l(!1),
			onKeyDown: (e) => e.key === "Enter" && u(),
			$hasError: !!o,
			type: "text",
			inputMode: "numeric",
			autoComplete: "off",
			maxLength: 11,
			readOnly: r,
			autoFocus: !0
		}), o && /*#__PURE__*/ (0, Y.jsx)(wf, { children: o })] })
	});
}, hp = ({ onClose: e, amount: t, appName: n, currencySymbol: r, paymentMethodLabel: i, fee: a, destinationAmount: o, destinationToken: s, destinationNetwork: c, tokenIconUrl: l, networkIconUrl: u, opts: d, onConfirmCheckout: f, quoteExpiresAt: p, onRefreshQuote: m, initialLoading: h = !1 }) => {
	let [g, _] = (0, W.useState)(h), [v, y] = (0, W.useState)(!1), b = (0, W.useRef)(null);
	(0, W.useEffect)((() => {
		if (!p || !m) return;
		let e = Math.max(p - Date.now() - 1e4, 0);
		return b.current = setTimeout((() => {
			y(!0), m().finally((() => y(!1)));
		}), e), () => {
			b.current && clearTimeout(b.current);
		};
	}), [p, m]);
	let x = d?.destination.address ?? "", S = Ce(x, 4, 4);
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		title: "Approve transaction",
		subtitle: `${n} wants your permission for this transaction.`,
		primaryCta: {
			label: "Approve",
			onClick: () => {
				b.current && clearTimeout(b.current), _(!0), f?.();
			},
			loading: g,
			disabled: v
		},
		watermark: !0,
		isSandbox: d?.environment === "sandbox",
		children: /*#__PURE__*/ (0, Y.jsxs)(Bf, { children: [l || u ? /*#__PURE__*/ (0, Y.jsxs)(Vf, { children: [/*#__PURE__*/ (0, Y.jsxs)(Hf, { children: [l && /*#__PURE__*/ (0, Y.jsx)(Uf, {
			src: l,
			alt: s
		}), u && /*#__PURE__*/ (0, Y.jsx)(Wf, {
			src: u,
			alt: c
		})] }), /*#__PURE__*/ (0, Y.jsxs)(Gf, { children: [/*#__PURE__*/ (0, Y.jsx)(Kf, { children: "You receive" }), /*#__PURE__*/ (0, Y.jsxs)(qf, { children: [
			o,
			" ",
			s,
			" on ",
			c
		] })] })] }) : /*#__PURE__*/ (0, Y.jsxs)(Gf, { children: [/*#__PURE__*/ (0, Y.jsx)(Kf, { children: "You receive" }), /*#__PURE__*/ (0, Y.jsxs)(qf, { children: [
			o,
			" ",
			s,
			" on ",
			c
		] })] }), /*#__PURE__*/ (0, Y.jsxs)(Jf, { children: [
			/*#__PURE__*/ (0, Y.jsxs)(Yf, { children: [/*#__PURE__*/ (0, Y.jsx)(Xf, { children: "Total amount" }), /*#__PURE__*/ (0, Y.jsxs)(Zf, { children: [r, t] })] }),
			i && /*#__PURE__*/ (0, Y.jsxs)(Yf, { children: [/*#__PURE__*/ (0, Y.jsx)(Xf, { children: "From" }), /*#__PURE__*/ (0, Y.jsx)(Zf, { children: i })] }),
			/*#__PURE__*/ (0, Y.jsxs)(Yf, { children: [/*#__PURE__*/ (0, Y.jsx)(Xf, { children: "To" }), /*#__PURE__*/ (0, Y.jsx)(Se, {
				iconOnly: !0,
				value: x,
				iconSize: 16,
				children: S
			})] }),
			/*#__PURE__*/ (0, Y.jsxs)(Yf, { children: [/*#__PURE__*/ (0, Y.jsx)(Xf, { children: "Estimated fee" }), /*#__PURE__*/ (0, Y.jsx)(Zf, { children: a })] }),
			/*#__PURE__*/ (0, Y.jsxs)(Yf, { children: [/*#__PURE__*/ (0, Y.jsx)(Xf, { children: "Processing time" }), /*#__PURE__*/ (0, Y.jsx)(Zf, { children: "Instant" })] })
		] })] })
	});
}, gp = ({ onClose: e }) => {
	let t = (0, W.useRef)(!1), [n, r] = (0, W.useState)(null), i = h(((e) => e?.opts?.environment === "sandbox"));
	return (0, W.useEffect)((() => {
		t.current || (t.current = !0, (async () => {
			let e = Q().onramp;
			try {
				if (!e.promptUserAttestation) throw Error("Stripe onramp promptUserAttestation is unavailable");
				return await e.promptUserAttestation("eu_carf", (({ result: e }) => {
					if ($() && e === "confirmed") {
						let e = Q(), t = [...e.context.kycProvidedFields ?? [], "attestation"];
						l({ stripeSession: {
							...e,
							context: {
								...e.context,
								kycProvidedFields: t
							}
						} }), zd(Eu("eu-attestation"));
					}
				}));
			} catch (e) {
				return Xu(e), null;
			}
		})().then(((e) => {
			e && r(e);
		})));
	}), []), n ? /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [i ? /*#__PURE__*/ (0, Y.jsx)(yf, {}) : null, /*#__PURE__*/ (0, Y.jsx)(Ld, {
		element: n,
		minHeight: 480
	})] }) : /*#__PURE__*/ (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		iconVariant: "loading",
		title: "Loading attestation...",
		watermark: !0
	});
}, _p = ({ size: e = 64, ...t }) => /*#__PURE__*/ (0, Y.jsxs)("svg", {
	width: e,
	height: e,
	viewBox: "0 0 64 64",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...t,
	children: [/*#__PURE__*/ (0, Y.jsx)("path", {
		d: "M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z",
		fill: "#00D66F"
	}), /*#__PURE__*/ (0, Y.jsx)("path", {
		d: "M30.5274 12.8003H20.6587C22.5787 20.8259 28.1851 27.6867 35.1995 32.0003C28.1723 36.3139 22.5787 43.1747 20.6587 51.2003H30.5274C32.9722 43.7763 39.7435 37.3251 48.0634 36.0067V27.9811C39.7307 26.6755 32.9594 20.2243 30.5274 12.8003Z",
		fill: "#011E0F"
	})]
}), vp = ({ mode: e, onClose: t, onLinkAccountConfirmed: n, onLinkAccountBack: r, userEmail: i }) => {
	let o = a()?.name ?? "This app", s = e === "connect" ? {
		title: "Connect to Link",
		subtitle: `${o} uses Link for quicker and easier checkout.`,
		description: `${o} will be able to view your Link account details, identity information, and saved payments.`,
		cta: "Continue"
	} : {
		title: "Create a Link account",
		subtitle: "With Link, you can securely save your information for faster checkout.",
		description: null,
		cta: "Continue"
	};
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: t,
		showBack: !!r,
		onBack: r ?? void 0,
		icon: /*#__PURE__*/ (0, Y.jsx)(_p, { size: 64 }),
		iconVariant: "logo",
		title: s.title,
		subtitle: s.subtitle,
		primaryCta: {
			label: s.cta,
			onClick: () => n?.()
		},
		helpText: s.description ?? void 0,
		watermark: !0,
		children: e === "create" && i && /*#__PURE__*/ (0, Y.jsx)(Qf, { children: i })
	});
}, yp = ({ onClose: e, tokens: t, onSelectToken: n, onAddNew: r, isLoading: i }) => {
	let [a, o] = (0, W.useState)(t[0]?.id ?? null);
	/*#__PURE__*/ return (0, Y.jsx)(xf, {
		showClose: !0,
		onClose: e,
		icon: /*#__PURE__*/ (0, Y.jsx)(vf, { height: 24 }),
		iconVariant: "logo",
		title: "Select payment method",
		subtitle: "Choose from your saved cards. Debit cards typically have higher success rates than credit cards.",
		primaryCta: {
			label: "Continue",
			onClick: () => {
				let e = t.find(((e) => e.id === a));
				e && n(e);
			},
			loading: i,
			disabled: !a
		},
		watermark: !0,
		children: /*#__PURE__*/ (0, Y.jsx)(xp, { children: /*#__PURE__*/ (0, Y.jsxs)(Sp, { children: [t.map(((e) => /*#__PURE__*/ (0, Y.jsxs)(Cp, {
			$selected: a === e.id,
			onClick: () => o(e.id),
			disabled: i,
			children: [/*#__PURE__*/ (0, Y.jsx)(wp, { children: /*#__PURE__*/ (0, Y.jsx)(he, { size: 16 }) }), /*#__PURE__*/ (0, Y.jsxs)(Tp, { children: [/*#__PURE__*/ (0, Y.jsx)(Ep, { children: bp(e.card?.brand, e.card?.funding) }), /*#__PURE__*/ (0, Y.jsxs)(Dp, { children: [
				/*#__PURE__*/ (0, Y.jsx)(Op, { children: "••••" }),
				" ",
				e.card?.last4 ?? ""
			] })] })]
		}, e.id))), /*#__PURE__*/ (0, Y.jsxs)(kp, {
			onClick: r,
			disabled: i,
			children: [/*#__PURE__*/ (0, Y.jsx)(rr, { size: 14 }), /*#__PURE__*/ (0, Y.jsx)("span", { children: "Add new card" })]
		})] }) })
	});
}, bp = (e, t) => {
	if (!e) return "Card";
	let n = e.charAt(0).toUpperCase() + e.slice(1);
	return t ? `${n} ${t.charAt(0).toUpperCase()}${t.slice(1)}` : n;
}, xp = z.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`, Sp = z.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`, Cp = z.button`
  && {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding: 0.75rem;
    background: ${(e) => e.$selected ? "var(--privy-color-background-2)" : "transparent"};
    border: ${(e) => e.$selected ? "1.5px solid var(--privy-color-accent)" : "1px solid var(--privy-color-foreground-4)"};
    border-radius: var(--privy-border-radius-md, 0.5rem);
    cursor: pointer;
    transition: border-color 0.15s ease;
    /* stylelint-disable-next-line declaration-property-value-disallowed-list -- Stripe Elements'
       own card shadow, rgb(50 50 93) being their brand navy; this row is meant to match Stripe's
       hosted UI rather than Privy's elevation scale */
    box-shadow: ${(e) => e.$selected ? "0px 2px 6px rgba(50, 50, 93, 0.06), 0px 1px 1.5px rgba(0, 0, 0, 0.06)" : "none"};
    outline: none;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`, wp = z.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1rem;
  flex-shrink: 0;
  color: var(--privy-color-foreground-3);
`, Tp = z.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
  min-width: 0;
`, Ep = z.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: var(--privy-color-foreground);
  letter-spacing: -0.15px;
`, Dp = z.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1rem;
  color: var(--privy-color-foreground-3);
`, Op = z.span`
  font-weight: 500;
`, kp = z.button`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    padding: 1rem;
    background: none;
    border: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
    color: var(--privy-color-accent);
    cursor: pointer;
  }

  &:focus,
  &:focus-visible {
    outline: none;
  }

  &:hover:not(:disabled) {
    opacity: 0.8;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`, Ap = ({ element: e, isSandbox: t }) => /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, { children: [t && /*#__PURE__*/ (0, Y.jsx)(yf, { children: "You're in a sandbox environment. Use 000-000 as the Link verification code." }), /*#__PURE__*/ (0, Y.jsx)(Ld, {
	element: e,
	minHeight: 300,
	bleed: !0
})] }), jp = ({ onClose: e, onVerified: t }) => {
	let n = (0, W.useRef)(!1), [r, i] = (0, W.useState)(!1), a = (0, W.useCallback)((async () => {
		i(!1);
		let e = await (async (e = {}) => {
			let t = Q();
			try {
				let n = await t.onramp.verifyDocuments();
				if (!$()) return "inactive";
				if (n?.result === "abandoned") return "abandoned";
				zd("kyc");
				let r = await y({
					operation: () => Cu(t.privy, { environment: t.context.config.environment }),
					until: (e) => e.status === "active" && e.kyc_tiers?.find(((e) => e.tier === "l2"))?.verification_status === "verified",
					delay: 0,
					interval: rd,
					attempts: 30,
					signal: Bu()
				});
				if (!$() || r.status === "aborted") return "inactive";
				if (r.status === "max_attempts") {
					let e = await Cu(t.privy, { environment: t.context.config.environment });
					if (e.status === "active" && e.kyc_tiers?.find(((e) => e.tier === "l2"))?.verification_status === "rejected") throw Ou(e.kyc_tiers) ? Error("Document verification was rejected. Contact Stripe support for help.") : Error("Document verification was rejected. Try again.");
				}
				return (e.proceedToPayment ?? !0) && await _d(), "done";
			} catch (e) {
				return Xu(e), "error";
			}
		})({ proceedToPayment: !t });
		e === "abandoned" && i(!0), e === "done" && t?.();
	}), [t]);
	return (0, W.useEffect)((() => {
		n.current || (n.current = !0, a());
	}), [a]), /*#__PURE__*/ (0, Y.jsx)(xf, r ? {
		showClose: !0,
		onClose: e,
		icon: _e,
		iconVariant: "error",
		title: "Verification canceled",
		subtitle: "Try again to finish identity verification.",
		primaryCta: {
			label: "Try again",
			onClick: a
		},
		watermark: !0
	} : {
		showClose: !0,
		onClose: e,
		iconVariant: "loading",
		title: "Verifying identity",
		subtitle: "Please complete document and selfie verification...",
		watermark: !0
	});
}, Mp = [], Np = ({ step: e, element: t, onClose: n, isLoading: r }) => {
	let i = a()?.name ?? "This app", o = h(((e) => e?.email ?? null)), s = h(((e) => e?.amount ?? "")), u = h(((e) => e?.opts ?? null)), d = h(((e) => e?.stripeConfirmCheckoutDetails ?? null)), f = h(((e) => e?.destinationCurrencyIconUrl ?? null)), p = h(((e) => e?.destinationNetworkIconUrl ?? null)), m = h(((e) => e?.destinationCurrencySymbol ?? null)), g = h(((e) => e?.stripeSession?.context.kycAddress?.country)), _ = h(((e) => e?.stripeSession?.context.savedPaymentTokens)) ?? Mp, v = h(((e) => e?.stripeSession?.context.documentVerificationAction)), y = h(((e) => e?.stripeSession?.context.kycRegion ?? "us")), b = () => {
		c(), l({
			state: { status: "select-amount" },
			isLoading: !1
		});
	}, x = v ? () => {
		let e = Q();
		if ((() => {
			let e = Q(), { documentVerificationAction: t, ...n } = e.context;
			l({ stripeSession: {
				...e,
				context: n
			} });
		})(), v.type === "retry-checkout") return void Kd();
		let t = e.context.paymentToken;
		t && gd({
			paymentToken: t,
			loader: v.loader
		});
	} : void 0;
	switch (e) {
		case "choose-email": /*#__PURE__*/ return (0, Y.jsx)($f, {
			onClose: n,
			onEmailChosen: $d,
			onEmailBack: b,
			userEmail: o
		});
		case "connect-link": /*#__PURE__*/ return (0, Y.jsx)(vp, {
			mode: "connect",
			onClose: n,
			onLinkAccountConfirmed: () => {
				pf("connect");
			},
			onLinkAccountBack: b,
			userEmail: o
		});
		case "create-link-account": /*#__PURE__*/ return (0, Y.jsx)(vp, {
			mode: "create",
			onClose: n,
			onLinkAccountConfirmed: () => {
				pf("create");
			},
			onLinkAccountBack: b,
			userEmail: o
		});
		case "collect-country": /*#__PURE__*/ return (0, Y.jsx)(sp, {
			onClose: n,
			onSubmit: Yd
		});
		case "collect-contact": /*#__PURE__*/ return (0, Y.jsx)(pp, {
			onClose: n,
			onPhoneSubmitted: gf,
			onPhoneBack: b,
			defaultCountry: g
		});
		case "collect-name": /*#__PURE__*/ return (0, Y.jsx)(dp, {
			onClose: n,
			onNameSubmitted: uf,
			isSandbox: u?.environment === "sandbox"
		});
		case "collect-dob": /*#__PURE__*/ return (0, Y.jsx)(cp, {
			onClose: n,
			onDobSubmitted: lf,
			region: y
		});
		case "collect-ssn": /*#__PURE__*/ return (0, Y.jsx)(mp, {
			onClose: n,
			onSsnSubmitted: df,
			appName: i,
			isSandbox: u?.environment === "sandbox"
		});
		case "collect-address": /*#__PURE__*/ return (0, Y.jsx)(ip, {
			onClose: n,
			onAddressSubmitted: cf,
			onBack: b
		});
		case "collect-nationality": /*#__PURE__*/ return (0, Y.jsx)(fp, {
			onClose: n,
			onSubmit: mf
		});
		case "collect-birth-location": /*#__PURE__*/ return (0, Y.jsx)(op, {
			onClose: n,
			onSubmit: Bd
		});
		case "collect-identifiers": /*#__PURE__*/ return (0, Y.jsx)(lp, {
			onClose: n,
			onSubmit: ef,
			isSandbox: u?.environment === "sandbox"
		});
		case "eu-attestation": /*#__PURE__*/ return (0, Y.jsx)(gp, { onClose: n });
		case "verify-documents": /*#__PURE__*/ return (0, Y.jsx)(jp, {
			onClose: n,
			onVerified: x
		});
		case "authenticating": /*#__PURE__*/ return (0, Y.jsx)(Ap, {
			element: t,
			isSandbox: u?.environment === "sandbox"
		});
		case "kyc": /*#__PURE__*/ return (0, Y.jsx)(xf, {
			showClose: !0,
			onClose: n,
			iconVariant: "loading",
			title: "Verifying identity",
			subtitle: "This may take a moment...",
			watermark: !0,
			isSandbox: u?.environment === "sandbox"
		});
		case "select-payment": /*#__PURE__*/ return (0, Y.jsx)(yp, {
			onClose: n,
			tokens: _,
			onSelectToken: hf,
			onAddNew: () => {
				_d({ skipTokenCheck: !0 });
			},
			isLoading: r
		});
		case "payment": /*#__PURE__*/ return (0, Y.jsx)(xf, {
			showClose: !0,
			onClose: n,
			showBack: !0,
			onBack: b,
			headerTitle: "Add payment method",
			subtitle: "Use a Visa or Mastercard. American Express and Discover are not supported.",
			watermark: !0,
			isSandbox: u?.environment === "sandbox",
			children: /*#__PURE__*/ (0, Y.jsx)(Ld, {
				element: t,
				minHeight: 300
			})
		});
		case "confirm-checkout": /*#__PURE__*/ return (0, Y.jsx)(hp, {
			onClose: n,
			amount: d?.sourceAmount ?? s,
			appName: i,
			currencySymbol: d?.currencySymbol ?? "$",
			paymentMethodLabel: d?.paymentMethodLabel ?? null,
			fee: d?.fee ?? "Included",
			destinationAmount: d?.destinationAmount ?? s,
			destinationToken: d?.destinationToken ?? m ?? u?.destination.asset?.toUpperCase() ?? "",
			destinationNetwork: d?.destinationNetwork ?? "",
			tokenIconUrl: f,
			networkIconUrl: p,
			opts: u,
			onConfirmCheckout: Kd,
			quoteExpiresAt: d?.quoteExpiresAt ?? null,
			onRefreshQuote: _f
		});
		case "checkout": /*#__PURE__*/ return (0, Y.jsx)(xf, {
			showClose: !0,
			onClose: n,
			iconVariant: "loading",
			watermark: !0,
			isSandbox: u?.environment === "sandbox"
		});
		default: return null;
	}
}, Pp = ({ onClose: e, onChooseAnotherMethod: t }) => /*#__PURE__*/ (0, Y.jsx)(L, {
	showClose: !0,
	onClose: e,
	iconVariant: "loading",
	title: "Processing transaction",
	subtitle: t ? "If you didn’t finish your purchase, you can choose another method." : "Your purchase is in progress. You can leave this screen — we’ll notify you when it’s complete.",
	primaryCta: {
		label: "Done",
		onClick: e
	},
	secondaryCta: t ? {
		label: "Choose another method",
		onClick: t
	} : void 0,
	watermark: !0
}), Fp = {
	title: "Something went wrong",
	subtitle: "We couldn't complete your transaction. Please try again.",
	primaryCtaLabel: "Try again"
}, Ip = {
	[N.ONRAMP_UNSUPPORTED_INFORMATION]: {
		...Fp,
		subtitle: "This payment method is not available in your region. Try another payment method."
	},
	[N.ONRAMP_TRANSACTION_LIMIT_REACHED]: {
		title: "Purchase limit reached",
		subtitle: "This purchase is above the current limit. Try a smaller amount.",
		primaryCtaLabel: "Edit amount"
	}
}, Lp = (e) => {
	let t = qu(e);
	return t === N.ONRAMP_PAYMENT_METHOD_DECLINED ? {
		title: "Payment method declined",
		subtitle: e?.message || Cd,
		primaryCtaLabel: "Try another card"
	} : t && Ip[t] ? Ip[t] : e?.message ? {
		...Fp,
		subtitle: e.message
	} : Fp;
}, Rp = ({ onClose: e, onRetry: t, onEditAmount: n, onChooseAnotherMethod: r, error: i }) => {
	let a = Lp(i), o = qu(i), s = {
		label: "Close",
		onClick: e
	}, c = r && {
		label: "Choose another method",
		onClick: r
	}, l = {
		label: a.primaryCtaLabel,
		onClick: o === N.ONRAMP_TRANSACTION_LIMIT_REACHED ? n : t
	}, u = o === N.ONRAMP_UNSUPPORTED_INFORMATION && c ? {
		primaryCta: c,
		secondaryCta: s
	} : {
		primaryCta: l,
		secondaryCta: c ?? s
	};
	/*#__PURE__*/ return (0, Y.jsx)(L, {
		showClose: !0,
		onClose: e,
		icon: _e,
		iconVariant: "error",
		title: a.title,
		subtitle: a.subtitle,
		...u,
		watermark: !0
	});
}, zp = ({ onClose: e }) => /*#__PURE__*/ (0, Y.jsx)(L, {
	showClose: !0,
	onClose: e,
	icon: fe,
	iconVariant: "success",
	title: "Transaction confirmed",
	subtitle: "Your purchase is processing. Funds should arrive in your wallet within a few minutes.",
	primaryCta: {
		label: "Done",
		onClick: e
	},
	watermark: !0
}), Bp = {
	CREDIT_DEBIT_CARD: "card",
	APPLE_PAY: "Apple Pay",
	GOOGLE_PAY: "Google Pay",
	BANK: "bank deposit",
	BANK_TRANSFER: "bank deposit",
	SEPA: "bank deposit",
	PIX: "PIX",
	STRIPE_LINK: "Link"
}, Vp = (e) => Bp[e] ?? e.replace(/_/g, " ").toLowerCase().replace(/^\w/, ((e) => e.toUpperCase())), Hp = {
	CREDIT_DEBIT_CARD: /*#__PURE__*/ (0, Y.jsx)(he, { size: 14 }),
	APPLE_PAY: /*#__PURE__*/ (0, Y.jsx)(ye, { size: 14 }),
	GOOGLE_PAY: /*#__PURE__*/ (0, Y.jsx)(ye, { size: 14 }),
	BANK: /*#__PURE__*/ (0, Y.jsx)(Zn, { size: 14 }),
	BANK_TRANSFER: /*#__PURE__*/ (0, Y.jsx)(Zn, { size: 14 }),
	SEPA: /*#__PURE__*/ (0, Y.jsx)(Zn, { size: 14 }),
	PIX: /*#__PURE__*/ (0, Y.jsx)(ve, { size: 14 }),
	STRIPE_LINK: /*#__PURE__*/ (0, Y.jsx)(_p, { size: 14 })
}, Up = (e) => Hp[e] ?? /*#__PURE__*/ (0, Y.jsx)(he, { size: 14 }), Wp = ({ opts: e, onClose: t, onBack: n, onEditSourceAsset: r, onEditPaymentMethod: i, onContinue: o, onAmountChange: s, amount: c, selectedQuote: l, quotesWarning: u, quotesErrors: d, quotesCount: f, isLoading: p, destinationCurrencySymbol: m }) => {
	let h = a().appearance.palette.colorScheme, g = (({ destinationCurrencySymbol: e }) => e ?? "crypto")({ destinationCurrencySymbol: m });
	/*#__PURE__*/ return (0, Y.jsxs)(L, {
		showClose: !0,
		onClose: t,
		showBack: !!n,
		onBack: n,
		headerTitle: `Buy ${g}`,
		primaryCta: {
			label: "Continue",
			onClick: o,
			loading: p,
			disabled: !(l && parseFloat(c) > 0)
		},
		helpText: u ? /*#__PURE__*/ (0, Y.jsx)(B, {
			theme: h,
			children: /*#__PURE__*/ (0, Y.jsx)(Kp, { children: /*#__PURE__*/ (0, Y.jsxs)(Y.Fragment, u === "amount_too_low" ? { children: [/*#__PURE__*/ (0, Y.jsx)(qp, { children: "Amount too low" }), /*#__PURE__*/ (0, Y.jsx)(Jp, { children: "Please choose a higher amount to continue." })] } : { children: [/*#__PURE__*/ (0, Y.jsx)(qp, { children: "Unable to get quotes" }), /*#__PURE__*/ (0, Y.jsx)(Jp, { children: d?.[0]?.error ?? "Something went wrong. Please try again." })] }) })
		}) : l && f > 1 ? /*#__PURE__*/ (0, Y.jsxs)(Yp, {
			onClick: i,
			children: [
				Up(l.payment_method_category ?? l.payment_method),
				/*#__PURE__*/ (0, Y.jsxs)("span", { children: [
					"Pay with",
					" ",
					Vp(l.payment_method_category ?? l.payment_method)
				] }),
				/*#__PURE__*/ (0, Y.jsx)($n, { size: 14 })
			]
		}) : null,
		watermark: !0,
		children: [
			l?.warning && /*#__PURE__*/ (0, Y.jsx)(Gp, {
				theme: h,
				children: /*#__PURE__*/ (0, Y.jsx)(Kp, { children: /*#__PURE__*/ (0, Y.jsx)(Jp, { children: l.warning }) })
			}),
			/*#__PURE__*/ (0, Y.jsx)(P, {
				currency: e.source.selectedAsset,
				value: c,
				onChange: s,
				inputMode: "decimal",
				autoFocus: !0
			}),
			/*#__PURE__*/ (0, Y.jsx)(I, {
				selectedAsset: e.source.selectedAsset,
				onEditSourceAsset: r
			})
		]
	});
}, Gp = z(we)`
  margin-bottom: 0.75rem;
`, Kp = z.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  flex: 1;
  min-width: 0;
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: var(--privy-color-foreground);
  font-feature-settings:
    'calt' 0,
    'kern' 0;
  text-align: left;
`, qp = z.span`
  font-weight: 600;
`, Jp = z.span`
  font-weight: 400;
`, Yp = z.button`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: none;
  border: none;
  cursor: pointer;

  && {
    padding: 0;
    color: var(--privy-color-accent);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.375rem;
  }
`, Xp = {
	STRIPE: "Stripe",
	MELD: "Meld",
	MOONPAY: "MoonPay",
	COINBASE: "Coinbase",
	REVOLUT: "Revolut",
	TRANSAK: "Transak",
	BLOCKCHAINDOTCOM: "Blockchain.com",
	BINANCE_CONNECT: "Binance Connect",
	SWAPPED: "Swapped",
	KOYWE: "Koywe",
	FONBNK: "Fonbnk",
	ONMETA: "Onmeta"
}, Zp = (e) => {
	let t = b(e);
	return Xp[t] ?? t.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, ((e) => e.toUpperCase()));
}, Qp = {
	STRIPE: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAA/1BMVEVjW//+/v9bU//n5v9waP97dP+Mhv/Z1/+DfP/Jx/9WTf+rp/+8uP+cl//Avf+inf/g3v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADpda3wAAAAQHRSTlP//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfoFaKgAAAOFJREFUeJztlM0SgyAMhGMIAQJo3/9pOyr+0OmYeGzHPTAe9iMkiwA8+ifhrBtuIB+jp/lLFyKPblj0Kky6n9JwUtBqoG+7WwHo/SoguffrFdw9AKn5kifPU3KDU4DYAJIlO6oFbEBukWnJ4XakITDZYg57u66wAUHuRsQGIndTTYZDcRdFMtSgfEaqoXUBHo/eQdl/XZH2Xui6hN9GKVMD4jXgEoPM/7NsobMCzIlVTxS3CL0K9HKX9i9AlnuAVuATcMpQAY7Elouh+gGpplYlFGVAq/B4KOXO64p286Of0BtSMwTZmXFO2wAAAABJRU5ErkJggg==",
	COINBASE: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAA/1BMVEUAUv/9/v8ASf/I2f8maf84dv+StP9Qhf9rmP8AAACvx/8AUv97pP8AUP8ATf8aYv/X4/8AVf+Eqv+80P+hvv9AfP/g6f8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC2YzZeAAAAQHRSTlP+//////////8A/5z/MyD//wP//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAyZQ3ZgAAAShJREFUeJzdVtuWhCAMKwFExgvquPv/n7pHVGS0IjzO5glrAim0HGi0XUOZaDo7ku2oAJ2lvoRP1FO2nxWF9G8CPPLZpLQx2i2jHLquBuEhK/0sgX6LCC/1oMAkTqjTiteZL0SVUIDhi4Ti6iftCjoiyW2nPG4yhwx7Y5Zvc3wjvUDtdx9Am1wC1cVyUEzsEsN1/d2lZARQ22wmFpgt6K4K/Gz/PoLuLT2YJPbJ5Cm8gsuZF9zjsBTn4FZHrCU26ZqZJWBvm1jAxK4H1yIRYkuj9dsCBL7gqw+hOaVxRKoOxTfjubyH3+fypqM6c9sahS1KhLmMT8dJZfhZAfVha366yPxVOe1t06rM2xVOa62WQQbd47YJ/gmaUnrx06H4cTLaPv/509vxDyBJB+hiiTCUAAAAAElFTkSuQmCC",
	MOONPAY: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAA/1BMVEV8AP/+/v/z6P+HFf+YNv/Jl//ix/+xZ/+CCv/q1v+pWP+QKf/Ztv/Civ+eQv/fwf/Ro/+9ff+gRv+/g/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACYkgz6AAAAQHRSTlP//////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9p626AAAAMpJREFUeJztlMkOgzAMRG1nI0C6/v+/Vg1hJ8Y+tuLdkGaUsTMB4OJPMY1K3noiZ+T6N36JYofNesSH1PAsBpLO4YoBpZlC0Ude1kybNDQYAqO2yRORT3b4yg5Xl3f9mBr7Lp8RXLrV9S0uafnksNWfO7qNHjGnqjPnn+YQ9WDJsKsKCfcwCwXwBwbuiptyqyuIKdFYgzWMQX0CaGcAp92SPTAwvQOA+07vtV2yyrYG8RuW6gHsPIc/y1O4uUhI0b1AjjGKn+nFj/AB9gsEJI2s2k8AAAAASUVORK5CYII=",
	ROBINHOOD: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAA/1BMVEXM/gAbFw0QCQ48Qgq55QE1OQsgHg2v2AKJpwUpKQxXZgh8lgaVtwRNWAmlygPj/wBwiAZleAdETQqBnAWdwQPB6AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZH6kYAAAAQHRSTlP/////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAj5HdbAAAAQZJREFUeJztk8uuwyAQQz3mTSDk0f7/r15BIt3umOy66FklkidjjAP8+HpCibEEtXw1QpJyKPVRKANuKv1yy0V4PNOLuId6SYoBOwir020IS4wxLgHIFKGZfj71OJnsGPDzlAy9eElvbMj08wWZvjtfW07DUlAFxNgWGmSyTPSvS7+30uPJ0wPYdF9uf3Co00j3cQAfcNDTYZ921XRHjG1TXQCuAVas6hIZinh7L6qqAc9lGJL5DXRMNxKu/2CHAiMsrVLbasCwonS9Z9TobeLabQmZVQtO1hZJujyr0M3BgOT2F5QEVthVq0av9hM1AKMpwwdWF+U/p8cznKoMH5z28+3HN/MHPJYGzevJr5kAAAAASUVORK5CYII=",
	TRANSAK: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAA/1BMVEUPV9cxh+okeOQWZdz6/P0ba+EeceLV5vbF2/REh+NUkuPh7PgATNS20/I5dNpyqOlJhNxEfdsgbuJXkN14sO6sx++Dp+icuOkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC6CHnQAAAAQHRSTlP///////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAikUvCwAAAXFJREFUeJyV1dmagyAMBtCQBESm1bazvf+bzsdWAyIwufLiP4ZFEFSnMJXRWmvyBQDjvAmA5gEaTUeDmQ6aUgfog+YMAIZ5LPMwzBs54wlgqgYw0YDoH6Ae0BUoBqRlfgSIaAacZ0xdgHIPqMw3AIo9SwtEcAmcXfYjr6xdQfcA3pk5d9CKmXmFIl8DewC9+jx7MQVynvkBM+DIcykugMwzP29NgAco8yxFsZ4ZpPzDMi+P8LidgF/P3USQ8g4W5g/Y/PP3u4XcAP4yHmDMfwJ5QEH81ECtiw/t3rn4ftIBAMD2uzcmHcW7fD4DuLVWCZUULnxCGchSTRHePwLqECkPtg+UScLlYzkYEmIUjl7pJrozL5cgHmJ1t47ySYPN2mcfhKs6vb84BZcgXb7lzVJUHW9cXV0wzMO5wflmKapqYOTvrFmq3QDmgKn/HhcA3wMa56FuQBMAZYPukkZQ7tkoL4BfoeEMBGj9bVpVDGgi/wd9nhITg/4eiQAAAABJRU5ErkJggg==",
	TOPPER: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAA/1BMVEUQEx60+YgTFyAIBxmb1ngrOTB4pWI2SDaFt2pwmVxjh1Sq64KSyHLB/5EdJSZJZENae04iKylEXECk5H5CWD5fgFE+Uzx1n2Cg23sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARUOybAAAAQHRSTlP/////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY9FabgAAASVJREFUeJztlNmShCAUQy+JoOCuPcv/f+kU9kaDNPbM43SerPKkCPdGRd76i+D1Ck4vOWoBqZ2xI3jIAeFslFelDzgAYmo3Xql1KDl8+KW64Er1tmCAUDc33IdCAR9siCvVPskEUG7hr1rzJ4D87CJcqSZ3QBL+ojpjAOF2cDXmeEHXp3ijmakUaFK+OpGZSoE6wdtJ6C/mjF38U2QYY97OBK6V6ubIkRiamn4OH21m32Ad4t/jFj6slEumdX+pHHyaqFKSPcLM9CWJMq5D6tjO6GoSO1Orkl2AOE1TLfRrAs/TucukG4cEK0JwpU27n2pQAqzqQUvx0+7iSslTga5/rJSUhKoPKoUyz+Ecyg4H/36gnOyX00fShFM+kua3v++3/rt+AHvrCEpanV5zAAAAAElFTkSuQmCC",
	BLOCKCHAINDOTCOM: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAA/1BMVEX+/v6FtfgWVrk7iPRBi/Xj6/h+sfgESrOawvmoyvna5/mNrNx5rfdvl9MsfvS81/soZL9KkfUjX7xgjM/J2O8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZ/yu1AAAAQHRSTlP///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZKcOoAAAAT9JREFUeJyV1u2SgyAMQNEkKAHqR7u77/+sO6JWIAExv5zpPU2doY4A6qze+6B/pM2KFtGih87xE8aZ3LMe0bpnPXYJn/Q9wmf9vfBFfye86NtC67Eh9B6rotZjRXhb6xEtKsBtB6jWO21FcFYlFqsHNzj7JNe2VPKxQoo8nBeTwYKo+Uzz2RszCCJzJo4Cl8EMksiciPgFsG61kUTJt/mLP8i0SEhy4l+I318nWU5Eb7h6hZQ5EcHHVImS0xtwv+mULJ/Yjz8iJ54h5Plu4opR5EQUAPwiwb5B5hz/F74b8Gu/OdcJ+Oil0AF/eyFUwElfCg1w1m9iaAIu+lxIwKLPhACs9KkoAas9XMeqAFzpL5EDrvZfkQFu9KdIATf7QyTgrt/FBe77TVygp49PtgP09duOA3T2APtrzKi+zfwDRVcO/9mHdKoAAAAASUVORK5CYII=",
	REVOLUT: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwEAIAAACI8LKTAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRP///////wlY99wAAAAHdElNRQfqCgEBKym8B+KyAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTEwLTAxVDAxOjQzOjQxKzAwOjAwESeC7wAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNi0xMC0wMVQwMTo0Mzo0MSswMDowMGB6OlMAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTAtMDFUMDE6NDM6NDErMDA6MDA3bxuMAAAE7UlEQVRo3u2afWwTZRzHn+d6be/6/rKXbNkYDnCLMTJNVIIaGGwoGyGQDaFbplnCokjGxLiQIApKFl0IoixoIiAJY06cY1NXEOeyuUAZS3QqC4a9JG5RtnRt19d1vd7d4x/nHyamd+Cua8/d55/+883z+90nv3vyPG1hRkZWVk4OkIkBlugGkh1ZkACyIAFkQQLIggSQBQkgCxIAX/gSrsvOmumU6KPU4ciPIneXAbJADlaENWJDCj2+Fx9QP0fkkwRp0KzSPoXb8F7lg/EWlNwTNAX+ABNsM1vJWqIfUV6qJLjVP+DbMPPb9Ja7/b5h73JPLcpGGJpaqoJisQfsBMVz1uC1wOtu6Pxu+jXmNtPEbI9HKWkK+gfRm9F86r3Zdvcnzga0Da1Fq8RdX/KCOKK7qSuUNvinf7+PEXdlETZpc7e1J6UP9aEqpBK3OXaW7WBfjWTNbw7XhyYCxwKPo3K0nHXHyoduBOv86ZoRXZN+teIhRa2iY+E9QKnc5ukf6Co64p6aOTtdxq5jnMypWEnDuKnFsk/7tO6A/quF1xVhgpj9TC49jJ5AObEnSHFREcFLYSd0wNH/2Og6vBlXG8tMtZbVs8D95kzMJDdxWpA0gmaL3Rtd6/nPQSmb0uwZK5VA5VjYW6iuJorIPBiCBLSjc6gelf47wwSYU8yTAAAAlAt/Oolt0nAL3AFfgE3YNSwYK4N+Qe1so1gVJSaIfYCdZi6xuxgVY4+VURRhjYohsSpKTFDwUCDTfxV0gTZwPlYGv6oqVY2JVVECglAXakPng5cCZf5w6FAg0/8tf564QdjJC2JVF2GTvu8HPo1OoKN+lc82+yXgPfty9yzKFumbz2NGmA8ZJwAAAGesvHKZsltlUx8mikkDd9GVpqAZNIg+n6sO0oHLAIB+nuidvz/7wGcCi74FjoMzhrsm2lIH7OKo4ZDAKyZABsgCOYZiE235WmVX16hTxF0+ARMkGjTMhGtMRtOYpZ18XrtStzYeRaQ2QZ3AAUaJMdKlodNM6R9nLiMN8VLDkQBBcBBOQAo6II09di95TZ22Q+c1q62W1Oz025kns7eZn7EWpK5Q6PG9+M14d5sIQZ3QAUdNhZY068y95OmTUU30HbWDsJMXMN4z9P9EEAdhITUajPRpc3Xl/EkKUc9G3g+VBCb9Bxe/zwTvQcaHTb+bm3ASb1BC/mRgq3/Au4HaHbkS0S5mhwkWBGmYia0xdVt7UnrBIJgEVMzoaXACHPWOeVwumj3H1rOl91FGuoI4lDuUI6oX9QXG6+ZK/iTTyhTSI77eWac7dXF6SwpBHDqV3mZoU79BVJOb+JPzjeGGubfD/tBY0BHvrpJIEHcmNh03v2LdjFVhLZiHP+5b4a30nKQ3Rn+OVi0NQVxDZsV2xQemXktzyrv8F070K2pHjd5+z5BrHO1BO1HxkhDEoWaIYfILrUpn07fxJ6OT0WKqNXjED7xH4tFJkgri0JcYJ8wH8VvKl5RR/mSwIHDdXxF5ef5s+Ja4PSS1IO7Mbe629qT2wkdgGTwQM/oTGAD93jxPobuC+1p2SQjiwI/h88oaA2VsNQucudldrIrp8uZ71rsruD8+LAlBHBqfLldfTlwkv9H08Ccjn85/H74TGg+2BPYtvK5kfllNFJKZoEQhCxJAFiSALEgAWZAAsiABZEEC/AXr1tGXj3VQiAAAAABJRU5ErkJggg==",
	BINANCE_CONNECT: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwEAIAAACI8LKTAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRP///////wlY99wAAAAHdElNRQfqCgEBKym8B+KyAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTEwLTAxVDAxOjQzOjQxKzAwOjAwESeC7wAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNi0xMC0wMVQwMTo0Mzo0MSswMDowMGB6OlMAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTAtMDFUMDE6NDM6NDErMDA6MDA3bxuMAAAFm0lEQVRo3u2ae0xTVxjAe8uzaHk4gbKRtFBgSoJOXoPMxAdjPqYkaABl4IChmTSLmwMRxT4UB1bcNA6I0emEOqCdQRmRIQWnZpkoyIKPIaW2nZKBjyBUKA8p++OL203ueu9lcHtLcn9/nnt6+p1fv3O+c+8tYjRevrx4MYvBAmy6A7B1GEEEMIIIYAQRwAgigBFEACOIABsS9FVxeWxvvDztXFifK92x/Is93QGwWK/VFMoUSJ8UWibnsEJZrrklHxV5+9EbG80ZhFUDFJSfvd07eEh0bnefjt4IaRNkSQ0aW9BEgyAyatCApqJdCnXvBetHa1VBU1WD5mBZubzPz/qarCRoOmrQgKZCWQXSO61xyEO5IPJqPvw2+oHr6dj7Ednc/URjVsT2xVsnmygURF4NSCk/n3+VH1udJjP4HVujjMpwXYb/KetkE0LFA7NvFlR3PxkX93yX9dd9/J4g4lyx2Ci469BkvxXxhfaxuHG9uW5TibRLf6Yx+FaxUYw/TsHY1hafn3eMJgx45c7sXCjJoJiRsBjuS48o7iK7BEt93jeEN3A3VpTn5/Nz0GoAx1oHAXsdmWzynOvuaz8v1hDR4LqRirlQImiRPsDA8ajTHFIJW+aFcJ/YFWDVVImkgYJ0p0rHbvZeS+OAOMgvrCZQU9cu3yYcDeYJopwDbFRQ9WBzav9CWBRYTRecCtX+c91j5n5pFwh7TXWazCA4ilXze6SmavjoHc7DElMcVpOibF8UXwEjeCHunfYrLjUc1go3YdWMZI5tNyeqNFfu9hdNf3bT2oPQ2/CqXyKfcg0/yCQ1AjYsEHTPzg7DspH3/Ap9ehzXWlKz/s1cj4fb2E+QXNbHdRq5UtgS8lQYxPkT3RN+hp7IZ5LxDr98n7NOe7Bqkn4UZ+qWNU/cznu5VLI0PZN3Krt+c6L3casKslShYPlAjmA1YekQdPNN/esCcxO07/bfMHZMqKDdLW5OPXu4dqAoXJgVWvd2u0s7/jjjMa9OTj7eLJeW6m43LL/paeSjr+7JTm30rsmTpE7ypKwpMuUlhl+81fzWVcbzUH2wi46MGmCgdmiN2SXObXertrQt6UHOsMU4QU2yRLZBP4FV8zrmiti+eDJVdQYEcU45lbGV+H2QIUTNIpWVyBALp6djs8NWti/nmNNGdhfhNzYSfSPnlGMZQhD5DAj6ojMpwMvhgHvmBp9k7NUPbkW+w71YuUuSJQjFX2KvK51c+V+VjnyFwq90gFWXGPD5o8RPve5Jl2TwebegBW4UqkTSQL8MS5v06OaxAPNBdDtsw2hN+BXKtGP0vDmoS/3o0sgJrCZ0pYP2PEnKpLf0/6kBZuAkffHE9egXirXK6Ay35dgjH7pCRRxfiLikVomkQYJ0rEQo8A4tdkrk+YJF/KvOv6KvQoVKuLbvuc5wh6MtMa3/qUuuFN4MMfmLOLXonrD31Siu7xvISXJdWeHxx3RmR8mtBmBpGyZ/UERPOFkii9eb0dswnK1qB4rC/EVLrgTNdzlDxSwoOUnjV6h/Kp1Gfwa76MioAV40vTwyoYlz2932sKR9Rdez4fRZI0j9Rit7UItVg9WUuqWgwHAYSjX6KohLVIkz9cstFW+0pt++vtc65DlrBO1s26TzDocNEr9nfeKN04NXk76X8HU7IF9AVsr2Ay2GlKb5bWyjFn8E8eq0at5nWUviV3vKqZgLhXsQMNUHZmMrX52cfEzmEYcsKEPDG4cfg7r4KRc0VU1kgKzJUSV7eF+jOnIrPZPek72lkVdDZtHZjhrAqm81QNP+tz4p9Qm2fTUADe/F4GaFvCa61AC0vVklo4leNQDN7+YtabIFNYBN/LsDNJmKRyfNUudKx25k704VtcWbPFYq87MXG/oDlW3CCCKAEUQAI4gARhABjCACGEEE/A329lmBBXUaHQAAAABJRU5ErkJggg==",
	SWAPPED: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAQAAAD9CzEMAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAACYktHRAD/h4/MvwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAAd0SU1FB+oKAQErKbwH4rIAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjYtMTAtMDFUMDE6NDM6MjQrMDA6MDCFcKTPAAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI2LTEwLTAxVDAxOjQzOjI0KzAwOjAw9C0ccwAAACh0RVh0ZGF0ZTp0aW1lc3RhbXAAMjAyNi0xMC0wMVQwMTo0Mzo0MSswMDowMDdvG4wAAAPNSURBVFjDtZhfaBxVFMZ/586kmTXpZletSjAKxgq21BapLYVobATfpBQftQ9VSB5E+mBJi38Q/zZalWoJiC/WBuuDSimKUpAtWxr70FaE/nmoVimxLdWku5tkcbO7M9eHzSabzdyZWbv55mGZmZ3vO+fbc8+5OwIACQBU3OuTLXo9XcQRGoMmz2VOcpg0eYAsQIUmAYjST8oO3UN7g8T1yJFiWI5pryJhzUbfJrv4gDUsu0l6cHiQp8ThFCWHAlaFnjfYzS03TV5FjEeJMUrJwXIQJS8ziNU0egDFRinKCbTlQB8fNjH6eYl1/MrvijZeINl0eoCk7FBxm176loQe0D26T7GVjqUSoF222GwKjAEdcFeF57BeElOmpeUh3ErSUF6aKcYphhVfThKef1PwWMmz+nG5C9sgkOEMhxjFC+oqWhLan76XIVaFWjDBuxzADZDwFfBYycEI9ABTvMdnFI0Syv/itoj0sJzXeJFlxmLwMVhz+4KlUeQ8f/k+rGnhAboZpMQwXnSBDlbMnV1nD9+RMzlMJ/16QF7iHD/5VpSvRdacbpEhPmcC13CU+ZO3+IYOtuFE/w3mcZHvIXC4WeTlKwqs4w5fk2wCcZXsghg8QOoEFVeYJG5oyCEZLKwNj9XspGtRpBptzDIkg1q43M8+NnCJS9hIXWwNlKkpl3vYywbgPtZiM80YboTnwhviHPp5AoBdHOVHvmVVJIEGLPp5dvAJIIzzT6ToIgsIRzleQ1liJtLeLLKAx9M8j1CtmRu8ycUIOTRgUZw7EaCTGHANJ3DaBQr4DUrFIX5AaGE/m8nwOucibaV8BfLkatpdFSX+RmOTZYa3+Tpi3srv0jhna7KZh6Bw+YTtemRRjg2t5AIjbCYBtGLXVbvwC1qsGkKNjU3ZsCoM7TrNR8wA3dy96EFV571mDUmuk/PNwlBnLp/yPgW6GKCdMp7xKNOt+1EcY8JXwFCmQpH95HmV54jzJWOGgdjKQ3pAHuECB/F8ozVsWyqpW2znFZL8S9bgcCu3objAbtIGM4wbr6pED8/wMEnDl0pcI80Iv5m81pLIBm9+XVpZQZtBwCVDxmAOANM2Y8ECFmWuBNyXRaNnAS4rOU0oVMAR0lFPKn2E6XCJ/4kch5VKyYklE0iRVt6k/pjMktBnGCZvOcgf0sJjjUznSHBlr3xR+RurOUOMjU2VcNnHOxTBKuBAiVFxWUusWebIEHvIQxYLKhJynFMsp9Owh42OaUkxKAcoVl6GzJZxovLRRi9b2cS9xqVrhmaSMTmtj6iUNwnV1zn/AUi1K/bxMqHZAAAAAElFTkSuQmCC",
	KOYWE: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABmJLR0QA/wD/AP+gvaeTAAAEA0lEQVRoge2Yz09cVRTHP/e9mcFhBFqg5YfSYTB20gZTGpMm1KSLApHYdNVVkURjd9oEISnY+A/wo2kiiUYbulBbK0SXiGlLigsXLlrpIC4YlEFG24EWpIWB6bz3rovaSR4/BGbevIHE7+6ce+853+/LfefcewVroKLm0H4D3jQQ9QK8wF5ArDU3jZDAtIRJRTCgCa6GbwwHV04ykfK/5s+JPee+IOEdwGEX001Ck0L2LGnauZmh0YVnzoSAitpX9+mG3o+gMjP8NgeBGFHV+Infrv8y9dTm2ZfP/lEiX8ksvU3jV6crq3p84KdHCsDTbbNjyAMcjMdi7QCioubQfh0xyvbb8xtB0xUOKjo0svPIAzgUnQZFIl7PNJNkIYSsdwiJL9kKf+ZMKceO7U7YDx/GaWkZs4jeZiB8DgQFyS7Py3NSUpKVsFXV7l7HHgVQ7M5qIZSdTB7Y2V8f+F9A5mF7A3O5BK4s1eQzdINo1Egqnq0CnE6F7o/8VLzkNvl7ev6kry+SVExbt9Bbb5esIj8yssC33yRHHmwUUFn5PKdOFZl8i4s6HZ0h9OR2D2CTAI9Hpa21HHVFtu7uP5iOPEkpti0C3n2vjKJil8k3ODjLrVtzKcdOu4CjR3dRV5tv8s3MPOHjT8KWxE+rgIICJy0tXpPPkJKOjkkWHmuW5EibACGgudlLbq655vf1RggEHluWx9I+kJOj0vT+PgB25Tk4ciTXNB4ci/L5F/esTGmtALdb5cQbhWuOLccM2jsm0DVpZUr7+sAPQ3NMTcUsj2ubgNrafA4c8Fge11IBS1Gd3t779Pbe5+bNWdOYqgra2ny4s9V1VicHS/+BxajB5ct/JWyPR6W6Oi9hl5a6OHu2jK7OkGU507qFLl6cZG7WXO/ravM5fjx/nRVbR1oFzM9rdHaFkCsKT1NTGaUvZK29aItI+098+/Yj+vsfmHxut8r5D3yojtSfYWypQpc+C68qoX5/No2NxSnHtkXAcsygvX0CbUUTO326mKqqnJRi29YHgsEoV66YjxGKELS2lq86L20Ftl4pv74WIRBYMPkKC500N3vXWbExUuoDkUiM4Fg0Yf89/99HZENKui6E+PC8z/SOunePi8NVOfw8vPVTqvDWVOns3PchQwEebDht20JOKwgmMk0jBYQUAd9nmkXyUL5TNMFVwJoLqr2I67q4poRvDAelkD2ZZpMELoWH7owrAEuadg4IZJjQVnB3WTXa4N/yOTM0uqAK9aRAjGSW16YQcKjaycj1wCJAoofP/X5v3ukt+NIp1N0IDrP9ekMc+DSqxxvCg6OJ0r/mefbFuqqXFZ0GIWQ9UA6iaL25aYQEGQFCEmXA0MVX4aE74ysn/QPE2zKbhy0fBQAAAABJRU5ErkJggg==",
	FONBNK: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAJSUExURf///6rfxBKmWgCeTACfTgCfTRKmW6vfxPz+/ZjYtw+lWACeTSCrZLfkzf7+/g+kWB+rY/3+/pfYtw6kWB+rZJbXtrnkzpXXtQ2kVyGrZbnlz/3+/ZTWtLrlz5PWtCKrZbzl0A+lWSOsZrzm0ez48sfq2Cqva73m0fn9+8bp13jMoTOycQGfTySsZ77m0sTp1lvBjSWtZ7/n0ur38HrNoxanXQCeSyWtaMDn09Ht30W5fiataMHn1MPo1S2wbSatacnq2Smuaietad7y6Di0dAOgUBioXjCxbz22eT62eTazc93y5/b8+V/CkBGlWlW/iaPcv9Xv4ez48fX7+F7Cj/b7+KLcvgiiUwKgT0q6gUm6gQeiU6Hbvub27jSycgiiVHnMou758zKyceb17QGgTwahUoPQqPr9+4PQqZTXtfD59WXFlPf8+T22ePD59MHn0yuvbN3y6IHPp5DVsY/VsYHPqPj8+ky8gyKsZU28hOj271nAi/v+/VjAi+n38Nbv4hmoX4nSrdbw48nr2QKgUKfewsrr2gyjVgSgUbLiyrLiycXp1sjq2Kvfxcjq2dPu4JHVspDVshenXtPu4eX17WTEk/7//mPEk0S5fSyvbHXLnwWhUaLcv+v38bPiyi+xb4DPpxClWaTcv4HQqNnw5BWnXZ3au/v9/Pv+/J7au9nx5QujVm/Im2/Jm0S4fSiuaX/Ppuv48TWzc2jGljWzchSmXACdS7HhybHhyNDt31G+hgWhUlG9hvL69p/bvU28gwSgUJ/bvMzs25LWtDezdDe0dKA3Gu0AAAABYktHRACIBR1IAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAB3RJTUUH6goBASspvAfisgAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyNi0xMC0wMVQwMTo0Mzo0MCswMDowMLdQiVsAAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjYtMTAtMDFUMDE6NDM6NDArMDA6MDDGDTHnAAAAKHRFWHRkYXRlOnRpbWVzdGFtcAAyMDI2LTEwLTAxVDAxOjQzOjQxKzAwOjAwN28bjAAAAudJREFUSMeNlftfS2Ecx4+ePd2eKUyUSzRKmOW2Q4XcVrK01bqMdBkSKmouZW6bSQuFJF2E0NwVXVxzCf+XXs9z9uxs51mdzw/nh8/5vL/P7Xuew3EizQgBCiwYGsbJUXhEJCIEUs6URURFRAsEmCWPmD1H5SXmyiRiKKGcJ4+YH+sl4hbIIhYu8hGL5RHxlFiyVBbBxSRAgVAvkxFfnhiRJAwxSayYJp28ctXqaI2CCqzRThWPSlkbCgBUiATWrQ+e37BRx/ulMbFpc7B8apoCKaQC6VvY+a3bgIIpkMEktu/w5RHgeeAbDexMlOZ37fbmIa/PzNqTnZWppwsCew2B+Zx93jzINZry8s3m/DyTMZeaBYUBQFExqQYt+7XJ9FC0ByyCXXLQP19aRmrB8gqr2LdWlBMCHDrs3z1HSL7yaJV/papjlYTQHBfbJ7LJAKi6JnBxNdVkt0DtSZF7KhaXAXX10u2rr8PFYKy4RWxkAM1p1gGdIb0Izvqscw08nlCjgQUYGvGk+PN09zh7Eh6BvxDOAi5e4sl8L1PrigPXQE6OKSd567hKHVckXvO1JjbQZMGrTrhOnZRmvCx3Cxu44cZA803q3FLhEfStbCBMjwFVG3Vu6/As4R02cBeXQ+33qNORTnbpficr3/mA7FJGB7UKu4jVXcoCSrtJubQcn9dDTrrXxAIe9pKT7hF5LSVCg/VJ8321pFrxI5Fpf0xMi02yik6bhRTLsovtJ6SHUb9kUk/7hVfP/OznauGDGPC8EPsvX+mEz0H92r+QU7hP0Zu3opY1vGsWLhtNYJ/1vff+ceHgkMs62bbhVtfQIPTe+10fAufapqRXCgr5aBweNo7kImop2ziJWkfpzQfBGM+P+W5xMMrsMpMu2N06UMQx9SmdSYCMz1wQffnaK0HAt++pXFCNe0b0vOgfgXh9mWecm0r2Hz8dvxBCEE4+3I6G33ZuOpkn/hT8jWtvj/tXED9hlrz+D2rLkQD2wf4/AAAAAElFTkSuQmCC",
	ONMETA: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAD/AP8A/6C9p5MAAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQfqCgEBKym8B+KyAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTEwLTAxVDAxOjQzOjI1KzAwOjAwIwevewAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNi0xMC0wMVQwMTo0MzoyNSswMDowMFJaF8cAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTAtMDFUMDE6NDM6NDErMDA6MDA3bxuMAAAHVElEQVRYw+2Ye1BU1x3Hzzl3H7IPdhEWKss+eGR5BxoUJE4wJsGAFNpSo8TSNH8208Fm1DTqVNtqtM5YTaaZ8Z+0nYREE6NtRtGobZ10oAouII9lFXksSwGBXXZ57i7L3nt+/ePWW9yhzrLFaab1/Hd/8zvnfM7v9z2/c87FsXGJ6OvUyH8b4AnQE6D/eSDRf9KZUkopxRhjjBFCAAAAhBBCwl9nmECUUkJIQoI25+ms1DSTJiYGY+Ryue/19HV2dg0NDXMcFx5WOECU0qQkY3V1VdmWl/V6nUj0r0E4jhsZuX/t2vXaj890d/eEwcTIFVHL7VNWVnLyxLEtpZujoqKCpiSEqFSqvLzcF1/YOD0z093dw+f0MQJVbf/esWOHtNr4R7up1aqNG5/zer3t7Z0A8FiAOI7b9HzR8eNHVq9+qAvLstPTMz6fjxGJGIYR7BKJOD8/z2azd3ffCz1IoWoIADSamD17dkZHrxaMXq/v6tU/1126YrcPAgWdPqG0pLi8vFSpVPIOCoVi966a27fbh4aGQ9RTqBGilG7d+p3XX68W1up2Tx44cPjku7+xWu86HE6Hc6K3t+/69b/22+z56/KUSgXvptHEOBzOW+aWEIMUEjUAkslk3yorEVbJsuyJk++f+fTzhYWASCRiGIZhiEgkopReuHDpyNHj8/PzQvfS0s1qtSpEJYUIROPj16SnpwqW9vbOc+f+KJTEh0YkpK7uyo2btwRLylNJRqOBUrqCQBAf/42oKLVgaWi46XZPLpkFjPHc3Fx9/d8Ei1Kh0CVoVzZCoFAohAIIAP39A4+e4P7IqBAShmGUkcpQJgoVCCHEBgICAaXU6/M92l8mkwmCA4DAQmAlgTDGzgmX1/tPCEKIXCZ7RIQYhsnJyRY+/X7/uMOxkruMEDI8PDI8PCLwZWSkabXxS+qU47jUVFNx8SbBMj7uGBgYXEkgjLHL5W5ouClYMrPSq6urjEYDy7JCqACAZdm4uNh9e3fpdAmCc2OTeXR0bOUL49TUVElJsVwuQwgRhpl0T1ZXb59wuZ1O18LCAkJILpevX7/u0KGfFRe/IHScmZ09euTXtgF7iEChHh0Mw3RarLW1Z3bv3okQ0savAQCtNv73vztl6bozYLNToEaDPjMzXTg3+Pb52T80NpkXn3ErEyE+I1brXYNBl5pqwhhLpdLm5tacnGytNj4zMz0rKyMhQSuVShd3+eqr+l/88ujMzEzoh+sygDDGPp/PbG6Ni41NSzNpNDE2m93hcBoM+iX9r179y779Px8Zub+sa9ry7kMY49nZufqGG27XpDHRkJuT3dho9vv9Qdej4eGRU6c++NWxE2Nj48u9NOIw3vYAAIASE/WbN7+U83RWp6Ur75lvFhSs83g8dvvgjZtNf7p2vbevn1/AcgcPB4hvlFIAiIiIWLVKynFcTEy0zzs/NT3t8/kwxmE/PP4tEACEuD6+DvH+YYQkqC2x7SmlEolEIhF7vT5hGowxx3EYY4Zh+NgQQvhKLTjw93mGYTDGCAHLcgAgEokwRgAIY8RbEEIMwwDAkoU+WNQAUFiYv/ftXZXf/bbJlHLnzl2Px5ucnLR/357e3n4AePMnP+7p7ZuZnf3hazuSkxOt1rsIodd+8GpScqLFYjUaDe8cPlhWVvLSi5ts/QN+v3/v27u/v2NbRXnZpueLbLYBh8OpVCoOHty34dn1TbeaOY4LAiJBNLGxmp++9WZLa9vJd99PTzNVV1dRSlUqZWVlRU3Nj9RqVUHBWplMBpRmZWXsrHkjJiZar9fV7HwjJSWZUqpWq5KSEy9cvPzZ2fOjY+Pz8/5z578YHBwSS0S1H386OjoGACbTU4Xr84uKNiQudWt7KGWUUqPRQBjm/PkvnE7XxbovK8q3SCQSjPC9nj6DXldRURYIsAgAIeyfn1erVeXlpapIlUQsDgQC/AhRatX2bZXtHRazuTUQCNy+3ZGdnSlXyJuazHw2Cwvz6xtuyGWygoK1XdY7QfIP0hD2erwSsVitVk9MuGM1mjmPh+M4TLDb5f7ww0/2739LJBJRAIwRpXDx4pfbXqkMBNjLl6/xYiaEOBzOD3770djo2APNEUIIeaCtiIiIZwsLFAq5RCKJVEV+cvpsUNYeAmIY0tvX39FheefwgX7bQN4zue+9d4rjOACEMW5sMtddurLj1Vd4YWKMOzotYrFocmra4XDyjzVKqUqlKi8v9Xq8p0+f5auRoF9KqdGol8tlH9WeEYvFVdu3arVr7Pa/Lw5S8LYHgEil8rmiDRpNdFtbp8XSRSmsjooymVJaWtvkcnlubnZLS5vH48nKynC7JymlLMsqFHKpVNrd3aNWqwoLCyIiVnEcbWoyOxxOhJBer1OrVRaLFQDi4mL1el1zcyvGOD9/bV9fv8vlXlwslqhDAMBxFCHAmDAMEZYo7FVCiLDJF5ciQggACCl4sP8RpYAQ8GEQhkII8X9IgkpX+JX6MbWv3R+0J0BPgJ4A/d8B/QP6iH7uU4+R5gAAAABJRU5ErkJggg=="
}, $p = ({ options: e, selected: t, disabled: n, onSelect: r }) => /*#__PURE__*/ (0, Y.jsxs)(Xn, {
	value: t.brand,
	onChange: r,
	disabled: n,
	children: [/*#__PURE__*/ (0, Y.jsxs)(Gn, {
		as: im,
		children: [/*#__PURE__*/ (0, Y.jsx)(tm, { children: "Payment provider" }), /*#__PURE__*/ (0, Y.jsxs)(nm, { children: [
			/*#__PURE__*/ (0, Y.jsx)(em, {
				option: t,
				variant: "pill"
			}),
			t.label,
			/*#__PURE__*/ (0, Y.jsx)(rm, {
				size: 16,
				"aria-hidden": !0
			})
		] })]
	}), /*#__PURE__*/ (0, Y.jsx)(qn, {
		as: am,
		anchor: {
			to: "bottom start",
			gap: 4,
			padding: 8
		},
		children: e.map(((e) => /*#__PURE__*/ (0, Y.jsxs)(Jn, {
			value: e.brand,
			as: om,
			children: [/*#__PURE__*/ (0, Y.jsx)(em, {
				option: e,
				variant: "menu"
			}), e.label]
		}, e.brand)))
	})]
}), em = ({ option: e, variant: t }) => {
	let n = Qp[e.brand];
	/*#__PURE__*/ return (0, Y.jsx)(sm, {
		$variant: t,
		"aria-hidden": !0,
		children: n ? /*#__PURE__*/ (0, Y.jsx)("img", {
			src: n,
			alt: ""
		}) : e.label.charAt(0)
	});
}, tm = z.span`
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem;
`, nm = z.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3125rem 0.4375rem;
  border: 1px solid var(--privy-color-border-default);
  border-radius: var(--privy-border-radius-full);
  color: var(--privy-color-foreground);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.125rem;
  transition: background-color 150ms ease;
`, rm = z(be)`
  margin-left: 0.25rem;
  color: var(--privy-color-icon-muted);
  transition: transform 150ms ease;
`, im = z.button`
  && {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    width: 100%;
    min-height: 2.5rem;
    margin-bottom: 0.5rem;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
  }

  /* The focus ring belongs on the pill, not the whole row. */
  &&:focus-visible {
    box-shadow: none;
  }

  &[data-hover] ${nm}, &[data-open] ${nm} {
    background-color: var(--privy-color-background-2);
  }

  &[data-focus] ${nm} {
    box-shadow: var(--privy-shadow-focus-ring);
  }

  &[data-open] ${rm} {
    transform: rotate(180deg);
    color: var(--privy-color-icon-muted-clicked);
  }

  &&[data-disabled] {
    cursor: default;
  }

  &[data-disabled] ${nm} {
    opacity: 0.5;
  }
`, am = z(Ke)`
  /* Headless UI applies max-height inline from this variable, capped by the space
     left in the viewport, so a long list scrolls instead of painting past the sheet. */
  --anchor-max-height: 20.5rem;
  z-index: 999999;
  box-sizing: border-box;
  width: var(--button-width);
  overflow-y: auto;
  padding: 0.5rem;
  border: 1px solid var(--privy-color-border-default);
  border-radius: var(--privy-border-radius-md);
  background-color: var(--privy-color-background);
  box-shadow: var(--privy-shadow-modal);

  &:focus {
    outline: none;
  }
`, om = z.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--privy-border-radius-sm);
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  line-height: 1.375rem;
  cursor: pointer;

  &[data-selected] {
    background-color: var(--privy-color-info-bg);
  }

  &[data-focus] {
    background-color: var(--privy-color-background-2);
  }

  &[data-selected][data-focus] {
    background-color: var(--privy-color-info-bg-hover);
  }
`, sm = z.span`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${(e) => e.$variant === "pill" ? "1rem" : "1.5rem"};
  height: ${(e) => e.$variant === "pill" ? "1rem" : "1.5rem"};
  overflow: hidden;
  border-radius: ${(e) => e.$variant === "pill" ? "var(--privy-border-radius-full)" : "var(--privy-border-radius-xs)"};
  background-color: var(--privy-color-background-2);
  color: var(--privy-color-foreground-2);
  font-size: ${(e) => e.$variant === "pill" ? "0.5625rem" : "0.75rem"};
  font-weight: 600;

  && img {
    width: 100%;
    height: 100%;
  }
`, cm = {
	CREDIT_DEBIT_CARD: "Debit or credit card",
	APPLE_PAY: "Apple Pay",
	GOOGLE_PAY: "Google Pay",
	BANK: "Bank account",
	BANK_TRANSFER: "Bank account",
	SEPA: "SEPA",
	PIX: "PIX",
	STRIPE_LINK: "Link"
}, lm = {
	CREDIT_DEBIT_CARD: "Less than 10 minutes",
	APPLE_PAY: "Less than 10 minutes",
	GOOGLE_PAY: "Less than 10 minutes",
	BANK: "1–2 days",
	BANK_TRANSFER: "1–2 days",
	SEPA: "1–3 days",
	PIX: "Less than 10 minutes"
}, um = (e) => cm[e] ?? e.replace(/_/g, " ").toLowerCase().replace(/^\w/, ((e) => e.toUpperCase())), dm = {
	CREDIT_DEBIT_CARD: /*#__PURE__*/ (0, Y.jsx)(he, {}),
	APPLE_PAY: /*#__PURE__*/ (0, Y.jsx)(Te, {
		width: 18,
		height: 18
	}),
	GOOGLE_PAY: /*#__PURE__*/ (0, Y.jsx)(Ee, {
		width: 18,
		height: 18
	}),
	BANK: /*#__PURE__*/ (0, Y.jsx)(ge, {}),
	BANK_TRANSFER: /*#__PURE__*/ (0, Y.jsx)(ge, {}),
	SEPA: /*#__PURE__*/ (0, Y.jsx)(ge, {}),
	PIX: /*#__PURE__*/ (0, Y.jsx)(ge, {}),
	STRIPE_LINK: /*#__PURE__*/ (0, Y.jsx)(_p, { size: 18 })
}, fm = (e) => dm[e] ?? /*#__PURE__*/ (0, Y.jsx)(he, {}), pm = ({ onClose: e, onBack: t, onSelectPaymentMethod: n, onSelectProvider: r, quotes: i, selectedQuote: a, isLoading: o }) => {
	let s = ((e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) {
			let e = b(r);
			n.has(e) || (n.add(e), t.push({
				brand: e,
				label: Zp(r)
			}));
		}
		return t;
	})(i), c = new Set(i.map(((e) => e.payment_method_category ?? e.payment_method))).size < i.length, l = a ? b(a) : null, u = c ? s.find(((e) => e.brand === l)) ?? s[0] : void 0, d = u ? i.filter(((e) => b(e) === u.brand)) : i;
	/*#__PURE__*/ return (0, Y.jsx)(L, {
		showBack: !0,
		onBack: t,
		showClose: !0,
		onClose: e,
		title: "Pay with",
		subtitle: "Debit cards typically have higher success rates than credit cards, even with Apple Pay or Google Pay.",
		children: /*#__PURE__*/ (0, Y.jsxs)(mm, { children: [u ? /*#__PURE__*/ (0, Y.jsx)($p, {
			options: s,
			selected: u,
			disabled: o,
			onSelect: r
		}) : null, d.map(((e, t) => {
			let r = e.payment_method_category ?? e.payment_method, i = lm[r];
			/*#__PURE__*/ return (0, Y.jsxs)(re, {
				onClick: () => n(e),
				disabled: o,
				children: [/*#__PURE__*/ (0, Y.jsx)(ne, { children: fm(r) }), /*#__PURE__*/ (0, Y.jsxs)(R, { children: [/*#__PURE__*/ (0, Y.jsx)(ie, { children: um(r) }), i ? /*#__PURE__*/ (0, Y.jsx)(te, { children: i }) : null] })]
			}, `${e.provider}-${e.payment_method}-${t}`);
		}))] })
	});
}, mm = z.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  margin-top: 1rem;
`, hm = ({ onClose: e, onBack: t, onContinue: n, onAmountChange: r, onSelectSource: i, onEditSourceAsset: a, onEditPaymentMethod: o, onSelectProvider: s, onSelectPaymentMethod: c, onRetry: l, onEditAmount: u, onChooseAnotherMethod: d, opts: f, state: p, amount: m, error: h, selectedQuote: g, quotesWarning: _, quotesErrors: v, destinationCurrencySymbol: y, quotesCount: b, isLoading: x, isInitialQuoteLoading: S, stripeElement: C }) => p.status === "select-amount" ? S ? /*#__PURE__*/ (0, Y.jsx)(Lt, {
	showClose: !0,
	onClose: e,
	iconVariant: "loading"
}) : /*#__PURE__*/ (0, Y.jsx)(Wp, {
	onClose: e,
	onBack: t,
	onContinue: n,
	onAmountChange: r,
	onEditSourceAsset: a,
	onEditPaymentMethod: o,
	opts: f,
	amount: m,
	selectedQuote: g,
	quotesWarning: _,
	quotesErrors: v,
	quotesCount: b,
	destinationCurrencySymbol: y,
	isLoading: x
}) : p.status === "select-source-asset" ? /*#__PURE__*/ (0, Y.jsx)(F, {
	onSelectSource: i,
	opts: f,
	isLoading: x
}) : p.status === "select-payment-method" ? /*#__PURE__*/ (0, Y.jsx)(pm, {
	onClose: e,
	onBack: u,
	onSelectPaymentMethod: c,
	onSelectProvider: s,
	quotes: p.quotes,
	selectedQuote: g,
	isLoading: x
}) : p.status === "stripe-flow" ? /*#__PURE__*/ (0, Y.jsx)(Np, {
	step: p.step,
	element: C,
	onClose: e,
	isLoading: x
}) : p.status === "provider-confirming" ? /*#__PURE__*/ (0, Y.jsx)(Pp, {
	onClose: e,
	onChooseAnotherMethod: p.checkoutClosed ? d : void 0
}) : p.status === "provider-error" ? /*#__PURE__*/ (0, Y.jsx)(Rp, {
	onClose: e,
	onRetry: l,
	onEditAmount: u,
	onChooseAnotherMethod: d,
	error: h
}) : p.status === "provider-success" ? /*#__PURE__*/ (0, Y.jsx)(zp, { onClose: e }) : null, gm = { component: () => {
	let { onUserCloseViaDialogOrKeybindRef: e } = i(), t = h();
	if (!t) return null;
	let { opts: n, state: r, error: a, isLoading: o, amount: s, quotesWarning: c, quotesErrors: l, localQuotes: u, localSelectedQuote: d, initialQuotes: f, initialSelectedQuote: p, destinationCurrencySymbol: m, stripeElement: _, onBack: v } = t;
	e.current = Su;
	let y = !!v, b = u ?? f ?? [];
	/*#__PURE__*/ return (0, Y.jsx)(hm, {
		onClose: Su,
		onBack: v,
		opts: n,
		state: r,
		error: a,
		isLoading: o,
		isInitialQuoteLoading: f == null,
		amount: s,
		selectedQuote: g({
			localQuotes: u,
			localSelectedQuote: d,
			initialSelectedQuote: p
		}),
		quotesWarning: c,
		quotesErrors: l,
		quotesCount: b.length,
		destinationCurrencySymbol: m,
		onAmountChange: bu,
		onContinue: vd,
		onSelectSource: Id,
		onEditSourceAsset: xd,
		onEditPaymentMethod: bd,
		onSelectProvider: Fd,
		onSelectPaymentMethod: Pd,
		onRetry: y ? Nd : Md,
		onEditAmount: Md,
		onChooseAnotherMethod: b.length > 1 || y ? xu : void 0,
		stripeElement: _
	});
} };
export { gm as FiatOnrampScreen, gm as default };
